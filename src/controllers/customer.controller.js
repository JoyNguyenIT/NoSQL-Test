const { createCustomer, createListCustomer, findAllCustomer, updateCustomerById, deleteCustomerById, deleteMultipleCustomerById } = require("../services/customer.service");
const path = require("path");

const postCreateCustomer = async (req, res) => {
    const { name, address, email, phone } = req.body;

    if (!req.files || Object.keys(req.files).length === 0) {
        return res.status(400).send("No files were uploaded.");
    }
    else {
        const image = req.files.image
        const ext = path.extname(image.name);
        const basename = path.basename(image.name, ext);
        let uploadPath = path.join(__dirname, "../public/images", basename + `-${Date.now()}${ext}`);
        const result = await createCustomer(name, email, address, uploadPath, phone);
        if (result) {
            return res.status(201).json({
                status: "success",
                message: "Customer created successfully",
                data: result
            })
        }
        else {
            return res.status(400).json({
                status: "error",
                message: "Customer created failed",
            })
        }

    }


}

const postCreateListCustomer = async (req, res) => {
    const listCustomer = req.body;

    const result = await createListCustomer(listCustomer);
    if (result) {
        return res.status(201).json({
            status: "success",
            code: 200,
            message: "Create customer successful",
            data: result
        })

    }
    else {
        return res.status(201).json({
            status: "Error",
            code: 400,
            message: "Create Customer failed"
        })
    }
}

const getAllCustomer = async (req, res) => {
    const result = await findAllCustomer(req.query);
    if (result && result.listCustomer) {
        return res.status(200).json({
            EC: 0,
            data: result
        })
    }
    else {
        return res.status(400).json({
            EC: -1,
            message: "Get all Customer failed"
        })
    }


}

const putUpdateCustomer = async (req, res) => {
    const { name, id, email, address, phone } = req.body;
    const result = await updateCustomerById(name, id, email, address, phone);
    if (result) {
        return res.status(200).json({
            EC: 0,
            data: result
        })
    }
    else {
        return res.status(400).json({
            EC: -1,
            message: "Update a Customer failed"
        })
    }
}

const deleteCustomer = async (req, res) => {
    const { id } = req.body;
    const result = await deleteCustomerById(id);
    if (result) {
        return res.status(200).json({
            EC: 0,
            message: "Delete a Customer successful"
        })
    }
    else {
        return res.status(400).json({
            EC: -1,
            message: "Update a Customer failed"
        })
    }
}

const deleteMultipleCustomer = async (req, res) => {
    const id = req.body.id;
    const result = await deleteMultipleCustomerById(id);
    if (result) {
        return res.status(200).json({
            EC: 0,
            message: "Delete a Customer successful"
        })
    }
    else {
        return res.status(400).json({
            EC: -1,
            message: "Update a Customer failed"
        })
    }
}

module.exports = { postCreateCustomer, postCreateListCustomer, getAllCustomer, putUpdateCustomer, deleteCustomer, deleteMultipleCustomer }