# 🎉 Lucky Spin - Next.js

Ứng dụng quay thưởng may mắn được xây dựng với Next.js 14 (App Router), React 18, và Tailwind CSS.

## ✨ Tính năng

- 🎯 Vòng quay với 42 người tham gia
- 🏆 Chọn ngẫu nhiên 10 người trúng thưởng
- 🎊 Hiệu ứng confetti khi có người trúng
- 📊 Thống kê real-time
- 🎨 Giao diện đẹp mắt với Tailwind CSS
- 📱 Responsive trên mọi thiết bị
- ⚡ Performance tối ưu với Next.js

## 🚀 Cài đặt

### Bước 1: Clone hoặc tải project

```bash
# Nếu có git
git clone <repository-url>
cd lucky-spin-nextjs

# Hoặc giải nén file zip và cd vào folder
```

### Bước 2: Cài đặt dependencies

```bash
npm install
# hoặc
yarn install
# hoặc
pnpm install
```

### Bước 3: Chạy development server

```bash
npm run dev
# hoặc
yarn dev
# hoặc
pnpm dev
```

Mở trình duyệt và truy cập [http://localhost:3000](http://localhost:3000)

## 📁 Cấu trúc thư mục

```
lucky-spin-nextjs/
├── app/
│   ├── globals.css          # Global styles với Tailwind
│   ├── layout.jsx           # Root layout
│   └── page.jsx             # Home page
├── components/
│   └── LuckySpinWheel.jsx   # Component vòng quay chính
├── public/                  # Static assets
├── .gitignore
├── jsconfig.json            # Path aliases config
├── next.config.js           # Next.js config
├── package.json
├── postcss.config.js        # PostCSS config
├── tailwind.config.js       # Tailwind config
└── README.md
```

## 🎮 Cách sử dụng

1. **Quay thưởng**: Nhấn nút "🎯 Quay Thưởng"
2. **Xem kết quả**: Danh sách người trúng thưởng hiển thị bên phải
3. **Làm lại**: Nhấn nút "🔄 Làm Lại" để reset và chơi lại

## 🛠️ Công nghệ sử dụng

- **Next.js 14** - React framework với App Router
- **React 18** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **Canvas API** - Vẽ vòng quay

## 📝 Tùy chỉnh

### Thay đổi danh sách người tham gia

Mở file `components/LuckySpinWheel.jsx` và chỉnh sửa mảng `initialParticipants`:

```javascript
const initialParticipants = [
  "Người 1", "Người 2", "Người 3", // ... thêm tên của bạn
];
```

### Thay đổi số lượng giải thưởng

Trong file `components/LuckySpinWheel.jsx`, thay đổi:

```javascript
const maxWinners = 10; // Thay đổi số này
```

### Thay đổi màu sắc

Chỉnh sửa mảng `colors` trong component:

```javascript
const colors = [
  '#FF6B6B', '#4ECDC4', // ... thêm/sửa màu
];
```

## 🚢 Deploy lên Production

### Deploy lên Vercel (Khuyên dùng)

1. Push code lên GitHub
2. Truy cập [vercel.com](https://vercel.com)
3. Import project từ GitHub
4. Vercel sẽ tự động deploy

### Deploy lên Netlify

```bash
npm run build
# Upload folder .next lên Netlify
```

### Self-hosting

```bash
npm run build
npm run start
```

## 🐛 Troubleshooting

### Lỗi: Module not found

```bash
# Xóa node_modules và reinstall
rm -rf node_modules
npm install
```

### Lỗi: Canvas không hiển thị

- Đảm bảo trình duyệt hỗ trợ Canvas API
- Clear cache và reload trang

### Lỗi: Tailwind styles không load

```bash
# Rebuild Tailwind
npm run dev
```

## 📄 License

MIT License - Tự do sử dụng cho mọi mục đích

## 👨‍💻 Phát triển bởi

Vinh - 2024

---

**Happy Spinning! 🎉**