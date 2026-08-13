const express = require("express")
const helmet = require("helmet")
const cors = require("cors")
const morgan = require("morgan")

const app = express()

// Global middleware
app.use(helmet())
app.use(cors())
app.use(morgan("dev"))
app.use(express.json())

// parse from data
app.use(express.urlencoded({extended=true}));

// add commentRoute
const commentRoute = require("./routes/commentRoute");

app.use("/api/auth",authRoutes);

app.use("/api", commentRoute);

app.get("/",(req,res)=>{
    res.send("Home page")
});

// Error Middleware

app.use(notFound)
app.use(errorHandler)

module.exports = app