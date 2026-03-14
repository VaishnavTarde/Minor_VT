const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please provide an event title'],
    },
    description: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        required: [true, 'Please provide a date'],
    },
    venue: {
        type: String,
        required: [true, 'Please provide a venue'],
    },
    category: {
        type: String,
        enum: ['Tech', 'Non-Tech'],
        default: 'Tech'
    },
    club: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Club',
        required: true,
    },
    registeredStudents: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    }],
}, { timestamps: true });

module.exports = mongoose.model('Event', EventSchema);
