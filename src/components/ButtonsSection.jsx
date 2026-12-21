import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { BUTTONS } from '../data'
import { DUR, EASE_OUT, SPRING, itemVariants, listVariants } from '../motion'
import { CheckIcon, CloseIcon } from './Icons'

const { max, example, current, maxTotal } = BUTTONS
const COUNTS = [4, 5, 6]
const MAX_BUTTONS = 6

// Botón como se ve en el menú del sitio: pastilla blanca, texto en una línea
function NavPill({ text, over }) {
  return (
    <span
      className={`inline-flex h-[34px] shrink-0 items-center rounded-full border bg-white px-4 text-[14px] font-semibold whitespace-nowrap text-[#0b4f96] ${
        over ? 'border-warn ring-2 ring-warn/30' : 'border-[#dfe3e8]'
      }`}
    >
      {text || ' '}
    </span>
  )
}

function Count({ n, limit, wide }) {
  return (
    <span className={`inline-block shrink-0 text-right font-mono text-[13px] tabular-nums ${wide ? '' : 'w-[5.5ch]'} ${n > limit ? 'font-semibold text-warn' : 'text-muted'}`}>
      {n}/{limit}
    </span>
  )
}

function Status({ ok, children }) {
  return (
    <p className={`m-0 flex items-start gap-2 text-[13.5px] font-semibold ${ok ? 'text-ok' : 'text-warn'}`}>
      {ok ? <CheckIcon className="mt-0.5 size-4 shrink-0" /> : <CloseIcon className="mt-0.5 size-4 shrink-0" />}
      <span>{children}</span>
    </p>
  )
}

export default function ButtonsSection() {
  // Cada botón lleva un id fijo para que la animación no salte al borrar uno del medio
  const [items, setItems] = useState(() => current.map((t, i) => ({ id: i, t })))
  const [nextId, setNextId] = useState(current.length)

  const n = items.length
  const total = items.reduce((s, b) => s + b.t.length, 0)
  const limit = maxTotal(n)
  const longOnes = items.filter((b) => b.t.length > max)
  const totalOver = total > limit

  const edit = (id, t) => setItems((xs) => xs.map((b) => (b.id === id ? { ...b, t } : b)))
  const remove = (id) => setItems((xs) => xs.filter((b) => b.id !== id))
  const add = () => {
    setItems((xs) => [...xs, { id: nextId, t: '' }])
    setNextId((k) => k + 1)
  }
  const reset = () => {
    setItems(current.map((t, i) => ({ id: i, t })))
    setNextId(current.length)
  }

  return (
    <div className="grid items-start gap-6 pt-6 pb-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-10 lg:pt-8">
      <section aria-labelledby="buttons-title" className="order-2 lg:order-1">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: DUR.base, ease: EASE_OUT }}>
          <h1 id="buttons-title" className="m-0 font-display text-[clamp(22px,2.4vw,28px)] leading-tight font-semibold text-balance">
            Botones del menú
          </h1>
          <p className="m-0 mt-1 text-[13.5px] text-muted">Los accesos de la barra de arriba, en la Home y en las landings. Van siempre en una sola fila.</p>
        </motion.div>

        <motion.div initial="hidden" animate="show" variants={listVariants} className="mt-6 flex flex-col gap-3">
          <motion.article variants={itemVariants} className="soft rounded-2xl border border-line/70 bg-surface p-5">
            <p className="m-0 text-[11px] font-semibold tracking-wider text-blue uppercase">Cantidad</p>
            <p className="m-0 mt-1 font-display text-[28px] leading-tight font-semibold">
              máx. {MAX_BUTTONS} <span className="text-[18px] font-medium text-muted">botones</span>
            </p>
            <p className="m-0 mt-2 max-w-[62ch] text-[13.5px] leading-relaxed text-muted">Es la capacidad actual de la fila. Para agregar uno nuevo, hay que quitar otro.</p>
          </motion.article>

          <motion.article variants={itemVariants} className="soft rounded-2xl border border-line/70 bg-surface p-5">
            <p className="m-0 text-[11px] font-semibold tracking-wider text-blue uppercase">Cada botón</p>
            <p className="m-0 mt-1 font-display text-[28px] leading-tight font-semibold">
              máx. {max} <span className="text-[18px] font-medium text-muted">caracteres</span>
            </p>
            <p className="m-0 mt-2 max-w-[62ch] text-[13.5px] leading-relaxed text-muted">
              Contando los espacios, para que el texto entre en una línea. Ejemplo del largo máximo: <b className="font-semibold text-fg">{example}</b> ({example.length}).
            </p>
          </motion.article>

          <motion.article variants={itemVariants} className="soft rounded-2xl border border-line/70 bg-surface p-5">
            <p className="m-0 text-[11px] font-semibold tracking-wider text-blue uppercase">Entre todos los botones</p>
            <p className="m-0 mt-1 max-w-[62ch] text-[13.5px] leading-relaxed text-muted">
              La fila tiene un ancho fijo, así que el total de caracteres depende de cuántos botones haya. <b className="font-semibold text-fg">Si un botón es largo, los demás tienen que ser cortos.</b>
            </p>
            <table className="mt-3 w-full border-collapse text-[14px]">
              <thead>
                <tr className="text-left text-[12px] text-muted">
                  <th className="pb-1.5 font-semibold">Botones</th>
                  <th className="pb-1.5 text-right font-semibold">Máx. de caracteres entre todos</th>
                </tr>
              </thead>
              <tbody>
                {COUNTS.map((c) => (
                  <tr key={c} className={`border-t border-line/70 ${c === n ? 'bg-blue-soft/50' : ''}`}>
                    <td className="py-1.5 pl-1">
                      {c}
                      {c === current.length && <span className="ml-2 text-[12px] text-muted">(actual)</span>}
                    </td>
                    <td className="py-1.5 pr-1 text-right font-mono tabular-nums">{maxTotal(c)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="m-0 mt-3 max-w-[62ch] text-[13px] leading-relaxed text-muted">
              Con 6 botones, como mucho 2 pueden tener {max} caracteres, y los otros 4 tienen que ser cortos (aprox. 6 caracteres cada uno, como Ramen o Raptor). Los botones actuales suman {current.join('').length} de {maxTotal(current.length)}.
            </p>
            <p className="m-0 mt-2 text-[12px] text-muted">Medido en arcorencasa.com con la ventana de 1280 px o más. Si la fila se excede, desplaza la dirección de entrega hacia la derecha.</p>
          </motion.article>
        </motion.div>
      </section>

      <aside aria-label="Armar la fila de botones" className="order-1 lg:sticky lg:top-[calc(var(--bar-h,72px)+16px)] lg:order-2">
        <div className="soft rounded-2xl border border-line/70 bg-surface p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="m-0 text-[15.5px] font-semibold">Armado de la fila de botones</p>
              <p className="m-0 mt-1 text-[13px] text-muted">Editá los textos, quitá o agregá botones (hasta 6) y verificá que entren en la fila.</p>
            </div>
            <button type="button" onClick={reset} className="shrink-0 cursor-pointer text-[13px] text-muted underline hover:text-fg">
              Restablecer los actuales
            </button>
          </div>

          {/* Vista del menú */}
          <div className="mt-4 overflow-hidden rounded-xl border border-line/70 bg-[linear-gradient(#fff3c4,#fffbea)] p-3">
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
              {items.map((b) => (
                <motion.span key={b.id} layout transition={SPRING.snappy}>
                  <NavPill text={b.t} over={b.t.length > max} />
                </motion.span>
              ))}
            </div>
          </div>

          <ul className="m-0 mt-4 grid list-none gap-2 p-0">
            <AnimatePresence initial={false}>
              {items.map((b, i) => (
                <motion.li
                  key={b.id}
                  layout
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: DUR.fast } }}
                  className="flex items-center gap-2.5"
                >
                  <label className="sr-only" htmlFor={`btn-${b.id}`}>
                    Botón {i + 1}
                  </label>
                  <input
                    id={`btn-${b.id}`}
                    value={b.t}
                    onChange={(e) => edit(b.id, e.target.value)}
                    maxLength={40}
                    placeholder="Texto del botón"
                    className={`h-10 min-w-0 flex-1 rounded-xl border bg-sunk px-3 text-[14.5px] text-fg outline-none transition-colors focus:bg-surface ${
                      b.t.length > max ? 'border-warn' : 'border-line focus:border-blue'
                    }`}
                  />
                  <Count n={b.t.length} limit={max} />
                  <button
                    type="button"
                    onClick={() => remove(b.id)}
                    disabled={n <= 1}
                    aria-label={`Quitar el botón ${b.t || i + 1}`}
                    className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-muted transition-colors hover:bg-sunk hover:text-fg disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <CloseIcon className="size-4" />
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          <div className="mt-3 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={add}
              disabled={n >= MAX_BUTTONS}
              className="cursor-pointer rounded-full border border-line px-3.5 py-1.5 text-[13px] font-semibold text-blue transition-colors hover:border-blue disabled:cursor-not-allowed disabled:opacity-40"
            >
              + Agregar botón
            </button>
            <span className="text-[13px] text-muted">
              Total: <Count n={total} limit={limit} wide />
            </span>
          </div>

          <div className="mt-4 grid gap-1.5 border-t border-line/70 pt-3">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={`${longOnes.length > 0}-${totalOver}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0, transition: { duration: DUR.base, ease: EASE_OUT } }}
                exit={{ opacity: 0, transition: { duration: DUR.fast } }}
                className="grid gap-1.5"
              >
                {longOnes.length > 0 && (
                  <Status ok={false}>
                    {longOnes.length === 1 ? `«${longOnes[0].t}» supera los ${max} caracteres.` : `${longOnes.length} botones superan los ${max} caracteres.`}
                  </Status>
                )}
                {totalOver ? (
                  <Status ok={false}>
                    Los {n} botones suman {total} caracteres y el máximo es {limit}: se excede por {total - limit}. Acortá los textos más largos o quitá un botón.
                  </Status>
                ) : (
                  longOnes.length === 0 && <Status ok>Los botones entran en la fila: {total} de {limit} caracteres.</Status>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </aside>
    </div>
  )
}
