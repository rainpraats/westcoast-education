import { ICourse } from './models/ICourse';
import { postCourse } from './services/course-services.js';

const courseForm = document.querySelector<HTMLFormElement>('#course-form');

const addCourse = async (e: any) => {
  e.preventDefault();

  if (courseForm === null) return;

  const data = new FormData(courseForm);
  const formData = Object.fromEntries(data);

  const course: ICourse = {
    id: crypto.randomUUID(),
    title: formData.title.toString(),
    courseNumber: formData.courseNumber.toString(),
    description: formData.description.toString(),
    startDate: formData.startDate.toString(),
    days: parseInt(formData.days.toString()),
    price: parseInt(formData.price.toString()),
    location: formData.location.toString() as 'Classroom' | 'Distance',
    imageUrl: 'placeholder.jpg',
  };

  await postCourse(course);

  location.href = './confirmation.html';
};

courseForm?.addEventListener('submit', addCourse);
