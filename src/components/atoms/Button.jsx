import { forwardRef } from 'react';
import PropTypes from 'prop-types';

/** Generic button. Extra props (onClick, disabled, aria-*) pass through. */
const Button = forwardRef(function Button({ children, variant = 'primary', type = 'button', ...rest }, ref) {
  return <button ref={ref} type={type} className={`btn btn-${variant}`} {...rest}>{children}</button>;
});
Button.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary']),
  type: PropTypes.oneOf(['button', 'submit']),
};
export default Button;
