 import dotenv from "dotenv";

dotenv.config({ quiet: true });

const requiredEnvironmentVariables = ["MONGODB_URI"];
const missingVariables = requiredEnvironmentVariables.filter(
  (variableName) => !process.env[variableName],
);

if (missingVariables.length > 0) {
  throw new Error(
    `Missing required environment variable(s): ${missingVariables.join(", ")}`,
  );
}
