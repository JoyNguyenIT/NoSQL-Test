require('dotenv').config()
const express = require('express');
const configViewEngine = require('./config/view.engine')
const webRoutes = require('./routes/web')

const app = express()

app.use(express.json());
app.use(express.urlencoded());

configViewEngine(app)

const port = process.env.PORT;
const hostname = process.env.HOST_NAME;

app.use('/', webRoutes)



app.listen(port, hostname, () => {
    console.log(`Example app listening on port ${port}`)
})