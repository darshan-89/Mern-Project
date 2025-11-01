const userModel = require('../models/userModels');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const registerController = async(req, res) => {
    try {
        console.log('Register request body:', req.body);
        const existingUser = await userModel.findOne({email: req.body.email});
        if(existingUser) {
            console.log('User already exists:', req.body.email);
            return res.status(200).send({
                success: false,
                message: "User already exists"
            });
        }
        const password = req.body.password;
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        req.body.password = hashedPassword;
        const newUser = new userModel(req.body);
        await newUser.save();
        console.log('User registered successfully:', newUser.email);
        res.status(201).send({
            success: true,
            message: "User registered successfully",
            newUser
        });
    } catch (error) {
        console.log('Error in registration:', error);
        res.status(500).send({
            success: false,
            message: `Error in registration ${error.message}`,
            error
        });
    }
};

const loginController = async (req,res) => {
    try {
        const user = await userModel.findOne({email: req.body.email});
        if(!user) {
            return res.status(200).send({
                success: false,
                message: "User does not exist"
            });
        }
        const isMatch = await bcrypt.compare(req.body.password, user.password);
        if(!isMatch) {
            return res.status(200).send({
                success: false,
                message: "Invalid email or password"
            });
        }
        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: '1d'});
        res.status(200).send({
            success: true,
            message: "Login successful",
            user,
            token
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: `Error in login ${error.message}`,
            error
        });
    }
}

const authCtrl = async (req, res) => {
    try {
        const user = await userModel.findById(req.body.userID);
        if(!user) {
            return res.status(200).send({
                success: false,
                message: "User does not exist"
            });
        }else {
            res.status(200).send({
                success: true,
                data: {
                   name: user.name,
                    email: user.email,
                    isAdmin: user.isAdmin,
                    createdAt: user.createdAt
                }
            });
        }
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: `Auth error ${error.message}`,
            error
        });
    }
};

module.exports = { loginController, registerController, authCtrl };