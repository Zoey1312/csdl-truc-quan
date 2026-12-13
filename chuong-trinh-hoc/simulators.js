// 8 Phòng thí nghiệm tương tác trực quan gắn với dữ liệu thực từ 16 PDF trong thư mục db/
window.DB_SIMULATORS = {
  mount(moduleId, container) {
    const fn = this['sim' + moduleId];
    if (fn) fn.call(this, container);
  },

  // =========================================================================
  // SIM 1: Luồng DBMS trên SOHUUOTO + Trình tạo lệnh kết nối MySQL (LAB 01)
  // =========================================================================
  sim1(el) {
    const scenarios = [
      {
        id: 'black',
        label: '🔍 Tìm xe màu Đen (DML)',
        userText: '"Cho xem danh sách ô tô màu Đen"',
        dbmsStep: 'DML Parser → Đọc Metadata bảng OTO → Quét lọc MauSon = \'Đen\'',
        sql: "SELECT * FROM OTO WHERE MauSon = 'Đen';",
        resultCols: ['Biển số', 'Nhãn hiệu', 'Màu sơn', 'Số chỗ'],
        resultRows: [['BS1', 'Honda', 'Đen', '5']],
        note: 'DBMS dịch yêu cầu thành truy vấn DML, đọc bảng OTO trên đĩa và trả về đúng 1 bản ghi.'
      },
      {
        id: 'owner',
        label: '🔗 Ai sở hữu xe BS3? (Liên kết logic)',
        userText: '"Tìm tên các chủ sở hữu xe BS3"',
        dbmsStep: 'Nối logic CONGDAN ↔ SOHUU ↔ OTO qua Số CMND & Biển số',
        sql: "SELECT c.HoTen, s.NgaySoHuu FROM CONGDAN c\nJOIN SOHUU s ON c.SoCMND = s.SoCMND\nWHERE s.BienSo = 'BS3';",
        resultCols: ['Họ tên', 'Biển số', 'Nhãn hiệu', 'Ngày sở hữu'],
        resultRows: [
          ['Trần Thu Ngân (CMND 3)', 'BS3', 'Hyundai Xám', '2016-07-09'],
          ['Lê Quỳnh Chi (CMND 5)', 'BS3', 'Hyundai Xám', '2016-07-09']
        ],
        note: 'Bảng SOHUU đóng vai trò cầu nối logic giữa CONGDAN và OTO (1 xe BS3 có 2 đồng sở hữu!).'
      },
      {
        id: 'ddl',
        label: '🏗️ Tạo bảng OTO mới (DDL)',
        userText: '"Định nghĩa cấu trúc bảng OTO lưu trên hệ thống"',
        dbmsStep: 'DDL Compiler → Ghi siêu dữ liệu (Metadata) vào Từ điển dữ liệu',
        sql: "CREATE TABLE OTO (\n  BienSo VARCHAR(10) PRIMARY KEY,\n  NhanHieu VARCHAR(30),\n  MauSon VARCHAR(20),\n  SoCho INT\n);",
        resultCols: ['Metadata (Từ điển dữ liệu)', 'Kiểu dữ liệu', 'Ràng buộc'],
        resultRows: [
          ['BienSo', 'VARCHAR(10)', 'PRIMARY KEY, NOT NULL'],
          ['NhanHieu', 'VARCHAR(30)', 'Nullable'],
          ['MauSon', 'VARCHAR(20)', 'Nullable'],
          ['SoCho', 'INT', 'Nullable']
        ],
        note: 'Đặc trưng Tự mô tả: DBMS lưu lược đồ bảng vào Từ điển dữ liệu để kiểm soát mọi thao tác sau này.'
      },
      {
        id: 'integrity',
        label: '🛡️ Thử nhập số chỗ âm (Kiểm tra toàn vẹn)',
        userText: '"Chèn xe BS9 với Số chỗ = -4"',
        dbmsStep: 'Integrity Checker → Phát hiện vi phạm quy tắc toàn vẹn → TỪ CHỐI!',
        sql: "INSERT INTO OTO VALUES ('BS9', 'VinFast', 'Trắng', -4);",
        resultCols: ['Trạng thái DBMS', 'Chi tiết'],
        resultRows: [['❌ BỊ TỪ CHỐI', 'Vi phạm quy tắc toàn vẹn dữ liệu: Số chỗ không thể âm!']],
        note: 'Một trong 8 chức năng trọng yếu của DBMS là tự động bảo vệ tính đúng đắn, toàn vẹn dữ liệu.'
      }
    ];

    let activeId = 'black';
    let port = '3307';
    let user = 'root';
    let host = 'localhost';

    const render = () => {
      const s = scenarios.find(x => x.id === activeId);
      el.innerHTML = `
        <div class="sim-controls">
          ${scenarios.map(x => `<button class="sim-btn ${x.id === activeId ? 'active' : ''}" data-sc="${x.id}">${x.label}</button>`).join('')}
        </div>
        <div class="sim-stage">
          <div class="flow-nodes">
            <div class="flow-node lit">
              <div style="font-size:22px;">👤</div>
              <strong>Người dùng / Ứng dụng</strong>
              <div style="font-size:12.5px;color:#0e7490;margin-top:4px;">${s.userText}</div>
            </div>
            <div class="flow-arrow">⇄</div>
            <div class="flow-node lit">
              <div style="font-size:22px;">⚙️</div>
              <strong>Hệ quản trị DBMS</strong>
              <div style="font-size:12.5px;color:#b45309;margin-top:4px;">${s.dbmsStep}</div>
            </div>
            <div class="flow-arrow">⇄</div>
            <div class="flow-node lit">
              <div style="font-size:22px;">🗄️</div>
              <strong>CSDL SOHUUOTO</strong>
              <div style="font-size:12px;color:#475569;margin-top:4px;">CONGDAN · SOHUU · OTO</div>
            </div>
          </div>
          <div class="code-block"><pre>${s.sql}</pre></div>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead><tr>${s.resultCols.map(c => `<th>${c}</th>`).join('')}</tr></thead>
              <tbody>${s.resultRows.map(r => `<tr class="${s.id === 'integrity' ? 'row-err' : 'row-hl'}">${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
            </table>
          </div>
          <div class="callout" style="margin-bottom:0;">${s.note}</div>
        </div>

        <h4 style="margin-top:20px;">🛠️ Trình tạo cấu hình <code>my.ini</code> &amp; Lệnh kết nối MySQL (LAB 01)</h4>
        <div class="grid-3" style="margin-bottom:10px;">
          <div class="mini-card">
            <label style="font-size:12px;font-weight:700;display:block;margin-bottom:5px;">Cổng TCP/IP (port)</label>
            <select id="s1Port" style="width:100%;padding:7px;border-radius:7px;border:1px solid #cbd5e1;">
              <option value="3306" ${port === '3306' ? 'selected' : ''}>3306 (Mặc định)</option>
              <option value="3307" ${port === '3307' ? 'selected' : ''}>3307 (Bài tập LAB 01)</option>
              <option value="3308" ${port === '3308' ? 'selected' : ''}>3308 (Tùy chọn)</option>
            </select>
          </div>
          <div class="mini-card">
            <label style="font-size:12px;font-weight:700;display:block;margin-bottom:5px;">Tài khoản (-u)</label>
            <input id="s1User" value="${user}" style="width:100%;padding:7px;border-radius:7px;border:1px solid #cbd5e1;" />
          </div>
          <div class="mini-card">
            <label style="font-size:12px;font-weight:700;display:block;margin-bottom:5px;">Máy chủ (-h)</label>
            <input id="s1Host" value="${host}" style="width:100%;padding:7px;border-radius:7px;border:1px solid #cbd5e1;" />
          </div>
        </div>
        <div class="grid-2">
          <div class="code-block"><pre><span class="cm"># Nội dung my.ini (Windows)</span>
[mysqld]
port = ${port}
basedir = "C:/Program Files/MySQL/MySQL Server 8.0/"
datadir = "C:/Program Files/MySQL/MySQL Server 8.0/Data/"</pre></div>
          <div class="code-block"><pre><span class="cm"># Lệnh đăng nhập qua CLI (chú ý -P viết hoa!)</span>
mysql.exe -u ${user} -p -h ${host} -P ${port}

<span class="cm"># Cách viết dài tương đương (M2):</span>
mysql.exe --user=${user} --password --host=${host} --port=${port}</pre></div>
        </div>
      `;

      el.querySelectorAll('[data-sc]').forEach(b => b.addEventListener('click', () => {
        activeId = b.dataset.sc;
        render();
      }));
      el.querySelector('#s1Port').addEventListener('change', e => { port = e.target.value; render(); });
      el.querySelector('#s1User').addEventListener('input', e => { user = e.target.value || 'root'; render(); });
      el.querySelector('#s1Host').addEventListener('input', e => { host = e.target.value || 'localhost'; render(); });
    };
    render();
  },

  // =========================================================================
  // SIM 2: Khám phá Lực lượng, Tham gia, Đệ quy & Thực thể yếu (Slide 2)
  // =========================================================================
  sim2(el) {
    const modes = [
      {
        id: '11',
        title: '1 : 1 · Hiệu trưởng ↔ Trường',
        desc: 'Mỗi hiệu trưởng quản lý đúng 1 trường; mỗi trường có đúng 1 hiệu trưởng.',
        rule: 'Tỷ số lực lượng 1:1. Khi chuyển sang bảng (Chặng 5), khóa ngoài đặt ở phía tham gia toàn bộ.',
        svg: `<svg viewBox="0 0 640 170" xmlns="http://www.w3.org/2000/svg">
          <rect x="25" y="18" width="160" height="36" rx="8" fill="#0e7490"/><text x="105" y="41" fill="#fff" font-weight="700" font-size="13" text-anchor="middle">HIỆU TRƯỞNG</text>
          <rect x="455" y="18" width="160" height="36" rx="8" fill="#0f1e3d"/><text x="535" y="41" fill="#fff" font-weight="700" font-size="13" text-anchor="middle">TRƯỜNG</text>
          <polygon points="320,12 375,36 320,60 265,36" fill="#f59e0b"/><text x="320" y="40" fill="#0f172a" font-weight="700" font-size="11.5" text-anchor="middle">QUẢN LÝ</text>
          <line x1="185" y1="36" x2="265" y2="36" stroke="#334155" stroke-width="2"/><text x="225" y="28" fill="#0e7490" font-weight="700" font-size="12">1</text>
          <line x1="375" y1="36" x2="455" y2="36" stroke="#334155" stroke-width="2"/><text x="415" y="28" fill="#0e7490" font-weight="700" font-size="12">1</text>
          <circle cx="105" cy="95" r="7" fill="#f59e0b"/><text x="122" y="99" font-size="12" fill="#334155">Thầy Minh</text>
          <circle cx="105" cy="135" r="7" fill="#f59e0b"/><text x="122" y="139" font-size="12" fill="#334155">Cô Lan</text>
          <circle cx="505" cy="95" r="7" fill="#0f1e3d"/><text x="520" y="99" font-size="12" fill="#334155">ĐH Công nghệ</text>
          <circle cx="505" cy="135" r="7" fill="#0f1e3d"/><text x="520" y="139" font-size="12" fill="#334155">ĐH KHTN</text>
          <line x1="190" y1="95" x2="498" y2="95" stroke="#0e7490" stroke-width="2.2"/>
          <line x1="190" y1="135" x2="498" y2="135" stroke="#0e7490" stroke-width="2.2"/>
        </svg>`
      },
      {
        id: '1n',
        title: '1 : N · Đơn vị ↔ Nhân viên (Tham gia toàn bộ)',
        desc: 'Một đơn vị có nhiều nhân viên (4..N), nhưng mỗi nhân viên chỉ làm việc cho đúng 1 đơn vị (tham gia toàn bộ — đường đôi).',
        rule: 'Đường đôi nối giữa NHANVIEN và LAMVIEC thể hiện: không tồn tại nhân viên nào đứng ngoài đơn vị.',
        svg: `<svg viewBox="0 0 640 190" xmlns="http://www.w3.org/2000/svg">
          <rect x="25" y="18" width="150" height="36" rx="8" fill="#0f1e3d"/><text x="100" y="41" fill="#fff" font-weight="700" font-size="13" text-anchor="middle">DONVI</text>
          <rect x="465" y="18" width="150" height="36" rx="8" fill="#0e7490"/><text x="540" y="41" fill="#fff" font-weight="700" font-size="13" text-anchor="middle">NHANVIEN</text>
          <polygon points="320,12 380,36 320,60 260,36" fill="#f59e0b"/><text x="320" y="40" fill="#0f172a" font-weight="700" font-size="11.5" text-anchor="middle">LAMVIEC</text>
          <line x1="175" y1="36" x2="260" y2="36" stroke="#334155" stroke-width="2"/><text x="215" y="28" fill="#0e7490" font-weight="700" font-size="12">1</text>
          <line x1="380" y1="32" x2="465" y2="32" stroke="#dc2626" stroke-width="2"/>
          <line x1="380" y1="40" x2="465" y2="40" stroke="#dc2626" stroke-width="2"/>
          <text x="420" y="26" fill="#dc2626" font-weight="700" font-size="12">N (toàn bộ)</text>
          <circle cx="100" cy="110" r="8" fill="#f59e0b"/><text x="115" y="114" font-size="12" fill="#334155">Kế toán</text>
          <circle cx="100" cy="155" r="8" fill="#f59e0b"/><text x="115" y="159" font-size="12" fill="#334155">Kỹ thuật</text>
          <circle cx="490" cy="92" r="7" fill="#0e7490"/><text x="505" y="96" font-size="12" fill="#334155">An</text>
          <circle cx="490" cy="122" r="7" fill="#0e7490"/><text x="505" y="126" font-size="12" fill="#334155">Chi</text>
          <circle cx="490" cy="152" r="7" fill="#0e7490"/><text x="505" y="156" font-size="12" fill="#334155">Bình</text>
          <line x1="175" y1="110" x2="483" y2="92" stroke="#0e7490" stroke-width="2"/>
          <line x1="175" y1="110" x2="483" y2="122" stroke="#0e7490" stroke-width="2"/>
          <line x1="175" y1="155" x2="483" y2="152" stroke="#d97706" stroke-width="2"/>
        </svg>`
      },
      {
        id: 'mn',
        title: 'M : N · Sinh viên ↔ Môn học (+ thuộc tính liên kết)',
        desc: 'Một sinh viên học nhiều môn, một môn có nhiều sinh viên. Thuộc tính Điểm / Học kỳ gắn với cặp (SV, Môn) nên thuộc về hình thoi liên kết!',
        rule: 'Khi chuyển sang mô hình quan hệ, mọi liên kết M:N bắt buộc sinh ra 1 bảng trung gian mới.',
        svg: `<svg viewBox="0 0 640 190" xmlns="http://www.w3.org/2000/svg">
          <rect x="25" y="30" width="150" height="36" rx="8" fill="#0e7490"/><text x="100" y="53" fill="#fff" font-weight="700" font-size="13" text-anchor="middle">SINHVIEN</text>
          <rect x="465" y="30" width="150" height="36" rx="8" fill="#0f1e3d"/><text x="540" y="53" fill="#fff" font-weight="700" font-size="13" text-anchor="middle">MONHOC</text>
          <polygon points="320,22 380,48 320,74 260,48" fill="#f59e0b"/><text x="320" y="52" fill="#0f172a" font-weight="700" font-size="11.5" text-anchor="middle">DANGKY</text>
          <ellipse cx="320" cy="112" rx="48" ry="18" fill="#ecfdf5" stroke="#059669" stroke-width="2"/><text x="320" y="116" fill="#065f46" font-weight="700" font-size="12" text-anchor="middle">Diem</text>
          <line x1="320" y1="74" x2="320" y2="94" stroke="#059669" stroke-dasharray="4 3" stroke-width="2"/>
          <line x1="175" y1="48" x2="260" y2="48" stroke="#334155" stroke-width="2"/><text x="215" y="40" fill="#b45309" font-weight="700" font-size="12">M</text>
          <line x1="380" y1="48" x2="465" y2="48" stroke="#334155" stroke-width="2"/><text x="420" y="40" fill="#b45309" font-weight="700" font-size="12">N</text>
          <text x="320" y="162" fill="#475569" font-size="12.5" text-anchor="middle">SV An học CSDL (9.0) &amp; CTDL (8.5) · Môn CSDL có cả An và Bình cùng học</text>
        </svg>`
      },
      {
        id: 'rec',
        title: '🔄 Liên kết đệ quy · GIAMSAT trên NHANVIEN',
        desc: 'Cả Quản lý Hoa và Nhân viên Nam đều thuộc kiểu thực thể NHANVIEN nhưng đóng 2 vai trò khác nhau trong GIAMSAT.',
        rule: 'Luôn ghi rõ tên vai trò ("giám sát" vs "bị giám sát") để phân biệt chiều liên kết.',
        svg: `<svg viewBox="0 0 640 185" xmlns="http://www.w3.org/2000/svg">
          <polygon points="320,16 390,48 320,80 250,48" fill="#f59e0b"/><text x="320" y="52" fill="#0f172a" font-weight="700" font-size="12.5" text-anchor="middle">GIAMSAT</text>
          <rect x="235" y="122" width="170" height="44" rx="9" fill="#0e7490"/><text x="320" y="149" fill="#fff" font-weight="700" font-size="14" text-anchor="middle">NHANVIEN</text>
          <polyline points="250,48 165,48 165,144 235,144" fill="none" stroke="#0f1e3d" stroke-width="2.2"/>
          <polyline points="390,48 475,48 475,144 405,144" fill="none" stroke="#0f1e3d" stroke-width="2.2"/>
          <rect x="108" y="82" width="112" height="26" rx="6" fill="#fff" stroke="#0e7490" stroke-width="1.5"/><text x="164" y="99" fill="#0e7490" font-weight="700" font-size="11.5" text-anchor="middle">giám sát (1)</text>
          <rect x="420" y="82" width="118" height="26" rx="6" fill="#fff" stroke="#d97706" stroke-width="1.5"/><text x="479" y="99" fill="#b45309" font-weight="700" font-size="11.5" text-anchor="middle">bị giám sát (N)</text>
        </svg>`
      },
      {
        id: 'weak',
        title: '🔲 Thực thể yếu · TREEM / CON phụ thuộc NHANVIEN',
        desc: 'TREEM không có mã nhân viên riêng toàn công ty — chỉ phân biệt được khi đi kèm cha/mẹ (NHANVIEN) qua liên kết định danh CO.',
        rule: 'Ký hiệu đặc trưng: Hình chữ nhật VIỀN ĐÔI (thực thể yếu) + Hình thoi VIỀN ĐÔI (liên kết định danh) + Đường đôi tham gia toàn bộ.',
        svg: `<svg viewBox="0 0 640 160" xmlns="http://www.w3.org/2000/svg">
          <rect x="45" y="50" width="150" height="50" rx="8" fill="#0e7490"/><text x="120" y="80" fill="#fff" font-weight="700" font-size="13.5" text-anchor="middle">NHANVIEN</text>
          <text x="120" y="122" fill="#475569" font-size="11.5" text-anchor="middle">(Thực thể mạnh — chủ)</text>
          <polygon points="320,38 386,75 320,112 254,75" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/>
          <polygon points="320,46 374,75 320,104 266,75" fill="none" stroke="#fff" stroke-width="1.8"/>
          <text x="320" y="79" fill="#0f172a" font-weight="700" font-size="12.5" text-anchor="middle">CO</text>
          <rect x="445" y="46" width="150" height="58" rx="8" fill="#b91c1c" stroke="#7f1d1d" stroke-width="2"/>
          <rect x="452" y="53" width="136" height="44" rx="5" fill="none" stroke="#fff" stroke-width="2"/>
          <text x="520" y="80" fill="#fff" font-weight="700" font-size="13.5" text-anchor="middle">TREEM / CON</text>
          <text x="520" y="125" fill="#b91c1c" font-weight="700" font-size="11.5" text-anchor="middle">(Thực thể yếu — viền đôi)</text>
          <line x1="195" y1="75" x2="254" y2="75" stroke="#334155" stroke-width="2"/>
          <line x1="386" y1="71" x2="445" y2="71" stroke="#b91c1c" stroke-width="2"/>
          <line x1="386" y1="79" x2="445" y2="79" stroke="#b91c1c" stroke-width="2"/>
        </svg>`
      }
    ];

    let cur = '11';
    const render = () => {
      const m = modes.find(x => x.id === cur);
      el.innerHTML = `
        <div class="sim-controls">
          ${modes.map(x => `<button class="sim-btn ${x.id === cur ? 'active' : ''}" data-m="${x.id}">${x.title}</button>`).join('')}
        </div>
        <div class="sim-stage">
          <h4 style="margin-top:0;color:var(--navy);">${m.title}</h4>
          <p style="font-size:13.5px;margin-bottom:10px;">${m.desc}</p>
          <div class="diagram-box" style="background:#fff;">${m.svg}</div>
          <div class="callout emerald" style="margin-bottom:0;"><strong>Quy tắc ghi nhớ:</strong> ${m.rule}</div>
        </div>
      `;
      el.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { cur = b.dataset.m; render(); }));
    };
    render();
  },

  // =========================================================================
  // SIM 3: Phân tích yêu cầu 3 màu + So sánh Chen ↔ Chân chim + Tách bậc 3
  // =========================================================================
  sim3(el) {
    const cases = {
      lib: {
        name: '📚 Quản lý Thư viện',
        text: 'Thư viện quản lý {N:độc giả} và {N:sách}. Mỗi độc giả có thể {V:mượn} nhiều cuốn sách, mỗi lần mượn ghi lại {A:ngày mượn}. Mỗi cuốn sách do một {N:nhà xuất bản} {V:phát hành}.',
        entities: ['DOCGIA (MaDG, HoTen)', 'SACH (MaSach, TenSach)', 'NHAXUATBAN (MaNXB, TenNXB)'],
        rels: ['MUON (M:N, thuộc tính NgayMuon)', 'PHATHANH (1:N từ NXB → SACH)']
      },
      shop: {
        name: '🛒 Cửa hàng bán hàng',
        text: 'Cửa hàng quản lý {N:khách hàng}, {N:đơn hàng} và {N:sản phẩm}. Mỗi khách hàng có {A:mã}, {A:họ tên}, {A:số điện thoại} và có thể {V:đặt} nhiều đơn hàng. Mỗi đơn hàng có {A:mã}, {A:ngày đặt} và {V:gồm} ít nhất một sản phẩm với {A:số lượng} mua. Mỗi sản phẩm có {A:mã}, {A:tên}, {A:đơn giá}.',
        entities: ['KHACHHANG (MaKH, HoTen, SDT)', 'DONHANG (MaDH, NgayDat)', 'SANPHAM (MaSP, TenSP, DonGia)'],
        rels: ['DAT (1:N, DONHANG tham gia toàn bộ)', 'GOM (M:N → tách thành CHITIETDH khi vẽ Chân chim, chứa SoLuong)']
      },
      uni: {
        name: '🎓 Đăng ký học phần (Bài tập Slide 3)',
        text: 'Trường đại học quản lý {N:sinh viên}, {N:khoa}, {N:môn học} và {N:giảng viên}. Mỗi sinh viên {V:thuộc} đúng một khoa. Mỗi giảng viên {V:làm việc} tại một khoa. Mỗi môn học do một khoa {V:quản lý}. Sinh viên {V:đăng ký} nhiều môn học, lưu {A:học kỳ} và {A:điểm}. Giảng viên {V:giảng dạy} nhiều môn học.',
        entities: ['SINHVIEN (MaSV, HoTen)', 'KHOA (MaKhoa, TenKhoa)', 'MONHOC (MaMH, TenMH)', 'GIANGVIEN (MaGV, HoTen)'],
        rels: ['THUOC (N:1 SV→KHOA)', 'LAMVIEC (N:1 GV→KHOA)', 'QUANLY (N:1 MH→KHOA)', 'DANGKY (M:N, thuộc tính HocKy, Diem)', 'GIANGDAY (GV↔MH)']
      }
    };

    let cKey = 'shop';
    let showN = true, showV = true, showA = true;
    let ternaryAfter = false;

    const formatReq = (raw) => raw.replace(/\{(N|V|A):([^}]+)\}/g, (_, t, w) => {
      if (t === 'N' && showN) return `<span class="highlight-noun">${w}</span>`;
      if (t === 'V' && showV) return `<span class="highlight-verb">${w}</span>`;
      if (t === 'A' && showA) return `<span class="highlight-attr">${w}</span>`;
      return w;
    });

    const render = () => {
      const c = cases[cKey];
      el.innerHTML = `
        <h4 style="margin-top:0;">Phần A · Bóc tách yêu cầu bằng quy tắc 3 màu</h4>
        <div class="sim-controls">
          ${Object.entries(cases).map(([k, v]) => `<button class="sim-btn ${k === cKey ? 'active' : ''}" data-ck="${k}">${v.name}</button>`).join('')}
        </div>
        <div style="display:flex;gap:14px;flex-wrap:wrap;margin-bottom:12px;font-size:13px;">
          <label style="cursor:pointer;"><input type="checkbox" id="chkN" ${showN ? 'checked' : ''}/> <span class="highlight-noun">Danh từ → Thực thể</span></label>
          <label style="cursor:pointer;"><input type="checkbox" id="chkV" ${showV ? 'checked' : ''}/> <span class="highlight-verb">Động từ → Liên kết</span></label>
          <label style="cursor:pointer;"><input type="checkbox" id="chkA" ${showA ? 'checked' : ''}/> <span class="highlight-attr">Tính chất → Thuộc tính</span></label>
        </div>
        <div class="sim-stage">
          <p style="font-size:15px;line-height:1.9;background:#fff;padding:14px 16px;border-radius:10px;border:1px solid var(--border);margin-top:0;">${formatReq(c.text)}</p>
          <div class="grid-2" style="margin-bottom:0;">
            <div class="mini-card accent-navy"><div class="mc-title">Thực thể rút ra</div><ul style="margin:6px 0 0 18px;padding:0;font-size:13px;">${c.entities.map(e => `<li><code>${e}</code></li>`).join('')}</ul></div>
            <div class="mini-card accent-amber"><div class="mc-title">Liên kết &amp; Lực lượng</div><ul style="margin:6px 0 0 18px;padding:0;font-size:13px;">${c.rels.map(r => `<li>${r}</li>`).join('')}</ul></div>
          </div>
        </div>

        <h4 style="margin-top:22px;">Phần B · Chuyển liên kết bậc 3 → 3 liên kết bậc 2 (Nhà cung cấp – Sản phẩm – Dự án)</h4>
        <div class="sim-controls">
          <button class="sim-btn ${!ternaryAfter ? 'active' : ''}" id="btnTerBefore">Trước: Liên kết bậc 3 CUNGCAP</button>
          <button class="sim-btn ${ternaryAfter ? 'active' : ''}" id="btnTerAfter">Sau: Tách thành thực thể PHIEUCC + 3 liên kết 1:N</button>
        </div>
        <div class="diagram-box" style="background:#fff;">
          ${!ternaryAfter ? `
            <svg viewBox="0 0 620 200" xmlns="http://www.w3.org/2000/svg">
              <rect x="240" y="12" width="140" height="38" rx="7" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="310" y="36" fill="#1e3a8a" font-weight="700" font-size="12.5" text-anchor="middle">NHACUNGCAP</text>
              <rect x="40" y="100" width="130" height="38" rx="7" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="105" y="124" fill="#1e3a8a" font-weight="700" font-size="12.5" text-anchor="middle">SANPHAM</text>
              <rect x="450" y="100" width="130" height="38" rx="7" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="515" y="124" fill="#1e3a8a" font-weight="700" font-size="12.5" text-anchor="middle">DUAN</text>
              <polygon points="310,85 375,119 310,153 245,119" fill="#ffedd5" stroke="#c2410c" stroke-width="2"/><text x="310" y="123" fill="#9a3412" font-weight="700" font-size="12" text-anchor="middle">CUNGCAP</text>
              <ellipse cx="310" cy="182" rx="46" ry="14" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/><text x="310" y="186" fill="#065f46" font-weight="700" font-size="11.5" text-anchor="middle">SoLuong</text>
              <line x1="310" y1="50" x2="310" y2="85" stroke="#334155" stroke-width="2"/>
              <line x1="170" y1="119" x2="245" y2="119" stroke="#334155" stroke-width="2"/>
              <line x1="375" y1="119" x2="450" y2="119" stroke="#334155" stroke-width="2"/>
              <line x1="310" y1="153" x2="310" y2="168" stroke="#059669" stroke-width="1.8"/>
            </svg>
            <div class="diagram-caption">Ký hiệu Chân chim KHÔNG vẽ trực tiếp được liên kết bậc 3 này — ta cần chuyển nó về bậc 2!</div>
          ` : `
            <svg viewBox="0 0 660 220" xmlns="http://www.w3.org/2000/svg">
              <rect x="260" y="8" width="140" height="34" rx="7" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="330" y="30" fill="#1e3a8a" font-weight="700" font-size="12" text-anchor="middle">NHACUNGCAP</text>
              <polygon points="330,54 372,74 330,94 288,74" fill="#ffedd5" stroke="#c2410c" stroke-width="1.8"/><text x="330" y="78" fill="#9a3412" font-weight="700" font-size="10.5" text-anchor="middle">CO_NCC</text>
              <rect x="268" y="114" width="124" height="44" rx="7" fill="#fed7aa" stroke="#c2410c" stroke-width="2.5"/><text x="330" y="141" fill="#7c2d12" font-weight="800" font-size="13" text-anchor="middle">PHIEUCC</text>
              <ellipse cx="330" cy="192" rx="46" ry="15" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/><text x="330" y="196" fill="#065f46" font-weight="700" font-size="11.5" text-anchor="middle">SoLuong</text>

              <rect x="18" y="118" width="110" height="36" rx="7" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="73" y="140" fill="#1e3a8a" font-weight="700" font-size="12" text-anchor="middle">SANPHAM</text>
              <polygon points="198,114 238,136 198,158 158,136" fill="#ffedd5" stroke="#c2410c" stroke-width="1.8"/><text x="198" y="140" fill="#9a3412" font-weight="700" font-size="10.5" text-anchor="middle">CO_SP</text>

              <rect x="532" y="118" width="110" height="36" rx="7" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="587" y="140" fill="#1e3a8a" font-weight="700" font-size="12" text-anchor="middle">DUAN</text>
              <polygon points="462,114 502,136 462,158 422,136" fill="#ffedd5" stroke="#c2410c" stroke-width="1.8"/><text x="462" y="140" fill="#9a3412" font-weight="700" font-size="10.5" text-anchor="middle">CO_DA</text>

              <line x1="330" y1="42" x2="330" y2="54" stroke="#334155" stroke-width="2"/><text x="342" y="52" font-size="11" font-weight="700" fill="#0e7490">1</text>
              <line x1="327" y1="94" x2="327" y2="114" stroke="#c2410c" stroke-width="2"/><line x1="333" y1="94" x2="333" y2="114" stroke="#c2410c" stroke-width="2"/><text x="344" y="109" font-size="11" font-weight="700" fill="#c2410c">N</text>

              <line x1="128" y1="136" x2="158" y2="136" stroke="#334155" stroke-width="2"/><text x="140" y="128" font-size="11" font-weight="700" fill="#0e7490">1</text>
              <line x1="238" y1="133" x2="268" y2="133" stroke="#c2410c" stroke-width="2"/><line x1="238" y1="139" x2="268" y2="139" stroke="#c2410c" stroke-width="2"/><text x="250" y="126" font-size="11" font-weight="700" fill="#c2410c">N</text>

              <line x1="392" y1="133" x2="422" y2="133" stroke="#c2410c" stroke-width="2"/><line x1="392" y1="139" x2="422" y2="139" stroke="#c2410c" stroke-width="2"/><text x="404" y="126" font-size="11" font-weight="700" fill="#c2410c">N</text>
              <line x1="502" y1="136" x2="532" y2="136" stroke="#334155" stroke-width="2"/><text x="514" y="128" font-size="11" font-weight="700" fill="#0e7490">1</text>
              <line x1="330" y1="158" x2="330" y2="177" stroke="#059669" stroke-width="1.8"/>
            </svg>
            <div class="diagram-caption">Mỗi bộ ba (NCC01, SP07, DA03, SoLuong=50) trở thành 1 bản ghi của PHIEUCC — 3 đường đôi biểu thị PHIEUCC tham gia toàn bộ!</div>
          `}
        </div>
      `;
      el.querySelectorAll('[data-ck]').forEach(b => b.addEventListener('click', () => { cKey = b.dataset.ck; render(); }));
      el.querySelector('#chkN').addEventListener('change', e => { showN = e.target.checked; render(); });
      el.querySelector('#chkV').addEventListener('change', e => { showV = e.target.checked; render(); });
      el.querySelector('#chkA').addEventListener('change', e => { showA = e.target.checked; render(); });
      el.querySelector('#btnTerBefore').addEventListener('click', () => { ternaryAfter = false; render(); });
      el.querySelector('#btnTerAfter').addEventListener('click', () => { ternaryAfter = true; render(); });
    };
    render();
  },

  // =========================================================================
  // SIM 4: Phòng kiểm tra 5 Ràng buộc toàn vẹn trên DONVI & DUAN (Slide 4)
  // =========================================================================
  sim4(el) {
    const initDonvi = () => [
      { MaDV: 'DV1', TenDV: 'Tài chính', MaNV: 'NV1', NgayBatDau: '2020-01-09' },
      { MaDV: 'DV2', TenDV: 'Nhân sự', MaNV: 'NV5', NgayBatDau: '2017-07-15' },
      { MaDV: 'DV3', TenDV: 'Kinh doanh', MaNV: 'NV2', NgayBatDau: '2018-09-10' },
      { MaDV: 'DV4', TenDV: 'Quản trị', MaNV: 'NV8', NgayBatDau: '2018-09-10' }
    ];
    const initDuan = () => [
      { MaDA: 'DA1', TenDA: 'Tuyển dụng', DiaDiem: 'Cần Thơ', MaDV: 'DV2' },
      { MaDA: 'DA2', TenDA: 'Quảng cáo trực tuyến', DiaDiem: 'Toàn quốc', MaDV: 'DV3' },
      { MaDA: 'DA3', TenDA: 'Xây dựng PM tài chính', DiaDiem: 'Hà Nội', MaDV: 'DV1' },
      { MaDA: 'DA4', TenDA: 'Qui trình nghiệp vụ', DiaDiem: 'Hà Nội', MaDV: null }
    ];

    let donvi = initDonvi();
    let duan = initDuan();
    let log = { ok: true, title: 'Sẵn sàng kiểm thử ràng buộc!', sql: '-- Chọn một phép toán bên trên để thử nghiệm trên DONVI & DUAN', detail: 'DUAN.MaDV là khóa ngoài tham chiếu DONVI.MaDV. DA4 có MaDV = NULL vẫn hoàn toàn hợp lệ!' };

    const tests = [
      {
        id: 'ins-null', cls: 'danger', label: '❌ Chèn MaDA = NULL',
        run: () => ({ ok: false, title: 'VI PHẠM TOÀN VẸN THỰC THỂ', sql: "INSERT INTO DUAN VALUES (NULL, 'Phát tờ rơi', 'Đà Nẵng', 'DV3');", detail: 'ERROR: null value in column "mada" violates not-null constraint. Khóa chính không bao giờ được phép NULL!' })
      },
      {
        id: 'ins-dup', cls: 'danger', label: '❌ Chèn trùng MaDA = DA2',
        run: () => ({ ok: false, title: 'VI PHẠM RÀNG BUỘC KHÓA', sql: "INSERT INTO DUAN VALUES ('DA2', 'Phát tờ rơi', 'Đà Nẵng', 'DV3');", detail: 'ERROR: duplicate key value violates unique constraint "duan_pkey". Giá trị khóa chính DA2 đã tồn tại!' })
      },
      {
        id: 'ins-fk', cls: 'danger', label: '❌ Chèn FK MaDV = DV7',
        run: () => ({ ok: false, title: 'VI PHẠM TOÀN VẸN THAM CHIẾU', sql: "INSERT INTO DUAN VALUES ('DA5', 'Phát tờ rơi', 'Đà Nẵng', 'DV7');", detail: 'ERROR: violates foreign key constraint "fk_duan_donvi" — DETAIL: Key (madv)=(DV7) is not present in table "donvi".' })
      },
      {
        id: 'ins-ok', cls: 'success', label: '✅ Chèn hợp lệ DA5 (DV3)',
        run: () => {
          if (duan.some(d => d.MaDA === 'DA5')) return { ok: false, title: 'DA5 ĐÃ TỒN TẠI', sql: "INSERT INTO DUAN VALUES ('DA5', ...);", detail: 'Bạn vừa chèn DA5 rồi! Nhấn "Đặt lại bảng" để thử lại từ đầu.' };
          if (!donvi.some(d => d.MaDV === 'DV3')) return { ok: false, title: 'DV3 KHÔNG TỒN TẠI', sql: "INSERT INTO DUAN VALUES ('DA5', ..., 'DV3');", detail: 'DV3 không có trong DONVI.' };
          duan.push({ MaDA: 'DA5', TenDA: 'Phát tờ rơi', DiaDiem: 'Đà Nẵng', MaDV: 'DV3', _hl: true });
          return { ok: true, title: 'CHẤP NHẬN · INSERT 0 1', sql: "INSERT INTO DUAN VALUES ('DA5', 'Phát tờ rơi', 'Đà Nẵng', 'DV3');", detail: 'Thỏa mãn đủ cả 5 ràng buộc (miền, khóa, NOT NULL, thực thể, tham chiếu DV3 tồn tại) ⇒ DUAN tăng lên ' + duan.length + ' bộ!' };
        }
      },
      {
        id: 'del-dv3', cls: 'danger', label: '❌ Xóa DONVI DV3',
        run: () => ({ ok: false, title: 'VI PHẠM TOÀN VẸN THAM CHIẾU (DELETE)', sql: "DELETE FROM DONVI WHERE MaDV = 'DV3';", detail: 'ERROR: Key (madv)=(DV3) is still referenced from table "duan" (bộ DA2 đang trỏ tới DV3)!' })
      },
      {
        id: 'del-dv4', cls: 'success', label: '✅ Xóa DONVI DV4',
        run: () => {
          if (!donvi.some(d => d.MaDV === 'DV4')) return { ok: true, title: 'DV4 ĐÃ BỊ XÓA TRƯỚC ĐÓ', sql: "DELETE FROM DONVI WHERE MaDV = 'DV4';", detail: 'DELETE 0 — Nhấn "Đặt lại bảng" để khôi phục DV4.' };
          donvi = donvi.filter(d => d.MaDV !== 'DV4');
          return { ok: true, title: 'CHẤP NHẬN · DELETE 1', sql: "DELETE FROM DONVI WHERE MaDV = 'DV4';", detail: 'Không có bộ nào trong DUAN tham chiếu tới DV4 ⇒ được phép xóa! DONVI còn ' + donvi.length + ' bộ.' };
        }
      },
      {
        id: 'upd-dom', cls: 'danger', label: '❌ Sửa ngày 2021-09-31',
        run: () => ({ ok: false, title: 'VI PHẠM RÀNG BUỘC MIỀN (UPDATE)', sql: "UPDATE DONVI SET NgayBatDau = '2021-09-31' WHERE MaDV = 'DV3';", detail: 'ERROR: date/time field value out of range (Tháng 9 chỉ có 30 ngày!).' })
      },
      {
        id: 'upd-null', cls: 'success', label: '✅ Sửa DA1.MaDV → NULL',
        run: () => {
          const row = duan.find(d => d.MaDA === 'DA1');
          if (row) { row.MaDV = null; row._hl = true; }
          return { ok: true, title: 'CHẤP NHẬN · UPDATE 1', sql: "UPDATE DUAN SET MaDV = NULL WHERE MaDA = 'DA1';", detail: 'Khóa ngoài ĐƯỢC PHÉP nhận NULL (dự án tạm thời chưa gán đơn vị quản lý).' };
        }
      }
    ];

    const render = () => {
      el.innerHTML = `
        <div class="sim-controls">
          ${tests.map(t => `<button class="sim-btn ${t.cls}" data-tid="${t.id}">${t.label}</button>`).join('')}
          <button class="btn-outline" id="s4Reset">↺ Đặt lại bảng</button>
        </div>
        <div class="callout ${log.ok ? 'emerald' : 'rose'}">
          <strong>${log.ok ? '✅' : '🚫'} ${log.title}</strong><br>${log.detail}
        </div>
        <div class="code-block"><pre>${log.sql}</pre></div>
        <div class="grid-2">
          <div>
            <h4 style="margin:6px 0;">Bảng DONVI (Bị tham chiếu · ${donvi.length} bộ)</h4>
            <div class="data-table-wrap"><table class="data-table">
              <thead><tr><th class="pk">MaDV</th><th>TenDV</th><th>MaNV</th><th>NgayBatDau</th></tr></thead>
              <tbody>${donvi.map(r => `<tr><td><strong>${r.MaDV}</strong></td><td>${r.TenDV}</td><td>${r.MaNV}</td><td>${r.NgayBatDau}</td></tr>`).join('')}</tbody>
            </table></div>
          </div>
          <div>
            <h4 style="margin:6px 0;">Bảng DUAN (Tham chiếu · ${duan.length} bộ)</h4>
            <div class="data-table-wrap"><table class="data-table">
              <thead><tr><th class="pk">MaDA</th><th>TenDA</th><th>DiaDiem</th><th class="fk">MaDV → DONVI</th></tr></thead>
              <tbody>${duan.map(r => `<tr class="${r._hl ? 'row-hl' : ''}"><td><strong>${r.MaDA}</strong></td><td>${r.TenDA}</td><td>${r.DiaDiem}</td><td>${r.MaDV ? r.MaDV : '<span class="null-val">null</span>'}</td></tr>`).join('')}</tbody>
            </table></div>
          </div>
        </div>
      `;
      el.querySelectorAll('[data-tid]').forEach(b => b.addEventListener('click', () => {
        duan.forEach(d => d._hl = false);
        log = tests.find(t => t.id === b.dataset.tid).run();
        render();
      }));
      el.querySelector('#s4Reset').addEventListener('click', () => {
        donvi = initDonvi(); duan = initDuan();
        log = { ok: true, title: 'Đã khôi phục dữ liệu gốc!', sql: '-- DONVI (4 bộ) & DUAN (4 bộ)', detail: 'Mời bạn tiếp tục thử nghiệm các ràng buộc.' };
        render();
      });
    };
    render();
  },

  // =========================================================================
  // SIM 5: Stepper 7 bước ER CONGTY -> Quan hệ + Ma trận EER 8A-8D
  // =========================================================================
  sim5(el) {
    let step = 1;
    let b7Mode = 'lmn';
    let eerFull = true;
    let eerDisjoint = true;

    const stepsData = [
      {
        n: 1, label: 'B1: Thực thể mạnh',
        rule: 'Mỗi thực thể mạnh → 1 quan hệ. Thuộc tính phức hợp HoTen tách thành HoDem, Ten. Thuộc tính đa trị DiaDiem tạm giữ để xử lý ở Bước 6.',
        schemas: [
          { name: 'NHANVIEN', attrs: [{ n: 'MaNV', t: 'pk' }, { n: 'NgaySinh' }, { n: 'GioiTinh' }, { n: 'HoDem' }, { n: 'Ten' }, { n: 'Luong' }, { n: 'DiaChi' }] },
          { name: 'DONVI', attrs: [{ n: 'MaDV', t: 'pk' }, { n: 'TenDV' }, { n: 'DiaDiem (đa trị)', t: 'multi' }] },
          { name: 'DUAN', attrs: [{ n: 'MaDA', t: 'pk' }, { n: 'TenDA' }, { n: 'DiaDiem' }] }
        ]
      },
      {
        n: 2, label: 'B2: Thực thể yếu',
        rule: 'Thực thể yếu CON (chủ NHANVIEN): thêm MaNV làm FK. Khóa chính = {Ten, Ngaysinh, GioiTinh, MaNV}. Thêm MaNV2 (FK, cho phép NULL) phòng trường hợp cả bố & mẹ cùng làm ở công ty.',
        schemas: [
          { name: 'CON', attrs: [{ n: 'Ten', t: 'pk' }, { n: 'Ngaysinh', t: 'pk' }, { n: 'GioiTinh', t: 'pk' }, { n: 'MaNV → NV', t: 'pkfk' }, { n: 'MaNV2 → NV', t: 'fk' }] }
        ]
      },
      {
        n: 3, label: 'B3: Liên kết 1:1',
        rule: 'Liên kết 1:1 QUANLY [NgayBatDau]: DONVI tham gia toàn bộ (1,1), NHANVIEN bộ phận (0,1) ⇒ Đặt FK MaNV + NgayBatDau vào DONVI để tránh NULL!',
        schemas: [
          { name: 'DONVI', attrs: [{ n: 'MaDV', t: 'pk' }, { n: 'TenDV' }, { n: 'DiaDiem', t: 'multi' }, { n: 'MaNV → NV', t: 'fk' }, { n: 'NgayBatDau' }] }
        ]
      },
      {
        n: 4, label: 'B4: Liên kết 1:N',
        rule: 'Quy tắc vàng: KHÓA NGOÀI ĐẶT Ở PHÍA N! Áp dụng cho cả 3 liên kết: LAMVIEC (NHANVIEN nhận MaDV), KIEMSOAT (DUAN nhận MaDV), và đệ quy GIAMSAT (NHANVIEN nhận NguoiGS → NHANVIEN).',
        schemas: [
          { name: 'NHANVIEN', attrs: [{ n: 'MaNV', t: 'pk' }, { n: 'NgaySinh' }, { n: 'GioiTinh' }, { n: 'HoDem' }, { n: 'Ten' }, { n: 'Luong' }, { n: 'DiaChi' }, { n: 'MaDV → DV', t: 'fk' }, { n: 'NguoiGS → NV', t: 'fk' }] },
          { name: 'DUAN', attrs: [{ n: 'MaDA', t: 'pk' }, { n: 'TenDA' }, { n: 'DiaDiem' }, { n: 'MaDV → DV', t: 'fk' }] }
        ]
      },
      {
        n: 5, label: 'B5: Liên kết M:N',
        rule: 'Liên kết M:N THAMGIA [SoGio] giữa NHANVIEN và DUAN: tạo bảng mới THAMGIA, khóa chính là cặp (MaNV, MaDA), đồng thời cả hai là FK.',
        schemas: [
          { name: 'THAMGIA', attrs: [{ n: 'MaNV → NV', t: 'pkfk' }, { n: 'MaDA → DA', t: 'pkfk' }, { n: 'SoGio' }] }
        ]
      },
      {
        n: 6, label: 'B6: Đa trị (Hoàn thiện CONGTY)',
        rule: 'Thuộc tính đa trị DiaDiem của DONVI: tạo bảng mới DIADIEMDV(MaDV, DiaDiem) với PK là cả 2 cột và XÓA DiaDiem khỏi DONVI. Hoàn thiện đủ 6 bảng CONGTY!',
        schemas: [
          { name: 'DONVI', attrs: [{ n: 'MaDV', t: 'pk' }, { n: 'TenDV' }, { n: 'MaNV → NV', t: 'fk' }, { n: 'NgayBatDau' }] },
          { name: 'DIADIEMDV', attrs: [{ n: 'MaDV → DV', t: 'pkfk' }, { n: 'DiaDiem', t: 'pk' }] },
          { name: 'NHANVIEN', attrs: [{ n: 'MaNV', t: 'pk' }, { n: '...' }, { n: 'MaDV → DV', t: 'fk' }, { n: 'NguoiGS → NV', t: 'fk' }] },
          { name: 'DUAN', attrs: [{ n: 'MaDA', t: 'pk' }, { n: 'TenDA' }, { n: 'DiaDiem' }, { n: 'MaDV → DV', t: 'fk' }] },
          { name: 'THAMGIA', attrs: [{ n: 'MaNV → NV', t: 'pkfk' }, { n: 'MaDA → DA', t: 'pkfk' }, { n: 'SoGio' }] },
          { name: 'CON', attrs: [{ n: 'Ten', t: 'pk' }, { n: 'Ngaysinh', t: 'pk' }, { n: 'GioiTinh', t: 'pk' }, { n: 'MaNV → NV', t: 'pkfk' }, { n: 'MaNV2 → NV', t: 'fk' }] }
        ]
      },
      {
        n: 7, label: 'B7: Liên kết bậc 3',
        rule: 'Tạo quan hệ CUNGCAP cho liên kết bậc 3 DAILY – VATTU – DUAN. Chú ý ngoại lệ cực quan trọng về lực lượng 1!',
        schemas: []
      }
    ];

    const renderSchemas = (list) => list.map(s => `
      <div class="schema-line">
        <span class="schema-name">${s.name}</span>
        ${s.attrs.map(a => `<span class="attr-pill ${a.t || ''}">${a.n}</span>`).join('')}
      </div>
    `).join('');

    const render = () => {
      const st = stepsData[step - 1];
      const ok8A = true;
      const ok8B = eerFull && eerDisjoint;
      const ok8C = eerDisjoint;
      const ok8D = true;

      el.innerHTML = `
        <h4 style="margin-top:0;">Phần A · Trình chạy từng bước (1 → 7): Chuyển đổi ER CONGTY &amp; Bậc 3</h4>
        <div class="stepper-bar">
          ${stepsData.map(s => `<button class="step-chip ${s.n === step ? 'active' : (s.n < step ? 'past' : '')}" data-st="${s.n}">${s.label}</button>`).join('')}
        </div>
        <div class="sim-stage">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:8px;">
            <strong style="color:var(--navy);font-size:15px;">Bước ${st.n}: ${st.label.split(': ')[1]}</strong>
            <div style="display:flex;gap:6px;">
              <button class="btn-outline" id="s5Prev" ${step === 1 ? 'disabled' : ''}>← Bước trước</button>
              <button class="btn-teal" id="s5Next" ${step === 7 ? 'disabled' : ''}>Bước tiếp →</button>
            </div>
          </div>
          <p style="font-size:13.5px;margin:0 0 12px;">${st.rule}</p>
          ${step < 7 ? renderSchemas(st.schemas) : `
            <div class="sim-controls">
              <button class="sim-btn ${b7Mode === 'lmn' ? 'active' : ''}" id="b7LMN">Trường hợp 1: DAILY(L) · DUAN(M) · VATTU(N)</button>
              <button class="sim-btn ${b7Mode === '1mn' ? 'active' : ''}" id="b71MN">Trường hợp 2: DAILY(1) · DUAN(M) · VATTU(N)</button>
            </div>
            ${b7Mode === 'lmn'
              ? renderSchemas([{ name: 'CUNGCAP', attrs: [{ n: 'MaDL → DAILY', t: 'pkfk' }, { n: 'MaVT → VATTU', t: 'pkfk' }, { n: 'MaDA → DUAN', t: 'pkfk' }, { n: 'SoLuong' }] }]) +
                `<div class="callout emerald" style="margin-bottom:0;"><strong>PK = {MaDL, MaVT, MaDA}.</strong> Hai bộ <code>(DL1, VT1, DA1, 100)</code> và <code>(DL2, VT1, DA1, 50)</code> cùng tồn tại HỢP LỆ vì mỗi cặp (VT1, DA1) có thể có nhiều đại lý cung cấp!</div>`
              : renderSchemas([{ name: 'CUNGCAP', attrs: [{ n: 'MaDL → DAILY (chỉ FK)', t: 'fk' }, { n: 'MaVT → VATTU', t: 'pkfk' }, { n: 'MaDA → DUAN', t: 'pkfk' }, { n: 'SoLuong' }] }]) +
                `<div class="callout rose" style="margin-bottom:0;"><strong>PK = {MaVT, MaDA} (Bỏ MaDL khỏi PK!).</strong> Vì DAILY có lực lượng = 1, mỗi cặp (VT1, DA1) chỉ có 1 đại lý duy nhất ⇒ bộ thứ hai <code>(DL2, VT1, DA1)</code> bị VI PHẠM KHÓA!</div>`
            }
          `}
          <div style="font-size:11.5px;color:#64748b;margin-top:10px;">
            Chú thích màu: <span class="attr-pill pk">Khóa chính</span> <span class="attr-pill fk">Khóa ngoài</span> <span class="attr-pill pkfk">Vừa PK vừa FK</span> <span class="attr-pill multi">Đa trị chờ tách</span>
          </div>
        </div>

        <h4 style="margin-top:22px;">Phần B · Ma trận chọn phương án chuyển đổi EER (8A / 8B / 8C / 8D)</h4>
        <div class="sim-controls">
          <button class="sim-btn ${eerFull ? 'active' : ''}" id="eerF1">1. Đầy đủ (nét đôi)</button>
          <button class="sim-btn ${!eerFull ? 'active' : ''}" id="eerF0">1. Không đầy đủ (nét đơn)</button>
          <span style="width:12px;"></span>
          <button class="sim-btn ${eerDisjoint ? 'active' : ''}" id="eerD1">2. Rời rạc (d)</button>
          <button class="sim-btn ${!eerDisjoint ? 'active' : ''}" id="eerD0">2. Chồng lấn (o)</button>
        </div>
        <div class="grid-4">
          <div class="mini-card ${ok8A ? 'accent-emerald' : ''}" style="${ok8A ? 'background:#ecfdf5;' : 'opacity:.4;'}">
            <div class="mc-title">${ok8A ? '✅' : '❌'} 8A · Cha + các con</div>
            <p class="mc-body">m + 1 bảng. Luôn dùng được cho mọi trường hợp!</p>
          </div>
          <div class="mini-card ${ok8B ? 'accent-emerald' : ''}" style="${ok8B ? 'background:#ecfdf5;' : 'opacity:.4;'}">
            <div class="mc-title">${ok8B ? '✅' : '❌'} 8B · Chỉ các con</div>
            <p class="mc-body">${ok8B ? 'Phù hợp! VD: BIENCHE & HOPDONG.' : (!eerFull ? 'Cấm dùng: mất thực thể chỉ thuộc lớp cha!' : 'Tránh dùng: lặp dữ liệu khi chồng lấn!')}</p>
          </div>
          <div class="mini-card ${ok8C ? 'accent-emerald' : ''}" style="${ok8C ? 'background:#ecfdf5;' : 'opacity:.4;'}">
            <div class="mc-title">${ok8C ? '✅' : '❌'} 8C · 1 bảng + cột Kieu</div>
            <p class="mc-body">${ok8C ? 'Dùng được vì rời rạc (1 cột Kieu chứa đúng 1 loại).' : 'Cấm dùng: 1 cột Kieu không ghi được nhiều lớp con cùng lúc!'}</p>
          </div>
          <div class="mini-card ${ok8D ? 'accent-emerald' : ''}" style="${ok8D ? 'background:#ecfdf5;' : 'opacity:.4;'}">
            <div class="mc-title">${ok8D ? '✅' : '❌'} 8D · 1 bảng + m cờ Bool</div>
            <p class="mc-body">Luôn dùng được; đặc biệt mạnh cho chồng lấn (bật nhiều cờ).</p>
          </div>
        </div>
      `;
      el.querySelectorAll('[data-st]').forEach(b => b.addEventListener('click', () => { step = Number(b.dataset.st); render(); }));
      el.querySelector('#s5Prev')?.addEventListener('click', () => { if (step > 1) { step--; render(); } });
      el.querySelector('#s5Next')?.addEventListener('click', () => { if (step < 7) { step++; render(); } });
      el.querySelector('#b7LMN')?.addEventListener('click', () => { b7Mode = 'lmn'; render(); });
      el.querySelector('#b71MN')?.addEventListener('click', () => { b7Mode = '1mn'; render(); });
      el.querySelector('#eerF1').addEventListener('click', () => { eerFull = true; render(); });
      el.querySelector('#eerF0').addEventListener('click', () => { eerFull = false; render(); });
      el.querySelector('#eerD1').addEventListener('click', () => { eerDisjoint = true; render(); });
      el.querySelector('#eerD0').addEventListener('click', () => { eerDisjoint = false; render(); });
    };
    render();
  },

  // =========================================================================
  // SIM 6: Đại số Quan hệ <-> SQL (DONVI/DUAN) + Bộ thử LIKE (LAB 04)
  // =========================================================================
  sim6(el) {
    const ops = [
      {
        id: 'sel', label: "σ Chọn (DiaDiem='Hà Nội')",
        alg: "σ<DiaDiem = 'Hà Nội'>(DUAN)",
        sql: "SELECT * FROM DUAN WHERE DiaDiem = 'Hà Nội';",
        cols: ['MaDA', 'TenDA', 'DiaDiem', 'MaDV'],
        rows: [
          ['DA3', 'Xây dựng phần mềm tài chính', 'Hà Nội', 'DV1'],
          ['DA4', 'Qui trình nghiệp vụ', 'Hà Nội', null]
        ],
        explain: 'Phép chọn σ lọc theo HÀNG: giữ nguyên 4 cột, chỉ giữ 2/4 bộ ở Hà Nội.'
      },
      {
        id: 'proj', label: 'π Chiếu (TenDA, DiaDiem)',
        alg: 'π<TenDA, DiaDiem>(DUAN)',
        sql: 'SELECT DISTINCT TenDA, DiaDiem FROM DUAN;',
        cols: ['TenDA', 'DiaDiem'],
        rows: [
          ['Tuyển dụng', 'Cần Thơ'],
          ['Quảng cáo trực tuyến', 'Toàn quốc'],
          ['Xây dựng phần mềm tài chính', 'Hà Nội'],
          ['Qui trình nghiệp vụ', 'Hà Nội']
        ],
        explain: 'Phép chiếu π chọn theo CỘT (và tự loại bỏ bộ trùng vì quan hệ là tập hợp).'
      },
      {
        id: 'chain', label: 'ρ(π(σ)) Chuỗi + Đổi tên',
        alg: "ρ Project(PrCode, PrName)( π<MaDA, TenDA>( σ<DiaDiem='Hà Nội'>(DUAN) ) )",
        sql: "SELECT MaDA AS PrCode, TenDA AS PrName\nFROM DUAN\nWHERE DiaDiem = 'Hà Nội';",
        cols: ['PrCode', 'PrName'],
        rows: [
          ['DA3', 'Xây dựng phần mềm tài chính'],
          ['DA4', 'Qui trình nghiệp vụ']
        ],
        explain: 'Kết hợp 3 bước liền mạch: lọc Hà Nội → chiếu 2 cột → đổi tên thành Project(PrCode, PrName).'
      },
      {
        id: 'union', label: 'R ∪ S (Hợp)',
        alg: 'R ∪ S  (R: năm < 2019 {DV2,DV3,DV4}; S: năm > 2017 {DV1,DV3,DV4})',
        sql: 'SELECT MaDV, TenDV FROM R\nUNION\nSELECT MaDV, TenDV FROM S;',
        cols: ['MaDV', 'TenDV'],
        rows: [['DV1', 'Tài chính'], ['DV2', 'Nhân sự'], ['DV3', 'Kinh doanh'], ['DV4', 'Quản trị']],
        explain: 'UNION gộp các bộ thuộc R hoặc S và tự động loại bỏ DV3, DV4 bị trùng!'
      },
      {
        id: 'inter', label: 'R ∩ S (Giao)',
        alg: 'R ∩ S',
        sql: 'SELECT MaDV, TenDV FROM R\nINTERSECT\nSELECT MaDV, TenDV FROM S;',
        cols: ['MaDV', 'TenDV'],
        rows: [['DV3', 'Kinh doanh'], ['DV4', 'Quản trị']],
        explain: 'Chỉ giữ những đơn vị bắt đầu từ 2018 (thuộc cả R và S).'
      },
      {
        id: 'diff', label: 'R − S (Trừ)',
        alg: 'R − S',
        sql: 'SELECT MaDV, TenDV FROM R\nEXCEPT\nSELECT MaDV, TenDV FROM S;',
        cols: ['MaDV', 'TenDV'],
        rows: [['DV2', 'Nhân sự']],
        explain: 'Chỉ giữ bộ thuộc R (trước 2019) nhưng KHÔNG thuộc S (sau 2017) ⇒ DV2 (năm 2017).'
      }
    ];

    const sampleItems = [
      { code: 'S10_1949', name: '1952 Alpine Renault 1300', emp: 'Patterson Mary' },
      { code: 'S10_2016', name: '1996 Moto Guzzi 1100i', emp: 'Bow Anthony' },
      { code: 'S24_2000', name: '1960 BSA Gold Star DBD34', emp: 'Bondur Gerard' },
      { code: 'S24_2022', name: '1938 Cadillac V-16 Limousine', emp: 'Thompson Leslie' },
      { code: 'S700_2047', name: 'HMS Bounty', emp: 'Fixter Andy' },
      { code: 'S12_1099', name: '1968 Ford Mustang', emp: 'Jones Barry' }
    ];

    let curOp = 'sel';
    let likePattern = '%\\_20%';
    let likeField = 'code';

    const sqlLikeToRegex = (pat) => {
      let rx = '^';
      for (let i = 0; i < pat.length; i++) {
        const ch = pat[i];
        if (ch === '\\' && i + 1 < pat.length) {
          rx += pat[++i].replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        } else if (ch === '%') {
          rx += '.*';
        } else if (ch === '_') {
          rx += '.';
        } else {
          rx += ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        }
      }
      return new RegExp(rx + '$', 'i');
    };

    const render = () => {
      const o = ops.find(x => x.id === curOp);
      const rx = sqlLikeToRegex(likePattern);
      const matched = sampleItems.filter(it => rx.test(it[likeField]));

      el.innerHTML = `
        <h4 style="margin-top:0;">Phần A · Bàn thí nghiệm Đại số Quan hệ ↔ SQL</h4>
        <div class="sim-controls">
          ${ops.map(x => `<button class="sim-btn ${x.id === curOp ? 'active' : ''}" data-op="${x.id}">${x.label}</button>`).join('')}
        </div>
        <div class="sim-stage">
          <div class="grid-2" style="margin-top:0;">
            <div class="mini-card accent-teal">
              <div class="mc-title">Biểu thức Đại số Quan hệ</div>
              <div style="font-family:Consolas,monospace;font-size:13.5px;color:#0f1e3d;font-weight:700;margin-top:4px;">${o.alg}</div>
            </div>
            <div class="code-block" style="margin:0;"><pre>${o.sql}</pre></div>
          </div>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead><tr>${o.cols.map(c => `<th>${c}</th>`).join('')}</tr></thead>
              <tbody>${o.rows.map(r => `<tr class="row-hl">${r.map(v => `<td>${v === null ? '<span class="null-val">null</span>' : v}</td>`).join('')}</tr>`).join('')}</tbody>
            </table>
          </div>
          <div class="callout" style="margin-bottom:0;">${o.explain}</div>
        </div>

        <h4 style="margin-top:22px;">Phần B · Trình kiểm thử mẫu <code>LIKE</code> trực tiếp (LAB 04: <code>%</code>, <code>_</code>, <code>\\_</code>)</h4>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px;">
          <select id="s6Field" style="padding:8px 10px;border-radius:8px;border:1px solid #cbd5e1;font-size:13px;">
            <option value="code" ${likeField === 'code' ? 'selected' : ''}>productCode</option>
            <option value="name" ${likeField === 'name' ? 'selected' : ''}>productName</option>
            <option value="emp" ${likeField === 'emp' ? 'selected' : ''}>employee (lastName firstName)</option>
          </select>
          <input id="s6Pat" value="${likePattern}" style="flex:1;min-width:160px;padding:8px 12px;border-radius:8px;border:1.5px solid var(--teal);font-family:Consolas,monospace;font-size:13.5px;" />
          <button class="btn-outline" data-preset="code|%\\_20%">Mẫu '%\\_20%'</button>
          <button class="btn-outline" data-preset="emp|%on%">Tên chứa 'on'</button>
          <button class="btn-outline" data-preset="emp|b%">Bắt đầu 'b%'</button>
          <button class="btn-outline" data-preset="name|%196_%">Năm 196x</button>
        </div>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>productCode</th><th>productName</th><th>employee</th><th>Khớp LIKE '${likePattern}'?</th></tr></thead>
            <tbody>
              ${sampleItems.map(it => {
                const hit = rx.test(it[likeField]);
                return `<tr class="${hit ? 'row-hl' : 'row-dim'}"><td><code>${it.code}</code></td><td>${it.name}</td><td>${it.emp}</td><td>${hit ? '✅ Khớp' : '—'}</td></tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
        <div style="font-size:12.5px;color:var(--text-muted);margin-top:6px;">Kết quả: <strong>${matched.length}/${sampleItems.length}</strong> bản ghi khớp (MySQL LIKE mặc định không phân biệt chữ hoa/thường).</div>
      `;
      el.querySelectorAll('[data-op]').forEach(b => b.addEventListener('click', () => { curOp = b.dataset.op; render(); }));
      el.querySelector('#s6Field').addEventListener('change', e => { likeField = e.target.value; render(); });
      const patInput = el.querySelector('#s6Pat');
      patInput.addEventListener('input', e => { likePattern = e.target.value; render(); const inp = el.querySelector('#s6Pat'); inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); });
      el.querySelectorAll('[data-preset]').forEach(b => b.addEventListener('click', () => {
        const [f, p] = b.dataset.preset.split('|');
        likeField = f; likePattern = p; render();
      }));
    };
    render();
  },

  // =========================================================================
  // SIM 7: Phòng thí nghiệm SQL JOIN (Venn + Bảng live) & Thứ tự xử lý SQL
  // =========================================================================
  sim7(el) {
    const joins = [
      {
        id: 'inner', label: 'INNER JOIN (⋈)', venn: [0, 1, 0],
        sql: 'SELECT * FROM DONVI\nINNER JOIN DUAN ON DONVI.MaDV = DUAN.MaDV;',
        cols: ['DONVI.MaDV', 'TenDV', 'MaDA', 'TenDA', 'DiaDiem', 'DUAN.MaDV'],
        rows: [
          ['DV1', 'Tài chính', 'DA3', 'Xây dựng PM tài chính', 'Hà Nội', 'DV1'],
          ['DV2', 'Nhân sự', 'DA1', 'Tuyển dụng', 'Cần Thơ', 'DV2'],
          ['DV3', 'Kinh doanh', 'DA2', 'Quảng cáo trực tuyến', 'Toàn quốc', 'DV3']
        ],
        note: '3 bộ, 8 cột (lặp MaDV). DV4 (không có dự án) và DA4 (MaDV=NULL) đều bị loại.'
      },
      {
        id: 'natural', label: 'NATURAL JOIN (*)', venn: [0, 1, 0],
        sql: 'SELECT * FROM DONVI NATURAL JOIN DUAN;',
        cols: ['MaDV (gộp 1 cột)', 'TenDV', 'MaDA', 'TenDA', 'DiaDiem'],
        rows: [
          ['DV1', 'Tài chính', 'DA3', 'Xây dựng PM tài chính', 'Hà Nội'],
          ['DV2', 'Nhân sự', 'DA1', 'Tuyển dụng', 'Cần Thơ'],
          ['DV3', 'Kinh doanh', 'DA2', 'Quảng cáo trực tuyến', 'Toàn quốc']
        ],
        note: 'Vẫn 3 bộ khớp nhưng tự động loại cột DUAN.MaDV trùng lặp ⇒ còn 7 cột thay vì 8!'
      },
      {
        id: 'left', label: 'LEFT JOIN (⟕)', venn: [1, 1, 0],
        sql: 'SELECT * FROM DONVI\nLEFT JOIN DUAN ON DONVI.MaDV = DUAN.MaDV;',
        cols: ['MaDV', 'TenDV', 'MaDA', 'TenDA', 'DiaDiem'],
        rows: [
          ['DV1', 'Tài chính', 'DA3', 'Xây dựng PM tài chính', 'Hà Nội'],
          ['DV2', 'Nhân sự', 'DA1', 'Tuyển dụng', 'Cần Thơ'],
          ['DV3', 'Kinh doanh', 'DA2', 'Quảng cáo trực tuyến', 'Toàn quốc'],
          ['DV4', 'Quản trị', null, null, null]
        ],
        note: 'Giữ MỌI bộ của DONVI! DV4 không có dự án được điền NULL ở các cột bên DUAN.'
      },
      {
        id: 'left_anti', label: 'LEFT JOIN ... IS NULL', venn: [1, 0, 0],
        sql: 'SELECT DONVI.* FROM DONVI\nLEFT JOIN DUAN ON DONVI.MaDV = DUAN.MaDV\nWHERE DUAN.MaDA IS NULL;',
        cols: ['MaDV', 'TenDV', 'MaNV', 'MaDA (NULL!)'],
        rows: [['DV4', 'Quản trị', 'NV8', null]],
        note: 'Kỹ thuật cực hay trong LAB 07: lọc WHERE bên phải IS NULL để tìm "đơn vị chưa có dự án" hoặc "khách hàng chưa từng đặt hàng"!'
      },
      {
        id: 'right', label: 'RIGHT JOIN (⟖)', venn: [0, 1, 1],
        sql: 'SELECT * FROM DONVI\nRIGHT JOIN DUAN ON DONVI.MaDV = DUAN.MaDV;',
        cols: ['MaDV', 'TenDV', 'MaDA', 'TenDA', 'DiaDiem'],
        rows: [
          ['DV1', 'Tài chính', 'DA3', 'Xây dựng PM tài chính', 'Hà Nội'],
          ['DV2', 'Nhân sự', 'DA1', 'Tuyển dụng', 'Cần Thơ'],
          ['DV3', 'Kinh doanh', 'DA2', 'Quảng cáo trực tuyến', 'Toàn quốc'],
          [null, null, 'DA4', 'Qui trình nghiệp vụ', 'Hà Nội']
        ],
        note: 'Giữ MỌI bộ của DUAN! DA4 chưa có đơn vị quản lý được giữ lại với cột DONVI = NULL.'
      },
      {
        id: 'full', label: 'FULL OUTER JOIN (⟗)', venn: [1, 1, 1],
        sql: '-- PostgreSQL:\nSELECT * FROM DONVI FULL JOIN DUAN ON DONVI.MaDV = DUAN.MaDV;\n-- MySQL (mô phỏng bằng UNION):\n(SELECT * FROM DONVI LEFT JOIN DUAN ON DONVI.MaDV = DUAN.MaDV)\nUNION\n(SELECT * FROM DONVI RIGHT JOIN DUAN ON DONVI.MaDV = DUAN.MaDV);',
        cols: ['MaDV', 'TenDV', 'MaDA', 'TenDA', 'DiaDiem'],
        rows: [
          ['DV1', 'Tài chính', 'DA3', 'Xây dựng PM tài chính', 'Hà Nội'],
          ['DV2', 'Nhân sự', 'DA1', 'Tuyển dụng', 'Cần Thơ'],
          ['DV3', 'Kinh doanh', 'DA2', 'Quảng cáo trực tuyến', 'Toàn quốc'],
          ['DV4', 'Quản trị', null, null, null],
          [null, null, 'DA4', 'Qui trình nghiệp vụ', 'Hà Nội']
        ],
        note: '5 bộ: giữ cả DV4 (chưa có dự án) lẫn DA4 (chưa có đơn vị).'
      },
      {
        id: 'cross', label: 'CROSS JOIN (× · 16 bộ)', venn: [1, 1, 1],
        sql: 'SELECT * FROM DONVI, DUAN;  -- 4 × 4 = 16 bộ',
        cols: ['DONVI \\ DUAN', 'DA1 (DV2)', 'DA2 (DV3)', 'DA3 (DV1)', 'DA4 (null)'],
        rows: [
          ['DV1 (Tài chính)', '(DV1, DA1)', '(DV1, DA2)', '⭐ (DV1, DA3)', '(DV1, DA4)'],
          ['DV2 (Nhân sự)', '⭐ (DV2, DA1)', '(DV2, DA2)', '(DV2, DA3)', '(DV2, DA4)'],
          ['DV3 (Kinh doanh)', '(DV3, DA1)', '⭐ (DV3, DA2)', '(DV3, DA3)', '(DV3, DA4)'],
          ['DV4 (Quản trị)', '(DV4, DA1)', '(DV4, DA2)', '(DV4, DA3)', '(DV4, DA4)']
        ],
        note: 'Tích Đề-các tạo 4 × 4 = 16 cặp; chỉ 3 ô đánh dấu ⭐ thỏa DONVI.MaDV = DUAN.MaDV (chính là INNER JOIN)!'
      }
    ];

    const pipeSteps = [
      { k: 'FROM', title: '1. FROM DUAN', desc: 'Lấy toàn bộ 4 dòng gốc của bảng DUAN (DA1 Cần Thơ, DA2 Toàn quốc, DA3 Hà Nội, DA4 Hà Nội).' },
      { k: 'WHERE', title: '2. WHERE MaDV IS NOT NULL (nếu có)', desc: 'Lọc TỪNG BỘ thô trước khi gom nhóm. Nếu không có WHERE, giữ cả 4 bộ.' },
      { k: 'GROUP BY', title: '3. GROUP BY DiaDiem', desc: 'Gom 4 dòng thành 3 cụm: [Cần Thơ: DA1], [Hà Nội: DA3, DA4], [Toàn quốc: DA2].' },
      { k: 'HAVING', title: '4. HAVING COUNT(*) > 1', desc: 'Lọc TRÊN NHÓM sau khi tính hàm tổng hợp: Cần Thơ (1 ❌), Hà Nội (2 ✅), Toàn quốc (1 ❌) ⇒ chỉ giữ nhóm Hà Nội!' },
      { k: 'SELECT', title: '5. SELECT DiaDiem, COUNT(*)', desc: 'Xuất bảng kết quả cuối cùng: 1 dòng duy nhất (Hà Nội | 2).' }
    ];

    let curJ = 'left';
    let curPipe = 0;

    const renderVenn = ([L, M, R]) => {
      const cOn = '#0e7490', cOff = '#f1f5f9';
      return `<svg viewBox="0 0 240 120" width="210" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id="clipL"><circle cx="88" cy="60" r="44"/></clipPath>
          <clipPath id="clipR"><circle cx="152" cy="60" r="44"/></clipPath>
        </defs>
        <circle cx="88" cy="60" r="44" fill="${L ? cOn : cOff}" stroke="#0f1e3d" stroke-width="2"/>
        <circle cx="152" cy="60" r="44" fill="${R ? cOn : cOff}" stroke="#0f1e3d" stroke-width="2"/>
        <circle cx="152" cy="60" r="44" clip-path="url(#clipL)" fill="${M ? '#f59e0b' : cOff}"/>
        <circle cx="88" cy="60" r="44" fill="none" stroke="#0f1e3d" stroke-width="2"/>
        <circle cx="152" cy="60" r="44" fill="none" stroke="#0f1e3d" stroke-width="2"/>
        <text x="64" y="64" fill="${L ? '#fff' : '#0f1e3d'}" font-weight="700" font-size="11" text-anchor="middle">DONVI</text>
        <text x="176" y="64" fill="${R ? '#fff' : '#0f1e3d'}" font-weight="700" font-size="11" text-anchor="middle">DUAN</text>
      </svg>`;
    };

    const render = () => {
      const j = joins.find(x => x.id === curJ);
      const p = pipeSteps[curPipe];
      el.innerHTML = `
        <h4 style="margin-top:0;">Phần A · Mô phỏng 7 loại JOIN trên DONVI &amp; DUAN</h4>
        <div class="sim-controls">
          ${joins.map(x => `<button class="sim-btn ${x.id === curJ ? 'active' : ''}" data-j="${x.id}">${x.label}</button>`).join('')}
        </div>
        <div class="sim-stage">
          <div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap;margin-bottom:12px;">
            <div style="background:#fff;border:1px solid var(--border);border-radius:10px;padding:8px 14px;">${renderVenn(j.venn)}</div>
            <div style="flex:1;min-width:260px;">
              <div class="code-block" style="margin:0 0 8px;"><pre>${j.sql}</pre></div>
              <div class="callout" style="margin:0;">${j.note}</div>
            </div>
          </div>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead><tr>${j.cols.map(c => `<th>${c}</th>`).join('')}</tr></thead>
              <tbody>${j.rows.map(r => {
                const hasNull = r.some(v => v === null);
                return `<tr class="${hasNull ? 'row-warn' : ''}">${r.map(v => `<td>${v === null ? '<span class="null-val">null</span>' : v}</td>`).join('')}</tr>`;
              }).join('')}</tbody>
            </table>
          </div>
        </div>

        <h4 style="margin-top:22px;">Phần B · Đường ống thực thi logic SQL: <code>FROM → WHERE → GROUP BY → HAVING → SELECT</code></h4>
        <div class="stepper-bar">
          ${pipeSteps.map((s, idx) => `<button class="step-chip ${idx === curPipe ? 'active' : (idx < curPipe ? 'past' : '')}" data-p="${idx}">${idx + 1}. ${s.k}</button>`).join('')}
        </div>
        <div class="callout emerald" style="margin-bottom:0;">
          <strong>${p.title}</strong><br>${p.desc}
        </div>
      `;
      el.querySelectorAll('[data-j]').forEach(b => b.addEventListener('click', () => { curJ = b.dataset.j; render(); }));
      el.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => { curPipe = Number(b.dataset.p); render(); }));
    };
    render();
  },

  // =========================================================================
  // SIM 8: Dị thường cập nhật NT2 (NHANVIEN_DONVI) & Bộ giả NT4
  // =========================================================================
  sim8(el) {
    let mode = 'raw'; // raw | ins | del | upd | fixed
    let showSpurious = true;

    const baseRows = [
      ['NV001', 'Lê Vân', '5', 'Nghiên cứu', 'NV002'],
      ['NV002', 'Trần Đức Nam', '5', 'Nghiên cứu', 'NV002'],
      ['NV010', 'Hoàng Thanh', '4', 'Hành chính', 'NV014'],
      ['NV014', 'Phạm Bằng', '4', 'Hành chính', 'NV014'],
      ['NV016', 'Nguyễn Sơn', '5', 'Nghiên cứu', 'NV002'],
      ['NV018', 'Vũ Hương Giang', '5', 'Nghiên cứu', 'NV002'],
      ['NV025', 'Trần Lê Hoa', '4', 'Hành chính', 'NV014'],
      ['NV061', 'Hoàng Giang', '1', 'Lãnh đạo', 'NV061']
    ];

    const render = () => {
      let rows = baseRows.map(r => [...r]);
      let msg = { cls: '', text: 'Bảng gộp NHANVIEN_DONVI (8 bộ, Slide 08 trang 5): thông tin phòng "5 - Nghiên cứu - NV002" bị lặp lại 4 lần! Hãy bấm các nút bên trên để tự gây ra 3 dị thường.' };

      if (mode === 'ins') {
        rows.push([null, null, '6', 'AI Lab (mới)', null]);
        msg = { cls: 'rose', text: '🚫 DỊ THƯỜNG CHÈN: Muốn thêm phòng "6 - AI Lab" chưa có nhân viên ⇒ buộc phải điền NULL cho khóa chính MaNV (VI PHẠM toàn vẹn thực thể)!' };
      } else if (mode === 'del') {
        rows = rows.filter(r => r[0] !== 'NV061');
        msg = { cls: 'rose', text: '🚫 DỊ THƯỜNG XÓA: Bạn vừa xóa nhân viên NV061 (nhân viên duy nhất phòng 1) ⇒ toàn bộ thông tin phòng "1 - Lãnh đạo" bị bốc hơi vĩnh viễn!' };
      } else if (mode === 'upd') {
        rows[0][3] = 'R&D (đã sửa)';
        msg = { cls: 'rose', text: '🚫 DỊ THƯỜNG SỬA ĐỔI: Đổi tên phòng 5 ở dòng NV001 thành "R&D", nhưng quên sửa ở NV002, NV016, NV018 ⇒ CSDL mâu thuẫn (cùng MaDV=5 mà có 2 tên khác nhau)!' };
      } else if (mode === 'fixed') {
        msg = { cls: 'emerald', text: '✅ ĐÃ GIẢI QUYẾT TRIỆT ĐỂ: Tách thành NHANVIEN(MaNV, HoTen, MaDV) và DONVI(MaDV, TenDV, MaNQL). Chèn phòng 6 không cần NV; xóa NV061 không mất phòng 1; đổi tên phòng 5 chỉ sửa đúng 1 dòng!' };
      }

      el.innerHTML = `
        <h4 style="margin-top:0;">Phần A · Thí nghiệm 3 Dị thường cập nhật trên <code>NHANVIEN_DONVI</code> (NT2)</h4>
        <div class="sim-controls">
          <button class="sim-btn ${mode === 'raw' ? 'active' : ''}" data-m="raw">📋 Bảng gộp gốc</button>
          <button class="sim-btn danger ${mode === 'ins' ? 'active' : ''}" data-m="ins">1. Gây dị thường Chèn</button>
          <button class="sim-btn danger ${mode === 'del' ? 'active' : ''}" data-m="del">2. Gây dị thường Xóa (NV061)</button>
          <button class="sim-btn danger ${mode === 'upd' ? 'active' : ''}" data-m="upd">3. Gây dị thường Sửa (Phòng 5)</button>
          <button class="sim-btn success ${mode === 'fixed' ? 'active' : ''}" data-m="fixed">✨ Tách bảng chuẩn (Hết dị thường)</button>
        </div>
        <div class="callout ${msg.cls}">${msg.text}</div>

        ${mode !== 'fixed' ? `
          <div class="data-table-wrap"><table class="data-table">
            <thead><tr><th class="pk">MaNV</th><th>Họ tên</th><th>MaDV</th><th>TenDV (lặp lại!)</th><th>MaNQL</th></tr></thead>
            <tbody>${rows.map((r, i) => {
              const isErr = (mode === 'ins' && i === rows.length - 1) || (mode === 'upd' && r[2] === '5');
              return `<tr class="${isErr ? 'row-err' : ''}">${r.map(v => `<td>${v === null ? '<span class="null-val">NULL ❌</span>' : v}</td>`).join('')}</tr>`;
            }).join('')}</tbody>
          </table></div>
        ` : `
          <div class="grid-2">
            <div>
              <h4 style="margin:4px 0;">DONVI (3 phòng gốc + 1 phòng mới — hết lặp!)</h4>
              <div class="data-table-wrap"><table class="data-table">
                <thead><tr><th class="pk">MaDV</th><th>TenDV</th><th>MaNQL</th></tr></thead>
                <tbody>
                  <tr class="row-hl"><td>1</td><td>Lãnh đạo</td><td>NV061</td></tr>
                  <tr class="row-hl"><td>4</td><td>Hành chính</td><td>NV014</td></tr>
                  <tr class="row-hl"><td>5</td><td>Nghiên cứu</td><td>NV002</td></tr>
                  <tr class="row-hl"><td>6</td><td>AI Lab (thêm thoải mái!)</td><td><span class="null-val">null</span></td></tr>
                </tbody>
              </table></div>
            </div>
            <div>
              <h4 style="margin:4px 0;">NHANVIEN (chỉ giữ FK MaDV)</h4>
              <div class="data-table-wrap"><table class="data-table">
                <thead><tr><th class="pk">MaNV</th><th>Họ tên</th><th class="fk">MaDV → DONVI</th></tr></thead>
                <tbody>${baseRows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody>
              </table></div>
            </div>
          </div>
        `}

        <h4 style="margin-top:22px;">Phần B · Thí nghiệm Bộ giả — Spurious Tuples (NT4, Slide 08 trang 7–8)</h4>
        <div class="sim-controls">
          <button class="sim-btn danger ${showSpurious ? 'active' : ''}" id="btnSpBad">❌ Nối sai trên DiadiemDA (Sinh 2 bộ giả!)</button>
          <button class="sim-btn success ${!showSpurious ? 'active' : ''}" id="btnSpGood">✅ Nối chuẩn trên PK/FK MaNV (0 bộ giả)</button>
        </div>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>DiadiemDA</th><th>MaNV</th><th>MaDA</th><th>Sogio</th><th>TenDA</th><th>Ten</th><th>Đánh giá sự thật</th></tr></thead>
            <tbody>
              <tr><td>Bắc Ninh</td><td>NV016</td><td>3</td><td>40</td><td>DA03</td><td>Sơn</td><td>✅ Đúng</td></tr>
              <tr><td>Hà Nội</td><td>NV001</td><td>1</td><td>32</td><td>DA01</td><td>Vân</td><td>✅ Đúng</td></tr>
              ${showSpurious ? `
                <tr class="row-err"><td>Hà Nội</td><td>NV001</td><td>1</td><td>32</td><td>DA01</td><td>Giang</td><td>🚫 BỘ GIẢ (NV001 tên Vân, không phải Giang!)</td></tr>
                <tr class="row-err"><td>Hà Nội</td><td>NV018</td><td>1</td><td>20</td><td>DA01</td><td>Vân</td><td>🚫 BỘ GIẢ (NV018 tên Giang, không phải Vân!)</td></tr>
              ` : ''}
              <tr><td>Hà Nội</td><td>NV018</td><td>1</td><td>20</td><td>DA01</td><td>Giang</td><td>✅ Đúng</td></tr>
              <tr><td>Nam Định</td><td>NV001</td><td>2</td><td>7</td><td>DA02</td><td>Vân</td><td>✅ Đúng</td></tr>
            </tbody>
          </table>
        </div>
      `;
      el.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { mode = b.dataset.m; render(); }));
      el.querySelector('#btnSpBad').addEventListener('click', () => { showSpurious = true; render(); });
      el.querySelector('#btnSpGood').addEventListener('click', () => { showSpurious = false; render(); });
    };
    render();
  }
};
