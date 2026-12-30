import PropTypes from 'prop-types';

/** Shown instead of an empty list. */
const EmptyState = ({ title = 'No data found', hint = '' }) => (
  <div className="empty"><p>{title}</p>{hint && <p>{hint}</p>}</div>
);
EmptyState.propTypes = { title: PropTypes.string, hint: PropTypes.string };
export default EmptyState;
