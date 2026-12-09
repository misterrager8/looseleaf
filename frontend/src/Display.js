import { useContext, useEffect, useState } from "react";
import Button from "./components/atoms/Button";
import { MultiContext } from "./Context";
import markdownit from "markdown-it";

export default function Display() {
  const { loading, notes, getAll, setSelectedNote, selectedNote } =
    useContext(MultiContext);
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
        <div className="">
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
              {x.name}
            </div>
          ))}
        </div>
      </div>
      {selectedNote && (
        <div className="main">
          <div className="editor-top d-flex justify-content-between align-items-center">
            <div className="h3">{selectedNote?.name}</div>
            <div>
              {selectedNote?.content !== content && (
                <Button
                  // className={selectedNote?.content === content ? "invisible" : ""}
                  icon="bi:floppy"
                />
              )}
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
