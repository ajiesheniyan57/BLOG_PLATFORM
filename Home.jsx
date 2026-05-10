import { useEffect, useState } from "react";
import API from "../services/api";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const fetchPosts = async () => {
    const res = await API.get("/posts");
    setPosts(res.data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const createPost = async () => {
    await API.post("/posts", {
      title,
      content,
      author: "Admin"
    });

    setTitle("");
    setContent("");
    fetchPosts();
  };

  return (
    <div>
      <h1>Blog Platform</h1>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
      />

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Content"
      />

      <button onClick={createPost}>
        Create Post
      </button>

      {posts.map(post => (
        <div key={post._id}>
          <h2>{post.title}</h2>
          <p>{post.content}</p>
          <small>{post.author}</small>

          <h4>Comments</h4>

          {post.comments.map((comment, index) => (
            <div key={index}>
              <b>{comment.user}</b>: {comment.text}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
