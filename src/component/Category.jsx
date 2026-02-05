import Wrapper from "./Wrapper"
import { Use } from "../context/NewsContext"


function Category({className}) {

    const cate = ['business', 'entertainment', 'general', 'health', 'science', 'sports', 'technology']

    const { setNews, fetchNews, inputRef } = Use()

    const clear = () => {
        inputRef.current.value = ""
    }

    const newsHandle = async (cat) => {
        if(!cat) return
        const data = await fetchNews(`/everything?q=${cat}`)
        setNews(data.articles)
    }

    return (
        <div className={`${className}`}>
        <Wrapper>
        <div className={`max-w-full m-auto w-fit flex overflow-x-auto px-4 scrollbar-none gap-5`}>
            {cate.map((item) => {
                return <button onClick={() => {clear(), 
                               newsHandle(item)}} 
                               key={item} 
                               value={item}
                               className="btn btn-info">{item}</button>

            })}

        </div>
        </Wrapper>
        </div>
    )
}

export default Category