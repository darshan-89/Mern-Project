const mongoose = require('mongoose');
const colors = require('colors');

const connectDB = async () => {
    try {
            await mongoose.connect('mongodb://localhost:27017/doc-appointment-system')
            console.log(`MongoDB connected successfully ${mongoose.connection.host}`.bgGreen.white);
        } catch (error) {
            console.log(`Error in DB connection ${error}`.bgRed.white);
        }
};

module.exports = connectDB;