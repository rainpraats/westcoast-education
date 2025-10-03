import { ICourse } from './models/ICourse.js';
import { listCourses } from './services/course-services.js';
import { createCourseCard } from './utilities/dom.js';

const initApp = () => {
  loadCourses();
};

const loadCourses = async () => {
  const response = (await listCourses()) as ICourse[];

  displayCourses(response);
};

const displayCourses = (courses: Array<ICourse>) => {
  const app = document.querySelector('#courses') as HTMLDivElement;
  app.innerHTML = '';

  for (const course of courses) {
    app.appendChild(createCourseCard(course));
  }
};

document.addEventListener('DOMContentLoaded', initApp);
