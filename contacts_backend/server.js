// 后端服务器主文件
const express = require('express');
const cors = require('cors');
const contactController = require('./src/controller/contacts');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());

// API路由
app.get('/api/contacts', contactController.getAllContacts);
app.get('/api/contacts/:id', contactController.getContact);
app.post('/api/contacts', contactController.addContact);
app.put('/api/contacts/:id', contactController.updateContact);
app.delete('/api/contacts/:id', contactController.deleteContact);

// 健康检查端点
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok', message: '服务器运行正常' });
});

// 启动服务器
app.listen(PORT, () => {
    console.log(`服务器运行在 http://localhost:${PORT}`);
    console.log(`健康检查: http://localhost:${PORT}/health`);
    console.log(`API文档: http://localhost:${PORT}/api/contacts`);
});

module.exports = app;