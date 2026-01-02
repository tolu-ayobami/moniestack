"use client"
import React from "react";
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Upload } from 'lucide-react';
import HeaderWithBack from "@/components/HeaderwithBack";

const kycSchema = z.object({
  country: z.string().min(1, 'Country is required'),
  stateOfResidence: z.string().min(1, 'State of residence is required'),
  documentType: z.string().min(1, 'Document type is required'),
  frontDocument: z.any().optional(),
  backDocument: z.any().optional(),
});

type KycFormData = z.infer<typeof kycSchema>;

export default function KycVerificationScreen() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<KycFormData>({
    resolver: zodResolver(kycSchema),
  });

  const onSubmit = async (data: KycFormData) => {
    try {
      const formData = new FormData();
      formData.append('country', data.country);
      formData.append('stateOfResidence', data.stateOfResidence);
      formData.append('documentType', data.documentType);
      
      if (data.frontDocument?.[0]) {
        formData.append('frontDocument', data.frontDocument[0]);
      }
      if (data.backDocument?.[0]) {
        formData.append('backDocument', data.backDocument[0]);
      }

      const response = await fetch('/api/kyc-verification', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Failed to submit KYC');

      const result = await response.json();
      console.log('KYC submitted successfully:', result);
    } catch (error) {
      console.error('Error submitting KYC:', error);
    }
  };

  return (
    <div className="max-w-md mx-auto  min-h-screen pb-24">
      <HeaderWithBack title="KYC Verification" subtitle="Lorem ipsum dolor sit amet" />

      <div className="px-4 mt-5">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-2">Country</label>
            <select
              {...register('country')}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-900 appearance-none bg-white"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%23666' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 1rem center',
              }}
            >
              <option value="">Nigeria</option>
              <option value="nigeria">Nigeria</option>
              <option value="ghana">Ghana</option>
              <option value="kenya">Kenya</option>
            </select>
            {errors.country && (
              <p className="text-red-500 text-xs mt-1">{errors.country.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-2">State of Residence</label>
            <select
              {...register('stateOfResidence')}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-900 appearance-none bg-white"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%23666' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 1rem center',
              }}
            >
              <option value="">Lagos</option>
              <option value="lagos">Lagos</option>
              <option value="abuja">Abuja</option>
              <option value="rivers">Rivers</option>
            </select>
            {errors.stateOfResidence && (
              <p className="text-red-500 text-xs mt-1">{errors.stateOfResidence.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-2">Document Type</label>
            <select
              {...register('documentType')}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-500 appearance-none bg-white"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%23666' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 1rem center',
              }}
            >
              <option value="">Select</option>
              <option value="passport">Passport</option>
              <option value="drivers_license">Driver's License</option>
              <option value="national_id">National ID</option>
            </select>
            {errors.documentType && (
              <p className="text-red-500 text-xs mt-1">{errors.documentType.message}</p>
            )}
          </div>

          <div className="border-2 border-dashed border-blue-300 rounded-lg p-6 bg-blue-50 text-center">
            <input
              {...register('frontDocument')}
              type="file"
              id="frontDocument"
              className="hidden"
              accept=".pdf,.jpg,.jpeg,.png"
            />
            <label htmlFor="frontDocument" className="cursor-pointer">
              <div className="inline-flex items-center gap-2 bg-blue-950 text-white px-4 py-2 rounded">
                <Upload className="w-4 h-4" />
                <span className="text-sm">Upload Front Document</span>
              </div>
            </label>
          </div>

          <div className="border-2 border-dashed border-blue-300 rounded-lg p-6 bg-blue-50 text-center">
            <input
              {...register('backDocument')}
              type="file"
              id="backDocument"
              className="hidden"
              accept=".pdf,.jpg,.jpeg,.png"
            />
            <label htmlFor="backDocument" className="cursor-pointer">
              <div className="inline-flex items-center gap-2 bg-blue-950 text-white px-4 py-2 rounded">
                <Upload className="w-4 h-4" />
                <span className="text-sm">Upload Back Document</span>
              </div>
            </label>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="fixed bottom-6 left-4 right-4 max-w-md mx-auto bg-blue-950 text-white py-3 rounded disabled:opacity-50"
          >
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>
        </form>
      </div>
    </div>
  );
}