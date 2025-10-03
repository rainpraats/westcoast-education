export interface ICourse {
  id: string;
  title: string;
  courseNumber: string;
  description: string;
  startDate: string;
  days: number;
  price: number;
  location: 'Classroom' | 'Distance';
  imageUrl: string;
}
