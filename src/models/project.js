const mongoose = require('mongoose');
var mongoose_delete = require('mongoose-delete');
const { customerSchema } = require('./customer');
const { userSchema } = require('./user');
const { Schema } = mongoose;

const projectSchema = new Schema({
    name: String,
    startDate: String,
    endDate: String,
    description: String,
    customerInfor: [customerSchema],
    usersInfor: [{ type: Schema.ObjectId, ref: "user" }],
    leader: [userSchema],
    tasks: [{ type: Schema.ObjectId, ref: "task" }]
}, { timestamps: true });


projectSchema.plugin(mongoose_delete, { deletedAt: true, overrideMethods: 'all' });

const Project = mongoose.model('project', projectSchema);

module.exports = { Project, projectSchema }