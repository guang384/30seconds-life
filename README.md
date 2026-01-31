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
- ✅ 分享功能（微博、QQ、微信）
- ✅ 响应式设计

## 📤 分享配置

支持分享到微博、QQ、微信。如需添加其他平台，修改 `src/app/result/page.tsx` 中的分享链接：

```typescript
// 微博分享
window.open(`https://service.weibo.com/share/share.php?url=${url}&title=${text}`, '_blank');

// QQ分享  
window.open(`https://connect.qq.com/widget/shareqq/index.html?url=${url}&title=${text}`, '_blank');

// 微信分享（跳转微信开放平台）
window.open(`https://wx.qq.com/cgi-bin/mmwebwx-bin/webwxcheckurl?requrl=${url}`, '_blank');
```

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

### 服务器部署

```bash
# 1. 安装 Node.js (使用 nvm)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 20
nvm use 20

# 2. 安装依赖
pnpm install

# 3. 构建
pnpm build

# 4. 启动
pnpm start

# 5. 使用 PM2 管理进程（可选）
pm2 start npm --name "30s-life" -- run start
```

**注意事项：**
- 确保服务器开放 3000 端口
- 配置 Nginx 反向代理（可选，用于域名访问）
- 配置 `DASHSCOPE_API_KEY` 环境变量用于 AI 故事生成

## 📄 许可证

MIT
