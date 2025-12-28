// src/router/routes/private.routes.tsx
import { lazy } from 'react'
import type { AppRouteObject } from '../types'

const Dashboard = lazy(() => import('@/pages/private/Dashboard'))
const Profile = lazy(() => import('@/pages/private/Dashboard'))
const Products = lazy(() => import('@/pages/private/Dashboard'))
const Orders = lazy(() => import('@/pages/private/Dashboard'))

export const privateRoutes: AppRouteObject[] = [
  {
    path: '/',
    element: <Dashboard />,
    meta: {
      title: '仪表板',
      requiresAuth: true
    }
  },
  {
    path: '/profile',
    element: <Profile />,
    meta: {
      title: '个人资料',
      requiresAuth: true
    }
  },
  {
    path: '/products',
    element: <Products />,
    meta: {
      title: '产品管理',
      requiresAuth: true,
      roles: ['admin', 'product_manager']
    }
  },
  {
    path: '/orders',
    element: <Orders />,
    meta: {
      title: '订单管理',
      requiresAuth: true,
      roles: ['admin', 'order_manager']
    }
  }
]