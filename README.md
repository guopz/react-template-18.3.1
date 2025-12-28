# React + TypeScript + Vite

## 关键版本信息

```js
"react": "^18.3.1",
"react-dom": "^18.3.1",
"react-router-dom": "^7.11.0",
"typescript": "~5.9.3",
"@reduxjs/toolkit": "^2.11.2",
"vite": "^7.2.4"
"antd": "^5.27.4",
```

## 目录结构

```js
src/
├── services/      # API 接口配置
├── components/    # 公共组件
├── pages/         # 页面组件
├── stores/        # Redux 状态管理
├── router/        # 路由配置
├── hooks/         # 自定义 Hooks
├── utils/         # 工具函数
├── types/         # TypeScript 类型定义
├── assets/        # 静态资源
└── App.tsx
```

## 开发日常

```js
// 启动开发服务器
npm run dev

// 开发完成后，检查代码
npm run lint
npm run type-check

// 自动修复和格式化
npm run lint:fix
npm run format

// 提交代码
git add .
git commit -m "feat: 添加新功能"

```
## 发布流程

```js
// 确保代码质量
npm run lint
npm run type-check

// 构建生产版本
npm run build

// 本地预览验证
npm run preview

// 部署到服务器
//（具体部署命令根据实际环境）

```

