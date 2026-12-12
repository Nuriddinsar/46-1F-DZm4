
import './Coment.css'

export default function Coment({ item, user }) {
    return (
        <div className="comment">
            <h3 className="comment__author">Имя: {user.username} <br /> Полное имя: {user.fullName}</h3>
            <p className="comment__body">{item.body}</p>
            <p className="comment__likes">{item.likes} лайков</p>
        </div>
    )
}
