"use client";
import { useState } from 'react';
import { useAppSettings } from '@/store/useAppsettings';
import { Fingerprint, X } from 'lucide-react';

interface BiometricVerifyModalProps {
    isOpen: boolean;
    title?: string;
    subtitle?: string;
    onVerified: () => void;
    onClose: () => void;
    fallbackToPin?: () => void;
}

export default function BiometricVerifyModal({
    isOpen,
    title = "Verify Identity",
    subtitle = "Use biometrics to continue",
    onVerified,
    onClose,
    fallbackToPin,
}: BiometricVerifyModalProps) {

    const { biometricsEnabled } = useAppSettings();

    const [isVerifying, setIsVerifying] = useState(false);
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const handleBiometricVerify = async () => {
        setIsVerifying(true);
        setError('');

        try {
            // Check if browser supports biometrics
            if (!window.PublicKeyCredential) {
                setError('Biometric verification not supported');
                setIsVerifying(false);
                return;
            }

            // Check if device has biometric capability
            const available = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();

            if (!available) {
                setError('No biometric sensor found');
                setIsVerifying(false);
                return;
            }

            // TODO: Replace with your actual biometric verification API
            await simulateBiometricVerify();

            // Success!
            onVerified();

        } catch (err) {
            console.error('Biometric verification failed:', err);
            setError('Verification failed. Please try again.');
        } finally {
            setIsVerifying(false);
        }
    };

    // Simulate biometric verification
    const simulateBiometricVerify = async () => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (Math.random() > 0.2) {
                    resolve(true);
                } else {
                    reject(new Error('Verification failed'));
                }
            }, 1500);
        });
    };


    const handleUsePinInstead = () => {
        if (fallbackToPin) {
            fallbackToPin();
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center">
            <div
                className="bg-card w-full sm:w-auto sm:min-w-[400px] rounded-t-3xl sm:rounded-2xl p-6 animate-slide-up"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h3 className="text-xl font-semibold text-card-foreground mb-1">{title}</h3>
                        <p className="text-sm text-muted-foreground">{subtitle}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Biometric Icon */}
                <div className="flex flex-col items-center justify-center py-8">
                    <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 ${isVerifying ? 'bg-primary/20 animate-pulse' : 'bg-primary/10'
                        }`}>
                        <Fingerprint size={48} className="text-primary" />
                    </div>

                    {isVerifying ? (
                        <p className="text-card-foreground font-medium">Verifying...</p>
                    ) : (
                        <p className="text-muted-foreground text-sm text-center">
                            Touch the fingerprint sensor to verify
                        </p>
                    )}
                </div>

                {/* Error Message */}
                {error && (
                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 mb-4">
                        <p className="text-red-600 dark:text-red-400 text-sm text-center">{error}</p>
                    </div>
                )}

                {/* Verify Button */}
                {biometricsEnabled ? (
                    <button
                        onClick={handleBiometricVerify}
                        disabled={isVerifying}
                        className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-medium active:scale-95 transition-transform disabled:opacity-50 disabled:scale-100 mb-3"
                    >
                        {isVerifying ? 'Verifying...' : 'Verify with Biometrics'}
                    </button>
                ) : (
                    <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3 mb-3">
                        <p className="text-yellow-800 dark:text-yellow-400 text-sm text-center">
                            Biometrics not enabled. Enable it in settings.
                        </p>
                    </div>
                )}

                {/* Use PIN Instead */}
                {fallbackToPin && (
                    <button
                        onClick={handleUsePinInstead}
                        className="w-full bg-secondary text-secondary-foreground py-3 rounded-xl font-medium active:scale-95 transition-transform"
                    >
                        Use PIN Instead
                    </button>
                )}
            </div>
        </div>
    );
}