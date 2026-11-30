import { useForm } from "@tanstack/react-form";
import "./RegistrationForm.css";

export default function RegistrationForm() {
  const form = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      role: "",
      newsletter: false,
      notes: "",
    },
    onSubmit: ({ value }) => {
      console.log("Submitted form data:", value);
    },
  });

  return (
    <div className="registration-page">
      <form
        className="registration-card"
        onSubmit={(event) => {
          event.preventDefault();
          event.stopPropagation();
          form.handleSubmit();
        }}
      >
        <h1>Seminar Registration</h1>

        <form.Field
          name="firstName"
          validators={{
            onBlur: ({ value }) => {
              if (!value.trim()) {
                return "Please enter your first name.";
              }
              return undefined;
            },
          }}
        >
          {(field) => {
            const isInvalid = !field.state.meta.isValid;
            return (
              <div className="field-group">
                <label className="field-label">
                  First Name
                  <input
                    type="text"
                    className={`field-input ${isInvalid ? "field-input--error" : ""}`}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    aria-invalid={isInvalid}
                  />
                </label>
                {isInvalid && (
                  <p role="alert" className="error-message">
                    {field.state.meta.errors.join(", ")}
                  </p>
                )}
              </div>
            );
          }}
        </form.Field>

        <form.Field
          name="lastName"
          validators={{
            onBlur: ({ value }) => {
              if (!value.trim()) {
                return "Please enter your last name.";
              }
              return undefined;
            },
          }}
        >
          {(field) => {
            const isInvalid = !field.state.meta.isValid;
            return (
              <div className="field-group">
                <label className="field-label">
                  Last Name
                  <input
                    type="text"
                    className={`field-input ${isInvalid ? "field-input--error" : ""}`}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    aria-invalid={isInvalid}
                  />
                </label>
                {isInvalid && (
                  <p role="alert" className="error-message">
                    {field.state.meta.errors.join(", ")}
                  </p>
                )}
              </div>
            );
          }}
        </form.Field>

        <form.Field
          name="email"
          validators={{
            onBlur: ({ value }) => {
              if (!value.trim()) {
                return "Please enter your email address.";
              }
              if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                return "Please enter a valid email address.";
              }
              return undefined;
            },
          }}
        >
          {(field) => {
            const isInvalid = !field.state.meta.isValid;
            return (
              <div className="field-group">
                <label className="field-label">
                  Email
                  <input
                    type="email"
                    className={`field-input ${isInvalid ? "field-input--error" : ""}`}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    aria-invalid={isInvalid}
                  />
                </label>
                {isInvalid && (
                  <p role="alert" className="error-message">
                    {field.state.meta.errors.join(", ")}
                  </p>
                )}
              </div>
            );
          }}
        </form.Field>

        <form.Field
          name="phone"
          validators={{
            onBlur: ({ value }) => {
              if (value.trim() && value.trim().length < 6) {
                return "Phone number must be at least 6 characters.";
              }
              return undefined;
            },
          }}
        >
          {(field) => {
            const isInvalid = !field.state.meta.isValid;
            return (
              <div className="field-group">
                <label className="field-label">
                  Phone Number
                  <input
                    type="tel"
                    className={`field-input ${isInvalid ? "field-input--error" : ""}`}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    aria-invalid={isInvalid}
                  />
                </label>
                {isInvalid && (
                  <p role="alert" className="error-message">
                    {field.state.meta.errors.join(", ")}
                  </p>
                )}
              </div>
            );
          }}
        </form.Field>

        <form.Field
          name="role"
          validators={{
            onBlur: ({ value }) => {
              if (!value.trim()) {
                return "Please enter your role or profession.";
              }
              return undefined;
            },
          }}
        >
          {(field) => {
            const isInvalid = !field.state.meta.isValid;
            return (
              <div className="field-group">
                <label className="field-label">
                  Role or Profession
                  <input
                    type="text"
                    className={`field-input ${isInvalid ? "field-input--error" : ""}`}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    aria-invalid={isInvalid}
                  />
                </label>
                {isInvalid && (
                  <p role="alert" className="error-message">
                    {field.state.meta.errors.join(", ")}
                  </p>
                )}
              </div>
            );
          }}
        </form.Field>

        <form.Field name="newsletter">
          {(field) => (
            <div className="field-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  className="checkbox-input"
                  checked={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.checked)}
                />
                Subscribe to newsletter
              </label>
            </div>
          )}
        </form.Field>

        <form.Field
          name="notes"
          validators={{
            onBlur: ({ value }) => {
              if (value.length > 200) {
                return "The note may be a maximum of 200 characters long.";
              }
              return undefined;
            },
          }}
        >
          {(field) => {
            const isInvalid = !field.state.meta.isValid;
            return (
              <div className="field-group">
                <label className="field-label">
                  Notes
                  <textarea
                    className={`field-textarea ${isInvalid ? "field-textarea--error" : ""}`}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    aria-invalid={isInvalid}
                  />
                </label>
                {isInvalid && (
                  <p role="alert" className="error-message">
                    {field.state.meta.errors.join(", ")}
                  </p>
                )}
              </div>
            );
          }}
        </form.Field>

        <button type="submit" className="submit-button">
          Submit
        </button>
      </form>
    </div>
  );
}