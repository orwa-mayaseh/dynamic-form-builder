// utils/validationEngine.js

export const validateField = (field, value) => {
  const errors = [];
  const rules = field.validation;

  if (!rules) return errors;

  // REQUIRED
  if (rules.required && (!value || value.toString().trim() === "")) {
    errors.push(`${field.label} is required`);
  }

  // MIN LENGTH
  if (rules.minLength && value && value.length < rules.minLength) {
    errors.push(
      `${field.label} must be at least ${rules.minLength} characters`,
    );
  }

  // MAX LENGTH
  if (rules.maxLength && value && value.length > rules.maxLength) {
    errors.push(
      `${field.label} must be less than ${rules.maxLength} characters`,
    );
  }

  // EMAIL PATTERN
  if (rules.pattern === "email") {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (value && !emailRegex.test(value)) {
      errors.push("Invalid email format");
    }
  }

  return errors;
};

// Validate full form
export const validateForm = (fields, formState) => {
  const errors = {};

  fields.forEach((field) => {
    const fieldErrors = validateField(field, formState[field.name]);

    if (fieldErrors.length > 0) {
      errors[field.name] = fieldErrors[0]; // أول خطأ فقط
    }
  });

  return errors;
};
