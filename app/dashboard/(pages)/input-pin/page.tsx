'use client'

import React, { useState, useEffect } from 'react'
import PinKeypad from './pinkeypad'
import HeaderWithBack from '@/components/HeaderwithBack'
import ClipLoader from 'react-spinners/ClipLoader'
import BottomNav from '@/components/Bottomnav'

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
  onPinVerified,
}) => {
  const [pin, setPin] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setPin('')
      setIsLoading(false)
      setHasError(false)
    }
  }, [isOpen])

  // Auto-verify the moment 4 digits are entered
  useEffect(() => {
    if (pin.length === 4) {
      verifyPin(pin)
    }
  }, [pin]) // eslint-disable-line

  const onDigit = (digit: string) => {
    if (pin.length < 4 && !isLoading) {
      setHasError(false)
      setPin((prev) => prev + digit)
    }
  }

  const onDelete = () => {
    if (pin.length > 0 && !isLoading) {
      setPin((prev) => prev.slice(0, -1))
      setHasError(false)
    }
  }

  const handleClose = () => {
    if (isLoading) return // block closing while verifying
    setPin('')
    setHasError(false)
    onClose()
  }

  const verifyPin = async (currentPin: string) => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const savedPin = '1234'

    if (currentPin === savedPin) {
      onPinVerified(currentPin)
      setPin('')
      setIsLoading(false)
    } else {
      setPin('')
      setIsLoading(false)
      setHasError(true)
    }
  }

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 z-40" onClick={handleClose} />

      {/* Full screen drawer */}
      <div className="fixed inset-0 z-50 flex flex-col bg-background">

        {/* Header */}
        <HeaderWithBack title={title} subtitle="" />

        {/* Content */}
        <div className="flex-1 flex flex-col w-full max-w-sm mx-auto px-6 pt-8 pb-10">

          {/* Subtitle */}
          <div className="text-center mb-8">
            <p className="text-sm text-muted-foreground">
              {subtitle || 'Enter your 4-digit PIN to confirm'}
            </p>
          </div>

          {/* PIN dots */}
          <div className="flex justify-center items-center gap-5 mb-4">
            {[0, 1, 2, 3].map((index) => {
              const filled = index < pin.length
              return (
                <div key={index} className="flex flex-col items-center gap-2">
                  <div
                    className={`w-3 h-3 rounded-full transition-all duration-150 ${hasError
                      ? 'bg-red-500'
                      : filled
                        ? 'bg-primary-text scale-110'
                        : 'bg-border'
                      }`}
                  />
                  <div
                    className={`h-0.5 w-10 rounded-full transition-colors duration-150 ${hasError ? 'bg-red-500' : filled ? 'bg-[#07187A]' : 'bg-border'
                      }`}
                  />
                </div>
              )
            })}
          </div>

          {/* Error message */}
          <div className="h-6 text-center mb-6">
            {hasError && (
              <p className="text-red-500 text-sm">
                Incorrect PIN. Please try again.
              </p>
            )}
          </div>

          {/* Keypad — no button needed */}
          <div className=" flex flex-col justify-center">
            <PinKeypad
              onDigit={onDigit}
              onDelete={onDelete}
              isLoading={isLoading}
            />
          </div>
        </div>

        {/* Loading overlay — shown while verifying */}
        {isLoading && (
          <div className="absolute inset-0 z-10 bg-background/80 backdrop-blur-sm flex flex-col items-center justify-center gap-3">
            <ClipLoader size={40} color="#07187A" />
            <p className="text-sm text-muted-foreground font-medium">Verifying PIN...</p>
          </div>
        )}



        <BottomNav />
      </div>
    </>
  )
}

export default VerifyPinDrawer