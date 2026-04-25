export const contactFormConfig = {
  id: "contact",
  title: "Contact Us",
  fields: [
    {
      type: "text",
      name: "name",
      label: "Name",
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
      type: "select",
      name: "subject",
      label: "Subject",
      options: [
        { label: "Support", value: "support" },
        { label: "Sales", value: "sales" },
        { label: "Feedback", value: "feedback" },
      ],
    },
    {
      type: "textarea",
      name: "message",
      label: "Message",
      required: true,
    },
  ],
  submit: {
    text: "Send Message",
  },
};
