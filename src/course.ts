import { ICourse } from './models/ICourse.js';
import { findCourse } from './services/course-services.js';
import { createCourseContent } from './utilities/dom.js';

const initApp = () => {
  const id = location.search.split('=')[1];
  findCourse(id).then((course) => displayCourse(course));
};

const displayCourse = (course: ICourse) => {
  document
    .querySelector('#course-container')
    ?.appendChild(createCourseContent(course));
};

document.addEventListener('DOMContentLoaded', initApp);
