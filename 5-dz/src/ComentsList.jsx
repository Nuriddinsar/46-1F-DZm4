import Coment from './Coment.jsx'

export default function ComentsList({ items }) {
    return (
        <div>
            {items.map((comment) => (
                <Coment key={comment.id} item={comment} user={comment.user} 
                // {...comment}// так можно передать все свойства объекта comment в компонент Coment и получить нужные
                />
            ))}
        </div>
    )
}
