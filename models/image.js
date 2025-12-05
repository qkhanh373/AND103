const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;
const imageSchema = new Schema({
    id: { type: ObjectId }, //khóa chính
    url: { type: String, required: true },
    productID: { type: ObjectId, ref: 'product', required: true } //khóa ngoại
});
module.exports = mongoose.models.image || mongoose.model('image', imageSchema);