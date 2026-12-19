import Delete from './Delete.jsx';

export default function Comment({ comments, userName, onDelete }) {
  return (
    <>{comments.map((comment, index) => (
        <li key={index} className='comm'>
          <div>
            <b>{userName || 'No Name'}</b>
            <p>{comment}</p>
          </div>
          <Delete onConfirm={() => onDelete(index)} />
        </li>
      ))}
    </>
  );
}
