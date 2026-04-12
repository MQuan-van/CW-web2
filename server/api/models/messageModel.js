const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const MessageSchema = new Schema(
    {
        senderId: {
        type: String,
        required: true
        },
        senderName: {
        type: String,
        required: true
        },
        senderEmail: {
        type: String,
        required: true
        },
        subject: {
        type: String,
        required: true,
        trim: true
        },
        content: {
        type: String,
        required: true,
        trim: true
        },
        status: {
        type: String,
        enum: ['Unread', 'Read', 'Replied'],
        default: 'Unread'
        },
        reply: {
        type: String,
        default: ''
        }
    },
        { collection:'message' }
);
module.exports = mongoose.model('Message', MessageSchema);