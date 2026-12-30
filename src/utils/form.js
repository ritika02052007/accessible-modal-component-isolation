/** Strips script/style blocks, HTML tags, inline handlers and javascript: URLs. */
export const sanitize = (value) =>
  value
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '')
    .replace(/<[^>]*>/g, '')
    .replace(/[<>]/g, '')
    .replace(/\bon\w+\s*=|javascript\s*:/gi, '')
    .trim();

/** @returns {Object<string,string>} field name to error message */
export const validate = ({ name, email, message }) => {
  const errors = {};
  if (!sanitize(name)) errors.name = 'Enter your name.';
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email.trim())) errors.email = 'Enter an email like name@example.com.';
  if (!sanitize(message)) errors.message = 'Enter a message.';
  return errors;
};
