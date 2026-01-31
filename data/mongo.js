const mongoose = require('mongoose');

mongoose.connect("mongodb://localhost:27017/college")
.then(() => {
    console.log("Connected to MongoDB successfully");
})
.catch((err) => {
    console.error("Error connecting to MongoDB:", err);
});

module.exports = mongoose;