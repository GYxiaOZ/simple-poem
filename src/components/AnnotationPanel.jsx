import React from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * 底部注释滑出面板
 * @param {Object} props
 * @param {boolean} props.isOpen - 是否打开
 * @param {string} props.word - 选中的字词
 * @param {string} props.annotation - 注释内容
 * @param {Function} props.onClose - 关闭回调
 */
export function AnnotationPanel({ isOpen, word, annotation, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* 遮罩层 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
          />
          
          {/* 底部面板 */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 bg-bg-card rounded-t-3xl p-6 z-50 
                       shadow-lg border-t border-text-secondary/10"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-3xl font-serif text-accent mr-3">{word}</span>
                <span className="text-sm text-text-secondary">注释</span>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-text-secondary/10 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-text-secondary" />
              </button>
            </div>
            
            <p className="text-text-primary text-lg leading-relaxed">{annotation}</p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
