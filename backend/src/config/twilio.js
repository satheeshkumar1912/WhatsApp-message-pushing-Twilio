const twilio = require('twilio');

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const phoneNumber = process.env.TWILIO_PHONE_NUMBER;

console.log('Twilio SID from env:', JSON.stringify(accountSid));
console.log('Twilio TOKEN length:', authToken ? authToken.length : 'missing');


if (!accountSid || !authToken || !phoneNumber) {
  console.warn('Twilio environment variables are not fully set.');
}

const client = accountSid && authToken ? twilio(accountSid, authToken) : null;
const fromWhatsApp = phoneNumber ? `whatsapp:${phoneNumber}` : null;

module.exports = {
  client,
  fromWhatsApp,
};
