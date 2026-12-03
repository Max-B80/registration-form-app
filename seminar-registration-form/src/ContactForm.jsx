import { useForm } from "@tanstack/react-form";
import "./ContactForm.css";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const form = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      role: "",
      newsletter: false,
      message: "",
    },
    onSubmit: ({ value }) => {
      console.log("Contact form submitted:", {
        ...value,
        fullName: value.fullName.trim(),
        email: value.email.trim(),
        message: value.message.trim(),
      });
    },
  });

  return (
    <form
      className="registration-card"
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        form.handleSubmit();
      }}
      noValidate
    >
      <h2>Contact Form</h2>

      <form.Field
        name="fullName"
        validators={{
          onBlur: ({ value }) => {
            const trimmed = value.trim();
            if (!trimmed) {
              return "Please enter your name.";
            }
            if (trimmed.length < 2) {
              return "Name must be at least 2 characters.";
            }
            return undefined;
          },
        }}
      >
        {(field) => {
          const hasErrors = field.state.meta.errors.length > 0;
          const isInvalid = !field.state.meta.isValid && hasErrors;

          return (
            <div className="field-group">
              <label htmlFor={field.name} className="field-label">
                Full Name
              </label>
              <input
                id={field.name}
                name={field.name}
                type="text"
                className={`field-input ${isInvalid ? "field-input--error" : ""}`}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
                aria-invalid={isInvalid}
                aria-describedby={hasErrors ? `${field.name}-error` : undefined}
              />
              {hasErrors && (
                <p
                  id={`${field.name}-error`}
                  role="alert"
                  className="error-message"
                >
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
            const trimmed = value.trim();
            if (!trimmed) {
              return "Please enter your email address.";
            }
            if (!EMAIL_REGEX.test(trimmed)) {
              return "Please enter a valid email address.";
            }
            return undefined;
          },
        }}
      >
        {(field) => {
          const hasErrors = field.state.meta.errors.length > 0;
          const isInvalid = !field.state.meta.isValid && hasErrors;

          return (
            <div className="field-group">
              <label htmlFor={field.name} className="field-label">
                Email
              </label>
              <input
                id={field.name}
                name={field.name}
                type="email"
                className={`field-input ${isInvalid ? "field-input--error" : ""}`}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
                aria-invalid={isInvalid}
                aria-describedby={hasErrors ? `${field.name}-error` : undefined}
              />
              {hasErrors && (
                <p
                  id={`${field.name}-error`}
                  role="alert"
                  className="error-message"
                >
                  {field.state.meta.errors.join(", ")}
                </p>
              )}
            </div>
          );
        }}
      </form.Field>

      <form.Field name="role">
        {(field) => (
          <div className="field-group">
            <label htmlFor={field.name} className="field-label">
              Role
            </label>
            <select
              id={field.name}
              name={field.name}
              className="field-input"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
            >
              <option value="">Please select</option>
              <option value="student">Student</option>
              <option value="developer">Developer</option>
              <option value="designer">Designer</option>
            </select>
          </div>
        )}
      </form.Field>

      <form.Field
        name="message"
        validators={{
          onBlur: ({ value }) => {
            const trimmed = value.trim();
            if (!trimmed) {
              return "Please enter a message.";
            }
            if (trimmed.length < 10) {
              return "Message must be at least 10 characters.";
            }
            if (value.length > 200) {
              return "Message may be at most 200 characters.";
            }
            return undefined;
          },
        }}
      >
        {(field) => {
          const hasErrors = field.state.meta.errors.length > 0;
          const isInvalid = !field.state.meta.isValid && hasErrors;

          return (
            <div className="field-group">
              <label htmlFor={field.name} className="field-label">
                Message
              </label>
              <textarea
                id={field.name}
                name={field.name}
                className={`field-textarea ${isInvalid ? "field-textarea--error" : ""}`}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
                aria-invalid={isInvalid}
                aria-describedby={hasErrors ? `${field.name}-error` : undefined}
              />
              {hasErrors && (
                <p
                  id={`${field.name}-error`}
                  role="alert"
                  className="error-message"
                >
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
            <label htmlFor={field.name} className="checkbox-label">
              <input
                id={field.name}
                name={field.name}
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

      <form.Subscribe
        selector={(state) => [state.canSubmit, state.isSubmitting]}
      >
        {([canSubmit, isSubmitting]) => (
          <button
            type="submit"
            className="submit-button"
            disabled={!canSubmit}
          >
            {isSubmitting ? "Submitting..." : "Submit"}
          </button>
        )}
      </form.Subscribe>
    </form>
  );
}