# 30秒人生

> 30秒内完成人生重大抉择，体验千奇百怪的结局。

## 📱 预览

| 首页 | 游戏 | 结果 | 分享 |
|------|------|------|------|
| ![首页](public/screenshot-home.png) | ![游戏](public/screenshot-game.png) | ![结果](public/screenshot-result.png) | ![分享](public/screenshot-share.png) |

## 🚀 快速开始

### 1. 安装依赖

```bash
pnpm install
```

### 2. 开发模式

```bash
pnpm dev
```

访问 http://localhost:3000

### 3. 构建生产版本

```bash
pnpm build
pnpm start
```

## 📁 项目结构

```
src/
├── app/                   # Next.js App Router
│   ├── page.tsx          # 首页
│   ├── game/             # 游戏页面
│   ├── result/           # 结局页面
│   └── api/              # API 路由
│       └── stats/        # 统计 API
├── components/           # 组件
├── styles/               # 全局样式
├── stores/               # 状态管理 (Zustand)
├── data/                 # 场景数据
│   └── scenes/           # 场景定义
└── services/             # 服务层
    └── stats.ts          # 统计服务
```

## 🎮 核心功能

- ✅ 极速角色扮演（30秒）
- ✅ 倒计时压力选择
- ✅ 100+ 独特场景
- ✅ 500+ 多结局系统
- ✅ AI 生成故事（通义千问）
- ✅ 金句系统
- ✅ 分享功能（微博、QQ、微信）
- ✅ 响应式设计

## 🛠️ 自定义场景

添加新场景：在 `src/data/scenes/` 创建文件，参考现有格式：

```typescript
// src/data/scenes/myscenario.ts
import { Scene } from './types';

const myScenario: Scene = {
  id: 'myscenario',
  name: '我的场景',
  type: 'psychology',
  steps: {
    start: {
      id: 'start',
      content: '故事背景...',
      choices: [
        { id: 'c1', text: '选项A', resultText: '结果A', nextStepId: 'ending_good' },
        { id: 'c2', text: '选项B', resultText: '结果B', nextStepId: 'ending_bad' },
      ],
    },
  },
  endings: {
    ending_good: { id: 'ending_good', type: 'good', goldSentence: '金句', probability: 0.3 },
    ending_bad: { id: 'ending_bad', type: 'bad', goldSentence: '金句', probability: 0.2 },
  },
};

export default myScenario;
```

然后在 `src/data/scenes/index.ts` 中导出即可。

## 📤 分享配置

分享链接域名可通过环境变量配置：

```bash
# .env
NEXT_PUBLIC_BASE_URL=http://localhost:3000  # 开发环境
NEXT_PUBLIC_BASE_URL=https://30second.life   # 生产环境
```

默认使用 `https://30second.life`。

## 🤖 AI 故事生成

配置通义千问 API：

```bash
export DASHSCOPE_API_KEY=your-api-key
```

- 模型：qwen-turbo
- 输出：约100字个性化故事
- 无 API Key 时使用 fallback 故事模板

## 🛠️ 技术栈

- Next.js 14 (App Router)
- React 18
- TypeScript
- TailwindCSS
- Framer Motion
- Zustand
- 通义千问 API

## 📱 部署

### 服务器部署

```bash
# 1. 安装 Node.js (nvm)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 20 && nvm use 20

# 2. 安装依赖
pnpm install

# 3. 构建
pnpm build

# 4. 启动
pnpm start

# 5. PM2 管理（可选）
pm2 start npm --name "30s-life" -- run start
```

**注意：**
- 开放 3000 端口
- Nginx 反向代理（可选，用于域名访问）
- 配置 `DASHSCOPE_API_KEY` 用于 AI 故事生成

## 📄 许可证

MIT
