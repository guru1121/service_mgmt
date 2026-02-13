import conn from "../db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { generateAccessToken, generateRefreshToken } from "../utils/token.js";

dotenv.config();

export const register = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  try {
    const hashPassword = await bcrypt.hash(password, 10);
    let sql = "INSERT INTO users(name, email, password) VALUES (?, ?, ?)";
    conn.query(sql, [name, email, hashPassword], (err, result) => {
      if (err?.code === "ER_DUP_ENTRY") return res.status(409).json({ message: "Email already exists" });

      if (err) return res.status(400).json({ message: "error occur", error: err });

      res.status(201).json({ message: "user Registered", id: result.insertId });
    });
  } catch (error) {
    return res.status(400).json({ message: "Error occured", error: error.message });
  }
};

export const login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "all fields required" });
  }
  const sql = "SELECT * FROM users WHERE email = ?";
  
  conn.query(sql, [email], async (err, results) => {
      if (err || results.length === 0) return res.status(401).json({ message: "Invalid credentials" });
      const user = results[0];
      const verifyPass = await bcrypt.compare(password, user.password);
      
      if (!verifyPass) return res.status(401).json({ message: "Invalid Password" });
      
      const accessToken = generateAccessToken(user)
      const refreshToken= generateRefreshToken(user)

      const updateSql = "UPDATE users SET refresh_token = ? WHERE id = ?"
      conn.query(updateSql, [refreshToken, user.id]);
    
    res.status(200).json({ message: "Login Sucessfull" ,accessToken, refreshToken});
  });
};

export const refreshToken = (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) return res.status(401).json({ message: "Refresh token required" });

  jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ message: "Invalid refresh token" });
    const sql = "SELECT * FROM users WHERE id =? AND refresh_token = ?";

    conn.query(sql, [decoded.id, refreshToken], (err, results) => {
      if (err || results.length === 0) {
        return res.status(403).json({ message: "Refresh token not found" });
      }
      const user = results[0];
      const newAccessToken = generateAccessToken(user);
      const newRefreshToken = generateRefreshToken(user);

      const updateSql = "UPDATE users SET refresh_token = ? WHERE id = ?";

      conn.query(updateSql, [newRefreshToken, user.id])

      res.json({accessToken: newAccessToken});
    });
  });
};

export const me = (req, res) => {
  const userId = req.user.id;
  const sql = "SELECT id, name, email, created_at FROM users WHERE id = ?";
  conn.query(sql, [userId], (err, results) => {
    if (err) return res.status(500).json({ message: "Database error" });

    if (results.length === 0) return res.status(404).json({ message: "User not found" });

    res.status(200).json({
      message: "User Api",
      id: results[0].id,
      name: results[0].name,
      email: results[0].email,
      created_at: results[0].created_at,
    });
  });
};

export const logout = (req, res) =>{
    const {userId} = req.body;
    const sql = "UPDATE users SET refresh_token = NULL WHERE id = ?";

    conn.query(sql, [userId], (err)=>{
        if(err) return res.status(500).json({message: "Db error"});

          res.status(200).json({message: "Logout successfully"});
    })
}