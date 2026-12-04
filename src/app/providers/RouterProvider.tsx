import { BrowserRouter, Routes, Route, Outlet, Navigate, useLocation } from 'react-router-dom'
import { lazy, Suspense, useEffect, useRef } from 'react'
import { Header } from '@/widgets/Header'
import { Footer } from '@/widgets/Footer'
import { ROUTES } from '@/shared/lib/constants'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '@/store'
import { initializeAuth } from '@/features/auth/model/authSlice'
import styles from './RouterProvider.module.css'

// Lazy-загрузка страниц — каждая страница грузится только при переходе на неё
const CatalogPage = lazy(() => import('@/pages/CatalogPage'))
const SkillPage = lazy(() => import('@/pages/SkillPage'))
const ProfilePage = lazy(() => import('@/pages/ProfilePage'))
const FavoritesPage = lazy(() => import('@/pages/FavoritesPage'))
const CreateSkillPage = lazy(() => import('@/pages/CreateSkillPage'))
const LoginPage = lazy(() => import('@/pages/LoginPage'))
const RegistrationPage = lazy(() => import('@/pages/RegistrationPage'))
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

function ProtectedRoute() {
  const { currentUserId, status, error } = useSelector((state: RootState) => state.auth)
  const location = useLocation()

  if (status === 'idle' || status === 'loading') {
    return <div>Загрузка...</div>
  }

  if (status === 'failed') {
    return <div role="alert">{error ?? 'Не удалось загрузить пользователей'}</div>
  }

  if (!currentUserId) {
    return <Navigate to={ROUTES.LOGIN} replace state={{ from: location }} />
  }

  return <Outlet />
}

function GuestRoute() {
  const { currentUserId, status } = useSelector(
    (state: RootState) => state.auth,
  )

  if (status === 'authenticated' && currentUserId) {
    return <Navigate to={ROUTES.HOME} replace />
  }

  return <Outlet />
}

function AuthInitializer() {
  const dispatch = useDispatch<AppDispatch>()
  const initialized = useRef(false)

  useEffect(() => {
    if (initialized.current) return

    initialized.current = true
    dispatch(initializeAuth())
  }, [dispatch])

  return null
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <AuthInitializer />
      <Suspense fallback={<div>Загрузка...</div>}>
        <Routes>
          <Route element={<HeaderLayout />}>
            <Route path={ROUTES.HOME} element={<CatalogPage />} />
            <Route path={ROUTES.ALL_SKILLS} element={<AllSkillsPage />} />
            <Route path={ROUTES.SKILL} element={<SkillPage />} />
            <Route element={<ProtectedRoute />}>
              <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
              <Route path={ROUTES.FAVORITES} element={<FavoritesPage />} />
            </Route>
            <Route path="/about" element={<AboutPage />} />
            <Route path="/500" element={<ServerErrorPage />} />

            <Route path="*" element={<NotFoundPage />} />
          </Route>
          <Route path={ROUTES.CREATE} element={<CreateSkillPage />} />
          <Route element={<GuestRoute />}>
            <Route path={ROUTES.LOGIN} element={<LoginPage />} />
          </Route>
          <Route path={ROUTES.REGISTER} element={<RegistrationPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
