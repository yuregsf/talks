import { Route, Routes } from "react-router"
import { Admin } from "./containers/Admin"
import { ProtectedRoute } from "./components/ProtectedRoute"
import { Home } from "./containers/Home"
import { Login } from "./containers/Login"

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <Admin />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}
