import express from 'express';
import Redis from 'ioredis';

const app = express();
app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

const BANNER_KEY = "app:banner";

app.get("/",(req, res)=>{
    res.json({
        message:"Welcome to Chapter 02 of redis"
    });
});

app.post("/banner", async (req, res) => {
    await redis.set(BANNER_KEY, req.body.message || "Hello World! Redis");
    res.json({success: true});
});

app.get("/banner", async (req, res) => {
    const message = await redis.get(BANNER_KEY);
    res.json({
        message
    });
});

app.delete("/banner", async (req, res) => {
    await redis.del(BANNER_KEY);
    res.json({
        success: true
    });
});

app.get("/banner/exists", async (req, res) => {
    const exists = await redis.exists(BANNER_KEY);

    res.json({
        success: Boolean(exists)
    });
});


app.listen(3000, ()=>{
    console.log(`Your server link is below\nhttp://localhost:${3000}`)
});