import mnLogo from '../assets/mn-logo.jpg'

/**
 * Insignia de crédito "Desarrollado por MN - Desarrollos" con enlace externo.
 * - tema: 'oscuro' | 'claro'
 * - variante: 'compacto' (Login) | 'destacado' (panel principal y página pública)
 */
export default function FooterMarcaMn({ tema = 'oscuro', variante = 'compacto' }) {
  const esDestacado = variante === 'destacado'

  const clasesTamano = esDestacado
    ? 'gap-2 sm:gap-2.5 px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm'
    : 'gap-2 px-3.5 py-1.5 text-xs'

  const clasesLogo = esDestacado
    ? 'h-5 sm:h-6 w-auto rounded-md object-contain shrink-0'
    : 'h-5 w-auto rounded-md object-contain shrink-0'

  let clasesTema = ''
  if (tema === 'claro') {
    clasesTema = esDestacado
      ? 'bg-slate-900 hover:bg-slate-800 border-emerald-500/40 hover:border-emerald-400 text-slate-200 hover:text-white shadow-md shadow-slate-900/15 hover:shadow-lg hover:scale-[1.02]'
      : 'bg-white hover:bg-gray-100 border-gray-200 hover:border-gray-300 text-gray-600 hover:text-gray-900 shadow-xs'
  } else {
    clasesTema = esDestacado
      ? 'bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 hover:from-slate-800 hover:to-slate-800 border-emerald-500/40 hover:border-emerald-400/80 text-slate-200 hover:text-white shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/20 hover:scale-[1.02]'
      : 'bg-white/5 hover:bg-white/10 border-white/10 hover:border-white/20 text-slate-400 hover:text-white'
  }

  return (
    <a
      href="https://mn-desarrollos.netlify.app/"
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex flex-wrap items-center justify-center rounded-full border transition-all duration-200 max-w-full ${clasesTamano} ${clasesTema}`}
    >
      <span>Desarrollado por</span>
      <img
        src={mnLogo}
        alt="Logo Mn"
        className={clasesLogo}
      />
      <span className={esDestacado ? 'font-bold text-sky-400' : ''}>
        MN - Desarrollos
      </span>
    </a>
  )
}
