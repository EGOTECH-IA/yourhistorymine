import { useEffect, useState } from 'react'
import { day2027 } from './day2027'
import './YearCounter.css'

export function YearCounter() {
  const [day, setDay] = useState(() => day2027(new Date()))
  useEffect(() => {
    const refresh = () => setDay(day2027(new Date()))
    const timer = window.setInterval(refresh, 1000)
    window.addEventListener('focus', refresh)
    return () => { window.clearInterval(timer); window.removeEventListener('focus', refresh) }
  }, [])
  if (day === null) return null
  return <aside className="year-counter" aria-label="Calendario 2027">
    <div className="year-counter__row"><span className="year-counter__year">2027</span><span><strong>{String(day).padStart(3, '0')}</strong><span className="year-counter__total"> / 365 días</span></span></div>
    <div className="year-counter__track" role="progressbar" aria-label="Día del año" aria-valuemin={0} aria-valuemax={365} aria-valuenow={day}><span style={{width: `${day / 365 * 100}%`}} /></div>
  </aside>
}
