import ratelimit from "express-rate-limit";

const limiter = ratelimit({
    windowMs: 60 * 1000, // 1 minute
    max: 5, // Limit each IP to 5 requests per windowMs
    message: "Too many requests from this IP, please try again after a minute",
});

export default limiter;