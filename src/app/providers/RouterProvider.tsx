import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { Header } from '@/widgets/Header'
import { Footer } from '@/widgets/Footer'
import { ROUTES } from '@/shared/lib/constants'

const CatalogPage = lazy(() => import('@/pages/CatalogPage'))
const SkillPage = lazy(() => import('@/pages/SkillPage'))
const ProfilePage = lazy(() => import('@/pages/ProfilePage'))
const FavoritesPage = lazy(() => import('@/pages/FavoritesPage'))
const CreateSkillPage = lazy(() => import('@/pages/CreateSkillPage'))
const LoginPage = lazy(() => import('@/pages/LoginPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

function HeaderLayout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Загрузка...</div>}>
        <Routes>
          <Route element={<HeaderLayout />}>
            <Route path={ROUTES.HOME} element={<CatalogPage />} />
            <Route path={ROUTES.SKILL} element={<SkillPage />} />
            <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
            <Route path={ROUTES.FAVORITES} element={<FavoritesPage />} />

            {/* Добавим, когда подключим страницы:
            <Route path="/about" element={<AboutPage />} />
            <Route path="/500" element={<ServerErrorPage />} />
            */}

            <Route path="*" element={<NotFoundPage />} />
          </Route>

          <Route path={ROUTES.CREATE} element={<CreateSkillPage />} />
          <Route path={ROUTES.LOGIN} element={<LoginPage />} />
          <Route path={ROUTES.REGISTER} element={<LoginPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}