export default function Display() {
  return (
    <div className="body">
      <div className="sidebar">
        <div className="d-flex h-100">
          <div className="m-auto">Notes</div>
        </div>
      </div>
      <div className="main">
        <div className="topbar">
          <div className="d-flex h-100">
            <div className="m-auto">Topbar</div>
          </div>
        </div>
        <div className="editor">
          <div className="editor-half d-flex">
            <div className="m-auto">Reader</div>
          </div>
          <div className="editor-half d-flex">
            <div className="m-auto">Editor</div>
          </div>
        </div>
      </div>
    </div>
  );
}
