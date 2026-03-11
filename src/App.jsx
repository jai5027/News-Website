import { lazy, Suspense } from "react"
import Footer from "./component/Footer"
import Loader from "./component/Loader"

const Category = lazy(() => import("./component/Category"))
const Navbar = lazy(() => import("./component/Navbar"))
const News = lazy(() => import("./Pages/News"))

function App() {
  


  return (
    <>
    <Suspense fallback={<Navbar />}>
     <Navbar className="sticky top-0 z-20"/>
    </Suspense>
     
     <Suspense fallback={<Loader />}>
     <Category className="py-10 sticky top-14 z-10 bg-base-100"/>
     </Suspense>

     <Suspense fallback={<Loader />}>
     <News className="pb-10"/>
     </Suspense> 
 
     <Footer />
    </>
  )
}

export default App
