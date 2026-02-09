import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'  
import Reservation from "./pages/reservation"
import Contact from "./pages/Contact"
import NotFound from "./pages/NotFound"
import Services from "./pages/Services"
import ServiceDetails from "./pages/ServiceDetails"
import "./App.css"

const App = () => {
  return (
    <>  
    <BrowserRouter>
  <nav>
    
    <div className='lien' >
      <Link to={"/"} >Accueil</Link>
      <Link to={"/Services"}>Service</Link>
      <Link to={"/contactez_nous"}>Contactez-nous</Link>
      

    </div>
  </nav>
  <h1>Hotel silicone </h1>
    <Routes>

      <Route path='/' element = { <Reservation/>}/>
      <Route path='/contactez_nous' element = { <Contact/>}/>
      <Route path='/Services' element = { <Services/>}/>
      <Route path='/Services/:id' element = { <ServiceDetails/>}/>
      <Route path= {"*"} element={<NotFound/>} />
      

    </Routes>

    </BrowserRouter>
    </>
  )
}

export default App