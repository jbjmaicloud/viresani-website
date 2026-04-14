import './App.css'
import { Routes, Route } from "react-router-dom"
import AppNavbar from './components/Navbar/Navbar'
import Home from './pages/Home'
import Footer from './components/Footer'
import FloatingContactButton from './components/FloatingContactButton'

function App() {
  return (
    <>
    <AppNavbar/>
    <Routes>
      <Route path="/" element={<Home/>} />
    
    </Routes>
    < FloatingContactButton/>
    <Footer/>

    </>
  )
}

export default App
