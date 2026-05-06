import dotenv from "dotenv";

dotenv.config();

if (!process.env.MONGO_URL) {
    throw new Error("MONGO_URL is not defined in the environment variables");
}
if (!process.env.JWT_SECRET_KEY) {
    throw new Error(
        "JWT_SECRET_KEY is not defined in the environment variables",
    );
}
if (!process.env.SMTP_HOST) {
    throw new Error("SMTP_HOST is not defined in the environment variables");
}
if (!process.env.SMTP_PORT) {
    throw new Error("SMTP_PORT is not defined in the environment variables");
}
if (!process.env.SMTP_SECURE) {
    throw new Error("SMTP_SECURE is not defined in the environment variables");
}
if (!process.env.SMTP_USER) {
    throw new Error("SMTP_USER is not defined in the environment variables");
}
if (!process.env.SMTP_PASS) {
    throw new Error("SMTP_PASS is not defined in the environment variables");
}
if (!process.env.SMTP_FROM) {
    throw new Error("SMTP_FROM is not defined in the environment variables");
}
const config = {
    MONGO_URL: process.env.MONGO_URL,
    JWT_SECRET_KEY: process.env.JWT_SECRET_KEY,
    SMTP_HOST: process.env.SMTP_HOST,
    SMTP_PORT: parseInt(process.env.SMTP_PORT, 10),
    SMTP_SECURE: process.env.SMTP_SECURE === "true",
    SMTP_USER: process.env.SMTP_USER,
    SMTP_PASS: process.env.SMTP_PASS,
    SMTP_FROM: process.env.SMTP_FROM,
};

export default config;
