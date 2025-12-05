const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;
const reviewSchema = new Schema({
    id: { type: ObjectId }, // khóa chính
    userID: { type: ObjectId, ref: "user" },
    productID: { type: ObjectId, ref: "product" },
    rating: { type: String },
    description: { type: String },
    createAt: { type: Date }
});

module.exports = mongoose.models.review || mongoose.model('review', reviewSchema);