import './components/global.css'

import { Helmet, HelmetProvider } from 'react-helmet-async'
import { RouterProvider } from 'react-router-dom'
import { Toaster } from 'sonner'
import { router } from './routes/routes'
import { ThemeProvider } from './components/theme/theme-provider'
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from './lib/react-query'

export function App() {
  return (
    <HelmetProvider>
        <Helmet titleTemplate="%s | nasa.rocket" />
         <ThemeProvider storageKey="nasarocket-theme" defaultTheme="dark">
           <Toaster richColors/>
             <QueryClientProvider client={queryClient}>
            <RouterProvider router={router} />
          </QueryClientProvider>
         </ThemeProvider>
    </HelmetProvider>
  )
}