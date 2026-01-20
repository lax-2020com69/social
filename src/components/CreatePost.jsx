import React, { useState } from "react";

function CreatePost({ setPosts }) {
  const [text, setText] = useState("");

  const handlePost = () => {
    if (!text.trim()) return;
    setPosts((prev) => [{ id: Date.now(), user: "You", content: text }, ...prev]);
    setText("");
  };

  return (
    <div className="create-post">
      <input
        type="text"
        placeholder="What's on your mind?"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handlePost}>Post</button>
    </div>
  );
}

export default CreatePost;
