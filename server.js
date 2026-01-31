require("dotenv").config();

const express = require('express');
const mongo = require('./data/mongo');
const app = express();

app.get("/profile", (req, res) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
        return res.status(401).json({ message: 'Authorization header missing' });
    } 
    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        res.status(200).json({ message: 'Profile data', user: decoded });
    } catch (error) {
        return res.status(403).json({ message: 'Invalid or expired token' });   
    }
} );  

// ✅ BODY PARSER (THIS IS THE FIX)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const authRoutes = require('./routes/authroutes');
app.use("/auth", authRoutes);
const studentRoutes = require('./routes/studentroutes');
app.use('/student', studentRoutes);

app.listen(5000, () => {
    console.log('Server is running on port http://localhost:5000');
});
