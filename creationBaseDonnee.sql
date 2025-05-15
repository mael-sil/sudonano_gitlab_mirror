CREATE TABLE accounts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100),
    UNIQUE(username),
    UNIQUE(email)
);


CREATE TABLE victories (
    user_id INT PRIMARY KEY,
    solo_games INT DEFAULT 0,
    solo_wins INT DEFAULT 0,
    multiplayer_games INT DEFAULT 0,
    multiplayer_wins INT DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES accounts(id) ON DELETE CASCADE
);