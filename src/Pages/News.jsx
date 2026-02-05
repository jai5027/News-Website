import { useEffect } from "react"
import Wrapper from "../component/Wrapper"
import { Use } from "../context/NewsContext"
import Loader from "../component/Loader"

function News({className}) {

const {news, setNews, fetchNews, Loading} = Use()


useEffect(() => {
 ( async() => {
   const data = await fetchNews()
   setNews(data.articles);
 })()

}, [])
  
if(Loading) return <Loader className={'my-50'}/>    

    return(
       <Wrapper>
<div className={`grid grid-cols-4 gap-6 max-[1250px]:grid-cols-3 max-[1200px]:px-15 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1 ${className}`}>
      {news.map((newsDetails, index) => {
        if(!newsDetails.urlToImage) return null
        return (
          <NewsCard key={index} details={newsDetails}/> 
        )
      })}        
</div>
       </Wrapper>

    )
}

const NewsCard = ({details}) => {
    return (
        <div className="bg-base-200 card shadow-sm">
        
  <figure>
    <img
      src={details?.urlToImage}
      alt="Shoes"
      className="w-full rounded-xl aspect-video object-contain"/>
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title line-clamp-2">{details?.title}</h2>
    <p className="line-clamp-3">{details?.description}</p>
    <div className="card-actions">
      <button onClick={() => window.open(details.url)} className="btn btn-primary mt-4">Read More</button>
    </div>
  </div>

</div>
    )
}

export default News