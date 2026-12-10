import dotenv from "dotenv";
import { fileURLToPath } from "url";
// load the .env file from the MyPortfolio folder (works from any terminal folder)
dotenv.config({
  path: fileURLToPath(new URL("../.env", import.meta.url)),
  quiet: true,
});
const config = {
  env: process.env.NODE_ENV || "development",
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET || "YOUR_secret_key",
  mongoUri: process.env.MONGODB_URI || "mongodb://localhost:27017/Portfolio",
};
export default config;
