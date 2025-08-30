import React from 'react'

export default function Header() {
  return (
    <header className="sticky top-0 bg-white/80 backdrop-blur border-b border-gray-200 z-10">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl sm:text-2xl font-bold">
          Placeholder Image Generator
        </h1>
        <a href="https://picsum.photos/" target="_blank" rel="noreferrer" className="text-sm text-gray-600 hover:text-gray-900 underline underline-offset-4">
          Powered by Lorem Picsum
        </a>
      </div>
    </header>
  )
}
