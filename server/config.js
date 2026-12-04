import dotenv from "dotenv";

dotenv.config();

const REQUIRED = ["MONGO_URL", "PORT"];

const missing = REQUIRED.filter((name) => !process.env[name]?.trim());
if (missing.length > 0) {
  console.error(
    `Missing required environment variable(s): ${missing.join(", ")}.\n` +
      "Copy server/.env.example to server/.env and fill in the values."
  );
  process.exit(1);
}

export const MONGO_URL = process.env.MONGO_URL;
export const PORT = Number(process.env.PORT);
