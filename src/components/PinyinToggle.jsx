import React from 'react';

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
      className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium
                  transition-all active:scale-95 ${
        showPinyin
          ? 'bg-accent text-white'
          : 'bg-text-secondary/10 text-text-secondary'
      }`}
    >
      <span className="text-xs">拼</span>
      <span>{showPinyin ? '开' : '关'}</span>
    </button>
  );
}
