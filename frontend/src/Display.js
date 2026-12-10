import { useContext, useEffect, useState } from "react";
import Button from "./components/atoms/Button";
import { MultiContext } from "./Context";
import markdownit from "markdown-it";
import Dropdown from "./components/atoms/Dropdown";

export default function Display() {
  const {
    loading,
    notes,
    getAll,
    setSelectedNote,
    selectedNote,
    selectedFolder,
  } = useContext(MultiContext);
  const [theme, setTheme] = useState(
    localStorage.getItem("looseleaf-theme") || "light",
  );

  const [content, setContent] = useState("");
  const onChangeContent = (e) => setContent(e.target.value);

  useEffect(() => {
    localStorage.setItem("looseleaf-theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    setContent(selectedNote?.content || "");
  }, [selectedNote]);

  useEffect(() => {
    getAll();
  }, []);

  return (
    <div className="body">
      <div className="sidebar">
        <div className="mb-3">
          <Button
            icon={"bi:" + (theme === "light" ? "moon" : "sun") + "-fill"}
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          />
        </div>
        <div style={{ overflow: "auto", height: "92.5%" }}>
          {notes.map((x) => (
            <div
              className={
                "note-item" + (selectedNote?.path === x.path ? " active" : "")
              }
              onClick={() => setSelectedNote(x)}>
              <div className="fw-bold mb-1">{x.name}</div>
              <div className="d-flex justify-content-between align-items-center">
                <div className="small">{x.last_modified}</div>
                {x.folder && <div className="badge-custom">{x.folder}</div>}
              </div>
            </div>
          ))}
        </div>
      </div>
      {selectedNote && (
        <div className="main">
          <div className="editor-top d-flex justify-content-between align-items-center">
            <div className="h3">{selectedNote?.name}</div>
            <div className="d-flex gap-1">
              {selectedNote?.content !== content && (
                <Button
                  className="orange"
                  active
                  // className={selectedNote?.content === content ? "invisible" : ""}
                  icon="bi:floppy"
                />
              )}
              <div className="show-on-mobile">
                <Button
                  icon={"bi:" + (theme === "light" ? "moon" : "sun") + "-fill"}
                  onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                />
                <Dropdown
                  text={selectedFolder}
                  target="select-folder"
                  icon="bi:folder"></Dropdown>
                <Dropdown
                  text={selectedNote?.name}
                  target="select-note"
                  icon="bi:pencil">
                  {notes.map((x) => (
                    <div
                      className={
                        "dropdown-item" +
                        (selectedNote?.path === x.path ? " active" : "")
                      }
                      onClick={() => setSelectedNote(x)}>
                      <div className="fw-bold mb-1">{x.name}</div>
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="small">{x.last_modified}</div>
                        {x.folder && (
                          <div className="badge-custom">{x.folder}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </Dropdown>
              </div>
            </div>
          </div>
          <div className="editor">
            <div className="editor-half">
              <div
                style={{
                  // fontSize: `${multiCtx.fontSize}rem`,
                  height: "100%",
                  overflow: "auto",
                }}
                className=""
                id="reader"
                dangerouslySetInnerHTML={{
                  __html: markdownit({ html: true }).render(content),
                }}></div>
            </div>
            <div className="editor-half">
              <textarea
                onChange={onChangeContent}
                value={content}
                placeholder="Editor"
                className="textarea font-monospace"></textarea>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
