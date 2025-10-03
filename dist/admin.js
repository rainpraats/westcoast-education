import { listCourses } from './services/course-services.js';
import { listAllStudents } from './services/student-services.js';
import { createCourseOption } from './utilities/dom.js';
const initApp = () => {
    populateCourseSelect();
};
const populateCourseSelect = async () => {
    const courseSelect = document.querySelector('#course-select');
    const courseArray = await listCourses();
    for (const course of courseArray) {
        courseSelect?.appendChild(createCourseOption(course));
    }
    courseSelect?.addEventListener('change', listStudents);
};
const listStudents = async (e) => {
    const studentList = document.querySelector('#students');
    if (studentList) {
        studentList.innerHTML = '';
    }
    if (!e.target.value)
        return;
    const AllStudents = await listAllStudents();
    for (const student of AllStudents) {
        for (const course of student.enrolledIn) {
            if (course.id === e.target.value) {
                const li = document.createElement('li');
                li.textContent = student.name;
                studentList?.appendChild(li);
            }
        }
    }
    if (studentList?.innerHTML === '') {
        const li = document.createElement('li');
        li.textContent = 'No students enrolled.';
        studentList?.appendChild(li);
    }
};
document.addEventListener('DOMContentLoaded', initApp);
