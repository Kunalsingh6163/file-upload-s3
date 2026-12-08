import "./config/env.js";
import app from "./app.js";
import connectDB from "./config/dbConnection.js";

const PORT = process.env.PORT || 4400;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server failed to start:", error.message);
    process.exitCode = 1;
  }
};

startServer();
