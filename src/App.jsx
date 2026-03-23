import { useState } from 'react'
import Calculator from './components/Calculator'
import ThemeToggle from './components/ThemeToggle'

function App() {
  const [dark, setDark] = useState(true)

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen flex items-center justify-center p-4 transition-colors duration-500
        bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-950 dark:to-gray-900">
        <div className="flex flex-col items-end gap-3">
          <ThemeToggle dark={dark} onToggle={() => setDark(!dark)} />
          <Calculator dark={dark} />
        </div>
      </div>
    </div>
  )
}

export default App
