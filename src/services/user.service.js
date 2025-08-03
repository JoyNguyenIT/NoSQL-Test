const connection = require("../config/database");

const getAllUser = async () => {
    const [results, fields] = await connection.query('SELECT * FROM Users u');
    return results
}

const getUserById = async (id) => {
    const [results, fields] = await connection.query(`SELECT * FROM Users where Id = ? `, [id]);
    return results[0];
}

const postUpdateUser = async (id, name, city) => {
    const [results, fields] = await connection.query(`UPDATE Users SET Name = ?, City = ? WHERE Id = ?`,
        [name, city, id]);
    return results;
}

module.exports = { getAllUser, getUserById, postUpdateUser }