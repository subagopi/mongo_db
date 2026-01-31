const jwt=require("jsonwebtoken");

exports.login = (req,res) => {
    const{username,password}=req.body;

    if(username !== "admin" || password !== "admin123") {
        return res.status(401).json({
            message: "Invalid username or password"
        });
    }

    const token = jwt.sign(
        {username: username},
        process.env.JWT_SECRET,
        {expiresIn: "1h"}
    );

    return res.status(200).json({
        message: "Login successful",
        token: token
    });
};

   