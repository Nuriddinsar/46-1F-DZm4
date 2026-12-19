import { useEffect, useRef, useState } from 'react';
import Comment from './Comment.jsx';

export default function App() {
  const [comments, setComments] = useState([]);
  const [userName, setUserName] = useState('');
  const [newComment, setNewComment] = useState('');
  const [hasError, setHasError] = useState(false); // Состояние для рамки
  const commentsListRef = useRef(null);

  useEffect(() => {
    const commentsList = commentsListRef.current;
    if (commentsList) {
      commentsList.scrollTo({
        top: commentsList.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [comments]);

  function addComment() {
    if (newComment.trim() === '') {
      setHasError(true); // Включаем красную рамку
      return;
    }

    setHasError(false);
    setComments([...comments, newComment]);
    setNewComment('');
  }

  function deleteComment(indexToDelete) {
    setComments((currentComments) =>
      currentComments.filter((_, index) => index !== indexToDelete),
    );
  }

  return (
    <div className='box'>
      <h1>Comments</h1>
      <ul ref={commentsListRef} aria-label="Comments" className="comments-list">
        <Comment
          comments={comments}
          userName={userName}
          onDelete={deleteComment}
        />
      </ul>
      <div className="comment-form">
        <input
          type="text"
          placeholder="new comment"
          value={newComment}
          onChange={(e) => {
            setNewComment(e.target.value);
            if (hasError) setHasError(false);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              addComment();
            }
          }}
          style={{
            border: hasError ? '1px solid red' : '1px solid #ccc',
            outline: 'none',
          }}
        />
        <button className="add-comment-button" onClick={addComment}>
          Add Comment
        </button>
      </div>
    </div>
  );
}
