import React from 'react'

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white py-4">
      <div className="container mx-auto px-6 text-xs text-gray-500">
        <p>Tip: Use a <span className="font-mono">seed</span> to lock in a consistent image.
         Add <span className="font-mono">grayscale</span> 
         or <span className="font-mono">blur</span> 
         for skeleton UIs.
        </p>
      </div>
    </footer>
  )
}
