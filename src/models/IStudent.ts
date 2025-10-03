import { ICourse } from './ICourse';

export interface IStudent {
  id: string;
  name: string;
  address: string;
  email: string;
  tel: string;
  enrolledIn: ICourse[];
}
