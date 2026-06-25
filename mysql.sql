CREATE TABLE mobile_details (

    id BIGINT PRIMARY KEY AUTO_INCREMENT,

    searchedNumber VARCHAR(10) NOT NULL UNIQUE,

    status ENUM('FOUND','NOT_FOUND') NOT NULL,

    result LONGTEXT,

    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);