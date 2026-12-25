import { useEffect } from 'react'


export default function Modal({ isOpen, onClose, title, children }) {

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)           
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (

    <div className="modal__overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(event) => event.stopPropagation()}>
        <h2 id="modal-title" className="modal__title">{title}</h2>
        {children}
      </div>
    </div>
  )
}
