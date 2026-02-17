"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import Webcam from "react-webcam";

export default function FaceCapturePage() {
    const router = useRouter();
    const webcamRef = useRef<Webcam>(null);

    const [step, setStep] = useState(0);
    const [capturedFrames, setCapturedFrames] = useState<string[]>([]);
    const [isProcessing, setIsProcessing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const instructions = [
        "Look straight at the camera",
        "Turn your head to the RIGHT",
        "Turn your head to the LEFT",
        "Perfect! Hold still...",
    ];

    // Auto-capture after positioning time
    useEffect(() => {
        if (step < instructions.length && !isProcessing) {
            const timer = setTimeout(() => {
                handleCapture();
            }, 2500);

            return () => clearTimeout(timer);
        }
    }, [step, isProcessing]);

    const handleCapture = useCallback(() => {
        const imageSrc = webcamRef.current?.getScreenshot();
        if (imageSrc) {
            const newFrames = [...capturedFrames, imageSrc];
            setCapturedFrames(newFrames);

            if (step < instructions.length - 1) {
                setStep(step + 1);
            } else {
                // All frames captured - send to backend
                submitToBackend(newFrames);
            }
        }
    }, [step, capturedFrames]);

    const submitToBackend = async (frames: string[]) => {
        try {
            setIsProcessing(true);
            setError(null);

            // TODO: Replace with your actual API endpoint
            const response = await fetch("/api/kyc/verify-liveness", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    frames: frames.map((frame, index) => ({
                        imageData: frame,
                        instruction: instructions[index],
                        timestamp: Date.now() - (frames.length - index) * 2500,
                    })),
                    sessionId: `session_${Date.now()}`,
                }),
            });

            const result = await response.json();

            if (result.success) {
                // Success - navigate to completion page
                router.push("/dashboard/more/kyc/complete");
            } else {
                setError(result.message || "Verification failed. Please try again.");
                setTimeout(() => {
                    resetCapture();
                }, 3000);
            }
        } catch (err) {
            console.error("Verification error:", err);
            setError("An error occurred. Please try again.");
            setTimeout(() => {
                resetCapture();
            }, 3000);
        } finally {
            setIsProcessing(false);
        }
    };

    const resetCapture = () => {
        setStep(0);
        setCapturedFrames([]);
        setError(null);
    };

    const handleClose = () => {
        router.back();
    };

    return (
        <div className="fixed inset-0 bg-black z-50 flex flex-col">
            {/* Close Button */}
            <button
                onClick={handleClose}
                disabled={isProcessing}
                className="absolute top-10 left-6 z-50 text-white text-3xl hover:text-gray-300 transition-colors disabled:opacity-50"
                aria-label="Close"
            >
                ✕
            </button>

            {/* Camera View */}
            <div className="relative flex-1 flex items-center justify-center">
                <Webcam
                    audio={false}
                    ref={webcamRef}
                    screenshotFormat="image/jpeg"
                    className="h-full w-full object-cover"
                    videoConstraints={{
                        facingMode: "user",
                        width: 1280,
                        height: 720,
                    }}
                    onUserMediaError={() => {
                        setError("Camera access denied. Please enable camera permissions.");
                    }}
                />

                {/* Face Oval Overlay */}
                <div className="absolute inset-0 border-[40px] border-black/60 pointer-events-none">
                    <div className="w-full h-full relative">
                        {/* Oval Guide */}
                        <div
                            className="absolute inset-0 border-4 border-white/80"
                            style={{
                                borderRadius: "50%",
                                width: "70%",
                                height: "80%",
                                left: "15%",
                                top: "10%",
                            }}
                        />

                        {/* Progress Indicator */}
                        <div
                            className="absolute border-4 border-green-500 transition-all duration-700 ease-in-out"
                            style={{
                                borderRadius: "50%",
                                width: "70%",
                                height: "80%",
                                left: "15%",
                                top: "10%",
                                clipPath: `inset(${100 - ((step + 1) / instructions.length) * 100}% 0 0 0)`,
                            }}
                        />
                    </div>
                </div>

                {/* Instruction Banner */}
                <div className="absolute top-20 left-0 right-0 px-8">
                    <div className="bg-black/80 backdrop-blur-sm text-white p-5 rounded-2xl text-center">
                        <p className="text-lg font-semibold">
                            {isProcessing ? "Processing..." : instructions[step]}
                        </p>
                        {error && (
                            <p className="text-sm text-red-400 mt-2">{error}</p>
                        )}
                    </div>
                </div>
            </div>

            {/* Bottom Controls */}
            <div className="bg-black p-8 flex flex-col items-center gap-6">
                {/* Progress Dots */}
                <div className="flex gap-2">
                    {instructions.map((_, i) => (
                        <div
                            key={i}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${i < step
                                ? "bg-green-500"
                                : i === step
                                    ? "bg-white scale-125"
                                    : "bg-gray-600"
                                }`}
                        />
                    ))}
                </div>

                {/* Manual Capture Button (Optional) */}
                {!isProcessing && step < instructions.length - 1 && (
                    <button
                        onClick={handleCapture}
                        className="w-full max-w-md py-4 bg-white text-black rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors"
                    >
                        Next Step
                    </button>
                )}

                {isProcessing && (
                    <div className="w-full max-w-md py-4 bg-gray-700 text-white rounded-xl font-bold text-lg text-center">
                        <div className="flex items-center justify-center gap-3">
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            Verifying...
                        </div>
                    </div>
                )}

                {/* Help Text */}
                <p className="text-gray-400 text-sm text-center max-w-md">
                    Position your face within the oval and follow the instructions
                </p>
            </div>
        </div>
    );
}