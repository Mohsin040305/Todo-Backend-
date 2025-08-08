const express = require("express");
const connectDb = require("./config/dbConnection");
const dotenv = require("dotenv").config();

const taskRoutes = require("./routes/taskRoutes");
const userRoute = require("./routes/userRoute");

const app = express();
connectDb();
app.use(express.json());

app.use("/api/tasks", taskRoutes);
app.use("/api/users", userRoute);

const port = process.env.PORT || 3000;

app.listen(port, () => {
console.log(`Server running at port ${port}`)
});