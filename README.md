# 30秒人生

> 30秒内完成人生重大抉择，体验千奇百怪的结局。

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
│   └── scenes/           # 100+ 场景定义
└── services/             # 服务层
    └── stats.ts          # 统计服务
```

## 📊 统计系统

- **CSV 日志**：记录每次完成的游戏（timestamp, sceneId, endingId）
- **JSON 聚合**：实时统计总次数、场景次数、结局次数
- **实时显示**：首页显示总游戏人数，结果页显示「人与你同感」和触发率

```
// CSV 格式
timestamp,sceneId,endingId
1735720000000,elevator,ending_perfect

// 统计结果
{"totalPlayCount":1,"sceneStats":{"elevator":1},"endingStats":{"ending_perfect":1}}
```

## 🎮 核心功能

- ✅ 极速角色扮演（30秒）
- ✅ 倒计时压力选择
- ✅ 100+ 独特场景
- ✅ 500+ 多结局系统
- ✅ AI 生成故事（通义千问）
- ✅ 金句系统
- ✅ 分享功能
- ✅ 响应式设计

## 🎭 场景分类

### 生活场景 (38个)
电梯偶遇、相亲翻车、面试翻车、相亲遇到前任、领导敬酒、偶遇陌生人、微信发错消息、地铁让座、乔迁新居、外卖送达、礼物选择、新年祝福、出租车对话、抖音关注、社交恐惧、讨好型人格...

### 心理学场景 (62个)
- **焦虑障碍**: 健康焦虑、死亡焦虑、社交恐惧、选择困难、灾难化思维
- **情绪问题**: 愤怒管理、情绪失调、反刍思维、空虚感
- **创伤相关**: PTSD、替代性创伤、情感忽视、解离体验
- **依恋关系**: 回避依恋、分离焦虑、有毒关系
- **自我认知**: 低自尊、自我认同、冒充者综合征、身体形象
- **成瘾行为**: 网瘾、冲动控制、囤积障碍
- **职场心理**: 职业倦怠、工作生活失衡、决策疲劳
- **道德困境**: 道德冲突、宽恕、信任问题
- **积极心理**: 习得性乐观、情绪智力、自我照顾

## 📊 结局分布

| 类型 | 概率 | 描述 |
|------|------|------|
| 🌟 Perfect | 8% | 最佳结局 |
| 😊 Good | 25% | 好结局 |
| 😐 Normal | 35% | 普通结局 |
| 😅 Awkward | 22% | 尴尬结局 |
| 😢 Bad | 10% | 糟糕结局 |

## 🤖 AI 故事生成

支持调用通义千问生成个性化故事：

```bash
# 配置 API Key
export DASHSCOPE_API_KEY=your-api-key
```

- 模型：qwen-turbo
- 输出：约100字的个性化故事
- Fallback：内置故事模板

## 🛠️ 技术栈

- Next.js 14 (App Router)
- React 18
- TypeScript
- TailwindCSS
- Framer Motion
- Zustand
- 通义千问 API

## 📱 部署

### Vercel（海外推荐）

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录
vercel login

# 部署
vercel --prod
```

或直接推送到 GitHub，Vercel 会自动识别并部署。

### 阿里云函数计算（国内推荐）

```bash
# 安装 Serverless Devs
npm i -g @serverless-devs/s

# 配置阿里云密钥
s config add

# 部署
s deploy
```

**注意事项：**
- 国内访问需要备案域名
- 配置 `DASHSCOPE_API_KEY` 环境变量用于 AI 故事生成

### 腾讯云 Serverless

```bash
# 安装 Serverless CLI
npm i -g serverless

# 配置密钥
serverless config credentials --provider tencent --secretId YOUR_ID --secretKey YOUR_KEY

# 部署
serverless deploy
```

## 🔧 环境变量

| 变量 | 说明 | 必需 |
|------|------|------|
| `DASHSCOPE_API_KEY` | 通义千问 API Key | 可选（无 API Key 时使用 fallback 故事） |

## 📄 许可证

MIT
