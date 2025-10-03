import { HttpClient } from '../utilities/httpClient.js';
import { IStudent } from '../models/IStudent.js';

export const listAllStudents = async (): Promise<IStudent[]> => {
  const httpClient = new HttpClient('students');
  return (await httpClient.get()) as IStudent[];
};

export const getStudentByName = async (name: string) => {
  try {
    const httpClient = new HttpClient(`students?name=${name}`);
    const studentsArr = await httpClient.get();
    return studentsArr[0] as IStudent;
  } catch (error) {
    return undefined;
  }
};

export const createStudentAccount = async (student: IStudent) => {
  const httpClient = new HttpClient(`students`);
  return httpClient.post(student);
};

export const updateStudentInfo = async (student: IStudent) => {
  const httpClient = new HttpClient(`students/${student.id}`);
  return httpClient.put(student);
};
