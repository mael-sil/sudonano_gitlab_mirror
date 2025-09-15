const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const axios = require("axios");
const logger = require("../config/logger");

const userModel = require("../models/userModel");

exports.register = (req, res) => {
  const { mail, username, password } = req.body;
  logger.info(`[Auth Controller] Register attempt for username: ${username}, email: ${mail}`);

  const hashedPassword = bcrypt.hashSync(password, 8);
  logger.debug(`[Auth Controller] Password hashed for user: ${username}`);

  // Insérer l'utilisateur dans la base de données
  userModel.getUserByUsername(username, (err, user) => {
    if (err) {
      logger.error(`[Auth Controller] Error checking username ${username}:`, err);
      return res.status(500).json("Error checking user");
    }

    if (user) {
      logger.warn(`[Auth Controller] Registration failed - Username ${username} already exists`);
      return res.status(409).json({ error: "USERNAME_EXISTS", message: "A user with this username already exists." });
    }

    userModel.getUserByEmail(mail, (err, user) => {
      if (err) {
        logger.error(`[Auth Controller] Error checking email ${mail}:`, err);
        return res.status(500).json("Error checking user");
      }
  
      if (user) {
        logger.warn(`[Auth Controller] Registration failed - Email ${mail} already exists`);
        return res.status(409).json({ error: "MAIL_EXISTS", message: "A user with this email already exists." });
      }

      logger.debug(`[Auth Controller] Creating user ${username} with email ${mail}`);

      userModel.createUser(username, hashedPassword, mail, (err, result) => {
        if (err) {
          logger.error(`[Auth Controller] Error creating user ${username}:`, err);
          return res.status(500).json("Error registering user");
        }

        logger.info(`[Auth Controller] User created successfully: ${username} (ID: ${result.insertId})`);
        console.log("User created successfully:", result);

        const token = jwt.sign({ id: result.insertId }, "your_jwt_secret", {
          expiresIn: "1h",
        });

        logger.info(`[Auth Controller] JWT token generated for user: ${username}`);
        res.status(201).json({ auth: true, token: token, username: username });
      });
    });
  });
};

exports.login = (req, res) => {
  const { username, password } = req.body;
  logger.info(`[Auth Controller] Login attempt for username: ${username}`);

  console.log(req.body);

  userModel.getUserByUsername(username, (err, user) => {
    if (err) {
      logger.error(`[Auth Controller] Error during login for ${username}:`, err);
      return res.status(500).json("Error logging in");
    }
    if (!user) {
      logger.warn(`[Auth Controller] Login failed - User ${username} not found`);
      return res.status(401).json("Invalid credentials");
    }

    const passwordIsValid = bcrypt.compareSync(password, user.password);

    if (!passwordIsValid) {
      logger.warn(`[Auth Controller] Login failed - Invalid password for user: ${username}`);
      return res.status(401).json("Invalid credentials");
    }

    const token = jwt.sign({ id: user.id }, "your_jwt_secret", {
      expiresIn: "1h",
    });

    logger.info(`[Auth Controller] User logged in successfully: ${username} (ID: ${user.id})`);
    console.log("User logged in:", user);

    console.log(token);

    res.status(200).json({ auth: true, token: token, username: username });
  });
};

exports.verifyToken = (req, res) => {
  logger.info(`[Auth Controller] Token verification request from IP: ${req.ip}`);

  console.log("verifyToken")
  console.log("headers:", req.headers)
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    logger.warn(`[Auth Controller] Token verification failed - No token provided from IP: ${req.ip}`);
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  jwt.verify(token, "your_jwt_secret", (err, decoded) => {
    if (err) {
      logger.warn(`[Auth Controller] Token verification failed - Invalid/expired token from IP: ${req.ip}`, err);
      return res.status(403).json({ message: "Invalid or expired token" });
    }

    req.user = decoded;
    logger.info(`[Auth Controller] Token verified successfully for user ID: ${decoded.id}`);

    res.status(200).json({ message: "Token is valid", user: req.user });
  });
};
