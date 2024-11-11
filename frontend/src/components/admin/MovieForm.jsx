import React, { useEffect, useState } from "react";
import { useNotification } from "../../hooks";
import {
  languageOptions,
  statusOptions,
  typeOptions,
} from "../../utils/options";
import { commonInputClasses } from "../../utils/theme";
import { validateMovie } from "../../utils/validator";
import DirectorSelector from "../DirectorSelector";
import CastForm from "../form/CastForm";
import Submit from "../form/Submit";
import GenresSelector from "../GenresSelector";
import Label from "../Label";
import LabelWithBadge from "../LabelWithBadge";
import CastModal from "../models/CastModal";
import GenresModal from "../models/GenresModal";
import WritersModal from "../models/WritersModal";
import PosterSelector from "../PosterSelector";
import Selector from "../Selector";
import TagsInput from "../TagsInput";
import ViewAllBtn from "../ViewAllButton";
import WriterSelector from "../WriterSelector";
import ConfirmModal from "../models/ConfirmModal";

const defaultMovieInfo = {
  title: "",
  storyLine: "",
  tags: [],
  cast: [],
  director: {},
  writers: [],
  releseDate: "",
  poster: null,
  genres: [],
  type: "",
  language: "",
  status: "",
};

export default function MovieForm({ busy, btnTitle, initialState, onSubmit }) {
  const [movieInfo, setMovieInfo] = useState({ ...defaultMovieInfo });
  const [showWritersModal, setShowWritersModal] = useState(false);
  const [showCastModal, setShowCastModal] = useState(false);
  const [selectedPosterForUI, setSelectedPosterForUI] = useState("");
  const [showGenresModal, setShowGenresModal] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const { updateNotification } = useNotification();

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const { error } = validateMovie(movieInfo);
    if (error) return updateNotification("error", error);

    setShowConfirm(true);
  };

  const handleConfirmSubmit = () => {
    setShowConfirm(false);

    const { tags, genres, cast, writers, director, poster } = movieInfo;
    const formData = new FormData();
    const finalMovieInfo = {
      ...movieInfo,
      tags: JSON.stringify(tags),
      genres: JSON.stringify(genres),
      cast: JSON.stringify(
        cast.map((c) => ({
          actor: c.profile.id,
          roleAs: c.roleAs,
          leadActor: c.leadActor,
        }))
      ),
      writers: JSON.stringify(writers.map((w) => w.id)),
    };
    if (director.id) finalMovieInfo.director = director.id;
    if (poster) finalMovieInfo.poster = poster;

    for (let key in finalMovieInfo) {
      formData.append(key, finalMovieInfo[key]);
    }

    onSubmit(formData);
  };

  const updatePosterForUI = (file) => {
    const url = URL.createObjectURL(file);
    setSelectedPosterForUI(url);
  };

  const handleChange = ({ target }) => {
    const { value, name, files } = target;
    if (name === "poster") {
      const poster = files[0];
      updatePosterForUI(poster);
      return setMovieInfo({ ...movieInfo, poster });
    }
    setMovieInfo({ ...movieInfo, [name]: value });
  };

  const updateTags = (tags) => {
    setMovieInfo({ ...movieInfo, tags });
  };

  const updateDirector = (profile) => {
    setMovieInfo({ ...movieInfo, director: profile });
  };

  const updateCast = (castInfo) => {
    setMovieInfo({ ...movieInfo, cast: [...movieInfo.cast, castInfo] });
  };

  const updateGenres = (genres) => {
    setMovieInfo({ ...movieInfo, genres });
  };

  const updateWriters = (profile) => {
    if (movieInfo.writers.find((writer) => writer.id === profile.id)) {
      return updateNotification("warning", "This profile is already selected!");
    }
    setMovieInfo({ ...movieInfo, writers: [...movieInfo.writers, profile] });
  };

  const hideWritersModal = () => setShowWritersModal(false);
  const displayWritersModal = () => setShowWritersModal(true);
  const hideCastModal = () => setShowCastModal(false);
  const displayCastModal = () => setShowCastModal(true);
  const hideGenresModal = () => setShowGenresModal(false);
  const displayGenresModal = () => setShowGenresModal(true);

  useEffect(() => {
    if (initialState) {
      setMovieInfo({
        ...initialState,
        releseDate: initialState.releseDate.split("T")[0],
        poster: null,
      });
      setSelectedPosterForUI(initialState.poster);
    }
  }, [initialState]);

  return (
    <>
      <div onSubmit={handleFormSubmit} className="flex space-x-3">
        <div className="w-[70%] space-y-5">
          <div>
            <Label htmlFor="title">Title</Label>
            <input
              id="title"
              value={movieInfo.title}
              onChange={handleChange}
              name="title"
              type="text"
              className={commonInputClasses + " border-b-2 font-semibold text-xl"}
              placeholder="Titanic"
            />
          </div>
          <div>
            <Label htmlFor="storyLine">Story line</Label>
            <textarea
              value={movieInfo.storyLine}
              onChange={handleChange}
              name="storyLine"
              id="storyLine"
              className={commonInputClasses + " border-b-2 resize-none h-24"}
              placeholder="Movie storyline..."
            ></textarea>
          </div>
          <div>
            <Label htmlFor="tags">Tags</Label>
            <TagsInput value={movieInfo.tags} name="tags" onChange={updateTags} />
          </div>
          <DirectorSelector onSelect={updateDirector} />
          <div>
            <div className="flex justify-between">
              <LabelWithBadge badge={movieInfo.writers.length} htmlFor="writers">
                Producer
              </LabelWithBadge>
              <ViewAllBtn
                onClick={displayWritersModal}
                visible={movieInfo.writers.length}
              >
                View All
              </ViewAllBtn>
            </div>
            <WriterSelector onSelect={updateWriters} />
          </div>
          <div>
            <div className="flex justify-between">
              <LabelWithBadge badge={movieInfo.cast.length}>Add Cast & Crew</LabelWithBadge>
              <ViewAllBtn onClick={displayCastModal} visible={movieInfo.cast.length}>
                View All
              </ViewAllBtn>
            </div>
            <CastForm onSubmit={updateCast} />
          </div>
          <input
            type="date"
            className={commonInputClasses + " border-2 rounded p-1 w-auto"}
            onChange={handleChange}
            name="releseDate"
            value={movieInfo.releseDate}
          />
          <Submit
            busy={busy}
            onClick={handleFormSubmit}
            type="button"
          >
            <span className="text-black">Upload</span>
          </Submit>
        </div>
        <div className="w-[30%] space-y-5">
          <PosterSelector
            name="poster"
            onChange={handleChange}
            selectedPoster={selectedPosterForUI}
            label="Select poster"
            accept="image/jpg, image/jpeg, image/png"
          />
          <GenresSelector badge={movieInfo.genres.length} onClick={displayGenresModal} />
          <Selector
            onChange={handleChange}
            name="type"
            value={movieInfo.type}
            options={typeOptions}
            label="Type"
          />
          <Selector
            onChange={handleChange}
            name="language"
            value={movieInfo.language}
            options={languageOptions}
            label="Language"
          />
          <Selector
            onChange={handleChange}
            name="status"
            value={movieInfo.status}
            options={statusOptions}
            label="Status"
          />
        </div>
      </div>

      {/* Modals */}
      <WritersModal
        onClose={hideWritersModal}
        visible={showWritersModal}
        profiles={movieInfo.writers}
        onRemoveClick={(id) => setMovieInfo({
          ...movieInfo,
          writers: movieInfo.writers.filter(writer => writer.id !== id)
        })}
      />
      <CastModal
        onClose={hideCastModal}
        casts={movieInfo.cast}
        visible={showCastModal}
        onRemoveClick={(id) => setMovieInfo({
          ...movieInfo,
          cast: movieInfo.cast.filter(c => c.profile.id !== id)
        })}
      />
      <GenresModal
        onSubmit={updateGenres}
        visible={showGenresModal}
        onClose={hideGenresModal}
        previousSelection={movieInfo.genres}
      />

      {/* Confirmation Modal */}
      <ConfirmModal
        visible={showConfirm}
        title="Confirm Update"
        subtitle="Are you sure you want to update this movie information?"
        busy={busy}
        onConfirm={handleConfirmSubmit}
        onCancel={() => setShowConfirm(false)}
      />
    </>
  );
}
