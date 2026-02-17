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
import { Users, X } from 'lucide-react'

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

// Reusable field wrapper
function Field({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-foreground">{label}</label>
      {children}
      {error && <p className="text-red-500 text-xs">{error}</p>}
    </div>
  )
}

// Shared input class
const inputClass =
  'w-full border border-border bg-card rounded-lg px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors'

export default function TransferToBankPage() {
  const router = useRouter()

  const [accountName, setAccountName] = useState<string | null>(null)
  const [verifying, setVerifying] = useState(false)
  const [showBank, setShowBank] = useState(false)
  const [showAmount, setShowAmount] = useState(false)
  const [fromBeneficiary, setFromBeneficiary] = useState(false)
  const [showPin, setShowPin] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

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

  // ===== TRANSFER AGAIN =====
  useEffect(() => {
    const timer = setTimeout(() => {
      const raw = sessionStorage.getItem('transferData')
      if (!raw) return
      const tx = JSON.parse(raw)
      setFromBeneficiary(true)
      setShowBank(true)
      setShowAmount(true)
      setAccountName(tx.accountName)
      form.setValue('accountNumber', tx.accountNumber, { shouldValidate: true })
      form.setValue('bankName', tx.bankName, { shouldValidate: true })
      form.setValue('amount', String(tx.amount), { shouldValidate: true })
      form.setValue('remark', tx.remark ?? '')
      sessionStorage.removeItem('transferData')
    }, 100)
    return () => clearTimeout(timer)
  }, [form])

  // ===== SELECT BENEFICIARY =====
  useEffect(() => {
    const timer = setTimeout(() => {
      const raw = sessionStorage.getItem('selectedBeneficiary')
      if (!raw) return
      const beneficiary = JSON.parse(raw) as Beneficiary
      sessionStorage.removeItem('selectedBeneficiary')
      setShowBank(true)
      setShowAmount(true)
      setAccountName(beneficiary.accountName)
      setFromBeneficiary(true)
      form.setValue('accountNumber', beneficiary.accountNumber, { shouldValidate: true })
      form.setValue('bankName', beneficiary.bankName, { shouldValidate: true })
    }, 100)
    return () => clearTimeout(timer)
  }, [form])

  // ===== SHOW BANK ON VALID ACCOUNT NUMBER =====
  useEffect(() => {
    if (fromBeneficiary) return
    if (accountNumber && accountNumber.length === 10 && /^\d+$/.test(accountNumber)) {
      setShowBank(true)
    } else {
      setShowBank(false)
      setAccountName(null)
      setShowAmount(false)
    }
  }, [accountNumber, fromBeneficiary])

  // ===== VERIFY ACCOUNT =====
  useEffect(() => {
    if (!bankName || !accountNumber || fromBeneficiary) return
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
    setShowPin(false)
    setShowSuccess(true)
  }

  const onSubmit = (data: TransferForm) => {
    setShowPin(true)
  }

  const handleReset = () => {
    form.reset()
    setAccountName(null)
    setShowBank(false)
    setShowAmount(false)
    setFromBeneficiary(false)
  }

  const isFormReady = form.formState.isValid && !!accountName

  return (
    <div className="min-h-screen flex flex-col bg-moniestack-gradient">
      <HeaderWithBack title="Send Money" subtitle="Transfer to any bank account" />

      <div className="flex-1 overflow-y-auto pb-28">
        <div className="w-full max-w-lg mx-auto px-4 pt-4 pb-6 space-y-5">

          {/* Beneficiary Button */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => router.push('/dashboard/wallet/beneficiary')}
              className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-primary/10 text-primary py-3 text-sm font-medium active:scale-[0.98] transition-transform"
            >
              <Users size={16} />
              Select from Beneficiaries
            </button>

            {fromBeneficiary && (
              <button
                type="button"
                onClick={handleReset}
                className="flex items-center gap-1 rounded-xl bg-card border border-border text-muted-foreground py-3 px-4 text-sm active:scale-[0.98] transition-transform"
              >
                <X size={15} />
                Clear
              </button>
            )}
          </div>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">

            {/* ACCOUNT NUMBER */}
            <Field
              label="Account Number"
              error={form.formState.errors.accountNumber?.message}
            >
              <input
                {...form.register('accountNumber')}
                className={inputClass}
                placeholder="Enter 10-digit account number"
                inputMode="numeric"
                maxLength={10}
              />
            </Field>

            {/* BANK */}
            {showBank && (
              <Field label="Bank Name">
                <select
                  {...form.register('bankName')}
                  className={inputClass}
                >
                  <option value="">Select bank</option>
                  {banks.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </Field>
            )}

            {/* VERIFYING LOADER */}
            {verifying && (
              <div className="flex items-center gap-2 py-2">
                <div className="h-1 flex-1 bg-primary/20 rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full animate-pulse w-2/3" />
                </div>
                <span className="text-xs text-muted-foreground">Verifying...</span>
              </div>
            )}

            {/* ACCOUNT NAME */}
            {accountName && (
              <Field label="Account Name">
                <input
                  value={accountName}
                  readOnly
                  className={`${inputClass} bg-secondary cursor-default`}
                />
              </Field>
            )}

            {/* AMOUNT */}
            {showAmount && (
              <Field
                label="Amount (₦)"
                error={form.formState.errors.amount?.message}
              >
                <div className={`flex items-center border border-border bg-card rounded-xl focus-within:border-primary transition-colors ${form.formState.errors.amount ? 'border-red-500' : ''
                  }`}>
                  <span className="pl-4 text-muted-foreground text-sm">₦</span>
                  <input
                    {...form.register('amount')}
                    className="flex-1 px-2 py-3.5 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                    placeholder="Minimum ₦500"
                    inputMode="numeric"
                  />
                </div>
              </Field>
            )}

            {/* REMARK */}
            {showAmount && (
              <Field label="Remark (Optional)">
                <input
                  {...form.register('remark')}
                  className={inputClass}
                  placeholder="Add a note"
                />
              </Field>
            )}

            {/* SAVE BENEFICIARY */}
            {showAmount && !fromBeneficiary && (
              <label className="flex justify-between items-center bg-card border border-border rounded-xl p-4 cursor-pointer">
                <div>
                  <p className="font-medium text-foreground text-sm">Save as Beneficiary</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Quick access for future transfers
                  </p>
                </div>
                <div className="relative">
                  <input
                    type="checkbox"
                    {...form.register('saveAsBeneficiary')}
                    className="sr-only peer"
                  />
                  <div className="w-10 h-6 bg-border rounded-full peer-checked:bg-primary transition-colors" />
                  <div className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform peer-checked:translate-x-4" />
                </div>
              </label>
            )}
          </form>
        </div>
      </div>

      {/* Fixed Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border px-4 py-4">
        <div className="w-full max-w-lg mx-auto">
          <button
            onClick={form.handleSubmit(onSubmit)}
            disabled={!isFormReady || form.formState.isSubmitting}
            className="w-full py-4 bg-[#07187A] text-white rounded-lg font-semibold text-sm disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            {form.formState.isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Processing...</span>
              </>
            ) : (
              'Continue'
            )}
          </button>
        </div>
      </div>

      <VerifyPinDrawer
        isOpen={showPin}
        title="Confirm Transfer"
        subtitle="Enter your PIN"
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