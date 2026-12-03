import { useLocation } from 'react-router-dom'
import Encabezado from './components/Encabezado'
import FooterMarcaMn from './components/FooterMarcaMn'
import RutasApp from './routes/RutasApp'

const RUTAS_SIN_ENCABEZADO = ['/public/', '/login', '/cambiar-password', '/forgot-password', '/reset-password']

export default function App() {
  const location = useLocation()
  const sinEncabezado = RUTAS_SIN_ENCABEZADO.some(r => location.pathname.startsWith(r))

  return (
    <div className={sinEncabezado ? "min-h-screen bg-slate-950 text-slate-100 selection:bg-emerald-500/30" : "min-h-screen bg-gray-50 text-gray-900 flex flex-col"}>
      {!sinEncabezado && <Encabezado />}
      <main className={sinEncabezado ? "w-full" : "flex-1 p-3.5 sm:p-6 lg:p-8 pb-4 md:pb-6 max-w-7xl mx-auto w-full"}>
        <RutasApp />
      </main>
      {!sinEncabezado && (
        <footer className="w-full max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-4 pb-20 md:pb-8 flex justify-center">
          <FooterMarcaMn tema="claro" variante="destacado" />
        </footer>
      )}
    </div>
  )
}
