'use client'

import { motion } from 'framer-motion'

interface Props {
  name: string
  number: number
}

export default function CandidateCard({
  name,
  number
}: Props) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className='glass rounded-3xl p-6'
    >
      <div className='h-44 rounded-2xl bg-gradient-to-br from-cyan-500 to-pink-500' />

      <h2 className='mt-5 text-2xl font-bold'>
        Paslon {number}
      </h2>

      <p className='mt-2 text-gray-300'>
        {name}
      </p>

      <button className='mt-5 w-full rounded-xl bg-cyan-500 py-3 font-bold'>
        Pilih Kandidat
      </button>
    </motion.div>
  )
}