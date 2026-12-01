import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { Header } from '@/widgets/Header'
import { Footer } from '@/widgets/Footer'
import { ROUTES } from '@/shared/lib/constants'
import styles from './RouterProvider.module.css'

// Lazy-загрузка страниц — каждая страница грузится только при переходе на неё
const CatalogPage = lazy(() => import('@/pages/CatalogPage'))
const SkillPage = lazy(() => import('@/pages/SkillPage'))
const ProfilePage = lazy(() => import('@/pages/ProfilePage'))
const FavoritesPage = lazy(() => import('@/pages/FavoritesPage'))
const CreateSkillPage = lazy(() => import('@/pages/CreateSkillPage'))
const LoginPage = lazy(() => import('@/pages/LoginPage'))
const RegistrationPage = lazy(() => import('@/pages/RegistrationPage')) // добавили в рамках задачи #36
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))
const AboutPage = lazy(() => import('@/pages/AboutPage'))
const ServerErrorPage = lazy(() => import('@/pages/ServerErrorPage'))
const AllSkillsPage = lazy(() => import('@/pages/AllSkillsPage'))

function HeaderLayout() {
  return (
    <div className={styles.layout}>
      <Header />
      <div className={styles.content}>
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Загрузка...</div>}>
        <Routes>
          <Route element={<HeaderLayout />}>
            <Route path={ROUTES.HOME} element={<CatalogPage />} />
            <Route path={ROUTES.ALL_SKILLS} element={<AllSkillsPage/>}/>
            <Route path={ROUTES.SKILL} element={<SkillPage />} />
            <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
            <Route path={ROUTES.FAVORITES} element={<FavoritesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/500" element={<ServerErrorPage />} />

            <Route path="*" element={<NotFoundPage />} />
          </Route>

          <Route path={ROUTES.CREATE} element={<CreateSkillPage />} />
          <Route path={ROUTES.LOGIN} element={<LoginPage />} />
          <Route path={ROUTES.REGISTER} element={<RegistrationPage />} /> {/* ← заменили LoginPage на RegistrationPage в рамках задачи #36 */}
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}