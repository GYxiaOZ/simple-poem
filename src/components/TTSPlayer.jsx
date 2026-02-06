import React from 'react';
import { Play, Pause, Volume2 } from 'lucide-react';
import { useTTS } from '../hooks';

/**
 * 语音播放控制器
 * @param {Object} props
 * @param {string} props.text - 要朗读的文本
 * @param {number} props.rate - 语速 (0.5 - 1.5)
 */
export function TTSPlayer({ text, rate = 0.8 }) {
  const { isPlaying, isPaused, isSupported, toggle } = useTTS({ defaultRate: rate });

  if (!isSupported) {
    return null;
  }

  const handleClick = () => {
    toggle(text);
  };

  return (
    <button
      onClick={handleClick}
      className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-full 
                 hover:bg-accent/90 transition-all active:scale-95"
    >
      {isPlaying && !isPaused ? (
        <Pause className="w-5 h-5" />
      ) : (
        <Play className="w-5 h-5" />
      )}
      <Volume2 className="w-4 h-4" />
    </button>
  );
}
