import { HttpClient } from '../utilities/httpClient.js';
export const listCourses = async () => {
    const httpClient = new HttpClient('courses');
    return (await httpClient.get());
};
export const findCourse = async (id) => {
    const httpClient = new HttpClient(`courses/${id}`);
    return (await httpClient.get());
};
export const postCourse = async (course) => {
    const httpClient = new HttpClient('courses');
    return httpClient.post(course);
};
