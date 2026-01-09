import { Route, Routes } from 'react-router-dom'
import { AppShell } from './app/AppShell'
import { AppRoutes } from './app/routes'

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="*" element={<AppRoutes />} />
      </Route>
    </Routes>
  )
}
