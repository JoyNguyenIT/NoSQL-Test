
const connection = require("../config/database");
const { getAllUser, getUserById, postUpdateUser, postCreateUser, handleDeleteUser } = require("../services/user.service");


const getHomePage = async (req, res) => {
    const users = await getAllUser();
    return res.render('home', { listUsers: users });
}

const getAbout = (req, res) => {
    res.send('About birds');
}

const getCreatePage = (req, res) => {
    return res.render('create');
}

const postCreateUserPage = async (req, res) => {
    const { email, name, city } = req.body;
    await postCreateUser(email, name, city);
    return res.redirect('/')
}

const getUpdateUserPage = async (req, res) => {
    const { id } = req.params
    const userInfor = await getUserById(id)
    res.render('edit', { userInfor: userInfor })
}

const postUpdateUserPage = async (req, res) => {
    const { id } = req.params
    const { name, city } = req.body
    const notification = await postUpdateUser(id, name, city);
    res.redirect('/');
}

const postDeleteUserPage = async (req, res) => {
    const { id } = req.params
    const results = await handleDeleteUser(id);
    res.redirect('/');
}

module.exports = { getHomePage, getAbout, postCreateUserPage, getCreatePage, getUpdateUserPage, postUpdateUserPage, postDeleteUserPage }