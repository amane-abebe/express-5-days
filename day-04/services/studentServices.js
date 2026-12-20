let students = [
    { id: 1, name: "Abebe", age: 22 },
    { id: 2, name: "Hana", age: 21 }
];

const getAllStudents = () => {
    return students;
};

const getStudentById = (id) => {
    return students.find(student => student.id === id);
};

const createStudent = (name, age) => {
    const newStudent = {
        id: students.length
            ? Math.max(...students.map(student => student.id)) + 1
            : 1,
        name,
        age
    };

    students.push(newStudent);

    return newStudent;
};

const updateStudent = (id, name, age) => {
    const student = getStudentById(id);

    if (!student) {
        return null;
    }

    student.name = name;
    student.age = age;

    return student;
};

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
    updateStudent,
    deleteStudent
};