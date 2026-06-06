import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import CreatePost from "../components/CreatePost";
import PostCard from "../components/PostCard";

function Feed() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const fetchPosts = async () => {
    const res = await API.get("/posts");
    setPosts(res.data);
  };

  useEffect(() => {
    if (!token) navigate("/");
    fetchPosts();
  }, []);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="mobile feed-bg">
      <div className="topbar">
        <div>
          <h2>TaskPlanet Social</h2>
          <span>Share your thoughts with the community</span>
        </div>
        <button onClick={logout}>Logout</button>
      </div>

      <CreatePost token={token} fetchPosts={fetchPosts} />

      <div className="tabs">
        <span className="active">Social Feed</span>
        <span>Trending</span>
        <span>Profile</span>
      </div>

      {posts.map((post) => (
        <PostCard
          key={post._id}
          post={post}
          token={token}
          fetchPosts={fetchPosts}
        />
      ))}

      <div className="bottom-nav">
        <span>🏠 Home</span>
        <span className="green">💬 Social</span>
        <span>🎁 Tasks</span>
      </div>
    </div>
  );
}

export default Feed;