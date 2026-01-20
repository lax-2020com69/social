import React, { useState } from "react";
import CreatePost from "./CreatePost";
import Post from "./Post";

function Feed({ searchQuery }) {
  const [posts, setPosts] = useState([
    { id: 1, user: "Alice", content: "Hello world!" },
    { id: 2, user: "Bob", content: "React + CSS is awesome!" },
  ]);

  const filteredPosts = posts.filter(post =>
    post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.user.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="feed">
      <CreatePost setPosts={setPosts} />
      {filteredPosts.map((post) => (
        <Post key={post.id} user={post.user} content={post.content} />
      ))}
    </main>
  );
}

export default Feed;
