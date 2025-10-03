import { ICourse } from '../models/ICourse.js';

export const createCourseCard = (course: ICourse): HTMLAnchorElement => {
  const card = document.createElement('a');
  const h2 = document.createElement('h2');
  const p = document.createElement('p');
  const span = document.createElement('span');

  card.classList.add('course-card');
  card.href = `./pages/course.html?id=${course.id}`;

  h2.classList.add('course-card__title');
  h2.textContent = course.title;
  card.appendChild(h2);

  p.classList.add('course-card__description');
  p.textContent = course.description.toString();
  card.appendChild(p);

  span.classList.add('course-card__duration');
  span.textContent = `${course.days} days`;
  card.appendChild(span);

  return card;
};

export const createCourseContent = (course: ICourse): HTMLDivElement => {
  const div = document.createElement('div');
  div.innerHTML = `
    <div class="course__image">
      <img
        src="../../dist/assets/images/${course.imageUrl}"
        alt="Course representation"
        class="course__photo"
      />
    </div>
    <div class="course__details">
      <h1 class="course__title">${course.title}</h1>
      <p class="course__number">Course Number: ${course.courseNumber}</p>
      <p class="course__duration">Duration: ${course.days} days</p>
      <p class="course__format">
        Available formats: ${course.location}
      </p>
      <p class="course__start-date">Start Date: ${course.startDate}</p>
      <a
        href="./sign-up.html?id=${course.id}"
        class="book-button btn">
        Book Course
      </a>
    </div>
  `;

  return div;
};

export const createCourseOption = (course: ICourse): HTMLOptionElement => {
  const courseOption = document.createElement('option');

  courseOption.textContent = course.title;
  courseOption.value = course.id;

  return courseOption;
};
