import { postCourse } from './services/course-services.js';
const courseForm = document.querySelector('#course-form');
const addCourse = async (e) => {
    e.preventDefault();
    if (courseForm === null)
        return;
    const data = new FormData(courseForm);
    const formData = Object.fromEntries(data);
    const course = {
        id: crypto.randomUUID(),
        title: formData.title.toString(),
        courseNumber: formData.courseNumber.toString(),
        description: formData.description.toString(),
        startDate: formData.startDate.toString(),
        days: parseInt(formData.days.toString()),
        price: parseInt(formData.price.toString()),
        location: formData.location.toString(),
        imageUrl: 'placeholder.jpg',
    };
    await postCourse(course);
    location.href = './confirmation.html';
};
courseForm?.addEventListener('submit', addCourse);
