import React, {useContext, useState} from 'react'
import { UserContext } from '../context/UserContext'
import UserCard from '../components/UserCard/UserCard'
import useDebounce from '../hooks/useDebounce'
import './UsersPage.css'

const UsersPage = () => {
    const { u, l, e } = useContext(UserContext)
    const [text, setText] = useState('')
    const timerText = useDebounce(text, 500)

    if(l) return <div className="loading">PLEASE WAIT...</div>
    if(e) return <div className="error">BAD ERROR: {e.message}</div>

    let arr= u

    if (timerText) {
         arr = u.filter(x => {
            let name= x.firstName + " " + x.lastName
            return name.toLowerCase().includes(timerText.toLowerCase())
        })
    }

    return (
        <div className="users-page">
            <h1 className="users-page__title">MY USERS</h1>
            
            <input
                className="users-page__input"
                type="text"
                placeholder="type here..."
                value={text}
                onChange={(ev)=> setText(ev.target.value)}
            />

            <div className="users-page__list">
                {arr.length === 0 ? (
                    <div className="users-page__empty">NOBODY HERE</div>
                ) : (
                    arr.map(obj => (
                        <UserCard
                            key={obj.id}
                            firstName={obj.firstName}
                            lastName={obj.lastName}
                            age={obj.age}
                            email={obj.email}
                            image={obj.image}
                        />
                    ))
                )}
            </div>
        </div>
    )
}

export default UsersPage
