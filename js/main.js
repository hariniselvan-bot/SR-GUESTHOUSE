(function () {
  'use strict';
  const config = window.SR_CONFIG;
  Object.entries(config.contacts).forEach(([key, value]) => {
    if (!value || typeof value !== 'object') return;
    document.querySelectorAll('[data-phone="' + key + '"]').forEach((el) => { el.textContent = value.display; });
    document.querySelectorAll('[data-phone-link="' + key + '"]').forEach((el) => { el.href = 'tel:' + value.tel; });
  });
  document.querySelectorAll('[data-email]').forEach((el) => { el.textContent = config.contacts.email; });
  document.querySelectorAll('[data-email-link]').forEach((el) => { el.href = 'mailto:' + config.contacts.email; });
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
    {
      src: 'assets/images/deluxe-queen-room.webp', thumb: 'assets/images/deluxe-queen-room-thumb.webp',
      srcset: 'assets/images/deluxe-queen-room-thumb.webp 900w, assets/images/deluxe-queen-room.webp 2400w',
      thumbSrcset: 'assets/images/deluxe-queen-room-thumb.webp 900w, assets/images/deluxe-queen-room.webp 2400w',
      width: 2400, height: 1600, thumbWidth: 900, thumbHeight: 600,
      alt: 'AC Deluxe Queen Room with queen bed and patterned bedding'
    },
    {
      src: 'assets/images/deluxe-twin-room.webp', thumb: 'assets/images/deluxe-twin-room-thumb.webp',
      srcset: 'assets/images/deluxe-twin-room-thumb.webp 900w, assets/images/deluxe-twin-room.webp 2400w',
      thumbSrcset: 'assets/images/deluxe-twin-room-thumb.webp 900w, assets/images/deluxe-twin-room.webp 2400w',
      width: 2400, height: 1600, thumbWidth: 900, thumbHeight: 600,
      alt: 'AC Deluxe Twin Room with two single beds and cupboard'
    },
    {
      src: 'assets/images/guest-house-bedroom-03.webp', thumb: 'assets/images/guest-house-bedroom-03-thumb.webp',
      srcset: 'assets/images/guest-house-bedroom-03-thumb.webp 600w, assets/images/guest-house-bedroom-03.webp 853w',
      thumbSrcset: 'assets/images/guest-house-bedroom-03-thumb.webp 600w, assets/images/guest-house-bedroom-03.webp 853w',
      width: 853, height: 1280, thumbWidth: 600, thumbHeight: 900,
      alt: 'Double Bedroom with queen bed, air conditioning and warm wall lighting'
    },
    {
      src: 'assets/images/guest-house-bedroom-04.webp', thumb: 'assets/images/guest-house-bedroom-04-thumb.webp',
      srcset: 'assets/images/guest-house-bedroom-04-thumb.webp 900w, assets/images/guest-house-bedroom-04.webp 1280w',
      thumbSrcset: 'assets/images/guest-house-bedroom-04-thumb.webp 900w, assets/images/guest-house-bedroom-04.webp 1280w',
      width: 1280, height: 853, thumbWidth: 900, thumbHeight: 600,
      alt: 'Double Bedroom with queen bed, mirrored wardrobe and folded blanket'
    }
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
      thumbImage.srcset = next.thumbSrcset;
      thumbImage.width = next.thumbWidth;
      thumbImage.height = next.thumbHeight;
      thumbImage.alt = 'Next photograph: ' + next.alt;
    };
    const show = (next) => {
      if (changing) return;
      changing = true;
      index = (next + gallery.length) % gallery.length;
      frame.classList.add('is-changing');
      const selected = gallery[index];
      const preload = new Image();
      preload.onload = () => {
        image.src = selected.src;
        image.srcset = selected.srcset;
        image.width = selected.width;
        image.height = selected.height;
        image.alt = selected.alt;
        counter.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(gallery.length).padStart(2, '0');
        updateThumb();
        frame.classList.remove('is-changing');
        changing = false;
      };
      preload.onerror = () => { frame.classList.remove('is-changing'); changing = false; };
      preload.srcset = selected.srcset;
      preload.src = selected.src;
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

  document.querySelectorAll('.property-gallery-item[data-width][data-height]').forEach((card) => {
    const image = card.querySelector('img');
    const width = Number(image?.getAttribute('width')) || Number(card.dataset.width);
    const height = Number(image?.getAttribute('height')) || Number(card.dataset.height);
    if (!width || !height) return;
    const orientation = width === height ? 'square' : width > height ? 'landscape' : 'portrait';
    card.dataset.orientation = orientation;
    card.classList.toggle('is-portrait', orientation === 'portrait');
    card.classList.toggle('is-landscape', orientation === 'landscape');
    card.classList.toggle('is-square', orientation === 'square');
    if (image) image.style.aspectRatio = width + ' / ' + height;
  });
  const filterButtons = Array.from(document.querySelectorAll('[data-gallery-filter]'));
  const galleryCategories = Array.from(document.querySelectorAll('[data-gallery-category]'));
  if (filterButtons.length && galleryCategories.length) {
    const status = document.querySelector('[data-gallery-status]');
    const names = {
      all: 'all 15 photographs', exterior: '4 exterior photographs',
      double: '3 Double Bedroom photographs', single: '3 Single Bedroom photographs',
      bathrooms: '2 bathroom photographs', facilities: '3 facilities photographs'
    };
    filterButtons.forEach((button) => button.addEventListener('click', () => {
      const filter = button.dataset.galleryFilter;
      filterButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle('active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      galleryCategories.forEach((section) => { section.hidden = filter !== 'all' && section.dataset.galleryCategory !== filter; });
      if (status) status.textContent = 'Showing ' + names[filter] + '.';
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
    let visibleItems = [], currentIndex = 0, renderToken = 0;
    const render = () => {
      const item = visibleItems[currentIndex];
      if (!item) return;
      const source = item.querySelector('img');
      const fullSource = item.dataset.full || source.src;
      const token = ++renderToken;
      lightbox.classList.add('is-loading');
      const preload = new Image();
      preload.onload = () => {
        if (token !== renderToken) return;
        lightboxImage.removeAttribute('srcset');
        lightboxImage.removeAttribute('sizes');
        lightboxImage.src = fullSource;
        lightboxImage.alt = source.alt;
        if (item.dataset.width) lightboxImage.width = Number(item.dataset.width);
        if (item.dataset.height) lightboxImage.height = Number(item.dataset.height);
        caption.textContent = item.dataset.caption || source.alt;
        counter.textContent = String(currentIndex + 1).padStart(2, '0') + ' / ' + String(visibleItems.length).padStart(2, '0');
        previous.disabled = visibleItems.length < 2;
        next.disabled = visibleItems.length < 2;
        lightbox.classList.remove('is-loading');
      };
      preload.onerror = () => {
        if (token !== renderToken) return;
        caption.textContent = 'This original image could not be loaded. Please try again.';
        lightbox.classList.remove('is-loading');
      };
      preload.src = fullSource;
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

  document.querySelectorAll('.js-auth-form').forEach((form) => form.addEventListener('submit', (event) => {
    event.preventDefault();
    const status = form.querySelector('.form-status');
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const isRegister = form.dataset.authMode === 'register';
    status.className = 'form-status is-visible error';
    status.textContent = (isRegister ? 'Registration' : 'Sign-in') + ' requires the backend authentication service. No credentials were sent or stored, and no account action was completed.';
  }));
}());
