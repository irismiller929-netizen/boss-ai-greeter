# boss-ai-greeter
Chrome插件，可以读取 Boss 直聘职位 JD，结合个人背景，调用大模型生成个性化打招呼话术。

## 功能
- 提取当前职位 JD
- 结合本地简历/项目背景生成话术
- 支持 DeepSeek / 智谱 GLM
- 一键填入聊天输入框
- API Key 和简历数据仅保存在本地浏览器

## 技术栈
- Chrome Extension Manifest V3
- JavaScript
- DeepSeek / GLM API

## 安装
1. 克隆仓库
2. Chrome 打开 `chrome://extensions/`
3. 开启开发者模式
4. 加载已解压的扩展程序，选择项目文件夹

## 使用
1. 点击扩展图标，配置模型、API Key、个人背景
2. 打开 Boss 职位详情页
3. 点击右下角「AI 打招呼」
4. 自动生成并填入输入框

## 注意
- API Key 仅保存在本机 chrome.storage.local
- 页面选择器可能随 Boss 改版变动，需按实际情况调整
