import { useState } from "react";
import { renderField } from "../utils/fieldMap";
import { validateForm } from "../utils/validationEngine";

// Build initial state dynamically from config
const buildInitialState = (fields) => {
  const state = {};

  fields.forEach((field) => {
    switch (field.type) {
      case "checkbox":
        state[field.name] = field.defaultValue || false;
        break;

      default:
        state[field.name] = field.defaultValue || "";
    }
  });

  return state;
};

const Form = ({ config }) => {
 
  const initialState = buildInitialState(config.fields); 

  const [formState, setFormState] = useState(initialState);
  const [errors, setErrors] = useState({});

  // Universal change handler
  const handleChange = (e, type) => {
    const { name, value, checked } = e.target;

    setFormState((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Reset function
  const resetForm = () => {
    setFormState(initialState);
    setErrors({});
  };

  // Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm(config.fields, formState);

    setErrors(validationErrors);

    const hasErrors = Object.keys(validationErrors).length > 0;

    if (!hasErrors) {
      console.log("FORM SUCCESS:", formState);

      // RESET AFTER SUCCESS
      resetForm();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4">
      {/* Title */}
      <h2 className="text-2xl font-bold mb-6">{config.title}</h2>

      {/* Fields */}
      {config.fields.map((field) =>
        renderField(field, {
          value: formState[field.name],
          onChange: (e) => handleChange(e, field.type),
          error: errors[field.name],
        }),
      )}

      {/* Submit */}
      <button
        type="submit"
        className="w-full mt-4 bg-blue-500 text-white py-2 rounded-xl hover:bg-blue-600 transition"
      >
        {config.submit?.text || "Submit"}
      </button>
    </form>
  );
};

export default Form;
