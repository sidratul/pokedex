import React from 'react'
import Link from 'next/link';

export const DetailHeader = () => {
  return (
    <header className="bg-red-600 text-white p-4 shadow-md mb-8">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold hover:underline">
          ← Back to Pokédex
        </Link>
        <h1 className="text-3xl font-bold">Pokédex</h1>
      </div>
    </header>
  )
}
