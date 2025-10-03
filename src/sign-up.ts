import { ICourse } from './models/ICourse';
import { IStudent } from './models/IStudent';
import { findCourse } from './services/course-services.js';
import {
  createStudentAccount,
  getStudentByName,
  updateStudentInfo,
} from './services/student-services.js';

const bookingForm = document.querySelector<HTMLFormElement>('#booking-form');
const id = location.search.split('=')[1];

const initApp = () => {
  findCourse(id).then((course) => populateTitle(course));

  bookingForm?.addEventListener('submit', signUp);
};

const signUp = async (e: any) => {
  e.preventDefault();

  if (bookingForm === null) return;

  const data = new FormData(bookingForm);
  const formData = Object.fromEntries(data);

  const student: IStudent = {
    id: crypto.randomUUID(),
    name: formData.name.toString().toLowerCase(),
    address: formData.address.toString(),
    email: formData.email.toString(),
    tel: formData.tel.toString(),
    enrolledIn: [],
  };

  const course = await findCourse(id);
  enrollStudent(student, course);
};

const populateTitle = (course: ICourse) => {
  const courseName = document?.querySelector('#course-name');
  if (courseName) {
    courseName.textContent = `${course.title} | ${course.startDate} | ${course.location}`;
  }
};

const displayMessage = (message: string) => {
  const messageContainer = document?.querySelector('#message');
  if (messageContainer) {
    messageContainer.textContent = message;
  }
};

const enrollStudent = async (student: IStudent, course: ICourse) => {
  const existingStudent = await getStudentByName(student.name);

  if (existingStudent) {
    student.id = existingStudent.id;

    for (const currentCourse of existingStudent.enrolledIn) {
      if (currentCourse.id === course.id) {
        student.enrolledIn = existingStudent.enrolledIn;

        updateStudentInfo(student);

        displayMessage(
          'You are already signed up for this course. Try using a different name.'
        );

        return;
      }
    }

    existingStudent.enrolledIn.push(course);
    student.enrolledIn = existingStudent.enrolledIn;

    updateStudentInfo(student);
  } else {
    student.enrolledIn.push(course);
    createStudentAccount(student);
  }

  displayMessage(
    'Course successfully registered! You may now return to the homepage.'
  );
};

document.addEventListener('DOMContentLoaded', initApp);
