const User = require("../models/user");
const { postUploadSingleFile, postUploadMultipleFile } = require("../services/fileUpload.service");

const getAllUser = async (req, res) => {
    const result = await User.find({});
    res.status(200).json({
        errorCode: 0,
        data: result
    })
}

const postCreateUser = async (req, res) => {
    const { name, email, city } = req.body;
    const result = await User.create({
        name: name,
        email: email,
        city: city
    });
    res.status(200).json({
        errorCode: 0,
        data: result
    })
}

const getUserById = async (req, res) => {
    const { id } = req.params
    const result = await User.findById(id);
    res.status(200).json({
        errorCode: 0,
        data: result
    })
}

const putUpdateUser = async (req, res) => {
    const { id, name, email, city } = req.body;
    const result = await User.updateOne(
        { _id: id },
        {
            name: name,
            email: email,
            city: city
        });
    res.status(200).json({
        errorCode: 0,
        data: result
    })
}

const deleteUpdateUser = async (req, res) => {
    const { id } = req.body;
    const result = await User.deleteOne({ _id: id })
    res.status(200).json({
        errorCode: 0,
        data: result
    })
}

const postUploadImage = async (req, res) => {
    // Nếu không có file
    if (!req.files || Object.keys(req.files).length === 0) {
        return res.status(400).send("No files were uploaded.");
    }

    // Lấy file từ request
    let fileUpload = req.files.images;
    const result = await postUploadSingleFile(fileUpload);
    console.log(result);
}

const postUploadMultipleImages = async (req, res) => {
    // Nếu không có file
    if (!req.files || Object.keys(req.files).length === 0) {
        return res.status(400).send("No files were uploaded.");
    }

    // Lấy file từ request
    let filesUpload = req.files.images;
    const result = await postUploadMultipleFile(filesUpload);
    return res.status(201).send(`Upload Success`);
}
module.exports = { getAllUser, postCreateUser, getUserById, putUpdateUser, deleteUpdateUser, postUploadImage, postUploadMultipleImages }