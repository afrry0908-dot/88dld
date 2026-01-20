const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// 中间件
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// 简单内存存储留言
let messages = [];

// 获取留言列表
app.get('/api/messages', (req, res) => {
    res.json(messages);
});

// 添加留言
app.post('/api/messages', (req, res) => {
    const { name, content } = req.body;
    if (!name || !content) {
        return res.status(400).json({ error: '请填写昵称和留言内容' });
    }

    const message = {
        id: Date.now(),
        name,
        content,
        time: new Date().toLocaleString()
    };

    messages.push(message);
    res.json(message);
});

// 启动服务
app.listen(PORT, () => {
    console.log(`留言板服务器运行在 http://localhost:${PORT}`);
});
