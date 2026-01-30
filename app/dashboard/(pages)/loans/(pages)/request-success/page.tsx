'use client'

import React, { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const Page = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        // Set canvas size
        canvas.width = window.innerWidth
        canvas.height = window.innerHeight

        // Confetti particles
        const confettiCount = 50
        const colors = ['#FBBF24', '#FB923C', '#EC4899', '#A855F7', '#3B82F6', '#10B981', '#EF4444']
        
        interface Confetti {
            x: number
            y: number
            speedX: number
            speedY: number
            rotation: number
            rotationSpeed: number
            color: string
            size: number
            shape: 'circle' | 'square' | 'rectangle'
            opacity: number
        }

        const confetti: Confetti[] = []

        // Create confetti
        for (let i = 0; i < confettiCount; i++) {
            confetti.push({
                x: Math.random() * canvas.width,
                y: -20,
                speedX: (Math.random() - 0.5) * 4,
                speedY: 2 + Math.random() * 4,
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.2,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: 4 + Math.random() * 4,
                shape: ['circle', 'square', 'rectangle'][Math.floor(Math.random() * 3)] as 'circle' | 'square' | 'rectangle',
                opacity: 1
            })
        }

        let startTime = Date.now()
        const duration = 2500

        function animate() {
            if (!ctx || !canvas) return

            const elapsed = Date.now() - startTime
            const progress = Math.min(elapsed / duration, 1)

            ctx.clearRect(0, 0, canvas.width, canvas.height)

            confetti.forEach(particle => {
                particle.y += particle.speedY
                particle.x += particle.speedX
                particle.rotation += particle.rotationSpeed

                // Fade out towards the end
                if (progress > 0.7) {
                    particle.opacity = 1 - (progress - 0.7) / 0.3
                }

                ctx.save()
                ctx.translate(particle.x, particle.y)
                ctx.rotate(particle.rotation)
                ctx.globalAlpha = particle.opacity

                ctx.fillStyle = particle.color

                switch (particle.shape) {
                    case 'circle':
                        ctx.beginPath()
                        ctx.arc(0, 0, particle.size, 0, Math.PI * 2)
                        ctx.fill()
                        break
                    case 'square':
                        ctx.fillRect(-particle.size, -particle.size, particle.size * 2, particle.size * 2)
                        break
                    case 'rectangle':
                        ctx.fillRect(-particle.size * 1.5, -particle.size * 0.75, particle.size * 3, particle.size * 1.5)
                        break
                }

                ctx.restore()
            })

            if (progress < 1) {
                requestAnimationFrame(animate)
            }
        }

        animate()

        // Handle resize
        const handleResize = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
        }

        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    return (
        <div className="bg-[#0D1227] relative p-2 flex flex-col items-center justify-center gap-10 h-screen overflow-hidden">
            {/* Confetti Canvas */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 pointer-events-none z-10"
            />

            {/* Content */}
            <div className="relative z-20 flex flex-col items-center justify-center gap-10 w-full">
                {/* Title - Fade in */}
                <div className="flex flex-col items-center text-white text-center animate-fadeIn">
                    <h1 className="font-poppins text-white text-2xl font-bold">Request Successful</h1>
                    <p className="w-[80%] text-white font-poppins text-sm mt-2 text-white/70">
                        Loan has been successfully disbursed into your wallet
                    </p>
                </div>

                <div className="flex flex-col items-center text-white w-full gap-10">
                    {/* Success Icon - Scale animation */}
                    <div className="flex flex-col gap-3 items-center justify-center animate-scaleIn">
                        <div className="relative">
                            {/* Outer ring */}
                            <div className="absolute inset-0 w-40 h-40 rounded-full bg-white/10 flex items-center justify-center">
                                {/* Inner ring */}
                                <div className="w-32 h-32 rounded-full bg-white/15 flex items-center justify-center">
                                    <Image src="/images/success.png" alt="success" width={80} height={80} />
                                </div>
                            </div>
                            <div className="w-40 h-40"></div>
                        </div>

                        <p className="text-sm font-poppins text-white/60 mt-4">Loan Amount</p>
                        <h1 className="font-poppins text-5xl font-bold">₦150,000</h1>
                    </div>

                    {/* First Row - Fade in with delay */}
                    <div className="flex gap-8 animate-fadeInDelay1">
                        <div className="flex flex-col items-center">
                            <p className="text-sm font-poppins text-white/60">Loan Term</p>
                            <p className="font-semibold font-poppins text-lg mt-2">6 MONTHS</p>
                        </div>

                        <div className="flex flex-col items-center">
                            <p className="text-sm font-poppins text-white/60">Interest Rate</p>
                            <p className="font-semibold font-poppins text-lg mt-2">7%</p>
                        </div>
                    </div>

                    {/* Second Row - Fade in with delay */}
                    <div className="flex gap-8 animate-fadeInDelay2">
                        <div className="flex flex-col items-center">
                            <p className="text-sm font-poppins text-white/60">Monthly Repayment</p>
                            <p className="font-semibold font-poppins text-lg mt-2">₦45,000</p>
                        </div>

                        <div className="flex flex-col items-center">
                            <p className="text-sm font-poppins text-white/60">Total Repayment</p>
                            <p className="font-semibold font-poppins text-lg mt-2">₦850,000</p>
                        </div>
                    </div>
                </div>

                {/* Button - Fade in with delay */}
                <Link href="/dashboard" className='w-[80%] animate-fadeInDelay3'>
                    <button
                        type="submit"
                        className="bg-white w-full text-[#0D1227] py-4 rounded-xl flex justify-center items-center font-semibold hover:opacity-90 transition-opacity"
                    >
                        Get Started
                    </button>
                </Link>
            </div>
        </div>
    )
}

export default Page