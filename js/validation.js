(function () {
  'use strict';
  const asDate = (value) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return null;
    const date = new Date(value + 'T00:00:00');
    return Number.isNaN(date.getTime()) ? null : date;
  };
  const today = () => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  };
  const validators = {
    fullName: (v) => v.trim().length >= 2 && v.trim().length <= 100 ? '' : 'Enter your full name (2–100 characters).',
    mobile: (v) => {
      const normalized = v.replace(/[\s()-]/g, '');
      return /^(?:\+91|91)?[6-9]\d{9}$/.test(normalized) ? '' : 'Enter a valid 10-digit Indian mobile number.';
    },
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) && v.length <= 160 ? '' : 'Enter a valid email address.',
    checkIn: (v) => {
      const date = asDate(v);
      if (!date) return 'Select a valid check-in date.';
      return date >= today() ? '' : 'Check-in date cannot be in the past.';
    },
    checkOut: (v, values) => {
      const out = asDate(v), start = asDate(values.checkIn);
      if (!out) return 'Select a valid check-out date.';
      if (start && out <= start) return 'Check-out must be after check-in.';
      return '';
    },
    guests: (v) => Number(v) >= 1 && Number(v) <= 20 ? '' : 'Select the number of guests.',
    roomType: (v) => v ? '' : 'Select a room type.',
    rooms: (v) => Number(v) >= 1 && Number(v) <= 20 ? '' : 'Select the number of rooms.',
    requirements: (v) => v.length <= 1000 ? '' : 'Additional requirements must be under 1,000 characters.',
    enquiryType: (v) => v ? '' : 'Select an enquiry type.',
    message: (v) => v.trim().length >= 10 && v.length <= 2000 ? '' : 'Enter a message between 10 and 2,000 characters.'
  };
  function validateForm(form) {
    const data = Object.fromEntries(new FormData(form).entries());
    const errors = {};
    Object.keys(validators).forEach((name) => {
      if (form.elements[name]) errors[name] = validators[name](String(data[name] || ''), data);
    });
    Object.entries(errors).forEach(([name, message]) => {
      const field = form.elements[name];
      const error = form.querySelector('[data-error-for="' + name + '"]');
      if (field) field.setAttribute('aria-invalid', message ? 'true' : 'false');
      if (error) error.textContent = message;
    });
    const firstName = Object.keys(errors).find((name) => errors[name]);
    if (firstName) form.elements[firstName].focus();
    return { valid: !firstName, data, errors };
  }
  function clearField(form, name) {
    const field = form.elements[name];
    const error = form.querySelector('[data-error-for="' + name + '"]');
    if (field) field.removeAttribute('aria-invalid');
    if (error) error.textContent = '';
  }
  window.SRValidation = { validateForm, clearField };
}());
