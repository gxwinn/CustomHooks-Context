import React from 'react'
import './UserCard.css'

const UserCard = (p) => {
    return (
        <div className="user-card">
            <img className="user-card__image" src={p.image} alt="pic"/>
            <div className="user-card__info">
                <h3 className="user-card__name">{p.firstName} {p.lastName}</h3>
                <p className="user-card__age">Age: {p.age}</p>
                <p className="user-card__email">Email: {p.email}</p>
            </div>
        </div>
    )
}

export default UserCard
