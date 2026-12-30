import { useState } from 'react';
import Button from '../atoms/Button';
import Input from '../atoms/Input';
import TextArea from '../atoms/TextArea';
import Spinner from '../atoms/Spinner';
import FormField from '../molecules/FormField';
import EmptyState from '../molecules/EmptyState';
import Modal from '../molecules/Modal';
import useFocusTrap from '../../hooks/useFocusTrap';
import useFeedbackForm from '../../hooks/useFeedbackForm';

const FIELDS = [
  { id: 'name', label: 'Name', control: Input, autoComplete: 'name' },
  { id: 'email', label: 'Email', control: Input, type: 'email', autoComplete: 'email' },
  { id: 'message', label: 'Message', control: TextArea },
];

/** Demo container: the only stateful component. */
export default function App() {
  const [isOpen, setOpen] = useState(false);
  const close = () => setOpen(false);
  const trap = useFocusTrap(isOpen, close);
  const form = useFeedbackForm();

  return (
    <main>
      <h1>Accessible modal</h1>
      <p>Add feedback in the dialog. Saved entries appear there.</p>
      <Button onClick={() => setOpen(true)}>Add feedback</Button>
      {isOpen && (
        <Modal title="Add feedback" onClose={close} {...trap}>
          <form noValidate onSubmit={form.onSubmit}>
            {FIELDS.map((field) => (
              <FormField key={field.id} {...field} value={form.values[field.id]} error={form.errors[field.id]} onChange={form.onChange} readOnly={form.saving} />
            ))}
            {form.saving && <Spinner label="Saving your feedback" />}
            <Button type="submit" disabled={form.saving}>{form.saving ? 'Saving…' : 'Save feedback'}</Button>
          </form>
          <h3>Saved entries</h3>
          {form.entries.length === 0 ? (
            <EmptyState hint="Fill in the form to add the first entry." />
          ) : (
            <ul>
              {form.entries.map((e) => (
                <li key={e.id}><strong>{e.name}</strong><p>{e.message}</p></li>
              ))}
            </ul>
          )}
        </Modal>
      )}
    </main>
  );
}
