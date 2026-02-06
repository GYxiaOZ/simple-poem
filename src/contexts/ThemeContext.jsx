import React, { createContext, useState, useEffect, useCallback, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const THEME_KEY = 'baby-poem-theme';

/**
 * @typedef {'light' | 'dark' | 'system'} ThemeMode
 */

/**
 * @typedef {Object} ThemeContextValue
 * @property {ThemeMode} theme - 当前主题模式
 * @property {'light' | 'dark'} resolvedTheme - 实际应用的主题（system会解析为light或dark）
 * @property {Function} setTheme - 设置主题模式
 * @property {Function} toggleTheme - 切换主题
 */

export const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage(THEME_KEY, 'system');
  const [resolvedTheme, setResolvedTheme] = useState('light');

  // 根据主题模式解析实际主题
  const resolveTheme = useCallback((mode) => {
    if (mode === 'system') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return mode;
  }, []);

  // 更新 DOM 上的主题属性
  const applyTheme = useCallback((newTheme) => {
    const resolved = resolveTheme(newTheme);
    setResolvedTheme(resolved);
    
    const root = document.documentElement;
    root.setAttribute('data-theme', resolved);
    
    // 为 Tailwind dark mode 添加/移除 class
    if (resolved === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [resolveTheme]);

  // 初始化主题
  useEffect(() => {
    applyTheme(theme);
  }, [theme, applyTheme]);

  // 监听系统主题变化
  useEffect(() => {
    if (theme !== 'system') return;
    
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      applyTheme('system');
    };
    
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme, applyTheme]);

  // 切换主题（light -> dark -> system -> light）
  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      if (prev === 'light') return 'dark';
      if (prev === 'dark') return 'system';
      return 'light';
    });
  }, [setTheme]);

  const value = useMemo(() => ({
    theme,
    resolvedTheme,
    setTheme,
    toggleTheme,
  }), [theme, resolvedTheme, setTheme, toggleTheme]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}
