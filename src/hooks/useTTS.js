import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * TTS 语音合成 Hook
 * @param {Object} options
 * @param {number} options.defaultRate - 默认语速 (0.5 - 1.5)
 * @returns {Object} TTS 控制方法
 */
export function useTTS({ defaultRate = 0.8 } = {}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const [currentText, setCurrentText] = useState('');
  const [rate, setRate] = useState(defaultRate);
  const [currentLine, setCurrentLine] = useState(-1);
  
  const utteranceRef = useRef(null);

  // 检查浏览器支持
  useEffect(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      setIsSupported(false);
      return;
    }

    // 解决 Chrome 中 speechSynthesis 被暂停的问题
    const resumeInterval = setInterval(() => {
      if (window.speechSynthesis && !isPlaying) {
        window.speechSynthesis.resume();
      }
    }, 10000);

    return () => clearInterval(resumeInterval);
  }, [isPlaying]);

  /**
   * 朗读文本
   * @param {string} text - 要朗读的文本
   * @param {Object} options
   * @param {number} options.lineIndex - 当前行索引（用于高亮）
   * @param {Function} options.onLineChange - 行变化回调
   */
  const speak = useCallback((text, options = {}) => {
    if (!window.speechSynthesis) return;

    // 停止当前播放
    stop();

    const { lineIndex = -1, onLineChange } = options;
    
    setCurrentText(text);
    setCurrentLine(lineIndex);

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = rate;
    utterance.pitch = 1;

    utterance.onstart = () => {
      setIsPlaying(true);
      setIsPaused(false);
    };

    utterance.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
      setCurrentLine(-1);
    };

    utterance.onpause = () => {
      setIsPaused(true);
    };

    utterance.onresume = () => {
      setIsPaused(false);
    };

    utterance.onerror = (event) => {
      console.error('TTS Error:', event);
      setIsPlaying(false);
      setIsPaused(false);
    };

    // 尝试获取中文语音
    const voices = window.speechSynthesis.getVoices();
    const zhVoice = voices.find(v => v.lang.includes('zh') || v.lang.includes('CN'));
    if (zhVoice) {
      utterance.voice = zhVoice;
    }

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, [rate]);

  /**
   * 朗读多行文本
   * @param {string[]} lines - 文本数组
   * @param {number} startIndex - 开始索引
   */
  const speakLines = useCallback((lines, startIndex = 0) => {
    if (!lines || lines.length === 0) return;

    const text = lines.join('，');
    speak(text, { lineIndex: startIndex });
  }, [speak]);

  /**
   * 暂停播放
   */
  const pause = useCallback(() => {
    if (window.speechSynthesis && isPlaying) {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  }, [isPlaying]);

  /**
   * 继续播放
   */
  const resume = useCallback(() => {
    if (window.speechSynthesis && isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    }
  }, [isPaused]);

  /**
   * 停止播放
   */
  const stop = useCallback(() => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      setIsPaused(false);
      setCurrentLine(-1);
    }
  }, []);

  /**
   * 切换播放/暂停
   */
  const toggle = useCallback((text) => {
    if (isPlaying) {
      if (isPaused) {
        resume();
      } else {
        pause();
      }
    } else {
      speak(text);
    }
  }, [isPlaying, isPaused, pause, resume, speak]);

  /**
   * 设置语速
   * @param {number} newRate - 新语速 (0.5 - 1.5)
   */
  const changeRate = useCallback((newRate) => {
    const clampedRate = Math.max(0.5, Math.min(1.5, newRate));
    setRate(clampedRate);
  }, []);

  return {
    // 状态
    isPlaying,
    isPaused,
    isSupported,
    currentText,
    rate,
    currentLine,
    
    // 控制方法
    speak,
    speakLines,
    pause,
    resume,
    stop,
    toggle,
    changeRate,
  };
}
