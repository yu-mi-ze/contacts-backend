// 联系人控制器
const contacts = [];
let nextId = 1;

// 获取所有联系人
exports.getAllContacts = (req, res) => {
    res.status(200).json(contacts);
};

// 获取单个联系人
exports.getContact = (req, res) => {
    const id = parseInt(req.params.id);
    const contact = contacts.find(c => c.id === id);
    
    if (!contact) {
        return res.status(404).json({ message: '联系人不存在' });
    }
    
    res.status(200).json(contact);
};

// 添加联系人
exports.addContact = (req, res) => {
    const { name, phone } = req.body;
    
    // 验证数据
    if (!name || !phone) {
        return res.status(400).json({ message: '姓名和手机号码不能为空' });
    }
    
    // 验证手机号码格式
    const phoneRegex = /^1[3-9]\d{9}$/;
    if (!phoneRegex.test(phone)) {
        return res.status(400).json({ message: '请输入有效的手机号码' });
    }
    
    // 创建新联系人
    const newContact = {
        id: nextId++,
        name: name.trim(),
        phone: phone.trim()
    };
    
    contacts.push(newContact);
    res.status(201).json(newContact);
};

// 更新联系人
exports.updateContact = (req, res) => {
    const id = parseInt(req.params.id);
    const { name, phone } = req.body;
    
    const contactIndex = contacts.findIndex(c => c.id === id);
    
    if (contactIndex === -1) {
        return res.status(404).json({ message: '联系人不存在' });
    }
    
    // 验证数据
    if (!name || !phone) {
        return res.status(400).json({ message: '姓名和手机号码不能为空' });
    }
    
    // 验证手机号码格式
    const phoneRegex = /^1[3-9]\d{9}$/;
    if (!phoneRegex.test(phone)) {
        return res.status(400).json({ message: '请输入有效的手机号码' });
    }
    
    // 更新联系人
    contacts[contactIndex] = {
        id,
        name: name.trim(),
        phone: phone.trim()
    };
    
    res.status(200).json(contacts[contactIndex]);
};

// 删除联系人
exports.deleteContact = (req, res) => {
    const id = parseInt(req.params.id);
    const contactIndex = contacts.findIndex(c => c.id === id);
    
    if (contactIndex === -1) {
        return res.status(404).json({ message: '联系人不存在' });
    }
    
    // 删除联系人
    contacts.splice(contactIndex, 1);
    res.status(200).json({ message: '删除成功' });
};