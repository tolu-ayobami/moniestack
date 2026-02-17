'use client'

import React, { useState, useEffect } from 'react'
import { ArrowLeft } from 'lucide-react'
import PinKeypad from './pinkeypad';
import HeaderWithBack from '@/components/HeaderwithBack';
import ClipLoader from 'react-spinners/ClipLoader';

interface VerifyPinDrawerProps {
  isOpen: boolean
  onClose: () => void
  title: string
  subtitle: string
  onPinVerified: (pin: string) => void
}

const VerifyPinDrawer: React.FC<VerifyPinDrawerProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  onPinVerified
}) => {
  const [pin, setPin] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Reset PIN when drawer opens or closes
  useEffect(() => {
    if (isOpen) {
      setPin('')
      setIsLoading(false)
    }
  }, [isOpen])

  const onDigit = (digit: string) => {
    if (pin.length < 4) {
      setPin(prev => prev + digit)
    }
  }

  const onDelete = () => {
    if (pin.length > 0) {
      setPin(prev => prev.substring(0, prev.length - 1))
    }
  }

  const handleClose = () => {
    setPin('')
    setIsLoading(false)
    onClose()
  }

  const verifyPin = async () => {
    if (pin.length < 4) {
      alert('Enter 4-digit PIN')
      return
    }

    setIsLoading(true)

    await new Promise(resolve => setTimeout(resolve, 1000))

    const savedPin = '1234'

    if (pin === savedPin) {
      onPinVerified(pin)
      // Reset after successful verification
      setPin('')
      setIsLoading(false)
    } else {
      setPin('')
      setIsLoading(false)
      alert('Incorrect PIN')
    }
  }

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40"
        onClick={handleClose}
      />

      {/* Full Drawer */}
      <div className="fixed inset-0 z-50">
        <div className="bg-moniestack-gradient w-full h-full flex flex-col">
          {/* AppBar Header */}
          <div className='pt-5'>
            <HeaderWithBack
              title="Confirm Pin"
              subtitle=""
            />
          </div>

          {/* Body */}
          <div className="flex-1 flex flex-col">
            <div className="h-5" />

            <p className="text-gray-500 text-center">{subtitle}</p>

            <div className="h-5" />

            {/* PIN INPUT LINES */}
            <div className="flex justify-center">
              {[0, 1, 2, 3].map((index) => {
                const filled = index < pin.length
                return (
                  <div key={index} className="mx-2.5 w-10 flex flex-col items-center">
                    <span className="text-[18px] font-bold h-8 text-foreground leading-8">
                      {filled ? '●' : ''}
                    </span>
                    <div className="h-2" />
                    <div className="h-0.5 w-10 bg-foreground" />
                  </div>
                )
              })}
            </div>

            <div className="h-12" />

            <PinKeypad
              onDigit={onDigit}
              onDelete={onDelete}
              isLoading={isLoading}
            />

            <div className="flex-1" />
          </div>

          {/* Bottom Navigation Bar */}
          <div className="p-4 bg-background">
            <button
              onClick={verifyPin}
              disabled={isLoading}
              className="w-full bg-[#07187A] text-white py-3 mb-16 rounded-lg font-semibold disabled:opacity-50"
            >
              {isLoading ? (
                <ClipLoader size={20} color="#ffffff" />
              ) : (
                "Continue"
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default VerifyPinDrawer