let students = ['An', 'Binh', 'Chi', 'Dung'];

let findStudents = function(students, name) {
    return (students.find(eachName => eachName === name) === name) ? true : false;
};

console.log(findStudents(students, 'Chi'));
console.log(findStudents(students, 'Minh'));
console.log(findStudents(students, 'An'));