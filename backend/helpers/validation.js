const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const validateRequired = (fields) => {
  for (const [key, value] of Object.entries(fields)) {
    if (!value || value.toString().trim() === '') {
      return `${key} is required`;
    }
  }
  return null;
};

module.exports = { validateEmail, validateRequired };
