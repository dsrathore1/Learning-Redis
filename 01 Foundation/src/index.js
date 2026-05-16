import express from "express";
import Redis from "ioredis";
import mongoose from "mongoose";


const app = express();
const PORT = process.env.PORT || 8000;

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Redis Learning journey"
    })
});

app.get("/redis", async (req, res) => {
    const reply = await redis.ping();
    res.json({
        redis: reply
    });
});

app.get("/mongo", async (req, res) => {
    const url = process.env.MONGO_URL || 'mongodb://localhost:27017/redis_DB'

    if (mongoose.connection.readyState === 0) {
        await mongoose.connect(url)
    }

    res.json({
        mongo: "Connection Established!",
        database: mongoose.connection.name
    });
});

app.listen(8000, () => {
    console.log(`Your Server is running\nCheck on link : http://localhost:${PORT}`)
});