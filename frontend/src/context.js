import { createContext, useState } from "react";
import { api } from "./util";

export const MultiContext = createContext();

export default function MultiProvider({ children }) {
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState(
    localStorage.getItem("looseleaf-sort") || "favorited",
  );
  const [homeDir, setHomeDir] = useState(
    localStorage.getItem("looseleaf-home-dir"),
  );

  const [notes, setNotes] = useState([]);
  const [folders, setFolders] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [selectedFolder, setSelectedFolder] = useState(null);

  const getAll = () => {
    setLoading(true);
    api(
      "get_all",
      { path: homeDir, folder: selectedFolder, sort: sort },
      (data) => {
        setNotes(data.notes);
        setFolders(data.folders);
        setLoading(false);
      },
    );
  };

  const contextValue = {
    loading: loading,
    setLoading: setLoading,
    sort: sort,
    setSort: setSort,
    homeDir: homeDir,
    setHomeDir: setHomeDir,
    notes: notes,
    setNotes: setNotes,
    folders: folders,
    setFolders: setFolders,
    selectedNote: selectedNote,
    setSelectedNote: setSelectedNote,
    selectedFolder: selectedFolder,
    setSelectedFolder: setSelectedFolder,

    getAll: getAll,
  };

  return (
    <MultiContext.Provider value={contextValue}>
      {children}
    </MultiContext.Provider>
  );
}
