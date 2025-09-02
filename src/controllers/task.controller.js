const { createTask, getTasks, updateTaskById, deleteTaskById } = require("../services/task.service");

const postCreateTask = async (req, res) => {
    const { name, startDate, endDate, description, type, status, usersInfo, projectInfo, id } = req.body;
    const result = await createTask(name, startDate, endDate, description, type, status, usersInfo, projectInfo, id);
    if (result) {
        return res.status(201).json({
            status: "success",
            message: "Get Task successfully",
            data: result
        })
    }
    else {
        return res.status(400).json({
            status: "error",
            message: "Get Task failed",
        })
    }
}

const getAllTasks = async (req, res) => {

    const result = await getTasks(req.query);
    if (result) {
        return res.status(201).json({
            status: "success",
            message: "Task created successfully",
            data: result
        })
    }
    else {
        return res.status(400).json({
            status: "error",
            message: "Task created failed",
        })
    }
}

const putUpdateTask = async (req, res) => {
    const { name, startDate, endDate, description, type, status, usersInfor, projectInfor, _id } = req.body;
    const result = await updateTaskById(name, startDate, endDate, description, type, status, usersInfor, projectInfor, _id);
    if (result) {
        return res.status(201).json({
            status: "success",
            message: "Task update successfully",
            data: result
        })
    }
    else {
        return res.status(400).json({
            status: "error",
            message: "Task update failed",
        })
    }
}

const deleteTask = async (req, res) => {
    const { _id } = req.body;
    const result = await deleteTaskById(_id);
    if (result) {
        return res.status(201).json({
            status: "success",
            message: "Task update successfully",
            data: result
        })
    }
    else {
        return res.status(400).json({
            status: "error",
            message: "Task update failed",
        })
    }
}

module.exports = { postCreateTask, getAllTasks, putUpdateTask, deleteTask }