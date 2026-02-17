import React from 'react'
import { Delete } from 'lucide-react'

interface PinKeypadProps {
  onDigit: (digit: string) => void
  onDelete: () => void
  isLoading: boolean
}

const PinKeypad: React.FC<PinKeypadProps> = ({ onDigit, onDelete, isLoading }) => {
  const keys = [
    '1', '2', '3',
    '4', '5', '6',
    '7', '8', '9',
    '', '0', 'del',
  ]

  const handleKeyPress = (key: string) => {
    if (isLoading) return

    if (key === 'del') {
      onDelete()
    } else if (key !== '') {
      onDigit(key)
    }
    
  }

  return (
    <div className="px-10">
      <div className="grid grid-cols-3 gap-4 text-black">
        {keys.map((key, index) => {
          if (key === '') {
            return <div key={index} />
          }

          return (
            <button
              key={index}
              onClick={() => handleKeyPress(key)}
              disabled={isLoading}
              className="aspect-[1.2] flex items-center justify-center rounded-[30px] border border-gray-300 bg-[#E3EAEF] disabled:opacity-50"
            >
              {key === 'del' ? (
                <svg 
                  width="18" 
                  height="18" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z" />
                  <line x1="18" y1="9" x2="12" y2="15" />
                  <line x1="12" y1="9" x2="18" y2="15" />
                </svg>
              ) : (
                <span className="text-base font-semibold">{key}</span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default PinKeypad