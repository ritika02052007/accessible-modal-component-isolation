import PropTypes from 'prop-types';

/** Controlled multi-line input. */
const TextArea = ({ id, rows = 3, ...rest }) => <textarea id={id} rows={rows} className="control" {...rest} />;
TextArea.propTypes = { id: PropTypes.string.isRequired, rows: PropTypes.number };
export default TextArea;
