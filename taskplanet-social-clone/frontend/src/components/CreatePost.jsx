import { useState } from "react";
import API from "../api";

function CreatePost({ token, fetchPosts }) {
  const [text, setText] = useState("");
  const [image, setImage] = useState("");

  const createPost = async (e) => {
    e.preventDefault();

    if (!text && !image) {
      alert("Please add text or image URL");
      return;
    }

    await API.post(
      "/posts",
      { text, image },
      {
        headers: {
          Authorization: token,
        },
      }
    );

    setText("");
    setImage("");
    fetchPosts();
  };

  return (
    <form className="create-card" onSubmit={createPost}>
      <div className="create-header">
        <div className="avatar">S</div>
        <textarea
          placeholder="What's happening on TaskPlanet?"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <input
        placeholder="Paste image URL optional"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />

      <button>Post Now 🚀</button>
    </form>
  );
}

export default CreatePost;