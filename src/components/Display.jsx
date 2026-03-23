import { useEffect, useState } from 'react'

export default function Display({ expression, result }) {
  const [animateResult, setAnimateResult] = useState(false)

  useEffect(() => {
    setAnimateResult(true)
    const t = setTimeout(() => setAnimateResult(false), 300)
    return () => clearTimeout(t)
  }, [result])

  return (
    <div className="rounded-2xl p-6 text-right min-h-[130px] flex flex-col justify-end gap-2 transition-colors duration-300
      bg-white/80 dark:bg-gray-900
      shadow-inner">
      <p className="text-lg truncate min-h-[28px] transition-colors duration-300
        text-gray-400 dark:text-gray-400
        text-gray-500 dark:text-gray-400">
        {expression || '\u00A0'}
      </p>
      <p className={`text-5xl font-bold truncate transition-colors duration-300
        text-gray-800 dark:text-white
        ${animateResult ? 'animate-result' : ''}`}>
        {result || '0'}
      </p>
    </div>
  )
}
