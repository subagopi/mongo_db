const express = require('express');
const router = express.Router();

const studentController = require('../controller/studentcontroller');
const { logger, validationStudent } = require('../middleware/studentmiddleware');

router.get('/', logger, studentController.getStudents);
router.post('/add', logger, validationStudent, studentController.addStudent);
router.put('/update/:id', logger, validationStudent, studentController.updateStudent);
router.delete('/delete/:id', logger, studentController.deleteStudent);

module.exports = router;
