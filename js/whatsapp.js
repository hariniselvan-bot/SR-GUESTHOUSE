(function () {
  'use strict';
  const config = window.SR_CONFIG;
  if (!config || !config.contacts) return;

  const page = document.body.dataset.page || document.title.split('|')[0].trim().toLowerCase();
  const defaults = {
    home: 'Hello, I am interested in SR Guest House. I would like to know more about the accommodation and room availability.',
    about: 'Hello, I would like to know more about SR GROUPS4U.',
    business: 'Hello, I would like to make a business enquiry with SR GROUPS4U.',
    'guest house': 'Hello, I am interested in SR Guest House. I would like to know more about the accommodation and room availability.',
    rooms: 'Hello, I would like to enquire about the rooms at SR Guest House.',
    tariff: 'Hello, I would like to enquire about the SR Guest House room tariff and pricing.',
    gallery: 'Hello, I viewed your Guest House gallery and would like more information.',
    booking: 'Hello, I would like to enquire about booking a room at SR Guest House.',
    contact: 'Hello, I would like to contact SR GROUPS4U regarding an enquiry.',
    general: 'Hello, I would like to contact SR GROUPS4U regarding an enquiry.'
  };
  const pageTypes = {
    'about us': 'about', 'our business': 'business', 'sr guest house': 'guest house',
    'room tariff': 'tariff', 'booking enquiry': 'booking', 'contact us': 'contact',
    'customer dashboard': 'booking', 'admin dashboard': 'general', 'page not found': 'general'
  };
  const defaultType = pageTypes[page] || (defaults[page] ? page : 'general');
  const typeLabels = {
    home: 'SR Guest House enquiry', about: 'About SR GROUPS4U', business: 'Business enquiry',
    'guest house': 'Guest House enquiry', rooms: 'Room enquiry', tariff: 'Room tariff enquiry',
    gallery: 'Gallery enquiry', booking: 'Booking enquiry', contact: 'Contact enquiry', general: 'General enquiry'
  };
  const fieldLabels = {
    fullName: 'Full Name', mobile: 'Mobile Number', email: 'Email Address', checkIn: 'Check-in Date',
    checkOut: 'Check-out Date', guests: 'Number of Guests', roomType: 'Room Type', rooms: 'Number of Rooms',
    requirements: 'Additional Requirements', enquiryType: 'Enquiry Type', message: 'Reason for Calling / Your Enquiry'
  };

  const shell = document.createElement('dialog');
  shell.id = 'whatsapp-dialog';
  shell.className = 'whatsapp-dialog';
  shell.setAttribute('aria-labelledby', 'whatsapp-dialog-title');
  shell.innerHTML = `
    <div class="dialog-shell whatsapp-shell">
      <div class="dialog-header"><div><span class="whatsapp-kicker">DIRECT WHATSAPP ENQUIRY</span><h2 id="whatsapp-dialog-title">Choose your contact</h2><p>Select a recipient. Your message opens for review; nothing is sent automatically.</p></div><button class="dialog-close" type="button" data-whatsapp-close aria-label="Close WhatsApp contact selection"><i data-lucide="x" aria-hidden="true"></i></button></div>
      <div class="dialog-body whatsapp-body">
        <div class="whatsapp-options">
          <article class="whatsapp-option"><div class="whatsapp-option-heading"><i data-lucide="message-circle" aria-hidden="true"></i><span>OPTION 1</span></div><h3>Contact Ramesh</h3><p class="whatsapp-number">${config.contacts.ramesh.display}</p><a class="btn btn-gold whatsapp-recipient" data-recipient="ramesh" href="${config.contacts.ramesh.whatsapp}" target="_blank" rel="noopener noreferrer"><i data-lucide="message-circle" aria-hidden="true"></i>Continue with Ramesh</a></article>
          <article class="whatsapp-option"><div class="whatsapp-option-heading"><i data-lucide="message-circle" aria-hidden="true"></i><span>OPTION 2</span></div><h3>Office WhatsApp</h3><p class="whatsapp-number">${config.contacts.office.display}</p><a class="btn btn-gold whatsapp-recipient" data-recipient="office" href="${config.contacts.office.whatsapp}" target="_blank" rel="noopener noreferrer"><i data-lucide="message-circle" aria-hidden="true"></i>Continue with Office</a></article>
        </div>
        <div class="whatsapp-email-option" data-whatsapp-email-wrap hidden><span>Prefer email?</span><button class="btn btn-dark-outline" type="button" data-whatsapp-email><i data-lucide="mail" aria-hidden="true"></i>Submit by Email Instead</button><small>This separate action uses the configured backend. Email delivery is acknowledged only after a successful server response.</small></div>
        <div class="whatsapp-form-navigation" data-whatsapp-form-nav><span>Need the full enquiry form?</span><a class="text-link" data-whatsapp-form-link href="booking.html">Open the online enquiry form</a></div>
      </div>
    </div>`;
  document.body.appendChild(shell);

  const floating = document.createElement('button');
  floating.type = 'button';
  floating.className = 'floating-whatsapp';
  floating.setAttribute('aria-label', 'WhatsApp enquiry — choose Ramesh or Office');
  floating.innerHTML = '<i data-lucide="message-circle" aria-hidden="true"></i><span>WhatsApp</span>';
  document.body.appendChild(floating);

  let activeForm = null;
  const visiblePrimaryForm = () => {
    const form = document.querySelector('.js-booking-form, .js-enquiry-form');
    if (!form || form.closest('dialog:not([open])')) return null;
    return form;
  };
  const buildMessage = (context) => {
    const type = context.type || defaultType;
    const lines = [context.message || defaults[type] || defaults.general, '', 'Enquiry: ' + (typeLabels[type] || typeLabels.general), 'Page: ' + document.title];
    if (context.roomType) lines.push('Preferred Room: ' + context.roomType);
    if (context.form) {
      const data = new FormData(context.form);
      lines.push('', 'Customer details:');
      Object.entries(fieldLabels).forEach(([name, label]) => {
        const value = String(data.get(name) || '').trim();
        if (value) lines.push(label + ': ' + value);
      });
    }
    return lines.join('\n');
  };

  function openWhatsAppEnquiry(options) {
    const context = options || {};
    activeForm = context.form || null;
    const message = buildMessage(context);
    shell.querySelectorAll('[data-recipient]').forEach((link) => {
      const recipient = link.dataset.recipient;
      const contact = config.contacts[recipient];
      const base = contact.whatsapp || ('https://wa.me/' + contact.tel.replace(/\D/g, ''));
      link.href = base + '?text=' + encodeURIComponent(message);
    });
    const emailWrap = shell.querySelector('[data-whatsapp-email-wrap]');
    const formNav = shell.querySelector('[data-whatsapp-form-nav]');
    emailWrap.hidden = !activeForm || activeForm.classList.contains('js-contact-form');
    formNav.hidden = !!activeForm;
    if (!activeForm) {
      const bookingContext = ['home', 'guest house', 'rooms', 'tariff', 'gallery', 'booking'].includes(context.type || defaultType);
      const formLink = shell.querySelector('[data-whatsapp-form-link]');
      formLink.href = bookingContext ? 'booking.html' : 'contact.html#enquiry-form';
      if (context.roomType) formLink.href = 'booking.html?room=' + (context.roomType.includes('Twin') ? 'twin' : 'queen') + '#booking-form';
    }
    document.querySelectorAll('dialog[open]').forEach((dialog) => { if (dialog !== shell) dialog.close(); });
    if (!shell.open) shell.showModal();
    document.body.classList.add('modal-open');
  }

  document.querySelectorAll('[data-whatsapp-enquiry]').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      const form = trigger.closest('form') || visiblePrimaryForm();
      openWhatsAppEnquiry({
        type: trigger.dataset.whatsappEnquiry || defaultType,
        message: trigger.dataset.enquiryMessage || '',
        roomType: trigger.dataset.roomType || '',
        form
      });
    });
  });
  floating.addEventListener('click', () => openWhatsAppEnquiry({ type: defaultType, form: visiblePrimaryForm() }));
  shell.querySelector('[data-whatsapp-close]').addEventListener('click', () => shell.close());
  shell.addEventListener('click', (event) => { if (event.target === shell) shell.close(); });
  shell.addEventListener('close', () => { if (!document.querySelector('dialog[open]')) document.body.classList.remove('modal-open'); });
  shell.querySelectorAll('[data-recipient]').forEach((link) => link.addEventListener('click', () => shell.close()));
  shell.querySelector('[data-whatsapp-form-link]').addEventListener('click', () => shell.close());
  shell.querySelector('[data-whatsapp-email]').addEventListener('click', () => {
    if (!activeForm) return;
    const form = activeForm;
    shell.close();
    form.dispatchEvent(new CustomEvent('sr:email-submit'));
  });

  const menuToggle = document.querySelector('.menu-toggle');
  if (menuToggle) {
    const syncFloating = () => { floating.hidden = menuToggle.getAttribute('aria-expanded') === 'true'; };
    new MutationObserver(syncFloating).observe(menuToggle, { attributes: true, attributeFilter: ['aria-expanded'] });
    syncFloating();
  }
  let collisionQueued = false;
  const updateFloatingCollision = () => {
    collisionQueued = false;
    if (floating.hidden || shell.open) return;
    const floatRect = floating.getBoundingClientRect();
    const controls = document.querySelectorAll('main a, main button, main input, main select, main textarea, .site-footer a, .site-footer button');
    const obscured = Array.from(controls).some((control) => {
      if (control.closest('dialog:not([open])')) return false;
      const rect = control.getBoundingClientRect();
      if (!rect.width || !rect.height || rect.bottom < 0 || rect.top > window.innerHeight) return false;
      return !(rect.right <= floatRect.left || rect.left >= floatRect.right || rect.bottom <= floatRect.top || rect.top >= floatRect.bottom);
    });
    floating.classList.toggle('is-obscured', obscured);
  };
  const queueCollisionCheck = () => {
    if (collisionQueued) return;
    collisionQueued = true;
    window.requestAnimationFrame(updateFloatingCollision);
  };
  window.addEventListener('scroll', queueCollisionCheck, { passive: true });
  window.addEventListener('resize', queueCollisionCheck);
  document.addEventListener('focusin', queueCollisionCheck);
  window.requestAnimationFrame(updateFloatingCollision);

  window.SRWhatsApp = Object.freeze({ open: openWhatsAppEnquiry });
}());
