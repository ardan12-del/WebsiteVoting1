import Link from 'next/link'

export default function HomePage() {
  return (
    <main className='min-h-screen flex flex-col items-center justify-center p-8'>
      <h1 className='text-center text-6xl font-black bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent'>
        E-Voting Ketua OSIS
      </h1>

      <p className='mt-5 text-center text-gray-300 max-w-xl'>
        Website voting modern, realtime, dan mobile friendly.
      </p>

      <div className='mt-10 flex gap-4'>
        <Link
          href='/voting'
          className='rounded-2xl bg-cyan-500 px-8 py-4 font-bold'
        >
          Mulai Voting
        </Link>

        <Link
          href='/live'
          className='rounded-2xl border border-white/20 px-8 py-4'
        >
          Live Count
        </Link>
      </div>
    </main>
  )
}