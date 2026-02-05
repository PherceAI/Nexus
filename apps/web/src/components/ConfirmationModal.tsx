import React from 'react';
import Modal from './Modal';
import { Button } from "@/components/ui/button";
import { ExclamationTriangleIcon } from './Icons';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirmar',
}) => {
  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <div className="flex items-start space-x-4">
        <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10">
          <ExclamationTriangleIcon className="h-6 w-6 text-red-600" />
        </div>
        <div className="flex-1 mt-3 text-center sm:mt-0 sm:text-left">
          <p className="text-sm text-slate-600">{message}</p>
        </div>
      </div>
      <div className="mt-5 sm:mt-4 flex justify-end space-x-3">
        <Button
          variant="secondary"
          onClick={onClose}
          aria-label="Cancelar acción"
        >
          Cancelar
        </Button>
        <Button
          variant="destructive"
          onClick={onConfirm}
          aria-label="Confirmar acción"
        >
          {confirmText}
        </Button>
      </div>
    </Modal>
  );
};

export default ConfirmationModal;





