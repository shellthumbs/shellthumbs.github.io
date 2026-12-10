import { RouterProvider, useRouter } from '@/context/RouterContext'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { HomePage } from '@/pages/HomePage'
import { FormatsPage } from '@/pages/FormatsPage'
import { PricingPage } from '@/pages/PricingPage'
import { PrivacyPage } from '@/pages/PrivacyPage'
import { TermsPage } from '@/pages/TermsPage'

function PageRouter() {
  const { path } = useRouter()

  switch (path) {
    case '/formats':
      return <FormatsPage />
    case '/downloads':
    case '/pricing':
      return <PricingPage />
    case '/privacy':
      return <PrivacyPage />
    case '/terms':
      return <TermsPage />
    case '/':
    default:
      return <HomePage />
  }
}

export function App() {
  return (
    <RouterProvider>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <PageRouter />
        </main>
        <Footer />
      </div>
    </RouterProvider>
  )
}

export default App
