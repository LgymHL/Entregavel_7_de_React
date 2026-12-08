import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Series from './pages/Series.jsx'
import SerieDetalhe from './pages/SerieDetalhe.jsx'
import Sobre from './pages/Sobre.jsx'
import NaoEncontrado from './pages/NaoEncontrado.jsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="series" element={<Series />} />
        <Route path="serie/:id" element={<SerieDetalhe />} />
        <Route path="sobre" element={<Sobre />} />
        <Route path="*" element={<NaoEncontrado />} />
      </Route>
    </Routes>
  )
}

export default App
