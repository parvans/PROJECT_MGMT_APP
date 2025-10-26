const { default: mongoose } = require("mongoose")


const ConnectDB = async()=>{
    const conn = await mongoose.connect(process.env.MONGO_URL);
    console.log(`MongoDB connected to ${conn.connection.host}`.cyan.underline.bold);
    
};

module.exports = ConnectDB;