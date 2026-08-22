import { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
  const navigate = useNavigate();

  const userId = sessionStorage.getItem("user_id");

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!imageFile) {
      alert("Please select an image");
      return;
    }

    // Create FormData
    const formData = new FormData();

    formData.append("user_id", userId);
    formData.append("title", title);
    formData.append("content", content);
    formData.append("image", imageFile);

    try {
      const res = await fetch(
        "http://localhost:3000/posts/create",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || "Failed to create post"
        );
      }

      console.log("Post created:", data);
      navigate("/dashboard");

    } catch (err) {
      console.error("Error creating post:", err);

      alert(err.message);
    }
  };

  return (
    <div className="dashboard-page">

      {/* Header */}
      <header className="dashboard-header">
        <div className="dashboard-header__inner">
          <h1>Create Post</h1>
        </div>
      </header>

      {/* Content */}
      <main className="dashboard-content">

        <form
          onSubmit={handleSubmit}
          className="dashboard-card__body"
        >

          {/* Title */}
          <label>Title</label>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter post title"
            required
          />


          {/* Content */}
          <label>Content</label>

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your post..."
            rows="6"
          />


          {/* Image */}
          <label>Upload Image</label>

          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files[0];

              if (file) {
                setImageFile(file);
              }
            }}
            required
          />


          {/* Selected image */}
          {imageFile && (
            <div style={{ marginTop: "10px" }}>

              <p
                style={{
                  fontSize: "12px",
                  color: "#555",
                }}
              >
                Selected: {imageFile.name}
              </p>

              {/* Image Preview */}
              <img
                src={URL.createObjectURL(imageFile)}
                alt="Preview"
                style={{
                  width: "200px",
                  height: "130px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  marginTop: "10px",
                }}
              />

            </div>
          )}


          {/* Submit */}
          <button
            type="submit"
            className="dashboard-logout"
          >
            Create
          </button>

        </form>

      </main>
    </div>
  );
};

export default CreatePost;