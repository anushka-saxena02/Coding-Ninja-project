
import './App.css'
import { Route,  Routes } from 'react-router-dom'
import Navbar from './Components/Navbar'
import CertificateDetail from './pages/CertificateDetail'
import LoginPage from './pages/Login'
import Footer from './Components/Footer'
import Courses from './pages/Courses'
import Home from './pages/Home'
function App() {
  

  return (
    <>
    <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/certificate" element={<CertificateDetail/>}/>
        <Route path='/login' element={<LoginPage/>}/>
        <Route path="/courses" element={<Courses/>}/>
  
      </Routes>
      <Footer/>
      </>
    
  )
}

export default App
