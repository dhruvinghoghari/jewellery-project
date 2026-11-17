const  mongoose  = require("mongoose")

async function ConnectedDB() {
    try {
        await mongoose.connect(process.env.MONGO_URL)
         console.log("Database connected successfully ");
    } catch (error) {
        console.log("database is not connected",error);
        process.exit(1)
    }
}

module.exports =ConnectedDB