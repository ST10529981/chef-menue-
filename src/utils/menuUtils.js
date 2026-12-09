import { COURSES } from '../constants/theme';

export const formatPrice = (value) => `R${Number(value).toFixed(2).replace(/\.00$/, '')}`;

export const calculateAverage = (items) => {
  if (items.length === 0) return 0; // avoids dividing by zero
  const total = items.reduce((sum, item) => sum + item.price, 0);
  return total / items.length;
};

export const getCourseStats = (items) =>
  COURSES.map((course) => {
    const inCourse = items.filter((item) => item.course === course);
    return { course, count: inCourse.length, average: calculateAverage(inCourse) };
  });

// Combines the search text and the course filter ('All' shows every course).
export const filterMenuItems = (items, course, query) => {
  const search = query.trim().toLowerCase();
  return items.filter((item) => {
    const matchesCourse = course === 'All' || item.course === course;
    const matchesName = search === '' || item.name.toLowerCase().includes(search);
    return matchesCourse && matchesName;
  });
};
