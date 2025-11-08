# 通讯录管理系统后端

## 项目简介
这是一个基于Node.js和Express框架开发的通讯录管理系统后端API，提供联系人的增删改查功能。

## 技术栈
- Node.js
- Express.js
- CORS

## 项目结构
```
contacts_backend/
├── src/
│   └── controller/
│       └── contacts.js       # 联系人控制器
├── server.js                 # 主服务器文件
├── package.json              # 项目配置文件
├── README.md                 # 项目说明
└── codestyle.md              # 代码规范
```

## API接口

### 获取所有联系人
- **URL**: `/api/contacts`
- **方法**: `GET`
- **成功响应**: `200 OK`
- **响应格式**: `[{"id": 1, "name": "张三", "phone": "13800138000"}]`

### 获取单个联系人
- **URL**: `/api/contacts/:id`
- **方法**: `GET`
- **成功响应**: `200 OK`
- **响应格式**: `{"id": 1, "name": "张三", "phone": "13800138000"}`
- **失败响应**: `404 Not Found`

### 添加联系人
- **URL**: `/api/contacts`
- **方法**: `POST`
- **请求体**: `{"name": "张三", "phone": "13800138000"}`
- **成功响应**: `201 Created`
- **失败响应**: `400 Bad Request`

### 更新联系人
- **URL**: `/api/contacts/:id`
- **方法**: `PUT`
- **请求体**: `{"name": "张三", "phone": "13900139000"}`
- **成功响应**: `200 OK`
- **失败响应**: `400 Bad Request` 或 `404 Not Found`

### 删除联系人
- **URL**: `/api/contacts/:id`
- **方法**: `DELETE`
- **成功响应**: `200 OK`
- **失败响应**: `404 Not Found`

## 安装和运行

### 1. 安装依赖
```bash
npm install
```

### 2. 启动服务器
```bash
npm start
```

### 3. 开发模式启动（支持热重载）
```bash
npm run dev
```

### 4. 检查服务器状态
访问 http://localhost:3000/health 检查服务器是否正常运行

## 环境变量
- `PORT`: 服务器端口，默认为3000

## 注意事项
- 本项目使用内存存储联系人数据，服务器重启后数据会丢失
- 手机号码验证要求符合中国大陆手机号格式（11位数字，以1开头）
- 支持CORS跨域请求，便于前端项目调用