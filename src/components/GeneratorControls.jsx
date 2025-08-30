import React from 'react'

function Button({ children, onClick, variant = 'primary', type = 'button', disabled }) {
  const base = 'inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition active:scale-[.99] disabled:opacity-50 disabled:cursor-not-allowed'
  const styles = {
    primary: 'bg-black text-white hover:bg-gray-900',
    secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200',
    ghost: 'bg-transparent text-gray-900 hover:bg-gray-100',
  }
  return (
    <button 
      type={type} 
      onClick={onClick} 
      className={`${base} ${styles[variant]}`} disabled={disabled}
    >
      {children}
    </button>
  )
}

export default function Controls({
  width, setWidth,
  height, setHeight,
  seed, setSeed,
  grayscale, setGrayscale,
  blur, setBlur,
  format, setFormat,
  objectFit, setObjectFit,
  generate, url, urlRef
}) {
  const PRESETS = [
    { label: 'Instagram Post (1080×1080)', w: 1080, h: 1080 },
    { label: 'Story / Reel (1080×1920)', w: 1080, h: 1920 },
    { label: 'YouTube Thumb (1280×720)', w: 1280, h: 720 },
    { label: 'Hero Banner (1600×900)', w: 1600, h: 900 },
    { label: 'Cover (1920×1080)', w: 1920, h: 1080 },
  ]

  const applyPreset = ({ w, h }) => {
    setWidth(w)
    setHeight(h)
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(url)
    alert('URL copied to clipboard!')
  }

  const handleDownload = async () => {
    if (!url) {
      alert("No image to download yet!")
      return
    }
    try {
      const response = await fetch(url, { cache: "no-store" })

      if (!response.ok) {
        throw new Error('Failed to fetch image')
      }

      const blob = await response.blob()
      const blobUrl = window.URL.createObjectURL(blob)

      const a = document.createElement('a')
      a.href = blobUrl
      a.download = `placeholder_${width}x${height}.${format}`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)

      window.URL.revokeObjectURL(blobUrl)
    } catch (err) {
      alert('Download failed: ' + err.message)
    }
  }

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6">
      <h2 className="text-lg font-semibold mb-4">Controls</h2>

      <div className="grid grid-cols-2 gap-2 mb-4">
        {PRESETS.map(p => (
          <Button key={p.label} variant="secondary" onClick={() => applyPreset(p)}>
            {p.label}
          </Button>
        ))}
      </div>

      <div className="flex gap-4 mb-4">
        <div className="flex-1">
          <label className="block text-sm font-medium">Width</label>
          <input 
            type="number" 
            value={width} 
            onChange={e => setWidth(Number(e.target.value))} 
            className="w-full border rounded-xl px-3 py-2"
          />
        </div>
        <div className="flex-1">
          <label className="block text-sm font-medium">Height</label>
          <input 
            type="number" 
            value={height} 
            onChange={e => setHeight(Number(e.target.value))} 
            className="w-full border rounded-xl px-3 py-2"
          />
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium">Seed (optional)</label>
        <input 
          type="text" 
          value={seed} 
          onChange={e => setSeed(e.target.value)} 
          className="w-full border rounded-xl px-3 py-2"
        />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium">Format</label>
          <select 
            value={format} 
            onChange={e => setFormat(e.target.value)} 
            className="w-full border rounded-xl px-3 py-2"
          >
            <option>jpg</option>
            <option>webp</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium">Object Fit</label>
          <select 
            value={objectFit} 
            onChange={e => setObjectFit(e.target.value)} 
            className="w-full border rounded-xl px-3 py-2"
          >
            <option>cover</option>
            <option>contain</option>
          </select>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <input 
          id="grayscale" 
          type="checkbox" 
          checked={grayscale} 
          onChange={e => setGrayscale(e.target.checked)}
        />
        <label htmlFor="grayscale" className="text-sm">Grayscale</label>
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium">Blur</label>
        <input 
          type="range" 
          min="0" 
          max="10" 
          value={blur} 
          onChange={e => setBlur(Number(e.target.value))} 
          className="w-full"
        />
      </div>

      <div className="mb-4">
        <Button onClick={generate}>Generate</Button>
      </div>

      <div>
        <label className="block text-sm font-medium">Generated URL</label>
        <div className="flex gap-2 mt-1">
          <input 
            type="text" 
            ref={urlRef} 
            value={url} 
            readOnly 
            className="flex-1 border rounded-xl px-3 py-2"
          />
          <Button variant="secondary" onClick={handleCopy}>Copy</Button>
          <Button variant="ghost" onClick={() => window.open(url, '_blank')}>Open</Button>
          <Button onClick={handleDownload}>
            Download
          </Button>
        </div>
      </div>
    </div>
  )
}


