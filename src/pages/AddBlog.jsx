import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Blog-Form.css";

function AddBlog() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  function handleSave() {
    if (!title.trim()) return;
    if (!content.trim()) return;
    navigate("/blogs");
  }

  return (
    <div className="blog-form-container">
      <div className="blog-form-card">
        <h2>Add New Blogs</h2>
        <label>Title</label>
        <input
          type="text"
          placeholder="Enter Blog Title.."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <label>Content</label>
        <textarea
          placeholder="Write your blog here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows="6"
        />
        <button onClick={handleSave}>Save</button>
        <button className="back-btn" onClick={() => navigate("/blogs")}>
          Back
        </button>
      </div>
    </div>
  );
}
export default AddBlog;
