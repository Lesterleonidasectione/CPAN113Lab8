const student = {
    name: "Lester",
    age: 25,
    enrolled: true,
    courses: ["JavaScript", "Web Development", "Databases"],

    displayInfo() {
    return `Student: ${this.name}, Age: ${this.age}`;
    },

    addCourse(newCourse) {
    this.courses.push(newCourse);
    },

    totalCourses() {
        return this.courses.length;
    }
};

console.log(student.name);
console.log(student.age);
console.log(student.displayInfo());

const jsonString = JSON.stringify(student);
console.log(jsonString);

const parsedStudent = JSON.parse(jsonString);
console.log(parsedStudent);

const { name, courses } = student;
console.log(name, courses);

const scores = [85, 92, 78, 90];
const [firstScore, secondScore] = scores;
console.log(firstScore, secondScore);

const clonedStudent = { ...student, graduationYear: 2026 };
console.log(clonedStudent);

const newCourses = ["Cloud Computing", "AI Fundamentals"];
const mergedCourses = [...student.courses, ...newCourses];
console.log(mergedCourses);

student.addCourse("Cybersecurity");
console.log(student.courses);
console.log(student.totalCourses());

const averageScore = scores.reduce((sum, score) => sum + score, 0) / scores.length;
console.log("Average Score:", averageScore);
