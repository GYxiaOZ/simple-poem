# 婴幼儿古诗词学习网站 - 实施计划

## 项目目标
创建一个基于 React + Vite 的单页应用，为0-6岁婴幼儿提供古诗词学习功能，支持分年龄段学习、语音朗读、学习进度追踪和暗黑模式。

## 技术栈
- React 18 + Vite
- React Router v6
- Tailwind CSS
- Framer Motion（动画）
- Lucide React（图标）
- Web Speech API（语音）

---

## 任务列表

### 任务1：项目初始化
**文件：**
- 创建：`package.json`
- 创建：`vite.config.js`
- 创建：`index.html`
- 创建：`src/main.jsx`
- 创建：`src/App.jsx`
- 创建：`tailwind.config.js`
- 创建：`postcss.config.js`
- 创建：`src/index.css`

**步骤：**
1. 使用 `npm create vite@latest . -- --template react` 初始化项目
2. 安装依赖：`npm install react-router-dom framer-motion lucide-react`
3. 安装开发依赖：`npm install -D tailwindcss postcss autoprefixer`
4. 初始化 Tailwind：`npx tailwindcss init -p`
5. 配置 Tailwind 内容路径
6. 配置 CSS Variables 主题系统
7. 运行 `npm run dev` 验证项目启动成功
8. 提交：`git add . && git commit -m "chore: initialize react project with vite and tailwind"`

---

### 任务2：创建数据层 - 诗词数据和类型定义
**文件：**
- 创建：`src/data/poems.json`
- 创建：`src/types/index.ts`

**步骤：**
1. 创建 TypeScript 类型定义（Poem, UserData, Settings）
2. 创建诗词数据 JSON 文件，包含3个阶段共50首诗
   - 0-2岁：15首
   - 2-4岁：18首
   - 4-6岁：17首
3. 每首诗包含：id, stage, title, author, dynasty, content, pinyin, annotations, translation, appreciation
4. 验证 JSON 格式正确
5. 提交：`git commit -m "feat: add poem data and type definitions"`

---

### 任务3：实现本地存储 Hook
**文件：**
- 创建：`src/hooks/useLocalStorage.js`
- 创建：`src/hooks/usePoemProgress.js`

**步骤：**
1. 实现 `useLocalStorage(key, initialValue)` Hook
   - 支持 SSR（检查 window 存在）
   - 返回 [value, setValue]
   - 数据自动序列化/反序列化
2. 实现 `usePoemProgress()` Hook
   - 获取/更新阅读次数
   - 添加/移除收藏
   - 获取学习统计
3. 编写测试验证 Hook 行为（可使用 React Testing Library）
4. 提交：`git commit -m "feat: add localStorage hooks for data persistence"`

---

### 任务4：实现主题系统（亮色/暗黑模式）
**文件：**
- 修改：`src/index.css`
- 创建：`src/contexts/ThemeContext.jsx`
- 创建：`src/hooks/useTheme.js`

**步骤：**
1. 在 CSS 中定义 `:root` 亮色变量和 `[data-theme="dark"]` 暗黑变量
2. 创建 ThemeContext
   - 支持 'light' | 'dark' | 'system' 三种模式
   - 默认 'system'，监听 `prefers-color-scheme`
   - 提供 toggleTheme 方法
3. 创建 useTheme Hook 包装 Context
4. 在 App 组件外层包裹 ThemeProvider
5. 测试主题切换功能
6. 提交：`git commit -m "feat: implement theme system with dark mode support"`

---

### 任务5：创建可复用组件
**文件：**
- 创建：`src/components/PinyinText.jsx` - 带拼音的文字组件
- 创建：`src/components/PoemCard.jsx` - 诗词卡片
- 创建：`src/components/TTSPlayer.jsx` - 语音播放控制器
- 创建：`src/components/AnnotationPanel.jsx` - 底部注释面板
- 创建：`src/components/PinyinToggle.jsx` - 拼音开关

**步骤（以 PinyinText 为例）：**
1. 编写 PinyinText 组件
   - Props: content（诗句数组）, pinyin（拼音数组）, showPinyin（是否显示）
   - 渲染每句诗，字上方显示拼音
   - 点击字词触发 onWordClick 回调
2. 使用 Storybook 或简单测试页面验证组件
3. 重复上述步骤完成其他组件
4. 提交：`git commit -m "feat: add reusable UI components"`

---

### 任务6：实现 TTS 语音功能
**文件：**
- 创建：`src/hooks/useTTS.js`

**步骤：**
1. 创建 useTTS Hook
   - 检查浏览器支持 `speechSynthesis`
   - 获取中文语音列表
   - 提供 speak(text, options) 方法
   - 支持暂停、继续、停止
   - 可调节语速（rate: 0.6 - 1.2）
2. 创建 TTS 控制 UI 组件
3. 测试语音播放功能
4. 提交：`git commit -m "feat: implement text-to-speech functionality"`

---

### 任务7：实现阶段选择页面
**文件：**
- 创建：`src/pages/StageSelectPage.jsx`
- 创建：`src/pages/StageSelectPage.css`

**步骤：**
1. 创建 StageSelectPage 组件
   - 展示3个年龄段卡片（0-2岁/2-4岁/4-6岁）
   - 每个卡片包含图标、标题、描述
   - 点击设置 currentStage 并导航到列表页
   - 底部显示"继续学习"按钮（如有学习记录）
2. 添加进入动画（Framer Motion）
3. 配置路由 `/`
4. 测试页面功能和导航
5. 提交：`git commit -m "feat: implement stage selection page"`

---

### 任务8：实现诗词列表页面
**文件：**
- 创建：`src/pages/PoemListPage.jsx`

**步骤：**
1. 创建 PoemListPage 组件
   - 顶部导航：返回按钮、当前阶段标签、设置按钮
   - 筛选栏：全部 | 已学习 | 收藏
   - 诗词卡片网格布局
   - 每张卡片显示：标题、作者、预览、收藏状态、已读次数
2. 实现筛选逻辑
3. 添加空状态提示
4. 添加页面过渡动画
5. 配置路由 `/list`
6. 测试列表展示和筛选功能
7. 提交：`git commit -m "feat: implement poem list page with filtering"`

---

### 任务9：实现诗词详情页面
**文件：**
- 创建：`src/pages/PoemDetailPage.jsx`
- 创建：`src/pages/PoemDetailPage.css`

**步骤：**
1. 创建 PoemDetailPage 组件
   - 从 URL 参数获取 poem id
   - 查找对应诗词数据
   - 未找到时显示错误/返回
   - 顶部：返回、收藏按钮、播放控制
   - 主体：标题、作者、带拼音的诗文
   - 点击字词打开注释面板
   - 底部：译文、赏析
2. 实现收藏切换功能
3. 集成 TTS 播放
4. 记录阅读进度
5. 配置路由 `/poem/:id`
6. 测试页面完整功能
7. 提交：`git commit -m "feat: implement poem detail page with annotations"`

---

### 任务10：实现设置功能
**文件：**
- 创建：`src/components/SettingsPanel.jsx`
- 创建：`src/contexts/SettingsContext.jsx`

**步骤：**
1. 创建 SettingsContext
   - 管理 showPinyin、theme 等设置
   - 自动持久化到 localStorage
2. 创建 SettingsPanel 组件
   - 拼音显示开关
   - 主题选择（亮色/暗黑/跟随系统）
   - 语速调节滑块
3. 在列表页和详情页添加设置入口
4. 测试设置持久化
5. 提交：`git commit -m "feat: add settings panel with persistence"`

---

### 任务11：优化动画和过渡效果
**文件：**
- 修改：`src/App.jsx`
- 创建：`src/components/PageTransition.jsx`

**步骤：**
1. 创建 PageTransition 包装组件
   - 使用 Framer Motion AnimatePresence
   - 实现页面间淡入淡出过渡
2. 为卡片添加悬停效果
3. 为按钮添加点击反馈
4. 为收藏按钮添加心形动画
5. 测试所有动画流畅性
6. 提交：`git commit -m "feat: add page transitions and micro-interactions"`

---

### 任务12：构建和部署准备
**文件：**
- 修改：`vite.config.js`
- 创建：`.github/workflows/deploy.yml`（可选）

**步骤：**
1. 配置 Vite 构建选项
   - 输出目录 dist
   - 资源路径配置
2. 运行生产构建：`npm run build`
3. 验证构建输出
4. 本地预览构建结果：`npm run preview`
5. 修复任何构建警告
6. 提交：`git commit -m "chore: configure build and deployment"`

---

## 项目目录结构

```
src/
├── components/          # 可复用组件
│   ├── PinyinText.jsx
│   ├── PoemCard.jsx
│   ├── TTSPlayer.jsx
│   ├── AnnotationPanel.jsx
│   ├── PinyinToggle.jsx
│   ├── SettingsPanel.jsx
│   └── PageTransition.jsx
├── pages/              # 页面组件
│   ├── StageSelectPage.jsx
│   ├── PoemListPage.jsx
│   └── PoemDetailPage.jsx
├── hooks/              # 自定义 Hooks
│   ├── useLocalStorage.js
│   ├── usePoemProgress.js
│   ├── useTheme.js
│   └── useTTS.js
├── contexts/           # React Context
│   ├── ThemeContext.jsx
│   └── SettingsContext.jsx
├── data/               # 静态数据
│   └── poems.json
├── types/              # TypeScript 类型
│   └── index.ts
├── utils/              # 工具函数
│   └── helpers.js
├── App.jsx
├── main.jsx
└── index.css
```

---

## 依赖清单

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0",
    "framer-motion": "^10.16.0",
    "lucide-react": "^0.294.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@vitejs/plugin-react": "^4.2.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0",
    "tailwindcss": "^3.3.0",
    "vite": "^5.0.0"
  }
}
```

---

## 验证清单

- [ ] 项目可正常启动 (`npm run dev`)
- [ ] 三个页面可正常导航
- [ ] 50首诗词数据完整加载
- [ ] 本地存储功能正常
- [ ] 主题切换功能正常
- [ ] TTS语音播放正常
- [ ] 收藏功能正常
- [ ] 学习进度记录正常
- [ ] 响应式布局正常
- [ ] 生产构建成功
