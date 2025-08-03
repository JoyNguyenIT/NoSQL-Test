const { name } = require("ejs");
const connection = require("../config/database");
const { getAllUser, getUserById, postUpdateUser } = require("../services/user.service");


const getHomePage = async (req, res) => {
    const users = await getAllUser();
    return res.render('home', { listUsers: users });
}

const getAbout = (req, res) => {
    res.send('About birds');
}

const getCreatePage = (req, res) => {
    return res.render('create')
}

const postCreateUser = async (req, res) => {
    const { email, nanme, city } = req.body
    // const connPromise = connection.promise()
    // const [rows, fields] = await connPromise.query(
    //     `INSERT INTO Users (email, name, city) 
    //     VALUES (${email}, ${name}, ${city})`
    // );
    connection.query(
        'INSERT INTO Users (email, name, city) VALUES (?, ?, ?)',
        [email, name, city],
        function (err, results, fields) {
            if (err) {
                return res.status(500).send("Insert failed");
            }
            return res.send("Insert successful");
        }
    );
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
    res.redirect('/')
}

module.exports = { getHomePage, getAbout, postCreateUser, getCreatePage, getUpdateUserPage, postUpdateUserPage }