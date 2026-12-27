/* Central frontend configuration. Keep credentials and notification secrets in the backend only. */
window.SR_CONFIG = Object.freeze({
  contacts: Object.freeze({
    ramesh: Object.freeze({ display: '+91 98401 08472', tel: '+919840108472', whatsapp: 'https://wa.me/919840108472' }),
    office: Object.freeze({ display: '+91 93846 76700', tel: '+919384676700', whatsapp: 'https://wa.me/919384676700' }),
    email: 'srguesthouse2025@gmail.com'
  }),
  endpoints: Object.freeze({
    contactEnquiry: '/api/contact/enquiry',
    guestHouseEnquiry: '/api/guest-house/enquiry',
    bookingEnquiry: '/api/booking/enquiry'
  }),
  requestTimeoutMs: 12000
});
