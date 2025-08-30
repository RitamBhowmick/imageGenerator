import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Generator from './components/Generator'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-6 py-8">
        <Generator />
      </main>
      <Footer />
    </div>
  )
}
