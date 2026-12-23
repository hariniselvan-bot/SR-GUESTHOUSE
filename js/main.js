(function () {
  'use strict';
  const config = window.SR_CONFIG;
  Object.entries(config.contacts).forEach(([key, value]) => {
    if (!value || typeof value !== 'object') return;
    document.querySelectorAll('[data-phone="' + key + '"]').forEach((el) => { el.textContent = value.display; });
    document.querySelectorAll('[data-phone-link="' + key + '"]').forEach((el) => { el.href = 'tel:' + value.tel; });
  });
  document.querySelectorAll('[data-current-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
  if (window.lucide) window.lucide.createIcons({ attrs: { 'aria-hidden': 'true' } });

  const openDialog = (dialog) => {
    if (!dialog) return;
    document.querySelectorAll('dialog[open]').forEach((other) => { if (other !== dialog) other.close(); });
    if (!dialog.open) dialog.showModal();
    document.body.classList.add('modal-open');
  };
  document.querySelectorAll('[data-booking-open]').forEach((button) => button.addEventListener('click', () => openDialog(document.getElementById('booking-dialog'))));
  document.querySelectorAll('[data-overview-open]').forEach((button) => button.addEventListener('click', () => openDialog(document.getElementById('overview-dialog'))));
  document.querySelectorAll('dialog').forEach((dialog) => {
    dialog.querySelectorAll('[data-dialog-close]').forEach((button) => button.addEventListener('click', () => dialog.close()));
    dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => { if (!document.querySelector('dialog[open]')) document.body.classList.remove('modal-open'); });
  });

  const gallery = [
    { src: 'assets/images/deluxe-queen-room.webp', thumb: 'assets/images/deluxe-queen-room-thumb.webp', alt: 'AC Deluxe Queen Room with queen bed and patterned bedding' },
    { src: 'assets/images/deluxe-twin-room.webp', thumb: 'assets/images/deluxe-twin-room-thumb.webp', alt: 'AC Deluxe Twin Room with two single beds and cupboard' },
    { src: 'assets/images/sr-guest-house-entrance.webp', thumb: 'assets/images/sr-guest-house-entrance-thumb.webp', alt: 'Main entrance and gated frontage of SR Guest House' },
    { src: 'assets/images/reception-office.webp', thumb: 'assets/images/reception-office-thumb.webp', alt: 'Reception and office desk inside SR Guest House' }
  ];
  const frame = document.getElementById('room-gallery');
  if (frame) {
    const image = document.getElementById('gallery-main-image');
    const counter = document.getElementById('gallery-counter');
    const thumbButton = document.getElementById('gallery-thumb');
    const thumbImage = thumbButton.querySelector('img');
    let index = 0, changing = false;
    const updateThumb = () => {
      const next = gallery[(index + 1) % gallery.length];
      thumbImage.src = next.thumb;
      thumbImage.alt = 'Next photograph: ' + next.alt;
    };
    const show = (next) => {
      if (changing) return;
      changing = true;
      index = (next + gallery.length) % gallery.length;
      frame.classList.add('is-changing');
      const preload = new Image();
      preload.onload = () => {
        image.src = gallery[index].src;
        image.alt = gallery[index].alt;
        counter.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(gallery.length).padStart(2, '0');
        updateThumb();
        frame.classList.remove('is-changing');
        changing = false;
      };
      preload.onerror = () => { frame.classList.remove('is-changing'); changing = false; };
      preload.src = gallery[index].src;
    };
    document.getElementById('gallery-prev').addEventListener('click', () => show(index - 1));
    document.getElementById('gallery-next').addEventListener('click', () => show(index + 1));
    thumbButton.addEventListener('click', () => show(index + 1));
    frame.tabIndex = 0;
    frame.setAttribute('aria-label', 'Room gallery. Use left and right arrow keys to change photographs.');
    frame.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); show(index - 1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); show(index + 1); }
    });
  }

  const filterButtons = Array.from(document.querySelectorAll('[data-gallery-filter]'));
  const galleryCategories = Array.from(document.querySelectorAll('[data-gallery-category]'));
  if (filterButtons.length && galleryCategories.length) {
    const status = document.querySelector('[data-gallery-status]');
    const names = { all: 'all 12', exterior: '3 exterior', bedrooms: '4 bedroom', bathrooms: '1 bathroom', facilities: '3 facilities', other: '1 other property' };
    filterButtons.forEach((button) => button.addEventListener('click', () => {
      const filter = button.dataset.galleryFilter;
      filterButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle('active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      galleryCategories.forEach((section) => { section.hidden = filter !== 'all' && section.dataset.galleryCategory !== filter; });
      if (status) status.textContent = 'Showing ' + names[filter] + ' photograph' + (filter === 'bathrooms' || filter === 'other' ? '.' : 's.');
    }));
  }

  const lightbox = document.getElementById('gallery-lightbox');
  if (lightbox) {
    const lightboxImage = lightbox.querySelector('img');
    const caption = lightbox.querySelector('#lightbox-caption');
    const counter = lightbox.querySelector('[data-lightbox-counter]');
    const previous = lightbox.querySelector('[data-lightbox-prev]');
    const next = lightbox.querySelector('[data-lightbox-next]');
    const allItems = Array.from(document.querySelectorAll('[data-lightbox]'));
    let visibleItems = [], currentIndex = 0;
    const render = () => {
      const item = visibleItems[currentIndex];
      if (!item) return;
      const source = item.querySelector('img');
      lightboxImage.src = item.dataset.full || source.src;
      lightboxImage.alt = source.alt;
      caption.textContent = item.dataset.caption || source.alt;
      counter.textContent = String(currentIndex + 1).padStart(2, '0') + ' / ' + String(visibleItems.length).padStart(2, '0');
      previous.disabled = visibleItems.length < 2;
      next.disabled = visibleItems.length < 2;
    };
    const move = (step) => {
      if (visibleItems.length < 2) return;
      currentIndex = (currentIndex + step + visibleItems.length) % visibleItems.length;
      render();
    };
    allItems.forEach((item) => item.addEventListener('click', () => {
      visibleItems = allItems.filter((candidate) => {
        const category = candidate.closest('[data-gallery-category]');
        return !category || !category.hidden;
      });
      currentIndex = Math.max(0, visibleItems.indexOf(item));
      render();
      openDialog(lightbox);
    }));
    previous.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    lightbox.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); move(1); }
    });
  }

  const params = new URLSearchParams(window.location.search);
  const roomSelect = document.querySelector('.js-booking-form [name="roomType"]');
  const selectRoom = (room) => {
    if (!roomSelect) return;
    if (room === 'queen') roomSelect.value = 'AC Deluxe Queen Room';
    if (room === 'twin') roomSelect.value = 'AC Deluxe Twin Room';
  };
  selectRoom(params.get('room'));
  document.querySelectorAll('[data-room-choice]').forEach((link) => link.addEventListener('click', (event) => {
    if (!roomSelect) return;
    event.preventDefault();
    selectRoom(link.dataset.roomChoice);
    document.getElementById('booking-form').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  const enquiryType = document.querySelector('.js-enquiry-form [name="enquiryType"]');
  if (enquiryType && params.get('enquiry') === 'business') enquiryType.value = 'business-enquiry';

  document.querySelectorAll('.js-auth-form').forEach((form) => form.addEventListener('submit', (event) => {
    event.preventDefault();
    const status = form.querySelector('.form-status');
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const isRegister = form.dataset.authMode === 'register';
    status.className = 'form-status is-visible error';
    status.textContent = (isRegister ? 'Registration' : 'Sign-in') + ' requires the backend authentication service. No credentials were sent or stored, and no account action was completed.';
  }));
}());
