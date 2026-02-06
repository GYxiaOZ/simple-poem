import React, { useState, useEffect } from 'react';
import { Play, Pause, Volume2 } from 'lucide-react';

/**
 * 语音播放控制器
 * @param {Object} props
 * @param {string} props.text - 要朗读的文本
 * @param {number} props.rate - 语速 (0.5 - 1.5)
 * @param {Function} props.onPlay - 开始播放回调
 * @param {Function} props.onPause - 暂停回调
 * @param {Function} props.onEnd - 播放结束回调
 */
export function TTSPlayer({ text, rate = 0.8, onPlay, onPause, onEnd }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSupported, setIsSupported] = useState(true);

  useEffect(() => {
    if (!window.speechSynthesis) {
      setIsSupported(false);
    }
  }, []);

  const speak = () => {
    if (!window.speechSynthesis) return;
    
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = rate;
    
    utterance.onstart = () => {
      setIsPlaying(true);
      onPlay?.();
    };
    
    utterance.onend = () => {
      setIsPlaying(false);
      onEnd?.();
    };
    
    utterance.onpause = () => {
      setIsPlaying(false);
      onPause?.();
    };
    
    window.speechSynthesis.speak(utterance);
  };

  const pause = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.pause();
      setIsPlaying(false);
    }
  };

  const resume = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.resume();
      setIsPlaying(true);
    }
  };

  const toggle = () => {
    if (isPlaying) {
      pause();
    } else if (window.speechSynthesis?.paused) {
      resume();
    } else {
      speak();
    }
  };

  if (!isSupported) {
    return null;
  }

  return (
    <button
      onClick={toggle}
      className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-full 
                 hover:bg-accent/90 transition-all active:scale-95"
    >
      {isPlaying ? (
        <Pause className="w-5 h-5" />
      ) : (
        <Play className="w-5 h-5" />
      )}
      <Volume2 className="w-4 h-4" />
    </button>
  );
}
