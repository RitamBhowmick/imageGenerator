import React, { useState, useMemo, useRef, useEffect } from 'react'
import Controls from './GeneratorControls'
import Preview from './GeneratorPreview'

export default function Generator() {

  const [width, setWidth] = useState(800)
  const [height, setHeight] = useState(600)
  const [seed, setSeed] = useState('')
  const [grayscale, setGrayscale] = useState(false)
  const [blur, setBlur] = useState(0)
  const [format, setFormat] = useState('jpg')
  const [objectFit, setObjectFit] = useState('cover')
  const [url, setUrl] = useState('')

  const urlRef = useRef(null)

  const builtUrl = useMemo(() => {
    const safeW = Math.max(1, Math.min(8000, Number(width) || 0))
    const safeH = Math.max(1, Math.min(8000, Number(height) || 0))

    const path = seed.trim()
      ? `https://picsum.photos/seed/${encodeURIComponent(seed.trim())}/${safeW}/${safeH}`
      : `https://picsum.photos/${safeW}/${safeH}`

    const params = new URLSearchParams()
    if (grayscale) params.append('grayscale', '')
    if (blur > 0) params.append('blur', String(Math.min(10, Math.max(1, blur))))
    if (format === 'webp') params.append('format', 'webp')

    const qs = params.toString()
    return qs ? `${path}?${qs}` : path
  }, [width, height, seed, grayscale, blur, format])

  const generate = () => {
    const bust = `cb=${Date.now().toString(36)}`
    const finalUrl = builtUrl + (builtUrl.includes('?') ? '&' : '?') + bust
    setUrl(finalUrl)
    setTimeout(() => urlRef.current?.select(), 50)
  }

  useEffect(() => {
    generate()
  }, []) 

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Controls
        width={width} setWidth={setWidth}
        height={height} setHeight={setHeight}
        seed={seed} setSeed={setSeed}
        grayscale={grayscale} setGrayscale={setGrayscale}
        blur={blur} setBlur={setBlur}
        format={format} setFormat={setFormat}
        objectFit={objectFit} setObjectFit={setObjectFit}
        generate={generate}
        url={url} urlRef={urlRef}
      />
      <Preview
        width={width} height={height}
        seed={seed} grayscale={grayscale} blur={blur}
        format={format} objectFit={objectFit}
        url={url}
      />
    </div>
  )
}
