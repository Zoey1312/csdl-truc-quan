// Nội dung chi tiết Chặng 5 -> Chặng 8 + Bản đồ 16 PDF + Sổ tay Cheat Sheet + Lộ trình học
window.DB_MODULES_PART2 = [
  {
    id: 5,
    phase: 2,
    phaseName: 'Giai đoạn 2 · Mô hình Quan hệ & Chuyển đổi',
    shortTitle: 'Chuyển đổi ER & EER → Quan hệ',
    title: 'Chặng 5: 7 bước chuyển đổi ER → Quan hệ & Chuyển đổi EER (8A–8D, Kiểu hợp)',
    duration: '3 – 4 giờ',
    summary: 'Thuần thục quy trình 7 bước ánh xạ lược đồ ER CONGTY sang 6 bảng quan hệ chuẩn chỉnh, xử lý liên kết bậc 3 theo lực lượng, và chọn đúng phương án EER 8A/8B/8C/8D & Kiểu hợp (Union).',
    sources: [
      { label: 'Slide 4 (Phần 4 & 5): ER & EER → Quan hệ', path: '../Slide 4 - Mô hình quan hệ.pdf', type: 'theory' },
      { label: 'Bài 07: Chuyển đổi ER → Mô hình quan hệ', path: '../07-Mô hình quan hệ - Chuyển đổi mô hình ER thành mô hình quan hệ.pdf', type: 'theory' }
    ],
    tags: ['7 bước ánh xạ', 'CONGTY', 'Liên kết bậc 3', '8A / 8B / 8C / 8D', 'Khóa đại diện MaSH'],
    simTitle: 'Stepper 7 Bước ER CONGTY → Quan hệ & Ma trận quyết định EER 8A–8D',
    simDesc: 'Bấm qua từng bước 1→7 để xem 6 bảng CONGTY hình thành dần cùng khóa chính/khóa ngoài, rồi tương tác với ma trận EER (Đầy đủ/Không đầy đủ × Rời rạc/Chồng lấn).',
    theoryHtml: `
      <div class="card">
        <h3>1. Lộ trình 7 bước vàng chuyển đổi ER → Lược đồ Quan hệ</h3>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>Bước</th><th>Đối tượng ER</th><th>Quy tắc ánh xạ ngắn gọn</th><th>Kết quả trên CSDL CONGTY</th></tr></thead>
            <tbody>
              <tr><td><strong>B1</strong></td><td>Thực thể mạnh</td><td>Mỗi thực thể → 1 bảng; thuộc tính phức hợp chỉ lấy thành phần đơn; đa trị để bước 6.</td><td><code>NHANVIEN(<u>MaNV</u>, NgaySinh, GioiTinh, HoDem, Ten, Luong, DiaChi)</code>, <code>DONVI</code>, <code>DUAN</code></td></tr>
              <tr><td><strong>B2</strong></td><td>Thực thể yếu</td><td>Tạo bảng mới + thêm PK thực thể chủ làm FK. <strong>PK = PK chủ + Khóa bộ phận</strong>.</td><td><code>CON(<u>Ten, Ngaysinh, GioiTinh, MaNV</u>, <em>MaNV2</em>)</code></td></tr>
              <tr><td><strong>B3</strong></td><td>Liên kết 1 : 1</td><td>Đưa PK bảng kia làm FK ở <strong>phía tham gia toàn bộ</strong> (tránh NULL) + thuộc tính liên kết.</td><td><code>DONVI(..., <em>MaNV</em>, NgayBatDau)</code> vì DONVI (1,1)</td></tr>
              <tr><td><strong>B4</strong></td><td>Liên kết 1 : N</td><td><strong>Khóa ngoài luôn đặt ở phía N</strong> (+ thuộc tính liên kết). Đệ quy cũng đặt phía bị giám sát (N).</td><td><code>NHANVIEN(..., <em>MaDV</em>, <em>NguoiGS</em>)</code>; <code>DUAN(..., <em>MaDV</em>)</code></td></tr>
              <tr><td><strong>B5</strong></td><td>Liên kết M : N</td><td>Tạo bảng mới gồm 2 PK làm FK; <strong>PK = tổ hợp 2 PK</strong> + thuộc tính liên kết.</td><td><code>THAMGIA(<u>MaNV, MaDA</u>, SoGio)</code></td></tr>
              <tr><td><strong>B6</strong></td><td>Thuộc tính đa trị</td><td>Tạo bảng mới <code>R_A(<u>K, A</u>)</code> với K là FK→R; xóa A khỏi bảng gốc R.</td><td><code>DIADIEMDV(<u>MaDV, DiaDiem</u>)</code>; xóa DiaDiem khỏi DONVI</td></tr>
              <tr><td><strong>B7</strong></td><td>Liên kết cấp n ≥ 3</td><td>Tạo bảng mới chứa n FK. <strong>PK = cả n FK</strong>, <em>trừ</em> phía nào có lực lượng = 1!</td><td><code>CUNGCAP</code>: L:M:N ⇒ PK={MaDL,MaVT,MaDA}; 1:M:N (1 ở DAILY) ⇒ PK={MaVT,MaDA}</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout amber">
          <strong>Điểm cực hay ở Bước 7 (Slide 07, trang 20–23):</strong> Trong <code>DAILY — CUNGCAP — VATTU — DUAN</code>:
          <br>• Nếu lực lượng là <code>L : M : N</code> (mỗi cặp vật tư–dự án có nhiều đại lý cung cấp) ⇒ Khóa chính là <code>{MaDL, MaVT, MaDA}</code>.
          <br>• Nếu lực lượng là <code>1 : M : N</code> (<code>1</code> ở <code>DAILY</code>: mỗi cặp vật tư–dự án chỉ do 1 đại lý duy nhất cung cấp) ⇒ <code>MaDL</code> <em>không nằm trong khóa chính</em>, khóa chính chỉ là <code>{MaVT, MaDA}</code>!
        </div>
      </div>

      <div class="card">
        <h3>2. Chuyển đổi EER → Quan hệ: 4 phương án 8A, 8B, 8C, 8D</h3>
        <p>Với lớp cha <code>C</code> có <em>m</em> lớp con <code>S<sub>1</sub>..S<sub>m</sub></code> (VD: <code>NHANVIEN</code> chuyên biệt thành <code>THUKY/KYTHUATVIEN/KYSU</code> [không đầy đủ, rời rạc] và <code>BIENCHE/HOPDONG</code> [đầy đủ, rời rạc]):</p>
        <div class="grid-2">
          <div class="mini-card accent-teal">
            <div class="mc-title">8A · Cha + các con (m + 1 bảng)</div>
            <p class="mc-body"><strong>Áp dụng:</strong> MỌI loại chuyên biệt hóa (đầy đủ/không đầy đủ, rời rạc/chồng lấn).<br><strong>Ưu/Nhược:</strong> Ít NULL, linh hoạt — nhưng cần JOIN khi xem đủ thông tin.</p>
          </div>
          <div class="mini-card accent-amber">
            <div class="mc-title">8B · Chỉ các con (m bảng)</div>
            <p class="mc-body"><strong>Áp dụng:</strong> CHỈ KHI <em>đầy đủ</em>; nên <em>rời rạc</em> (VD: <code>BIENCHE</code> &amp; <code>HOPDONG</code>).<br><strong>Ưu/Nhược:</strong> Truy vấn lớp con không cần JOIN — nhưng lặp dữ liệu nếu chồng lấn, mất dữ liệu nếu không đầy đủ!</p>
          </div>
          <div class="mini-card accent-violet">
            <div class="mc-title">8C · Một bảng + 1 cột kiểu (1 bảng)</div>
            <p class="mc-body"><strong>Áp dụng:</strong> CHỈ KHI <em>rời rạc (d)</em> (cột <code>Kieu</code> chỉ chứa 1 giá trị).<br><strong>Ưu/Nhược:</strong> Không cần JOIN — nhưng phát sinh nhiều ô <code>NULL</code>.</p>
          </div>
          <div class="mini-card accent-rose">
            <div class="mc-title">8D · Một bảng + m cờ Boolean (1 bảng)</div>
            <p class="mc-body"><strong>Áp dụng:</strong> Cả <em>rời rạc</em> và <em>chồng lấn (o)</em> (bật nhiều cờ cùng lúc, VD: vừa Kỹ sư vừa Quản lý vừa Biên chế).<br><strong>Ưu/Nhược:</strong> Biểu diễn được chồng lấn — nhưng nhiều cột cờ &amp; nhiều <code>NULL</code>.</p>
          </div>
        </div>
      </div>

      <div class="card">
        <h3>3. Lớp con chung &amp; Kiểu hợp (Union / Category)</h3>
        <div class="grid-2">
          <div class="mini-card accent-teal">
            <div class="mc-title">Lớp con chung (Thừa kế bội)</div>
            <p class="mc-body">VD: <code>KYSU_QUANLY</code> kế thừa từ <code>KYSU</code> và <code>QUANLY</code> — cùng khóa <code>MaNV</code> ⇒ áp dụng bình thường 8A–8D.</p>
          </div>
          <div class="mini-card accent-violet">
            <div class="mc-title">Kiểu hợp (Union) → Khóa đại diện (Surrogate Key)</div>
            <p class="mc-body">VD: <code>CHUSOHUU ⊆ CONGDAN ∪ CONGTY</code>. Hai lớp cha có khóa khác nhau (<code>SoCMND</code> vs <code>MaCT</code>) ⇒ tạo bảng <code>CHUSOHUU(<u>MaSH</u>)</code>, rồi đưa <code>MaSH</code> làm FK vào cả <code>CONGDAN</code> và <code>CONGTY</code> để bảng <code>SOHUU</code> chỉ cần trỏ tới 1 khóa thống nhất là <code>MaSH</code>!</p>
          </div>
        </div>
      </div>
    `,
    labs: [
      {
        id: 'm5-ex1',
        source: 'Bài tập tổng hợp · Slide 3 & 4',
        title: 'Áp dụng 7 bước chuyển đổi lược đồ ER BANK (Slide 3 trang 18) sang Lược đồ Quan hệ',
        en: 'Map the BANK ER schema (weak entity BANK_BRANCH + M:N relationships A_C, L_C) to relational tables.',
        hint: 'Thực thể mạnh: BANK, ACCOUNT, LOAN, CUSTOMER. Thực thể yếu: BANK_BRANCH (chủ là BANK, khóa bộ phận Branch_no). 1:N: ACCTS và LOANS (FK của BANK_BRANCH nằm ở ACCOUNT và LOAN). M:N: A_C và L_C tạo 2 bảng mới.',
        solution: `-- Bước 1: Thực thể mạnh
BANK(Code, Name, Addr)
CUSTOMER(Ssn, Name, Phone, Addr)
ACCOUNT(Acct_no, Balance, Type)       -- sẽ thêm FK ở Bước 4
LOAN(Loan_no, Amount, Type)           -- sẽ thêm FK ở Bước 4

-- Bước 2: Thực thể yếu BANK_BRANCH (chủ = BANK)
BANK_BRANCH(Bank_code, Branch_no, Addr)
  -- PK = {Bank_code, Branch_no}; FK: Bank_code -> BANK(Code)

-- Bước 4: Liên kết 1:N (ACCTS và LOANS) -> đưa PK của BANK_BRANCH vào phía N
ACCOUNT(Acct_no, Balance, Type, Bank_code, Branch_no)
  -- FK: (Bank_code, Branch_no) -> BANK_BRANCH(Bank_code, Branch_no)
LOAN(Loan_no, Amount, Type, Bank_code, Branch_no)
  -- FK: (Bank_code, Branch_no) -> BANK_BRANCH(Bank_code, Branch_no)

-- Bước 5: Liên kết M:N (A_C và L_C)
A_C(Acct_no, Ssn)   -- PK = {Acct_no, Ssn}, 2 FK -> ACCOUNT, CUSTOMER
L_C(Loan_no, Ssn)   -- PK = {Loan_no, Ssn}, 2 FK -> LOAN, CUSTOMER`,
        note: 'Chú ý: Khi thực thể yếu BANK_BRANCH đứng ở phía 1 của liên kết 1:N, khóa ngoài mang sang ACCOUNT/LOAN phải gồm ĐẦY ĐỦ cả cặp (Bank_code, Branch_no)!'
      },
      {
        id: 'm5-ex2',
        source: 'Bài tập EER · Slide 4 trang 59–60',
        title: 'Viết lược đồ quan hệ đầy đủ cho bài toán EER "Chủ sở hữu ô tô"',
        en: 'Map the Vehicle Owner EER diagram (Union CHUSOHUU + Disjoint Specialization OTO).',
        hint: 'CHUSOHUU là Union của CONGDAN và CONGTY (khóa khác nhau → tạo MaSH). OTO có khóa phức hợp {Somay, Sokhung} và chuyên biệt rời rạc thành XETAI, XEGIADINH (dùng 8A). SOHUU là M:N giữa CHUSOHUU và OTO.',
        solution: `-- Kiểu hợp CHUSOHUU dùng khóa đại diện MaSH:
CHUSOHUU(MaSH)
CONGDAN(SoCMND, Hoten, Ngaysinh, Gioitinh, MaSH)   -- FK: MaSH -> CHUSOHUU
CONGTY(MaCT, Diachi, MaSH)                         -- FK: MaSH -> CHUSOHUU

-- Chuyên biệt hóa OTO theo phương án 8A:
OTO(Somay, Sokhung, DungtichXL)
XETAI(Somay, Sokhung, Trongtai, Sotruc)            -- PK & FK -> OTO
XEGIADINH(Somay, Sokhung, Socua, Socho)            -- PK & FK -> OTO

-- Liên kết M:N SOHUU (Bước 5):
SOHUU(MaSH, Somay, Sokhung, Ngaysohuu)
  -- PK = {MaSH, Somay, Sokhung}
  -- FK: MaSH -> CHUSOHUU; (Somay, Sokhung) -> OTO`,
        note: 'Thử đối chiếu lại với Slide 4 trang 60: khớp 100% từng cột và khóa!'
      }
    ],
    quiz: [
      {
        q: 'Trong Bước 3 (liên kết 1:1 QUANLY giữa NHANVIEN (0,1) và DONVI (1,1)), tại sao nên đặt khóa ngoài MaNV ở bảng DONVI thay vì đặt MaDV ở NHANVIEN?',
        opts: ['Vì DONVI có nhiều dòng hơn NHANVIEN', 'Vì DONVI tham gia toàn bộ (1,1) nên MaNV không bao giờ NULL; đặt ở NHANVIEN sẽ gây rất nhiều NULL', 'Vì khóa chính DONVI ngắn hơn', 'Vì SQL không cho đặt khóa ngoài ở NHANVIEN'],
        ans: 1,
        explain: 'Mỗi đơn vị đều có đúng 1 quản lý nên DONVI.MaNV luôn có giá trị, tránh lãng phí ô NULL.'
      },
      {
        q: 'Với liên kết bậc 3 CUNGCAP nối DAILY (1) — DUAN (M) — VATTU (N), khóa chính của bảng CUNGCAP(MaDL, MaVT, MaDA, SoLuong) là gì?',
        opts: ['{MaDL, MaVT, MaDA}', '{MaVT, MaDA}', '{MaDL}', '{MaDL, MaVT}'],
        ans: 1,
        explain: 'Theo Bước 7: nếu một thực thể tham gia với lực lượng 1 (ở đây là DAILY), khóa chính của bảng liên kết KHÔNG chứa khóa của thực thể đó ⇒ PK = {MaVT, MaDA}.'
      },
      {
        q: 'Phương án chuyển đổi EER nào KHÔNG ĐƯỢC PHÉP dùng cho chuyên biệt hóa CHỒNG LẤN (overlapping) và KHÔNG ĐẦY ĐỦ?',
        opts: ['8A và 8D', '8B và 8C', 'Chỉ 8A', 'Chỉ 8D'],
        ans: 1,
        explain: '8B đòi hỏi đầy đủ (nếu không đầy đủ sẽ mất thực thể chỉ thuộc lớp cha); 8C đòi hỏi rời rạc (1 cột Kieu chỉ ghi được 1 giá trị). Với chồng lấn + không đầy đủ chỉ dùng 8A hoặc 8D.'
      },
      {
        q: 'Tại sao kiểu hợp CHUSOHUU = CONGDAN ∪ CONGTY cần thêm khóa đại diện (surrogate key) MaSH?',
        opts: ['Vì CONGDAN không có khóa chính', 'Vì hai lớp cha có khóa chính khác nhau (SoCMND và MaCT), cần một khóa thống nhất để SOHUU tham chiếu', 'Để tránh tạo bảng SOHUU', 'Vì MySQL không hỗ trợ kiểu VARCHAR làm khóa'],
        ans: 1,
        explain: 'Khóa ngoài trong SOHUU không thể đồng thời trỏ vừa vào SoCMND vừa vào MaCT. MaSH đóng vai trò cầu nối thống nhất.'
      }
    ]
  },

  {
    id: 6,
    phase: 3,
    phaseName: 'Giai đoạn 3 · Đại số Quan hệ & SQL thực chiến',
    shortTitle: 'Đại số Quan hệ & Truy vấn SQL + Hàm + DML',
    title: 'Chặng 6: Đại số Quan hệ cơ bản, Truy vấn SELECT, Hàm MySQL & Cập nhật DML',
    duration: '4 – 5 giờ',
    summary: 'Kết nối liền mạch các phép toán Đại số quan hệ (σ, π, ρ, ∪, ∩, −) với 4 bài Lab MySQL trọng tâm: SELECT/WHERE/DISTINCT/LIMIT (LAB 03), IN/BETWEEN/LIKE/ORDER BY/UNION (LAB 04), Hàm chuỗi/ngày/IF (LAB 05) và INSERT/UPDATE/DELETE (LAB 09).',
    sources: [
      { label: 'Slide 4 (Phần 2 & 3): Đại số QH & SQL', path: '../Slide 4 - Mô hình quan hệ.pdf', type: 'theory' },
      { label: 'Bài 07: Các phép toán quan hệ', path: '../07-Mô hình quan hệ-Các phép toán.pdf', type: 'theory' },
      { label: 'LAB 03: Basic Queries (Part 1)', path: '../lab/LAB03 (1).pdf', type: 'lab' },
      { label: 'LAB 04: Basic Queries (Part 2)', path: '../lab/LAB04 (1).pdf', type: 'lab' },
      { label: 'LAB 05: Common Functions', path: '../lab/LAB05 (1).pdf', type: 'lab' },
      { label: 'LAB 09: INSERT, UPDATE, DELETE', path: '../lab/LAB09.pdf', type: 'lab' }
    ],
    tags: ['σ π ρ ∪ ∩ −', 'classicmodels', 'LIKE / BETWEEN', 'SUBSTRING / DATEDIFF', 'INSERT / UPDATE / DELETE'],
    simTitle: 'Phòng thí nghiệm Đại số Quan hệ ↔ SQL & Thử nghiệm LIKE / Hàm MySQL',
    simDesc: 'Chọn phép toán σ, π, ρ, ∪, ∩, − trên bảng DONVI/DUAN để thấy ngay dòng/cột nào được chọn và câu SQL tương ứng; cộng thêm bộ thử mẫu LIKE (% và _) trực tiếp!',
    theoryHtml: `
      <div class="card">
        <h3>1. Đại số Quan hệ cơ bản ↔ SQL tương ứng (trên DONVI &amp; DUAN)</h3>
        <p>Tập đầy đủ của đại số quan hệ là <strong>P = {σ, π, ∪, −, ×}</strong> — mọi phép toán khác (như giao ∩ hay nối ⋈) đều biểu diễn được qua 5 phép toán này!</p>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>Phép toán Đại số QH</th><th>Ý nghĩa trực quan</th><th>Câu lệnh SQL tương ứng</th><th>Lưu ý quan trọng</th></tr></thead>
            <tbody>
              <tr><td><code>σ<sub>&lt;cond&gt;</sub>(R)</code> (Chọn)</td><td>Lọc theo <strong>hàng</strong> (bộ lọc)</td><td><code>SELECT * FROM R WHERE cond;</code></td><td>Kết quả cùng số cột, số dòng ≤ R</td></tr>
              <tr><td><code>π<sub>&lt;attr&gt;</sub>(R)</code> (Chiếu)</td><td>Chọn theo <strong>cột</strong></td><td><code>SELECT DISTINCT A, B FROM R;</code></td><td>Đại số QH tự loại trùng; SQL cần <code>DISTINCT</code></td></tr>
              <tr><td><code>ρ<sub>S(B1..Bn)</sub>(R)</code> (Đổi tên)</td><td>Đổi tên bảng / cột</td><td><code>AS alias</code> hoặc <code>ALTER TABLE R RENAME TO S</code></td><td>Dùng tạo bảng tạm hoặc đặt bí danh</td></tr>
              <tr><td><code>R ∪ S</code> (Hợp)</td><td>Thuộc R hoặc S (loại trùng)</td><td><code>SELECT ... UNION SELECT ...</code></td><td>Phải <strong>tương thích đồng nhất</strong> (cùng số cột &amp; miền). Dùng <code>UNION ALL</code> nếu giữ trùng.</td></tr>
              <tr><td><code>R ∩ S</code> (Giao)</td><td>Thuộc cả R và S</td><td><code>INTERSECT</code> (PostgreSQL / MySQL 8.0.31+)</td><td><code>R ∩ S = (R ∪ S) − ((R − S) ∪ (S − R))</code></td></tr>
              <tr><td><code>R − S</code> (Trừ)</td><td>Thuộc R nhưng không thuộc S</td><td><code>EXCEPT</code> (hoặc <code>NOT IN / LEFT JOIN IS NULL</code>)</td><td>Không có tính giao hoán: R − S ≠ S − R</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3>2. Chuỗi kỹ năng truy vấn thực chiến MySQL trên <code>classicmodels</code> (LAB 03 – LAB 05)</h3>
        <p>Từ LAB 03 trở đi, mọi bài thực hành chạy trên CSDL mẫu <strong>classicmodels</strong> gồm <strong>8 bảng</strong>: <code>offices</code>, <code>employees</code>, <code>customers</code>, <code>payments</code>, <code>orders</code>, <code>orderdetails</code>, <code>products</code>, <code>productlines</code>.</p>
        <div class="grid-3">
          <div class="mini-card accent-teal">
            <div class="mc-title">LAB 03 · Nền tảng SELECT</div>
            <p class="mc-body">• Thứ tự bắt buộc: <code>SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT</code>.<br>• Tìm NULL bắt buộc dùng <code>IS NULL</code> (KHÔNG dùng <code>= NULL</code>!).<br>• <code>DISTINCT</code> loại trùng; <code>LIMIT S, N</code> lấy N dòng từ vị trí S (bắt đầu từ 0).</p>
          </div>
          <div class="mini-card accent-amber">
            <div class="mc-title">LAB 04 · Bộ lọc nâng cao &amp; Sắp xếp</div>
            <p class="mc-body">• <code>IN (...)</code> gọn hơn nhiều <code>OR</code>; <code>BETWEEN a AND b</code> bao gồm cả 2 đầu mút.<br>• <code>LIKE</code>: <code>%</code> (0..nhiều ký tự), <code>_</code> (đúng 1 ký tự), thoát ký tự bằng <code>\\</code> (VD: <code>'%\\_20%'</code>).<br>• <code>LIKE 'b%'</code> dùng được Index nhanh hơn <code>LEFT(col,1)='b'</code>!<br>• <strong>Derived Attribute:</strong> <code>(priceEach * quantityOrdered) AS lineTotal</code>.<br>• <code>ORDER BY col ASC/DESC</code> (đặt cuối cùng sau <code>UNION</code>).</p>
          </div>
          <div class="mini-card accent-violet">
            <div class="mc-title">LAB 05 · Hàm xử lý thông dụng</div>
            <p class="mc-body">• <strong>Chuỗi:</strong> <code>SUBSTRING(str, pos, len)</code> (pos âm đếm từ cuối), <code>CONCAT()</code> (trả NULL nếu 1 tham số NULL!), <code>CONCAT_WS(sep, ...)</code> (bỏ qua NULL), <code>REPLACE(col, old, new)</code> (phân biệt hoa thường).<br>• <strong>Điều kiện &amp; ID:</strong> <code>IF(expr, true_val, false_val)</code>, <code>LAST_INSERT_ID()</code>.<br>• <strong>Thời gian:</strong> <code>DATEDIFF(d1, d2)</code>, <code>ADDDATE(d, INTERVAL 30 DAY)</code>, <code>EXTRACT(YEAR FROM d)</code>.</p>
          </div>
        </div>
      </div>

      <div class="card">
        <h3>3. Phép cập nhật dữ liệu DML &amp; An toàn toàn vẹn (Slide 4 + LAB 09)</h3>
        <div class="grid-3">
          <div class="mini-card accent-emerald">
            <div class="mc-title">INSERT (Chèn bộ mới)</div>
            <p class="mc-body">2 dạng: <code>INSERT INTO tbl(c1,c2) VALUES (...);</code> và chèn hàng loạt từ truy vấn <code>INSERT INTO temp SELECT ...;</code>. Luôn liệt kê tên cột để an toàn.</p>
          </div>
          <div class="mini-card accent-amber">
            <div class="mc-title">UPDATE (Cập nhật)</div>
            <p class="mc-body"><code>UPDATE tbl SET c1=v1 WHERE cond;</code><br>Sửa PK tương đương Xóa + Chèn. <strong>Bỏ quên WHERE sẽ sửa toàn bộ bảng!</strong></p>
          </div>
          <div class="mini-card accent-rose">
            <div class="mc-title">DELETE (Xóa bộ)</div>
            <p class="mc-body"><code>DELETE FROM tbl WHERE cond;</code><br>Mẹo vàng LAB 09: luôn chạy thử <code>SELECT * FROM tbl WHERE cond</code> trước khi DELETE! Chú ý <code>RESTRICT / CASCADE / SET NULL</code> khi bảng có khóa ngoài.</p>
          </div>
        </div>
      </div>
    `,
    labs: [
      {
        id: 'lab3-all',
        source: 'LAB 03 · 5 Bài tập thực hành',
        title: 'Truy vấn cơ bản trên classicmodels (IS NULL, DISTINCT, lọc ngày & trạng thái)',
        en: '1. Employees with unspecified reportsTo. 2. CustomerNumber with transactions. 3. Orders shipped on 18 Jan 2003. 4. Orders in April 2005 with status Shipped. 5. Products in Classic Cars.',
        hint: 'Câu 1 dùng IS NULL; Câu 2 dùng DISTINCT trên bảng payments (hoặc orders); Câu 3–4 chú ý kiểu DATETIME (so sánh ngày nên dùng DATE() hoặc khoảng giữa 2 mốc / YEAR & MONTH).',
        solution: `-- 1. Nhân viên chưa có người quản lý (reportsTo chưa xác định)
SELECT * FROM employees WHERE reportsTo IS NULL;

-- 2. Danh sách mã khách hàng đã có giao dịch (loại trùng)
SELECT DISTINCT customerNumber FROM payments;

-- 3. Đơn hàng đã giao đúng ngày 18/01/2003
SELECT * FROM orders WHERE DATE(shippedDate) = '2003-01-18';
-- (Hoặc: WHERE shippedDate >= '2003-01-18 00:00:00' AND shippedDate < '2003-01-19 00:00:00')

-- 4. Đơn hàng đặt trong tháng 4/2005 và có trạng thái 'Shipped'
SELECT * FROM orders
WHERE orderDate >= '2005-04-01' AND orderDate < '2005-05-01'
  AND status = 'Shipped';

-- 5. Sản phẩm thuộc dòng 'Classic Cars'
SELECT * FROM products WHERE productLine = 'Classic Cars';`,
        note: 'Trong classicmodels, cột shippedDate kiểu DATETIME (có giờ 00:00:00) nên dùng DATE(shippedDate) hoặc khoảng >= .. < là an toàn nhất.'
      },
      {
        id: 'lab4-all',
        source: 'LAB 04 · 4 Bài tập thực hành',
        title: 'Toán tử IN/OR, BETWEEN/AND, LIKE và ORDER BY + LIMIT',
        en: '1. Customers in Nantes & Lyon (IN and OR). 2. Orders shipped 2003-01-10 to 2003-03-10 (BETWEEN and AND). 3. Product lines containing "CARS". 4. Top 10 products by quantityInStock.',
        hint: 'Câu 3 dùng LIKE \'%CARS%\' (MySQL mặc định không phân biệt hoa thường). Câu 4 sắp xếp giảm dần (DESC) rồi lấy LIMIT 10.',
        solution: `-- 1a. Dùng IN
SELECT * FROM customers WHERE city IN ('Nantes', 'Lyon');
-- 1b. Viết lại bằng OR
SELECT * FROM customers WHERE city = 'Nantes' OR city = 'Lyon';

-- 2a. Dùng BETWEEN
SELECT * FROM orders
WHERE shippedDate BETWEEN '2003-01-10' AND '2003-03-10';
-- 2b. Viết lại bằng AND
SELECT * FROM orders
WHERE shippedDate >= '2003-01-10' AND shippedDate <= '2003-03-10';

-- 3. Các dòng sản phẩm có tên chứa chữ 'CARS'
SELECT * FROM productlines WHERE productLine LIKE '%CARS%';

-- 4. 10 sản phẩm có số lượng tồn kho lớn nhất
SELECT productCode, productName, quantityInStock
FROM products
ORDER BY quantityInStock DESC
LIMIT 10;`,
        note: 'Lưu ý: ORDER BY luôn đi trước LIMIT.'
      },
      {
        id: 'lab5-all',
        source: 'LAB 05 · 5 Bài tập thực hành',
        title: 'Hàm chuỗi (SUBSTRING, CONCAT, REPLACE), DATEDIFF và EXTRACT',
        en: '1. First 50 chars of productDescription. 2. Employees as "Fullname, jobTitle". 3. Update "Sales Rep" -> "Sales Representative". 4. 5 orders shipped sooner than requiredDate. 5. Orders in May 2005 with unspecified shippedDate.',
        hint: 'Câu 1 dùng SUBSTRING(productDescription, 1, 50). Câu 4 giao sớm hơn hạn nghĩa là DATEDIFF(requiredDate, shippedDate) > 0 (hoặc shippedDate < requiredDate).',
        solution: `-- 1. Lấy 50 ký tự đầu mô tả sản phẩm, đặt tên 'Title of products'
SELECT SUBSTRING(productDescription, 1, 50) AS 'Title of products'
FROM products;

-- 2. Mô tả nhân viên theo định dạng 'Fullname, jobTitle'
SELECT CONCAT(firstName, ' ', lastName, ', ', jobTitle) AS employee_desc
FROM employees;

-- 3. Đổi chức danh 'Sales Rep' thành 'Sales Representative'
UPDATE employees
SET jobTitle = REPLACE(jobTitle, 'Sales Rep', 'Sales Representative')
WHERE jobTitle = 'Sales Rep';

-- 4. 5 đơn hàng giao sớm hơn ngày yêu cầu
SELECT orderNumber, requiredDate, shippedDate,
       DATEDIFF(requiredDate, shippedDate) AS daysEarly
FROM orders
WHERE shippedDate < requiredDate
ORDER BY daysEarly DESC
LIMIT 5;

-- 5. Các đơn hàng tháng 5/2005 chưa xác định ngày giao
SELECT * FROM orders
WHERE EXTRACT(YEAR FROM orderDate) = 2005
  AND EXTRACT(MONTH FROM orderDate) = 5
  AND shippedDate IS NULL;`,
        note: 'Cẩn thận khi dùng REPLACE trong UPDATE: tham số thứ nhất là tên cột KHÔNG đặt trong dấu nháy đơn!'
      },
      {
        id: 'lab9-all',
        source: 'LAB 09 · 3 Bài tập thực hành',
        title: 'Cập nhật dữ liệu: INSERT INTO ... SELECT theo tháng mới nhất & REPLACE có ràng buộc FK',
        en: '1. Practice INSERT/UPDATE/DELETE. 2. Create temp_orderdetails & insert latest month orderdetails. 3. Replace "Cars" with "Automobiles" in productlines.',
        hint: 'Câu 2: Tạo bảng temp_orderdetails giống cấu trúc orderdetails (CREATE TABLE temp_orderdetails LIKE orderdetails), rồi lọc đơn hàng có năm/tháng = MAX(orderDate). Câu 3: Nếu khóa ngoài products→productlines có ON UPDATE CASCADE thì UPDATE productlines tự lan truyền sang products!',
        solution: `-- 2. Tạo bảng temp_orderdetails và nạp dữ liệu tháng mới nhất
CREATE TABLE temp_orderdetails LIKE orderdetails;

INSERT INTO temp_orderdetails
SELECT od.*
FROM orderdetails od
INNER JOIN orders o ON od.orderNumber = o.orderNumber
WHERE YEAR(o.orderDate) = (SELECT YEAR(MAX(orderDate)) FROM orders)
  AND MONTH(o.orderDate) = (SELECT MONTH(MAX(orderDate)) FROM orders);

-- 3. Thay 'Cars' thành 'Automobiles' trong productlines
-- Lưu ý: Kiểm tra FK trên bảng products đã có ON UPDATE CASCADE chưa!
UPDATE productlines
SET productLine = REPLACE(productLine, 'Cars', 'Automobiles')
WHERE productLine LIKE '%Cars%';`,
        note: 'Nếu FK ở classicmodels mặc định là NO ACTION / RESTRICT khi UPDATE, bạn cần cập nhật FK sang ON UPDATE CASCADE trước hoặc tạm đổi ràng buộc.'
      }
    ],
    quiz: [
      {
        q: 'Tập 5 phép toán nào tạo thành "Tập đầy đủ" của Đại số Quan hệ?',
        opts: ['{σ, π, ⋈, ∩, 𝒥}', '{σ, π, ∪, −, ×}', '{SELECT, FROM, WHERE, GROUP BY, HAVING}', '{∪, ∩, −, *, ⟕}'],
        ans: 1,
        explain: 'P = {σ, π, ∪, −, ×} là tập đầy đủ vì mọi phép toán khác (nối ⋈, giao ∩, nối ngoài...) đều biểu diễn được từ 5 phép toán này.'
      },
      {
        q: 'Trong MySQL (LAB 03), câu truy vấn nào ĐÚNG để tìm khách hàng chưa được gán nhân viên chăm sóc?',
        opts: ['WHERE salesRepEmployeeNumber = NULL', 'WHERE salesRepEmployeeNumber == NULL', 'WHERE salesRepEmployeeNumber IS NULL', 'WHERE salesRepEmployeeNumber LIKE NULL'],
        ans: 2,
        explain: 'NULL không bằng bất kỳ giá trị nào, kể cả chính nó. Phải dùng toán tử IS NULL (hoặc IS NOT NULL).'
      },
      {
        q: 'Trong MySQL (LAB 05), điều gì xảy ra nếu một tham số truyền vào hàm CONCAT(str1, str2, str3) có giá trị NULL?',
        opts: ['CONCAT tự động bỏ qua NULL', 'CONCAT thay NULL bằng chuỗi rỗng ""', 'Toàn bộ hàm CONCAT trả về NULL', 'MySQL báo lỗi cú pháp'],
        ans: 2,
        explain: 'CONCAT trả về NULL nếu bất kỳ đối số nào là NULL. Muốn bỏ qua NULL hãy dùng CONCAT_WS(separator, str1, str2...).'
      },
      {
        q: 'Theo LAB 04, để tìm mã sản phẩm có chứa chuỗi ký tự đúng nghĩa "_20" (dấu gạch dưới thật, không phải wildcard), ta viết mẫu LIKE nào?',
        opts: ["LIKE '%_20%'", "LIKE '%\\_20%'", "LIKE '%*20%'", "LIKE '%[_]20%'"],
        ans: 1,
        explain: 'Trong MySQL, ký tự _ là wildcard khớp 1 ký tự bất kỳ. Cần dùng dấu thoát mặc định \\ thành \'%\\_20%\'.'
      }
    ]
  },

  {
    id: 7,
    phase: 3,
    phaseName: 'Giai đoạn 3 · Đại số Quan hệ & SQL thực chiến',
    shortTitle: 'Gom nhóm, Phép nối (JOIN) & Subquery',
    title: 'Chặng 7: Tích Đề-các, Phép nối (JOIN), Gom nhóm (GROUP BY/HAVING) & Truy vấn lồng',
    duration: '4 – 5 giờ',
    summary: 'Làm chủ vũ khí mạnh nhất của SQL: nối nhiều bảng (CROSS, INNER, NATURAL, LEFT/RIGHT/FULL, SELF JOIN), gom nhóm thống kê (GROUP BY/HAVING) và truy vấn lồng (Non-correlated & Correlated Subquery).',
    sources: [
      { label: 'Slide 4 (Phần 2 & 3): JOIN & GROUP BY', path: '../Slide 4 - Mô hình quan hệ.pdf', type: 'theory' },
      { label: 'Bài 07: Tích Đề-các, Nối & Phép nhóm', path: '../07-Mô hình quan hệ-Các phép toán.pdf', type: 'theory' },
      { label: 'LAB 06: Group Queries', path: '../lab/LAB06_MYSQL (1).pdf', type: 'lab' },
      { label: 'LAB 07: MySQL JOIN', path: '../lab/LAB07 (1).pdf', type: 'lab' },
      { label: 'LAB 08: Subquery', path: '../lab/LAB08.pdf', type: 'lab' }
    ],
    tags: ['CROSS / INNER / NATURAL', 'LEFT / RIGHT / FULL / SELF', 'GROUP BY / HAVING', 'Correlated Subquery', 'EXISTS'],
    simTitle: 'Phòng thí nghiệm JOIN (Sơ đồ Venn + Bảng live) & Đường ống xử lý SQL',
    simDesc: 'Chuyển đổi qua lại giữa 7 kiểu JOIN trên bảng DONVI & DUAN (kèm Self Join), và bước từng bước qua thứ tự thực thi FROM → WHERE → GROUP BY → HAVING → SELECT!',
    theoryHtml: `
      <div class="card">
        <h3>1. Từ Tích Đề-các đến 6 loại Phép nối (Slide 4 + Bài 07 + LAB 07)</h3>
        <p>Cho <code>DONVI</code> (4 bộ, 4 cột — trong đó <code>DV4</code> chưa quản lý dự án nào) và <code>DUAN</code> (4 bộ, 4 cột — trong đó <code>DA4</code> có <code>MaDV = NULL</code>):</p>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>Phép nối</th><th>Ký hiệu ĐSQH</th><th>SQL tương ứng</th><th>Kết quả (DONVI &amp; DUAN)</th><th>Ghi chú thực chiến</th></tr></thead>
            <tbody>
              <tr><td><strong>Tích Đề-các</strong></td><td><code>R × S</code></td><td><code>FROM DONVI, DUAN</code> (hoặc <code>CROSS JOIN</code>)</td><td>16 bộ (4×4), 8 cột</td><td>Ghép mọi cặp bộ — cơ sở của mọi phép nối</td></tr>
              <tr><td><strong>Nối bằng (Inner)</strong></td><td><code>R ⋈<sub>cond</sub> S</code></td><td><code>INNER JOIN ... ON DONVI.MaDV = DUAN.MaDV</code></td><td>3 bộ, 8 cột</td><td>Chỉ giữ cặp khớp; mất DV4 và DA4</td></tr>
              <tr><td><strong>Nối tự nhiên</strong></td><td><code>R * S</code></td><td><code>NATURAL JOIN</code></td><td>3 bộ, <strong>7 cột</strong></td><td>Tự nối trên cột trùng tên và bỏ cột MaDV lặp</td></tr>
              <tr><td><strong>Nối ngoài trái</strong></td><td><code>R ⟕ S</code></td><td><code>LEFT JOIN ... ON ...</code></td><td>4 bộ (giữ DV4 + NULL)</td><td>Thêm <code>WHERE DUAN.MaDA IS NULL</code> ⇒ tìm đơn vị chưa có dự án!</td></tr>
              <tr><td><strong>Nối ngoài phải</strong></td><td><code>R ⟖ S</code></td><td><code>RIGHT JOIN ... ON ...</code></td><td>4 bộ (giữ DA4 + NULL)</td><td>Tìm dự án chưa có đơn vị kiểm soát</td></tr>
              <tr><td><strong>Nối ngoài đầy đủ</strong></td><td><code>R ⟗ S</code></td><td><code>FULL JOIN</code> (MySQL: <code>LEFT JOIN UNION RIGHT JOIN</code>)</td><td>5 bộ (giữ cả DV4 &amp; DA4)</td><td>MySQL không hỗ trợ trực tiếp <code>FULL JOIN</code>!</td></tr>
              <tr><td><strong>Tự nối (Self Join)</strong></td><td><code>E1 ⋈ E2</code></td><td><code>FROM employees e1 JOIN employees e2 ON e1.reportsTo = e2.employeeNumber</code></td><td>Cặp Nhân viên – Sếp</td><td>Bắt buộc dùng bí danh bảng (<code>e1, e2</code>)</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3>2. Phép nhóm 𝒥, Hàm tổng hợp &amp; Thứ tự xử lý logic SQL (LAB 06 + Slide 4)</h3>
        <p>Ký hiệu Đại số quan hệ: <code>&lt;attr&gt; 𝒥 &lt;f&gt;(R)</code> với 5 hàm nhóm: <code>COUNT, SUM, AVG, MIN, MAX</code>. Các hàm nhóm <em>bỏ qua giá trị NULL</em> (riêng <code>COUNT(*)</code> đếm mọi dòng, còn <code>COUNT(col)</code> chỉ đếm dòng NOT NULL).</p>
        <div class="callout emerald">
          <strong>Thứ tự thực thi logic BẮT BUỘC NHỚ khi viết SQL (Slide 4 trang 35):</strong>
          <br><strong>1. FROM / JOIN</strong> (lấy &amp; nối bảng) ➔ <strong>2. WHERE</strong> (lọc từng dòng thô <em>trước</em> khi gom nhóm) ➔ <strong>3. GROUP BY</strong> (gom các dòng cùng giá trị thành nhóm) ➔ <strong>4. HAVING</strong> (lọc từng nhóm <em>sau</em> khi tính hàm nhóm) ➔ <strong>5. SELECT</strong> (chọn cột &amp; alias) ➔ <strong>6. ORDER BY</strong> ➔ <strong>7. LIMIT</strong>.
        </div>
      </div>

      <div class="card">
        <h3>3. Truy vấn lồng — Subquery (LAB 08)</h3>
        <div class="grid-2">
          <div class="mini-card accent-teal">
            <div class="mc-title">Subquery không tương quan (Non-correlated)</div>
            <p class="mc-body">Truy vấn con <strong>độc lập</strong> với truy vấn ngoài ⇒ chạy <strong>trước và chỉ 1 lần duy nhất</strong>, trả kết quả cho truy vấn ngoài dùng với <code>=, IN, NOT IN</code>.</p>
            <div class="code-block"><pre><span class="kw">SELECT</span> * <span class="kw">FROM</span> orders
<span class="kw">WHERE</span> orderDate = (<span class="kw">SELECT MAX</span>(orderDate) <span class="kw">FROM</span> orders);</pre></div>
          </div>
          <div class="mini-card accent-amber">
            <div class="mc-title">Subquery tương quan (Correlated) &amp; EXISTS</div>
            <p class="mc-body">Truy vấn con <strong>tham chiếu cột của bảng ngoài</strong> ⇒ chạy <strong>lặp lại cho từng dòng</strong> của truy vấn ngoài (thường đi với so sánh nhóm hoặc <code>EXISTS</code>).</p>
            <div class="code-block"><pre><span class="kw">SELECT</span> * <span class="kw">FROM</span> products p
<span class="kw">WHERE</span> quantityInStock &gt; (
  <span class="kw">SELECT AVG</span>(quantityInStock) <span class="kw">FROM</span> products
  <span class="kw">WHERE</span> productLine = p.productLine
);</pre></div>
          </div>
        </div>
        <p style="font-size:13.5px;">Ngoài mệnh đề <code>WHERE</code>, Subquery còn đặt được trong <strong>danh sách cột <code>SELECT</code></strong> (scalar subquery) hoặc trong <strong>mệnh đề <code>FROM (...) AS alias</code></strong> (Derived Table — bảng dẫn xuất tạm).</p>
      </div>
    `,
    labs: [
      {
        id: 'lab6-all',
        source: 'LAB 06 · 5 Bài tập thực hành',
        title: 'Thống kê gom nhóm với GROUP BY, COUNT, SUM, ORDER BY trên classicmodels',
        en: '1. Cities & customer count. 2. Orders in March 2005 & each month in 2005. 3. Top 10 most valuable orders. 4. Product line & total stock. 5. CustomerNumber & total amount paid.',
        hint: 'Luôn xác định rõ bảng nguồn và cột nhóm: Câu 1 (customers, city), Câu 2 (orders, MONTH(orderDate)), Câu 3 (orderdetails, orderNumber), Câu 4 (products, productLine), Câu 5 (payments, customerNumber).',
        solution: `-- 1. Tên thành phố và số lượng khách hàng ở mỗi thành phố
SELECT city, COUNT(*) AS customerCount
FROM customers
GROUP BY city;

-- 2a. Số đơn hàng tháng 3/2005
SELECT COUNT(*) AS orders_Mar2005
FROM orders
WHERE YEAR(orderDate) = 2005 AND MONTH(orderDate) = 3;

-- 2b. Số đơn hàng cho từng tháng trong năm 2005
SELECT MONTH(orderDate) AS month_2005, COUNT(*) AS orderCount
FROM orders
WHERE YEAR(orderDate) = 2005
GROUP BY MONTH(orderDate)
ORDER BY month_2005;

-- 3. 10 mã đơn hàng có giá trị lớn nhất
SELECT orderNumber, SUM(quantityOrdered * priceEach) AS totalValue
FROM orderdetails
GROUP BY orderNumber
ORDER BY totalValue DESC
LIMIT 10;

-- 4. Dòng sản phẩm và tổng tồn kho của nhóm đó
SELECT productLine, SUM(quantityInStock) AS totalStock
FROM products
GROUP BY productLine;

-- 5. Mã khách hàng và tổng số tiền khách hàng đã thanh toán
SELECT customerNumber, SUM(amount) AS totalPaid
FROM payments
GROUP BY customerNumber;`,
        note: 'Trong câu 2b, lọc năm 2005 bằng WHERE trước khi GROUP BY theo tháng để đạt hiệu năng cao nhất!'
      },
      {
        id: 'lab7-all',
        source: 'LAB 07 · 5 Bài tập thực hành',
        title: 'Truy vấn đa bảng với INNER JOIN và LEFT JOIN (... IS NULL)',
        en: '1. Employees & their office. 2. Items never ordered. 3. Orders in March 2003 with total value. 4. Product lines & total products ordered desc. 5. Customer name & total amount purchased.',
        hint: 'Câu 2 là mẫu kinh điển của LEFT JOIN tìm phần tử không khớp: products LEFT JOIN orderdetails WHERE orderdetails.productCode IS NULL!',
        solution: `-- 1. Thông tin nhân viên và văn phòng nơi họ làm việc
SELECT e.employeeNumber, CONCAT(e.firstName, ' ', e.lastName) AS fullName,
       o.officeCode, o.city, o.country
FROM employees e
INNER JOIN offices o ON e.officeCode = o.officeCode;

-- 2. Các mặt hàng chưa có ai đặt mua (LEFT ANTI-JOIN)
SELECT p.productCode, p.productName
FROM products p
LEFT JOIN orderdetails od ON p.productCode = od.productCode
WHERE od.productCode IS NULL;

-- 3. Đơn hàng tháng 3/2003 (orderDate, requiredDate, status) và tổng giá trị
SELECT o.orderNumber, o.orderDate, o.requiredDate, o.status,
       SUM(od.quantityOrdered * od.priceEach) AS totalValue
FROM orders o
INNER JOIN orderdetails od ON o.orderNumber = od.orderNumber
WHERE YEAR(o.orderDate) = 2003 AND MONTH(o.orderDate) = 3
GROUP BY o.orderNumber, o.orderDate, o.requiredDate, o.status;

-- 4. Thông tin dòng sản phẩm và tổng số sản phẩm (hoặc tồn kho) sắp giảm dần
SELECT pl.productLine, pl.textDescription, COUNT(p.productCode) AS totalProducts
FROM productlines pl
LEFT JOIN products p ON pl.productLine = p.productLine
GROUP BY pl.productLine, pl.textDescription
ORDER BY totalProducts DESC;

-- 5. Tên khách hàng và tổng số tiền đã mua
SELECT c.customerName, SUM(od.quantityOrdered * od.priceEach) AS totalPurchased
FROM customers c
INNER JOIN orders o ON c.customerNumber = o.customerNumber
INNER JOIN orderdetails od ON o.orderNumber = od.orderNumber
GROUP BY c.customerNumber, c.customerName;`,
        note: 'Ở câu 5, gom nhóm theo cả customerNumber và customerName để tránh gộp nhầm nếu có 2 khách trùng tên và tuân thủ chuẩn ANSI SQL.'
      },
      {
        id: 'lab8-all',
        source: 'LAB 08 · 4 Bài tập thực hành',
        title: 'Truy vấn lồng (Subquery) & So sánh trực tiếp với cách viết JOIN',
        en: '1. Products ordered in March 2005 (Subquery vs JOIN). 2. Orders in most recent month. 3. Orders & total value (Subquery vs JOIN). 4. Customer name & total amount to pay (Subquery).',
        hint: 'Câu 1: lồng 2 lớp IN (products → orderdetails → orders). Câu 2: tách YEAR & MONTH của MAX(orderDate). Câu 3 & 4: dùng Subquery trong SELECT hoặc Derived Table trong FROM.',
        solution: `-- 1a. Subquery: sản phẩm được đặt trong tháng 3/2005
SELECT * FROM products
WHERE productCode IN (
  SELECT productCode FROM orderdetails
  WHERE orderNumber IN (
    SELECT orderNumber FROM orders
    WHERE YEAR(orderDate) = 2005 AND MONTH(orderDate) = 3
  )
);
-- 1b. So sánh bằng JOIN (thường tối ưu hơn, nhớ dùng DISTINCT!)
SELECT DISTINCT p.*
FROM products p
INNER JOIN orderdetails od ON p.productCode = od.productCode
INNER JOIN orders o ON od.orderNumber = o.orderNumber
WHERE YEAR(o.orderDate) = 2005 AND MONTH(o.orderDate) = 3;

-- 2. Các đơn hàng trong tháng gần nhất (dùng Subquery)
SELECT * FROM orders
WHERE YEAR(orderDate)  = (SELECT YEAR(MAX(orderDate)) FROM orders)
  AND MONTH(orderDate) = (SELECT MONTH(MAX(orderDate)) FROM orders);

-- 3. Thông tin đơn hàng và tổng giá trị (Subquery trong SELECT)
SELECT o.orderNumber, o.orderDate, o.status,
       (SELECT SUM(quantityOrdered * priceEach)
        FROM orderdetails od
        WHERE od.orderNumber = o.orderNumber) AS totalValue
FROM orders o;

-- 4. Tên khách hàng và tổng tiền phải trả (Derived Table trong FROM)
SELECT c.customerName, t.totalPay
FROM customers c
INNER JOIN (
  SELECT o.customerNumber, SUM(od.quantityOrdered * od.priceEach) AS totalPay
  FROM orders o
  INNER JOIN orderdetails od ON o.orderNumber = od.orderNumber
  GROUP BY o.customerNumber
) AS t ON c.customerNumber = t.customerNumber;`,
        note: 'Khi đối chiếu Subquery vs JOIN: JOIN tránh chạy lặp lại truy vấn con tương quan cho từng dòng nên thường nhanh hơn trên bảng lớn.'
      }
    ],
    quiz: [
      {
        q: 'Giữa WHERE và HAVING trong câu lệnh SELECT có GROUP BY, phát biểu nào ĐÚNG?',
        opts: ['WHERE lọc nhóm sau khi tính SUM/COUNT, HAVING lọc từng dòng trước khi nhóm', 'WHERE lọc từng bộ TRƯỚC khi gom nhóm; HAVING lọc từng nhóm SAU khi tính hàm nhóm', 'Hai mệnh đề hoàn toàn giống nhau và thay thế được cho nhau ở mọi tình huống', 'HAVING luôn đứng trước GROUP BY'],
        ans: 1,
        explain: 'Thứ tự thực thi là FROM → WHERE → GROUP BY → HAVING → SELECT. Do đó WHERE lọc dòng thô, HAVING lọc điều kiện trên nhóm/hàm nhóm.'
      },
      {
        q: 'Trong MySQL không có lệnh FULL OUTER JOIN. Làm thế nào để thu được kết quả tương đương của DONVI ⟗ DUAN?',
        opts: ['Dùng CROSS JOIN', 'Dùng NATURAL JOIN', 'Dùng (DONVI LEFT JOIN DUAN ...) UNION (DONVI RIGHT JOIN DUAN ...)', 'Dùng SELF JOIN'],
        ans: 2,
        explain: 'Slide 4 trang 34 chỉ rõ: ghép LEFT JOIN với RIGHT JOIN qua UNION (loại bỏ phần trùng ở giữa) sẽ cho kết quả đúng bằng FULL OUTER JOIN.'
      },
      {
        q: 'So sánh phép nối bằng (INNER JOIN) và phép nối tự nhiên (NATURAL JOIN) giữa DONVI (4 cột) và DUAN (4 cột, chung cột MaDV):',
        opts: ['Số bộ khác nhau', 'Nối bằng cho 8 cột (lặp MaDV), nối tự nhiên cho 7 cột (bỏ cột MaDV dư thừa)', 'Nối tự nhiên giữ cả bộ NULL như LEFT JOIN', 'Nối tự nhiên cho 16 bộ'],
        ans: 1,
        explain: 'Cả hai đều cho 3 bộ khớp, nhưng NATURAL JOIN tự loại bỏ cột trùng tên dư thừa nên còn 7 cột thay vì 8.'
      },
      {
        q: 'Sự khác biệt cốt lõi về cách thực thi giữa Subquery không tương quan và Subquery tương quan (LAB 08) là gì?',
        opts: ['Subquery tương quan chạy 1 lần trước truy vấn ngoài', 'Subquery không tương quan chạy 1 lần trước truy vấn ngoài; Subquery tương quan chạy lặp lại cho từng dòng của truy vấn ngoài', 'Subquery tương quan không được dùng trong WHERE', 'Subquery không tương quan bắt buộc có EXISTS'],
        ans: 1,
        explain: 'Subquery không tương quan độc lập nên chạy 1 lần duy nhất; Subquery tương quan dùng giá trị từ bảng ngoài nên phải đánh giá lại cho mỗi dòng ngoài.'
      }
    ]
  },

  {
    id: 8,
    phase: 4,
    phaseName: 'Giai đoạn 4 · Thiết kế chuẩn & Tổng ôn',
    shortTitle: '4 Nguyên tắc Thiết kế Lược đồ tốt',
    title: 'Chặng 8: Nguyên tắc thiết kế Lược đồ Quan hệ — Dị thường, NULL & Bộ giả',
    duration: '2 giờ',
    summary: 'Đánh giá chất lượng thiết kế CSDL qua 4 nguyên tắc vàng (NT1–NT4): ngữ nghĩa rõ ràng, loại trừ 3 dị thường cập nhật (Chèn/Xóa/Sửa), hạn chế NULL và tránh sinh bộ giả (Spurious Tuples).',
    sources: [
      { label: 'Bài 08: Nguyên tắc thiết kế lược đồ quan hệ', path: '../08-Nguyên tắc thiết kế lược đồ quan hệ.pdf', type: 'theory' }
    ],
    tags: ['Top-down / Bottom-up', 'NT1–NT4', 'Dị thường cập nhật', 'Spurious Tuples', 'Chuẩn hóa'],
    simTitle: 'Phòng thí nghiệm Dị thường Cập nhật (NT2) & Bộ giả Spurious Tuples (NT4)',
    simDesc: 'Tự tay gây ra Dị thường Chèn / Xóa / Sửa trên bảng gộp NHANVIEN_DONVI, sau đó tách bảng để xem lỗi biến mất; và quan sát 2 bộ giả xuất hiện khi nối trên cột không phải khóa!',
    theoryHtml: `
      <div class="card">
        <h3>1. Hai giải pháp thiết kế CSDL Quan hệ (Bài 08)</h3>
        <div class="grid-2">
          <div class="mini-card accent-teal">
            <div class="mc-title">⬆️ Thiết kế Dưới lên (Design by Synthesis)</div>
            <p class="mc-body">Xuất phát từ các <strong>thuộc tính riêng rẽ</strong> và mối quan hệ (phụ thuộc hàm) giữa chúng ➔ <em>tổng hợp</em> thành các lược đồ quan hệ tốt.</p>
          </div>
          <div class="mini-card accent-amber">
            <div class="mc-title">⬇️ Thiết kế Trên xuống (Design by Analyse)</div>
            <p class="mc-body">Xuất phát từ các lược đồ quan hệ sinh ra từ <strong>mô hình quan niệm (ER)</strong> ➔ <em>phân tích &amp; tách nhỏ</em> các quan hệ cho tới khi đạt chuẩn mong muốn.</p>
          </div>
        </div>
      </div>

      <div class="card">
        <h3>2. Bốn Nguyên tắc vàng (NT1 – NT4) đánh giá Lược đồ Quan hệ</h3>
        <div class="grid-2">
          <div class="mini-card accent-navy">
            <div class="mc-title">NT1 · Ngữ nghĩa thuộc tính rõ ràng</div>
            <p class="mc-body">Mỗi lược đồ quan hệ nên tương ứng đúng <strong>1 kiểu thực thể</strong> hoặc <strong>1 kiểu liên kết</strong>. Không trộn lẫn thuộc tính của nhiều thực thể (như gộp NHANVIEN + DONVI vào 1 bảng) để ý nghĩa mỗi dòng luôn rành mạch.</p>
          </div>
          <div class="mini-card accent-rose">
            <div class="mc-title">NT2 · Tránh dư thừa &amp; 3 Dị thường cập nhật</div>
            <p class="mc-body">Khi gộp <code>NHANVIEN_DONVI</code>, thông tin đơn vị (<code>TenDV, MaNQL</code>) lặp lại ở mọi nhân viên cùng phòng, sinh 3 dị thường:<br>• <strong>Dị thường chèn:</strong> Thêm đơn vị mới chưa có nhân viên ⇒ phải điền <code>NULL</code> cho khóa chính <code>MaNV</code> (bất hợp lệ!).<br>• <strong>Dị thường xóa:</strong> Xóa nhân viên duy nhất <code>NV061</code> của phòng Lãnh đạo ⇒ mất sạch thông tin phòng Lãnh đạo!<br>• <strong>Dị thường sửa đổi:</strong> Phòng Nghiên cứu đổi tên/đổi quản lý ⇒ phải sửa đồng bộ ở nhiều dòng, sót 1 dòng là dữ liệu mâu thuẫn!</p>
          </div>
          <div class="mini-card accent-amber">
            <div class="mc-title">NT3 · Tránh thuộc tính thường xuyên NULL</div>
            <p class="mc-body">Bảng nhiều ô <code>NULL</code> gây 3 hệ quả xấu:<br>1. Tốn không gian lưu trữ.<br>2. Giảm ý nghĩa kết quả các phép nối (JOIN).<br>3. Các hàm nhóm (<code>COUNT, SUM, AVG</code>...) không tính toán được trên <code>NULL</code>.</p>
          </div>
          <div class="mini-card accent-violet">
            <div class="mc-title">NT4 · Tránh sinh các "bộ giả" (Spurious Tuples)</div>
            <p class="mc-body">Chỉ thiết kế sao cho các bảng nối bằng nhau trên <strong>Khóa chính / Khóa ngoài</strong>. Nếu tách bừa thành <code>NHANVIEN_DIADIEM(Ten, DiadiemDA)</code> và <code>NHANVIEN_DUAN(MaNV, MaDA, Sogio, TenDA, DiadiemDA)</code> rồi nối tự nhiên theo <code>DiadiemDA</code> (không phải khóa!) ⇒ sinh ra <strong>bộ giả</strong> ghép nhầm <code>NV001</code> với tên <code>Giang</code> và <code>NV018</code> với tên <code>Vân</code>!</p>
          </div>
        </div>
        <div class="callout emerald">
          <strong>Cầu nối sang chặng tiếp theo của môn CSDL (Slide 08, trang 9):</strong> 4 nguyên tắc NT1–NT4 mang tính trực giác ("không hình thức"). Để kiểm chứng và tách bảng tự động bằng toán học, môn học sẽ đi tiếp vào 3 trụ cột lý thuyết: <strong>Phụ thuộc hàm (Functional Dependency)</strong> ➔ <strong>Chuẩn hóa (1NF, 2NF, 3NF, BCNF)</strong> ➔ <strong>Thuật toán thiết kế CSDL bảo toàn thông tin &amp; phụ thuộc hàm</strong>.
        </div>
      </div>
    `,
    labs: [
      {
        id: 'm8-ex1',
        source: 'Bài tập thiết kế · Slide 08 trang 5',
        title: 'Phân tích 3 dị thường cập nhật của bảng NHANVIEN_DONVI và đề xuất tách bảng đạt NT1 & NT2',
        en: 'Identify insert/delete/update anomalies in NHANVIEN_DONVI and decompose into clean relations.',
        hint: 'Tách thành 2 bảng đúng bản chất thực thể: NHANVIEN (mang khóa ngoài MaDV) và DONVI (chứa TenDV, MaNQL).',
        solution: `-- Lược đồ gốc bị lỗi (trộn 2 thực thể):
-- NHANVIEN_DONVI(MaNV, Hodem, Ten, Ngaysinh, Diachi, MaDV, TenDV, MaNQL)

-- Cách tách chuẩn (thỏa NT1, NT2, NT3, NT4):
CREATE TABLE DONVI (
  MaDV  INT PRIMARY KEY,
  TenDV VARCHAR(100) NOT NULL,
  MaNQL VARCHAR(10)
);

CREATE TABLE NHANVIEN (
  MaNV     VARCHAR(10) PRIMARY KEY,
  Hodem    VARCHAR(50),
  Ten      VARCHAR(50),
  Ngaysinh DATE,
  Diachi   VARCHAR(100),
  MaDV     INT,
  CONSTRAINT fk_nv_dv FOREIGN KEY (MaDV) REFERENCES DONVI(MaDV)
);

-- Kiểm chứng:
-- 1. Chèn phòng mới chưa có NV? -> INSERT INTO DONVI bình thường! (Hết dị thường chèn)
-- 2. Xóa NV061? -> Phòng Lãnh đạo trong DONVI vẫn còn nguyên! (Hết dị thường xóa)
-- 3. Đổi tên phòng 5? -> Chỉ UPDATE đúng 1 dòng trong DONVI! (Hết dị thường sửa)`,
        note: 'Lưu ý: Sau khi tách, mọi phép nối NHANVIEN ⋈ DONVI đều thực hiện trên khóa ngoài/khóa chính MaDV ⇒ bảo đảm không bao giờ sinh bộ giả (đạt NT4).'
      },
      {
        id: 'm8-ex2',
        source: 'Bài tập phân tích · Slide 08 trang 7–8',
        title: 'Giải thích vì sao NHANVIEN_DIADIEM * NHANVIEN_DUAN sinh 2 bộ giả và cách sửa',
        en: 'Explain why joining NHANVIEN_DIADIEM and NHANVIEN_DUAN on DiadiemDA generates spurious tuples.',
        hint: 'DiadiemDA = "Hà Nội" không duy nhất (cả Vân/NV001 và Giang/NV018 đều làm ở Hà Nội) ⇒ phép nối tự nhiên ghép chéo mọi người ở Hà Nội với mọi dự án ở Hà Nội!',
        solution: `1. Nguyên nhân:
   - Thuộc tính nối DiadiemDA KHÔNG phải khóa chính hay khóa ngoài.
   - Ở Hà Nội có 2 nhân viên (Vân, Giang) và 2 dòng dự án (NV001-DA01, NV018-DA01).
   - Phép nối tạo tích chéo 2 × 2 = 4 dòng ở Hà Nội, sinh 2 bộ giả sai sự thật:
     • (Hà Nội, NV001, 1, 32, DA01, Giang)  <-- Sai! NV001 tên là Vân!
     • (Hà Nội, NV018, 1, 20, DA01, Vân)    <-- Sai! NV018 tên là Giang!

2. Cách sửa chuẩn (theo NT4):
   - Tách thành các bảng có khóa rõ ràng:
     • NHANVIEN(MaNV, Ten)
     • DUAN(MaDA, TenDA, DiadiemDA)
     • THAMGIA(MaNV, MaDA, Sogio)
   - Khi nối lại theo khóa (MaNV và MaDA), thu được CHÍNH XÁC 4 bộ gốc, 0 bộ giả!`,
        note: 'Trong lý thuyết chuẩn hóa sau này, yêu cầu không sinh bộ giả chính là tính chất "Phép tách kết nối không tổn thất thông tin" (Lossless-Join Decomposition).'
      }
    ],
    quiz: [
      {
        q: 'Trong bảng gộp NHANVIEN_DONVI, khi xóa nhân viên duy nhất NV061 của phòng Lãnh đạo khiến thông tin phòng Lãnh đạo bị mất theo, đây là loại dị thường nào?',
        opts: ['Dị thường chèn', 'Dị thường xóa', 'Dị thường sửa đổi', 'Bộ giả (Spurious tuple)'],
        ans: 1,
        explain: 'Việc xóa một thực thể nhân viên vô tình làm mất dữ liệu của thực thể đơn vị đi kèm gọi là Dị thường xóa (Deletion Anomaly).'
      },
      {
        q: 'Đâu KHÔNG PHẢI là tác hại của việc thiết kế bảng có nhiều giá trị NULL (NT3)?',
        opts: ['Tốn không gian lưu trữ', 'Kết quả các phép nối bị giảm ý nghĩa', 'Các hàm nhóm COUNT/SUM không tính được trên giá trị NULL', 'Luôn gây ra dị thường sửa đổi trên khóa chính'],
        ans: 3,
        explain: 'Theo Slide 08 trang 6, 3 tác hại của NULL là: tốn không gian lưu trữ, phép nối giảm ý nghĩa, và hàm nhóm không tính trên NULL.'
      },
      {
        q: 'Theo Nguyên tắc 4 (NT4), làm thế nào để đảm bảo phép nối hai bảng không sinh ra các "bộ giả" (Spurious Tuples)?',
        opts: ['Chỉ dùng phép nối ngoài đầy đủ (FULL JOIN)', 'Thiết kế lược đồ sao cho phép nối được thực hiện với điều kiện bằng trên khóa chính và/hoặc khóa ngoài', 'Chỉ giữ tối đa 3 cột trong mỗi bảng', 'Không bao giờ tách bảng'],
        ans: 1,
        explain: 'Nối trên thuộc tính không phải khóa (như DiadiemDA) gây ghép chéo sai. Nối bằng trên PK/FK đảm bảo giữ nguyên sự thật của dữ liệu.'
      },
      {
        q: 'Thiết kế bằng cách xuất phát từ lược đồ quan hệ thu được từ mô hình ER rồi phân tích tách nhỏ dần gọi là giải pháp gì?',
        opts: ['Thiết kế dưới lên (Design by synthesis)', 'Thiết kế trên xuống (Design by analyse)', 'Thiết kế vật lý', 'Thiết kế đệ quy'],
        ans: 1,
        explain: 'Slide 08 trang 2: Trên xuống (design by analyse) đi từ lược đồ quan niệm rồi tách nhỏ; Dưới lên (design by synthesis) đi từ các thuộc tính riêng rẽ tổng hợp lên.'
      }
    ]
  }
];

window.DB_MODULES = [...window.DB_MODULES_PART1, ...window.DB_MODULES_PART2];

// Bản đồ đối chiếu toàn bộ 16 file PDF trong thư mục db/
window.DB_SOURCE_MAP = [
  { file: '1_CoSoDuLieu_DuLieu_HQTCSDL (1).pdf', type: 'Lý thuyết', author: 'Phạm Thị Quỳnh Trang', pages: 10, moduleId: 1, topics: 'Dữ liệu, CSDL SOHUUOTO, 3 tính chất, DBMS, 8 chức năng, DDL/DML, 7 vai trò, 4 đặc trưng' },
  { file: 'Slide2.pdf', type: 'Lý thuyết', author: 'Phạm Thị Quỳnh Trang', pages: 17, moduleId: 2, topics: 'Mô hình CSDL, 3 mức trừu tượng, Lược đồ vs Trạng thái, Thực thể, Thuộc tính, Khóa, Liên kết, Đệ quy, Thực thể yếu' },
  { file: 'Slide3-Mo_hinh_thuc_the_lien_ket_ER.pdf', type: 'Lý thuyết', author: 'Phạm Thị Quỳnh Trang', pages: 23, moduleId: 3, topics: 'Từ yêu cầu → ER, Chen (min,max), Chân chim (Crow\'s Foot), Tách bậc 3 → bậc 2, CONGTY, UNIVERSITY, BANK, Cửa hàng' },
  { file: 'Slide 4 - Mô hình quan hệ.pdf', type: 'Lý thuyết', author: 'Phạm Thị Quỳnh Trang', pages: 62, moduleId: 4, extraModules: [5, 6, 7], topics: 'Tổng hợp lớn: Khái niệm quan hệ (Chặng 4), Đại số QH & SQL (Chặng 6–7), 7 bước ER→QH & EER 8A–8D + Union (Chặng 5)' },
  { file: '07-Mô hình quan hệ - Chuyển đổi mô hình ER thành mô hình quan hệ.pdf', type: 'Lý thuyết', author: 'Nguyễn Hải Châu', pages: 23, moduleId: 5, topics: 'Chi tiết 7 bước chuyển đổi ER CONGTY & Liên kết cấp 3 DAILY–VATTU–DUAN (L:M:N vs 1:M:N)' },
  { file: '07-Mô hình quan hệ-Các phép toán.pdf', type: 'Lý thuyết', author: 'Nguyễn Hải Châu', pages: 25, moduleId: 6, extraModules: [7], topics: 'DONVI/DUAN, Insert/Delete/Update, σ π ρ ∪ ∩ −, ×, ⋈, *, ⟕ ⟖ ⟗, Phép nhóm 𝒥' },
  { file: '08-Nguyên tắc thiết kế lược đồ quan hệ.pdf', type: 'Lý thuyết', author: 'Nguyễn Hải Châu', pages: 9, moduleId: 8, topics: 'Top-down vs Bottom-up, 4 Nguyên tắc NT1–NT4, Dị thường NHANVIEN_DONVI, Bộ giả NHANVIEN_DIADIEM * NHANVIEN_DUAN' },
  { file: 'lab/LAB01.pdf', type: 'Thực hành', author: 'MySQL Lab', pages: 5, moduleId: 1, topics: 'Cài đặt MySQL, my.ini (port, basedir, datadir), thư mục, kết nối CLI, SHOW/CREATE/USE/DROP DATABASE' },
  { file: 'lab/LAB02.pdf', type: 'Thực hành', author: 'MySQL Lab', pages: 12, moduleId: 4, topics: 'Kiểu dữ liệu MySQL, CREATE TABLE, InnoDB vs MyISAM, PK/FK/ON UPDATE CASCADE, ALTER/DROP TABLE, My_Classicmodels' },
  { file: 'lab/LAB03 (1).pdf', type: 'Thực hành', author: 'MySQL Lab', pages: 11, moduleId: 6, topics: 'Cài đặt classicmodels (8 bảng), SELECT, WHERE, AND/OR, IS NULL, DISTINCT, LIMIT S,N' },
  { file: 'lab/LAB04 (1).pdf', type: 'Thực hành', author: 'MySQL Lab', pages: 14, moduleId: 6, topics: 'IN/NOT IN, BETWEEN, LIKE (% _ \\), hiệu năng Index, Derived Attribute, ORDER BY, UNION/UNION ALL' },
  { file: 'lab/LAB05 (1).pdf', type: 'Thực hành', author: 'MySQL Lab', pages: 14, moduleId: 6, topics: 'SUBSTRING, CONCAT, CONCAT_WS, REPLACE, IF, LAST_INSERT_ID, DATEDIFF, ADDDATE, EXTRACT' },
  { file: 'lab/LAB06_MYSQL (1).pdf', type: 'Thực hành', author: 'MySQL Lab', pages: 9, moduleId: 7, topics: 'Hàm nhóm SUM/AVG/MAX/MIN/COUNT, GROUP BY (MySQL vs ANSI), HAVING vs WHERE' },
  { file: 'lab/LAB07 (1).pdf', type: 'Thực hành', author: 'MySQL Lab', pages: 12, moduleId: 7, topics: 'Sơ đồ Venn SQL JOINs, INNER JOIN 2–3 bảng, Table Alias, LEFT JOIN & IS NULL, SELF JOIN' },
  { file: 'lab/LAB08.pdf', type: 'Thực hành', author: 'MySQL Lab', pages: 6, moduleId: 7, topics: 'Non-correlated Subquery (=, IN, NOT IN), Correlated Subquery (EXISTS), Subquery trong SELECT & FROM' },
  { file: 'lab/LAB09.pdf', type: 'Thực hành', author: 'MySQL Lab', pages: 9, moduleId: 6, topics: 'INSERT VALUES, INSERT SELECT, UPDATE WHERE, DELETE (1 & nhiều bảng), FK RESTRICT/CASCADE/SET NULL' }
];

// 3 Lộ trình học linh hoạt theo quỹ thời gian
window.DB_SCHEDULES = {
  standard: {
    name: 'Tiêu chuẩn (4 tuần · 2 chặng/tuần)',
    desc: 'Phù hợp học song song trên lớp, cân bằng giữa hiểu sâu lý thuyết và gõ code thực hành MySQL.',
    items: [
      { title: 'Tuần 1 · Nền tảng & ER cơ bản', meta: 'Chặng 1 + Chặng 2 (~5 giờ)', desc: 'Nắm vững DBMS, cài MySQL xong LAB 01; hiểu 3 mức trừu tượng, thực thể, thuộc tính, liên kết đệ quy và thực thể yếu.' },
      { title: 'Tuần 2 · Vẽ ER & Tạo bảng MySQL', meta: 'Chặng 3 + Chặng 4 (~6 giờ)', desc: 'Vẽ thành thạo Chen & Chân chim; làm chủ khóa, 5 ràng buộc toàn vẹn và dựng xong 4 bảng My_Classicmodels (LAB 02).' },
      { title: 'Tuần 3 · Chuyển đổi & SQL cốt lõi', meta: 'Chặng 5 + Chặng 6 (~8 giờ)', desc: 'Thuần thục 7 bước ER→QH, EER 8A–8D; cài classicmodels và hoàn thành trọn bộ LAB 03, 04, 05, 09.' },
      { title: 'Tuần 4 · JOIN/Subquery & Thiết kế chuẩn', meta: 'Chặng 7 + Chặng 8 (~6 giờ)', desc: 'Chinh phục GROUP BY, JOIN, Subquery (LAB 06–08); nắm 4 nguyên tắc NT1–NT4 và làm đề ôn tổng hợp.' }
    ]
  },
  sprint: {
    name: 'Cấp tốc ôn thi (7 ngày)',
    desc: 'Tập trung trọng tâm hay ra thi: đọc sơ đồ ER, 7 bước chuyển đổi, EER 8A–8D, Đại số quan hệ ↔ SQL và NT1–NT4.',
    items: [
      { title: 'Ngày 1–2 · Lý thuyết ER & Chuyển đổi', meta: 'Chặng 1, 2, 3, 4', desc: 'Lướt nhanh Chặng 1–2, tập trung bẫy đọc Chen (min,max) vs Chân chim và 5 ràng buộc toàn vẹn.' },
      { title: 'Ngày 3 · Trọng tâm ăn điểm cao', meta: 'Chặng 5 (ER/EER → Quan hệ)', desc: 'Thực hành lại toàn bộ Stepper 7 bước CONGTY, bài BANK, liên kết bậc 3 (1:M:N) và ma trận 8A–8D + Union.' },
      { title: 'Ngày 4–5 · Đại số QH & SQL thực chiến', meta: 'Chặng 6 + Chặng 7', desc: 'Đối chiếu bảng Đại số QH ↔ SQL, thành thạo LEFT JOIN IS NULL, GROUP BY/HAVING, Self Join và Subquery.' },
      { title: 'Ngày 6–7 · Nguyên tắc thiết kế & Thi thử', meta: 'Chặng 8 + Phòng Ôn tập tổng hợp', desc: 'Học kỹ 3 dị thường cập nhật & 2 bộ giả NT4, sau đó làm lại toàn bộ 32 câu Quiz cho tới khi đạt ≥ 90%.' }
    ]
  },
  deep: {
    name: 'Chuyên sâu (8 tuần · 1 chặng/tuần)',
    desc: 'Mỗi tuần 1 chặng trọn vẹn: đọc lại PDF gốc, tự gõ từng câu SQL trên MySQL Workbench và mở rộng thêm biến thể.',
    items: [
      { title: 'Tuần 1–3 · Tư duy thiết kế quan niệm', meta: 'Chặng 1 → Chặng 3', desc: 'Mỗi tuần 1 chặng, tự vẽ thêm sơ đồ ER cho UNIVERSITY & Đăng ký học phần trên công cụ vẽ.' },
      { title: 'Tuần 4–5 · Thiết kế logic & DDL', meta: 'Chặng 4 → Chặng 5', desc: 'Chuyển đổi toàn bộ CONGTY, BANK và Chủ sở hữu ô tô thành script CREATE TABLE chạy thật trên MySQL.' },
      { title: 'Tuần 6–7 · Thành thạo truy vấn SQL', meta: 'Chặng 6 → Chặng 7', desc: 'Giải 100% bài tập LAB 03–09 trên classicmodels, mỗi bài viết ít nhất 2 cách (JOIN vs Subquery).' },
      { title: 'Tuần 8 · Kiểm định thiết kế & Tổng kết', meta: 'Chặng 8 + Mini Project', desc: 'Tự rà soát lại lược đồ của mình theo NT1–NT4 và chuẩn bị bước sang học phần Chuẩn hóa (1NF–BCNF).' }
    ]
  }
};
