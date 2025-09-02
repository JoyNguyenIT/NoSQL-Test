
const User = require("../models/user");

const getAllUser = async () => {
    const results = await User.find({});
    return results
}

const getUserById = async (id) => {
    const res = await User.findById(id).exec();
    return res;
}

const postUpdateUser = async (id, name, city) => {
    const res = User.updateOne({ _id: id }, { name: name, city: city });
    return res;
}

const postCreateUser = async (email, name, city) => {
    await User.create({ email, name, city });
    return;
}

const handleDeleteUser = async (id) => {
    const res = await User.deleteOne({ _id: id });
    return res;
}

module.exports = { getAllUser, getUserById, postUpdateUser, postCreateUser, handleDeleteUser }