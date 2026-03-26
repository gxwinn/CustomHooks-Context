import { useState, useEffect } from 'react'

export default function useDebounce(v, t) {
    const [val, setVal] =useState(v)

    useEffect(() => {
        const id = setTimeout(() => {
            setVal(v)
        }, t)

        return () => {
            clearTimeout(id)
        }
    }, [v, t])

    return val
}
