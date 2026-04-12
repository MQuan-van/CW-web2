const mongoose = require('mongoose');
const Message = mongoose.model('Message');

exports.createMessage = async function(req, res) {
  try {
    const { senderId, senderName, senderEmail, subject, content } = req.body;

    const newMessage = await Message.create({
      senderId,
      senderName,
      senderEmail,
      subject,
      content,
      status: 'Unread'
    });

    res.status(201).json(newMessage);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMessages = async function(req, res) {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyMessages = async function(req, res) {
  try {
    const messages = await Message.find({ senderId: req.params.userId }).sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMessageById = async function(req, res) {
  try {
    const message = await Message.findById(req.params.id);

    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    if (message.status === 'Unread') {
      message.status = 'Read';
      await message.save();
    }

    res.json(message);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.replyMessage = async function(req, res) {
  try {
    const { reply } = req.body;

    const updatedMessage = await Message.findByIdAndUpdate(
      req.params.id,
      {
        reply,
        status: 'Replied'
      },
      { new: true }
    );

    if (!updatedMessage) {
      return res.status(404).json({ message: 'Message not found' });
    }

    res.json(updatedMessage);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};