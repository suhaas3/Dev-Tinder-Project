// Load environment variables
require("dotenv").config();
const express = require('express');
const connectDb  = require('./src/config/database');
const cookieParser = require('cookie-parser');
const cors = require('cors');

// Import routes
const authRouter = require('./src/routes/auth');
const profileRouter = require('./src/routes/profile');
const requestRouter = require('./src/routes/request');
const userRouter = require('./src/routes/user');


// Create an express app
const app = express();

// Define a port
const PORT = process.env.PORT || 3333;

//convert all the json data into javaScript object
app.use(express.json())
app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use('/', authRouter);
app.use('/', profileRouter);
app.use('/', requestRouter);
app.use('/', userRouter);



console.log("Type of connectDb:", typeof connectDb);
console.log("MongoDB URI loaded:", !!process.env.MONGO_URI);
// Start the server
connectDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is listening at http://localhost:${PORT}`);
    });
    console.log("Database is Connected successfully...");
  })
  .catch((err) => {
    console.log("Connection Error:", err.message);
  })

