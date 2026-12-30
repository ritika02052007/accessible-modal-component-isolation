import PropTypes from 'prop-types';

/** Controlled single-line input. */
const Input = ({ id, type = 'text', ...rest }) => <input id={id} type={type} className="control" {...rest} />;
Input.propTypes = { id: PropTypes.string.isRequired, type: PropTypes.string };
export default Input;
