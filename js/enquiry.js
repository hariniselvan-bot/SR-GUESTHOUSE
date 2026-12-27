(function () {
  'use strict';
  const setStatus = (form, type, message) => {
    const status = form.querySelector('.form-status');
    if (!status) return;
    status.className = 'form-status is-visible ' + type;
    status.textContent = message;
  };
  const validated = (form) => {
    if (!window.SRValidation) return null;
    const result = window.SRValidation.validateForm(form);
    if (!result.valid) {
      setStatus(form, 'error', 'Please correct the highlighted fields before continuing your enquiry.');
      return null;
    }
    return result;
  };
  const sendEmail = async (form, result) => {
    const submit = form.querySelector('[type="submit"]');
    const original = submit.innerHTML;
    submit.disabled = true;
    submit.textContent = 'Sending email enquiry…';
    setStatus(form, 'pending', 'Submitting your contact enquiry to the configured backend…');
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), window.SR_CONFIG.requestTimeoutMs);
    try {
      const endpoint = form.dataset.endpoint || window.SR_CONFIG.endpoints.contactEnquiry;
      const response = await fetch(endpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ ...result.data, recipientEmail: window.SR_CONFIG.contacts.email, sourcePage: window.location.pathname, submittedAt: new Date().toISOString() }),
        signal: controller.signal
      });
      if (!response.ok) throw new Error('Enquiry endpoint returned ' + response.status);
      let acknowledgement = {};
      try { acknowledgement = await response.json(); } catch (_) { acknowledgement = {}; }
      const reference = acknowledgement.reference || acknowledgement.enquiryId;
      setStatus(form, 'success', 'The backend accepted your email enquiry. ' + (reference ? 'Reference: ' + reference + '. ' : '') + 'Our team will review your message and respond using your supplied contact details.');
      form.reset();
    } catch (error) {
      const message = error.name === 'AbortError' ? 'The enquiry service took too long to respond.' : 'The enquiry service is not connected yet, so your details were not sent.';
      setStatus(form, 'error', message + ' You can use Continue Enquiry on WhatsApp or Call Us Instead.');
    } finally {
      window.clearTimeout(timer);
      submit.disabled = false;
      submit.innerHTML = original;
      if (window.lucide) window.lucide.createIcons();
    }
  };
  document.querySelectorAll('.js-enquiry-form').forEach((form) => {
    const isMinimalContact = form.classList.contains('js-contact-form');
    const panel = form.closest('.contact-form-panel');
    const nextActions = panel ? panel.querySelector('[data-contact-next]') : null;
    const whatsappButton = panel ? panel.querySelector('[data-contact-whatsapp]') : null;
    form.addEventListener('input', (event) => {
      if (event.target.name && window.SRValidation) window.SRValidation.clearField(form, event.target.name);
      const status = form.querySelector('.form-status');
      if (status) status.className = 'form-status';
      if (nextActions) nextActions.hidden = true;
    });
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const result = validated(form);
      if (!result) return;
      if (isMinimalContact) {
        setStatus(form, 'success', 'Your details are validated and your enquiry is ready. Nothing has been sent automatically.');
        if (nextActions) nextActions.hidden = false;
        return;
      }
      const type = form.elements.enquiryType && form.elements.enquiryType.value === 'business-enquiry' ? 'business' : 'contact';
      if (window.SRWhatsApp) window.SRWhatsApp.open({ type, form });
      else setStatus(form, 'error', 'The WhatsApp contact selector could not be loaded. Please reload the page or call Ramesh or the office.');
    });
    if (whatsappButton) {
      whatsappButton.addEventListener('click', () => {
        const result = validated(form);
        if (!result) {
          if (nextActions) nextActions.hidden = true;
          return;
        }
        if (window.SRWhatsApp) window.SRWhatsApp.open({ type: 'contact', form });
        else setStatus(form, 'error', 'WhatsApp could not be opened. Please use Call Us Instead.');
      });
    }
    form.addEventListener('sr:email-submit', () => {
      const result = validated(form);
      if (result) sendEmail(form, result);
    });
  });
}());
