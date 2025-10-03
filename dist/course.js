import { findCourse } from './services/course-services.js';
import { createCourseContent } from './utilities/dom.js';
const initApp = () => {
    const id = location.search.split('=')[1];
    findCourse(id).then((course) => displayCourse(course));
};
const displayCourse = (course) => {
    document
        .querySelector('#course-container')
        ?.appendChild(createCourseContent(course));
};
document.addEventListener('DOMContentLoaded', initApp);
