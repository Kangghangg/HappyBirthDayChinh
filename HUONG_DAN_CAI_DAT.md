# 🍎 HPBDChinh — Hướng Dẫn Cài Đặt & Deploy Toàn Bộ

> Happy Birthday Chinh! 🎉 | React + Vite + Tailwind CSS + Framer Motion
> Glassmorphism · Monochromatic Green · Gen-Z Vibes · Apple-inspired

---

## 📁 CẤU TRÚC FILE HOÀN CHỈNH

```
HPBDChinh/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── CustomCursor.jsx     ← Con trỏ tùy chỉnh màu xanh lá
│   │   ├── Hero.jsx             ← Màn hình boot + Hero section
│   │   ├── AppleReveal.jsx      ← Apple product reveal + specs
│   │   ├── EnglishSection.jsx   ← Idioms + Vocab flip cards
│   │   ├── AcademicSection.jsx  ← GPA dashboard + leaderboard
│   │   ├── iOS26Card.jsx        ← iOS 26 / macOS UI mockup
│   │   ├── MessageWall.jsx      ← Birthday messages wall
│   │   └── Finale.jsx           ← Confetti + Birthday letter + Clock
│   ├── App.jsx                  ← Root component
│   ├── index.css                ← Global styles + Glassmorphism
│   └── main.jsx                 ← ReactDOM render
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## 🚀 PHẦN 1: CÀI ĐẶT DỰ ÁN (VS Code Terminal)

### Bước 1.1 — Tạo thư mục và khởi tạo Vite

Mở VS Code, mở Terminal (`Ctrl + `` ` `` ` hoặc `Cmd + `` ` `` `), chạy lần lượt:

```bash
# Tạo project Vite + React
npm create vite@latest HPBDChinh -- --template react

# Di chuyển vào thư mục project
cd HPBDChinh
```

### Bước 1.2 — Cài đặt dependencies cơ bản

```bash
# Cài tất cả dependencies từ package.json
npm install
```

### Bước 1.3 — Cài đặt Tailwind CSS

```bash
# Cài Tailwind + PostCSS + Autoprefixer
npm install -D tailwindcss postcss autoprefixer

# Khởi tạo config files Tailwind
npx tailwindcss init -p
```

### Bước 1.4 — Cài đặt Framer Motion

```bash
npm install framer-motion
```

### Bước 1.5 — Cài đặt gh-pages để deploy

```bash
npm install -D gh-pages
```

### Bước 1.6 — Xác nhận tất cả dependencies

```bash
# Kiểm tra node_modules đã có đủ chưa
npm list --depth=0
```

Output mong đợi:
```
HPBDChinh@1.0.0
├── framer-motion@11.x.x
├── react@18.x.x
└── react-dom@18.x.x
```

---

## 📝 PHẦN 2: SAO CHÉP CODE VÀO PROJECT

### Bước 2.1 — Tạo cấu trúc thư mục

```bash
mkdir -p src/components
mkdir -p public
```

### Bước 2.2 — Xóa file mặc định của Vite (không cần nữa)

```bash
# Windows (PowerShell)
Remove-Item src/App.css -ErrorAction SilentlyContinue
Remove-Item src/assets -Recurse -ErrorAction SilentlyContinue

# macOS / Linux
rm -f src/App.css
rm -rf src/assets
```

### Bước 2.3 — Copy toàn bộ code vào project

Sao chép lần lượt các file sau từ bộ code đã được cung cấp:

| File đích | Nội dung |
|-----------|----------|
| `package.json` | Dependencies + scripts |
| `vite.config.js` | Vite config + base path |
| `tailwind.config.js` | Tailwind theme mở rộng |
| `postcss.config.js` | PostCSS plugins |
| `index.html` | Entry HTML + Google Fonts |
| `src/index.css` | Global styles + Glassmorphism |
| `src/main.jsx` | ReactDOM root render |
| `src/App.jsx` | Main app |
| `src/components/CustomCursor.jsx` | Con trỏ tùy chỉnh |
| `src/components/Hero.jsx` | Hero + boot screen |
| `src/components/AppleReveal.jsx` | Apple specs reveal |
| `src/components/EnglishSection.jsx` | English idioms + vocab |
| `src/components/AcademicSection.jsx` | GPA + achievements |
| `src/components/iOS26Card.jsx` | iOS 26 mockup |
| `src/components/MessageWall.jsx` | Birthday messages |
| `src/components/Finale.jsx` | Confetti + finale |
| `public/favicon.svg` | Favicon Apple emoji |

---

## ▶️ PHẦN 3: CHẠY DỰ ÁN LOCAL

```bash
# Khởi động dev server
npm run dev
```

Mở trình duyệt → `http://localhost:5173/HPBDChinh/`

> ⚠️ **Lưu ý**: Nếu thấy trang trắng, kiểm tra `vite.config.js` đảm bảo `base: '/HPBDChinh/'`

### Kiểm tra build production:

```bash
# Build ra thư mục dist/
npm run build

# Preview bản build
npm run preview
```

---

## 🐙 PHẦN 4: ĐẨY LÊN GITHUB

### Bước 4.1 — Khởi tạo Git repository

```bash
# Khởi tạo git
git init

# Tạo file .gitignore
echo "node_modules/
dist/
.env
.DS_Store
*.log" > .gitignore
```

### Bước 4.2 — Commit lần đầu

```bash
# Stage tất cả files
git add .

# Commit với message rõ ràng
git commit -m "🎉 feat: initial HPBD Chinh website

- Hero section with Apple boot sequence animation
- Apple-style product reveal with Chinh specs
- English idioms + vocabulary flip cards
- Academic dashboard with animated GPA bars
- iOS 26 inspired UI mockup
- Birthday message wall with like button
- Confetti finale with live birthday clock
- Glassmorphism design + green monochromatic theme
- Custom cursor + scroll progress bar"
```

### Bước 4.3 — Tạo repository trên GitHub

1. Truy cập [github.com/new](https://github.com/new)
2. **Repository name**: `HPBDChinh` ← Phải khớp với `base` trong `vite.config.js`
3. **Visibility**: Public (bắt buộc để dùng GitHub Pages free)
4. **KHÔNG** tick vào "Initialize this repository" (vì đã có code rồi)
5. Click **"Create repository"**

### Bước 4.4 — Kết nối local với GitHub

```bash
# Thay YOUR_USERNAME bằng username GitHub của bạn
git remote add origin https://github.com/YOUR_USERNAME/HPBDChinh.git

# Đổi branch chính thành main
git branch -M main

# Push code lên GitHub
git push -u origin main
```

---

## 🌐 PHẦN 5: DEPLOY LÊN GITHUB PAGES

### Phương án A (Khuyên dùng) — Dùng `gh-pages` package

#### Bước 5A.1 — Thêm homepage vào package.json

Mở `package.json`, thêm dòng `"homepage"` vào đầu file:

```json
{
  "name": "hpbd-chinh",
  "homepage": "https://YOUR_USERNAME.github.io/HPBDChinh",
  ...
}
```

> ⚠️ Thay `YOUR_USERNAME` bằng username GitHub thật của bạn!

#### Bước 5A.2 — Deploy

```bash
# Lệnh này tự động: build → tạo branch gh-pages → push lên GitHub
npm run deploy
```

Chờ khoảng 2-3 phút, sau đó truy cập:
```
https://YOUR_USERNAME.github.io/HPBDChinh/
```

#### Bước 5A.3 — Bật GitHub Pages trên GitHub

1. Vào repository trên GitHub
2. Click **Settings** (tab trên cùng bên phải)
3. Sidebar trái → **Pages**
4. **Source**: `Deploy from a branch`
5. **Branch**: chọn `gh-pages` → thư mục `/ (root)`
6. Click **Save**

---

### Phương án B — Dùng GitHub Actions (Auto deploy khi push)

#### Bước 5B.1 — Tạo workflow file

```bash
mkdir -p .github/workflows
```

Tạo file `.github/workflows/deploy.yml`:

```yaml
name: Deploy HPBDChinh to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}

    steps:
      - name: 📥 Checkout code
        uses: actions/checkout@v4

      - name: 🟢 Setup Node.js 20
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: 📦 Install dependencies
        run: npm ci

      - name: 🏗️ Build project
        run: npm run build

      - name: ⚙️ Setup Pages
        uses: actions/configure-pages@v5

      - name: 📤 Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: './dist'

      - name: 🚀 Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

#### Bước 5B.2 — Enable GitHub Actions Pages

1. Vào repo → **Settings** → **Pages**
2. **Source**: chọn `GitHub Actions`
3. Push code lên → Actions tự chạy

```bash
git add .github/
git commit -m "ci: add GitHub Actions deploy workflow"
git push origin main
```

Theo dõi tiến độ deploy tại tab **Actions** trên GitHub.

---

## 🔧 PHẦN 6: TROUBLESHOOTING

### ❌ Lỗi: "Cannot find module 'framer-motion'"

```bash
npm install framer-motion --save
```

### ❌ Lỗi: Trang trắng sau khi deploy

Kiểm tra `vite.config.js`:
```js
base: '/HPBDChinh/', // Phải khớp với tên repo
```

### ❌ Lỗi: Custom cursor không hiện trên mobile

Đây là expected behavior — mobile không có mouse. Cursor chỉ hiển thị trên desktop.

### ❌ Lỗi: Google Fonts không load (offline)

Mở `index.html`, thêm `crossorigin` vào preconnect:
```html
<link rel="preconnect" href="https://fonts.googleapis.com" crossorigin />
```

### ❌ Lỗi: "gh-pages" không deploy được

```bash
# Xóa cache gh-pages và thử lại
rm -rf node_modules/.cache/gh-pages
npm run deploy
```

### ❌ Lỗi: Build failed - "Cannot read properties of undefined"

```bash
# Xóa node_modules và cài lại
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 📱 PHẦN 7: CUSTOM NHANH

### Thay đổi tên/tuổi

Tìm và thay trong các components:
- `Hero.jsx` → dòng `Turning 17 today`
- `Finale.jsx` → dòng `const birthYear = 2009`
- `AcademicSection.jsx` → `BigStat` components

### Thêm message mới vào Message Wall

Mở `src/components/MessageWall.jsx`, thêm vào mảng `MESSAGES`:

```js
{
  from: 'Tên người gửi',
  avatar: '😊',
  text: '"Nội dung tin nhắn ở đây..."',
  lang: 'VI', // hoặc 'EN'
  color: '#30d158',
},
```

### Đổi màu accent (nếu muốn theme khác)

Tìm và replace `#30d158` (xanh Apple) trong `index.css` bằng màu khác.

---

## 🎓 TECH STACK SUMMARY

| Thư viện | Phiên bản | Dùng để |
|----------|-----------|---------|
| React | ^18.3 | UI framework |
| Vite | ^5.3 | Build tool siêu nhanh |
| Tailwind CSS | ^3.4 | Utility CSS |
| Framer Motion | ^11.0 | Scroll animations |
| gh-pages | ^6.1 | Deploy GitHub Pages |

---

## 🌟 FEATURES OVERVIEW

| Section | Animation | Interactivity |
|---------|-----------|---------------|
| 🖥️ Hero | Boot sequence + particle rain + parallax scroll | — |
| 🍎 Apple Reveal | Scroll-triggered spec rows + iPhone floating | — |
| 📖 English | Idiom cards hover + Vocab flip on click | Flip cards |
| 🎓 Academic | Animated GPA bars + counter numbers | — |
| 📱 iOS 26 | Notifications dismiss + Control Center | Toggle buttons, Genmoji picker |
| 💬 Message Wall | Staggered entrance + hover lift | Like button |
| 🎉 Finale | Confetti + orbiting rings + live clock | Confetti trigger button |

---

**Made with 💚 · Happy Birthday Chinh! 🍎**
