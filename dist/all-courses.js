import { listCourses } from './services/course-services.js';
import { createCourseCard } from './utilities/dom.js';
const initApp = () => {
    loadCourses();
};
const loadCourses = async () => {
    const response = (await listCourses());
    displayCourses(response);
};
const displayCourses = (courses) => {
    const app = document.querySelector('#courses');
    app.innerHTML = '';
    for (const course of courses) {
        app.appendChild(createCourseCard(course));
    }
};
document.addEventListener('DOMContentLoaded', initApp);
