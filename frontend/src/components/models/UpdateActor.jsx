import React, { useState } from "react";
import { updateActor } from "../../api/actor";
import { useNotification } from "../../hooks";
import ActorForm from "../form/ActorForm";
import ModalContainer from "./ModalContainer";
import ConfirmModal from "./ConfirmModal"; // Import the ConfirmModal component

export default function UpdateActor({
  visible,
  initialState,
  onSuccess,
  onClose,
}) {
  const [busy, setBusy] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false); // State to control confirm modal visibility
  const [temporaryData, setTemporaryData] = useState(null); // State to store form data temporarily

  const { updateNotification } = useNotification();

  const handleSubmit = (data) => {
    setTemporaryData(data); // Store the form data temporarily
    setShowConfirm(true);   // Show confirmation modal before updating
  };

  const handleConfirmSubmit = async () => {
    setShowConfirm(false); // Hide confirmation modal
    setBusy(true);

    const { error, actor } = await updateActor(initialState.id, temporaryData); // Use stored data on confirmation
    setBusy(false);

    if (error) return updateNotification("error", error);

    onSuccess(actor);
    updateNotification("success", "Actor updated successfully.");
    onClose();
  };

  return (
    <>
      <ModalContainer visible={visible} onClose={onClose} ignoreContainer>
        <ActorForm
          onSubmit={!busy ? handleSubmit : null}
          title="Update Actor"
          btnTitle="Update"
          busy={busy}
          initialState={initialState}
        />
      </ModalContainer>

      {/* Confirmation Modal */}
      <ConfirmModal
        visible={showConfirm}
        title="Confirm Update"
        subtitle="Are you sure you want to update this profile information?"
        busy={busy}
        onConfirm={handleConfirmSubmit} // Call the confirm handler on confirmation
        onCancel={() => setShowConfirm(false)} // Hide modal on cancel
      />
    </>
  );
}
