import { useEffect, useRef, useState } from 'react'

const SvgViewer = ({ svgCode }) => {
  const canvasRef = useRef(null)
  const [canvasSize, setCanvasSize] = useState({ width: 400, height: 400 })

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    
    try {
      // Create an image element
      const img = new Image()
      
      // Create a blob from the SVG code
      const svgBlob = new Blob([svgCode], { type: 'image/svg+xml' })
      const url = URL.createObjectURL(svgBlob)
      
      img.onload = () => {
        // Draw the SVG image on canvas
        canvas.width = img.width
        canvas.height = img.height
        ctx.drawImage(img, 0, 0, img.width, img.height)
        setCanvasSize({ width: img.width, height: img.height })
        URL.revokeObjectURL(url)
      }
      
      img.onerror = (error) => {
        console.error('Error loading SVG:', error)
        ctx.fillStyle = '#ffebee'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.fillStyle = '#c62828'
        ctx.font = '14px Arial'
        ctx.textAlign = 'center'
        ctx.fillText('Invalid SVG code', canvas.width / 2, canvas.height / 2)
        setCanvasSize({ width: canvas.width, height: canvas.height })
      }
      
      img.src = url
      
    } catch (error) {
      console.error('Error processing SVG:', error)
      const ctx = canvas.getContext('2d')
      ctx.fillStyle = '#ffebee'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = '#c62828'
      ctx.font = '14px Arial'
      ctx.textAlign = 'center'
      ctx.fillText('Error: Invalid SVG code', canvas.width / 2, canvas.height / 2)
      setCanvasSize({ width: canvas.width, height: canvas.height })
    }
  }, [svgCode])

  return (
    <div className="svg-viewer">
      <canvas
        ref={canvasRef}
        width={400}
        height={400}
        style={{
          border: '2px solid #ddd',
          borderRadius: '8px',
          backgroundColor: 'white',
          maxWidth: '100%',
          height: 'auto'
        }}
      />
      <div className="info">
        <p>Canvas size: {canvasSize.width} x {canvasSize.height} pixels</p>
      </div>
    </div>
  )
}

export default SvgViewer