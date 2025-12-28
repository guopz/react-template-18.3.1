import authToken from '@/contanst/auth.ts';

/**
 * 检查 localStorage 是否可用
 * @returns localStorage 是否可用
 */
const isLocalStorageAvailable = (): boolean => {
  try {
    const testKey = '__localStorage_test__';
    localStorage.setItem(testKey, testKey);
    localStorage.removeItem(testKey);
    return true;
  } catch (error) {
    console.error('localStorage 不可用:', error);
    return false;
  }
};

/**
 * 设置 localStorage 值
 * @param key 存储的键名
 * @param value 存储的值，可以是基本类型或对象
 * @returns 是否设置成功
 */
export const setItem = <T>(key: string, value: T): boolean => {
  if (!isLocalStorageAvailable() || !key) return false;
  
  try {
    let storageValue: string;
    // 根据值类型自动判断是否需要 JSON 序列化
    if (value === null || typeof value !== 'object') {
      storageValue = String(value);
    } else {
      storageValue = JSON.stringify(value);
    }
    localStorage.setItem(key, storageValue);
    return true;
  } catch (error) {
    console.error('设置 localStorage 失败:', error);
    return false;
  }
};

/**
 * 获取 localStorage 值
 * @param key 存储的键名
 * @param defaultValue 默认值
 * @returns 获取的值或默认值
 */
export const getItem = <T = any>(key: string, defaultValue: T = null as unknown as T): T => {
  if (!isLocalStorageAvailable() || !key) return defaultValue;
  
  try {
    const value = localStorage.getItem(key);
    if (value === null) return defaultValue;
    
    // 尝试 JSON 反序列化，如果失败则返回原始字符串
    try {
      return JSON.parse(value) as T;
    } catch (e) {
      return value as unknown as T;
    }
  } catch (error) {
    console.error('获取 localStorage 失败:', error);
    return defaultValue;
  }
};

/**
 * 删除 localStorage 值
 * @param key 存储的键名
 * @returns 是否删除成功
 */
export const removeItem = (key: string): boolean => {
  if (!isLocalStorageAvailable() || !key) return false;
  
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error('删除 localStorage 失败:', error);
    return false;
  }
};

/**
 * 清空所有 localStorage 值
 * @returns 是否清空成功
 */
export const clear = (): boolean => {
  if (!isLocalStorageAvailable()) return false;
  
  try {
    localStorage.clear();
    return true;
  } catch (error) {
    console.error('清空 localStorage 失败:', error);
    return false;
  }
};

/**
 * 获取所有 localStorage 键名
 * @returns 所有键名的数组
 */
export const getKeys = (): string[] => {
  if (!isLocalStorageAvailable()) return [];
  
  try {
    const keys: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key) keys.push(key);
    }
    return keys;
  } catch (error) {
    console.error('获取 localStorage 键名失败:', error);
    return [];
  }
};

/**
 * 获取 localStorage 值的数量
 * @returns 值的数量
 */
export const getLength = (): number => {
  if (!isLocalStorageAvailable()) return 0;
  
  try {
    return localStorage.length;
  } catch (error) {
    console.error('获取 localStorage 长度失败:', error);
    return 0;
  }
};

/**
 * 检查 localStorage 是否包含指定键
 * @param key 存储的键名
 * @returns 是否包含该键
 */
export const hasKey = (key: string): boolean => {
  if (!isLocalStorageAvailable() || !key) return false;
  
  try {
    return localStorage.getItem(key) !== null;
  } catch (error) {
    console.error('检查 localStorage 键失败:', error);
    return false;
  }
};

/**
 * 批量设置 localStorage 值
 * @param items 键值对对象
 * @returns 是否全部设置成功
 */
export const setItems = <T extends Record<string, any>>(items: T): boolean => {
  if (!isLocalStorageAvailable() || typeof items !== 'object' || items === null) return false;
  
  try {
    Object.entries(items).forEach(([key, value]) => {
      let storageValue: string;
      // 根据值类型自动判断是否需要 JSON 序列化
      if (value === null || typeof value !== 'object') {
        storageValue = String(value);
      } else {
        storageValue = JSON.stringify(value);
      }
      localStorage.setItem(key, storageValue);
    });
    return true;
  } catch (error) {
    console.error('批量设置 localStorage 失败:', error);
    return false;
  }
};

/**
 * 批量获取 localStorage 值
 * @param keys 键名数组
 * @returns 键值对对象
 */
export const getItems = <T extends Record<string, any>>(keys: string[]): Partial<T> => {
  if (!isLocalStorageAvailable() || !Array.isArray(keys)) return {};
  
  try {
    return keys.reduce((result: Partial<T>, key: string) => {
      const value = localStorage.getItem(key);
      if (value !== null) {
        // 尝试 JSON 反序列化，如果失败则返回原始字符串
        try {
          result[key as keyof T] = JSON.parse(value) as T[keyof T];
        } catch (e) {
          result[key as keyof T] = value as unknown as T[keyof T];
        }
      }
      return result;
    }, {});
  } catch (error) {
    console.error('批量获取 localStorage 失败:', error);
    return {};
  }
};

/**
 * 批量删除 localStorage 值
 * @param keys 键名数组
 * @returns 是否全部删除成功
 */
export const removeItems = (keys: string[]): boolean => {
  if (!isLocalStorageAvailable() || !Array.isArray(keys)) return false;
  
  try {
    keys.forEach(key => localStorage.removeItem(key));
    return true;
  } catch (error) {
    console.error('批量删除 localStorage 失败:', error);
    return false;
  }
};

export default {
  setItem,
  getItem,
  removeItem,
  clear,
  getKeys,
  getLength,
  hasKey,
  setItems,
  getItems,
  removeItems,
  isAvailable: isLocalStorageAvailable,
  authToken
};
