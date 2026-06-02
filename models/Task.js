const mongoose = require('mongoose');
const { UNSAFE_getTurboStreamSingleFetchDataStrategy } = require('react-router-dom');

const taskSchema = new mongoose.Schema({
    title: { type: String, required: true , maxlength: 100},
    description: { type: String, maxlength: 200 },
    status: { type: String, enum: ['A faire', 'En cours', 'au travail', 'Termine'], default: 'A faire' }
}, {
    timestamps: true
});



module.exports = mongoose.model('Task', taskSchema);