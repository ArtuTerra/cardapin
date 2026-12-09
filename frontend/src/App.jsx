import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import LayoutEquipe from './components/LayoutEquipe.jsx'
import { AparenciaProvider } from './contexts/AparenciaContext.jsx'
import { AuthProvider } from './contexts/AuthContext.jsx'
import AdminAparenciaPage from './pages/AdminAparenciaPage.jsx'
import AdminCategoriasPage from './pages/AdminCategoriasPage.jsx'
import AdminItemFormPage from './pages/AdminItemFormPage.jsx'
import AdminItensPage from './pages/AdminItensPage.jsx'
import ChamadosPage from './pages/ChamadosPage.jsx'
import EquipePage from './pages/EquipePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import MesaConfirmadaPage from './pages/MesaConfirmadaPage.jsx'
import MesaPage from './pages/MesaPage.jsx'
import NaoEncontrada from './pages/NaoEncontrada.jsx'
import RotaAdmin from './routes/RotaAdmin.jsx'
import RotaPrivada from './routes/RotaPrivada.jsx'

export default function App() {
  return (
    <AuthProvider>
      <AparenciaProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/mesa/1" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/mesa/:mesa" element={<MesaPage />} />
          <Route path="/mesa/:mesa/confirmado" element={<MesaConfirmadaPage />} />
          <Route element={<RotaPrivada />}>
            <Route element={<LayoutEquipe />}>
              <Route path="/equipe" element={<EquipePage />} />
              <Route path="/equipe/chamados" element={<ChamadosPage />} />
              <Route element={<RotaAdmin />}>
                <Route path="/admin/itens" element={<AdminItensPage />} />
                <Route path="/admin/itens/novo" element={<AdminItemFormPage />} />
                <Route path="/admin/itens/:id" element={<AdminItemFormPage />} />
                <Route path="/admin/categorias" element={<AdminCategoriasPage />} />
                <Route path="/admin/aparencia" element={<AdminAparenciaPage />} />
              </Route>
            </Route>
          </Route>
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </BrowserRouter>
      </AparenciaProvider>
    </AuthProvider>
  )
}
