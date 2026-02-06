/**
 * @typedef {Object} Poem
 * @property {string} id - 唯一标识
 * @property {'0-2'|'2-4'|'4-6'} stage - 年龄段
 * @property {string} title - 诗名
 * @property {string} author - 作者
 * @property {string} dynasty - 朝代
 * @property {string[]} content - 诗句数组
 * @property {string[][]} pinyin - 拼音（与content对应）
 * @property {Record<string,string>} annotations - 字词注释
 * @property {string} translation - 现代译文
 * @property {string} appreciation - 赏析
 * @property {number} difficulty - 难度等级 1-3
 */

/**
 * @typedef {Object} UserProgress
 * @property {number} readCount - 阅读次数
 * @property {string} lastRead - 最后阅读时间 ISO字符串
 */

/**
 * @typedef {Object} UserSettings
 * @property {boolean} showPinyin - 是否显示拼音
 * @property {'0-2'|'2-4'|'4-6'} currentStage - 当前阶段
 * @property {'light'|'dark'|'system'} theme - 主题模式
 */

/**
 * @typedef {Object} UserData
 * @property {Record<string, UserProgress>} progress - 学习进度
 * @property {string[]} favorites - 收藏列表
 * @property {UserSettings} settings - 用户设置
 */

export {};
