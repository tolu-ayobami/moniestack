
"use client"

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {  Eye, EyeOff } from 'lucide-react';
import HeaderWithBack from '@/components/HeaderwithBack';


const changePinSchema = z.object({
  oldPin: z.string().min(4, 'Pin must be at least 4 digits').max(6, 'Pin must be at most 6 digits'),
  newPin: z.string().min(4, 'Pin must be at least 4 digits').max(6, 'Pin must be at most 6 digits'),
  confirmNewPin: z.string().min(4, 'Pin must be at least 4 digits').max(6, 'Pin must be at most 6 digits'),
}).refine((data) => data.newPin === data.confirmNewPin, {
  message: "Pins don't match",
  path: ["confirmNewPin"],
});


type ChangePinFormData = z.infer<typeof changePinSchema>;

export default function ChangePinScreen() {
  const [showOldPin, setShowOldPin] = useState(false);
  const [showNewPin, setShowNewPin] = useState(false);
  const [showConfirmPin, setShowConfirmPin] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ChangePinFormData>({
    resolver: zodResolver(changePinSchema),
  });

  const onSubmit = async (data: ChangePinFormData) => {
    try {
      const response = await fetch('/api/change-pin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('Failed to change pin');

      const result = await response.json();
      console.log('Pin changed successfully:', result);
    } catch (error) {
      console.error('Error changing pin:', error);
    }
  };

  return (
    <div className="mx-auto min-h-screen">
      <HeaderWithBack title="Reset Pin" subtitle="Lorem ipsum dolor acrt" />
      <div className="p-4 pt-12">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm mb-2">Old Pin</label>
            <div className="relative">
              <input
                {...register('oldPin')}
                type={showOldPin ? "text" : "password"}
                className="w-full border border-gray-300 rounded px-3 py-2 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowOldPin(!showOldPin)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                {showOldPin ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" /> }
              </button>
            </div>
            {errors.oldPin && (
              <p className="text-red-500 text-xs mt-1">{errors.oldPin.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm mb-2">New Pin</label>
            <div className="relative">
              <input
                {...register('newPin')}
                type={showNewPin ? "text" : "password"}
                className="w-full border border-gray-300 rounded px-3 py-2 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowNewPin(!showNewPin)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
               {showNewPin ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" /> }
              </button>
            </div>
            {errors.newPin && (
              <p className="text-red-500 text-xs mt-1">{errors.newPin.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm mb-2">Confirm New Pin</label>
            <div className="relative">
              <input
                {...register('confirmNewPin')}
                type={showConfirmPin ? "text" : "password"}
                className="w-full border border-gray-300 rounded px-3 py-2 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPin(!showConfirmPin)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                {showConfirmPin ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" /> }
              </button>
            </div>
            {errors.confirmNewPin && (
              <p className="text-red-500 text-xs mt-1">{errors.confirmNewPin.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="fixed bottom-6 left-4 right-4 max-w-lg m-auto bg-black text-white py-3 rounded-lg">
          
            {isSubmitting ? 'Processing...' : 'Continue'}
          </button>
        </form>
      </div>
    </div>
  );
}