import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';

const PROGRESS_KEY = 'baby-poem-progress';
const FAVORITES_KEY = 'baby-poem-favorites';

/**
 * 管理诗词学习进度和收藏的 Hook
 * @returns {Object} 进度管理方法
 */
export function usePoemProgress() {
  const [progress, setProgress] = useLocalStorage(PROGRESS_KEY, {});
  const [favorites, setFavorites] = useLocalStorage(FAVORITES_KEY, []);

  // 记录阅读
  const recordRead = useCallback((poemId) => {
    setProgress((prev) => ({
      ...prev,
      [poemId]: {
        readCount: (prev[poemId]?.readCount || 0) + 1,
        lastRead: new Date().toISOString(),
      },
    }));
  }, [setProgress]);

  // 获取阅读次数
  const getReadCount = useCallback((poemId) => {
    return progress[poemId]?.readCount || 0;
  }, [progress]);

  // 获取最后阅读时间
  const getLastRead = useCallback((poemId) => {
    return progress[poemId]?.lastRead || null;
  }, [progress]);

  // 是否已学习（至少阅读1次）
  const isLearned = useCallback((poemId) => {
    return (progress[poemId]?.readCount || 0) > 0;
  }, [progress]);

  // 添加收藏
  const addFavorite = useCallback((poemId) => {
    setFavorites((prev) => {
      if (prev.includes(poemId)) return prev;
      return [...prev, poemId];
    });
  }, [setFavorites]);

  // 移除收藏
  const removeFavorite = useCallback((poemId) => {
    setFavorites((prev) => prev.filter((id) => id !== poemId));
  }, [setFavorites]);

  // 切换收藏状态
  const toggleFavorite = useCallback((poemId) => {
    if (favorites.includes(poemId)) {
      removeFavorite(poemId);
    } else {
      addFavorite(poemId);
    }
  }, [favorites, addFavorite, removeFavorite]);

  // 是否已收藏
  const isFavorite = useCallback((poemId) => {
    return favorites.includes(poemId);
  }, [favorites]);

  // 获取学习统计
  const getStats = useCallback(() => {
    const learnedPoems = Object.keys(progress).filter(
      (id) => progress[id].readCount > 0
    );
    return {
      totalLearned: learnedPoems.length,
      totalFavorites: favorites.length,
      lastReadPoem: learnedPoems.length > 0 
        ? learnedPoems.reduce((latest, id) => {
            const currentLast = new Date(progress[id].lastRead);
            const latestLast = new Date(progress[latest]?.lastRead || 0);
            return currentLast > latestLast ? id : latest;
          }, learnedPoems[0])
        : null,
    };
  }, [progress, favorites]);

  return {
    progress,
    favorites,
    recordRead,
    getReadCount,
    getLastRead,
    isLearned,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite,
    getStats,
  };
}
