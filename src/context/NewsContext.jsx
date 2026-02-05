import { createContext, useContext, useRef, useState } from "react";
import api from "../config/axios"

const MyContext = createContext()


const Provide = ({children}) => {
    const inputRef = useRef(null)
    const [Loading, setLoading] = useState(false)

    const [news, setNews] = useState([])

    const fetchNews = async (url='/everything?q=india') => {
          setLoading(true)
        try {
            const response = await api.get(`${url}&apiKey=${import.meta.env.VITE_API_KEY}`)
            setLoading(false)    
        return response.data     
        } catch (error) {
            console.log(error);
            setLoading(false)    
        }
  }

  const value = {
        news,
        setNews,
        fetchNews,
        Loading,
        inputRef
  }

    return <MyContext.Provider value={value}>
           {children}
           </MyContext.Provider>
}

const Use = () => {
    return useContext(MyContext)
}

export { Provide, Use }