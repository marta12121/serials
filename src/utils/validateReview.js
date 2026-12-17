export function validateForm(values) {
  const errors = {};
  const rating = Number(values.rating);
  if (!rating || rating < 1 || rating > 10) {
    errors.rating = 'Вкажіть оцінку від 1 до 10';
  }
  if (values.note.length > 200) {
    errors.note = 'Не більше 200 символів';
  }
  return errors;
}
