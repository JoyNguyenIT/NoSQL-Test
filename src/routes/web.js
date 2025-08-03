const express = require('express');
const { getHomePage, getAbout, postCreateUser, getCreatePage, getUpdateUserPage, postUpdateUserPage } = require('../controllers/home.controller');
const router = express.Router();

router.get('/', getHomePage)

router.post('/create-user', postCreateUser)

router.get('/create-user', getCreatePage)

router.get('/update-user/:id', getUpdateUserPage)

router.post('/update-user/:id', postUpdateUserPage)

module.exports = router