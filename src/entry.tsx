import './style.css'
import typescriptLogo from './assets/typescript.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { type FC, useState } from 'react'
import { createRoot } from 'react-dom/client'
import $ from '../lib'

const App: FC = () => {

  const [count, setCount] = useState(0)
  
  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" />
          <img src={typescriptLogo} className="framework" alt="TypeScript logo"/>
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>Edit <code>src/main.ts</code> and save to test <code>HMR</code></p>
        </div>
        <button 
          id="counter" 
          type="button" 
          className="counter" 
          onClick={setCount.bind(undefined, prevState => prevState + 1)}
        >Click {$.currencyTranser(count, false)}</button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#documentation-icon"></use></svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src="${viteLogo}" alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://www.typescriptlang.org" target="_blank">
                <img className="button-icon" src={typescriptLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#social-icon"></use></svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

const root = document.querySelector<HTMLDivElement>('#app')

if(root) {
  createRoot(root).render(<App />)
}