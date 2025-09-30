import { Component, OnInit, computed, signal, ElementRef, ViewChild } from '@angular/core';
import { NgFor, NgIf, NgClass, DatePipe } from '@angular/common';

type Slot = { time: string; iso: string; disabled?: boolean };
type Day = { date: Date; label: string; slots: Slot[] };

function makeDays(): Day[] {
  const out: Day[] = [];
  const base = new Date();
  base.setHours(0,0,0,0);
  for (let i = 0; i < 6; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const label = d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    const times = ['9:00 AM','10:00 AM','11:00 AM','11:30 AM','2:00 PM','2:30 PM','3:00 PM','5:00 PM'];
    const slots: Slot[] = times.map((t: string) => {
      const [hms, ap] = t.split(' ');
      const [hh, mm] = hms.split(':').map(Number);
      const hour = (hh % 12) + (ap === 'PM' ? 12 : 0);
      const iso = new Date(d.getFullYear(), d.getMonth(), d.getDate(), hour, mm || 0, 0).toISOString();
      return { time: t, iso };
    });
    slots[1].disabled = i % 2 === 0;
    slots[2].disabled = i % 3 === 0;
    out.push({ date: d, label, slots });
  }
  return out;
}

@Component({
  selector: 'app-schedule-card',
  standalone: true,
  imports: [NgFor, NgIf, NgClass, DatePipe],
  templateUrl: './schedule-card.component.html',
  styleUrls: ['./schedule-card.component.scss'],
})
export class ScheduleCardComponent implements OnInit {
  tzOptions = ['EDT','CDT','MDT','PDT'];
  timezone = signal<string>(this.tzOptions[0]);

  days = signal<Day[]>(makeDays());
  showMore = signal(false);

  selectedDayIdx = signal(0);
  selectedSlot = signal<Slot | null>(null);

  // simple toast state
  toastMsg = signal<string | null>(null);

  @ViewChild('drawerContent') drawerEl?: ElementRef<HTMLElement>;
  private lastFocused: Element | null = null;
  private saveSelection() {
    const sel = this.selectedSlot();
    const dayIdx = this.selectedDayIdx();
    if (sel) localStorage.setItem('sched.selection', JSON.stringify({ dayIdx, iso: sel.iso }));
  }
  private restoreSelection() {
    try {
      const raw = localStorage.getItem('sched.selection');
      if (!raw) return;
      const data = JSON.parse(raw) as { dayIdx: number; iso: string };
      const d = this.days()[data.dayIdx];
      if (!d) return;
      const match = d.slots.find(s => s.iso === data.iso && !s.disabled);
      if (match) { this.selectedDayIdx.set(data.dayIdx); this.selectedSlot.set(match); }
    } catch {}
  }

  earliest = computed(() => {
    const first = this.days()[0];
    const slot = first.slots.find((s: Slot) => !s.disabled) ?? null;
    return { dayIdx: 0, slot };
  });

  // Banner copy
  nudgeText = computed(() => 'Units are going fast — book your tour early to secure your spot!');

  // Business goal: urgency & earlier selection nudges
  openSlots = computed(() =>
    this.days().reduce((acc: number, d: Day) => acc + d.slots.filter((s: Slot) => !s.disabled).length, 0)
  );

  earliestOpen = computed(() => {
    const e = this.earliest();
    return e.slot ? { dayIdx: e.dayIdx, slot: e.slot } : null;
  });

  ngOnInit(): void {
    const e = this.earliestOpen();
    if (e?.slot) {
      this.selectedDayIdx.set(e.dayIdx);
      this.selectedSlot.set(e.slot);
      this.saveSelection();
    }
  }

  isLaterSelection = computed(() => {
    const e = this.earliestOpen();
    const sel = this.selectedSlot();
    if (!e?.slot || !sel) return false;
    return sel.iso > e.slot.iso;
  });

  switchToEarliest(): void {
    const e = this.earliestOpen();
    if (e?.slot) {
      this.selectedDayIdx.set(e.dayIdx);
      this.selectedSlot.set(e.slot);
      this.saveSelection();
    }
  }

  pickDay(idx: number): void {
    if (idx === this.selectedDayIdx()) return;
    this.selectedDayIdx.set(idx);
    this.selectedSlot.set(null);
    this.saveSelection();
  }

  pickSlot(slot: Slot): void {
    if (!slot.disabled) this.selectedSlot.set(slot);
    this.saveSelection();
  }

  openDrawer(): void {
    this.lastFocused = document.activeElement;
    this.showMore.set(true);
    setTimeout(() => this.drawerEl?.nativeElement?.focus(), 0);
  }

  closeDrawer(): void {
    this.showMore.set(false);
    (this.lastFocused as HTMLElement | null)?.focus?.();
  }

  handleDrawerKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') { event.preventDefault(); this.closeDrawer(); return; }
    if (event.key !== 'Tab') return;
    const root = this.drawerEl?.nativeElement; if (!root) return;
    const focusables = Array.from(root.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )).filter(el => !el.hasAttribute('disabled'));
    if (focusables.length === 0) return;
    const first = focusables[0]; const last = focusables[focusables.length - 1];
    const active = document.activeElement as HTMLElement | null;
    if (event.shiftKey && active === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && active === last) { event.preventDefault(); first.focus(); }
  }

  quickPickEarliest(): void {
    const e = this.earliest();
    if (e.slot) { this.selectedDayIdx.set(e.dayIdx); this.selectedSlot.set(e.slot);
      this.saveSelection(); }
  }

  schedule(): void {
    if (!this.selectedSlot()) return;
    const d = this.days()[this.selectedDayIdx()];
    this.toastMsg.set(`✅ Tour booked for ${d.label} at ${this.selectedSlot()!.time} (${this.timezone()})`);
    setTimeout(() => this.toastMsg.set(null), 3000);
  }
}
