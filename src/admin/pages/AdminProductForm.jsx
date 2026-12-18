import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { adminRequest } from '../api.js'
import { useAdminToast } from '../components/AdminToastProvider.jsx'
import { formatBrlPrice, normalizeBrlPrice, parseBrlPrice } from '../../utils/currency.js'
import styles from '../admin.module.scss'

const blank = { id: '', name: '', category: 'vip', price: '', perks: '', tier: 'verde', highlight: false }

export default function AdminProductForm() {
  const { id } = useParams()
  const editing = Boolean(id)
  const [form, setForm] = useState(blank)
  const [loading, setLoading] = useState(editing)
  const [busy, setBusy] = useState(false)
  const [priceError, setPriceError] = useState('')
  const navigate = useNavigate()
  const { notify } = useAdminToast()

  useEffect(() => {
    if (!editing) return
    let active = true
    adminRequest('/admin/products')
      .then((items) => {
        const product = items.find((item) => item.id === id)
        if (!product) throw new Error('Produto não encontrado.')
        if (active) setForm({ ...product, price: formatBrlPrice(product.price), perks: product.perks.join('\n'), tier: product.tier ?? '' })
      })
      .catch((cause) => { if (active) { console.error('[Rede MC admin] Falha ao carregar produto:', cause); notify(cause.message || 'Não foi possível carregar o produto.', 'error') } })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [editing, id, notify])

  function change(event) {
    const { name, value, checked, type } = event.target
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
    if (name === 'price') setPriceError('')
  }

  function formatPrice() {
    if (!form.price.trim()) return
    const formatted = formatBrlPrice(form.price)
    if (formatted) setForm((current) => ({ ...current, price: formatted }))
  }

  async function submit(event) {
    event.preventDefault()
    const cents = parseBrlPrice(form.price)
    const normalizedPrice = normalizeBrlPrice(cents ?? '')
    if (normalizedPrice === null) {
      setPriceError('Informe um preço válido, maior ou igual a zero, com até duas casas decimais.')
      return
    }
    setPriceError('')
    setBusy(true)
    const payload = {
      name: form.name,
      category: form.category,
      price: normalizedPrice,
      perks: form.perks.split('\n').map((item) => item.trim()).filter(Boolean),
      tier: form.tier || null,
      highlight: form.highlight,
    }
    try {
      if (editing) {
        await adminRequest(`/admin/products/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify(payload) })
        notify('Produto atualizado com sucesso.')
      } else {
        await adminRequest('/admin/products', { method: 'POST', body: JSON.stringify({ id: form.id, ...payload }) })
        notify('Produto cadastrado com sucesso.')
      }
      navigate('/admin/products')
    } catch (cause) {
      console.error('[Rede MC admin] Falha ao salvar produto:', cause)
      notify(cause.message || 'Não foi possível salvar o produto. Tente novamente.', 'error')
    } finally {
      setBusy(false)
    }
  }

  if (loading) return <p className={styles.empty}>Carregando produto…</p>

  return <>
    <header className={styles.pageHeader}>
      <div><p className={styles.eyebrow}>CATÁLOGO</p><h1>{editing ? 'Editar produto' : 'Novo produto'}</h1><p className={styles.muted}>{editing ? `Editando ${id}` : 'Adicione um produto à loja.'}</p></div>
      <Link className={styles.secondaryButton} to="/admin/products">Cancelar</Link>
    </header>
    <form className={styles.formPanel} onSubmit={submit}>
      {!editing && <label>ID do produto<input name="id" value={form.id} onChange={change} placeholder="vip-supremo" pattern="[a-z0-9]+(-[a-z0-9]+)*" required maxLength={80} /></label>}
      <label>Nome do produto<input name="name" value={form.name} onChange={change} required minLength={2} maxLength={100} /></label>
      <div className={styles.formGrid}>
        <label>Categoria<select name="category" value={form.category} onChange={change}><option value="vip">VIP</option><option value="kit">Kit</option><option value="gemas">Gemas</option></select></label>
        <label>Preço
          <input name="price" type="text" inputMode="decimal" autoComplete="off" value={form.price} onChange={change} onBlur={formatPrice} placeholder="R$ 40,00" required aria-invalid={Boolean(priceError)} aria-describedby={priceError ? 'product-price-error' : 'product-price-help'} />
          <small id={priceError ? 'product-price-error' : 'product-price-help'} className={priceError ? styles.fieldError : styles.fieldHint}>{priceError || 'Ex.: 40 · 40.00 · 40,00 · R$ 40,00'}</small>
        </label>
      </div>
      <div className={styles.formGrid}>
        <label>Nível<select name="tier" value={form.tier} onChange={change}><option value="">Nenhum</option><option value="verde">Verde</option><option value="lendario">Lendário</option><option value="mitico">Mítico</option></select></label>
        <label className={styles.checkboxLabel}><input type="checkbox" name="highlight" checked={form.highlight} onChange={change} /> Produto em destaque</label>
      </div>
      <label>Benefícios (um por linha)<textarea name="perks" value={form.perks} onChange={change} rows={5} maxLength={4000} /></label>
      <button className={styles.primaryButton} disabled={busy}>{busy ? 'Salvando…' : editing ? 'Salvar alterações' : 'Cadastrar produto'}</button>
    </form>
  </>
}
