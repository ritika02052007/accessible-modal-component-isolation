import PropTypes from 'prop-types';

/** Field error, linked to its control by id. */
const ErrorText = ({ id, children }) => <p id={id} className="error">{children}</p>;
ErrorText.propTypes = { id: PropTypes.string.isRequired, children: PropTypes.node.isRequired };
export default ErrorText;
