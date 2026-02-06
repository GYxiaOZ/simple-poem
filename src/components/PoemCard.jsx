import React from 'react';
import { Heart, BookOpen } from 'lucide-react';

/**
 * 诗词卡片组件
 * @param {Object} props
 * @param {Object} props.poem - 诗词数据
 * @param {boolean} props.isFavorite - 是否已收藏
 * @param {number} props.readCount - 阅读次数
 * @param {Function} props.onClick - 点击回调
 * @param {Function} props.onToggleFavorite - 切换收藏回调
 */
export function PoemCard({ poem, isFavorite, readCount, onClick, onToggleFavorite }) {
  const preview = poem.content.slice(0, 2).join('，') + '...';
  
  return (
    <div
      className="bg-bg-card rounded-2xl p-4 shadow-sm border border-text-secondary/10 
                 hover:shadow-md transition-all cursor-pointer active:scale-95"
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-bold text-text-primary">{poem.title}</h3>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite?.();
          }}
          className="p-1 rounded-full hover:bg-accent/20 transition-colors"
        >
          <Heart
            className={`w-5 h-5 ${
              isFavorite ? 'fill-accent text-accent' : 'text-text-secondary'
            }`}
          />
        </button>
      </div>
      
      <p className="text-sm text-text-secondary mb-2">
        {poem.dynasty} · {poem.author}
      </p>
      
      <p className="text-text-primary text-sm line-clamp-2 mb-3">{preview}</p>
      
      {readCount > 0 && (
        <div className="flex items-center gap-1 text-xs text-accent">
          <BookOpen className="w-3 h-3" />
          <span>已读 {readCount} 次</span>
        </div>
      )}
    </div>
  );
}
