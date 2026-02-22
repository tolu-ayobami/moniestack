
"use client"

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff } from 'lucide-react';
import HeaderWithBack from '@/components/HeaderwithBack';
import PasswordInput from '@/features/(auth)/components/PasswordInput';
import PrimaryButton from '@/features/(auth)/components/PrimaryButtons';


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

          <PasswordInput
            label="Old Pin"
            register={register("oldPin")}
            error={errors.oldPin}
          />

          <PasswordInput
            label="New Pin"
            register={register("newPin")}
            error={errors.newPin}
          />

          <PasswordInput
            label="Confirm New Pin"
            register={register("confirmNewPin")}
            error={errors.confirmNewPin}
          />

          <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border px-4 py-4 safe-area-bottom">
            <PrimaryButton type="submit" loading={isSubmitting} className="w-full">
              Continue
            </PrimaryButton>
          </div>
        </form>
      </div>
    </div>
  );
}