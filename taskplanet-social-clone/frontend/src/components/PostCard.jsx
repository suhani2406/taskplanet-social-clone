import { useState } from "react";
import API from "../api";

function PostCard({ post, token, fetchPosts }) {
  const [comment, setComment] = useState("");

  const likePost = async () => {
    await API.put(
      `/posts/${post._id}/like`,
      {},
      {
        headers: {
          Authorization: token,
        },
      }
    );
    fetchPosts();
  };

  const addComment = async (e) => {
    e.preventDefault();

    if (!comment) return;

    await API.post(
      `/posts/${post._id}/comment`,
      { text: comment },
      {
        headers: {
          Authorization: token,
        },
      }
    );

    setComment("");
    fetchPosts();
  };

  return (
    <div className="post-card">
      <div className="post-head">
        <div className="avatar">{post.username?.[0]?.toUpperCase()}</div>
        <div>
          <h4>{post.username}</h4>
          <p>{new Date(post.createdAt).toLocaleString()}</p>
        </div>
      </div>

      {post.text && <p className="post-text">{post.text}</p>}

      {post.image && <img className="post-img" src={post.image} alt="post" />}

      <div className="stats">
        <span>❤️ {post.likes.length} Likes</span>
        <span>💬 {post.comments.length} Comments</span>
      </div>
      {post.likes.length > 0 && (
  <p className="liked-by">
    Liked by {post.likes.map((l) => l.username).join(", ")}
  </p>
)}

      <div className="actions">
        <button onClick={likePost}>❤️ Like</button>
        <button>💬 Comment</button>
      </div>

      <form className="comment-box" onSubmit={addComment}>
        <input
          placeholder="Write a comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <button>Send</button>
      </form>

      <div className="comments">
        {post.comments.slice(-3).map((c, index) => (
          <p key={index}>
            <b>{c.username}:</b> {c.text}
          </p>
        ))}
      </div>
    </div>
  );
}

export default PostCard;