import React from 'react'

interface PokeTypeLabelProps {
  type: string
}

const pokeTypeClasses: Record<string, string> = {
  grass: 'bg-green-500',
  poison: 'bg-purple-500',
  fire: 'bg-red-500',
  water: 'bg-blue-500',
  flying: 'bg-indigo-500',
  bug: 'bg-lime-500',
}

export const PokeTypeLabel = ({ type }: PokeTypeLabelProps) => {
  const typeClass = pokeTypeClasses[type] || 'bg-gray-500';
  return (
    <span className={`px-3 py-1 rounded-full text-sm font-medium text-white ${typeClass}`}>
      {type}
    </span>
  )
}
