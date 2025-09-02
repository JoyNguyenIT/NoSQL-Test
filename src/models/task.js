const mongoose = require('mongoose');
var mongoose_delete = require('mongoose-delete');
const { customerSchema } = require('./customer');
const { userSchema } = require('./user');
const { projectSchema } = require('./project');
const { Schema } = mongoose;

const taskSchema = new Schema({
    name: String,
    startDate: String,
    endDate: String,
    description: String,
    usersInfo: [userSchema],
    projectInfo: [projectSchema],
    status: String,
}, { timestamps: true });


taskSchema.plugin(mongoose_delete, { deletedAt: true, overrideMethods: 'all' });

const Task = mongoose.model('task', taskSchema);

module.exports = { Task, taskSchema }