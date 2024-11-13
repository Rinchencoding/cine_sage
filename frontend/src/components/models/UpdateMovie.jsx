import React, { useEffect, useState } from "react";
import { getMovieForUpdate, updateMovie } from "../../api/movie";
import { useNotification } from "../../hooks";
import MovieForm from "../admin/MovieForm";
import ModalContainer from "./ModalContainer";
import ConfirmModal from "./ConfirmModal"; // Import the ConfirmModal component

export default function UpdateMovie({ movieId, visible, onSuccess }) {
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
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

    const { error, movie, message } = await updateMovie(movieId, temporaryData); // Use stored data on confirmation
    setBusy(false);

    if (error) return updateNotification("error", error);

    updateNotification("success", message);
    onSuccess(movie);
  };

  const fetchMovieToUpdate = async () => {
    const { movie, error } = await getMovieForUpdate(movieId);
    if (error) return updateNotification("error", error);
    setReady(true);
    setSelectedMovie(movie);
  };

  useEffect(() => {
    if (movieId) fetchMovieToUpdate();
  }, [movieId]);

  return (
    <>
      <ModalContainer visible={visible}>
        {ready ? (
          <MovieForm
            initialState={selectedMovie}
            btnTitle="Update"
            onSubmit={!busy ? handleSubmit : null}
            busy={busy}
          />
        ) : (
          <div className="w-full h-full flex justify-center items-center">
            <p className="text-light-subtle dark:text-dark-subtle animate-pulse text-xl">
              Please wait...
            </p>
          </div>
        )}
      </ModalContainer>

      {/* Confirmation Modal */}
      <ConfirmModal
        visible={showConfirm}
        title="Confirm Update"
        subtitle="Are you sure you want to update this movie's information?"
        busy={busy}
        onConfirm={handleConfirmSubmit} // Call the confirm handler on confirmation
        onCancel={() => setShowConfirm(false)} // Hide modal on cancel
      />
    </>
  );
}
