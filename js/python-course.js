window.courseLearning = {
    id: "university-michigan-python-everybody",
    title: "Lập trình Python cho mọi người",
    provider: "University of Michigan",
    modules: [
        {
            id: "week-1",
            vietnameseTitle: "Tuần 1: Làm quen với Python và tư duy lập trình",
            lessons: [
                {
                    id: "1-1",
                    title: "Biến và các kiểu dữ liệu cơ bản",
                    duration: "12 phút",
                    content: `
                        <div class="lesson-callout"><strong>Lộ trình học:</strong> Dành cho người mới bắt đầu, sinh viên hoặc người chuyển ngành. Học trong 5 tuần, khoảng 4–6 giờ mỗi tuần. Chuẩn bị Python 3.x và VS Code hoặc Jupyter Notebook.</div>
                        <p class="lesson-lead">Biến là tên dùng để tham chiếu đến một giá trị. Python tự nhận diện kiểu dữ liệu từ giá trị được gán nên bạn không cần khai báo kiểu trước.</p>
                        <div class="lesson-table-wrap"><table class="lesson-table">
                            <thead><tr><th>Kiểu</th><th>Ví dụ</th><th>Công dụng</th></tr></thead>
                            <tbody>
                                <tr><th>int</th><td><code>so_gio_lam = 40</code></td><td>Số lượng, tuổi, chỉ số nguyên</td></tr>
                                <tr><th>float</th><td><code>luong_gio = 45.5</code></td><td>Tiền lương, điểm trung bình, tỷ lệ</td></tr>
                                <tr><th>str</th><td><code>ho_ten = "Minh"</code></td><td>Tên và dữ liệu văn bản</td></tr>
                                <tr><th>bool</th><td><code>da_nop_bai = True</code></td><td>Trạng thái đúng hoặc sai</td></tr>
                            </tbody>
                        </table></div>
                        <h2>Xem kiểu dữ liệu với type()</h2>
                        <pre><code>ho_ten = "Nguyễn An"
so_gio_lam = 38
luong_moi_gio = 55.0
da_nop_bai = True
print(type(ho_ten), type(so_gio_lam))
print(type(luong_moi_gio), type(da_nop_bai))</code></pre>
                        <div class="lesson-callout"><strong>Thử ngay:</strong> Thay từng giá trị bằng một giá trị khác rồi quan sát kết quả của <code>type()</code>.</div>`,
                    quiz: {
                        question: "Kiểu dữ liệu nào phù hợp để lưu trạng thái đúng hoặc sai?",
                        options: ["str", "bool", "float"],
                        answer: 1,
                        explanation: "bool biểu diễn hai giá trị logic True và False."
                    }
                },
                {
                    id: "1-2",
                    title: "Toán tử số học và quy tắc ưu tiên",
                    duration: "12 phút",
                    content: `
                        <p class="lesson-lead">Python hỗ trợ các phép toán cơ bản cùng một số toán tử hữu ích khi chia nhóm, đổi đơn vị và tính lũy thừa.</p>
                        <ul class="concept-list">
                            <li><strong><code>//</code>:</strong> Chia lấy phần nguyên, ví dụ <code>17 // 5</code> cho kết quả <code>3</code>.</li>
                            <li><strong><code>%</code>:</strong> Chia lấy phần dư, ví dụ <code>17 % 5</code> cho kết quả <code>2</code>.</li>
                            <li><strong><code>**</code>:</strong> Lũy thừa, ví dụ <code>2 ** 3</code> bằng <code>8</code>.</li>
                            <li><strong><code>/</code>:</strong> Phép chia trong Python 3 trả về số thực, ví dụ <code>10 / 2</code> cho <code>5.0</code>.</li>
                        </ul>
                        <h2>Đổi phút thành giờ và phút</h2>
                        <pre><code>tong_phut = 135
so_gio = tong_phut // 60
phut_du = tong_phut % 60
print(so_gio, "giờ", phut_du, "phút")</code></pre>
                        <p>Dùng ngoặc để làm rõ thứ tự phép tính và kiểm tra kết quả với một giá trị nhỏ bạn có thể tính nhẩm.</p>`,
                    quiz: {
                        question: "Với n = 17, cặp biểu thức n // 5 và n % 5 lần lượt cho kết quả nào?",
                        options: ["3 và 2", "2 và 3", "3.4 và 0"],
                        answer: 0,
                        explanation: "17 chia lấy phần nguyên cho 3 và phần dư là 2."
                    }
                },
                {
                    id: "1-3",
                    title: "Nhập xuất dữ liệu và f-string",
                    duration: "14 phút",
                    content: `
                        <p class="lesson-lead"><code>input()</code> nhận nội dung do người dùng nhập và luôn trả về chuỗi. Hãy chuyển kiểu dữ liệu trước khi thực hiện phép tính số học.</p>
                        <h2>Chào hỏi và tính tuổi ước tính</h2>
                        <pre><code>ten = input("Nhập tên của bạn: ")
nam_sinh = int(input("Nhập năm sinh: "))
tuoi = 2026 - nam_sinh
print(f"Chào {ten}, bạn khoảng {tuoi} tuổi.")</code></pre>
                        <p><code>print()</code> hiển thị kết quả. f-string đặt biến hoặc biểu thức trong cặp ngoặc nhọn để tạo chuỗi dễ đọc.</p>
                        <div class="lesson-callout"><strong>Lưu ý:</strong> Nếu chuyển một chuỗi không phải số bằng <code>int()</code>, Python sẽ phát sinh <code>ValueError</code>. Bạn sẽ học cách xử lý lỗi ở Tuần 2.</div>`,
                    quiz: {
                        question: "Giá trị trả về trực tiếp từ input() có kiểu gì?",
                        options: ["int", "str", "Tự động theo nội dung nhập"],
                        answer: 1,
                        explanation: "input() luôn trả về str; cần dùng int() hoặc float() nếu cần tính toán."
                    }
                },
                {
                    id: "1-4",
                    title: "PEP 8 và phòng thực hành tuần 1",
                    duration: "20 phút",
                    content: `
                        <p class="lesson-lead">Code tốt cần dễ đọc và dễ sửa. Hãy dùng tên biến mô tả ý nghĩa, viết tên biến bằng chữ thường nối dấu gạch dưới và thụt lề nhất quán bằng bốn dấu cách.</p>
                        <h2>Bài thực hành: tính lương theo giờ</h2>
                        <p>Nhập tên nhân viên, số giờ làm trong tuần và lương mỗi giờ. Chuyển số giờ và tiền lương sang <code>float</code>, tính tổng lương rồi in kết quả rõ ràng.</p>
                        <pre><code>ten = input("Tên nhân viên: ")
so_gio = float(input("Số giờ làm: "))
luong_gio = float(input("Lương mỗi giờ: "))
tong_luong = so_gio * luong_gio
print(f"{ten} nhận {tong_luong:.1f} đồng")</code></pre>
                        <h2>Thử thách đổi đơn vị</h2>
                        <ul><li>Celsius sang Fahrenheit: <code>F = C * (9 / 5) + 32</code>. Với 0°C kết quả là 32°F; 100°C là 212°F.</li><li>Nâng cao: đổi 3665 giây thành giờ, phút, giây bằng <code>//</code> và <code>%</code>.</li></ul>
                        <div class="lesson-callout"><strong>Kiểm thử:</strong> 40 giờ với mức 50000 đồng/giờ cho tổng lương 2000000 đồng.</div>`,
                    quiz: {
                        question: "Trong phép tính tổng lương, vì sao cần chuyển số giờ nhập từ input() sang float?",
                        options: ["Để cho phép tính toán số học với dữ liệu nhập dạng chuỗi", "Để in chữ hoa", "Để làm chương trình tự chạy nhanh hơn"],
                        answer: 0,
                        explanation: "input() trả về chuỗi, vì vậy phải chuyển thành kiểu số trước khi nhân."
                    }
                }
            ]
        },
        {
            id: "week-2",
            vietnameseTitle: "Tuần 2: Cấu trúc rẽ nhánh và vòng lặp",
            lessons: [
                {
                    id: "2-1",
                    title: "Điều kiện if, elif, else và toán tử logic",
                    duration: "14 phút",
                    content: `
                        <p class="lesson-lead">Câu lệnh điều kiện cho phép chương trình chọn hành động dựa trên biểu thức đúng hoặc sai.</p>
                        <ul class="concept-list">
                            <li>Toán tử so sánh: <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code>.</li>
                            <li><code>and</code> yêu cầu cả hai điều kiện đúng; <code>or</code> yêu cầu ít nhất một điều kiện đúng; <code>not</code> đảo giá trị logic.</li>
                            <li>Khối lệnh bên trong <code>if</code>, <code>elif</code>, <code>else</code> phải được thụt lề nhất quán.</li>
                        </ul>
                        <pre><code>diem = float(input("Điểm trung bình 0-10: "))
if diem &lt; 0 or diem &gt; 10:
    print("Điểm không hợp lệ")
elif diem &gt;= 8.5:
    print("Giỏi")
elif diem &gt;= 6.5:
    print("Khá")
elif diem &gt;= 5:
    print("Trung bình")
else:
    print("Yếu")</code></pre>
                        <div class="lesson-callout"><strong>Phân biệt:</strong> <code>=</code> gán giá trị; <code>==</code> so sánh hai giá trị.</div>`,
                    quiz: {
                        question: "Biểu thức nào kiểm tra điểm nằm ngoài khoảng từ 0 đến 10?",
                        options: ["diem &lt; 0 or diem &gt; 10", "diem &gt; 0 and diem &gt; 10", "diem == 0 and diem == 10"],
                        answer: 0,
                        explanation: "Điểm nằm ngoài khoảng nếu nhỏ hơn 0 hoặc lớn hơn 10."
                    }
                },
                {
                    id: "2-2",
                    title: "Vòng lặp for, range() và biến tích lũy",
                    duration: "12 phút",
                    content: `
                        <p class="lesson-lead">Dùng <code>for</code> khi biết số lần lặp hoặc muốn đi qua từng phần tử. <code>range(n)</code> tạo các số từ 0 đến n - 1; dạng <code>range(start, stop, step)</code> dừng trước stop.</p>
                        <h2>Tính tổng số chẵn từ 1 đến N</h2>
                        <pre><code>n = int(input("Nhập N: "))
tong_chan = 0
for so in range(1, n + 1):
    if so % 2 == 0:
        tong_chan += so
print("Tổng số chẵn:", tong_chan)</code></pre>
                        <p>Biến tích lũy phải được khởi tạo trước vòng lặp; sau mỗi bước, cập nhật biến để giữ kết quả trung gian.</p>`,
                    quiz: {
                        question: "range(2, 8, 2) tạo ra dãy nào?",
                        options: ["2, 4, 6", "2, 4, 6, 8", "0, 2, 4, 6, 8"],
                        answer: 0,
                        explanation: "range bắt đầu từ 2, tăng 2 và dừng trước 8."
                    }
                },
                {
                    id: "2-3",
                    title: "Vòng lặp while, break và continue",
                    duration: "12 phút",
                    content: `
                        <p class="lesson-lead"><code>while</code> lặp khi điều kiện còn đúng, phù hợp với luồng chưa biết trước số lần lặp. Luôn thiết kế điều kiện dừng để tránh vòng lặp vô hạn.</p>
                        <ul class="concept-list">
                            <li><code>break</code> thoát khỏi vòng lặp gần nhất.</li>
                            <li><code>continue</code> bỏ qua phần còn lại của lượt hiện tại và chuyển sang lượt kế tiếp.</li>
                        </ul>
                        <h2>Giới hạn số lần nhập mật khẩu</h2>
                        <pre><code>mat_khau_dung = "python2026"
so_lan_thu = 0
while so_lan_thu &lt; 3:
    nhap = input("Mật khẩu: ")
    so_lan_thu += 1
    if nhap == mat_khau_dung:
        print("Đăng nhập thành công")
        break
    print("Sai mật khẩu")</code></pre>
                        <p>Trong chương trình thực tế, không lưu mật khẩu rõ trong mã nguồn. Ví dụ này chỉ minh họa điều khiển vòng lặp.</p>`,
                    quiz: {
                        question: "Câu lệnh nào bỏ qua phần còn lại của lượt lặp hiện tại nhưng vẫn tiếp tục vòng lặp?",
                        options: ["break", "continue", "return"],
                        answer: 1,
                        explanation: "continue chuyển sang lượt lặp kế tiếp; break thoát khỏi vòng lặp."
                    }
                },
                {
                    id: "2-4",
                    title: "try/except và thực hành điều kiện, vòng lặp",
                    duration: "20 phút",
                    content: `
                        <p class="lesson-lead">Dùng <code>try/except</code> để xử lý dữ liệu nhập không đúng định dạng và hướng dẫn người dùng thử lại thay vì dừng chương trình đột ngột.</p>
                        <pre><code>while True:
    try:
        tuoi = int(input("Nhập tuổi lớn hơn 0: "))
        if tuoi &gt; 0:
            break
        print("Tuổi phải lớn hơn 0")
    except ValueError:
        print("Hãy nhập một số nguyên hợp lệ")</code></pre>
                        <h2>Bài tập thực hành</h2>
                        <ul><li><strong>Đoán số:</strong> cho người dùng đoán số 42; gợi ý cao hơn/thấp hơn, đếm số lần đoán và bắt lỗi khi nhập không phải số.</li><li><strong>Tiền điện:</strong> 50 kWh đầu giá 1800 đồng/kWh, 50 kWh tiếp theo 2100 đồng/kWh, phần trên 100 kWh giá 2600 đồng/kWh. Tính theo từng bậc.</li><li><strong>Nâng cao:</strong> nhập số nguyên đến khi gặp 0; đếm số dương, số âm và tổng các số chia hết cho 3.</li></ul>
                        <div class="lesson-callout"><strong>Test case tiền điện:</strong> 120 kWh = 50 × 1800 + 50 × 2100 + 20 × 2600 = 247000 đồng.</div>`,
                    quiz: {
                        question: "Khi int(input()) nhận chuỗi abc, ngoại lệ nào được phát sinh?",
                        options: ["ValueError", "KeyError", "FileNotFoundError"],
                        answer: 0,
                        explanation: "Chuỗi không biểu diễn số nguyên gây ValueError khi chuyển bằng int()."
                    }
                }
            ]
        },
        {
            id: "week-3",
            vietnameseTitle: "Tuần 3: Hàm và cấu trúc dữ liệu nền tảng",
            lessons: [
                {
                    id: "3-1",
                    title: "Định nghĩa hàm, tham số và return",
                    duration: "14 phút",
                    content: `
                        <p class="lesson-lead">Hàm gom một nhiệm vụ thành khối có tên để tái sử dụng, kiểm thử và bảo trì. Khai báo bằng <code>def</code>, truyền dữ liệu qua tham số và trả kết quả bằng <code>return</code>.</p>
                        <pre><code>def tinh_diem_tb(toan, ly, hoa):
    return (toan + ly + hoa) / 3

def xep_loai(diem_tb, diem_chuan=5.0):
    if diem_tb &gt;= 8.5:
        return "Giỏi"
    if diem_tb &gt;= diem_chuan:
        return "Đạt"
    return "Chưa đạt"

tb = tinh_diem_tb(8.0, 7.5, 9.0)
print(tb, xep_loai(tb))</code></pre>
                        <div class="lesson-callout"><strong>return khác print:</strong> return gửi giá trị về nơi gọi để tiếp tục xử lý; print chỉ hiển thị. Hàm không có return trả về None.</div>`,
                    quiz: {
                        question: "Nếu một hàm không có câu lệnh return, giá trị trả về mặc định là gì?",
                        options: ["0", "None", "Chuỗi rỗng"],
                        answer: 1,
                        explanation: "Python trả về None nếu hàm kết thúc mà không có return."
                    }
                },
                {
                    id: "3-2",
                    title: "Chuỗi và danh sách",
                    duration: "14 phút",
                    content: `
                        <p class="lesson-lead">Chuỗi là dãy ký tự bất biến có chỉ mục bắt đầu từ 0. Danh sách là tập hợp có thứ tự và có thể thay đổi.</p>
                        <ul class="concept-list">
                            <li>Chuỗi: dùng slicing, <code>.strip()</code>, <code>.lower()</code>, <code>.split()</code> và <code>.replace()</code>. Các phương thức tạo chuỗi mới.</li>
                            <li>Danh sách: <code>.append(x)</code> thêm cuối, <code>.insert(i, x)</code> chèn, <code>.pop()</code> lấy/xóa phần tử cuối, <code>.remove(x)</code> xóa theo giá trị.</li>
                            <li><code>len(ds)</code> trả độ dài; <code>enumerate(ds)</code> duyệt cả chỉ mục và giá trị.</li>
                        </ul>
                        <pre><code>du_lieu = " An: 8.5 , Binh: 4.0 "
cac_muc = [muc.strip() for muc in du_lieu.split(",")]
diem_dat = []
for muc in cac_muc:
    ten, diem = muc.split(":")
    if float(diem.strip()) &gt;= 5:
        diem_dat.append(ten.strip().capitalize())
print(diem_dat)</code></pre>
                        <p>Hãy kiểm tra dữ liệu trước khi tách chuỗi nếu định dạng đầu vào có thể không đồng nhất.</p>`,
                    quiz: {
                        question: "Đặc điểm nào đúng về list trong Python?",
                        options: ["Có thứ tự và có thể thay đổi", "Không có thứ tự và bất biến", "Chỉ chứa được số nguyên"],
                        answer: 0,
                        explanation: "List có thứ tự và có thể thêm, xóa hoặc sửa phần tử."
                    }
                },
                {
                    id: "3-3",
                    title: "Tuple và dictionary",
                    duration: "12 phút",
                    content: `
                        <p class="lesson-lead">Chọn cấu trúc dữ liệu theo cách bạn cần truy cập và cập nhật thông tin.</p>
                        <ul class="concept-list">
                            <li><strong>tuple:</strong> có thứ tự, không thể thay đổi sau khi tạo; phù hợp nhóm giá trị cố định.</li>
                            <li><strong>dict:</strong> ánh xạ khóa sang giá trị; tra cứu theo khóa. <code>.get(khoa, mac_dinh)</code> tránh KeyError khi khóa không có.</li>
                        </ul>
                        <pre><code>bang_diem = {
    "Minh": [8.0, 8.5, 9.0],
    "Lan": [7.0, 7.5, 8.0],
}
bang_diem["Khoa"] = [6.0, 6.5, 5.5]
for ten, ds_diem in bang_diem.items():
    trung_binh = sum(ds_diem) / len(ds_diem)
    print(ten, round(trung_binh, 2))
print(bang_diem.get("Huy", "Chưa có dữ liệu"))</code></pre>
                        <p>Dictionary rất phù hợp để lưu hồ sơ có tên trường rõ ràng như ngày, danh mục và số tiền.</p>`,
                    quiz: {
                        question: "Cấu trúc nào có thứ tự nhưng không thể thay đổi sau khi khởi tạo?",
                        options: ["list", "tuple", "dict"],
                        answer: 1,
                        explanation: "tuple có thứ tự và bất biến."
                    }
                },
                {
                    id: "3-4",
                    title: "Phòng thực hành hàm và cấu trúc dữ liệu",
                    duration: "22 phút",
                    content: `
                        <p class="lesson-lead">Tách chương trình thành hàm nhỏ giúp tái sử dụng logic và dễ kiểm thử từng phần.</p>
                        <h2>Bài 1: Bộ hàm thống kê</h2>
                        <p>Viết <code>tim_max_min(ds)</code> trả tuple lớn nhất/nhỏ nhất hoặc None nếu danh sách rỗng; <code>tinh_trung_binh(ds)</code> trả 0.0 nếu rỗng; <code>loc_so_chan(ds)</code> trả danh sách số chẵn.</p>
                        <div class="lesson-callout"><strong>Test case:</strong> Với [12, 5, 8, 21, 4], max = 21, min = 4, trung bình = 10.0, số chẵn = [12, 8, 4].</div>
                        <h2>Bài 2: Quản lý danh bạ bằng dict</h2>
                        <p>Tạo menu thêm/cập nhật liên hệ, tìm bằng <code>.get()</code>, xóa nếu tồn tại, liệt kê và thoát. Lưu số điện thoại dưới dạng chuỗi để giữ số 0 ở đầu.</p>
                        <h2>Bài nâng cao: Đếm từ</h2>
                        <p>Viết hàm chuyển văn bản thành chữ thường, loại bỏ dấu câu cơ bản, tách từ và đếm tần suất trong dict bằng <code>dem.get(tu, 0) + 1</code>.</p>`,
                    quiz: {
                        question: "Dùng diem.get(\"Khoa\", 0.0) khi khóa Khoa không tồn tại sẽ làm gì?",
                        options: ["Trả về 0.0 mà không thêm khóa", "Phát sinh KeyError", "Tự thêm khóa Khoa vào dict"],
                        answer: 0,
                        explanation: "get trả giá trị mặc định nếu thiếu khóa và không sửa dict."
                    }
                }
            ]
        },
        {
            id: "week-4",
            vietnameseTitle: "Tuần 4: Tệp tin và dữ liệu có cấu trúc",
            lessons: [
                {
                    id: "4-1",
                    title: "Đọc và ghi tệp văn bản an toàn",
                    duration: "13 phút",
                    content: `
                        <p class="lesson-lead">Dùng <code>with open(...)</code> để tệp tự đóng khi kết thúc khối lệnh, kể cả khi có lỗi.</p>
                        <ul class="concept-list">
                            <li><code>"r"</code> đọc; báo lỗi nếu tệp không tồn tại.</li>
                            <li><code>"w"</code> ghi mới và ghi đè nội dung cũ.</li>
                            <li><code>"a"</code> ghi nối tiếp vào cuối tệp.</li>
                            <li>Chỉ định <code>encoding="utf-8"</code> để xử lý tiếng Việt.</li>
                        </ul>
                        <pre><code>ten_tep = "nhat_ky.txt"
with open(ten_tep, "w", encoding="utf-8") as tep:
    tep.write("Buổi 1: biến và kiểu dữ liệu\\n")
with open(ten_tep, "a", encoding="utf-8") as tep:
    tep.write("Buổi 2: điều kiện và vòng lặp\\n")
with open(ten_tep, "r", encoding="utf-8") as tep:
    for so_dong, dong in enumerate(tep, start=1):
        print(so_dong, dong.strip())</code></pre>
                        <p>Khi đọc tệp có thể không tồn tại, bắt <code>FileNotFoundError</code> và đưa ra hướng dẫn phù hợp.</p>`,
                    quiz: {
                        question: "Chế độ mở tệp nào sẽ xóa nội dung cũ nếu tệp đã tồn tại?",
                        options: ["r", "w", "a"],
                        answer: 1,
                        explanation: "Chế độ w tạo tệp hoặc ghi đè nội dung hiện có."
                    }
                },
                {
                    id: "4-2",
                    title: "Làm việc với tệp CSV",
                    duration: "13 phút",
                    content: `
                        <p class="lesson-lead">CSV lưu dữ liệu dạng bảng. Dùng mô-đun <code>csv</code> thay vì tự tách bằng dấu phẩy để xử lý đúng trường có dấu phẩy hoặc dấu ngoặc kép.</p>
                        <ul class="concept-list">
                            <li><code>csv.DictReader(tep)</code> tạo dict cho từng hàng theo tên cột.</li>
                            <li><code>csv.DictWriter(tep, fieldnames=cac_cot)</code> ghi các dict; gọi <code>writeheader()</code> trước dữ liệu.</li>
                            <li>Khi mở CSV để ghi hoặc đọc, dùng <code>newline=""</code>; với tiếng Việt dùng UTF-8.</li>
                        </ul>
                        <pre><code>import csv
cac_cot = ["ngay", "danh_muc", "so_tien"]
with open("chi_tieu.csv", "w", newline="", encoding="utf-8") as tep:
    ghi = csv.DictWriter(tep, fieldnames=cac_cot)
    ghi.writeheader()
    ghi.writerow({"ngay": "2026-11-01", "danh_muc": "Ăn uống", "so_tien": 65000})</code></pre>
                        <p>Khi đọc, CSV thường trả giá trị dưới dạng chuỗi; hãy chuyển sang kiểu số trước khi tính tổng.</p>`,
                    quiz: {
                        question: "Tham số nào được khuyến nghị khi mở tệp CSV trong Python?",
                        options: ["newline=\"\"", "encoding=\"ascii\"", "mode=\"a\" cho mọi lần đọc"],
                        answer: 0,
                        explanation: "newline=\"\" giúp mô-đun csv quản lý xuống dòng chính xác."
                    }
                },
                {
                    id: "4-3",
                    title: "Lưu trữ dữ liệu JSON",
                    duration: "13 phút",
                    content: `
                        <p class="lesson-lead">JSON là định dạng phổ biến để lưu cấu hình và dữ liệu lồng nhau. Python chuyển đổi list/dict sang JSON và đọc JSON trở lại thành cấu trúc dữ liệu tương ứng.</p>
                        <ul class="concept-list">
                            <li><code>json.dump(obj, tep, indent=2, ensure_ascii=False)</code> ghi JSON dễ đọc, giữ nguyên tiếng Việt.</li>
                            <li><code>json.load(tep)</code> đọc dữ liệu từ tệp JSON.</li>
                            <li>Dùng <code>with open(..., encoding="utf-8")</code> cho cả lúc đọc và ghi.</li>
                        </ul>
                        <pre><code>import json
ho_so = {"khoa_hoc": "Lập trình Python", "tuan": 4}
with open("ho_so.json", "w", encoding="utf-8") as tep:
    json.dump(ho_so, tep, indent=2, ensure_ascii=False)
with open("ho_so.json", "r", encoding="utf-8") as tep:
    du_lieu = json.load(tep)
print(du_lieu["khoa_hoc"])</code></pre>
                        <div class="lesson-callout"><strong>Ghi nhớ:</strong> Nếu JSON bị hỏng, <code>json.load()</code> có thể phát sinh <code>json.JSONDecodeError</code>.</div>`,
                    quiz: {
                        question: "Tham số nào giữ nguyên ký tự tiếng Việt khi xuất JSON?",
                        options: ["ensure_ascii=False", "ensure_ascii=True", "newline=\"\""],
                        answer: 0,
                        explanation: "ensure_ascii=False ngăn ký tự tiếng Việt bị chuyển thành chuỗi escape."
                    }
                },
                {
                    id: "4-4",
                    title: "Phòng thực hành CSV, JSON và tệp",
                    duration: "24 phút",
                    content: `
                        <p class="lesson-lead">Kết hợp kiến thức tệp văn bản, CSV và JSON để xây dựng các quy trình xử lý dữ liệu có thể chạy lại.</p>
                        <h2>Bài 1: Báo cáo điểm từ CSV sang JSON</h2>
                        <p>Đọc cột chuyên cần, giữa kỳ và cuối kỳ; tính <code>0.1 × chuyên cần + 0.3 × giữa kỳ + 0.6 × cuối kỳ</code>, làm tròn hai chữ số và xuất xếp loại Đạt nếu điểm từ 5.0.</p>
                        <div class="lesson-callout"><strong>Test case:</strong> Điểm 10, 7, 8 cho kết quả 7.9 và xếp loại Đạt.</div>
                        <h2>Bài 2: Nhật ký ghi chú JSON</h2>
                        <p>Khởi tạo danh sách rỗng nếu tệp chưa có; tạo menu thêm, xem, tìm theo từ khóa và thoát. Tách riêng hàm tải và lưu ghi chú.</p>
                        <h2>Bài nâng cao: phân tích log</h2>
                        <p>Đọc từng dòng log, đếm các mức INFO, WARNING, ERROR rồi xuất bảng <code>muc_log, so_luong</code> ra CSV.</p>
                        <p>Kiểm tra trường hợp tệp không tồn tại, dữ liệu thiếu cột, số không hợp lệ và lỗi mã hóa.</p>`,
                    quiz: {
                        question: "Vì sao nên dùng with open(...) thay cho tự gọi open() rồi nhớ close()?",
                        options: ["Tệp tự đóng khi ra khỏi khối, kể cả khi có lỗi", "Tự động sửa dữ liệu sai", "Không cần chỉ định đường dẫn tệp"],
                        answer: 0,
                        explanation: "with quản lý tài nguyên và đảm bảo tệp được đóng khi kết thúc khối."
                    }
                }
            ]
        },
        {
            id: "week-5",
            vietnameseTitle: "Tuần 5: Dự án cuối khóa và kiểm tra tổng kết",
            lessons: [
                {
                    id: "5-1",
                    title: "Capstone: thiết kế ứng dụng quản lý chi tiêu",
                    duration: "15 phút",
                    content: `
                        <p class="lesson-lead">Dự án cuối khóa là ứng dụng Quản lý chi tiêu cá nhân chạy trên dòng lệnh (CLI), lưu dữ liệu bền vững bằng JSON và có thể xuất báo cáo CSV.</p>
                        <h2>Yêu cầu MVP</h2>
                        <ul>
                            <li>Đọc <code>chi_tieu.json</code> khi khởi động; nếu chưa tồn tại, dùng danh sách rỗng.</li>
                            <li>Thêm khoản thu hoặc chi với loại, số tiền dương, danh mục, ngày YYYY-MM-DD và ghi chú.</li>
                            <li>Xem giao dịch, lọc theo tháng hoặc loại, xóa theo ID sau xác nhận.</li>
                            <li>Báo cáo tổng thu, tổng chi, số dư và tổng chi theo danh mục.</li>
                        </ul>
                        <h2>Tổ chức tệp</h2>
                        <pre><code>quan_ly_chi_tieu/
    main.py       # Menu CLI và điều phối
    storage.py    # Đọc/ghi JSON và xuất CSV
    finance.py    # Thêm, xóa, lọc và báo cáo
    chi_tieu.json # Dữ liệu được tạo khi chạy</code></pre>
                        <p>Mỗi giao dịch có thể gồm ID, loại, số tiền, danh mục, ngày và ghi chú. Giữ các trách nhiệm giao diện, nghiệp vụ và lưu trữ tách biệt.</p>`,
                    quiz: {
                        question: "Tệp nào nên chịu trách nhiệm đọc/ghi JSON và xuất CSV theo cấu trúc đề xuất?",
                        options: ["main.py", "storage.py", "finance.py"],
                        answer: 1,
                        explanation: "storage.py tập trung thao tác lưu trữ; finance.py xử lý nghiệp vụ và main.py điều phối CLI."
                    }
                },
                {
                    id: "5-2",
                    title: "Giai đoạn 1: đọc và lưu dữ liệu JSON",
                    duration: "16 phút",
                    content: `
                        <p class="lesson-lead">Tầng lưu trữ cần cung cấp hàm tải và lưu có giao diện rõ ràng để phần nghiệp vụ không phải lặp lại thao tác tệp.</p>
                        <h2>Tải an toàn khi tệp chưa tồn tại</h2>
                        <pre><code>import json

def tai_du_lieu(duong_dan):
    try:
        with open(duong_dan, "r", encoding="utf-8") as tep:
            return json.load(tep)
    except FileNotFoundError:
        return []

def luu_du_lieu(duong_dan, giao_dich):
    with open(duong_dan, "w", encoding="utf-8") as tep:
        json.dump(giao_dich, tep, indent=2, ensure_ascii=False)</code></pre>
                        <p>Trong phiên bản hoàn chỉnh, xử lý JSON hỏng riêng bằng <code>json.JSONDecodeError</code> và thông báo rõ, thay vì âm thầm bỏ dữ liệu.</p>
                        <div class="lesson-callout"><strong>Tiêu chí hoàn thành:</strong> Ứng dụng khởi động bình thường khi chưa có tệp và đọc lại được dữ liệu sau khi lưu.</div>`,
                    quiz: {
                        question: "Khi chưa có tệp chi_tieu.json, dữ liệu ban đầu an toàn theo yêu cầu là gì?",
                        options: ["Danh sách rỗng", "Một giao dịch giả", "Dừng ứng dụng ngay"],
                        answer: 0,
                        explanation: "Tệp chưa tồn tại thì khởi tạo danh sách rỗng để chương trình vẫn chạy."
                    }
                },
                {
                    id: "5-3",
                    title: "Giai đoạn 2 và 3: giao dịch, lọc và báo cáo",
                    duration: "18 phút",
                    content: `
                        <p class="lesson-lead">Nghiệp vụ nên được đặt trong hàm để kiểm tra dữ liệu một lần và dùng lại từ các lựa chọn menu khác nhau.</p>
                        <h2>Luồng thêm giao dịch</h2>
                        <ol class="step-list">
                            <li>Nhận loại thu/chi, số tiền, danh mục, ngày và ghi chú từ giao diện.</li>
                            <li>Kiểm tra loại hợp lệ, số tiền là số dương và ngày đúng định dạng.</li>
                            <li>Sinh ID mới, tạo dict giao dịch rồi thêm vào danh sách.</li>
                            <li>Gọi hàm lưu dữ liệu và báo kết quả cho người dùng.</li>
                        </ol>
                        <h2>Lọc và tính báo cáo</h2>
                        <p>Lọc theo tháng YYYY-MM hoặc loại thu/chi. Tính tổng thu, tổng chi, số dư = tổng thu - tổng chi và gộp chi tiêu theo danh mục.</p>
                        <h2>Xóa có xác nhận</h2>
                        <p>Tìm giao dịch bằng ID, hỏi xác nhận trước khi xóa, sau đó lưu lại danh sách. Nếu ID không tồn tại, hiển thị thông báo thay vì sửa nhầm dữ liệu.</p>
                        <div class="lesson-callout"><strong>Test case báo cáo:</strong> Thu 1000000, chi 250000 và 150000 thì tổng chi 400000, số dư 600000.</div>`,
                    quiz: {
                        question: "Với tổng thu 1000000 và tổng chi 400000, số dư được tính thế nào?",
                        options: ["Tổng thu trừ tổng chi = 600000", "Tổng thu cộng tổng chi = 1400000", "Tổng chi trừ tổng thu = -600000"],
                        answer: 0,
                        explanation: "Số dư theo yêu cầu là tổng thu - tổng chi."
                    }
                },
                {
                    id: "5-4",
                    title: "Giai đoạn 4 và 5: menu, lỗi và kiểm thử",
                    duration: "18 phút",
                    content: `
                        <p class="lesson-lead">Menu CLI là tầng giao tiếp: nhận lựa chọn, gọi hàm nghiệp vụ và hiển thị kết quả. Không đặt toàn bộ xử lý dữ liệu trong một khối lệnh dài.</p>
                        <h2>Xử lý lỗi nhập liệu</h2>
                        <ul>
                            <li>Bắt <code>ValueError</code> khi chuyển số tiền; yêu cầu nhập lại nếu không phải số dương.</li>
                            <li>Kiểm tra ngày có thật theo định dạng YYYY-MM-DD.</li>
                            <li>Kiểm tra lựa chọn menu và ID trước khi gọi nghiệp vụ.</li>
                            <li>Xử lý JSON hỏng có thông báo rõ; không ghi đè dữ liệu cũ một cách bất ngờ.</li>
                        </ul>
                        <h2>Checklist kiểm thử</h2>
                        <ol class="step-list">
                            <li>Chạy lần đầu khi chưa có tệp: chương trình vẫn khởi động.</li>
                            <li>Nhập abc hoặc -20000 ở mục số tiền: thông báo lỗi thân thiện và yêu cầu nhập lại.</li>
                            <li>Thêm thu 1000000 và hai khoản chi 250000, 150000: số dư phải là 600000.</li>
                            <li>Thoát và mở lại: giao dịch vừa thêm vẫn còn.</li>
                        </ol>
                        <p>Nâng cao: xuất giao dịch đã lọc hoặc tổng theo danh mục ra <code>bao_cao.csv</code> bằng <code>csv.DictWriter</code>.</p>`,
                    quiz: {
                        question: "Mục đích chính của việc tách giao diện CLI, nghiệp vụ và lưu trữ là gì?",
                        options: ["Tránh lặp logic và giúp dễ kiểm thử, bảo trì", "Bắt buộc phải có ba máy tính", "Làm cho JSON tự mã hóa dữ liệu"],
                        answer: 0,
                        explanation: "Tách trách nhiệm giúp mỗi phần rõ ràng, có thể kiểm thử và thay đổi độc lập."
                    }
                },
                {
                    id: "5-5",
                    title: "Bài kiểm tra tổng kết khóa học (15 câu)",
                    duration: "25 phút",
                    content: `
                        <p class="lesson-lead">Bài kiểm tra bao quát toàn bộ 5 tuần: kiểu dữ liệu, vòng lặp, hàm, cấu trúc dữ liệu, tệp và cách thiết kế ứng dụng.</p>
                        <div class="lesson-callout"><strong>Cách làm:</strong> Chọn một đáp án cho mỗi câu trắc nghiệm. Sau khi kiểm tra, phần phản hồi hiển thị điểm và giải thích để bạn ôn tập.</div>
                        <h2>Phần tự luận</h2>
                        <p>Năm câu cuối là câu hỏi viết code ngắn. Hãy tự giải trước, sau đó xem gợi ý trả lời bên dưới.</p>
                        <details>
                            <summary>Gợi ý đáp án tự luận</summary>
                            <ol>
                                <li><code>=</code> gán giá trị, ví dụ <code>x = 10</code>; <code>==</code> so sánh, trả True hoặc False.</li>
                                <li>Dùng <code>while True</code>, chuyển bằng <code>int()</code> trong <code>try</code>, chỉ thoát khi n &gt; 0 và bắt <code>ValueError</code>.</li>
                                <li>Hàm thống kê danh sách cần xử lý danh sách rỗng, đếm số lượng, tính trung bình và đếm điểm từ 5.0.</li>
                                <li><code>with open()</code> tự đóng tệp kể cả khi có lỗi, tránh rò rỉ tài nguyên.</li>
                                <li>Tách nhận input ở CLI, kiểm tra và tạo giao dịch ở tầng nghiệp vụ, rồi gọi hàm lưu JSON ở tầng lưu trữ.</li>
                            </ol>
                        </details>`,
                    quiz: {
                        questions: [
                            {
                                question: "Với ket_qua = 17 // 4 + 17 % 4, giá trị và kiểu của ket_qua là gì?",
                                options: ["4 (int)", "5 (int)", "5.25 (float)", "4.25 (float)"],
                                answer: 1,
                                explanation: "17 // 4 = 4 và 17 % 4 = 1; tổng là 5 kiểu int."
                            },
                            {
                                question: "input(\"Nhập điểm: \") trả về kiểu dữ liệu nào?",
                                options: ["int", "float", "str", "Tùy nội dung nhập"],
                                answer: 2,
                                explanation: "input() luôn trả về chuỗi ký tự."
                            },
                            {
                                question: "Trong vòng lặp, continue có tác dụng gì?",
                                options: ["Thoát khỏi vòng lặp", "Bỏ qua phần còn lại của lượt hiện tại và sang lượt kế", "Lặp lại lượt hiện tại", "Dừng toàn bộ chương trình"],
                                answer: 1,
                                explanation: "continue bỏ phần còn lại của lượt hiện tại và bắt đầu lượt kế tiếp."
                            },
                            {
                                question: "int(\"abc\") phát sinh ngoại lệ nào?",
                                options: ["TypeError", "KeyError", "ValueError", "FileNotFoundError"],
                                answer: 2,
                                explanation: "Chuỗi không biểu diễn số nguyên gây ValueError."
                            },
                            {
                                question: "Hàm không có return trả về gì?",
                                options: ["0", "False", "None", "Chuỗi rỗng"],
                                answer: 2,
                                explanation: "Giá trị mặc định khi hàm không trả về kết quả rõ ràng là None."
                            },
                            {
                                question: "Cấu trúc nào có thứ tự và bất biến?",
                                options: ["list", "tuple", "dict", "list và dict"],
                                answer: 1,
                                explanation: "tuple có thứ tự và không thể thay đổi sau khi tạo."
                            },
                            {
                                question: "diem.get(\"Khoa\", 0.0) trả về gì khi khóa Khoa không có?",
                                options: ["KeyError", "None", "0.0", "Tự thêm khóa vào dict"],
                                answer: 2,
                                explanation: "get trả giá trị mặc định 0.0 và không sửa dict."
                            },
                            {
                                question: "Chế độ mở nào xóa nội dung cũ nếu tệp đã tồn tại?",
                                options: ["r", "w", "a", "r+"],
                                answer: 1,
                                explanation: "w mở để ghi mới và ghi đè nội dung hiện có."
                            },
                            {
                                question: "Cặp tham số phù hợp khi đọc CSV có header và tiếng Việt là gì?",
                                options: ["mode=\"r\", encoding=\"utf-8\", newline=\"\"", "mode=\"w\", encoding=\"ascii\"", "mode=\"a\", encoding=\"utf-8\"", "mode=\"r\", encoding=\"latin-1\""],
                                answer: 0,
                                explanation: "Đọc với UTF-8 và newline=\"\" là cấu hình phù hợp cho mô-đun csv."
                            },
                            {
                                question: "Cách gọi json.dump() nào dễ đọc và giữ nguyên tiếng Việt?",
                                options: ["json.dump(data, f, ensure_ascii=True)", "json.dump(data, f, indent=2, ensure_ascii=False)", "json.dump(data, f, ensure_ascii=True)", "json.dump(data, f)"],
                                answer: 1,
                                explanation: "indent=2 định dạng dễ đọc; ensure_ascii=False giữ ký tự tiếng Việt."
                            },
                            {
                                question: "Phân biệt = và == như thế nào?",
                                options: ["Cả hai đều gán giá trị", "= gán, == so sánh bằng", "= so sánh, == gán", "Cả hai đều so sánh"],
                                answer: 1,
                                explanation: "= gán giá trị; == so sánh và cho kết quả logic."
                            },
                            {
                                question: "Cách nào lặp yêu cầu số nguyên dương và xử lý nhập chữ?",
                                options: ["Chuyển int ngoài try rồi bỏ qua lỗi", "Dùng while, try/except ValueError và chỉ thoát khi n > 0", "Dùng if một lần rồi kết thúc", "Dùng float rồi mặc định số âm thành dương"],
                                answer: 1,
                                explanation: "Vòng lặp kết hợp kiểm tra n > 0 và bắt ValueError giúp yêu cầu nhập lại đúng."
                            },
                            {
                                question: "Nếu danh sách điểm rỗng, hàm tổng hợp trong tài liệu nên trả kết quả nào?",
                                options: ["Gây ZeroDivisionError", "{\"so_luong\": 0, \"trung_binh\": 0.0, \"so_dat\": 0}", "None", "{\"so_dat\": 1}"],
                                answer: 1,
                                explanation: "Xử lý danh sách rỗng trước khi chia để trả kết quả mặc định an toàn."
                            },
                            {
                                question: "Lợi ích của with open(...) là gì?",
                                options: ["Tự đóng tệp khi ra khỏi khối, kể cả khi xảy ra lỗi", "Tự sửa mọi nội dung trong tệp", "Không cần đường dẫn", "Tự biến CSV thành JSON"],
                                answer: 0,
                                explanation: "with đảm bảo đóng tệp và giải phóng tài nguyên."
                            },
                            {
                                question: "Thiết kế nào giúp luồng thêm giao dịch dễ bảo trì?",
                                options: ["Đặt input, kiểm tra, tính toán và ghi tệp vào một đoạn lặp lớn", "Tách CLI nhận input, finance xử lý nghiệp vụ, storage đọc/ghi JSON", "Chỉ lưu dữ liệu trong biến cục bộ", "Ghi JSON trước khi kiểm tra số tiền"],
                                answer: 1,
                                explanation: "Tách giao diện, nghiệp vụ và lưu trữ giảm trùng lặp, dễ kiểm thử và bảo trì."
                            }
                        ]
                    }
                }
            ]
        },
        {
            id: "module-video-python",
            vietnameseTitle: "Video bổ trợ: Làm quen với Python",
            lessons: [
                {
                    id: "video-python-intro",
                    title: "Bạn muốn học Python? Bắt đầu từ đâu",
                    duration: "Video",
                    content: `
                        <p class="lesson-lead">Video bổ trợ giới thiệu Python, những người có thể học ngôn ngữ này và thời gian học dự kiến. Đây là tài liệu tham khảo thêm bên cạnh khóa học Lập trình Python cho mọi người.</p>
                        <video class="lesson-video" controls preload="metadata" playsinline aria-label="Video giới thiệu học Python">
                            <source src="assets/videos/google-data-analytics-python-intro.mp4" type="video/mp4">
                            Trình duyệt của bạn không hỗ trợ phát video MP4.
                        </video>
                        <p class="lesson-video-note">Dùng các nút điều khiển trên video để phát, tạm dừng hoặc điều chỉnh âm lượng. Đây là tài liệu bổ trợ, không phải nội dung chứng chỉ chính thức của University of Michigan.</p>`
                }
            ]
        }
    ]
};
