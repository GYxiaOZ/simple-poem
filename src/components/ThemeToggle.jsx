import { useTheme } from '../hooks';
import { Sun, Moon, Monitor } from 'lucide-react';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  const getIcon = () => {
    switch (theme) {
      case 'light':
        return <Sun className="w-5 h-5" />;
      case 'dark':
        return <Moon className="w-5 h-5" />;
      case 'system':
        return <Monitor className="w-5 h-5" />;
      default:
        return <Sun className="w-5 h-5" />;
    }
  };

  const getLabel = () => {
    switch (theme) {
      case 'light':
        return '亮色';
      case 'dark':
        return '暗黑';
      case 'system':
        return '跟随系统';
      default:
        return '亮色';
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-theme-card hover:bg-theme-hover transition-colors border border-theme"
      title={`当前主题: ${getLabel()} (点击切换)`}
    >
      <span className="text-theme-primary">{getIcon()}</span>
      <span className="text-sm text-theme-secondary">{getLabel()}</span>
    </button>
  );
}
