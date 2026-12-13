# Chương trình học Cơ sở dữ liệu — Trực quan, Đồng bộ & Liền mạch

> **Cách mở ứng dụng học tương tác:** Mở tệp [`chuong-trinh-hoc/index.html`](chuong-trinh-hoc/index.html) trực tiếp bằng trình duyệt (Chrome, Edge, Firefox) — chạy **100% offline**, tự động lưu tiến độ học, gồm **8 phòng mô phỏng trực quan**, **toàn bộ bài tập LAB 01–09 có gợi ý & SQL mẫu**, **32 câu Quiz giải thích chi tiết**, **Sổ tay tra cứu nhanh** và **Bản đồ mở trực tiếp 16 file PDF gốc**.

---

## Mạch kiến thức 4 Giai đoạn · 8 Chặng học (Đồng bộ 7 Slide + 9 Lab)

| Giai đoạn | Chặng | Tên chặng học | Tài liệu gốc đồng bộ | Phòng mô phỏng tương tác trong App |
| :--- | :---: | :--- | :--- | :--- |
| **1. Khởi động & Tư duy mô hình hóa** | **1** | Dữ liệu, CSDL, DBMS & Làm quen MySQL | `1_CoSoDuLieu_DuLieu_HQTCSDL (1).pdf` + `lab/LAB01.pdf` | Luồng truy vấn DBMS trên `SOHUUOTO` + Trình tạo cấu hình `my.ini` & lệnh `mysql -P 3307` |
| **1. Khởi động & Tư duy mô hình hóa** | **2** | 3 mức trừu tượng, Lược đồ/Trạng thái & ER cơ bản | `Slide2.pdf` | Khám phá trực quan 1:1 / 1:N / M:N, Đệ quy `GIAMSAT` & Thực thể yếu `TREEM/CON` |
| **1. Khởi động & Tư duy mô hình hóa** | **3** | Nghệ thuật dựng ER: Chen `(min,max)`, Chân chim & Tách bậc 3 | `Slide3-Mo_hinh_thuc_the_lien_ket_ER.pdf` | Bóc tách yêu cầu 3 màu (Thư viện / Cửa hàng / Đăng ký học phần) + Tách bậc 3 → `PHIEUCC` |
| **2. Chuyển hóa sang Mô hình Quan hệ** | **4** | Mô hình Quan hệ, Khóa, 5 Ràng buộc & DDL MySQL | `Slide 4 - Mô hình quan hệ.pdf` (P1, P3) + `lab/LAB02.pdf` | Phòng kiểm thử 5 ràng buộc toàn vẹn trên `DONVI/DUAN` + DDL `My_Classicmodels` |
| **2. Chuyển hóa sang Mô hình Quan hệ** | **5** | 7 bước ER → Quan hệ & Chuyển đổi EER (8A–8D, Union) | `Slide 4` (P4, P5) + `07-...Chuyển đổi ER...pdf` | Stepper 7 bước trên `CONGTY` & bậc 3 (`L:M:N` vs `1:M:N`) + Ma trận chọn EER 8A–8D |
| **3. Đại số Quan hệ & SQL thực chiến** | **6** | Đại số QH cơ bản (`σ π ρ ∪ ∩ −`), Truy vấn, Hàm & DML | `Slide 4` (P2, P3) + `07-...Các phép toán.pdf` + `LAB03`, `LAB04`, `LAB05`, `LAB09` | Bàn thí nghiệm `σ π ρ ∪ ∩ −` ↔ SQL + Trình kiểm thử mẫu `LIKE` (`%`, `_`, `\_`) |
| **3. Đại số Quan hệ & SQL thực chiến** | **7** | Gom nhóm (`GROUP BY/HAVING`), JOIN & Subquery | `Slide 4` (P2, P3) + `07-...Các phép toán.pdf` + `LAB06`, `LAB07`, `LAB08` | Mô phỏng 7 loại JOIN (Sơ đồ Venn + Bảng live) + Đường ống thực thi `FROM→WHERE→GROUP BY→HAVING→SELECT` |
| **4. Thiết kế chuẩn & Tổng ôn** | **8** | 4 Nguyên tắc Thiết kế Lược đồ tốt (NT1–NT4) | `08-Nguyên tắc thiết kế lược đồ quan hệ.pdf` | Thí nghiệm gây 3 dị thường cập nhật trên `NHANVIEN_DONVI` + 2 bộ giả `Spurious Tuples` |

---

## 3 Lộ trình gợi ý theo quỹ thời gian

1. **Tiêu chuẩn (4 tuần — 2 chặng/tuần):**
   - **Tuần 1:** Chặng 1 + Chặng 2 (~5 giờ) — Cài xong MySQL (`LAB01`) & vững khái niệm ER.
   - **Tuần 2:** Chặng 3 + Chặng 4 (~6 giờ) — Vẽ thành thạo Chen/Chân chim & dựng xong `My_Classicmodels` (`LAB02`).
   - **Tuần 3:** Chặng 5 + Chặng 6 (~8 giờ) — Thuần thục 7 bước ER→QH, EER 8A–8D & chạy trọn bộ `LAB03–05, 09` trên `classicmodels`.
   - **Tuần 4:** Chặng 7 + Chặng 8 (~6 giờ) — Chinh phục `GROUP BY`, `JOIN`, `Subquery` (`LAB06–08`), NT1–NT4 & Ôn tập tổng hợp.
2. **Cấp tốc ôn thi (7 ngày):** Ngày 1–2 (Chặng 1–4) → Ngày 3 (Chặng 5) → Ngày 4–5 (Chặng 6–7) → Ngày 6–7 (Chặng 8 + 32 câu Quiz đạt ≥ 90%).
3. **Chuyên sâu (8 tuần — 1 chặng/tuần):** Tự gõ toàn bộ script `CONGTY`, `BANK`, `CHUSOHUU` và viết mỗi bài Lab theo 2 cách (JOIN vs Subquery).
