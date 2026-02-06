import { useState, useEffect, useCallback } from 'react';

/**
 * 通用的 localStorage Hook
 * @param {string} key - localStorage 键名
 * @param {any} initialValue - 初始值
 * @returns {[any, Function]} [值, 设置函数]
 */
export function useLocalStorage(key, initialValue) {
  // 获取初始值（支持函数式初始值）
  const [storedValue, setStoredValue] = useState(() => {
    if (typeof window === 'undefined') {
      return initialValue;
    }
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // 设置值的函数（支持函数式更新）
  const setValue = useCallback((value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setValue];
}
