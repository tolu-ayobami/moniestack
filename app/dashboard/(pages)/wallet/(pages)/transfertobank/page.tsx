'use client'

import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import type { Beneficiary } from '@/interface/type'
import HeaderWithBack from '@/components/HeaderwithBack'
import VerifyPinDrawer from '../../../input-pin/page'
import { SuccessModal } from '@/components/modals/successmodal'
import PrimaryButton from '@/features/(auth)/components/PrimaryButtons'
import TextInput from '@/features/(auth)/components/TextInput'

const banks = ['Opay', 'GTBank', 'DBS', 'BCA', 'BOC', 'Citibank', 'OCBC']

const transferSchema = z.object({
  accountNumber: z
    .string()
    .regex(/^\d+$/, 'Only numbers allowed')
    .length(10, 'Account number must be 10 digits'),
  bankName: z.string().min(1, 'Bank is required'),
  amount: z
    .string()
    .refine((v) => Number(v) >= 500, 'Minimum transfer is ₦500'),
  remark: z.string().optional(),
  saveAsBeneficiary: z.boolean(),
})

type TransferForm = z.infer<typeof transferSchema>

export default function TransferToBankPage() {
  const router = useRouter()

  const [accountName, setAccountName] = useState<string | null>(null)
  const [verifying, setVerifying] = useState(false)
  const [showBank, setShowBank] = useState(false)
  const [showAmount, setShowAmount] = useState(false)
  const [fromBeneficiary, setFromBeneficiary] = useState(false)
  const [showPayment, setShowPayment] = useState(false);
  const [showPin, setShowPin] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);


  const form = useForm<TransferForm>({
    resolver: zodResolver(transferSchema),
    defaultValues: {
      accountNumber: '',
      bankName: '',
      amount: '',
      remark: '',
      saveAsBeneficiary: false,
    },
    mode: 'onChange',
  })

  const accountNumber = form.watch('accountNumber')
  const bankName = form.watch('bankName')


  useEffect(() => {
    const timer = setTimeout(() => {
      const raw = sessionStorage.getItem('transferData');
      if (!raw) return;

      const tx = JSON.parse(raw);

      // Set fromBeneficiary FIRST to prevent verification
      setFromBeneficiary(true);
      setShowBank(true);
      setShowAmount(true);
      setAccountName(tx.accountName);

      form.setValue('accountNumber', tx.accountNumber, { shouldValidate: true });
      form.setValue('bankName', tx.bankName, { shouldValidate: true });
      form.setValue('amount', String(tx.amount), { shouldValidate: true });
      form.setValue('remark', tx.remark ?? '');

      sessionStorage.removeItem('transferData');
    }, 100);

    return () => clearTimeout(timer);
  }, [form]);


  // ===== SELECT BENEFICIARY =====
  useEffect(() => {
    // Small delay to ensure component is fully mounted
    const timer = setTimeout(() => {
      const raw = sessionStorage.getItem('selectedBeneficiary')
      if (!raw) return

      const beneficiary = JSON.parse(raw) as Beneficiary
      sessionStorage.removeItem('selectedBeneficiary')

      // Set ALL states first
      setShowBank(true)
      setShowAmount(true)
      setAccountName(beneficiary.accountName)
      setFromBeneficiary(true)

      // Then update form
      form.setValue('accountNumber', beneficiary.accountNumber, { shouldValidate: true })
      form.setValue('bankName', beneficiary.bankName, { shouldValidate: true })
    }, 100)

    return () => clearTimeout(timer)
  }, [form])


  // ===== SHOW BANK FIELD WHEN ACCOUNT NUMBER IS VALID =====
  useEffect(() => {
    // Don't interfere if data is from beneficiary or transfer again
    if (fromBeneficiary) return;

    // Check if account number is valid (10 digits)
    if (accountNumber && accountNumber.length === 10 && /^\d+$/.test(accountNumber)) {
      setShowBank(true)
    } else {
      setShowBank(false)
      setAccountName(null)
      setShowAmount(false)
    }
  }, [accountNumber, fromBeneficiary])


  // ===== VERIFY ACCOUNT (MOCK) =====
  useEffect(() => {
    // Skip verification if from beneficiary or no bank selected
    if (!bankName || !accountNumber || fromBeneficiary) return

    // Only verify if account number is valid
    if (accountNumber.length !== 10 || !/^\d+$/.test(accountNumber)) return

    setVerifying(true)
    setAccountName(null)
    setShowAmount(false)

    const timer = setTimeout(() => {
      setAccountName('John Doe')
      setVerifying(false)
      setShowAmount(true)
    }, 2000)

    return () => clearTimeout(timer)
  }, [accountNumber, bankName, fromBeneficiary])


  const onPinVerified = async (pin: string) => {
    setShowPin(false);

    // TODO: CALL SAVINGS API HERE
    //await new Promise((r) => setTimeout(r, 800));

    setShowSuccess(true);
  };

  // ===== SUBMIT =====
  const onSubmit = (data: TransferForm) => {
    console.log('Transfer Data:', data)
    console.log('Account Name:', accountName)

    setShowPin(true);
  }

  // ===== RESET FORM =====
  const handleReset = () => {
    form.reset();
    setAccountName(null);
    setShowBank(false);
    setShowAmount(false);
    setFromBeneficiary(false);
  }

  return (
    <div className='pt-3'>
      <HeaderWithBack title='Send Money' subtitle='send your money' />

      <div className="p-4 max-w-md mx-auto">

        <div className="flex gap-2 mb-6">
          <button
            type="button"
            onClick={() => router.push('/dashboard/wallet/beneficiary')}
            className="flex-1 rounded-md bg-blue-50 text-blue-600 py-3"
          >
            Select from Beneficiaries
          </button>

          {fromBeneficiary && (
            <button
              type="button"
              onClick={handleReset}
              className="rounded-md bg-gray-100 text-gray-600 py-3 px-4"
            >
              Clear
            </button>
          )}
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          {/* ACCOUNT NUMBER */}
          <div>
            <label className="text-sm text-gray-500">Account Number</label>
            <input
              {...form.register('accountNumber')}
              className="w-full border border-border bg-card rounded-md p-3"
              placeholder="Enter 10-digit account number"
            />
            <p className="text-red-500 text-xs">
              {form.formState.errors.accountNumber?.message}
            </p>
          </div>

          {/* BANK */}
          {showBank && (
            <div>
              <label className="text-sm text-gray-500">Bank Name</label>
              <select
                {...form.register('bankName')}
                className="w-full  border border-border bg-card rounded-md p-3"
              >
                <option value="">Select bank</option>
                {banks.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* VERIFYING */}
          {verifying && <div className="h-1 bg-blue-500 animate-pulse" />}

          {/* ACCOUNT NAME */}
          {accountName && (
            <div>
              <label className="text-sm text-gray-500">Account Name</label>
              <input
                value={accountName}
                readOnly
                className="w-full  border border-border bg-card  rounded-md p-3"
              />
            </div>
          )}

          {/* AMOUNT */}
          {showAmount && (
            <div>
              <label className="text-sm text-gray-500">Amount</label>
              <input
                {...form.register('amount')}
                className="w-full  border border-border bg-card  rounded-md p-3"
                placeholder="Minimum ₦500"
              />
              <p className="text-red-500 text-xs">
                {form.formState.errors.amount?.message}
              </p>
            </div>
          )}

          {/* REMARK */}
          {showAmount && (
            <div>
              <label className="text-sm text-gray-500">Remark (Optional)</label>
              <input
                {...form.register('remark')}
                className="w-full  border border-border bg-card  rounded-md p-3"
                placeholder="Add a note"
              />
            </div>
          )}

          {/* SAVE BENEFICIARY */}
          {showAmount && !fromBeneficiary && (
            <label className="flex justify-between items-center border rounded-md p-4">
              <div>
                <p className="font-medium">Save as Beneficiary</p>
                <p className="text-xs text-gray-500">
                  Quick access for future transfers
                </p>
              </div>
              <input type="checkbox" {...form.register('saveAsBeneficiary')} />
            </label>
          )}

          <div className="fixed bottom-10 left-0 right-0 p-4">
            <PrimaryButton type="submit" loading={form.formState.isSubmitting}>
              Continue
            </PrimaryButton>
          </div>
        </form>
      </div>

      <VerifyPinDrawer
        isOpen={showPin}
        title="Confirm Transfer"
        subtitle="Enter your PIN "
        onPinVerified={onPinVerified}
        onClose={() => setShowPin(false)}
      />

      <SuccessModal
        isOpen={showSuccess}
        title="Transfer Successful"
        message="Your money has been transferred successfully"
        actionLabel="back"
        onClose={() => setShowSuccess(false)}
        actionurl="/dashboard/wallet"
      />
    </div>
  )
}