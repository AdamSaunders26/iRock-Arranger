"use client";

import { useContext } from "react";
import { iRockContext, iRockContextType, iRockSongType } from "../Context";
import Section from "./Section";
import SongHeader from "./SongHeader";
import { usePDF } from "react-to-pdf";
import NotesSection from "./NotesSection";

export default function Song() {
  const { tools } = useContext<iRockContextType>(iRockContext);
  const currentSong = tools.currentSong[0];
  const [songList, setSongList] = tools.songList;

  let currentSongData: iRockSongType = {};
  let currSects: string[] = [];
  if (currentSong) {
    currentSongData = songList.songList[currentSong];
    currSects = Object.keys(songList.songList[currentSong]);
  }

  // const { toPDF, targetRef } = usePDF({
  //   filename: `${currentSong}_arrangement.pdf`,
  // });
  //
  //targetRef to go on highest-level div below for PDF

  return (
    <div className="flex flex-col w-full p-2  ">
      <SongHeader currentSongData={currentSongData} />
      {currentSong ? <NotesSection songName={currentSong} /> : null}
      {currentSong
        ? currSects.map((value) => {
            return (
              <Section
                key={value}
                sectionData={songList.songList[currentSong][value]}
                sectionNumber={Number(value)}
              />
            );
          })
        : null}
    </div>
  );
}
