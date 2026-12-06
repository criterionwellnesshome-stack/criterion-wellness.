// js/consultation.js — Stage 5 Consultation 5-Step Flow (connected to POST /api/enquiries)

const CONSULT_CONCERNS = [
  { id: 'couple', label: 'Trying to conceive (as a couple)' },
  { id: 'male-fertility', label: 'Male fertility or semen analysis' },
  { id: 'female-health', label: 'Irregular cycles, ovulation or PCOS' },
  { id: 'sexual-health', label: 'Sexual health (erections, early ejaculation)' },
  { id: 'infections', label: 'A reproductive infection or lab result' },
  { id: 'results', label: 'Help understanding my test results' },
  { id: 'formula', label: 'A question about a formula' },
  { id: 'other', label: 'Something else' },
];

const consultState = {
  step: 1,
  concern: 'couple',
  fullName: '',
  phone: '',
  email: '',
  message: '',
  documentMeta: null,
  preferredContact: 'whatsapp',
  visitMode: 'remote',
  submissionRef: '',
};

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function updateProgressUI(step) {
  document.querySelectorAll('#consult-progress .consult-progress-step').forEach((node) => {
    const n = parseInt(node.getAttribute('data-pstep'), 10);
    node.classList.remove('is-active', 'is-done');
    if (n < step) node.classList.add('is-done');
    else if (n === step) node.classList.add('is-active');
  });
}

function renderStep() {
  const root = document.getElementById('consult-flow-root');
  if (!root) return;

  updateProgressUI(Math.min(consultState.step, 5));

  if (consultState.step === 1) renderStep1(root);
  else if (consultState.step === 2) renderStep2(root);
  else if (consultState.step === 3) renderStep3(root);
  else if (consultState.step === 4) renderStep4(root);
  else if (consultState.step === 5) renderStep5(root);
  else renderConfirmation(root);
}

function renderStep1(root) {
  root.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 6px;">
      <span class="chwh-label">STEP 1 OF 5</span>
      <h2 style="font-size: 1.35rem; margin: 0;">What would you like to talk about?</h2>
    </div>

    <div class="consult-radio-list" role="radiogroup" aria-label="Select your concern">
      ${CONSULT_CONCERNS.map((c) => `
        <label class="consult-radio-card ${consultState.concern === c.id ? 'is-selected' : ''}">
          <input type="radio" name="consult_concern" value="${c.id}" ${consultState.concern === c.id ? 'checked' : ''}>
          <span>${c.label}</span>
        </label>
      `).join('')}
    </div>

    <button type="button" id="btn-step1-next" class="chwh-btn chwh-btn-primary" style="width: 100%;">Continue</button>
  `;

  root.querySelectorAll('input[name="consult_concern"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      consultState.concern = e.target.value;
      root.querySelectorAll('.consult-radio-card').forEach((card) => card.classList.remove('is-selected'));
      e.target.closest('.consult-radio-card')?.classList.add('is-selected');
    });
  });

  document.getElementById('btn-step1-next').addEventListener('click', () => {
    consultState.step = 2;
    renderStep();
  });
}

function renderStep2(root) {
  root.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 6px; margin-bottom: 18px;">
      <span class="chwh-label">STEP 2 OF 5</span>
      <h2 style="font-size: 1.35rem; margin: 0;">Tell us a bit about yourself</h2>
    </div>

    <form id="consult-step2-form">
      <div class="chwh-field">
        <label for="c-name">Full name *</label>
        <input type="text" id="c-name" required value="${escapeHtml(consultState.fullName)}" placeholder="Your full name">
      </div>
      <div class="chwh-field">
        <label for="c-phone">Phone number (WhatsApp or call) *</label>
        <input type="tel" id="c-phone" required value="${escapeHtml(consultState.phone)}" placeholder="e.g. 0801 234 5678">
      </div>
      <div class="chwh-field">
        <label for="c-email">Email address (optional)</label>
        <input type="email" id="c-email" value="${escapeHtml(consultState.email)}" placeholder="you@example.com">
      </div>
      <div class="chwh-field">
        <label for="c-msg">Briefly describe your concern *</label>
        <textarea id="c-msg" required placeholder="How long has this been going on? Any tests already done?">${escapeHtml(consultState.message)}</textarea>
      </div>

      <div class="consult-actions-row">
        <button type="button" id="btn-step2-back" class="chwh-btn chwh-btn-secondary">Back</button>
        <button type="submit" class="chwh-btn chwh-btn-primary">Continue</button>
      </div>
    </form>
  `;

  document.getElementById('btn-step2-back').addEventListener('click', () => {
    consultState.step = 1;
    renderStep();
  });

  document.getElementById('consult-step2-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('c-name').value.trim();
    const phone = document.getElementById('c-phone').value.trim();
    const email = document.getElementById('c-email').value.trim();
    const message = document.getElementById('c-msg').value.trim();
    if (!name || phone.replace(/\D/g, '').length < 6 || !message) {
      alert('Please enter your name, a valid phone number, and a brief note about your concern.');
      return;
    }
    consultState.fullName = name;
    consultState.phone = phone;
    consultState.email = email;
    consultState.message = message;
    consultState.step = 3;
    renderStep();
  });
}

function renderStep3(root) {
  root.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 6px; margin-bottom: 18px;">
      <span class="chwh-label">STEP 3 OF 5</span>
      <h2 style="font-size: 1.35rem; margin: 0;">Attach recent test results (optional)</h2>
      <p style="margin: 0; font-size: 0.875rem; color: var(--text-muted);">If you have a semen analysis, hormone report, scan or lab culture, you can select it here or send it directly on WhatsApp after submitting.</p>
    </div>

    <div class="chwh-field">
      <label for="c-file">Test result file (PDF, JPG or PNG — max 5MB)</label>
      <input type="file" id="c-file" accept=".pdf,image/jpeg,image/png" style="padding: 10px;">
      <div id="c-file-status" style="font-size: 0.8125rem; color: var(--green-deep); margin-top: 6px;">
        ${consultState.documentMeta ? `Selected: ${escapeHtml(consultState.documentMeta.name)} (${consultState.documentMeta.size})` : 'No file selected (optional).'}
      </div>
    </div>

    <div class="consult-actions-row">
      <button type="button" id="btn-step3-back" class="chwh-btn chwh-btn-secondary">Back</button>
      <button type="button" id="btn-step3-next" class="chwh-btn chwh-btn-primary">Continue</button>
    </div>
  `;

  document.getElementById('c-file').addEventListener('change', (e) => {
    const file = e.target.files[0];
    const status = document.getElementById('c-file-status');
    if (!file) {
      consultState.documentMeta = null;
      status.textContent = 'No file selected (optional).';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert('Please choose a file smaller than 5MB.');
      e.target.value = '';
      return;
    }
    const kb = Math.round(file.size / 1024);
    const size = kb > 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`;
    consultState.documentMeta = { name: file.name, size };
    status.textContent = `Selected: ${file.name} (${size})`;
  });

  document.getElementById('btn-step3-back').addEventListener('click', () => {
    consultState.step = 2;
    renderStep();
  });

  document.getElementById('btn-step3-next').addEventListener('click', () => {
    consultState.step = 4;
    renderStep();
  });
}

function renderStep4(root) {
  const methods = [
    { id: 'whatsapp', label: 'WhatsApp message or call (fastest reply)' },
    { id: 'phone', label: 'Regular phone call' },
    { id: 'email', label: 'Email' },
  ];

  root.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px;">
      <span class="chwh-label">STEP 4 OF 5</span>
      <h2 style="font-size: 1.35rem; margin: 0;">How should we reach you?</h2>
    </div>

    <div class="consult-radio-list" role="radiogroup" aria-label="Preferred contact method">
      ${methods.map((m) => `
        <label class="consult-radio-card ${consultState.preferredContact === m.id ? 'is-selected' : ''}">
          <input type="radio" name="consult_contact" value="${m.id}" ${consultState.preferredContact === m.id ? 'checked' : ''}>
          <span>${m.label}</span>
        </label>
      `).join('')}
    </div>

    <div class="consult-actions-row">
      <button type="button" id="btn-step4-back" class="chwh-btn chwh-btn-secondary">Back</button>
      <button type="button" id="btn-step4-next" class="chwh-btn chwh-btn-primary">Review request</button>
    </div>
  `;

  root.querySelectorAll('input[name="consult_contact"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      consultState.preferredContact = e.target.value;
      root.querySelectorAll('.consult-radio-card').forEach((card) => card.classList.remove('is-selected'));
      e.target.closest('.consult-radio-card')?.classList.add('is-selected');
    });
  });

  document.getElementById('btn-step4-back').addEventListener('click', () => {
    consultState.step = 3;
    renderStep();
  });

  document.getElementById('btn-step4-next').addEventListener('click', () => {
    consultState.step = 5;
    renderStep();
  });
}

function renderStep5(root) {
  const concernObj = CONSULT_CONCERNS.find((c) => c.id === consultState.concern) || CONSULT_CONCERNS[0];

  root.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 6px; margin-bottom: 18px;">
      <span class="chwh-label">STEP 5 OF 5</span>
      <h2 style="font-size: 1.35rem; margin: 0;">Review your request</h2>
    </div>

    <div class="pdp-spec-table" style="margin-bottom: 20px;">
      <div class="pdp-spec-row"><span>Concern</span><span>${escapeHtml(concernObj.label)}</span></div>
      <div class="pdp-spec-row"><span>Full name</span><span>${escapeHtml(consultState.fullName)}</span></div>
      <div class="pdp-spec-row"><span>Phone</span><span>${escapeHtml(consultState.phone)}</span></div>
      ${consultState.email ? `<div class="pdp-spec-row"><span>Email</span><span>${escapeHtml(consultState.email)}</span></div>` : ''}
      <div class="pdp-spec-row"><span>Contact via</span><span style="text-transform: capitalize;">${escapeHtml(consultState.preferredContact)}</span></div>
      <div class="pdp-spec-row"><span>Results attached</span><span>${consultState.documentMeta ? escapeHtml(consultState.documentMeta.name) : 'None'}</span></div>
    </div>

    <div style="padding: 14px 16px; background: var(--tint); border-radius: 8px; font-size: 0.875rem; color: var(--text); margin-bottom: 20px;">
      <strong style="display: block; color: var(--green-deep); margin-bottom: 4px;">Your note</strong>
      ${escapeHtml(consultState.message)}
    </div>

    <div class="consult-actions-row">
      <button type="button" id="btn-step5-back" class="chwh-btn chwh-btn-secondary">Edit details</button>
      <button type="button" id="btn-submit-consult" class="chwh-btn chwh-btn-primary">Submit consultation request</button>
    </div>
  `;

  document.getElementById('btn-step5-back').addEventListener('click', () => {
    consultState.step = 2;
    renderStep();
  });

  document.getElementById('btn-submit-consult').addEventListener('click', async () => {
    const btn = document.getElementById('btn-submit-consult');
    btn.disabled = true;
    btn.textContent = 'Submitting...';

    const payload = {
      full_name: consultState.fullName,
      phone: consultState.phone,
      email: consultState.email || null,
      enquiry_type: 'consultation',
      preferred_contact_method: consultState.preferredContact,
      consultation_area: concernObj.label,
      message: consultState.message,
      additional_responses: {
        document_attached: consultState.documentMeta ? consultState.documentMeta.name : null,
      },
    };

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not submit request');
      consultState.submissionRef = data.reference || 'CRIT-ENQ-RECEIVED';
      consultState.step = 6;
      renderStep();
    } catch (err) {
      alert(err.message || 'Unable to submit right now. Please try again or chat with us on WhatsApp.');
      btn.disabled = false;
      btn.textContent = 'Submit consultation request';
    }
  });
}

function renderConfirmation(root) {
  const waMsg = encodeURIComponent(
    `Hello Criterion Holistic Wellness Home, I just submitted consultation request ${consultState.submissionRef}.`
  );
  root.innerHTML = `
    <div style="padding: 28px 24px; background: var(--tint); border: 1px solid var(--line); border-radius: 12px; display: flex; flex-direction: column; gap: 14px;">
      <span class="chwh-label">REQUEST RECEIVED</span>
      <h2 style="margin: 0; font-size: 1.5rem;">Thank you, ${escapeHtml(consultState.fullName)}.</h2>
      <p style="margin: 0; color: var(--text);">Your consultation request has been received. We will review your note and get back to you within 24 hours.</p>
      <div style="padding: 12px 16px; background: var(--white); border: 1px solid var(--line); border-radius: 8px; font-weight: 600; color: var(--green-deep);">
        Reference: ${escapeHtml(consultState.submissionRef)}
      </div>
      <div class="cta-pair" style="margin-top: 6px;">
        <a href="https://wa.me/2349012367492?text=${waMsg}" target="_blank" rel="noopener noreferrer" class="chwh-btn chwh-btn-primary">Chat on WhatsApp</a>
        <a href="/index.html" class="chwh-btn chwh-btn-secondary">Return home</a>
      </div>
    </div>
  `;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const concernParam = params.get('concern');
  if (concernParam && CONSULT_CONCERNS.some((c) => c.id === concernParam)) {
    consultState.concern = concernParam;
  }
  const productParam = params.get('product');
  if (productParam) {
    consultState.concern = 'formula';
  }
  renderStep();
});
