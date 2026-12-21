import { useContext } from "react";
import { saveSongName } from "../utils";
import { iRockContext, iRockContextType } from "../Context";

export default function SongNameInput({
  songName,
  setSongName,
}: {
  songName: string;
  setSongName: React.Dispatch<React.SetStateAction<string>>;
}) {
  const { tools } = useContext<iRockContextType>(iRockContext);
  const [songList, setSongList] = tools.songList;
  const noNameEntered =
    songName === "Enter song name" || songName.trim() === "";

  return (
    <div className="flex justify-between gap-2 ">
      <div className="flex items-center ">
        <input
          className={
            songName === "Enter song name"
              ? "bg-white text-neutral-500 rounded-lg p-1 shadow-lg "
              : "bg-white text-black rounded-lg p-1 shadow-lg"
          }
          id="section"
          value={songName}
          onFocus={() => {
            if (songName === "Enter song name") {
              setSongName("");
            }
          }}
          onChange={(e) => {
            setSongName(e.target.value);
          }}
        />
      </div>
      <button
        className={
          noNameEntered
            ? "bg-neutral-400 mx-auto p-1 rounded-lg shadow-lg"
            : "bg-primary mx-auto p-1 text-white rounded-lg shadow-lg"
        }
        disabled={noNameEntered}
        onClick={() => {
          setSongList(saveSongName(songName.trim(), songList));
          setSongName("Enter song name");
        }}
      >
        New Song
      </button>
    </div>
  );
}
