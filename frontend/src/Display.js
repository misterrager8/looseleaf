import { useEffect, useState } from "react";
import Button from "./components/atoms/Button";

export default function Display() {
  const [theme, setTheme] = useState(
    localStorage.getItem("looseleaf-theme") || "light",
  );

  useEffect(() => {
    localStorage.setItem("looseleaf-theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <div className="body">
      <div className="sidebar">
        <div className="">
          <Button
            icon={"bi:" + (theme === "light" ? "moon" : "sun") + "-fill"}
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          />
        </div>
      </div>
      <div className="main">
        <div className="editor-top d-flex">
          <div className="m-auto">Topbar</div>
        </div>
        <div className="editor">
          <div className="editor-half d-flex">
            <div className="m-auto">Reader</div>
          </div>
          <div className="editor-half">
            <textarea placeholder="Editor" className="textarea"></textarea>
          </div>
        </div>
      </div>
    </div>
  );
}
