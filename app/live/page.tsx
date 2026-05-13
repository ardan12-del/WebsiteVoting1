export default function LivePage() {
  return (
    <main className='flex min-h-screen flex-col items-center justify-center p-8'>
      <h1 className='text-5xl font-black'>
        Live Count
      </h1>

      <div className='glass mt-10 rounded-3xl p-10 text-center'>
        <div className='text-7xl font-black text-cyan-400'>
          127
        </div>

        <p className='mt-4 text-gray-300'>
          Total suara realtime
        </p>
      </div>
    </main>
  )
}