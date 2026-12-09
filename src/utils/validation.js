import { COURSES } from '../constants/theme';

// Returns an object of error messages keyed by field. Empty object = valid.
export const validateMenuForm = ({ name, description, course, price }, existingItems, editingId) => {
  const errors = {};
  const trimmedName = name.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Enter a dish name (at least 2 characters).';
  } else if (
    existingItems.some(
      (item) => item.id !== editingId && item.name.toLowerCase() === trimmedName.toLowerCase()
    )
  ) {
    errors.name = 'A dish with this name is already on the menu.';
  }

  if (description.trim().length > 150) {
    errors.description = 'Keep the description under 150 characters.';
  }

  if (!COURSES.includes(course)) {
    errors.course = 'Choose a course.';
  }

  const parsedPrice = Number(price.replace(',', '.'));
  if (price.trim() === '') {
    errors.price = 'Enter a price.';
  } else if (Number.isNaN(parsedPrice)) {
    errors.price = 'The price must be a number, e.g. 90 or 89.50.';
  } else if (parsedPrice <= 0) {
    errors.price = 'The price must be more than R0.';
  } else if (parsedPrice > 10000) {
    errors.price = 'The price looks too high. Check it and try again.';
  }

  return errors;
};

export const parsePrice = (price) => Math.round(Number(price.replace(',', '.')) * 100) / 100;
