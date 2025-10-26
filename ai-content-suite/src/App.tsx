import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { Layout } from './components/layout/Navigation'
import Dashboard from './pages/Dashboard'
import ImageGenerator from './pages/ImageGenerator'
import VideoCreator from './pages/VideoCreator'
import EditingLab from './pages/EditingLab'
import Scheduler from './pages/Scheduler'
import Gallery from './pages/Gallery'
import Profile from './pages/Profile'
import Auth from './pages/Auth'
import './index.css'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full"></div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/auth" replace />
  }

  return <>{children}</>
}

function AppRoutes() {
  const { user } = useAuth()

  return (
    <Routes>
      <Route path="/auth" element={user ? <Navigate to="/" replace /> : <Auth />} />
      
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/create"
        element={
          <ProtectedRoute>
            <Layout>
              <ImageGenerator />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/gallery"
        element={
          <ProtectedRoute>
            <Layout>
              <Gallery />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/schedule"
        element={
          <ProtectedRoute>
            <Layout>
              <Scheduler />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Layout>
              <Profile />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/video-creator"
        element={
          <ProtectedRoute>
            <Layout>
              <VideoCreator />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/editing-lab"
        element={
          <ProtectedRoute>
            <Layout>
              <EditingLab />
            </Layout>
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}
