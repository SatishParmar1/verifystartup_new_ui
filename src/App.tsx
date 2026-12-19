import { useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import Home from './pages/Home'
import Founders from './pages/Founders'
import Investors from './pages/Investors'
import Check from './pages/Check'
import NotFound from './pages/NotFound'
import { ROUTES } from './lib/content'

/** Old sign-up links now go straight to the login page. */
function ToLogin() {
  useEffect(() => { window.location.replace(ROUTES.login) }, [])
  return null
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="founders" element={<Founders />} />
        <Route path="investors" element={<Investors />} />
        <Route path="investor-readiness-score" element={<Check />} />
        <Route path="check" element={<Navigate to={ROUTES.check} replace />} />
        <Route path="apply" element={<ToLogin />} />
        <Route path="founding-cohort" element={<ToLogin />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
