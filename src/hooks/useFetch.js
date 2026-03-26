import { useState,useEffect } from "react";

export const useFetch = (link) => {
    const [d, setD]= useState(null);
    const [load,setLoad] = useState(true);
    const [err, setErr] = useState(null)

    useEffect(()=> {
        setLoad(true)
        fetch(link)
        .then(r=>r.json())
        .then(res => {
            setD(res)
            setLoad(false)
        })
        .catch(e => {
            setErr(e)
            setLoad(false)
        })
    }, [link])

    return {d,load, err}
}
