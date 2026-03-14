import pool from "../config/db.js";
import bcrypt from 'bcryptjs'
import { generateToken } from "../lib/generateToken.js";
import { cookieOptions } from "../lib/cookieOptions.js";

export const register = async (req, res) => {
    try {
        const {name,email,password}= req.body;
        if (!name || !email || !password) {
            return res.status(400).json({message:"Please fill all the fields"});
        }
        const userExists = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
        if (userExists.rows.length>0){
            return res.status(400).json({message:"User already exists"});
        }
        const hashedPassword = await bcrypt.hash(password,10);
        const user = await pool.query(
            "INSERT INTO users (name,email,password) VALUES ($1,$2,$3) RETURNING id, name, email", 
            [name,email,hashedPassword]
        );

        const token = generateToken(user.rows[0].id);

        res.cookie("token",token,cookieOptions);
        
        res.status(201).json({message:"User created successfully", user:user.rows[0]});
    } catch (error) {
        console.log(error.message);
        res.status(500).json({message:"Server error"});
    }
}

export const login = async(req,res)=>{
    try {
        const  {email,password} = req.body;
        if (!email || !password) {
            return res.status(400).json({message:"Please fill all the fields"});
        }
        const user = await pool.query("SELECT * FROM users WHERE email = $1", [email]);

        if (user.rows.length===0){
            return res.status(400).json({message:"User does not exist"});
        }

        const comparePassword = await bcrypt.compare(password,user.rows[0].password);
        if (!comparePassword){
            return res.status(400).json({message:"Invalid password"});
        }
        const token = generateToken(user.rows[0].id);
        res.cookie("token",token,cookieOptions);
        res.status(200).json({message:"User logged in successfully", user:user.rows[0]});
    } catch (error) {
        console.log(error.message);
        res.status(500).json({message:"Server error"});
    }
}

export const logout = async(req,res)=>{
    res.clearCookie("token",cookieOptions);
    res.status(200).json({message:"User logged out successfully"});
}

export const profile = async(req,res)=>{
    try {
        res.json(req.user);
    } catch (error) {
        console.log(error.message);
        res.status(500).json({message:"Server error"});
    }
}