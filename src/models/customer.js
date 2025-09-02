const mongoose = require('mongoose');
var mongoose_delete = require('mongoose-delete');
const { Schema } = mongoose;

const customerSchema = new Schema({
    email: String,
    name: { type: String, require },
    address: String,
    image: String,
    phone: String
}, { timestamps: true });

customerSchema.plugin(mongoose_delete, { deletedAt: true, overrideMethods: 'all' });

const Customer = mongoose.model('customer', customerSchema);

module.exports = { Customer, customerSchema }