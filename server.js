const express = require('express');
const colors = require('colors');
const dotenv = require('dotenv');
const morgan = require('morgan');
const connectDB = require('./config/db');

//dotenv config
dotenv.config();

connectDB();

//rest obj
const app = express();

//middlewares
app.use(morgan('dev'));
app.use(express.json());

app.use('/api/v1/users', require('./routes/userRoutes'));




//routes
app.get('/', (req, res) => {
    res.status(200).send({
        message: "Server is running..."
    });
});

//listen port
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`Server is running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`.bgCyan.white);
});


