import React from "react";
import ModalContainer from "./ModalContainer";
import { ImSpinner3 } from "react-icons/im";

export default function ConfirmModal({
  visible,
  busy,
  title,
  subtitle,
  onConfirm,
  onCancel,
}) {
  const commonClass = "px-4 py-2 text-white rounded transition-colors duration-200";

  return (
    <ModalContainer visible={visible} ignoreContainer>
      <div className="dark:bg-primary bg-white rounded p-6 max-w-md mx-auto flex flex-col items-center text-center">
        <h1 className="text-green-500 font-semibold text-xl mb-2">{title}</h1>
        <p className="text-secondary dark:text-white text-sm mb-4">{subtitle}</p>

        <div className="flex items-center space-x-4 mt-4">
          {busy ? (
            <p className="flex items-center space-x-2 text-primary dark:text-white">
              <ImSpinner3 className="animate-spin" />
              <span>Processing ...</span>
            </p>
          ) : (
            <>
              <button
                onClick={onConfirm}
                type="button"
                className={`${commonClass} bg-blue-300 hover:bg-blue-500`}
              >
                Confirm
              </button>
              <button
                onClick={onCancel}
                type="button"
                className={`${commonClass} bg-blue-300 hover:bg-blue-700`}
              >
                Cancel
              </button>
            </>
          )}
        </div>
      </div>
    </ModalContainer>
  );
}
