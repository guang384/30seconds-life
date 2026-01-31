# 30秒人生

> 30秒内完成人生重大抉择，体验千奇百怪的结局。

## 📱 预览

| 首页 | 游戏 | 结果 | 分享 |
|------|------|------|------|
| ![首页](public/screenshot-home.png) | ![游戏](public/screenshot-game.png) | ![结果](public/screenshot-result.png) | ![分享](public/screenshot-share.png) |

## 🚀 快速开始

```bash
pnpm install
pnpm dev
```

访问 http://localhost:3000

## 📁 项目结构

```
src/
├── app/              # Next.js App Router
│   ├── page.tsx     # 首页
│   ├── game/        # 游戏页面
│   ├── result/      # 结局页面
│   └── api/         # API 路由
├── components/      # 组件
├── styles/          # 样式
├── stores/          # Zustand 状态管理
├── data/scenes/     # 场景定义
└── services/        # 服务层
```

## 🎮 核心功能

- ✅ 30秒极速选择
- ✅ 100+ 场景，500+ 结局
- ✅ AI 生成故事（通义千问）
- ✅ 金句系统
- ✅ 分享功能（微博、QQ、微信）

## 🛠️ 自定义场景

在 `src/data/scenes/` 创建文件，参考现有格式：

```typescript
const myScene: Scene = {
  id: 'myid',
  name: '场景名',
  type: 'psychology',
  steps: {
    start: {
      id: 'start',
      content: '背景描述...',
      choices: [
        { id: 'c1', text: '选项A', resultText: '结果', nextStepId: 'ending_good' },
        { id: 'c2', text: '选项B', resultText: '结果', nextStepId: 'ending_bad' },
      ],
    },
  },
  endings: {
    ending_good: { id: 'ending_good', type: 'good', goldSentence: '金句', probability: 0.3 },
    ending_bad: { id: 'ending_bad', type: 'bad', goldSentence: '金句', probability: 0.2 },
  },
};
export default myScene;
```

然后在 `src/data/scenes/index.ts` 导出。

## 🔗 分享链接

`NEXT_PUBLIC_BASE_URL=http://localhost:3000`

## 🤖 AI 故事

```bash
export DASHSCOPE_API_KEY=your-api-key
```

## 🛠️ 技术栈

Next.js 14, React 18, TypeScript, TailwindCSS, Framer Motion, Zustand

## 📱 部署

```bash
pnpm build && pnpm start
pm2 start npm --name "30s-life" -- run start
```

## 📄 许可证

MIT
