import React from 'react';
import { Type } from 'lucide-react';

/**
 * 拼音显示开关
 * @param {Object} props
 * @param {boolean} props.showPinyin - 当前状态
 * @param {Function} props.onToggle - 切换回调
 */
export function PinyinToggle({ showPinyin, onToggle }) {
  return (
    <button
      onClick={onToggle}
      title={showPinyin ? '隐藏拼音' : '显示拼音'}
      className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-bold
                  transition-all duration-200 active:scale-95 shadow-sm ${
        showPinyin
          ? 'bg-accent text-[#1a1a1a] shadow-md'
          : 'bg-bg-card text-text-secondary hover:bg-text-secondary/10'
      }`}
    >
      <Type className="w-4 h-4" />
      <span className="text-xs">{showPinyin ? '拼音开' : '拼音关'}</span>
    </button>
  );
}
