import { ThemeProvider } from './contexts';
import { ThemeToggle } from './components/ThemeToggle';
import './index.css';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-theme-primary">
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-theme-primary">
              婴幼儿古诗词学习
            </h1>
            <ThemeToggle />
          </div>
          
          <div className="bg-theme-card rounded-lg p-6 shadow-lg border border-theme">
            <p className="text-theme-secondary mb-2">主题切换测试区域</p>
            <p className="text-theme-muted">点击右上角按钮切换主题</p>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
