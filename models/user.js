const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;
const userSchema = new Schema({
    id: { type: ObjectId }, // khóa chính
    name: { type: String },
    email: { type: String },
    password: { type: String },
    phone: { type: String },
    role: { type: String },
    status: { type: Boolean }
});

module.exports = mongoose.models.user || mongoose.model('user', userSchema);