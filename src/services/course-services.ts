import { HttpClient } from '../utilities/httpClient.js';
import { ICourse } from '../models/ICourse.js';

export const listCourses = async (): Promise<ICourse[]> => {
  const httpClient = new HttpClient('courses');
  return (await httpClient.get()) as ICourse[];
};

export const findCourse = async (id: string): Promise<ICourse> => {
  const httpClient = new HttpClient(`courses/${id}`);
  return (await httpClient.get()) as ICourse;
};

export const postCourse = async (course: ICourse) => {
  const httpClient = new HttpClient('courses');
  return httpClient.post(course);
};
