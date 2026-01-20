import React, { useState } from "react";

function Post({ user, content }) {
  const [liked, setLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState([
    { id: 1, user: "Alice", text: "Great post!" },
    { id: 2, user: "Bob", text: "I agree!" },
  ]);
  const [newComment, setNewComment] = useState("");

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    setComments([...comments, { id: Date.now(), user: "You", text: newComment }]);
    setNewComment("");
  };

  return (
    <div className="post upgraded">
      <div className="post-header">
        <div className="profile-pic">👤</div>
        <div className="post-user-info">
          <span className="post-user">{user}</span>
        </div>
      </div>
      <div className="post-content">{content}</div>
      <div className="post-actions">
        <button onClick={() => setLiked(!liked)} className={liked ? "liked" : ""}>
          {liked ? "❤️ Liked" : "🤍 Like"}
        </button>
        <button onClick={() => setShowComments(!showComments)}>
          💬 Comment ({comments.length})
        </button>
        <button>🔁 Share</button>
      </div>
      {showComments && (
        <div className="comments-section">
          <div className="comments-list">
            {comments.map((comment) => (
              <div key={comment.id} className="comment">
                <strong>{comment.user}:</strong> {comment.text}
              </div>
            ))}
          </div>
          <div className="add-comment">
            <input
              type="text"
              placeholder="Write a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
            />
            <button onClick={handleAddComment}>Post</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Post;
