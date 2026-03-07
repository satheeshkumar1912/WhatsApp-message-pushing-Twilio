const Message = require('../models/Message');
const { client, fromWhatsApp } = require('../config/twilio');

exports.sendMessage = async (req, res) => {
  try {
    const { to, message } = req.body;

    if (!to || !message) {
      return res.status(400).json({ message: 'Recipient (to) and message are required' });
    }

    if (!client || !fromWhatsApp) {
      return res.status(500).json({ message: 'Twilio is not configured correctly' });
    }

    const toWhatsApp = `whatsapp:${to}`;

    const twilioResponse = await client.messages.create({
      from: fromWhatsApp,
      to: toWhatsApp,
      body: message,
    });

    const saved = await Message.create({
      user: req.user.id,
      to,
      message,
    });

    return res.status(200).json({
      success: true,
      data: {
        twilioSid: twilioResponse.sid,
        message: saved,
      },
    });
  } catch (err) {
    console.error('SendMessage error:', err);
    return res.status(500).json({ message: 'Failed to send message' });
  }
};

exports.getMessages = async (req, res) => {
  try {
    const messages = await Message.find({ user: req.user.id })
      .sort({ createdAt: -1 });

    return res.json(messages);
  } catch (err) {
    console.error('GetMessages error:', err);
    return res.status(500).json({ message: 'Failed to fetch messages' });
  }
};