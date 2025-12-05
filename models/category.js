const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;
const categorySchema = new Schema({
    id: { type: ObjectId }, 
    name: { type: String, required: true},
    parentID: { type: ObjectId, ref: 'category'},
});
module.exports = mongoose.models.category || mongoose.model('category', categorySchema);

