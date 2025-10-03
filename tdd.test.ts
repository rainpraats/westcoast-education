import { describe, expect, it } from 'vitest';
import { findCourse } from './src/services/course-services';

describe('Testing the function findCourse while the server is running.', () => {
  it('A valid id for a course in the database should return an ICourse object.', async () => {
    // Arrange ...
    interface ICourse {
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

    const courseID = 'c226c216-e8cb-41db-aba0-03187018275d';

    // Act ...
    const result: ICourse = await findCourse(courseID);

    // Assert ...
    expect(result).toBeDefined();
  });
});
