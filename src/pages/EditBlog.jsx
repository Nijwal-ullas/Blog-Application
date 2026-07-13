import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Blog-Form.css"

function EditBlog() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();
  function handleUpdate() {
    if (!title.trim()) return;
    if (!content.trim()) return;
    navigate("/blogs");
  }
  return (
    <div className="blog-form-container">
      <div className="blog-form-card">
        <h2>Edit blog</h2>
        <label>Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <label>Content</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button onClick={handleUpdate}>Update</button>
        <button className="back-btn" onClick={() => navigate("/blogs")}>
          Back
        </button>
      </div>
    </div>
  );
}
export default EditBlog;
