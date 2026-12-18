import { useEffect, useRef } from 'react'
import styles from '../admin.module.scss'

export default function AdminConfirmModal({ product, loading, onCancel, onConfirm, returnFocusRef }) {
  const dialogRef = useRef(null)
  const cancelRef = useRef(null)
  const previousFocus = useRef(null)

  useEffect(() => {
    previousFocus.current = document.activeElement
    cancelRef.current?.focus()
    function handleKeyDown(event) {
      if (event.key === 'Escape' && !loading) {
        event.preventDefault()
        onCancel()
      }
      if (event.key !== 'Tab') return
      const controls = dialogRef.current?.querySelectorAll('button:not(:disabled)')
      if (!controls?.length) return
      const first = controls[0]
      const last = controls[controls.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      if (previousFocus.current?.isConnected) previousFocus.current.focus()
      else returnFocusRef?.current?.focus?.()
    }
  }, [loading, onCancel, returnFocusRef])

  function handleBackdrop(event) {
    if (event.target === event.currentTarget && !loading) onCancel()
  }

  return (
    <div className={styles.modalBackdrop} onMouseDown={handleBackdrop}>
      <section ref={dialogRef} className={styles.confirmModal} role="dialog" aria-modal="true" aria-labelledby="delete-product-title" aria-describedby="delete-product-description">
        <div className={styles.modalIcon} aria-hidden="true">!</div>
        <h2 id="delete-product-title">Excluir produto?</h2>
        <p id="delete-product-description">Tem certeza de que deseja excluir <strong>{product.name}</strong>?</p>
        <div className={styles.modalActions}>
          <button ref={cancelRef} type="button" className={styles.secondaryButton} onClick={onCancel} disabled={loading}>Cancelar</button>
          <button type="button" className={styles.dangerButton} onClick={onConfirm} disabled={loading}>{loading ? 'Excluindo…' : 'Excluir produto'}</button>
        </div>
      </section>
    </div>
  )
}
