const Student = require('../data/studentmodel');

/**
 * ➕ Add Student
 * Body: { id, name, course }
 */
exports.addStudent = async (req, res) => {
    try {
        const { id, name, course } = req.body;

        if (!id || !name || !course) {
            return res.status(400).json({
                message: "id, name and course are required"
            });
        }

        // check duplicate custom id
        const existingStudent = await Student.findOne({ id });
        if (existingStudent) {
            return res.status(400).json({
                message: "Student with this id already exists"
            });
        }

        const newStudent = new Student({
            id,
            name,
            course
        });

        await newStudent.save();

        res.status(201).json({
            message: "Student added successfully",
            data: newStudent
        });
    } catch (err) {
        res.status(500).json({
            message: "Error adding student",
            error: err.message
        });
    }
};

/**
 * 📄 Get All Students
 */
exports.getStudents = async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json({
            message: "Students retrieved successfully",
            data: students
        });
    } catch (err) {
        res.status(500).json({
            message: "Error retrieving students",
            error: err.message
        });
    }
};

/**
 * ✏️ Update Student (by custom id)
 * URL: /update/:id
 */
exports.updateStudent = async (req, res) => {
    try {
        const id = Number(req.params.id);

        const updatedStudent = await Student.findOneAndUpdate(
            { id: id },        // 👈 custom id match
            req.body,
            { new: true }
        );

        if (!updatedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student updated successfully",
            data: updatedStudent
        });
    } catch (err) {
        res.status(500).json({
            message: "Error updating student",
            error: err.message
        });
    }
};

/**
 * 🗑️ Delete Student (by custom id)
 * URL: /delete/:id
 */
exports.deleteStudent = async (req, res) => {
    try {
        const id = Number(req.params.id);

        const deletedStudent = await Student.findOneAndDelete({ id: id });

        if (!deletedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });
    } catch (err) {
        res.status(500).json({
            message: "Error deleting student",
            error: err.message
        });
    }
};
