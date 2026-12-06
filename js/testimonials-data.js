// Criterion Holistic Wellness Home — Patient Stories Data (DESIGN.md Section 8)
// Shared by Resources (education.html#stories) and the homepage "In their words" strip (index.html).
// Rules:
// - Only entries with consentConfirmed: true are rendered.
// - Resources hides the Patient stories section if there are 0 consented entries.
// - Homepage hides the "In their words" strip if there are fewer than 2 consented entries.

window.CRITERION_TESTIMONIALS = [
  {
    quote: '[A real story, shared with written permission.]',
    initials: '[Initials]',
    city: '[City]',
    areaOfCare: '[Area of care]',
    consentConfirmed: false
  }
];
