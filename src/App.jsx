import { useState } from 'react'
import SvgViewer from './components/SvgViewer'
import './App.css'

function App() {
  const [svgCode, setSvgCode] = useState(`<svg width="200" height="200" viewBox="0 0 125 125" xmlns="http://www.w3.org/2000/svg">
  <path
    d="M50,30
       C30,30 10,40 10,65
       C10,95 35,100 45,95 
       C48,93 52,93 55,95
       C65,100 90,95 90,65
       C90,40 70,30 50,30 Z" 
    fill="green"
  />
  <path
    d="M50,30 Q51,15 58,10" 
    stroke="black"
    stroke-width="3" 
    fill="none"
    stroke-linecap="round" 
  />
  <path 
    d="M50,18 C40,5 20,5 12,15 C30,25 45,25 50,18 Z" 
    fill="darkgreen"
  />
</svg>`)

  return (
    <div className="app">
      <header className="app-header">
        <h1>SVG Editor & Viewer</h1>
        <p>Edit the SVG code below and see it rendered in real-time</p>
      </header>
      
      <div className="main-content">
        <div className="editor-section">
          <h2>SVG Code Editor</h2>
          <textarea
            className="svg-editor"
            value={svgCode}
            onChange={(e) => setSvgCode(e.target.value)}
            spellCheck={false}
            rows={15}
          />
          <div className="button-group">
            <button onClick={() => {
              navigator.clipboard.writeText(svgCode);
              alert('SVG code copied to clipboard!');
            }}>
              Copy Code
            </button>
            <button onClick={() => {
              setSvgCode(`<svg width="200" height="200" viewBox="0 0 125 125" xmlns="http://www.w3.org/2000/svg">
  <path
    d="M50,30
       C30,30 10,40 10,65
       C10,95 35,100 45,95 
       C48,93 52,93 55,95
       C65,100 90,95 90,65
       C90,40 70,30 50,30 Z" 
    fill="green"
  />
  <path
    d="M50,30 Q51,15 58,10" 
    stroke="black"
    stroke-width="3" 
    fill="none"
    stroke-linecap="round" 
  />
  <path 
    d="M50,18 C40,5 20,5 12,15 C30,25 45,25 50,18 Z" 
    fill="darkgreen"
  />
</svg>`);
            }}>
              Reset to Example
            </button>
          </div>
        </div>
        
        <div className="viewer-section">
          <h2>SVG Preview</h2>
          <SvgViewer svgCode={svgCode} />
        </div>
      </div>
    </div>
  )
}

export default App