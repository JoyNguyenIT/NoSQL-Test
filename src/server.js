require('dotenv').config()
const express = require('express');
const configViewEngine = require('./config/view.engine')
const webRoutes = require('./routes/web');
const apiRoutes = require('./routes/api');
const connection = require("./config/database");
const fileUpload = require("express-fileupload");



const app = express();
const port = process.env.PORT;
const hostname = process.env.HOST_NAME;
app.use(fileUpload({
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

configViewEngine(app)



app.use('/', webRoutes);
app.use('/api', apiRoutes);




// Catch lỗi toàn cục
app.use((err, req, res, next) => {
    console.error("Lỗi toàn cục:", err.stack);
    res.status(500).send("Something broke!");
});


(async () => {
    try {
        await connection();
        app.listen(port, hostname, () => {
            console.log(`Example app listening on port ${port}`)
        })
    } catch (error) {
        console.log(error)
    }

})()






