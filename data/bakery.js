// The Crumb Co. — business information
// WhatsApp number is read from the WHATSAPP_NUMBER environment variable.
// To change it: set WHATSAPP_NUMBER in your .env file (international format,
// no + or spaces — e.g. 919876543210 for an Indian number).
// The value below is the fallback used when no env var is set.

const whatsappNumber = process.env.WHATSAPP_NUMBER || '917259410763';

const bakery = {
  name: 'The Crumb Co.',
  tagline: 'Home Bakery in Hyderabad',
  phone: '072594 10763',
  phoneDisplay: '072594 10763',
  // WhatsApp number in international format (no + or spaces)
  whatsapp: whatsappNumber,
  address: {
    line1: 'Aparna Sarovar',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500019',
    full: 'Aparna Sarovar, Hyderabad, Telangana 500019'
  },
  hours: {
    days: 'Every day',
    open: '9:00 AM',
    close: '7:00 PM',
    display: 'Every day — 9:00 AM to 7:00 PM'
  },
  social: {
    instagram: '#',
    facebook: '#'
  },
  mapsQuery: 'Aparna Sarovar Hyderabad Telangana 500019',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Aparna+Sarovar+Hyderabad+Telangana+500019'
};

module.exports = bakery;
