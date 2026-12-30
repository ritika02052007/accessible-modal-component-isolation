import PropTypes from 'prop-types';
import Button from '../atoms/Button';

/** Presentational dialog. Focus behaviour is supplied by `dialogRef` and `onKeyDown` (see useFocusTrap). */
const Modal = ({ title, titleId = 'modal-title', onClose, onKeyDown, dialogRef, children }) => (
  <div className="overlay">
    <div className="backdrop" data-testid="backdrop" aria-hidden="true" onClick={onClose} />
    {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
    <div ref={dialogRef} className="dialog" role="dialog" aria-modal="true" aria-labelledby={titleId} onKeyDown={onKeyDown}>
      <div className="dialog-head">
        <h2 id={titleId}>{title}</h2>
        <Button variant="secondary" aria-label="Close dialog" onClick={onClose}>×</Button>
      </div>
      {children}
    </div>
  </div>
);
Modal.propTypes = {
  title: PropTypes.string.isRequired,
  titleId: PropTypes.string,
  onClose: PropTypes.func.isRequired,
  onKeyDown: PropTypes.func.isRequired,
  dialogRef: PropTypes.shape({ current: PropTypes.any }).isRequired,
  children: PropTypes.node.isRequired,
};
export default Modal;
