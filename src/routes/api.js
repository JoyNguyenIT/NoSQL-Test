const express = require('express');

const { getAllUser, postCreateUser, getUserById, putUpdateUser, deleteUpdateUser, postUploadImage, postUploadMultipleImages, } = require('../controllers/api.controller');
const { postCreateCustomer, postCreateListCustomer, putUpdateCustomer, getAllCustomer, deleteCustomer, deleteMultipleCustomer } = require('../controllers/customer.controller');
const { postCreateProject, getProjects, deleteProject, updateProject } = require('../controllers/project.controller');
const { postCreateTask, getAllTasks, putUpdateTask, deleteTask } = require('../controllers/task.controller');
const routerAPI = express.Router();


routerAPI.get('/users', getAllUser);
routerAPI.post('/users', postCreateUser);
routerAPI.get('/users/:id', getUserById);
routerAPI.put('/users/', putUpdateUser);
routerAPI.delete('/users/', deleteUpdateUser);

routerAPI.post("/upload", postUploadImage);
routerAPI.post("/upload-multiple", postUploadMultipleImages);
routerAPI.post("/customer", postCreateCustomer);
routerAPI.get("/customer", getAllCustomer);
routerAPI.put("/customer", putUpdateCustomer);
routerAPI.post("/customer-list", postCreateListCustomer);
routerAPI.delete("/customer", deleteCustomer);
routerAPI.delete("/customer-many", deleteMultipleCustomer);

routerAPI.post("/project", postCreateProject);
routerAPI.get("/project", getProjects);
routerAPI.delete("/project", deleteProject);
routerAPI.put("/project", updateProject);

routerAPI.post("/task", postCreateTask);
routerAPI.get("/task", getAllTasks);
routerAPI.put("/task", putUpdateTask);
routerAPI.delete("/task", deleteTask);

module.exports = routerAPI;