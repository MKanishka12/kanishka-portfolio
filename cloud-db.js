require("dotenv").config();

const mysql = require("mysql2");
const fs = require("fs");
const path = require("path");

const connection = mysql.createConnection({
    host: process.env.CLOUD_DB_HOST,
    user: process.env.CLOUD_DB_USER,
    password: process.env.CLOUD_DB_PASSWORD,
    database: process.env.CLOUD_DB_NAME,
    port: Number(process.env.CLOUD_DB_PORT),
    ssl: {
    ca: process.env.CLOUD_DB_CA || fs.readFileSync(path.join(__dirname, "ca.pem"))
}
});

connection.connect((err) => {
    if (err) {
        console.error("Cloud database connection failed:", err.message);
        return;
    }

    console.log("Connected to TiDB Cloud successfully!");
});

module.exports = connection;