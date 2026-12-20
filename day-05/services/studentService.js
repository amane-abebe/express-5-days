
let students = [
    { id: 1, name: "Abebe", age: 22 },
    { id: 2, name: "Hana", age: 21 }
];

let nextId = 3;

// Get all students
const getAllStudents = () => {
    return students;
};

// Find one student
const getStudentById = (id) => {
    return students.find(student => student.id === id);
};

// Create student
const createStudent = (name, age) => {
    const newStudent = {
        id: nextId++,
        name,
        age
    };

    students.push(newStudent);

    return newStudent;
};

// Replace student (PUT)
const replaceStudent = (id, name, age) => {
    const index = students.findIndex(student => student.id === id);

    if (index === -1) {
        return null;
    }

    const updatedStudent = { id, name, age };

    students[index] = updatedStudent;

    return updatedStudent;
};

// Update selected fields (PATCH)
const updateStudent = (id, updates) => {
    const student = getStudentById(id);

    if (!student) {
        return null;
    }

    Object.assign(student, updates);

    return student;
};

// Delete student
const deleteStudent = (id) => {
    const index = students.findIndex(student => student.id === id);

    if (index === -1) {
        return null;
    }

    const [deletedStudent] = students.splice(index, 1);

    return deletedStudent;
};

module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    replaceStudent,
    updateStudent,
    deleteStudent
};
