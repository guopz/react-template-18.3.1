// src/router/router.tsx
import { Suspense, useEffect } from 'react'
import {
  createBrowserRouter,
  RouterProvider,
  type RouteObject
} from 'react-router-dom'
import { getAllRoutes } from './routes'
import { ProtectedRoute } from './components/ProtectedRoute'
import type { AppRouteObject } from './types'

/**
 * 加载中组件
 */
const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
  </div>
)

/**
 * 错误回退组件
 */
const ErrorFallback = () => (
  <div className="flex flex-col items-center justify-center min-h-screen p-4">
    <h1 className="text-2xl font-bold text-red-600 mb-4">
      页面加载出错
    </h1>
    <button
      onClick={() => window.location.reload()}
      className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
    >
      刷新页面
    </button>
  </div>
)

/**
 * 转换应用路由为 React Router 路由
 */
const transformRoutes = (routes: AppRouteObject[]): RouteObject[] => {
  return routes.map(route => {
    const routeObject: RouteObject = {
      path: route.path,
      element: route.element,
      errorElement: <ErrorFallback />
    }

    // 设置页面标题
    if (route.meta?.title) {
      const element = route.element
      routeObject.element = (
        <>
          {element}
          <PageTitle title={route.meta.title} />
        </>
      )
    }

    // 如果需要路由守卫
    if (route.meta?.requiresAuth) {
      const originalElement = routeObject.element
      routeObject.element = (
        <ProtectedRoute route={route}>
          <Suspense fallback={<LoadingFallback />}>
            {originalElement}
          </Suspense>
        </ProtectedRoute>
      )
    } else {
      // 公共路由也包裹 Suspense
      const originalElement = routeObject.element
      routeObject.element = (
        <Suspense fallback={<LoadingFallback />}>
          {originalElement}
        </Suspense>
      )
    }

    return routeObject
  })
}

/**
 * 页面标题组件
 */
const PageTitle = ({ title }: { title: string }) => {
  useEffect(() => {
    document.title = `${title} | MyApp`
  }, [title])
  return null
}

/**
 * 创建路由器实例
 */
export const router = createBrowserRouter(transformRoutes(getAllRoutes()))

/**
 * 路由提供者组件
 */
export const AppRouter = () => {
  return <RouterProvider router={router} />
}