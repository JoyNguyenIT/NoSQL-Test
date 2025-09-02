const { Customer } = require("../models/customer");
const aqp = require('api-query-params');

const createCustomer = async (name, email, address, urlImage, phone) => {
    try {
        const result = await Customer.create({
            name: name,
            address: address,
            email: email,
            image: urlImage,
            phone: phone
        })
        return result

    } catch (error) {
        console.log(error)
        return null
    }

}

const createListCustomer = async (arr) => {
    try {
        const result = await Customer.insertMany(arr)
        return result

    } catch (error) {
        console.log(error)
        return null
    }

}

const findAllCustomer = async (queryString) => {
    try {
        const { filter, limit } = aqp(queryString);
        let listCustomer = await Customer.find(filter)
            .skip((filter.page - 1) * limit)
            .limit(limit);
        const totalCustomers = await Customer.countDocuments();
        const result = {
            listCustomer: listCustomer,
            totalCustomers: totalCustomers,
            totalPages: Math.ceil(totalCustomers / limit)
        }
        return result;
    } catch (error) {
        return null;
    }
}

const updateCustomerById = async (name, id, email, address, phone) => {
    try {
        const result = await Customer.updateOne({ _id: id }, {
            name: name,
            email: email,
            address: address,
            phone: phone
        });
        console.log(result)
        return result
    } catch (error) {
        console.log(error)
        return null;
    }
}

const deleteCustomerById = async (id) => {
    try {
        const result = await Customer.delete({ _id: id })
        console.log(result)
        return result
    } catch (error) {
        console.log(error)
        return null;
    }
}

const deleteMultipleCustomerById = async (id) => {
    try {
        const result = await Customer.delete({ _id: { $in: id } })
        return result
    } catch (error) {
        console.log(error)
        return null;
    }
}


module.exports = { createCustomer, createListCustomer, findAllCustomer, updateCustomerById, deleteCustomerById, deleteMultipleCustomerById }