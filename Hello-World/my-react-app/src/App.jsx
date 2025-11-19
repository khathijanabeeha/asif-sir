import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  return (
    <div className="app-container">
      <h1>Hi, I'm Khathija Nabeeha</h1>

      <section className="intro">
        <p>
          I’m a passionate learner who loves exploring new technologies and solving creative challenges. 
          My goal is to build projects that make a real-world impact.
        </p>
        <p>
          I enjoy experimenting with code and turning ideas into reality.
        </p>
      </section>

      <section className="favorites">
        <h2>My Favorite Thing About Programming</h2>
        <p>
          I love how programming lets me create anything from scratch — from small scripts to full-blown applications.
        </p>
      </section>

      <section className="react-excitement">
        <h2>What I’m Most Excited to Learn in React</h2>
        <p>
          I’m looking forward to mastering React components, hooks, and state management to build interactive, dynamic web apps.
        </p>
      </section>
    </div>
  )
}


export default App
