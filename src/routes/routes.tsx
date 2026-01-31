import { NotFound } from "@/pages/404"
import { AppLayout } from "@/pages/_layouts/app"

import { createBrowserRouter } from "react-router-dom"

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    errorElement: <NotFound/>,
    children: [
     
      
    ]
  },
 
])