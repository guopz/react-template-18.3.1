// src/router/routes/public.routes.tsx
import { lazy } from 'react'
import type { AppRouteObject } from '../types'

const Login = lazy(() => import('@/pages/public/Login'))
const Register = lazy(() => import('@/pages/public/Register'))
const NotFound = lazy(() => import('@/pages/public/NotFound'))

export const publicRoutes: AppRouteObject[] = [
  {
    path: '/login',
    element: <Login />,
    meta: {
      title: '登录',
      requiresAuth: false
    }
  },
  {
    path: '/register',
    element: <Register />,
    meta: {
      title: '注册',
      requiresAuth: false
    }
  },
  {
    path: '*',
    element: <NotFound />,
    meta: {
      title: '页面不存在',
      requiresAuth: false
    }
  }
]