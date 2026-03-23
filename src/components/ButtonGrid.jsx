import Button from './Button'

const buttons = [
  ['C', '±', '%', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '-'],
  ['1', '2', '3', '+'],
  ['0', '.', '='],
]

export default function ButtonGrid({ onButtonClick, dark }) {
  const getButtonStyle = (label) => {
    if (['÷', '×', '-', '+', '='].includes(label)) {
      return 'bg-orange-500 hover:bg-orange-400 text-white shadow-orange-500/30 hover:shadow-orange-400/40'
    }
    if (['C', '±', '%'].includes(label)) {
      return dark
        ? 'bg-gray-600 hover:bg-gray-500 text-white'
        : 'bg-gray-300 hover:bg-gray-400 text-gray-800'
    }
    return dark
      ? 'bg-gray-700 hover:bg-gray-600 text-white'
      : 'bg-white hover:bg-gray-100 text-gray-800 shadow-sm'
  }

  const allButtons = buttons.flat()

  return (
      <div className="grid grid-cols-4 gap-3.5 mt-4">
      {allButtons.map((label, i) => (
        <Button
          key={label}
          label={label}
          onClick={onButtonClick}
          animDelay={i * 30}
          className={`py-4.5 shadow-md ${label === '0' ? 'col-span-2' : ''} ${getButtonStyle(label)}`}
        />
      ))}
    </div>
  )
}
