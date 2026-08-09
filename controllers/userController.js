const db = require("../db");

// INSERT USER
const createUser = (req, res) => {

    const { name, email, phone } = req.body;

    const sql = `
        INSERT INTO User (name, email, phone)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [name, email, phone], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Failed to create user",
                error: err.message
            });
        }

        res.status(201).json({
            message: "User created successfully",
            userId: result.insertId
        });
    });
};


// GET ALL USERS
const getUsers = (req, res) => {

    const sql = "SELECT * FROM User";

    db.query(sql, (err, users) => {

        if (err) {
            return res.status(500).json({
                message: "Failed to fetch users",
                error: err.message
            });
        }

        res.status(200).json(users);
    });
};


// DELETE USER
const deleteUser = (req, res) => {

    const { id } = req.params;

    const sql = "DELETE FROM User WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Failed to delete user",
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User deleted successfully"
        });
    });
};


module.exports = {
    createUser,
    getUsers,
    deleteUser
};