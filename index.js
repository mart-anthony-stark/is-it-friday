/**
 * Checks if the given date is Friday.
 * @param {Date} [date=new Date()] - Optional date object (defaults to now)
 * @returns {boolean} - True if the date is Friday
 */
function isItFriday(date = new Date()) {
  return date.getDay() === 5;
}

/**
 * Checks if the given date matches a specific day of the week.
 * @param {string} dayName - The name of the day (e.g., "Monday", "friday")
 * @param {Date} [date=new Date()] - Optional date object (defaults to now)
 * @returns {boolean} - True if the date matches the given day
 */
function isIt(dayName, date = new Date()) {
  if (typeof dayName !== 'string') return false;

  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[date.getDay()].toLowerCase() === dayName.toLowerCase();
}

module.exports = {
  isItFriday,
  isIt,
};