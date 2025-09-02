const { Project } = require("../models/project");
const aqp = require('api-query-params');

const createProject = async (name, startDate, endDate, description, customerInfor, usersInfor, leader, tasksId, type, projectId) => {
    try {
        if (type == 'ADD-USER') {
            const project = await Project.findById(projectId);
            for (let i = 0; i < usersInfor.length; i++) {
                project.usersInfor.push(usersInfor[i]);
            }
            await project.save();
            return "add user success"
        }
        else if (type == 'EMPTY-PROJECT') {
            const res = await Project.create({
                name, startDate, endDate, description, customerInfor, leader
            })
            return res;
        }
        else if (type == "ADD-TASKS") {
            const result = await Project.findByIdAndUpdate(
                { _id: projectId },
                {
                    $push: { tasks: { $each: tasksId } }
                },
                { new: true }
            );
            return result
        }

    } catch (error) {
        console.log(error)
        return null
    }
}

const findAllProjects = async (queryString) => {
    const { page, limit, population } = aqp(queryString);
    try {
        let listProjects = await Project.find({}).populate(population).skip((page - 1) * limit)
            .limit(limit);
        return listProjects;
    } catch (error) {
        console.log(error);
        return null;
    }
}

const deleteProjectById = async (id) => {
    try {
        const result = await Project.delete({ _id: id })
        return result
    } catch (error) {
        console.log(error)
        return null;
    }
}

const updateProjectById = async (projectId, name, startDate, endDate, description, type, usersInfor) => {
    try {
        if (type == "REMOVE-USER") {
            const result = await Project.findByIdAndUpdate(
                { _id: projectId },
                { $pull: { usersInfor: { $in: usersInfor } } },
                { new: true }
            );
            return result
        }
        else if (type == "UPDATE-PROJECT") {
            const result = await Project.updateOne({ _id: id }, {
                name: name,
                startDate: startDate,
                endDate: endDate,
                description: description
            })
            return result
        }

    } catch (error) {
        console.log(error)
        return null;
    }
}

module.exports = { createProject, findAllProjects, deleteProjectById, updateProjectById }