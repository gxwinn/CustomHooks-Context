import React, { createContext } from 'react';
import { useFetch } from '../hooks/useFetch';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const { d, load, err } = useFetch('https://dummyjson.com/users');
    
    return (
        <UserContext.Provider value={{
            u: d ? d.users : [],
            l: load,
            e: err
        }}>
            {children}
        </UserContext.Provider>
    )
}
