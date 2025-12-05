const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;
const cartSchema = new Schema({
    userID: { type: ObjectId, ref: "user" }, // PK, FK1
    productID: { type: ObjectId, ref: "product" }, // PK, FK2
    quantity: { type: Number },
    updateAt: { type: Date }
});

module.exports = mongoose.models.cart || mongoose.model('cart', cartSchema);