import 'dotenv/config'
import app from "./app.js";
import connectDB from "./db/index.js";

const PORT = process.env.PORT || 3000;
console.log(process.env.CLIENT_URL);
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to DB:", err);
  });
