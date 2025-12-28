// src/router/guards/index.ts
import type { AppRouteObject, GuardResult } from '../types'

/**
 * 认证守卫
 */
const authGuard = (route: AppRouteObject): GuardResult => {
  // 如果路由不需要认证，直接通过
  if (!route.meta?.requiresAuth) {
    return { canActivate: true }
  }
  
  // 检查认证状态
  const token = localStorage.getItem('access_token')
  
  if (!token) {
    return {
      canActivate: false,
      redirectTo: '/login'
    }
  }
  
  return { canActivate: true }
}

/**
 * 角色权限守卫
 */
const roleGuard = (route: AppRouteObject): GuardResult => {
  const requiredRoles = route.meta?.roles
  
  // 如果没有角色要求，直接通过
  if (!requiredRoles?.length) {
    return { canActivate: true }
  }
  
  // 从 localStorage 获取用户角色
  const userRole = localStorage.getItem('user_role')
  
  if (!userRole) {
    return {
      canActivate: false,
      redirectTo: '/unauthorized'
    }
  }
  
  if (!requiredRoles.includes(userRole)) {
    return {
      canActivate: false,
      redirectTo: '/forbidden'
    }
  }
  
  return { canActivate: true }
}

/**
 * 执行所有守卫
 */
export const runGuards = (route: AppRouteObject): GuardResult => {
  // 执行认证守卫
  const authResult = authGuard(route)
  if (!authResult.canActivate) {
    return authResult
  }
  
  // 执行角色权限守卫
  const roleResult = roleGuard(route)
  if (!roleResult.canActivate) {
    return roleResult
  }
  
  return { canActivate: true }
}