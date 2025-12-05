const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;
const product = new Schema({
    id: { type: ObjectId }, //khóa chính
    name: { type: String },
    description: { type: String },
    price: { type: Number },
    quantity: { type: Number },
    status: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
    category: { type: ObjectId, ref: 'category' } //khóa ngoại
});
module.exports = mongoose.models.product || mongoose.model('product', product);