// 认证相关的工具函数
import { setItem, getItem, removeItem } from '@/utils/localStorage.ts';
import authToken from '@/contanst/auth.ts';
const { TOKEN_KEY, USER_KEY } = authToken;

/**
 * 存储 Token
 * @param token Token 字符串
 * @returns 是否存储成功
 */
export const setToken = (token: string): boolean => {
  return setItem(TOKEN_KEY, token);
};

/**
 * 获取 Token
 * @returns Token 字符串或 null
 */
export const getToken = (): string | null => {
  return getItem(TOKEN_KEY, null);
};

/**
 * 删除 Token 和用户信息
 * @returns 是否删除成功
 */
export const removeToken = (): boolean => {
  const tokenRemoved = removeItem(TOKEN_KEY);
  const userRemoved = removeItem(USER_KEY);
  return tokenRemoved && userRemoved;
};

/**
 * 存储用户信息
 * @param user 用户信息对象
 * @returns 是否存储成功
 */
export const setUser = (user: any): boolean => {
  return setItem(USER_KEY, user);
};

/**
 * 获取用户信息
 * @returns 用户信息对象或 null
 */
export const getUser = (): any => {
  return getItem(USER_KEY, null);
};

/**
 * 检查是否已登录
 * @returns 是否已登录
 */
export const isAuthenticated = (): boolean => {
  return !!getToken();
};
