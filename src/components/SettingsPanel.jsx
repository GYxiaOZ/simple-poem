import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sun, Moon, Monitor, Type, Volume2 } from 'lucide-react';
import { useTheme, useLocalStorage } from '../hooks';

export function SettingsPanel({ isOpen, onClose }) {
  const { theme, setTheme } = useTheme();
  const [settings, setSettings] = useLocalStorage('baby-poem-settings', {
    showPinyin: true,
    theme: 'system',
  });

  const themes = [
    { id: 'light', label: '亮色', icon: Sun },
    { id: 'dark', label: '暗黑', icon: Moon },
    { id: 'system', label: '跟随系统', icon: Monitor },
  ];

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    setSettings({ ...settings, theme: newTheme });
  };

  const handlePinyinToggle = () => {
    setSettings({ ...settings, showPinyin: !settings.showPinyin });
  };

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
            className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
          />

          {/* 面板 */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-bg-card z-50 shadow-xl"
          >
            <div className="flex flex-col h-full">
              {/* 头部 */}
              <div className="flex items-center justify-between p-4 border-b border-text-secondary/10">
                <h2 className="text-xl font-bold text-text-primary">设置</h2>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-text-secondary/10 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-text-secondary" />
                </button>
              </div>

              {/* 内容 */}
              <div className="flex-1 overflow-y-auto p-4 space-y-6">
                {/* 主题设置 */}
                <div>
                  <h3 className="text-sm font-medium text-text-secondary mb-3 flex items-center gap-2">
                    <Sun className="w-4 h-4" />
                    主题模式
                  </h3>
                  <div className="grid grid-cols-3 gap-2">
                    {themes.map(({ id, label, icon: Icon }) => (
                      <button
                        key={id}
                        onClick={() => handleThemeChange(id)}
                        className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all ${
                          theme === id
                            ? 'border-accent bg-accent/10 text-accent'
                            : 'border-text-secondary/10 text-text-secondary hover:border-text-secondary/30'
                        }`}
                      >
                        <Icon className="w-6 h-6" />
                        <span className="text-xs">{label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 拼音设置 */}
                <div>
                  <h3 className="text-sm font-medium text-text-secondary mb-3 flex items-center gap-2">
                    <Type className="w-4 h-4" />
                    拼音显示
                  </h3>
                  <button
                    onClick={handlePinyinToggle}
                    className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${
                      settings.showPinyin
                        ? 'border-accent bg-accent/10'
                        : 'border-text-secondary/10'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-6 rounded-full relative transition-colors ${
                        settings.showPinyin ? 'bg-accent' : 'bg-text-secondary/30'
                      }`}>
                        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
                          settings.showPinyin ? 'left-5' : 'left-1'
                        }`} />
                      </div>
                      <span className="text-text-primary">
                        {settings.showPinyin ? '显示拼音' : '隐藏拼音'}
                      </span>
                    </div>
                  </button>
                </div>

                {/* 关于 */}
                <div className="pt-6 border-t border-text-secondary/10">
                  <h3 className="text-sm font-medium text-text-secondary mb-2">关于</h3>
                  <p className="text-xs text-text-secondary">
                    古诗启蒙 v1.0<br />
                    专为 0-6 岁婴幼儿设计的古诗词学习应用
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
