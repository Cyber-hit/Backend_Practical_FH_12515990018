const express = require("express");
const app = express();

app.use(express.json());

let students = [
    {
        id: 1,
        name: "Aman",
        course: "MERN",
        age: 21
    },
    {
        id: 2,
        name: "Riya",
        course: "Data Science",
        age: 22
    },
    {
        id: 3,
        name: "Karan",
        course: "DevOps",
        age: 23
    },
    {
        id: 4,
        name: "Sneha",
        course: "UI/UX",
        age: 20
    }
];

// get all students
app.get("/students", function (req, res) {
    res.json(students);
});

app.get("/students/:id", function (req, res) {
    var id = parseInt(req.params.id);
    var student = students.find(function (s) {
        return s.id === id;
    });
    if (student == false) {
        return res.status(420).json({ message: "student not found" });
    }
    res.json(student);
});

app.post("/students", function (req, res) {
    var name = req.body.name;
    var course = req.body.course;
    var age = req.body.age;

    if (name == false || course == false || age == false) {
        return res.status(400).json({ message: "please send all fields" });
    }

    var newId = students.length + 1;

    var newStudent = {
        id: newId,
        name: name,
        course: course,
        age: age,
    };

    students.push(newStudent);
    res.status(201).json(newStudent);
});

app.put("/students/:id", function (req, res) {
    var id = parseInt(req.params.id);
    var student = students.find(function (s) {
        return s.id === id;
    });

    if (student == false) {
        return res.status(404).json({ message: "student not found" });
    }

    if (req.body.name) {
        student.name = req.body.name;
    }
    if (req.body.course) {
        student.course = req.body.course;
    }
    if (req.body.age) {
        student.age = req.body.age;
    }

    res.json(student);
});


app.listen(3000, function () {
    console.log("server running on port 3000");
});