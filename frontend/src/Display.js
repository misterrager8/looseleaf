export default function Display() {
  return (
    <div className="body">
      <div className="sidebar">
        <div className="d-flex h-100">
          <div className="m-auto">Sidebar</div>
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
