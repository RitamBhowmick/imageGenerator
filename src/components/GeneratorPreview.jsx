import React from 'react'

export default function Preview({ width, height, seed, grayscale, blur, format, objectFit, url }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 flex flex-col">
      <h2 className="text-lg font-semibold">Preview</h2>
      <p className="text-sm text-gray-600">Preview may scale down but respects your aspect ratio.</p>
      <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-gray-600">
        <div><span className="font-medium">Width:</span> {width}px</div>
        <div><span className="font-medium">Height:</span> {height}px</div>
        <div><span className="font-medium">Seed:</span> {seed || '(random)'}</div>
        <div><span className="font-medium">Format:</span> {format.toUpperCase()}</div>
        <div><span className="font-medium">Grayscale:</span> {grayscale ? 'Yes' : 'No'}</div>
        <div><span className="font-medium">Blur:</span> {blur}</div>
      </div>
      <div className="mt-4 grow min-h-[300px] flex items-center justify-center">
        <div className="relative w-full aspect-[4/3] bg-gray-100 rounded-2xl overflow-hidden border border-gray-200">
          {url ? <img src={url} alt="Preview" style={{ objectFit }} className="absolute inset-0 w-full h-full" /> : 
          <div className="absolute inset-0 grid place-items-center text-gray-500">
            No URL yet
          </div>}
        </div>
      </div>
    </div>
  )
}
