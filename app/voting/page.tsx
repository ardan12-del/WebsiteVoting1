'use client'

import { useState } from 'react'
import toast from 'react-hot-toast'
import CandidateCard from '../../components/CandidateCard'

export default function VotingPage() {
  const [token, setToken] = useState('')

  function submitVote() {
    if (!token) {
      toast.error('Masukkan token')
      return
    }

    toast.success('Voting berhasil')
  }

  return (
    <main className='min-h-screen p-8'>
      <h1 className='mb-10 text-center text-5xl font-black'>
        Voting Ketua OSIS
      </h1>

      <div className='mx-auto max-w-2xl'>
        <input
          value={token}
          onChange={(e) => setToken(e.target.value)}
          placeholder='Masukkan token voting'
          className='w-full rounded-2xl border border-white/20 bg-white/10 p-4'
        />
      </div>

      <div className='mx-auto mt-10 grid max-w-6xl gap-6 md:grid-cols-3'>
        <CandidateCard number={1} name='Ahmad Rizki' />
        <CandidateCard number={2} name='Nanda Putra' />
        <CandidateCard number={3} name='Salsa Putri' />
      </div>

      <div className='mx-auto mt-10 max-w-2xl'>
        <button
          onClick={submitVote}
          className='w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-pink-500 py-5 text-xl font-bold'
        >
          Submit Voting
        </button>
      </div>
    </main>
  )
}