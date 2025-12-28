// src/router/types/index.ts
// import { ReactNode } from 'react'
import type { RouteObject } from 'react-router-dom'

// 路由权限类型
export interface RouteMeta {
  /**
   * 页面标题
   */
  title?: string
  /**
   * 是否需要认证
   * @default false
   */
  requiresAuth?: boolean
  /**
   * 需要的权限角色
   */
  roles?: string[]
  /**
   * 需要的权限编码数组
   */
  permissions?: string[]
}

// 扩展的路由对象
export interface AppRouteObject extends Omit<RouteObject, 'children'> {
  /**
   * 路由元信息
   */
  meta?: RouteMeta
  /**
   * 子路由
   */
  children?: AppRouteObject[]
}

// 路由守卫结果
export interface GuardResult {
  /**
   * 是否通过守卫
   */
  canActivate: boolean
  /**
   * 重定向路径
   */
  redirectTo?: string
}