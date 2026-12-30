import PropTypes from 'prop-types';
import ErrorText from '../atoms/ErrorText';

/** Label, control and error. `control` is the input component to render. */
const FormField = ({ id, label, control: Control, error = '', ...rest }) => (
  <div className="field">
    <label htmlFor={id}>{label}</label>
    <Control id={id} name={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...rest} />
    {error && <ErrorText id={`${id}-error`}>{error}</ErrorText>}
  </div>
);
FormField.propTypes = {
  id: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  control: PropTypes.elementType.isRequired,
  error: PropTypes.string,
};
export default FormField;
