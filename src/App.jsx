import React from 'react'
import Home from './Pages/Home';
import Header from './Pages/Header';
import About from './Pages/About';
import Experties from './Pages/Experties';
import Casestudies from './Pages/Casestudies';
import Contact from './Pages/Contact';
import Footer from './Pages/Footer';

function App() {
  return (
    <>
      <Header />
      <div id="home"><Home /></div>
      <div id="about"><About /></div>
      <div id="expertise"><Experties /></div>
      <div id="casestudies"><Casestudies /></div>
      <div id="contact"><Contact /></div>
      <Footer />
    </>
  )
}

export default App