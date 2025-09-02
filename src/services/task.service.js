const { Task } = require("../models/task");
const aqp = require('api-query-params');

const createTask = async (name, startDate, endDate, description, type, status, usersInfor, projectInfor, taskId) => {
    try {
        if (type == "EMPTY-TASK") {
            const result = await Task.create({ name, startDate, endDate, description, status })
            return result;
        }
        else if (type == "ADD-USER-PROJECT") {
            const result = await Task.findByIdAndUpdate(
                taskId,
                {
                    $push: { usersInfo: usersInfor },
                    $set: { projectInfo: projectInfor }
                },
                { new: true }
            );
            return result;
        }
    } catch (error) {
        console.log(error);
        return null;
    }
}

const getTasks = async (queryString) => {
    try {
        const { page, limit } = aqp(queryString);
        const result = await Task.find({}).skip((page - 1) * limit)
            .limit(limit);
        return result;

    } catch (error) {
        console.log(error);
        return null;
    }
}

const updateTaskById = async (name, startDate, endDate, description, type, status, usersInfor, projectInfor, _id) => {
    try {
        if (type == "UPDATE-TASK") {
            const result = await Task.updateOne({ _id: _id }, {
                name: name,
                startDate: startDate,
                endDate: endDate,
                description: description,
                status: status
            })
            return result;
        }
    } catch (error) {
        console.log(error);
        return null;
    }
}

const deleteTaskById = async (_id) => {
    try {

        const result = await Task.delete({ _id: _id },)
        return result;

    } catch (error) {
        console.log(error);
        return null;
    }
}

module.exports = { createTask, getTasks, updateTaskById, deleteTaskById }