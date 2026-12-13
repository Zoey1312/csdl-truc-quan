// Nội dung chi tiết Chặng 1 -> Chặng 4 (Đồng bộ 100% với slide lý thuyết & LAB01–LAB02)
window.DB_MODULES_PART1 = [
  {
    id: 1,
    phase: 1,
    phaseName: 'Giai đoạn 1 · Khởi động & Mô hình hóa',
    shortTitle: 'CSDL, HQT CSDL & Làm quen MySQL',
    title: 'Chặng 1: Dữ liệu, Cơ sở dữ liệu, DBMS & Khởi động MySQL',
    duration: '2 – 3 giờ',
    summary: 'Hiểu bản chất Dữ liệu – CSDL – DBMS qua ví dụ SOHUUOTO, phân biệt DDL/DML và cài đặt, cấu hình, kết nối MySQL Server ngay từ buổi đầu.',
    sources: [
      { label: 'Slide 1: Dữ liệu, CSDL & HQTCSDL', path: '../1_CoSoDuLieu_DuLieu_HQTCSDL (1).pdf', type: 'theory' },
      { label: 'LAB 01: Install & Manage MySQL', path: '../lab/LAB01.pdf', type: 'lab' }
    ],
    tags: ['Miniworld', 'DBMS', 'DDL / DML', 'my.ini', 'MySQL CLI'],
    simTitle: 'Mô phỏng Luồng truy vấn DBMS & Trình tạo lệnh MySQL CLI',
    simDesc: 'Chọn một tình huống truy vấn thực tế để xem cách DBMS diễn giải yêu cầu trên CSDL SOHUUOTO, và thực hành cấu hình cổng MySQL (3306 / 3307).',
    theoryHtml: `
      <div class="card">
        <h3>1. Từ Dữ liệu (Data) đến Cơ sở dữ liệu (Database)</h3>
        <p><strong>Dữ liệu</strong> là những sự kiện đã biết có thể ghi lại được và mang ý nghĩa ngầm định (<em>Elmasri &amp; Navathe</em>). Ví dụ: <code>"Trần Văn A, Kỹ sư, Phòng CNTT, 2019"</code> hay <code>"Hà Nội, 07/09/2026, 31°C, mưa rào"</code>.</p>
        <p><strong>Cơ sở dữ liệu (CSDL)</strong> là tập hợp các dữ liệu <em>có liên quan logic với nhau</em>, lưu trữ trên máy tính, có nhiều người dùng và tổ chức theo một mô hình. CSDL luôn mang 3 tính chất cốt lõi:</p>
        <div class="grid-3">
          <div class="mini-card accent-navy">
            <div class="mc-title">🌍 Thế giới thu nhỏ (Miniworld)</div>
            <p class="mc-body">Phản ánh một khía cạnh cụ thể của thế giới thực. Khi thực tế đổi, CSDL cập nhật theo.</p>
            <div class="mc-eg">VD: CSDL trường học chỉ lưu sinh viên, môn học — không lưu mọi thứ trên đời.</div>
          </div>
          <div class="mini-card accent-teal">
            <div class="mc-title">🎯 Mục đích riêng</div>
            <p class="mc-body">Được thiết kế, xây dựng và phục vụ cho một nhóm người dùng và nghiệp vụ xác định.</p>
            <div class="mc-eg">VD: CSDL SOHUUOTO quản lý sở hữu xe ô tô, không dùng tính lương nhân viên.</div>
          </div>
          <div class="mini-card accent-amber">
            <div class="mc-title">🔗 Liên kết logic</div>
            <p class="mc-body">Không phải tập dữ liệu ngẫu nhiên mà các bảng liên kết chặt chẽ qua khóa.</p>
            <div class="mc-eg">VD: <code>CONGDAN</code> và <code>OTO</code> nối nhau qua bảng <code>SOHUU</code>.</div>
          </div>
        </div>

        <h4>Ví dụ xuyên suốt từ Slide 1: CSDL SOHUUOTO</h4>
        <div class="diagram-box">
          <svg viewBox="0 0 760 150" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="25" width="200" height="100" rx="12" fill="#0f1e3d"/>
            <text x="120" y="54" fill="#38bdf8" font-weight="700" font-size="14" text-anchor="middle">CONGDAN</text>
            <text x="120" y="78" fill="#e2e8f0" font-size="12" text-anchor="middle">Số CMND (PK), Họ tên,</text>
            <text x="120" y="98" fill="#e2e8f0" font-size="12" text-anchor="middle">Ngày sinh, Giới tính</text>

            <rect x="280" y="25" width="200" height="100" rx="12" fill="#0e7490"/>
            <text x="380" y="54" fill="#fef08a" font-weight="700" font-size="14" text-anchor="middle">SOHUU</text>
            <text x="380" y="78" fill="#ffffff" font-size="12" text-anchor="middle">Số CMND (FK), Biển số (FK),</text>
            <text x="380" y="98" fill="#ffffff" font-size="12" text-anchor="middle">Ngày sở hữu</text>

            <rect x="540" y="25" width="200" height="100" rx="12" fill="#0f1e3d"/>
            <text x="640" y="54" fill="#38bdf8" font-weight="700" font-size="14" text-anchor="middle">OTO</text>
            <text x="640" y="78" fill="#e2e8f0" font-size="12" text-anchor="middle">Biển số (PK), Nhãn hiệu,</text>
            <text x="640" y="98" fill="#e2e8f0" font-size="12" text-anchor="middle">Màu sơn, Số chỗ</text>

            <line x1="220" y1="75" x2="280" y2="75" stroke="#f59e0b" stroke-width="3"/>
            <text x="250" y="65" fill="#b45309" font-size="11" font-weight="700" text-anchor="middle">Số CMND</text>
            <line x1="480" y1="75" x2="540" y2="75" stroke="#f59e0b" stroke-width="3"/>
            <text x="510" y="65" fill="#b45309" font-size="11" font-weight="700" text-anchor="middle">Biển số</text>
          </svg>
          <div class="diagram-caption">Dòng đầu SOHUU (1, BS1, 2020-01-01) ⇒ Đỗ Nam Trung (CMND 1) sở hữu xe Honda màu Đen (BS1) từ 01/01/2020.</div>
        </div>
      </div>

      <div class="card">
        <h3>2. Hệ quản trị CSDL (DBMS), Ngôn ngữ &amp; 4 Đặc trưng cốt lõi</h3>
        <p><strong>DBMS</strong> là tập hợp chương trình đứng giữa Người dùng và Dữ liệu thô trên đĩa, đảm nhiệm <strong>8 chức năng</strong>: lưu siêu dữ liệu (metadata/từ điển dữ liệu), tạo cấu trúc lưu trữ (bảng, index), biến đổi kiểu dữ liệu, bảo mật phân quyền, truy cập đồng thời, sao lưu &amp; phục hồi, kiểm tra toàn vẹn, và xử lý ngôn ngữ truy vấn.</p>
        <div class="grid-2">
          <div class="mini-card accent-teal">
            <div class="mc-title">DDL (Data Definition Language)</div>
            <p class="mc-body">Định nghĩa và chỉnh sửa <strong>cấu trúc lược đồ</strong> (bảng, cột, khóa).</p>
            <div class="code-block"><pre><span class="kw">CREATE TABLE</span> OTO (
  BienSo <span class="kw">VARCHAR</span>(10) <span class="kw">PRIMARY KEY</span>,
  MauSon <span class="kw">VARCHAR</span>(20)
);</pre></div>
          </div>
          <div class="mini-card accent-amber">
            <div class="mc-title">DML (Data Manipulation Language)</div>
            <p class="mc-body">Truy vấn và thao tác <strong>dữ liệu</strong> (thêm, sửa, xóa, lọc).</p>
            <div class="code-block"><pre><span class="kw">SELECT</span> * <span class="kw">FROM</span> OTO
<span class="kw">WHERE</span> MauSon = <span class="str">'Đen'</span>;</pre></div>
          </div>
        </div>
        <h4>4 đặc trưng vượt trội của giải pháp CSDL (so với lưu file rời)</h4>
        <div class="grid-4">
          <div class="mini-card"><div class="mc-title">📖 Tự mô tả</div><p class="mc-body">Từ điển dữ liệu lưu rõ từng cột kiểu gì, ràng buộc nào.</p></div>
          <div class="mini-card"><div class="mc-title">🧱 Độc lập dữ liệu</div><p class="mc-body">Đổi cấu trúc lưu trữ vật lý mà không phải viết lại code app.</p></div>
          <div class="mini-card"><div class="mc-title">👁️ Đa khung nhìn</div><p class="mc-body">Kế toán thấy cột Lương, bộ phận khác thì bị ẩn.</p></div>
          <div class="mini-card"><div class="mc-title">👥 Đa người dùng</div><p class="mc-body">100 sinh viên đăng ký học phần cùng lúc an toàn.</p></div>
        </div>
        <div class="callout">
          <strong>7 vai trò con người với CSDL:</strong> (1) Người thiết kế &amp; cài đặt DBMS (kỹ sư MySQL/Oracle), (2) Database Designer (thiết kế lược đồ), (3) Phân tích hệ thống &amp; lập trình ứng dụng, (4) Quản trị viên DBA (phân quyền, sao lưu), (5) Người vận hành, (6) Người bảo trì, (7) Người dùng cuối (End User).
        </div>
      </div>

      <div class="card">
        <h3>3. Đồng bộ Thực hành LAB 01: Cấu trúc &amp; Kết nối MySQL Server</h3>
        <p>Trong môn học này, bạn hiện thực lý thuyết trên <strong>MySQL Community Server</strong> (hoặc XAMPP). Ba tham số quan trọng nhất trong tệp cấu hình (<code>my.ini</code> trên Windows, <code>my.cnf</code> trên Linux):</p>
        <div class="grid-3">
          <div class="mini-card accent-teal"><div class="mc-title">port = 3306</div><p class="mc-body">Cổng TCP/IP mà MySQL Server lắng nghe kết nối (mặc định 3306).</p></div>
          <div class="mini-card accent-navy"><div class="mc-title">basedir</div><p class="mc-body">Thư mục cài đặt chương trình MySQL (chứa thư mục <code>bin/</code>).</p></div>
          <div class="mini-card accent-amber"><div class="mc-title">datadir</div><p class="mc-body">Thư mục gốc lưu toàn bộ dữ liệu vật lý và file log của server.</p></div>
        </div>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>Thư mục MySQL</th><th>Vai trò chính (LAB 01)</th><th>Cờ kết nối CLI</th><th>Ý nghĩa</th></tr></thead>
            <tbody>
              <tr><td><code>bin</code></td><td>Chứa server (<code>mysqld.exe</code>), client (<code>mysql.exe</code>), tiện ích</td><td><code>-u &lt;user&gt;</code></td><td>Tên tài khoản đăng nhập</td></tr>
              <tr><td><code>data</code></td><td>Lưu trữ file dữ liệu đọc/ghi &amp; log máy chủ</td><td><code>-p</code></td><td>Yêu cầu nhập mật khẩu ngay</td></tr>
              <tr><td><code>include / lib</code></td><td>Các file header &amp; thư viện liên kết</td><td><code>-h &lt;host&gt;</code></td><td>Địa chỉ/IP server (mặc định <code>localhost</code>)</td></tr>
              <tr><td><code>docs / share</code></td><td>Tài liệu phát hành, file lỗi, charset, mẫu cấu hình</td><td><code>-P &lt;port&gt;</code></td><td>Chỉ định cổng (chữ P viết hoa!)</td></tr>
            </tbody>
          </table>
        </div>
        <div class="code-block"><pre><span class="cm">-- 4 câu lệnh quản trị CSDL đầu tiên (kết thúc bằng dấu ; hoặc \g)</span>
<span class="kw">SHOW DATABASES</span>;
<span class="kw">CREATE DATABASE IF NOT EXISTS</span> my_database;
<span class="kw">USE</span> my_database;
<span class="kw">DROP DATABASE IF EXISTS</span> my_database;
<span class="kw">EXIT</span>;</pre></div>
      </div>
    `,
    labs: [
      {
        id: 'lab1-q1',
        source: 'LAB 01 · Câu 1',
        title: 'Đổi cổng mặc định của MySQL Server sang 3307 và kết nối vào cổng mới',
        en: 'How to change the default port of MySQL server to 3307 and connect to MySQL server at this port?',
        hint: 'Mở file cấu hình my.ini (Windows) / my.cnf (Linux), sửa dòng port = 3306 thành port = 3307, khởi động lại dịch vụ MySQL rồi kết nối với tham số -P 3307 (P viết hoa).',
        solution: `# Bước 1: Mở my.ini (thường ở C:/ProgramData/MySQL/MySQL Server 8.0/my.ini)
# Tìm mục [mysqld] và sửa:
port = 3307

# Bước 2: Restart MySQL service (services.msc -> MySQL80 -> Restart)

# Bước 3: Kết nối qua cổng 3307 bằng cờ -P (chữ P hoa!)
mysql -u root -p -h localhost -P 3307`,
        note: 'Lưu ý phân biệt -p (viết thường = password) và -P (viết hoa = Port).'
      },
      {
        id: 'lab1-q2',
        source: 'LAB 01 · Câu 2',
        title: 'Di chuyển thư mục dữ liệu (datadir) của MySQL sang thư mục mới và cấu hình lại',
        en: 'How to move the data directory of MySQL to another directory and reconfigure the configuration file.',
        hint: 'Luôn DỪNG MySQL Server trước khi copy thư mục Data, sau đó sửa biến datadir trong my.ini và cấp quyền truy cập cho dịch vụ MySQL rồi mới khởi động lại.',
        solution: `# Bước 1: Dừng MySQL Server (Services -> Stop MySQL80)
# Bước 2: Copy toàn bộ thư mục Data cũ sang vị trí mới, ví dụ D:/MySQL_Data/
# Bước 3: Mở my.ini và sửa dòng datadir:
datadir = "D:/MySQL_Data/"

# Bước 4: Đảm bảo user chạy dịch vụ (NETWORK SERVICE) có quyền Full Control trên D:/MySQL_Data/
# Bước 5: Khởi động lại MySQL Server và kiểm tra:
SHOW VARIABLES LIKE 'datadir';`,
        note: 'Trong Windows nên dùng dấu gạch chéo / hoặc \\\\ trong my.ini để tránh lỗi ký tự escape.'
      },
      {
        id: 'lab1-q345',
        source: 'LAB 01 · Câu 3, 4, 5',
        title: 'Liệt kê tất cả CSDL hiện có, tạo mới "my_database" rồi xóa "my_database"',
        en: 'List existing databases, create "my_database", and delete "my_database".',
        hint: 'Dùng bộ 3 lệnh DDL cơ bản: SHOW DATABASES, CREATE DATABASE [IF NOT EXISTS], DROP DATABASE [IF EXISTS].',
        solution: `-- Câu 3: Liệt kê tất cả CSDL hiện có
SHOW DATABASES;

-- Câu 4: Tạo CSDL mới tên my_database (thêm IF NOT EXISTS để tránh lỗi nếu đã tồn tại)
CREATE DATABASE IF NOT EXISTS my_database;

-- Câu 5: Xóa CSDL my_database (cẩn thận: xóa vĩnh viễn toàn bộ bảng và dữ liệu!)
DROP DATABASE IF EXISTS my_database;`,
        note: 'Mọi lệnh SQL trong MySQL CLI kết thúc bằng dấu chấm phẩy ; rồi nhấn Enter.'
      }
    ],
    quiz: [
      {
        q: 'Trong CSDL SOHUUOTO (Slide 1), câu lệnh CREATE TABLE OTO (...) thuộc nhóm ngôn ngữ nào của DBMS?',
        opts: ['DML (Ngôn ngữ thao tác dữ liệu)', 'DDL (Ngôn ngữ định nghĩa dữ liệu)', 'Ngôn ngữ giao diện mẫu biểu (Form)', 'Ngôn ngữ sao lưu vật lý'],
        ans: 1,
        explain: 'DDL (Data Definition Language) dùng để định nghĩa cấu trúc/lược đồ như CREATE TABLE, ALTER TABLE, DROP TABLE. DML mới dùng cho SELECT/INSERT/UPDATE/DELETE.'
      },
      {
        q: 'Đặc trưng "Độc lập dữ liệu" (Data Independence) của giải pháp CSDL có ý nghĩa gì?',
        opts: ['Mỗi bảng không được liên kết với bảng khác', 'Có thể thay đổi cách tổ chức lưu trữ dữ liệu mà không cần sửa mã nguồn chương trình ứng dụng', 'Dữ liệu chỉ cho phép 1 người dùng truy cập tại một thời điểm', 'Không cần lưu từ điển dữ liệu (metadata)'],
        ans: 1,
        explain: 'Độc lập dữ liệu tách biệt chương trình ứng dụng khỏi chi tiết lưu trữ vật lý của dữ liệu (Slide 1, trang 10).'
      },
      {
        q: 'Trong LAB 01, để kết nối MySQL Client tới cổng 3307 bằng tài khoản root, tham số dòng lệnh nào chính xác?',
        opts: ['mysql -u root -P -p 3307', 'mysql -u root -p -P 3307', 'mysql -user root -port 3307', 'mysql -h 3307 -u root'],
        ans: 1,
        explain: '-p (thường) yêu cầu nhập mật khẩu, còn -P (hoa) hoặc --port=3307 dùng để chỉ định cổng kết nối.'
      },
      {
        q: 'Theo LAB 01, thư mục con nào trong bộ cài MySQL dùng để lưu trữ file dữ liệu bảng và log máy chủ?',
        opts: ['bin', 'share', 'data', 'include'],
        ans: 2,
        explain: 'Thư mục data (datadir) lưu trữ dữ liệu đọc/ghi và server log files; thư mục bin chứa chương trình mysqld.exe và mysql.exe.'
      }
    ]
  },

  {
    id: 2,
    phase: 1,
    phaseName: 'Giai đoạn 1 · Khởi động & Mô hình hóa',
    shortTitle: 'Mô hình CSDL & Khái niệm ER cốt lõi',
    title: 'Chặng 2: Ba mức trừu tượng, Lược đồ vs Trạng thái & Mô hình ER cơ bản',
    duration: '2 – 3 giờ',
    summary: 'Nắm vững 3 mức trừu tượng dữ liệu, phân biệt Lược đồ – Trạng thái và làm chủ trọn bộ khái niệm ER: thực thể, 5 loại thuộc tính, khóa, liên kết đệ quy, lực lượng, tham gia và thực thể yếu.',
    sources: [
      { label: 'Slide 2: Mô hình CSDL & Mô hình ER', path: '../Slide2.pdf', type: 'theory' }
    ],
    tags: ['3 mức trừu tượng', 'Schema vs State', 'Thuộc tính', 'Đệ quy', 'Thực thể yếu'],
    simTitle: 'Phòng khám phá Khái niệm ER: Thuộc tính, Lực lượng, Tham gia & Thực thể yếu',
    simDesc: 'Tương tác trực tiếp để phân biệt từng loại thuộc tính, quan sát cách ánh xạ các thực thể trong 1:1 / 1:N / M:N, liên kết đệ quy GIAMSAT và thực thể yếu TREEM.',
    theoryHtml: `
      <div class="card">
        <h3>1. Mô hình CSDL, 3 mức trừu tượng &amp; Lược đồ vs Trạng thái</h3>
        <p><strong>Mô hình CSDL</strong> gồm 2 thành phần: (1) <em>Tập hợp khái niệm</em> mô tả cấu trúc dữ liệu, và (2) <em>Tập hợp phép toán</em> mô tả thao tác (thêm, sửa, xóa, truy vấn).</p>
        <div class="grid-3">
          <div class="mini-card accent-teal">
            <div class="mc-title">1. Mức quan niệm (Bậc cao)</div>
            <p class="mc-body">Gần với cách con người cảm nhận thế giới thực nhất.</p>
            <div class="mc-eg">VD: Mô hình Thực thể – Liên kết (ER).</div>
          </div>
          <div class="mini-card accent-navy">
            <div class="mc-title">2. Mức logic (Thể hiện)</div>
            <p class="mc-body">Người dùng hiểu được và đủ gần để máy tính cài đặt.</p>
            <div class="mc-eg">VD: Mô hình quan hệ (bảng), đồ thị, địa lý.</div>
          </div>
          <div class="mini-card accent-amber">
            <div class="mc-title">3. Mức vật lý (Bậc thấp)</div>
            <p class="mc-body">Mô tả chi tiết cách lưu thực sự trên ổ đĩa.</p>
            <div class="mc-eg">VD: File, chỉ mục (index), khối đĩa (block).</div>
          </div>
        </div>
        <div class="callout amber">
          <strong>Mẹo nhớ Lược đồ (Schema) vs Trạng thái (State):</strong>
          <br>• <strong>Lược đồ</strong> giống <em>khung sổ điểm danh</em> (cột Họ tên, Ngày, Có mặt) — xác định lúc thiết kế, hầu như không đổi cả học kỳ.
          <br>• <strong>Trạng thái</strong> giống <em>nội dung đã điền</em> trong sổ tại một buổi học cụ thể ("ảnh chụp snapshot") — thay đổi liên tục mỗi ngày!
        </div>
      </div>

      <div class="card">
        <h3>2. Thực thể, Các loại thuộc tính &amp; Khóa (Key)</h3>
        <p><strong>Thực thể (Entity)</strong> là đối tượng tồn tại độc lập trong thế giới thực — có thể <em>cụ thể</em> (Xe đạp, Bàn, Ghế) hoặc <em>trừu tượng</em> (Công ty, Trường học, Môn học). Nhóm thực thể có cùng thuộc tính tạo nên <strong>Kiểu thực thể</strong> (khuôn mẫu), còn danh sách bản ghi hiện có tạo nên <strong>Tập thực thể</strong>.</p>
        <div class="grid-3">
          <div class="mini-card accent-teal">
            <div class="mc-title">Đơn vs Phức hợp</div>
            <p class="mc-body"><strong>Đơn:</strong> không chia nhỏ nữa (<code>Ngày sinh</code>).<br><strong>Phức hợp:</strong> gồm nhiều thành phần (<code>Họ tên = Họ + Tên đệm + Tên</code>; <code>Địa chỉ = Số nhà + Đường + Thành phố</code>).</p>
          </div>
          <div class="mini-card accent-amber">
            <div class="mc-title">Đơn trị vs Đa trị</div>
            <p class="mc-body"><strong>Đơn trị:</strong> đúng 1 giá trị cho mỗi thực thể (<code>MSSV</code>).<br><strong>Đa trị:</strong> một tập giá trị cho cùng 1 thực thể (nhiều <code>Số điện thoại</code>, nhiều <code>Địa điểm</code>).</p>
          </div>
          <div class="mini-card accent-violet">
            <div class="mc-title">Suy diễn &amp; Giá trị NULL</div>
            <p class="mc-body"><strong>Suy diễn:</strong> tính từ thuộc tính khác (<code>Tuổi</code> từ <code>Ngày sinh</code>).<br><strong>NULL:</strong> chưa biết hoặc không áp dụng cho thực thể cụ thể.</p>
          </div>
        </div>
        <p style="margin-top:10px;"><strong>Thuộc tính khóa (Key)</strong> có giá trị phân biệt giữa mọi thực thể trong tập thực thể (VD: <code>MSSV</code> trong <code>SINHVIEN</code>). <strong>Khóa phức hợp</strong> gồm nhiều thuộc tính phải <em>tối thiểu</em> (bỏ bớt 1 thuộc tính là mất tính duy nhất). Một kiểu thực thể có thể có nhiều khóa — ta chọn 1 làm <strong>khóa chính</strong>.</p>
      </div>

      <div class="card">
        <h3>3. Liên kết, Cấp, Đệ quy, Lực lượng, Tham gia &amp; Thực thể yếu</h3>
        <div class="grid-2">
          <div class="mini-card accent-navy">
            <div class="mc-title">Cấp liên kết &amp; Liên kết đệ quy</div>
            <p class="mc-body"><strong>Cấp</strong> = số kiểu thực thể tham gia (cấp 2 phổ biến nhất). Khi 1 kiểu thực thể tham gia nhiều vai trò trong cùng 1 liên kết ⇒ <strong>liên kết đệ quy</strong>, BẮT BUỘC ghi <strong>tên vai trò</strong>.</p>
            <div class="mc-eg">VD: <code>NHANVIEN</code> tham gia <code>GIAMSAT</code> với 2 vai trò: <em>giám sát</em> (Quản lý Hoa) và <em>bị giám sát</em> (Nhân viên Nam).</div>
          </div>
          <div class="mini-card accent-teal">
            <div class="mc-title">Tỷ số lực lượng (Cardinality)</div>
            <p class="mc-body">Với liên kết cấp 2 có 3 kiểu:<br>• <strong>1 : 1</strong> — Hiệu trưởng ↔ Trường<br>• <strong>1 : N</strong> — Đơn vị ↔ Nhân viên<br>• <strong>M : N</strong> — Sinh viên ↔ Môn học</p>
          </div>
          <div class="mini-card accent-amber">
            <div class="mc-title">Ràng buộc tham gia (Participation)</div>
            <p class="mc-body">• <strong>Toàn bộ (đường đôi):</strong> Mọi thực thể bắt buộc tham gia ít nhất 1 liên kết (mọi <code>NHANVIEN</code> phải <code>LAMVIEC</code> cho 1 <code>DONVI</code>).<br>• <strong>Bộ phận (đường đơn):</strong> Có thể không tham gia (chỉ vài <code>NHANVIEN</code> làm <code>QUANLY</code>).</p>
          </div>
          <div class="mini-card accent-rose">
            <div class="mc-title">Thuộc tính liên kết &amp; Thực thể yếu</div>
            <p class="mc-body">• <strong>Thuộc tính của liên kết:</strong> gắn với cặp thực thể, VD <code>SoGio</code> thuộc <code>LAMVIEC(NHANVIEN, DUAN)</code>.<br>• <strong>Thực thể yếu (viền đôi):</strong> không có khóa riêng, phụ thuộc thực thể chủ qua liên kết định danh (viền đôi). VD: <code>TREEM / CON</code> phụ thuộc <code>NHANVIEN</code>.</p>
          </div>
        </div>
      </div>
    `,
    labs: [
      {
        id: 'm2-ex1',
        source: 'Luyện tập tư duy · Slide 2',
        title: 'Phân biệt Thực thể, Thuộc tính (đơn/phức hợp/đa trị/suy diễn) cho hệ thống Trường học',
        en: 'Classify Entity vs Attributes (simple, composite, multivalued, derived) for SINHVIEN.',
        hint: 'Tự hỏi: giá trị có thể tách nhỏ có ý nghĩa không (phức hợp)? 1 sinh viên có thể có nhiều giá trị cùng lúc không (đa trị)? Có tự tính từ cột khác không (suy diễn)?',
        solution: `Thực thể SINHVIEN:
- MaSV       → Thuộc tính khóa (đơn, đơn trị, duy nhất)
- HoTen      → Thuộc tính phức hợp (gồm Ho, TenDem, Ten)
- DiaChi     → Thuộc tính phức hợp (gồm SoNha, Duong, ThanhPho)
- NgaySinh   → Thuộc tính đơn, đơn trị
- SoDT       → Thuộc tính đa trị (1 sinh viên có thể có nhiều số điện thoại)
- Tuoi       → Thuộc tính suy diễn (tính từ NgaySinh & ngày hiện tại)`,
        note: 'Khi chuyển sang bảng quan hệ ở Chặng 5, thuộc tính suy diễn thường không lưu cố định, thuộc tính phức hợp tách thành các cột đơn, còn thuộc tính đa trị tách thành bảng riêng!'
      },
      {
        id: 'm2-ex2',
        source: 'Luyện tập tư duy · Slide 2',
        title: 'Xác định loại liên kết, lực lượng và tham gia trong công ty (LAMVIEC, QUANLY, GIAMSAT, CON)',
        en: 'Identify relationship degree, cardinality, participation, and weak entity in COMPANY miniworld.',
        hint: 'Kiểm tra hai chiều: "Một X có tối đa bao nhiêu Y?" (lực lượng) và "Mọi X có bắt buộc tham gia không?" (tham gia toàn bộ vs bộ phận).',
        solution: `1. NHANVIEN — LAMVIEC — DONVI:
   - Lực lượng: N : 1 (nhiều NV thuộc 1 đơn vị)
   - Tham gia: Toàn bộ ở NHANVIEN (mọi NV phải thuộc 1 đơn vị)

2. NHANVIEN — QUANLY — DONVI:
   - Lực lượng: 1 : 1
   - Tham gia: Bộ phận ở NHANVIEN, Toàn bộ ở DONVI (mọi đơn vị phải có 1 quản lý)

3. NHANVIEN — GIAMSAT — NHANVIEN:
   - Liên kết ĐỆ QUY cấp 2 (vai trò: giám sát [1] — bị giám sát [N])

4. NHANVIEN — CO — TREEM (CON):
   - TREEM là THỰC THỂ YẾU (không có mã riêng), NHANVIEN là thực thể chủ, CO là liên kết định danh.`,
        note: 'Nắm chắc 4 mẫu liên kết này sẽ giúp bạn đọc sơ đồ ER CONGTY ở Chặng 3 và chuyển đổi bảng ở Chặng 5 chỉ trong vài phút!'
      }
    ],
    quiz: [
      {
        q: 'Trong 3 mức trừu tượng của mô hình dữ liệu, mô hình Thực thể – Liên kết (ER) thuộc mức nào?',
        opts: ['Mức vật lý (bậc thấp)', 'Mức logic (thể hiện)', 'Mức quan niệm (bậc cao)', 'Mức từ điển dữ liệu'],
        ans: 2,
        explain: 'Mô hình ER thuộc mức quan niệm (bậc cao) vì gần với cách con người nhận thức thế giới thực. Mô hình quan hệ (bảng) thuộc mức logic.'
      },
      {
        q: 'Thuộc tính "Tuổi" được tính từ "Ngày sinh" và thuộc tính "Số điện thoại" (mỗi người có thể dùng nhiều số) lần lượt là loại thuộc tính nào?',
        opts: ['Phức hợp và Đơn trị', 'Suy diễn và Đa trị', 'Khóa và Suy diễn', 'Đa trị và Phức hợp'],
        ans: 1,
        explain: 'Tuổi là thuộc tính suy diễn (tính từ Ngày sinh); Số điện thoại có thể có tập nhiều giá trị cho 1 người nên là thuộc tính đa trị.'
      },
      {
        q: 'Vì sao liên kết đệ quy GIAMSAT trên kiểu thực thể NHANVIEN bắt buộc phải ghi "tên vai trò"?',
        opts: ['Để tăng tốc độ truy vấn SQL', 'Để phân biệt ai đóng vai trò giám sát và ai bị giám sát khi cả hai đầu đều là NHANVIEN', 'Vì liên kết đệ quy luôn là M:N', 'Để biến NHANVIEN thành thực thể yếu'],
        ans: 1,
        explain: 'Cả hai đầu cùng nối vào NHANVIEN, nên cần tên vai trò ("giám sát" và "bị giám sát") để đọc đúng ngữ nghĩa (Slide 2, trang 10).'
      },
      {
        q: 'Đâu là đặc điểm nhận dạng của một Kiểu thực thể yếu (Weak Entity Type)?',
        opts: ['Có ít hơn 3 thuộc tính', 'Không có thuộc tính khóa riêng, phải định danh nhờ kết hợp với thực thể chủ', 'Không thể tham gia bất kỳ liên kết nào', 'Chỉ chứa các thuộc tính đa trị'],
        ans: 1,
        explain: 'Thực thể yếu (như TREEM/CON) không có khóa riêng mà được phân biệt nhờ liên kết định danh với thực thể mạnh/chủ (NHANVIEN).'
      }
    ]
  },

  {
    id: 3,
    phase: 1,
    phaseName: 'Giai đoạn 1 · Khởi động & Mô hình hóa',
    shortTitle: 'Vẽ sơ đồ ER: Chen, Chân chim & Bậc 3',
    title: 'Chặng 3: Nghệ thuật dựng sơ đồ ER — Chen (min,max), Chân chim & Tách bậc 3',
    duration: '3 giờ',
    summary: 'Thành thạo quy trình dịch đề bài tiếng Việt sang sơ đồ ER (Danh từ→Thực thể, Động từ→Liên kết), đọc chuẩn hai hệ ký hiệu Chen & Crow\'s Foot và chuyển đổi liên kết bậc 3 về bậc 2.',
    sources: [
      { label: 'Slide 3: Mô hình ER (Chen & Chân chim)', path: '../Slide3-Mo_hinh_thuc_the_lien_ket_ER.pdf', type: 'theory' }
    ],
    tags: ['Ký hiệu Chen', '(min, max)', 'Crow\'s Foot', 'Bậc 3 → Bậc 2', 'CONGTY / BANK'],
    simTitle: 'Phòng thí nghiệm ER: Tô màu Yêu cầu → So sánh Chen ↔ Chân chim → Tách Bậc 3',
    simDesc: 'Tự tay phân tích yêu cầu (Thư viện / Cửa hàng / Đăng ký học phần), đối chiếu quy tắc đọc ngược chiều giữa (min,max) và Chân chim, và xem mô phỏng tách liên kết bậc 3 thành PHIEUCC.',
    theoryHtml: `
      <div class="card">
        <h3>1. Quy tắc 3 màu khi đọc bài toán mô tả yêu cầu (Slide 3)</h3>
        <p>Đứng trước một đoạn mô tả nghiệp vụ bằng lời, áp dụng ngay mẹo phân loại 3 nhóm từ:</p>
        <div class="grid-3">
          <div class="mini-card accent-navy">
            <div class="mc-title"><span class="highlight-noun">DANH TỪ</span> → Kiểu thực thể</div>
            <p class="mc-body">Những đối tượng chính cần lưu trữ thông tin: <em>độc giả, sách, nhà xuất bản, khách hàng, đơn hàng, sản phẩm...</em></p>
          </div>
          <div class="mini-card accent-amber">
            <div class="mc-title"><span class="highlight-verb">ĐỘNG TỪ / SỞ HỮU</span> → Liên kết</div>
            <p class="mc-body">Hành động hoặc quan hệ nối các thực thể: <em>mượn, phát hành, đặt, gồm, đăng ký, giảng dạy, thuộc...</em></p>
          </div>
          <div class="mini-card accent-emerald">
            <div class="mc-title"><span class="highlight-attr">TÍNH CHẤT MÔ TẢ</span> → Thuộc tính</div>
            <p class="mc-body">Chi tiết đi kèm thực thể hoặc liên kết M:N: <em>mã, họ tên, ngày mượn, đơn giá, số lượng, điểm...</em></p>
          </div>
        </div>
        <div class="callout">
          <strong>Ví dụ Thư viện:</strong> "Thư viện quản lý <span class="highlight-noun">độc giả</span> và <span class="highlight-noun">sách</span>. Mỗi độc giả có thể <span class="highlight-verb">mượn</span> nhiều cuốn sách, mỗi lần mượn ghi lại <span class="highlight-attr">ngày mượn</span>. Mỗi cuốn sách do một <span class="highlight-noun">nhà xuất bản</span> <span class="highlight-verb">phát hành</span>."
          ⇒ <code>DOCGIA (M) — MUON [NgayMuon] — (N) SACH (N) — PHATHANH — (1) NHAXUATBAN</code>.
        </div>
      </div>

      <div class="card">
        <h3>2. Hai hệ ký hiệu kinh điển (1976): Peter Chen vs Chân chim (Crow's Foot)</h3>
        <div class="callout rose">
          <strong>⚠️ CẨN THẬN BẪY THI CỬ — Khác biệt vị trí đọc giữa (min, max) và Chân chim:</strong>
          <br>• Trong <strong>Chen <code>(min, max)</code></strong>: cặp <code>(min, max)</code> đặt <em>sát thực thể E</em> nói về <strong>CHÍNH E</strong> (mỗi E tham gia tối thiểu <code>min</code>, tối đa <code>max</code> lần). VD: <code>NHANVIEN (1,1) — LAMVIEC — (4,N) DONVI</code> nghĩa là 1 nhân viên làm cho đúng 1 đơn vị; 1 đơn vị có từ 4 đến N nhân viên.
          <br>• Trong <strong>Chân chim (Crow's Foot)</strong>: ký hiệu đặt <em>sát thực thể B</em> nói về <strong>số lượng B ứng với MỘT A ở đầu kia</strong>! VD: <code>KHOA ||———○&lt; SINHVIEN</code> đọc trái→phải là "1 khoa có 0 hoặc nhiều sinh viên", đọc phải→trái là "1 sinh viên thuộc đúng 1 khoa".
        </div>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>Ký hiệu Chân chim</th><th>Ý nghĩa</th><th>Cận (min..max)</th><th>Ví dụ đời thường (Slide 3)</th></tr></thead>
            <tbody>
              <tr><td><code>———||</code></td><td>Tỷ số 1 và tham gia toàn bộ</td><td>1 và chỉ 1</td><td>Mỗi sinh viên thuộc đúng 1 lớp hành chính</td></tr>
              <tr><td><code>———○|</code></td><td>Tỷ số 1 và tham gia bộ phận</td><td>0 hoặc 1</td><td>Mỗi người có 0 hoặc 1 hộ chiếu</td></tr>
              <tr><td><code>———|&lt;</code></td><td>Tỷ số N và tham gia toàn bộ</td><td>1 hoặc N</td><td>Mỗi đơn hàng có ít nhất 1 sản phẩm</td></tr>
              <tr><td><code>———○&lt;</code></td><td>Tỷ số N và tham gia bộ phận</td><td>0 hoặc N</td><td>Mỗi khách hàng có 0 hoặc nhiều đơn hàng</td></tr>
            </tbody>
          </table>
        </div>
        <p style="font-size:13px; color:var(--text-muted);">Ghi nhớ: <strong>Chen</strong> vẽ được liên kết bậc ≥ 2 (hình chữ nhật – hình thoi – elip). <strong>Chân chim</strong> chỉ vẽ liên kết bậc 2 (rất phổ biến trong MySQL Workbench, xem ở LAB 02 &amp; LAB 03), nhưng mọi liên kết bậc <em>n ≥ 3</em> luôn chuyển được về các liên kết bậc 2!</p>
      </div>

      <div class="card">
        <h3>3. Chuyển liên kết bậc 3 về 3 liên kết bậc 2 &amp; Lược đồ mẫu CONGTY, BANK</h3>
        <p>Khi có liên kết bậc 3 <code>R</code> giữa <code>A, B, C</code> (VD: <code>NHACUNGCAP</code> cung cấp <code>SANPHAM</code> cho <code>DUAN</code> với <code>SoLuong</code>):</p>
        <div class="grid-2">
          <div class="mini-card accent-teal">
            <div class="mc-title">5 bước chuyển bậc 3 → bậc 2</div>
            <p class="mc-body">1. Tạo thực thể mới <strong>E</strong> (VD: <code>PHIEUCC</code>, nhận thuộc tính <code>SoLuong</code>).<br>2. Tạo 3 liên kết bậc 2 <code>RA, RB, RC</code> nối A, B, C tới E.<br>3. Cả 3 liên kết đều có lực lượng <strong>1 : N</strong> (phía N ở E).<br>4. <strong>E tham gia toàn bộ</strong> (đường đôi) vào cả 3 liên kết.</p>
          </div>
          <div class="mini-card accent-amber">
            <div class="mc-title">Tóm tắt 6 liên kết của lược đồ CONGTY</div>
            <p class="mc-body">• <strong>LAMVIEC:</strong> NHANVIEN (1,1) — DONVI (4,N)<br>• <strong>QUANLY [NgayBatDau]:</strong> NHANVIEN (0,1) — DONVI (1,1)<br>• <strong>KIEMSOAT:</strong> DONVI (0,N) — DUAN (1,1)<br>• <strong>THAMGIA [SoGio]:</strong> NHANVIEN (1,N) — DUAN (1,N)<br>• <strong>GIAMSAT (đệ quy):</strong> (0,N) giám sát — (0,1) bị giám sát<br>• <strong>CO (định danh):</strong> NHANVIEN (0,N) — CON yếu (1,2)</p>
          </div>
        </div>
        <div class="callout emerald">
          <strong>Liên kết trực tiếp với BANK (Slide 3, trang 18):</strong> <code>BANK_BRANCH</code> là <em>thực thể yếu</em> định danh qua <code>BANK</code> (khóa riêng <code>Branch_no</code> gạch chân nét đứt). Mỗi <code>ACCOUNT</code> và <code>LOAN</code> gắn <code>M:N</code> với <code>CUSTOMER</code> (một tài khoản có thể đồng sở hữu bởi nhiều khách hàng).
        </div>
      </div>
    `,
    labs: [
      {
        id: 'm3-ex1',
        source: 'Slide 3 · Bài tập trang 21',
        title: 'Thiết kế sơ đồ ER "Đăng ký học phần" theo cả Chen (min,max) và Chân chim',
        en: 'Design University Course Registration ER diagram (Chen + Crow\'s Foot) with keys and attributes.',
        hint: '4 thực thể: KHOA, SINHVIEN, GIANGVIEN, MONHOC. Chú ý: SINHVIEN ↔ MONHOC là M:N có thuộc tính (HocKy, Diem); khi vẽ Chân chim cần tách liên kết M:N thành thực thể trung gian DANGKY.',
        solution: `1. Danh từ -> Thực thể & Khóa:
   - KHOA(MaKhoa, TenKhoa)
   - SINHVIEN(MaSV, HoTen, NgaySinh)
   - GIANGVIEN(MaGV, HoTen, HocVi)
   - MONHOC(MaMH, TenMH, SoTinChi)

2. Động từ -> Liên kết & (min, max) theo Chen:
   - THUOC:    SINHVIEN (1,1) — KHOA (0,N)      [Mỗi SV thuộc đúng 1 khoa]
   - LAMVIEC:  GIANGVIEN (1,1) — KHOA (0,N)     [Mỗi GV làm việc tại 1 khoa]
   - QUANLY:   MONHOC (1,1) — KHOA (0,N)        [Mỗi MH do 1 khoa quản lý]
   - DANGKY:   SINHVIEN (0,N) — MONHOC (0,N)    [Thuộc tính liên kết: HocKy, Diem]
   - GIANGDAY: GIANGVIEN (0,N) — MONHOC (0,N)   [Hoặc 1:N tùy quy định trường]

3. Ký hiệu Chân chim (tách M:N):
   - KHOA ||———○< SINHVIEN
   - KHOA ||———○< GIANGVIEN
   - KHOA ||———○< MONHOC
   - SINHVIEN ||———○< DANGKY(MaSV, MaMH, HocKy, Diem) >○———|| MONHOC`,
        note: 'Mọi thuộc tính mô tả "lần đăng ký" (HocKy, Diem) phải đặt ở liên kết DANGKY, không đặt ở SINHVIEN hay MONHOC.'
      },
      {
        id: 'm3-ex2',
        source: 'Slide 3 · Thử thách trang 21',
        title: 'Thử thách: Chuyển liên kết bậc 3 GIANGVIEN – MONHOC – HOCKY về các liên kết bậc 2',
        en: 'Convert ternary relationship (GIANGVIEN, MONHOC, HOCKY) into binary relationships.',
        hint: 'Một môn học do nhiều giảng viên dạy trong nhiều học kỳ ⇒ đây là liên kết bậc 3! Áp dụng đúng quy tắc 5 bước: tạo thực thể mới LOP_GIANGDAY (hoặc PHANCONG).',
        solution: `1. Bậc của liên kết gốc: Bậc 3 (nối 3 kiểu thực thể GIANGVIEN, MONHOC, HOCKY).

2. Chuyển sang 3 liên kết bậc 2:
   - Tạo thực thể mới: PHANCONG_DAY (hoặc LOPHOCPHAN) với khóa MaPC (và có thể thêm thuộc tính PhongHoc, LichHoc).
   - Tạo 3 liên kết 1:N từ 3 thực thể gốc tới PHANCONG_DAY:
     • GIANGVIEN (1) ——— (N) PHANCONG_DAY (tham gia toàn bộ ở PHANCONG_DAY)
     • MONHOC    (1) ——— (N) PHANCONG_DAY (tham gia toàn bộ ở PHANCONG_DAY)
     • HOCKY     (1) ——— (N) PHANCONG_DAY (tham gia toàn bộ ở PHANCONG_DAY)

3. Mỗi bản ghi của PHANCONG_DAY đại diện chính xác cho 1 bộ ba (MaGV, MaMH, MaHK).`,
        note: 'Cách tách này giúp dễ dàng vẽ trên MySQL Workbench bằng ký hiệu Chân chim và dễ gắn thêm thuộc tính như Sĩ số, Phòng học.'
      }
    ],
    quiz: [
      {
        q: 'Trong ký hiệu Chen có ràng buộc cấu trúc: NHANVIEN —(1,1)— LAMVIEC —(4,N)— DONVI. Câu diễn giải nào ĐÚNG?',
        opts: ['Mỗi nhân viên làm cho ít nhất 4 đơn vị', 'Mỗi nhân viên làm việc cho đúng 1 đơn vị; mỗi đơn vị có ít nhất 4 nhân viên', 'Mỗi đơn vị chỉ có đúng 1 nhân viên', 'Nhân viên tham gia bộ phận vào LAMVIEC'],
        ans: 1,
        explain: 'Trong ký hiệu Chen, (min, max) đặt cạnh thực thể nào thì mô tả số lần tham gia của CHÍNH thực thể đó: NHANVIEN (1,1) = đúng 1 đơn vị; DONVI (4,N) = từ 4 đến N nhân viên.'
      },
      {
        q: 'Trong sơ đồ Chân chim: KHOA ||———○< SINHVIEN. Ký hiệu ○< sát bên SINHVIEN có nghĩa là gì?',
        opts: ['Mỗi sinh viên thuộc 0 hoặc nhiều khoa', 'Mỗi khoa có 0 hoặc nhiều sinh viên', 'Mỗi khoa bắt buộc có ít nhất 1 sinh viên', 'Một khoa chỉ có tối đa 1 sinh viên'],
        ans: 1,
        explain: 'Trong Chân chim, ký hiệu sát thực thể bên phải (SINHVIEN) cho biết số lượng SINHVIEN ứng với 1 KHOA ở đầu kia: vòng tròn (0) + chân chim (N) = 0 hoặc nhiều.'
      },
      {
        q: 'Trong bài toán Cửa hàng bán hàng (Slide 3), thuộc tính SoLuong (số lượng mua) nên đặt ở đâu trên sơ đồ ER Chen?',
        opts: ['Thực thể SANPHAM', 'Thực thể DONHANG', 'Liên kết M:N GOM giữa DONHANG và SANPHAM', 'Thực thể KHACHHANG'],
        ans: 2,
        explain: 'Số lượng mua gắn với một sản phẩm cụ thể TRONG một đơn hàng cụ thể ⇒ phải là thuộc tính của liên kết GOM (hoặc thực thể trung gian CHITIETDH khi tách M:N).'
      },
      {
        q: 'Khi chuyển liên kết bậc 3 R(A, B, C) thành thực thể mới E và 3 liên kết bậc 2 RA, RB, RC, tỷ số lực lượng và tham gia của E là gì?',
        opts: ['M:N với A, B, C và tham gia bộ phận', '1:N (phía N ở E) và E tham gia toàn bộ vào cả RA, RB, RC', '1:1 với A, B, C và tham gia bộ phận', '1:N (phía 1 ở E) và tham gia toàn bộ'],
        ans: 1,
        explain: 'Theo Slide 3 trang 13: tạo thực thể mới E, 3 liên kết 1:N (1 ở A/B/C, N ở E), và E tham gia toàn bộ (đường đôi) vào cả 3 liên kết.'
      }
    ]
  },

  {
    id: 4,
    phase: 2,
    phaseName: 'Giai đoạn 2 · Mô hình Quan hệ & Chuyển đổi',
    shortTitle: 'Mô hình Quan hệ, Ràng buộc & DDL MySQL',
    title: 'Chặng 4: Mô hình Quan hệ, Siêu khóa/Khóa ngoài, Toàn vẹn & Tạo bảng MySQL',
    duration: '3 giờ',
    summary: 'Chuyển từ tư duy khái niệm sang bảng quan hệ chặt chẽ: miền nguyên tố, siêu khóa vs khóa tối thiểu, khóa ngoài, 5 ràng buộc toàn vẹn và thực hành tạo/sửa bảng MySQL (LAB 02).',
    sources: [
      { label: 'Slide 4 (Phần 1 & 3): Mô hình quan hệ & DDL', path: '../Slide 4 - Mô hình quan hệ.pdf', type: 'theory' },
      { label: 'LAB 02: Data Types, Create & Alter Table', path: '../lab/LAB02.pdf', type: 'lab' }
    ],
    tags: ['Miền nguyên tố', 'Siêu khóa / PK / FK', 'Toàn vẹn', 'InnoDB', 'CREATE / ALTER TABLE'],
    simTitle: 'Phòng kiểm tra Ràng buộc Toàn vẹn (VATNUOI → CONGDAN & DUAN → DONVI)',
    simDesc: 'Thử nghiệm chèn, xóa, sửa các bộ dữ liệu hợp lệ và vi phạm trên bảng thật từ Slide 4 để thấy DBMS bắt 5 loại lỗi toàn vẹn như thế nào + Xem cấu trúc My_Classicmodels.',
    theoryHtml: `
      <div class="card">
        <h3>1. Miền giá trị, Lược đồ quan hệ, Bộ &amp; Cấp (Ngôi)</h3>
        <p>Mô hình quan hệ biểu diễn dữ liệu dưới dạng các <strong>bảng (quan hệ)</strong> có cấu trúc toán học chặt chẽ:</p>
        <div class="grid-2">
          <div class="mini-card accent-teal">
            <div class="mc-title">Miền giá trị nguyên tố Dom(A<sub>i</sub>)</div>
            <p class="mc-body">Tập các giá trị <strong>nguyên tố</strong> (không phân chia nhỏ hơn trong mô hình).<br>❌ Không nguyên tố: <code>"Hà Nội; Cần Thơ"</code> trong 1 ô ⇒ phải tách dòng hoặc tách bảng!</p>
          </div>
          <div class="mini-card accent-navy">
            <div class="mc-title">Lược đồ R(A<sub>1</sub>..A<sub>n</sub>) &amp; Quan hệ r(R)</div>
            <p class="mc-body"><strong>Cấp (ngôi)</strong> = số cột (<em>n</em>). <strong>Bộ (tuple)</strong> = 1 hàng, truy cập bằng <code>t[A<sub>i</sub>]</code>.<br>Vì quan hệ là <em>tập hợp</em>: không có 2 bộ trùng nhau và thứ tự các hàng không quan trọng.</p>
          </div>
        </div>

        <h4>Siêu khóa, Khóa, Khóa chính &amp; Khóa ngoài</h4>
        <div class="grid-3">
          <div class="mini-card accent-violet">
            <div class="mc-title">Siêu khóa (Superkey)</div>
            <p class="mc-body">Tập thuộc tính SK sao cho không có 2 bộ trùng giá trị trên SK.<br>VD: <code>{SoCMND, HoTen}</code> là siêu khóa nhưng thừa cột.</p>
          </div>
          <div class="mini-card accent-emerald">
            <div class="mc-title">Khóa (Key) = Siêu khóa tối thiểu</div>
            <p class="mc-body">Bỏ bất kỳ thuộc tính nào ra sẽ không còn là siêu khóa. Chọn 1 khóa làm <strong>Khóa chính (PK)</strong> và gạch chân: <u>SoCMND</u>.</p>
          </div>
          <div class="mini-card accent-amber">
            <div class="mc-title">Khóa ngoài (Foreign Key)</div>
            <p class="mc-body">FK<sub>1</sub> ⊆ R<sub>1</sub> cùng miền với PK<sub>2</sub> của R<sub>2</sub>; mọi bộ <code>t<sub>1</sub>[FK<sub>1</sub>]</code> phải bằng <code>NULL</code> hoặc tồn tại bằng <code>t<sub>2</sub>[PK<sub>2</sub>]</code>.</p>
          </div>
        </div>
      </div>

      <div class="card">
        <h3>2. Năm ràng buộc toàn vẹn cốt lõi của Mô hình Quan hệ</h3>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>Ràng buộc</th><th>Quy tắc</th><th>Ví dụ vi phạm (Slide 4)</th><th>Hiện thực trong SQL</th></tr></thead>
            <tbody>
              <tr><td><strong>1. Ràng buộc miền</strong></td><td>Giá trị thuộc tính phải nguyên tố &amp; thuộc Dom(A)</td><td><code>GioiTinh = 'Khác'</code> nếu Dom={Nam,Nữ}; ngày <code>2021-09-31</code></td><td><code>INT, VARCHAR(50), DATE</code></td></tr>
              <tr><td><strong>2. Ràng buộc khóa</strong></td><td>Không hai bộ nào trùng giá trị khóa chính / unique</td><td>Chèn thêm bộ <code>'DA2'</code> đã tồn tại</td><td><code>PRIMARY KEY</code>, <code>UNIQUE</code></td></tr>
              <tr><td><strong>3. Ràng buộc NULL</strong></td><td>Cột cấm NULL không được bỏ trống</td><td><code>HoTen = NULL</code></td><td><code>NOT NULL</code></td></tr>
              <tr class="row-warn"><td><strong>4. Toàn vẹn thực thể ★</strong></td><td><strong>Khóa chính KHÔNG BAO GIỜ được nhận NULL</strong></td><td><code>SoCMND = NULL</code> hoặc <code>MaDA = NULL</code></td><td>Tự động khi khai báo <code>PRIMARY KEY</code></td></tr>
              <tr class="row-warn"><td><strong>5. Toàn vẹn tham chiếu ★</strong></td><td><strong>FK phải trỏ tới PK tồn tại ở bảng bị tham chiếu, hoặc NULL</strong></td><td><code>VATNUOI.SoCMNDChu = 10</code> (chỉ có CMND 1..5); xóa <code>DV3</code> đang có <code>DA2</code> trỏ tới</td><td><code>FOREIGN KEY (...) REFERENCES ...</code></td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3>3. Đồng bộ Thực hành LAB 02: Kiểu dữ liệu, CREATE / ALTER / DROP TABLE trong MySQL</h3>
        <div class="grid-3">
          <div class="mini-card accent-teal">
            <div class="mc-title">Kiểu Số (Numeric)</div>
            <p class="mc-body"><code>TINYINT</code> (1B, BOOLEAN=TINYINT(1)), <code>SMALLINT</code> (2B), <code>MEDIUMINT</code> (3B), <code>INT</code> (4B), <code>BIGINT</code> (8B), <code>FLOAT</code> (4B), <code>DOUBLE</code> (8B), <code>DECIMAL(M,D)</code> (chính xác cho tiền tệ).</p>
          </div>
          <div class="mini-card accent-amber">
            <div class="mc-title">Kiểu Chuỗi (String)</div>
            <p class="mc-body"><code>CHAR(n)</code> (cố định 0..255), <code>VARCHAR(n)</code> (biến đổi 0..65535), <code>TEXT / MEDIUMTEXT / LONGTEXT</code> (văn bản dài), <code>BLOB / MEDIUMBLOB</code> (nhị phân, ảnh).</p>
          </div>
          <div class="mini-card accent-violet">
            <div class="mc-title">Ngày giờ (Date &amp; Time)</div>
            <p class="mc-body"><code>DATE</code> (YYYY-MM-DD), <code>TIME</code>, <code>DATETIME</code>, <code>YEAR</code> (4 chữ số), <code>TIMESTAMP</code> (tự lưu dấu thời gian cập nhật với <code>DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP</code>).</p>
          </div>
        </div>
        <div class="callout">
          <strong>Storage Engine trong MySQL (LAB 02):</strong> <strong>InnoDB</strong> (mặc định từ MySQL 5.5+) hỗ trợ <em>Transaction an toàn</em> và <em>Foreign Key</em>; <strong>MyISAM</strong> chạy nhanh nhưng <em>không hỗ trợ</em> transaction &amp; khóa ngoài.
          <br><strong>Hành động khóa ngoài:</strong> <code>ON DELETE RESTRICT</code> (cấm xóa cha nếu còn con tham chiếu — mặc định), <code>ON UPDATE CASCADE</code> (sửa khóa cha tự cập nhật khóa ngoài con).
        </div>
        <div class="code-block"><pre><span class="cm">-- Tạo bảng có Khóa chính, Khóa ngoài đặt tên &amp; Engine InnoDB</span>
<span class="kw">CREATE TABLE</span> city (
  city_id <span class="kw">SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT</span>,
  city <span class="kw">VARCHAR</span>(50) <span class="kw">NOT NULL</span>,
  country_id <span class="kw">SMALLINT UNSIGNED NOT NULL</span>,
  last_update <span class="kw">TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP</span>,
  <span class="kw">PRIMARY KEY</span> (city_id),
  <span class="kw">CONSTRAINT</span> fk_city_country <span class="kw">FOREIGN KEY</span> (country_id)
    <span class="kw">REFERENCES</span> country(country_id) <span class="kw">ON DELETE RESTRICT ON UPDATE CASCADE</span>
) <span class="kw">ENGINE</span>=InnoDB;

<span class="cm">-- Kiểm tra &amp; Chỉnh sửa cấu trúc bảng (LAB 02)</span>
<span class="kw">DESCRIBE</span> employees;               <span class="cm">-- Xem cột, kiểu, Null, Key</span>
<span class="kw">SHOW CREATE TABLE</span> employees;      <span class="cm">-- Xem lại câu lệnh tạo bảng gốc</span>
<span class="kw">ALTER TABLE</span> employees <span class="kw">ADD</span> salary <span class="kw">INT</span>(10) <span class="kw">NOT NULL</span>;
<span class="kw">ALTER TABLE</span> employees <span class="kw">MODIFY</span> salary <span class="kw">DECIMAL</span>(15,2);
<span class="kw">ALTER TABLE</span> employees <span class="kw">DROP</span> officeCode;
<span class="kw">DROP TABLE IF EXISTS</span> temp_table;</pre></div>
      </div>
    `,
    labs: [
      {
        id: 'lab2-ex1',
        source: 'LAB 02 · Bài tập 1',
        title: 'Tạo CSDL My_Classicmodels gồm 4 bảng: productlines, products, orders, orderdetails',
        en: 'Create database My_Classicmodels with 4 tables (productlines, products, orders, orderdetails). Use AUTO_INCREMENT for INT PKs and table-level PK for composite keys.',
        hint: 'orderdetails có khóa chính kết hợp (orderNumber, productCode) nên BẮT BUỘC khai báo ở mức bảng (table-level constraint): PRIMARY KEY (orderNumber, productCode). Dùng ENGINE=InnoDB.',
        solution: `CREATE DATABASE IF NOT EXISTS My_Classicmodels
  DEFAULT CHARACTER SET utf8mb4;
USE My_Classicmodels;

CREATE TABLE productlines (
  productLine VARCHAR(50) NOT NULL,
  textDescription VARCHAR(4000) DEFAULT NULL,
  htmlDescription MEDIUMTEXT,
  image MEDIUMBLOB,
  PRIMARY KEY (productLine)
) ENGINE=InnoDB;

CREATE TABLE products (
  productCode VARCHAR(15) NOT NULL,
  productName VARCHAR(70) NOT NULL,
  productLine VARCHAR(50) NOT NULL,
  productScale VARCHAR(10) NOT NULL,
  productVendor VARCHAR(50) NOT NULL,
  productDescription TEXT NOT NULL,
  quantityInStock SMALLINT(6) NOT NULL,
  buyPrice DOUBLE NOT NULL,
  PRIMARY KEY (productCode)
) ENGINE=InnoDB;

CREATE TABLE orders (
  orderNumber INT(11) NOT NULL AUTO_INCREMENT,
  orderDate DATETIME NOT NULL,
  requiredDate DATETIME NOT NULL,
  shippedDate DATETIME DEFAULT NULL,
  status VARCHAR(15) NOT NULL,
  comments TEXT,
  customerNumber INT(11) NOT NULL,
  PRIMARY KEY (orderNumber)
) ENGINE=InnoDB;

CREATE TABLE orderdetails (
  orderNumber INT(11) NOT NULL,
  productCode VARCHAR(15) NOT NULL,
  quantityOrdered INT(11) NOT NULL,
  priceEach DOUBLE NOT NULL,
  orderLineNumber SMALLINT(6) NOT NULL,
  PRIMARY KEY (orderNumber, productCode)
) ENGINE=InnoDB;`,
        note: 'Sau khi tạo xong, chạy DESCRIBE orderdetails; bạn sẽ thấy cả orderNumber và productCode đều có Key = PRI.'
      },
      {
        id: 'lab2-ex2',
        source: 'LAB 02 · Bài tập 2',
        title: 'Thêm các ràng buộc khóa ngoài giữa 4 bảng với tùy chọn ON UPDATE CASCADE',
        en: 'Add foreign key constraints between the 4 tables with ON UPDATE CASCADE.',
        hint: 'Nhìn sơ đồ trang 12 LAB 02: có 3 mũi tên khóa ngoài — products.productLine → productlines.productLine; orderdetails.orderNumber → orders.orderNumber; orderdetails.productCode → products.productCode.',
        solution: `-- 1. products -> productlines
ALTER TABLE products
  ADD CONSTRAINT fk_products_productlines
  FOREIGN KEY (productLine) REFERENCES productlines(productLine)
  ON DELETE RESTRICT
  ON UPDATE CASCADE;

-- 2. orderdetails -> orders
ALTER TABLE orderdetails
  ADD CONSTRAINT fk_orderdetails_orders
  FOREIGN KEY (orderNumber) REFERENCES orders(orderNumber)
  ON DELETE RESTRICT
  ON UPDATE CASCADE;

-- 3. orderdetails -> products
ALTER TABLE orderdetails
  ADD CONSTRAINT fk_orderdetails_products
  FOREIGN KEY (productCode) REFERENCES products(productCode)
  ON DELETE RESTRICT
  ON UPDATE CASCADE;`,
        note: 'Đặt tên constraint rõ ràng (fk_bảngCon_bảngCha) giúp dễ đọc thông báo lỗi và dễ DROP CONSTRAINT sau này.'
      }
    ],
    quiz: [
      {
        q: 'Xét bảng CONGDAN(SoCMND, HoTen, NgaySinh, GioiTinh). Tập {SoCMND, HoTen} được gọi là gì?',
        opts: ['Khóa tối thiểu', 'Siêu khóa (nhưng không phải khóa tối thiểu)', 'Khóa ngoài', 'Thuộc tính đa trị'],
        ans: 1,
        explain: 'Vì {SoCMND} một mình đã định danh duy nhất công dân, nên {SoCMND, HoTen} là siêu khóa nhưng thừa HoTen ⇒ chưa tối thiểu.'
      },
      {
        q: 'Trong bảng VATNUOI(Loai, MauLong, SoCMNDChu) với SoCMNDChu tham chiếu CONGDAN(SoCMND ∈ {1..5}), bộ nào sau đây HỢP LỆ?',
        opts: ['<Chó, Vàng, NULL>', '<Mèo, Tam thể, 10>', 'Cả hai đều không hợp lệ', 'Chỉ bộ thứ hai hợp lệ'],
        ans: 0,
        explain: 'Theo ràng buộc toàn vẹn tham chiếu, khóa ngoài ĐƯỢC PHÉP nhận NULL (chưa có chủ) hoặc trỏ tới khóa chính tồn tại. SoCMNDChu = 10 không tồn tại nên vi phạm!'
      },
      {
        q: 'Trong MySQL (LAB 02), để bảng hỗ trợ khóa ngoài (FOREIGN KEY) và giao dịch an toàn (Transaction), ta phải chọn Storage Engine nào?',
        opts: ['MyISAM', 'HEAP', 'InnoDB', 'MERGE'],
        ans: 2,
        explain: 'InnoDB hỗ trợ transaction và foreign key (là engine mặc định từ MySQL 5.5). MyISAM không hỗ trợ foreign key.'
      },
      {
        q: 'Để khai báo khóa chính kết hợp từ 2 cột (orderNumber, productCode) cho bảng orderdetails, cách viết nào đúng?',
        opts: ['Viết PRIMARY KEY ngay sau cả 2 cột ở mức cột', 'Khai báo ở mức bảng: PRIMARY KEY (orderNumber, productCode)', 'Dùng từ khóa UNIQUE thay cho PRIMARY KEY', 'MySQL không hỗ trợ khóa chính 2 cột'],
        ans: 1,
        explain: 'Khóa chính phức hợp gồm từ 2 cột trở lên bắt buộc khai báo dưới dạng table-level constraint: PRIMARY KEY (col1, col2).'
      }
    ]
  }
];
