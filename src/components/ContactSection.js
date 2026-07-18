import React, { useState } from 'react';
import './ContactSection.css';

const initialForm = {
  firstName: '',
  email: '',
  enquiryType: 'freelance',
  message: '',
};

const initialTouched = {
  firstName: false,
  email: false,
  message: false,
};

function validate({ firstName, email, message }) {
  const errors = {};

  if (!firstName.trim()) {
    errors.firstName = 'Required';
  }

  if (!email.trim()) {
    errors.email = 'Required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Invalid email address';
  }

  if (!message.trim()) {
    errors.message = 'Required';
  } else if (message.trim().length < 25) {
    errors.message = 'Must be at least 25 characters';
  }

  return errors;
}

export default function ContactSection() {
  const [form, setForm] = useState(initialForm);
  const [touched, setTouched] = useState(initialTouched);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [alert, setAlert] = useState(null);

  const errors = validate(form);
  const isValid = Object.keys(errors).length === 0;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
  };

  const fieldClass = (fieldName) => {
    if (touched[fieldName] && errors[fieldName]) return 'form-field form-field--error';
    if (touched[fieldName] && !errors[fieldName]) return 'form-field form-field--ok';
    return 'form-field';
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setTouched({ firstName: true, email: true, message: true });
    setAlert(null);

    if (!isValid || isSubmitting) return;

    const submittedFirstName = form.firstName.trim();
    setIsSubmitting(true);

    setTimeout(() => {
      const successful = Math.random() >= 0.5;

      if (successful) {
        setAlert({
          status: 'success',
          title: 'All good!',
          description: `Thanks for your submission ${submittedFirstName}, we will get back to you shortly!`,
        });
        setForm(initialForm);
        setTouched(initialTouched);
      } else {
        setAlert({
          status: 'error',
          title: 'Oops',
          description: 'Something went wrong, please try again later',
        });
      }

      setIsSubmitting(false);
    }, 900);
  };

  return (
    <section id="contact" className="contact">
      <div className="contact__inner">
        <div className="contact__header">
          <span className="contact__label">Get in touch</span>
          <h2 className="contact__title">Contact Me</h2>
          <p className="contact__sub">Have a project in mind or just want to say hello? I'd love to hear from you.</p>
        </div>

        {alert && (
          <div className={`contact__alert contact__alert--${alert.status}`} role="alert" aria-live="polite">
            <strong>{alert.title}</strong>
            <span>{alert.description}</span>
          </div>
        )}

        <form className="contact__form" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <div className={fieldClass('firstName')}>
              <label htmlFor="firstName">Name</label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                placeholder="Your first name"
                value={form.firstName}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="given-name"
              />
              {touched.firstName && errors.firstName && <span className="form-error">{errors.firstName}</span>}
            </div>

            <div className={fieldClass('email')}>
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="your@email.com"
                value={form.email}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="email"
              />
              {touched.email && errors.email && <span className="form-error">{errors.email}</span>}
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="enquiryType">Type of enquiry</label>
            <select
              id="enquiryType"
              name="enquiryType"
              value={form.enquiryType}
              onChange={handleChange}
            >
              <option value="freelance">Freelance project proposal</option>
              <option value="open-source">Open-source consultancy session</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className={fieldClass('message')}>
            <label htmlFor="message">Your Message</label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Tell me about your project..."
              value={form.message}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.message && errors.message && <span className="form-error">{errors.message}</span>}
          </div>

          <button className="contact__btn" type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <span className="contact__btn-content">
                <span className="contact__spinner" aria-hidden="true" />
                Sending...
              </span>
            ) : 'Submit'}
          </button>
        </form>
      </div>
    </section>
  );
}
