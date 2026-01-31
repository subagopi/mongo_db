const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    id: {
        type: Number,      // 👈 your custom id
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true
    },
    course: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model('Student', studentSchema);
