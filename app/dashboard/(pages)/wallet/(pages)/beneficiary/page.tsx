'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Beneficiary } from '@/interface/type'
import HeaderWithBack from '@/components/HeaderwithBack'
import { Bank } from 'iconsax-reactjs'
import { CircleLoader } from 'react-spinners'

export default function BeneficiariesPage() {
    const router = useRouter()
    const [loading, setLoading] = useState(true)
    const [selectedId, setSelectedId] = useState<string | null>(null)
    const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([])

    useEffect(() => {
        setTimeout(() => {
            setBeneficiaries([
                { id: '1', accountName: 'Kingsley Chukwuemeka', accountNumber: '0123456789', bankName: 'Opay' },
                { id: '2', accountName: 'Black Marvin', accountNumber: '9876543210', bankName: 'GTBank' },
                { id: '3', accountName: 'Henry Arthur', accountNumber: '1234567890', bankName: 'BCA' },
            ])
            setLoading(false)
        }, 800)
    }, [])
    const confirm = () => {
        const selected = beneficiaries.find((b) => b.id === selectedId)
        if (!selected) return

        sessionStorage.setItem('selectedBeneficiary', JSON.stringify(selected))

        // Force a fresh navigation
        router.push('/dashboard/wallet/transfertobank')
        router.refresh() // Add this
    }
    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <CircleLoader />
            </div>
        )
    }

    return (
        <div className='pt-3'>
            <HeaderWithBack title='Saved Beneficiaries' subtitle='' />

            <div className="p-4 max-w-md mx-auto">


                <div className="space-y-3">
                    {beneficiaries.map((b) => (
                        <div
                            key={b.id}
                            onClick={() => setSelectedId(b.id)}
                            className={`p-4 rounded-md border cursor-pointer ${selectedId === b.id ? 'border-blue-500' : 'border-transparent'
                                }`}
                        >
                            <div className="flex gap-3 items-center ">
                                <Bank />
                                <div className='flex flex-col'>
                                    <p className="font-medium">{b.accountName}</p>
                                    <p className="text-sm text-gray-500">{b.bankName}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>


                <div className="fixed  bottom-10 left-0 right-0 p-4">
                    <button
                        onClick={confirm}
                        className=" w-full mt-20 bg-[#07187A]  px-4 text-white py-3 rounded-md"
                    >
                        Continue
                    </button>
                </div>
            </div>

        </div>
    )
}
