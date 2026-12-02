# Ứng Dụng Quản Lý Chi Tiêu Cá Nhân (SPEC-06)

Ứng dụng web quản lý thu chi cá nhân theo kiến trúc modular (React + Node.js/Express + SQLite), hỗ trợ theo dõi ngân sách tháng, trực quan hóa biểu đồ (Recharts) và gợi ý danh mục giao dịch bằng AI (tùy chọn).

## 1. Tính năng chính

- **Tổng quan (Dashboard):** Thống kê tổng thu nhập, tổng chi tiêu, số dư hiện tại, tiến độ ngân sách tháng, biểu đồ phân bổ chi tiêu, biểu đồ so sánh thu chi theo tháng và giao dịch gần đây.
- **Quản lý giao dịch (Transactions):** Thêm, sửa, xóa giao dịch thu/chi (đơn vị VND số nguyên), tìm kiếm theo mô tả/ghi chú, lọc theo loại, danh mục và khoảng ngày.
- **Quản lý ngân sách (Budgets):** Thiết lập hạn mức tổng tháng và hạn mức theo từng danh mục chi tiêu, cảnh báo khi sắp chạm hoặc vượt hạn mức.
- **Báo cáo (Reports):** Báo cáo tài chính chi tiết theo tháng với tỷ trọng từng danh mục.
- **Danh mục (Categories):** Quản lý danh mục thu/chi với biểu tượng và màu sắc, bảo vệ không cho xóa danh mục đang có giao dịch.
- **Gợi ý danh mục AI (tùy chọn):** Gửi mô tả giao dịch lên backend để AI gợi ý danh mục hợp lệ; người dùng luôn có thể chỉnh sửa và ứng dụng vẫn hoạt động bình thường nếu chưa cấu hình AI.

## 2. Cấu trúc thư mục

```text
├── client/                 # Frontend React + Vite + Tailwind CSS + Recharts
│   └── src/
│       ├── components/     # Sidebar, SummaryCard, TransactionForm, TransactionTable, BudgetProgress, ExpenseChart...
│       ├── pages/          # Dashboard, Transactions, Budgets, Reports, Categories
│       ├── services/       # Gọi REST API tới backend
│       └── utils/          # Định dạng VND, ngày tháng
├── server/                 # Backend Node.js + Express + better-sqlite3
│   ├── src/
│   │   ├── routes/         # Định nghĩa REST API endpoints
│   │   ├── controllers/    # Tiếp nhận request & trả JSON response
│   │   ├── services/       # Nghiệp vụ, tính toán, kiểm tra hợp lệ & AI
│   │   ├── repositories/   # Truy vấn SQLite (parameterized queries)
│   │   ├── middleware/     # Xử lý lỗi tập trung
│   │   └── database/       # Kết nối SQLite, migrations, dữ liệu mẫu (seed)
│   └── tests/              # Kiểm thử API tự động (node:test)
└── .env.example            # Mẫu cấu hình biến môi trường
```

## 3. Cài đặt & Chạy ứng dụng

### Yêu cầu
- Node.js >= 20

### Bước 1: Cài đặt thư viện

```bash
cd server && npm install
cd ../client && npm install
```

### Bước 2: Cấu hình biến môi trường

Sao chép `.env.example` thành `server/.env` (đã tạo sẵn bản mặc định cho môi trường local):

```env
PORT=5000
DATABASE_PATH=./data/expenses.db
AI_API_URL=https://api.openai.com/v1/chat/completions
AI_API_KEY=
AI_MODEL=gpt-4o-mini
```

> Lưu ý: Nếu để trống `AI_API_KEY`, mọi tính năng quản lý thu chi, ngân sách, biểu đồ và báo cáo vẫn hoạt động bình thường; nút **Gợi ý AI** sẽ thông báo để bạn chọn danh mục thủ công.

### Bước 3: Khởi tạo dữ liệu mẫu & chạy Backend

```bash
cd server
npm run dev
```

Backend mặc định chạy tại `http://localhost:5000` và tự động tạo bảng SQLite + dữ liệu mẫu khi khởi động lần đầu.

### Bước 4: Chạy Frontend

Mở terminal thứ hai:

```bash
cd client
npm run dev
```

Truy cập ứng dụng tại `http://localhost:5173`.

## 4. Kiểm thử

Chạy bộ test API của backend (sử dụng SQLite in-memory):

```bash
cd server
npm test
```

Kiểm tra build production của frontend:

```bash
cd client
npm run build
```

## 5. Danh sách API chính

- `GET /api/health` — Kiểm tra trạng thái server
- `GET /api/transactions`, `GET /api/transactions/:id`, `POST /api/transactions`, `PUT /api/transactions/:id`, `DELETE /api/transactions/:id`
- `GET /api/categories`, `POST /api/categories`, `PUT /api/categories/:id`, `DELETE /api/categories/:id`
- `GET /api/budgets`, `POST /api/budgets`, `PUT /api/budgets/:id`, `DELETE /api/budgets/:id`
- `GET /api/dashboard/summary?month=YYYY-MM`
- `GET /api/reports/monthly?month=YYYY-MM`
- `GET /api/reports/expenses-by-category?month=YYYY-MM`
- `POST /api/ai/suggest-category`
