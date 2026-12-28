import {Route, createBrowserRouter, createRoutesFromElements, RouterProvider} from 'react-router-dom'
import Signup from './Pages/Signup'
import Login from './Pages/Login'
import Index from './Pages/Index'
import RootLayout from './Layout/RootLayout'
import { ViewTransition } from 'react'
import Dashboard from './Pages/Dashboard'

export default function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<RootLayout/>}>
        <Route index element={<Index/>} />
        <Route path='signup' element={<Signup/>} />
        <Route path='login' element={<Login/>} />
        <Route path='dashboard' element={<Dashboard/>} />
      </Route>
    )
  )
  return (
    <ViewTransition exit="auto">
      <RouterProvider router={router}/>
    </ViewTransition>
  )
}
