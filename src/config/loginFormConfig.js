export const loginFormConfig = {
  id: "login",
  title: "Login",
  fields: [
    {
      type: "email",
      name: "email",
      label: "Email",
      placeholder: "Enter your email",
      required: true,
      validation: {
        pattern: "email",
      },
    },
    {
      type: "password",
      name: "password",
      label: "Password",
      placeholder: "Enter your password",
      required: true,
      validation: {
        minLength: 6,
      },
    },
    {
      type: "checkbox",
      name: "remember",
      label: "Remember me",
    },
  ],
  submit: {
    text: "Login",
  },
};
