import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Mainlayout from './layouts/mainlayout'
import Searchpage from './pages/Searchpage'
import Messages from './pages/Message'
import Rommates from './pages/Rommates'

import {Route, Routes} from 'react-router'
import Roommates from './pages/Rommates'

function App() 
{
  return(
      <Mainlayout>
        <Routes>
          <Route path="/search" element={<Searchpage/>}/>
          <Route path="/rommates" element={<Roommates/>}/>
          <Route path="/message" element={<Messages/>}/>
        </Routes>
      </Mainlayout>
  );
}

export default App;