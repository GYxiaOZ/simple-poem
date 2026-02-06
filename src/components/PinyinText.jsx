import React from 'react';

/**
 * 带拼音标注的文字组件
 * @param {Object} props
 * @param {string[]} props.content - 诗句数组
 * @param {string[][]} props.pinyin - 拼音数组（与content对应）
 * @param {boolean} props.showPinyin - 是否显示拼音
 * @param {Function} props.onWordClick - 点击字词的回调 (word) => void
 * @param {Record<string, string>} props.annotations - 注释数据，用于判断哪些字可点击
 */
export function PinyinText({ content, pinyin, showPinyin = true, onWordClick, annotations = {} }) {
  // 判断字是否有注释
  const hasAnnotation = (char) => {
    return annotations && annotations[char];
  };

  return (
    <div className="space-y-4">
      {content.map((line, lineIndex) => (
        <div key={lineIndex} className="flex flex-wrap justify-center gap-1">
          {line.split('').map((char, charIndex) => {
            const pinyinText = pinyin[lineIndex]?.[charIndex];
            const isChinese = /[\u4e00-\u9fa5]/.test(char);
            const isClickable = isChinese && hasAnnotation(char);
            
            return (
              <div
                key={`${lineIndex}-${charIndex}`}
                className={`flex flex-col items-center ${
                  isClickable 
                    ? 'cursor-pointer group' 
                    : ''
                }`}
                onClick={() => isClickable && onWordClick?.(char)}
              >
                {showPinyin && pinyinText && (
                  <span className="text-xs text-text-secondary h-5 leading-5">
                    {pinyinText}
                  </span>
                )}
                <span 
                  className={`text-2xl font-serif min-w-[1.5em] text-center relative py-1 px-0.5 rounded transition-all duration-200 ${
                    isClickable 
                      ? 'text-accent border-b-2 border-accent/50 group-hover:bg-accent/10 group-hover:border-accent' 
                      : 'text-text-primary'
                  }`}
                >
                  {char}
                  {/* 小圆点标识 */}
                  {isClickable && (
                    <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-accent rounded-full" />
                  )}
                </span>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
