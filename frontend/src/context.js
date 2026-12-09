import { createContext, useState } from "react";

export const MultiContext = createContext();

export default function MultiProvider({ children }) {
  const [loading, setLoading] = useState(true);

  const [notes, setNotes] = useState([]);
  const [folders, setFolders] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [selectedFolder, setSelectedFolder] = useState(null);

  const contextValue = {
    loading: loading,
    setLoading: setLoading,
    notes: notes,
    setNotes: setNotes,
    folders: folders,
    setFolders: setFolders,
    selectedNote: selectedNote,
    setSelectedNote: setSelectedNote,
    selectedFolder: selectedFolder,
    setSelectedFolder: setSelectedFolder,
  };

  return (
    <MultiContext.Provider value={contextValue}>
      {children}
    </MultiContext.Provider>
  );
}
