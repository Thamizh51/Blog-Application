import express from 'express';
import dotenv from 'dotenv'
import {validateSignin} from './middlewares/requestMiddleware.mjs';
import cors from "cors"
import mongoose from 'mongoose'
import connectDB from './db.mjs'
import {User,Post} from './schema.mjs'
import bcrypt from 'bcryptjs'
import postRoutes from './postRoutes.mjs'

dotenv.config()
const app = express();
app.use(cors())

app.use(express.json());
app.use('/posts',postRoutes)

app.post("/signin", validateSignin, async (req, res) => {
    try {
      console.log("Request Received");
  
      const { email, password } = req.body;
  
      const user = await User.findOne({ email });
  
      if (!user) {
        return res.status(401).json({
          message: "Invalid email or password",
        });
      }
  
      // Compare password with hashed password in database
      const isPasswordValid = await bcrypt.compare(
        password,
        user.password
      );
  
      if (!isPasswordValid) {
        return res.status(401).json({
          message: "Invalid email or password",
        });
      }
  
      // Login successful
      res.status(200).json({
        message: "Successfully signed in",
        user: {
          id: user._id,
          username: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
        },
      });
    } catch (error) {
      console.error("Signin error:", error);
  
      res.status(500).json({
        message: "Signin failed",
      });
    }
  });

app.post("/register", validateSignin, async (req, res) => {
    try {
      const { name, email, password, phone } = req.body;
  
      const existingUser = await User.findOne({ email });
  
      if (existingUser) {
        return res.status(409).json({
          message: "Email already registered",
        });
      }
  
      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await User.create({
        name,
        email,
        password: hashedPassword,
        phone,
      });
  
      res.status(201).json({
        message: "Successfully Registered",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
        },
      });
    } catch (error) {
      console.error("Registration error:", error);
  
      res.status(500).json({
        message: "Registration failed",
        error: error.message,
      });
    }
  });

const startServer = async () => {
    await connectDB();
    

    app.listen(3000, () => {
        console.log('Server running on port 3000');
    });
};

startServer();
