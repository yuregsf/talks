import { Navigate } from "react-router-dom"

const isAuthenticated = () => {
  const token = localStorage.getItem("token")
  return !!token
}

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" />
  }

  return <>{children}</>
}
