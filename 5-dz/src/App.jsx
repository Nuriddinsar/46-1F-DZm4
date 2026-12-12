
import { useEffect, useState } from 'react';
import ComentsList from './ComentsList.jsx';


export default function App() {
  const [comments, setComments] = useState([]);

  const getComments = async () => {
    try {
      const response = await fetch('https://dummyjson.com/comments');
      const data = await response.json();
      console.log('Полученные данные:', data);
      setComments(data.comments);
    } catch (err) {
      console.error('Ошибкa при получении данных:', err);
    }
  };

  useEffect(() => {
    getComments();
  }, []);

  return (
    <div>
      <ComentsList items={comments} />
    </div>
  )
}
