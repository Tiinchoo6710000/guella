import { Link } from 'react-router-dom'

export default function TarjetaEvento({ evento }) {
  const estado = evento.calculo_pendiente
    ? 'Pendiente'
    : evento.calculo_actual
      ? 'Calculado'
      : 'Sin cálculo'

  const estadoClases = estado === 'Sin cálculo'
    ? 'bg-rose-50 text-rose-700 border-rose-200'
    : estado === 'Pendiente'
      ? 'bg-amber-50 text-amber-700 border-amber-200'
      : 'bg-emerald-50 text-emerald-700 border-emerald-200'

  const productorNombre = evento.productor?.nombre || evento.productor_nombre || 'Sin asignar'
  const ubicacion = [evento.ciudad, evento.pais].filter(Boolean).join(', ') || 'Sin ubicación'

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden group">
      {/* Header section with status badge */}
      <div className="p-3 sm:px-4 sm:pt-3.5 sm:pb-2.5 flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className={`text-[10px] px-2 py-0.5 font-semibold rounded-full border ${estadoClases}`}>
            {estado}
          </span>
          <span className="text-[10px] text-gray-500 font-medium bg-gray-50 px-1.5 py-0.5 rounded border border-gray-100 uppercase tracking-wide truncate max-w-[120px]" title={evento.pais}>
            {evento.pais || 'Evento'}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-bold text-gray-900 text-sm sm:text-[15px] leading-tight mb-2 group-hover:text-indigo-600 transition-colors duration-150 truncate" title={evento.nombre}>
          {evento.nombre}
        </h3>

        {/* Metadata Details Grid con estilo de chips en una sola línea */}
        <div className="grid grid-cols-2 gap-1.5 sm:gap-2 mt-2 mb-1">
          {/* Fecha */}
          <div className="flex items-center gap-1 sm:gap-1.5 p-1.5 sm:px-2 sm:py-1.5 bg-gray-50/80 rounded-lg border border-gray-100 min-w-0" title={`Fecha: ${evento.fecha}`}>
            <span className="shrink-0 text-xs">📅</span>
            <div className="min-w-0 flex-1">
              <p className="text-[8px] sm:text-[8.5px] uppercase font-bold text-gray-400 leading-none mb-0.5 truncate">Fecha</p>
              <p className="text-gray-800 font-semibold text-[9.5px] sm:text-[10.5px] leading-tight truncate whitespace-nowrap">{evento.fecha || '—'}</p>
            </div>
          </div>

          {/* Ubicación */}
          <div className="flex items-center gap-1 sm:gap-1.5 p-1.5 sm:px-2 sm:py-1.5 bg-gray-50/80 rounded-lg border border-gray-100 min-w-0" title={`Ubicación: ${ubicacion}`}>
            <span className="shrink-0 text-xs">📍</span>
            <div className="min-w-0 flex-1">
              <p className="text-[8px] sm:text-[8.5px] uppercase font-bold text-gray-400 leading-none mb-0.5 truncate">Ubicación</p>
              <p className="text-gray-800 font-semibold text-[9.5px] sm:text-[10.5px] leading-tight truncate whitespace-nowrap">{ubicacion}</p>
            </div>
          </div>

          {/* Región */}
          <div className="flex items-center gap-1 sm:gap-1.5 p-1.5 sm:px-2 sm:py-1.5 bg-gray-50/80 rounded-lg border border-gray-100 min-w-0" title={`Región: ${evento.region || '—'}`}>
            <span className="shrink-0 text-xs">🌐</span>
            <div className="min-w-0 flex-1">
              <p className="text-[8px] sm:text-[8.5px] uppercase font-bold text-gray-400 leading-none mb-0.5 truncate">Región</p>
              <p className="text-gray-800 font-semibold text-[9.5px] sm:text-[10.5px] leading-tight truncate whitespace-nowrap">{evento.region || '—'}</p>
            </div>
          </div>

          {/* Productor */}
          <div className="flex items-center gap-1 sm:gap-1.5 p-1.5 sm:px-2 sm:py-1.5 bg-gray-50/80 rounded-lg border border-gray-100 min-w-0" title={`Productor: ${productorNombre}`}>
            <span className="shrink-0 text-xs">👤</span>
            <div className="min-w-0 flex-1">
              <p className="text-[8px] sm:text-[8.5px] uppercase font-bold text-gray-400 leading-none mb-0.5 truncate">Productor</p>
              <p className="text-gray-800 font-semibold text-[9.5px] sm:text-[10.5px] leading-tight truncate whitespace-nowrap">{productorNombre}</p>
            </div>
          </div>

          {/* Cantidad de Asistentes */}
          <div className="col-span-2 flex items-center gap-1.5 p-1.5 sm:px-2 sm:py-1.5 bg-indigo-50/50 rounded-lg border border-indigo-100/70 min-w-0" title={`Asistentes: ${evento.cantidad_asistentes}`}>
            <span className="shrink-0 text-xs">👥</span>
            <div className="min-w-0 flex-1 flex items-center justify-between gap-2">
              <p className="text-[8.5px] sm:text-[9px] uppercase font-bold text-indigo-400 leading-none truncate">Asistentes</p>
              <p className="text-indigo-950 font-bold text-[9.5px] sm:text-[10.5px] leading-tight truncate whitespace-nowrap">
                {Number(evento.cantidad_asistentes || 0).toLocaleString('es-AR')} asistentes
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="bg-gray-50/70 border-t border-gray-100 p-2 sm:p-2.5 flex gap-2">
        <Link
          to={`/eventos/${evento.id}`}
          className="flex-1 text-center py-2 sm:py-1.5 rounded-lg text-xs font-semibold text-indigo-600 bg-indigo-50/70 hover:bg-indigo-100/70 active:bg-indigo-100 border border-transparent transition-colors flex items-center justify-center min-h-[36px]"
        >
          Ver detalle
        </Link>
        <Link
          to={`/eventos/${evento.id}/calculo`}
          className="flex-1 text-center py-2 sm:py-1.5 rounded-lg text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 shadow-xs hover:shadow-none transition-all flex items-center justify-center min-h-[36px]"
        >
          {estado === 'Pendiente' ? 'Terminar Cálculo' : 'Calcular'}
        </Link>
      </div>
    </div>
  )
}


