(function () {
  'use strict';
  const setStatus = (form, type, message) => {
    const status = form.querySelector('.form-status');
    if (!status) return;
    status.className = 'form-status is-visible ' + type;
    status.textContent = message;
  };
  const localDate = (date) => {
    const y = date.getFullYear(), m = String(date.getMonth() + 1).padStart(2, '0'), d = String(date.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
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
    setStatus(form, 'pending', 'Submitting your availability enquiry to the configured backend…');
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), window.SR_CONFIG.requestTimeoutMs);
    try {
      const response = await fetch(window.SR_CONFIG.endpoints.guestHouseEnquiry, {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ ...result.data, recipientEmail: window.SR_CONFIG.contacts.email, enquiryType: 'guest-house-availability', submittedAt: new Date().toISOString() }),
        signal: controller.signal
      });
      if (!response.ok) throw new Error('Enquiry endpoint returned ' + response.status);
      let acknowledgement = {};
      try { acknowledgement = await response.json(); } catch (_) { acknowledgement = {}; }
      const reference = acknowledgement.reference || acknowledgement.enquiryId;
      setStatus(form, 'success', 'The backend accepted your email enquiry. ' + (reference ? 'Reference: ' + reference + '. ' : '') + 'Our team will contact you about availability. No reservation has been made automatically.');
      form.reset();
    } catch (error) {
      const message = error.name === 'AbortError' ? 'The enquiry service took too long to respond.' : 'The enquiry service is not connected yet, so your details were not sent.';
      setStatus(form, 'error', message + ' You can use Check Availability to choose Ramesh or Office WhatsApp instead. No reservation has been made.');
    } finally {
      window.clearTimeout(timer);
      submit.disabled = false;
      submit.innerHTML = original;
      if (window.lucide) window.lucide.createIcons();
    }
  };
  document.querySelectorAll('.js-booking-form').forEach((form) => {
    const checkIn = form.elements.checkIn, checkOut = form.elements.checkOut;
    if (checkIn) checkIn.min = localDate(new Date());
    if (checkOut) {
      const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1); checkOut.min = localDate(tomorrow);
    }
    if (checkIn && checkOut) checkIn.addEventListener('change', () => {
      if (!checkIn.value) return;
      const next = new Date(checkIn.value + 'T00:00:00'); next.setDate(next.getDate() + 1);
      checkOut.min = localDate(next);
      if (checkOut.value && checkOut.value <= checkIn.value) checkOut.value = '';
    });
    form.addEventListener('input', (event) => {
      if (event.target.name && window.SRValidation) window.SRValidation.clearField(form, event.target.name);
      const status = form.querySelector('.form-status'); if (status) status.className = 'form-status';
    });
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const result = validated(form);
      if (!result) return;
      if (window.SRWhatsApp) window.SRWhatsApp.open({ type: 'booking', form });
      else setStatus(form, 'error', 'The WhatsApp contact selector could not be loaded. Please reload the page or call Ramesh or the office.');
    });
    form.addEventListener('sr:email-submit', () => {
      const result = validated(form);
      if (result) sendEmail(form, result);
    });
  });
}());
