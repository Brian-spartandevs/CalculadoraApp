export default function Button({ label, onClick, className = '', animDelay = 0 }) {
  return (
    <button
      onClick={() => onClick(label)}
      className={`text-2xl font-semibold rounded-2xl cursor-pointer
        transition-all duration-200 ease-out
        active:scale-90 hover:scale-105 hover:shadow-lg
        animate-pop ${className}`}
      style={{ animationDelay: `${animDelay}ms` }}
    >
      {label}
    </button>
  )
}
