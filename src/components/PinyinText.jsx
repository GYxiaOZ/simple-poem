import React from 'react';

/**
 * 带拼音标注的文字组件
 * @param {Object} props
 * @param {string[]} props.content - 诗句数组
 * @param {string[][]} props.pinyin - 拼音数组（与content对应）
 * @param {boolean} props.showPinyin - 是否显示拼音
 * @param {Function} props.onWordClick - 点击字词的回调 (word) => void
 */
export function PinyinText({ content, pinyin, showPinyin = true, onWordClick }) {
  return (
    <div className="space-y-4">
      {content.map((line, lineIndex) => (
        <div key={lineIndex} className="flex flex-wrap justify-center gap-1">
          {line.split('').map((char, charIndex) => {
            const pinyinText = pinyin[lineIndex]?.[charIndex];
            const isClickable = onWordClick && /[\u4e00-\u9fa5]/.test(char);
            
            return (
              <div
                key={`${lineIndex}-${charIndex}`}
                className={`flex flex-col items-center ${
                  isClickable ? 'cursor-pointer hover:bg-accent/10 rounded' : ''
                }`}
                onClick={() => isClickable && onWordClick(char)}
              >
                {showPinyin && pinyinText && (
                  <span className="text-xs text-text-secondary h-5 leading-5">
                    {pinyinText}
                  </span>
                )}
                <span className="text-2xl font-serif text-text-primary min-w-[1.5em] text-center">
                  {char}
                </span>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
