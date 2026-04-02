# Các vấn đề tìm thấy

## Vấn đề 1: Role mặc định không khớp với kiểm tra
- **Chỗ có vấn đề**: `userModel.js`
- Role mặc định khi đăng ký: `"staff"`
- Nhưng trong `App.vue`, kiểm tra: `isNormalUser() { role === 'user' }`
- **Kết quả**: User không bao giờ thấy link "Submit New Problem"

## Vấn đề 2: Đường dẫn router sai
- **Route định nghĩa**: `/submit-problem`
- **Link trong navbar**: `/words/submit-problem`
- Mà không có route nào cho `/words/submit-problem`, nên sẽ bị lỗi

## Vấn đề 3: Component sai cho route
- `/submit-problem` route trỏ tới component `New` (tạo từ điển)
- Nhưng phải trỏ tới component `SubmitProblem` (submit bài toán)

## Giải pháp:
1. Thay đổi role mặc định từ "staff" → "user" hoặc
   Thay đổi kiểm tra từ `role === 'user'` → `role !== 'admin'`
2. Sửa route path và component
3. Sửa link trong navbar
