import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { IRockContextProvider } from "@/app/Context";
import MenuOverview from "@/app/Menu/MenuOverview";
import Song from "@/app/Song/Song";
import { blankSectionStruct } from "@/app/modelData";
import { objectCopier } from "@/app/utils";

function makeSection(sectionName: string, drum1: string) {
  const section = objectCopier(blankSectionStruct);
  section.sectionName = sectionName;
  section.chords = `${sectionName} chords`;
  section.drums.drum1 = drum1;
  return section;
}

function storedSong() {
  return JSON.parse(localStorage.getItem("songList") as string).songList.Test;
}

describe("deleting a section", () => {
  beforeEach(() => {
    jest.spyOn(console, "log").mockImplementation(() => {});
    localStorage.clear();
    localStorage.setItem(
      "songList",
      JSON.stringify({
        songList: {
          Test: {
            1: makeSection("Verse", "1"),
            2: makeSection("Chorus", "2"),
            3: makeSection("Bridge", "3"),
          },
        },
      })
    );
    render(
      <IRockContextProvider>
        <MenuOverview>
          <Song />
        </MenuOverview>
      </IRockContextProvider>
    );
    fireEvent.click(screen.getByRole("button", { name: "Test" }));
    fireEvent.click(
      screen.getAllByRole("button", { name: "Delete Section" })[0]
    );
    fireEvent.click(screen.getByRole("button", { name: "Delete Verse" }));
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("shows the remaining sections, not the deleted one", () => {
    expect(screen.queryByDisplayValue("Verse")).not.toBeInTheDocument();
    expect(screen.queryByDisplayValue("Verse chords")).not.toBeInTheDocument();
    expect(screen.getByDisplayValue("Chorus")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Chorus chords")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Bridge")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Bridge chords")).toBeInTheDocument();
  });

  test("later edits keep the data of the section being edited", () => {
    // The first drum of the first remaining section (Chorus)
    const firstDrum = document.querySelector("p.rounded-full.border-2");
    fireEvent.click(firstDrum as Element);

    const song = storedSong();
    expect(Object.keys(song)).toEqual(["2", "3"]);
    expect(song[2].sectionName).toBe("Chorus");
    expect(song[2].drums.drum1).toBe("2 1");
    expect(song[3]).toEqual(makeSection("Bridge", "3"));
  });
});
