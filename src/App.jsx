import './App.css'
import LoginPage from './Pages/LoginPage'
import { createBrowserRouter, Route, RouterProvider } from 'react-router-dom';
import PrivateRoutes from './Auth/PrivateRoutes'
import Layout from './Layout/Layour'

function App() {
  // const [count, setCount] = useState(0)
  const routes = createBrowserRouter(
    [
      {
        path: "/",
        element: <PrivateRoutes>
          <Layout />
        </PrivateRoutes>,
        children: [

        ]



      },
      {path: "/login", element: <LoginPage />}
    ]);

  return (
    <>
    <RouterProvider router={routes} />

      {/* <NavBar />
      <LoginPage /> */}
    </>
  )
}

export default App
