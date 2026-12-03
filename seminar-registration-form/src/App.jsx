import RegistrationForm from "./RegistrationForm";
import ContactForm from "./ContactForm";
import "./RegistrationForm.css";

export default function App() {
  return (
    <main className="forms-side-by-side">
      <RegistrationForm />
      <ContactForm />
    </main>
  );
}