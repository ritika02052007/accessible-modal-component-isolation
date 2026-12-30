import { useEffect, useRef, useState } from 'react';
import { sanitize, validate } from '../utils/form';

const BLANK = { name: '', email: '', message: '' };
export const DELAY_MS = 1500;

/** Form values, errors, simulated slow save and the saved entries. */
export default function useFeedbackForm() {
  const [values, setValues] = useState(BLANK);
  const [errors, setErrors] = useState({});
  const [entries, setEntries] = useState([]);
  const [saving, setSaving] = useState(false);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  // Raw text stays editable; it is sanitized before it is stored as an entry.
  const onChange = ({ target: { name, value } }) => setValues((v) => ({ ...v, [name]: value }));

  const onSubmit = (event) => {
    event.preventDefault();
    if (saving) return;
    const found = validate(values);
    setErrors(found);
    const invalid = Object.keys(found)[0];
    // Keep focus in the dialog: the submit button is disabled while saving.
    event.target.elements[invalid ?? 'name'].focus();
    if (invalid) return;
    const entry = {
      id: crypto.randomUUID(),
      name: sanitize(values.name),
      email: sanitize(values.email),
      message: sanitize(values.message),
      createdAt: new Date().toISOString(),
    };
    setSaving(true);
    timer.current = setTimeout(() => {
      setEntries((list) => [entry, ...list]);
      setValues(BLANK);
      setSaving(false);
      console.log('[Analytics] User interacted with Accessible Modal Component Isolation');
    }, DELAY_MS);
  };
  return { values, errors, entries, saving, onChange, onSubmit };
}
