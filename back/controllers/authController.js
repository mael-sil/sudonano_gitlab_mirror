const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const axios = require("axios");

const userModel = require("../models/userModel");

exports.register = (req, res) => {
  const { mail, username, password } = req.body;

  const hashedPassword = bcrypt.hashSync(password, 8);

  // Insérer l'utilisateur dans la base de données
  userModel.getUserByUsername(username, (err, user) => {
    if (err) {
      return res.status(500).json("Error checking user");
    }

    if (user) {
      return res.status(409).json({ error: "USERNAME_EXISTS", message: "A user with this username already exists." });
    }

    userModel.getUserByEmail(mail, (err, user) => {
      if (err) {
        return res.status(500).json("Error checking user");
      }
  
      if (user) {
        return res.status(409).json({ error: "MAIL_EXISTS", message: "A user with this email already exists." });
      }




      userModel.createUser(username, hashedPassword, mail, (err, result) => {
        if (err) {
          return res.status(500).json("Error registering user");
        }

        console.log("User created successfully:", result);

        const token = jwt.sign({ id: result.insertId }, "your_jwt_secret", {
          expiresIn: "1h",
        });

        res.status(201).json({ auth: true, token: token, username: username });
      });
    });
  });
};

exports.login = (req, res) => {
  const { username, password } = req.body;

  console.log(req.body);

  userModel.getUserByUsername(username, (err, user) => {
    if (err) {
      return res.status(500).json("Error logging in");
    }
    if (!user) {
      return res.status(401).json("Invalid credentials");
    }

    const passwordIsValid = bcrypt.compareSync(password, user.password);

    if (!passwordIsValid) {
      return res.status(401).json("Invalid credentials");
    }

    const token = jwt.sign({ id: user.id }, "your_jwt_secret", {
      expiresIn: "1h",
    });

    console.log("User logged in:", user);

    console.log(token);

    res.status(200).json({ auth: true, token: token, username: username });
  });
};

exports.verifyToken = (req, res) => {

  console.log("verifyToken")
  console.log("headers:", req.headers)
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  jwt.verify(token, "your_jwt_secret", (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: "Invalid or expired token" });
    }

    req.user = decoded;

    res.status(200).json({ message: "Token is valid", user: req.user });
  });
};
