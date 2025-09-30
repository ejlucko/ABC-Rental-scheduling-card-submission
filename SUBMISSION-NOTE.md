# Submission Note

## AI tools and models used

- **ChatGPT (GPT-5 Thinking)** — Assisted with architecture planning, Angular standalone scaffolding, SCSS, a11y patterns, and the README .
- **IDE code completion** — Minor refactors & typing hints.

## Proposed improvement & rationale

Added a timezone select option to avoid errors that can cause failed bookings, but this can be made more robust.

Could add a login screen with the users email and use that to send a confirmation of booking.

### Alignment with business goals

1. **Fast & easy** — earliest preselected, large click targets, clear microcopy, toast confirmation.
2. **Increase successful bookings** — local persistence of choice, disabled/valid states, timezone clarification.
3. **Encourage earlier dates** — Quick Pick, Recommended badges, urgency copy, inline suggestion to switch to earliest.

## How to run (reviewer)

```bash
npm install
npm start
# http://localhost:4200
```
