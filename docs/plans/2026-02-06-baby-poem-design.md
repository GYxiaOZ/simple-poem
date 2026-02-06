# 婴幼儿古诗词学习网站 - 设计文档

## 项目概述

一个专为0-6岁婴幼儿设计的古诗词学习网站，由家长操作，支持分年龄段学习唐诗三百首精选内容。

---

## 目标

1. 为婴幼儿提供适龄的古诗词启蒙学习内容
2. 支持AI语音朗读（内置TTS），帮助感知韵律
3. 记录学习进度和收藏，便于家长管理
4. 提供字词注释，帮助家长讲解难点
5. 支持亮色/暗黑模式，护眼舒适

---

## 架构

### 应用架构
- **类型**: 单页应用(SPA)
- **路由**: 3个核心页面
  - `/` - 阶段选择首页
  - `/list` - 诗词列表页
  - `/poem/:id` - 诗词详情页

### 技术栈
- **框架**: React 18 + Vite
- **路由**: React Router v6
- **状态管理**: React Context + useReducer
- **样式**: Tailwind CSS + CSS Variables（主题切换）
- **存储**: localStorage
- **语音**: Web Speech API (SpeechSynthesis)
- **图标**: Lucide React
- **动画**: Framer Motion

---

## 数据模型

### 诗词数据结构
```typescript
interface Poem {
  id: string;                    // 唯一标识
  stage: '0-2' | '2-4' | '4-6'; // 年龄段
  title: string;                 // 诗名
  author: string;                // 作者
  dynasty: string;               // 朝代
  content: string[];             // 诗句数组（每句一行）
  pinyin: string[][];            // 拼音（与content对应）
  annotations: Record<string, string>; // 字词注释
  translation: string;           // 现代译文
  appreciation: string;          // 赏析
  difficulty: number;            // 难度等级 1-3
}
```

### 用户数据结构
```typescript
interface UserData {
  progress: Record<string, {
    readCount: number;
    lastRead: string;
  }>;
  favorites: string[];
  settings: {
    showPinyin: boolean;
    currentStage: '0-2' | '2-4' | '4-6';
    theme: 'light' | 'dark' | 'system';
  };
}
```

---

## 页面设计

### 1. 阶段选择首页 (/)
- 居中展示3个年龄段卡片
- 每个卡片：图标 + 年龄段 + 简短描述
- 底部：上次学习快捷入口（如有）

### 2. 诗词列表页 (/list)
- 顶部导航：返回 + 阶段标签 + 设置
- 筛选栏：全部 | 已学习 | 收藏
- 诗词卡片网格：标题、作者、预览、收藏状态、已读次数

### 3. 诗词详情页 (/poem/:id)
- 顶部：返回、收藏、播放控制
- 主体：大字展示 + 拼音（可开关）
- 交互：点击字词 → 底部注释面板
- 底部：译文、赏析

---

## 视觉设计

### 色彩系统
```css
/* 亮色模式 */
--bg-primary: #FFFDF5;
--bg-card: #FFFFFF;
--text-primary: #333333;
--text-secondary: #666666;
--accent: #FFB347;
--accent-green: #90EE90;

/* 暗黑模式 */
--bg-primary: #1A1A2E;
--bg-card: #252540;
--text-primary: #E8E8E8;
--text-secondary: #A0A0A0;
```

### 字体
- 诗词正文：楷体/宋体（系统字体）
- 拼音：系统默认无衬线
- UI文字：系统默认无衬线

---

## 内容规划

### 0-2岁（15首）
咏鹅、静夜思、春晓、悯农、登鹳雀楼、相思、江雪、鹿柴、鸟鸣涧、风、寻隐者不遇、八阵图、绝句(两个黄鹂)、池上、夜宿山寺

### 2-4岁（18首）
望庐山瀑布、早发白帝城、黄鹤楼送孟浩然、望天门山、独坐敬亭山、别董大、绝句(迟日江山)、江畔独步寻花、枫桥夜泊、山行、清明、江南春、嫦娥、夜雨寄北、出塞、芙蓉楼送辛渐、滁州西涧、竹里馆

### 4-6岁（17首）
送元二使安西、九月九日忆山东兄弟、使至塞上、过故人庄、春夜喜雨、闻官军收河南河北、望月怀远、凉州词(王翰)、凉州词(王之涣)、游子吟、题都城南庄、乌衣巷、赋得古原草送别、钱塘湖春行、观刈麦、琵琶行(节选)、石壕吏

**总计：50首精选唐诗**

---

## 交互设计

### 主题切换
- 默认跟随系统 `prefers-color-scheme`
- 支持手动切换（设置面板）
- 过渡动画 300ms

### 拼音切换
- 开关控制显隐
- 默认显示
- 设置持久化

### 语音播放
- 点击播放整首诗
- 播放时对应句子高亮
- 可调节语速（0.6x - 1.2x）

### 注释面板
- 点击字词触发
- 底部滑出面板
- 显示该字词的注释解释
- 点击遮罩或关闭按钮收起

---

## 存储策略

### localStorage Keys
- `baby-poem-progress` - 学习进度
- `baby-poem-favorites` - 收藏列表
- `baby-poem-settings` - 用户设置

### 数据初始化
- 首次访问创建默认设置
- 诗词数据静态存储在 JSON 文件中

---

## 无障碍考虑

- 触摸目标最小 44px
- 高对比度文字（符合 WCAG AA）
- 语义化 HTML 标签
- 键盘导航支持
