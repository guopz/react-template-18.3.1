
// src/router/routes/index.ts
import { publicRoutes } from './public.routes'
import { privateRoutes } from './private.routes'
import type { AppRouteObject } from '../types'

export { publicRoutes, privateRoutes }

/**
 * 获取所有路由配置
 */
export const getAllRoutes = (): AppRouteObject[] => {
  return [...publicRoutes, ...privateRoutes]
}