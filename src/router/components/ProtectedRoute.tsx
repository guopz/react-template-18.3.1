// src/router/components/ProtectedRoute.tsx
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { runGuards } from '../guards'
import type { AppRouteObject } from '../types'

interface ProtectedRouteProps {
  route: AppRouteObject
  children: ReactNode
}

export const ProtectedRoute = ({ route, children }: ProtectedRouteProps) => {
  const location = useLocation()
  const navigate = useNavigate()
  const [isChecking, setIsChecking] = useState(true)

  useEffect(() => {
    // 执行路由守卫
    const result = runGuards(route)
    
    if (result.canActivate) {
      setIsChecking(false)
    } else if (result.redirectTo) {
      // 重定向到指定路径
      navigate(result.redirectTo, {
        state: { from: location.pathname },
        replace: true
      })
    }
  }, [route, navigate, location.pathname])

  if (isChecking) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  return <>{children}</>
}