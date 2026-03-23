import { useState } from 'react'
import Display from './Display'
import ButtonGrid from './ButtonGrid'

export default function Calculator({ dark }) {
  const [current, setCurrent] = useState('0')
  const [previous, setPrevious] = useState('')
  const [operator, setOperator] = useState(null)
  const [resetNext, setResetNext] = useState(false)

  const handleNumber = (num) => {
    if (resetNext) {
      setCurrent(num)
      setResetNext(false)
    } else {
      setCurrent(current === '0' ? num : current + num)
    }
  }

  const handleOperator = (op) => {
    const opMap = { '÷': '÷', '×': '×', '-': '-', '+': '+' }
    if (operator && !resetNext) {
      const result = calculate()
      setCurrent(String(result))
      setPrevious(`${result} ${opMap[op]}`)
    } else {
      setPrevious(`${current} ${opMap[op]}`)
    }
    setOperator(op)
    setResetNext(true)
  }

  const calculate = () => {
    const prev = parseFloat(previous)
    const curr = parseFloat(current)
    if (isNaN(prev) || isNaN(curr)) return curr
    switch (operator) {
      case '+': return prev + curr
      case '-': return prev - curr
      case '×': return prev * curr
      case '÷': return curr !== 0 ? prev / curr : 'Error'
      default: return curr
    }
  }

  const handleEqual = () => {
    if (!operator) return
    const result = calculate()
    const display = Number.isFinite(result)
      ? parseFloat(result.toFixed(10)).toString()
      : String(result)
    setPrevious(`${previous} ${current} =`)
    setCurrent(display)
    setOperator(null)
    setResetNext(true)
  }

  const handleClear = () => {
    setCurrent('0')
    setPrevious('')
    setOperator(null)
    setResetNext(false)
  }

  const handleToggleSign = () => {
    if (current !== '0') {
      setCurrent(current.startsWith('-') ? current.slice(1) : '-' + current)
    }
  }

  const handlePercent = () => {
    setCurrent(String(parseFloat(current) / 100))
  }

  const handleDecimal = () => {
    if (resetNext) {
      setCurrent('0.')
      setResetNext(false)
    } else if (!current.includes('.')) {
      setCurrent(current + '.')
    }
  }

  const handleButtonClick = (label) => {
    if (label >= '0' && label <= '9') return handleNumber(label)
    if (['+', '-', '×', '÷'].includes(label)) return handleOperator(label)
    if (label === '=') return handleEqual()
    if (label === 'C') return handleClear()
    if (label === '±') return handleToggleSign()
    if (label === '%') return handlePercent()
    if (label === '.') return handleDecimal()
  }

  return (
    <div className={`rounded-3xl p-6 w-[360px] shadow-2xl
      transition-colors duration-500 animate-slide-up
      ${dark ? 'bg-gray-800' : 'bg-gray-100 shadow-gray-300/50'}`}>
      <Display expression={previous} result={current} />
      <ButtonGrid onButtonClick={handleButtonClick} dark={dark} />
    </div>
  )
}
