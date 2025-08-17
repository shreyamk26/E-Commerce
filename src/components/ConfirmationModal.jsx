/**
 * @file ConfirmationModal.jsx
 * @description A reusable modal component for confirming user actions, such as
 * logging out or removing an item from the cart.
 */
import React from 'react';
import { Modal, Button } from 'react-bootstrap';

/**
 * A modal component that prompts the user for confirmation.
 * @param {object} props - The component props.
 * @param {boolean} props.show - Controls the visibility of the modal.
 * @param {function} props.onHide - Callback function to close the modal.
 * @param {function} props.onConfirm - Callback function for the primary confirmation action.
 * @param {string} props.title - The title text for the modal header.
 * @param {string} props.body - The message text for the modal body.
 * @param {string} [props.confirmText="Confirm"] - The text for the primary action button.
 * @param {boolean} [props.showSecondaryConfirm=false] - If true, shows a third button for an alternative action.
 * @param {function} props.onSecondaryConfirm - Callback for the secondary action button.
 * @param {string} [props.secondaryConfirmText="Action"] - The text for the secondary action button.
 */
const ConfirmationModal = ({ 
  show, 
  onHide, 
  onConfirm, 
  title, 
  body, 
  confirmText = 'Confirm',
  showSecondaryConfirm = false,
  onSecondaryConfirm,
  secondaryConfirmText = 'Action'
}) => {
  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>{body}</Modal.Body>
      <Modal.Footer>
        <Button className="btn-amazon-secondary" onClick={onHide}>
          Cancel
        </Button>
        {/* Conditionally renders the secondary action button if enabled. */}
        {showSecondaryConfirm && (
          <Button className="btn-amazon-secondary" onClick={onSecondaryConfirm}>
            {secondaryConfirmText}
          </Button>
        )}
        <Button className="btn-amazon-primary" onClick={onConfirm}>
          {confirmText}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ConfirmationModal;