const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;
const orderSchema = new Schema({
    id: { type: ObjectId }, // khóa chính
    userID: { type: ObjectId, ref: "user" },
    fullName: { type: String },
    address: { type: String },
    status: { type: Boolean },
    paymentMethod: { type: String },
    createAt: { type: Date }
});

module.exports = mongoose.models.order || mongoose.model('order', orderSchema);