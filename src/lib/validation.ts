export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+\d()\-\s]{7,25}$/;

export function validateContactForm(
  values: ContactFormValues
): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (values.phone.trim() && !PHONE_PATTERN.test(values.phone.trim())) {
    errors.phone = "Please enter a valid phone number (or leave blank).";
  }

  if (!values.company.trim()) {
    errors.company = "Please enter your company or organization name.";
  }

  if (!values.service.trim()) {
    errors.service = "Please select the service you need.";
  }

  if (!values.budget.trim()) {
    errors.budget = "Please select an approximate budget range.";
  }

  if (!values.message.trim() || values.message.trim().length < 15) {
    errors.message =
      "Please share a brief description of your project or issue (at least 15 characters).";
  }

  return errors;
}
