const express = require('express');
const { getHomePage, getAbout, getCreatePage, getUpdateUserPage, postUpdateUserPage, postCreateUserPage, postDeleteUserPage } = require('../controllers/home.controller');
const router = express.Router();

router.get('/', getHomePage)

router.post('/create-user', postCreateUserPage)

router.get('/create-user', getCreatePage)

router.get('/update-user/:id', getUpdateUserPage)

router.post('/update-user/:id', postUpdateUserPage)

router.post('/delete/:id', postDeleteUserPage)

module.exports = router