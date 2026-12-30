import PropTypes from 'prop-types';

/** Announced loading indicator. */
const Spinner = ({ label = 'Loading' }) => (
  <p role="status" className="status"><span className="spinner" aria-hidden="true" />{label}</p>
);
Spinner.propTypes = { label: PropTypes.string };
export default Spinner;
