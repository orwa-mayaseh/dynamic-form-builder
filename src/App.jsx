import { useState } from "react";
import Form from "./components/Form";

import { loginFormConfig } from "./config/loginFormConfig";
import { signupFormConfig } from "./config/signupFormConfig";
import { contactFormConfig } from "./config/contactFormConfig";

const forms = {
  login: loginFormConfig,
  signup: signupFormConfig,
  contact: contactFormConfig,
};

function App() {
  const [activeForm, setActiveForm] = useState("login");

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      {/* Switcher */}
      <div className="flex gap-3 mb-8">
        <button
          onClick={() => setActiveForm("login")}
          className={`px-4 py-2 rounded-xl transition ${
            activeForm === "login"
              ? "bg-blue-500 text-white"
              : "bg-white border"
          }`}
        >
          Login
        </button>

        <button
          onClick={() => setActiveForm("signup")}
          className={`px-4 py-2 rounded-xl transition ${
            activeForm === "signup"
              ? "bg-blue-500 text-white"
              : "bg-white border"
          }`}
        >
          Signup
        </button>

        <button
          onClick={() => setActiveForm("contact")}
          className={`px-4 py-2 rounded-xl transition ${
            activeForm === "contact"
              ? "bg-blue-500 text-white"
              : "bg-white border"
          }`}
        >
          Contact
        </button>
      </div>

      {/* Form Renderer */}
      <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow">
        <Form config={forms[activeForm]} />
      </div>
    </div>
  );
}

export default App;
