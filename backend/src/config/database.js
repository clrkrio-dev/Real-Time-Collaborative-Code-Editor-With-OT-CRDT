
const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,

    min: Number(process.env.DB_POOL_MIN || 2),
    max: Number(process.env.DB_POOL_MAX || 10),

    idleTimeoutMillis: Number(
        process.env.DB_IDLE_TIMEOUT || 30000
    ),

    connectionTimeoutMillis: Number(
        process.env.DB_CONNECTION_TIMEOUT || 5000
    ),
});

// Database connection error handler
pool.on("error", (error) => {
    console.error("Unexpected PostgreSQL error:", error);
});

// Test database connection
const connectDatabase = async () => {
    try {
        const client = await pool.connect();

        console.log("PostgreSQL connected successfully!");

        client.release();
    } catch (error) {
        console.error("PostgreSQL connection failed:", error.message);
        process.exit(1);
    }
};

module.exports = {
    pool,
    connectDatabase
};
