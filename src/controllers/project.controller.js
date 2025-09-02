const { createProject, findAllProjects, deleteProjectById, updateProjectById } = require("../services/project.service");

const postCreateProject = async (req, res) => {
    const { name, startDate, endDate, description, customerInfor, usersInfor, leader, tasks, type, projectId } = req.body.project;
    const result = await createProject(name, startDate, endDate, description, customerInfor, usersInfor, leader, tasks, type, projectId);
    if (result) {
        return res.status(201).json({
            status: "success",
            message: "Project created successfully",
            data: result
        })
    }
    else {
        return res.status(400).json({
            status: "error",
            message: "Project created failed",
        })
    }
}

const getProjects = async (req, res) => {
    const result = await findAllProjects(req.query);
    if (result) {
        return res.status(201).json({
            status: "success",
            message: "Get projects successfully",
            data: result
        })
    }
    else {
        return res.status(400).json({
            status: "error",
            message: "Get projects failed",
        })
    }
}

const deleteProject = async (req, res) => {
    const result = await deleteProjectById(req.body.id);
    if (result) {
        return res.status(201).json({
            status: "success",
            message: "delete projects successfully",
            data: result
        })
    }
    else {
        return res.status(400).json({
            status: "error",
            message: "delete projects failed",
        })
    }
}

const updateProject = async (req, res) => {
    const { name, startDate, endDate, description, projectId, type, usersInfor } = req.body
    const result = await updateProjectById(projectId, name, startDate, endDate, description, type, usersInfor);
    if (result) {
        return res.status(201).json({
            status: "success",
            message: "update projects successfully",
            data: result
        })
    }
    else {
        return res.status(400).json({
            status: "error",
            message: "update projects failed",
        })
    }
}


module.exports = { postCreateProject, getProjects, deleteProject, updateProject }