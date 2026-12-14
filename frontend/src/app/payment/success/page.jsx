'use client'
import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import PageHero from '@/components/layout/PageHero'
import { CheckCircle, XCircle, Loader2 } from 'lucide-react'

const API = process.env.NEXT_PUBLIC_API_URL || '';

function PaymentVerifier() {
  const searchParams = useSearchParams()
  const reference = searchParams.get('reference') || searchParams.get('trxref')
  const [status, setStatus] = useState('verifying') // 'verifying' | 'success' | 'failed'
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!reference) {
      setStatus('failed')
      setMessage('No payment reference found.')
      return
    }

    const verifyPayment = async () => {
      try {
        const res = await fetch(`${API}/api/payments/verify/${reference}`)
        const data = await res.json()

        if (res.ok) {
          setStatus('success')
          setMessage(data.message || 'Payment verified successfully!')
        } else {
          setStatus('failed')
          setMessage(data.error || 'Payment verification failed.')
        }
      } catch (err) {
        console.error('Verification error:', err)
        setStatus('failed')
        setMessage('Could not verify payment. Please contact support.')
      }
    }

    verifyPayment()
  }, [reference])

  return (
    <>
      {status === 'verifying' && (
        <>
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 mb-6 animate-pulse">
            <Loader2 className="h-8 w-8 text-blue-600 animate-spin" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Verifying Payment...</h2>
          <p className="text-gray-600 mb-8">
            Please wait while we confirm your payment.
          </p>
        </>
      )}

      {status === 'success' && (
        <>
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h2>
          <p className="text-gray-600 mb-8">
            Thank you for your booking. Your payment has been confirmed and a confirmation email has been sent.
          </p>
        </>
      )}

      {status === 'failed' && (
        <>
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 mb-6">
            <XCircle className="h-8 w-8 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Issue</h2>
          <p className="text-gray-600 mb-8">
            {message || 'Something went wrong. Please contact support.'}
          </p>
        </>
      )}

      <Link 
        href="/"
        className="btn-primary"
      >
        Return to Home
      </Link>
    </>
  )
}

export default function PaymentSuccess() {
  return (
    <>
      <PageHero title="Your Payment" image="/photos/hero-cruiser.webp" />
      <div className="mx-auto my-16 w-[calc(100%-2rem)] max-w-xl bg-white p-10 text-center shadow-[0_2px_14px_rgba(0,0,0,0.14)]">
        <Suspense fallback={
          <>
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 mb-6 animate-pulse">
              <Loader2 className="h-8 w-8 text-blue-600 animate-spin" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Loading...</h2>
          </>
        }>
          <PaymentVerifier />
        </Suspense>
      </div>
    </>
  )
}
