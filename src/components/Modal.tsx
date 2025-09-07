import React from 'react'
type Props = { open: boolean, onClose: ()=>void, title: string, children: React.ReactNode }
export default function Modal({ open, onClose, title, children }: Props){
  if(!open) return null
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40" role="dialog" aria-modal>
      <div className="bg-white rounded-lg shadow-card w-full max-w-lg">
        <header className="flex items-center justify-between border-b p-4">
          <h3 className="font-semibold">{title}</h3>
          <button className="text-muted" onClick={onClose} aria-label="Close">✕</button>
        </header>
        <div className="p-4">{children}</div>
      </div>
    </div>
  )
}
