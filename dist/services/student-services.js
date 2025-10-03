import { HttpClient } from '../utilities/httpClient.js';
export const listAllStudents = async () => {
    const httpClient = new HttpClient('students');
    return (await httpClient.get());
};
export const getStudentByName = async (name) => {
    try {
        const httpClient = new HttpClient(`students?name=${name}`);
        const studentsArr = await httpClient.get();
        return studentsArr[0];
    }
    catch (error) {
        return undefined;
    }
};
export const createStudentAccount = async (student) => {
    const httpClient = new HttpClient(`students`);
    return httpClient.post(student);
};
export const updateStudentInfo = async (student) => {
    const httpClient = new HttpClient(`students/${student.id}`);
    return httpClient.put(student);
};
