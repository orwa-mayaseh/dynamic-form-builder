import TextField from "../components/fields/TextField";
import SelectField from "../components/fields/SelectField";
import CheckboxField from "../components/fields/CheckboxField";
import TextAreaField from "../components/fields/TextAreaField";

const fieldComponents = {
  text: TextField,
  email: TextField,
  password: TextField,
  select: SelectField,
  checkbox: CheckboxField,
  textarea: TextAreaField,
};

export const renderField = (field, props) => {
  const Component = fieldComponents[field.type];

  if (!Component) {
    console.warn(`Unsupported field type: ${field.type}`);
    return null;
  }

  return <Component key={field.name} field={field} {...props} />;
};
