import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  return (
    <>
    <Text text="Hello"/>
    <Text text="world"/>
    </>
  )
}

function Text({text}) {
  return (
    <div>
      <p>{text}</p>
    </div>
  )
}
export default App
