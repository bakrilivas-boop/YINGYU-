# 期末英语冲刺台

一个面向大学英语期末复习的静态网页小工具。它可以直接部署到 GitHub Pages，也可以本地打开使用。

访问地址部署后通常是：

https://bakrilivas-boop.github.io/YINGYU-/

## 功能

- AWL 学术核心词库：内置 60 个高频学术词，覆盖词义、词族、搭配和例句。
- 刷题模式：支持词义选择、语境填空、10 题冲刺。
- 错题本：答错自动记录，后续优先回刷。
- 在线增强：联网时从公开 API 补充英文释义、相关词和例句。
- 发音练习：使用浏览器内置语音合成读单词。
- 移动端适配：手机和桌面都能直接刷。

## 文件

- `index.html`：主页面
- `styles.css`：界面样式
- `app.js`：词库、刷题逻辑、错题本和在线增强
- `assets/english-finals-hero.webp`：压缩后的首页主视觉
- `assets/english-finals-hero.png`：主视觉兜底原图
- `assets/app-icon.png`：站点图标
- `assets/lucide.min.js`：本地化图标库
- `references/wiki/english_finals.md`：复习知识边界和速记表
- `references/quiz_bank.json`：本地锁定题库样例
- `.github/workflows/pages.yml`：GitHub Pages 自动部署

## 资料来源

- Academic Word List: https://www.wgtn.ac.nz/lals/resources/academicwordlist
- Datamuse API: https://www.datamuse.com/api/
- Free Dictionary API: https://dictionaryapi.dev/
- Tatoeba API: https://api.tatoeba.org/

内置词库以 AWL Sublist 1 为核心，中文释义、搭配提示和本地例句为复习用途整理。本项目没有复制商业真题；题目由本地词库生成。

## 隐私

错题、正确率、在线查询缓存只保存在当前浏览器的 `localStorage` 中，不会上传到服务器。

## 部署

推送到 GitHub 仓库 `main` 分支后，GitHub Actions 会自动发布到 Pages。

如果仓库没有自动开启 Pages，可以在 GitHub 仓库设置里进入 `Settings -> Pages`，将发布来源设为 `GitHub Actions`。

## 生成图说明

首页图使用内置 `image_gen` 工具生成，主题为大学英语期末复习桌面：电脑学习面板、词卡、笔记、耳机、晨光、无品牌、无水印、无可读文字。
