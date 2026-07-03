import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Videojuegos from './components/TablaVideojuegos'
import data from './data/videojuegos'

function App() {
  return (
      <Videojuegos videojuegos={data} />
  )
}

export default App
