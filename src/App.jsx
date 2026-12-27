import {lazy,Suspense} from 'react'
import ErrorBoundary from './components/common/ErrorBoundary.jsx'
import UiNav from './ui/Navigation.jsx'
import UiFooter from './ui/Footer.jsx'
import { useEffect } from 'react'
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
  Link,
} from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Seo from './components/common/Seo.jsx'
import ScrollManager from './components/routing/ScrollManager.jsx'
import MotionLayer, { PageLoader } from './motion/MotionLayer.jsx'
import {
  RequireAdmin,
  RequireAuth,
  GuestOnly,
} from './components/routing/Guards.jsx'
import { isPortalHost, portalRedirect } from './components/routing/portalHosts.js'
import { fetchMe, syncSession, logout } from './features/auth/authSlice.js'

import Home from './pages/Home.jsx'

const CareDashboard = lazy(() => import('./care/Dashboard.jsx'))
const BookingModal = lazy(() => import('./components/forms/BookingModal.jsx'))
const ExpertApply = lazy(() => import('./care/ExpertOnboarding.jsx').then(module => ({ default: module.ExpertApplication })))
const VerifyEmail = lazy(() => import('./pages/VerifyEmail.jsx'))
const Onboarding = lazy(() => import('./pages/Onboarding.jsx'))
const AboutUs = lazy(() => import('./pages/AboutUs.jsx'))
const Services = lazy(() => import('./pages/Services.jsx'))
const GarbhSanskar = lazy(() => import('./pages/services/GarbhSanskar.jsx'))
const PregnancyYoga = lazy(() => import('./pages/services/PregnancyYoga.jsx'))
const PregnancyNutrition = lazy(() => import('./pages/services/PregnancyNutrition.jsx'))
const PsychologicalSupport = lazy(() => import('./pages/services/PsychologicalSupport.jsx'))
const MentalWellness = lazy(() => import('./pages/services/MentalWellness.jsx'))
const PregnancyGuidance = lazy(() => import('./pages/services/PregnancyGuidance.jsx'))
const Experts = lazy(() => import('./pages/Experts.jsx'))
const Journey = lazy(() => import('./pages/Journey.jsx'))
const Community = lazy(() => import('./pages/Community.jsx'))
const Resources = lazy(() => import('./pages/Resources.jsx'))
const SuccessStories = lazy(() => import('./pages/SuccessStories.jsx'))
const BlogList = lazy(() => import('./content/BlogPages.jsx').then(module => ({ default: module.BlogList })))
const BlogPost = lazy(() => import('./content/BlogPages.jsx').then(module => ({ default: module.BlogPost })))
const GlossaryList = lazy(() => import('./content/GlossaryPages.jsx').then(module => ({ default: module.GlossaryList })))
const GlossaryTerm = lazy(() => import('./content/GlossaryPages.jsx').then(module => ({ default: module.GlossaryTerm })))
const KnowledgeHome = lazy(() => import('./content/KnowledgePages.jsx').then(module => ({ default: module.KnowledgeHome })))
const KnowledgeArticle = lazy(() => import('./content/KnowledgePages.jsx').then(module => ({ default: module.KnowledgeArticle })))
const FAQs = lazy(() => import('./pages/FAQs.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const BookConsultation = lazy(() => import('./pages/BookConsultation.jsx'))
const Login = lazy(() => import('./pages/Login.jsx'))
const Signup = lazy(() => import('./pages/Signup.jsx'))
const ForgotPassword = lazy(() => import('./pages/ForgotPassword.jsx'))
const ResetPassword = lazy(() => import('./pages/ResetPassword.jsx'))
const Unsubscribe = lazy(() => import('./pages/Unsubscribe.jsx'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy.jsx'))
const TermsOfService = lazy(() => import('./pages/TermsOfService.jsx'))
const RefundPolicy = lazy(() => import('./pages/RefundPolicy.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

// Keeps the signed-in user current and signs out when the API reports an expired session.
function SessionWatcher() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector((state) => state.auth.user)

  useEffect(() => {
    if (user || isPortalHost(window.location.hostname)) dispatch(fetchMe())
    // Only check once per page load; the user object is refreshed by fetchMe.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const expired = () => {
      dispatch(logout())
      navigate(
        window.location.pathname.startsWith('/admin')
          ? '/admin-login'
          : '/login',
        { replace: true },
      )
    }
    window.addEventListener('garbhika:session-expired', expired)
    return () => window.removeEventListener('garbhika:session-expired', expired)
  }, [dispatch, navigate])

  // Signing out in another tab removes the stored user; follow it here.
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === 'garbhika_user' && e.newValue === null && user) dispatch(logout())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [dispatch, user])

  useEffect(() => {
    if (!user) return
    const refresh = () => {
      if (document.visibilityState !== 'hidden') dispatch(syncSession())
    }
    const timer = setInterval(refresh, 15000)
    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      clearInterval(timer)
      window.removeEventListener('focus', refresh)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [dispatch, user?.id, user?._id])
  return null
}

function RouteLayout({ children }) {
  const { pathname } = useLocation()
  const dashboard =
    /^\/(admin|dashboard|expert)(\/|$)/.test(pathname) &&
    pathname !== '/admin-login' &&
    pathname !== '/admin-login/'
  const auth =
    /^\/(login|signup|verify-email|forgot-password|reset-password|onboarding)(\/|$)/.test(
      pathname,
    ) || /^\/admin-login\/?$/.test(pathname)
  if (dashboard) return <>{children}</>
  if (/^\/(login|signup)\/?$/.test(pathname)||/^\/admin-login\/?$/.test(pathname))return <>{children}</>
  if (auth)
    return (
      <div className="min-h-screen bg-[#fcf8fd]">
        <header className="mx-auto flex max-w-[1100px] items-center justify-between px-6 py-5">
          <Link
            to="/"
            className="flex items-center gap-3 text-[#330d3b] no-underline"
          >
            <span
              aria-hidden="true"
              className="material-symbols-outlined rounded-xl bg-[#330d3b] p-2 text-white"
            >
              spa
            </span>
            <span className="font-serif text-2xl font-semibold">Garbhika</span>
          </Link>
          <Link to="/" className="inline-flex min-h-[24px] items-center text-sm text-[#75577f] underline">
            Back to website
          </Link>
        </header>
        <main>{children}</main>
      </div>
    )
  if(pathname.startsWith('/newsletter/')||pathname.replace(/\/+$/, '')==='/join-as-expert')return <><UiNav/>{children}<UiFooter/></>
  return <>{children}</>
}
function PortalLocation({ children }) {
  const location = useLocation()
  const destination = portalRedirect(window.location.hostname, location)

  useEffect(() => {
    if (destination) window.location.replace(destination)
  }, [destination])

  return destination ? <p role="status">Opening your workspace…</p> : children
}

export default function App() {
  return <PortalLocation><ScrollManager /><GarbhikaRoutes /><MotionLayer /></PortalLocation>
}

function GarbhikaRoutes() {
  const sessionUser = useSelector((state) => state.auth.user)
  const bookingOpen = useSelector((state) => state.booking.isModalOpen)
  const { pathname } = useLocation()
  return (
    <RouteLayout>
      <Seo />
      <SessionWatcher />
      <ErrorBoundary resetKey={pathname}>
      <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us/" element={<AboutUs />} />
        <Route path="/services/" element={<Services />} />
        <Route path="/services/garbh-sanskar/" element={<GarbhSanskar />} />
        <Route path="/services/pregnancy-yoga/" element={<PregnancyYoga />} />
        <Route
          path="/services/pregnancy-nutrition/"
          element={<PregnancyNutrition />}
        />
        <Route
          path="/services/psychological-support/"
          element={<PsychologicalSupport />}
        />
        <Route path="/services/mental-wellness/" element={<MentalWellness />} />
        <Route
          path="/services/pregnancy-guidance/"
          element={<PregnancyGuidance />}
        />
        <Route path="/experts/" element={<Experts />} />
        <Route path="/pregnancy-journey/" element={<Journey />} />
        <Route path="/community/" element={<Community />} />
        <Route path="/resources/" element={<Resources />} />
        <Route path="/blog/" element={<BlogList />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/glossary/" element={<GlossaryList />} />
        <Route path="/glossary/:slug" element={<GlossaryTerm />} />
        <Route path="/knowledge-base/" element={<KnowledgeHome />} />
        <Route path="/knowledge-base/:slug" element={<KnowledgeArticle />} />
        <Route path="/success-stories/" element={<SuccessStories />} />
        <Route path="/faqs/" element={<FAQs />} />
        <Route path="/contact-us/" element={<Contact />} />
        <Route path="/book-consultation/" element={<BookConsultation />} />

        {/* Backward-compat redirects from the previous prototype's routes */}
        <Route
          path="/journey"
          element={<Navigate to="/pregnancy-journey/" replace />}
        />
        <Route
          path="/contact"
          element={<Navigate to="/contact-us/" replace />}
        />
        <Route
          path="/how-it-works"
          element={<Navigate to="/services/" replace />}
        />
        <Route
          path="/our-support"
          element={<Navigate to="/services/" replace />}
        />
        <Route
          path="/pricing"
          element={<Navigate to="/book-consultation/" replace />}
        />

        <Route
          path="/verify-email"
          element={
            <GuestOnly>
              <VerifyEmail />
            </GuestOnly>
          }
        />
        <Route
          path="/admin-login"
          element={
            <GuestOnly>
              <Login admin />
            </GuestOnly>
          }
        />
        <Route
          path="/onboarding"
          element={
            <RequireAuth>
              <Onboarding />
            </RequireAuth>
          }
        />
        <Route
          path="/login"
          element={
            <GuestOnly>
              <Login />
            </GuestOnly>
          }
        />
        <Route
          path="/signup"
          element={
            <GuestOnly>
              <Signup />
            </GuestOnly>
          }
        />
        <Route
          path="/forgot-password"
          element={
            <GuestOnly>
              <ForgotPassword />
            </GuestOnly>
          }
        />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/newsletter/unsubscribe" element={<Unsubscribe />} />

        <Route
          path="/dashboard/*"
          element={
            <RequireAuth>
              <Suspense fallback={<p role="status">Loading your workspace…</p>}><CareDashboard key={`care:${sessionUser?.id || sessionUser?._id || 'guest'}`} /></Suspense>
            </RequireAuth>
          }
        />
        <Route
          path="/admin/*"
          element={
            <RequireAdmin>
              <Suspense fallback={<p role="status">Loading your workspace…</p>}><CareDashboard key={`care:${sessionUser?.id || sessionUser?._id || 'guest'}`} /></Suspense>
            </RequireAdmin>
          }
        />

        <Route path="/expert/*" element={<RequireAuth><Suspense fallback={<p role="status">Loading your workspace…</p>}><CareDashboard key={`care:${sessionUser?.id || sessionUser?._id || 'guest'}`} /></Suspense></RequireAuth>} />
        <Route path="/join-as-expert" element={<ExpertApply />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </Suspense>
      </ErrorBoundary>
      {bookingOpen && <ErrorBoundary resetKey={pathname}><Suspense fallback={null}><BookingModal /></Suspense></ErrorBoundary>}
      <ToastContainer position="bottom-right" autoClose={4000} newestOnTop />
    </RouteLayout>
  )
}
