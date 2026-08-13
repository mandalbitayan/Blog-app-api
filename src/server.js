const dotenv = require("dotenv")
// Load enviornmental variable
dotenv.config()

const app = require("./app")
const connectDB = require("./config/db")

// connect database
connectDB();

const PORT = process.env.PORT

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
});