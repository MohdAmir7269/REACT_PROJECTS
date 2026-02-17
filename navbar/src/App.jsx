import Header from "./Component/Header"
import Navbar from "./Component/Navbar"
import Footer from "./Component/Footer"
function App() {
  return (
   <>
   <Header/>
   <Navbar/>
   <Footer/>
    <nav className="bg-amber-700 flex py-5 px-10 items-center justify-between">
      <h2 className="text-2xl">Navbar</h2>
      <div className="flex gap-10">
        <h4 className="text-xl"> About </h4>
        <h4 className="text-xl"> Contact </h4>
        <h4 className="text-xl"> Services</h4>
        <h4 className="text-xl"> your Account </h4>


      </div>
    </nav>
   </>
  )
}

export default App
