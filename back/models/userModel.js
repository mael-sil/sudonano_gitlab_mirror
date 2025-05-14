const connection = require('../config/db');

exports.createUser = (username, hashedPassword, mail, callback) => {
    connection.query('INSERT INTO accounts (username, password, email) VALUES (?, ?, ?)', [username, hashedPassword, mail], (err, result) => {
        if (err) {
            return callback(err);
        }
        callback(null,result);
    });
}

exports.getUserByUsername = (username, callback) => {
    const query = 'SELECT * FROM accounts WHERE username = ?';
    connection.query(query, [username], (err, results) => {
        if (err) return callback(err);
        callback(null, results[0]);
    });
};


exports.getUserByEmail = (email, callback) => {
    const query = 'SELECT * FROM accounts WHERE email = ?';
    connection.query(query, [email], (err, results) => {
        if (err) return callback(err);
        callback(null, results[0]);
    });
};


exports.getUserId = (username, callback) => {
    const query = 'SELECT * FROM accounts WHERE username = ?';
    connection.query(query, [username], (err, results) => {
        if (err) return callback(err);
        callback(null, results[0].id);
    });
};