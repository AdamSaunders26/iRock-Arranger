import { useContext, useState } from "react";
import { iRockContext, iRockContextType } from "../Context";
import { objectCopier } from "../utils";
import Modal from "react-modal";

export function DeleteSongButton() {
  const { tools } = useContext<iRockContextType>(iRockContext);
  const [songList, setSongList] = tools.songList;
  const [currentSong, setCurrentSong] = tools.currentSong;
  const [noteList, setNoteList] = tools.noteList;

  const [modalIsOpen, setModalIsOpen] = useState(false);

  const customStyles = {
    content: {
      top: "50%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      marginRight: "-50%",
      transform: "translate(-50%, -50%)",
      border: "0.2rem solid #0173EB",
    },
  };
  return (
    <div className="bg-red-600 text-white shadow-lg rounded-lg m-1 p-1 flex">
      <button
        onClick={() => {
          setModalIsOpen(true);
        }}
      >
        Delete Song
      </button>
      <Modal
        isOpen={modalIsOpen}
        ariaHideApp={false}
        style={customStyles}
        onRequestClose={() => {
          setModalIsOpen(false);
        }}
      >
        <div className="flex flex-col ">
          <p className="text-xl p-6">
            Are you sure you want to delete {currentSong}?
          </p>
          <div className="flex justify-between">
            <button
              className="bg-red-600 text-white p-1 rounded-lg"
              onClick={() => {
                setModalIsOpen(false);
                const songListCopy = objectCopier(songList);
                if (currentSong) {
                  delete songListCopy.songList[currentSong];
                  setSongList(songListCopy);
                  localStorage.setItem(
                    "songList",
                    JSON.stringify(songListCopy)
                  );
                  const noteListCopy = objectCopier(noteList);
                  delete noteListCopy[currentSong];
                  setNoteList(noteListCopy);
                  localStorage.setItem(
                    "noteList",
                    JSON.stringify(noteListCopy)
                  );
                  setCurrentSong(null);
                }
              }}
            >
              Delete {currentSong}
            </button>
            <button
              className="bg-white border-2 border-primary p-1 rounded-lg"
              onClick={() => {
                setModalIsOpen(false);
              }}
            >
              No, keep it
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
