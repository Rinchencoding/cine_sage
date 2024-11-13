import React, { useState } from "react";
import { createActor } from "../../api/actor";
import { useNotification } from "../../hooks";
import ActorForm from "../form/ActorForm";
import ModalContainer from "./ModalContainer";
import ConfirmModal from "./ConfirmModal"; // Import the ConfirmModal component

export default function ActorUpload({ visible, onClose }) {
  const [busy, setBusy] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false); // State to control confirm modal visibility
  const [temporaryData, setTemporaryData] = useState(null); // State to store form data temporarily

  const { updateNotification } = useNotification();

  const handleSubmit = (data) => {
    setTemporaryData(data); // Store the form data temporarily
    setShowConfirm(true);   // Show confirmation modal before submitting
  };

  const handleConfirmSubmit = async () => {
    setShowConfirm(false); // Hide confirmation modal
    setBusy(true);

    const { error } = await createActor(temporaryData); // Use stored data on confirmation
    setBusy(false);

    if (error) return updateNotification("error", error);

    updateNotification("success", "Added successfully.");
    onClose();
  };

  return (
    <>
      <ModalContainer visible={visible} onClose={onClose} ignoreContainer>
        <ActorForm
          onSubmit={!busy ? handleSubmit : null}
          title="Add New"
          btnTitle="Create"
          busy={busy}
        />
      </ModalContainer>

      {/* Confirmation Modal */}
      <ConfirmModal
        visible={showConfirm}
        title="Confirm Upload"
        subtitle="Are you sure you want to add?"
        busy={busy}
        onConfirm={handleConfirmSubmit} 
        onCancel={() => setShowConfirm(false)} 
      />
    </>
  );
}
