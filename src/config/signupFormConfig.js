export const signupFormConfig = {
  id: "signup",
  title: "Create Account",
  fields: [
    {
      type: "text",
      name: "name",
      label: "Full Name",
      placeholder: "Enter your name",
      required: true,
    },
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
      type: "select",
      name: "role",
      label: "Account Type",
      options: [
        { label: "User", value: "user" },
        { label: "Admin", value: "admin" },
      ],
    },
    {
      type: "checkbox",
      name: "terms",
      label: "Accept Terms & Conditions",
      required: true,
    },
  ],
  submit: {
    text: "Sign Up",
  },
};
