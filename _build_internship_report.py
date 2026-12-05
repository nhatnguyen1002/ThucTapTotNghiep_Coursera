from docx import Document
from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT, WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor


OUTPUT = r"D:\Coursera\Bao_cao_tien_do_thuc_tap_12_tuan.docx"
BLUE = "145DA0"
NAVY = "17324D"
LIGHT_BLUE = "EAF2F8"
GRAY = "5B6573"


def shade(cell, fill):
    properties = cell._tc.get_or_add_tcPr()
    shading = OxmlElement("w:shd")
    shading.set(qn("w:fill"), fill)
    properties.append(shading)


def set_cell_text(cell, text, bold=False, color=NAVY, size=9):
    cell.text = ""
    paragraph = cell.paragraphs[0]
    paragraph.paragraph_format.space_after = Pt(1)
    run = paragraph.add_run(text)
    run.bold = bold
    run.font.name = "Arial"
    run.font.size = Pt(size)
    run.font.color.rgb = RGBColor.from_string(color)
    cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER


def add_hyperlink(paragraph, text, url):
    relationship_id = paragraph.part.relate_to(
        url,
        "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink",
        is_external=True,
    )
    hyperlink = OxmlElement("w:hyperlink")
    hyperlink.set(qn("r:id"), relationship_id)
    run = OxmlElement("w:r")
    properties = OxmlElement("w:rPr")
    color = OxmlElement("w:color")
    color.set(qn("w:val"), BLUE)
    properties.append(color)
    underline = OxmlElement("w:u")
    underline.set(qn("w:val"), "single")
    properties.append(underline)
    run.append(properties)
    text_node = OxmlElement("w:t")
    text_node.text = text
    run.append(text_node)
    hyperlink.append(run)
    paragraph._p.append(hyperlink)


def add_page_number(paragraph):
    paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
    paragraph.add_run("Trang ")
    field = OxmlElement("w:fldSimple")
    field.set(qn("w:instr"), "PAGE")
    paragraph._p.append(field)


def set_repeat_table_header(row):
    tr_properties = row._tr.get_or_add_trPr()
    repeat = OxmlElement("w:tblHeader")
    repeat.set(qn("w:val"), "true")
    tr_properties.append(repeat)


def add_bullet(document, text):
    paragraph = document.add_paragraph(style="List Bullet")
    paragraph.paragraph_format.space_after = Pt(3)
    paragraph.add_run(text)
    return paragraph


def add_week(document, number, title, activities, output, evidence):
    heading = document.add_heading(f"Tuần {number}: {title}", level=2)
    heading.paragraph_format.keep_with_next = True
    paragraph = document.add_paragraph()
    paragraph.paragraph_format.space_after = Pt(3)
    run = paragraph.add_run("Công việc thực hiện: ")
    run.bold = True
    paragraph.add_run(activities)
    paragraph = document.add_paragraph()
    paragraph.paragraph_format.space_after = Pt(3)
    run = paragraph.add_run("Kết quả/đầu ra: ")
    run.bold = True
    paragraph.add_run(output)
    paragraph = document.add_paragraph()
    paragraph.paragraph_format.space_after = Pt(8)
    run = paragraph.add_run("Minh chứng: ")
    run.bold = True
    run.font.color.rgb = RGBColor.from_string(BLUE)
    paragraph.add_run(evidence)


doc = Document()
section = doc.sections[0]
section.top_margin = Inches(0.7)
section.bottom_margin = Inches(0.7)
section.left_margin = Inches(0.8)
section.right_margin = Inches(0.8)

normal = doc.styles["Normal"]
normal.font.name = "Arial"
normal.font.size = Pt(10)
normal.font.color.rgb = RGBColor.from_string(NAVY)
normal.paragraph_format.space_after = Pt(6)
for style_name, size, color in [
    ("Title", 27, NAVY),
    ("Heading 1", 17, NAVY),
    ("Heading 2", 12, BLUE),
    ("Heading 3", 11, NAVY),
]:
    style = doc.styles[style_name]
    style.font.name = "Arial"
    style.font.size = Pt(size)
    style.font.bold = True
    style.font.color.rgb = RGBColor.from_string(color)

header = section.header.paragraphs[0]
header.alignment = WD_ALIGN_PARAGRAPH.RIGHT
header_run = header.add_run("BÁO CÁO TIẾN ĐỘ THỰC TẬP  |  DỰ ÁN COURSERA")
header_run.font.name = "Arial"
header_run.font.size = Pt(8)
header_run.font.color.rgb = RGBColor.from_string(GRAY)
add_page_number(section.footer.paragraphs[0])

cover = doc.add_paragraph()
cover.paragraph_format.space_before = Pt(72)
cover.alignment = WD_ALIGN_PARAGRAPH.CENTER
run = cover.add_run("BÁO CÁO TIẾN ĐỘ\nTHỰC TẬP")
run.bold = True
run.font.name = "Arial"
run.font.size = Pt(28)
run.font.color.rgb = RGBColor.from_string(NAVY)

cover = doc.add_paragraph()
cover.alignment = WD_ALIGN_PARAGRAPH.CENTER
cover.paragraph_format.space_before = Pt(12)
run = cover.add_run("DỰ ÁN XÂY DỰNG NỀN TẢNG HỌC TẬP\nTHEO PHONG CÁCH COURSERA")
run.bold = True
run.font.name = "Arial"
run.font.size = Pt(18)
run.font.color.rgb = RGBColor.from_string(BLUE)

cover = doc.add_paragraph()
cover.alignment = WD_ALIGN_PARAGRAPH.CENTER
cover.paragraph_format.space_before = Pt(14)
run = cover.add_run("TỔNG HỢP TIẾN ĐỘ 12 TUẦN")
run.font.size = Pt(13)
run.font.color.rgb = RGBColor.from_string(GRAY)

doc.add_paragraph("")
cover_table = doc.add_table(rows=5, cols=2)
cover_table.alignment = WD_TABLE_ALIGNMENT.CENTER
cover_table.style = "Table Grid"
cover_table.columns[0].width = Inches(1.8)
cover_table.columns[1].width = Inches(4.5)
fields = [
    ("Sinh viên thực hiện", "[Điền họ và tên]"),
    ("Mã số sinh viên", "[Điền mã số sinh viên]"),
    ("Ngành/Lớp", "[Điền ngành và lớp]"),
    ("Đơn vị thực tập", "[Điền tên đơn vị]"),
    ("Thời gian thực tập", "[Điền ngày bắt đầu – ngày kết thúc]"),
]
for row, (label, value) in zip(cover_table.rows, fields):
    set_cell_text(row.cells[0], label, bold=True, color=NAVY, size=9)
    shade(row.cells[0], LIGHT_BLUE)
    set_cell_text(row.cells[1], value, color=GRAY, size=9)

cover = doc.add_paragraph()
cover.alignment = WD_ALIGN_PARAGRAPH.CENTER
cover.paragraph_format.space_before = Pt(34)
run = cover.add_run("Bản tổng hợp theo các giai đoạn phát triển được ghi nhận của dự án")
run.italic = True
run.font.size = Pt(9)
run.font.color.rgb = RGBColor.from_string(GRAY)

doc.add_page_break()

doc.add_heading("1. Tóm tắt điều hành", level=1)
doc.add_paragraph(
    "Dự án tập trung xây dựng một website học tập mô phỏng trải nghiệm Coursera bằng "
    "HTML, CSS, JavaScript, Python và SQLite. Phạm vi phát triển gồm giao diện danh mục "
    "khóa học, trang chi tiết, đăng ký/đăng nhập, tìm kiếm có gợi ý, trang học theo học "
    "phần, câu hỏi ôn tập, lưu tiến độ trên trình duyệt và phục vụ nội dung video."
)
doc.add_paragraph(
    "Theo cấu hình mã nguồn được kiểm tra ngày 02/12/2026, hệ thống có 18 khóa học "
    "trong cơ sở dữ liệu, 10 lộ trình học tương tác, 73 học phần và 205 bài học. "
    "Bộ kiểm thử Python hiện có 9 bài; lần chạy kiểm tra gần nhất đạt 9/9."
)
doc.add_paragraph(
    "Lưu ý về tính trung thực: lịch sử dự án ghi nhận các mốc phát triển trong nhiều "
    "ngày, không phải nhật ký làm việc liên tục đủ 12 tuần. Vì vậy, báo cáo sắp xếp "
    "công việc thành 12 giai đoạn tuần để phục vụ biểu mẫu thực tập; người nộp cần "
    "điền ngày, giờ, đơn vị và xác nhận lại từng mốc theo nhật ký thực tế."
)

doc.add_heading("2. Mục tiêu, phạm vi và phương pháp", level=1)
doc.add_heading("2.1. Mục tiêu", level=2)
for item in [
    "Xây dựng website nhiều trang có giao diện học tập và danh mục khóa học nhất quán.",
    "Tạo luồng tra cứu khóa học, mở trang chi tiết và truy cập lộ trình học tương ứng.",
    "Triển khai xác thực tài khoản ở mức mô phỏng bằng API Python và SQLite.",
    "Tổ chức nội dung học thành học phần, bài học, bài kiểm tra và tiến độ riêng theo khóa.",
    "Kiểm thử các luồng chính, ghi nhận giới hạn và chuẩn bị hướng dẫn chạy dự án.",
]:
    add_bullet(doc, item)

doc.add_heading("2.2. Phạm vi và công nghệ", level=2)
scope = doc.add_table(rows=1, cols=2)
scope.alignment = WD_TABLE_ALIGNMENT.CENTER
scope.style = "Table Grid"
for cell, text in zip(scope.rows[0].cells, ["Hạng mục", "Triển khai trong dự án"]):
    set_cell_text(cell, text, bold=True, color="FFFFFF", size=9)
    shade(cell, BLUE)
scope_rows = [
    ("Giao diện", "HTML nhiều trang, CSS responsive, JavaScript phía trình duyệt."),
    ("Máy chủ/API", "Python server.py; phục vụ trang tĩnh và các endpoint API cục bộ."),
    ("Cơ sở dữ liệu", "SQLite lưu tài khoản, phiên đăng nhập và danh mục khóa học."),
    ("Tương tác học tập", "Mô-đun/bài học, quiz, điều hướng và tiến độ localStorage theo khóa."),
    ("Kiểm thử", "Python unittest; kiểm tra API, trang/tài nguyên, tìm kiếm và ranh giới tĩnh."),
]
for left, right in scope_rows:
    cells = scope.add_row().cells
    set_cell_text(cells[0], left, bold=True, size=9)
    set_cell_text(cells[1], right, size=9)

doc.add_heading("2.3. Cách tiếp cận", level=2)
doc.add_paragraph(
    "Phát triển theo vòng lặp ngắn: xác định yêu cầu và luồng người dùng; xây dựng "
    "giao diện; nối dữ liệu/API; bổ sung nội dung học; chạy kiểm thử hồi quy và sửa "
    "lỗi quan sát được. Tài liệu MDN được dùng để tham khảo cấu trúc HTML, CSS và "
    "JavaScript; W3C được tham khảo cho nguyên tắc tiếp cận; tài liệu Python, SQLite "
    "và OWASP được dùng để đối chiếu kiểm thử, lưu trữ dữ liệu và quản lý phiên [1–8]."
)

doc.add_heading("3. Kế hoạch và kết quả theo 12 tuần", level=1)
summary = doc.add_table(rows=1, cols=3)
summary.alignment = WD_TABLE_ALIGNMENT.CENTER
summary.style = "Table Grid"
for cell, text in zip(summary.rows[0].cells, ["Tuần", "Trọng tâm", "Kết quả tổng hợp"]):
    set_cell_text(cell, text, bold=True, color="FFFFFF", size=8)
    shade(cell, BLUE)
set_repeat_table_header(summary.rows[0])
overview_rows = [
    ("1", "Khảo sát yêu cầu", "Xác định mục tiêu mô phỏng, nhóm trang và luồng chính."),
    ("2", "Khung HTML", "Tổ chức trang chủ, vùng nội dung, điều hướng và chân trang."),
    ("3", "CSS và responsive", "Đồng bộ giao diện, bố cục thẻ khóa học và màn hình nhỏ."),
    ("4", "Danh mục và chi tiết", "Liên kết thẻ khóa học đến trang chi tiết theo mã khóa."),
    ("5", "Tài khoản và SQLite", "Đăng ký/đăng nhập/đăng xuất và quản lý phiên phía server."),
    ("6", "Tìm kiếm khóa học", "Gợi ý theo tên, tìm không phân biệt dấu và xử lý truy vấn."),
    ("7", "Vận hành cục bộ", "Ổn định cổng 5500, hướng dẫn chạy và ranh giới tài nguyên."),
    ("8", "Khung trang học", "Học phần, bài học, quiz và lưu tiến độ theo từng khóa."),
    ("9", "Mở rộng chương trình", "Bổ sung các lộ trình phân tích dữ liệu, Python, an ninh mạng, Meta."),
    ("10", "Khóa học chuyên đề", "Bổ sung lộ trình y tế, AI doanh nghiệp, Excel và Growth Marketing."),
    ("11", "Video bổ trợ", "Tái sử dụng MP4 chung thành học phần riêng trong 10 lộ trình."),
    ("12", "Kiểm thử và bàn giao", "Chạy 9 kiểm thử, kiểm tra nội dung và cập nhật hướng dẫn."),
]
for week, focus, outcome in overview_rows:
    cells = summary.add_row().cells
    set_cell_text(cells[0], week, bold=True, size=8)
    set_cell_text(cells[1], focus, size=8)
    set_cell_text(cells[2], outcome, size=8)

doc.add_page_break()
doc.add_heading("4. Nhật ký công việc theo tuần", level=1)
add_week(
    doc, 1, "Khảo sát yêu cầu và xác định phạm vi",
    "Rà soát website hiện có, yêu cầu mô phỏng Coursera và các luồng người dùng: xem danh mục, tìm khóa, mở chi tiết, đăng nhập và bắt đầu học. Chia phạm vi thành giao diện, dữ liệu, API và nội dung học.",
    "Hình thành phạm vi chức năng và thứ tự triển khai; xác định website là ứng dụng học tập mô phỏng, không phải nền tảng Coursera thật.",
    "Yêu cầu người dùng trong lịch sử dự án; cấu trúc hiện tại gồm index.html, course.html, learn-*.html, css/, js/, server.py và tests/."
)
add_week(
    doc, 2, "Xây dựng cấu trúc HTML",
    "Tổ chức trang chủ và các khu vực giao diện chính bằng HTML; xác định tiêu đề, khu vực điều hướng, nội dung, thẻ khóa học và chân trang.",
    "Có bộ khung trang nhiều khu vực, thuận tiện để áp dụng CSS và bổ sung tương tác sau này. Cấu trúc HTML được định hướng theo ngữ nghĩa và phân cấp nội dung [1].",
    "index.html và các trang nội dung HTML trong thư mục dự án."
)
add_week(
    doc, 3, "Hoàn thiện CSS và bố cục responsive",
    "Tạo bộ quy tắc giao diện, màu sắc, kiểu chữ, lưới thẻ và bố cục cho các trang. Điều chỉnh biểu mẫu xác thực ở vị trí trung tâm và rà soát hiển thị trên màn hình nhỏ.",
    "Giao diện thống nhất hơn giữa trang chủ, trang khóa học và biểu mẫu; CSS tách riêng khỏi nội dung HTML theo cấu trúc dễ bảo trì [2].",
    "Các stylesheet trong css/, bao gồm style.css, components.css, responsive.css, course-pages.css và auth.css."
)
add_week(
    doc, 4, "Danh mục khóa học và trang chi tiết",
    "Mở rộng danh sách khóa học; tổ chức thông tin hiển thị như tên, mô tả, nhà cung cấp, kỹ năng và nội dung. Nối hành động trên thẻ với trang chi tiết hoặc trang học qua mã khóa.",
    "Tạo luồng điều hướng danh mục → chi tiết → bắt đầu học; dữ liệu khóa học được tập trung hóa để tái sử dụng.",
    "js/courses.js, course.html và ánh xạ trang học trong mã giao diện."
)
add_week(
    doc, 5, "Tài khoản, API và SQLite",
    "Xây dựng server Python cục bộ và các endpoint xác thực; lưu tài khoản/phiên bằng SQLite; xử lý đăng ký trùng, đăng nhập sai và đăng xuất.",
    "Hoàn thiện luồng đăng ký – phiên – đăng xuất – từ chối thông tin đăng nhập không hợp lệ. README nêu server Python cần chạy để API hoạt động.",
    "server.py, js/auth.js và tests/test_auth_flow.py; kiểm thử xác minh đăng ký, truy vấn session, logout và lỗi đăng nhập."
)
add_week(
    doc, 6, "Tìm kiếm và gợi ý theo tên khóa học",
    "Đưa danh mục tìm kiếm vào SQLite; xây dựng endpoint GET /api/courses; bổ sung gợi ý khi nhập, liên kết kết quả đến trang khóa học, chuẩn hóa dấu tiếng Việt và kiểm tra truy vấn biên.",
    "Tìm kiếm trả về khóa học liên quan; có kiểm tra truy vấn quá dài, truy vấn không khớp và ký tự wildcard.",
    "server.py, js/main.js, tests/test_course_search.py; README mô tả cách đồng bộ catalog và chạy server."
)
add_week(
    doc, 7, "Ổn định chạy cục bộ và ranh giới tài nguyên",
    "Điều tra xung đột cổng 5500, phân biệt Go Live với server Python có API, cải thiện hướng dẫn khởi động và kiểm tra không để lộ đường dẫn nội bộ qua HTTP.",
    "Quy trình chạy dự án rõ hơn: python server.py rồi mở 127.0.0.1:5500; có hướng dẫn xác định tiến trình chiếm cổng và kiểm tra lỗi tài nguyên.",
    "README.md, server.py và tests/test_static_boundaries.py, test_server_pages.py."
)
add_week(
    doc, 8, "Khung học phần, bài học và tiến độ",
    "Tái sử dụng bộ máy trang học: đọc cấu hình khóa học, dựng danh sách học phần/bài, điều hướng bài, hiển thị quiz và cập nhật tiến độ trên trình duyệt.",
    "Các chương trình học có cấu trúc dữ liệu nhất quán; tiến độ lưu theo mã khóa trong localStorage nên được tách biệt giữa các khóa.",
    "js/learning.js, js/google-data-course.js, js/google-ai-course.js và các trang learn tương ứng."
)
add_week(
    doc, 9, "Mở rộng lộ trình kỹ thuật",
    "Bổ sung nội dung cho IBM Data Analyst, Lập trình Python cho mọi người, IBM Cybersecurity Analyst và Meta Front-End; tổ chức bài học, bài tập, quiz và capstone theo từng chủ đề.",
    "Tạo nhiều lộ trình độc lập, có nội dung tiếng Việt và số lượng bài học hiện được quản lý từ dữ liệu khóa học.",
    "js/ibm-data-course.js, js/python-course.js, js/ibm-cybersecurity-course.js, js/meta-frontend-course.js."
)
add_week(
    doc, 10, "Xây dựng các chương trình chuyên đề",
    "Phát triển nội dung Google AI trong y tế, IBM Enterprise AI, Microsoft Excel cho người mới và Growth Marketing. Với nội dung người dùng cung cấp, xây bài học, hoạt động thực hành, câu hỏi ôn tập và lưu ý về giới hạn sử dụng.",
    "Danh mục gồm 10 lộ trình học tương tác, 73 học phần và 205 bài học theo dữ liệu hiện tại; các khóa mô phỏng nêu rõ không cấp chứng chỉ chính thức.",
    "js/google-healthcare-course.js, js/ibm-enterprise-ai-course.js, js/microsoft-excel-course.js, js/growth-marketing-course.js cùng các trang learn tương ứng."
)
add_week(
    doc, 11, "Tích hợp video thành học phần bổ trợ",
    "Dùng chung một tệp MP4 trong thư mục assets/videos; thêm một module/bài video riêng ở cuối 10 lộ trình học; cập nhật bộ đếm bài học và thông báo đây là tài liệu bổ trợ.",
    "Video được phục vụ với MIME type video/mp4; phần tử HTML video dùng controls, preload metadata và playsinline. Không tạo bản sao video cho từng khóa.",
    "assets/videos/google-data-analytics-python-intro.mp4; dữ liệu khóa học JavaScript; trang học và kiểm tra phục vụ MP4 trong tests/test_server_pages.py."
)
add_week(
    doc, 12, "Kiểm thử hồi quy, tổng kết và bàn giao",
    "Chạy kiểm tra cú pháp JavaScript cho các module liên quan; chạy unittest; kiểm tra một số trang học và luồng phát video bằng trình duyệt; cập nhật cách chạy, giới hạn và bước phát triển tiếp theo.",
    "Lần kiểm thử gần nhất: 9/9 bài unittest đạt. Tổng quan hiện trạng được xác nhận bằng cấu hình mã nguồn: 18 khóa trong cơ sở dữ liệu, 10 lộ trình, 73 học phần và 205 bài học.",
    "python -m unittest discover -s tests -v; node --check; README.md; kiểm tra trình duyệt trên các lộ trình đại diện."
)

doc.add_heading("5. Kết quả và minh chứng tổng hợp", level=1)
results = doc.add_table(rows=1, cols=3)
results.alignment = WD_TABLE_ALIGNMENT.CENTER
results.style = "Table Grid"
for cell, text in zip(results.rows[0].cells, ["Chỉ số", "Kết quả kiểm tra", "Ghi chú"]):
    set_cell_text(cell, text, bold=True, color="FFFFFF", size=9)
    shade(cell, BLUE)
result_rows = [
    ("Khóa học trong SQLite", "18", "Đếm trực tiếp bảng courses tại thời điểm kiểm tra."),
    ("Lộ trình học tương tác", "10", "Các trang học có cấu hình window.courseLearning."),
    ("Học phần / bài học", "73 / 205", "Tổng hợp từ dữ liệu module JavaScript hiện hành."),
    ("Bài kiểm thử tự động", "9/9 đạt", "Chạy python -m unittest discover -s tests -v."),
    ("Video bổ trợ", "1 tài nguyên dùng chung", "Được tích hợp vào 10 lộ trình dưới dạng module riêng."),
]
for values in result_rows:
    cells = results.add_row().cells
    for cell, value in zip(cells, values):
        set_cell_text(cell, value, size=8)

doc.add_heading("6. Kỹ năng và kinh nghiệm đạt được", level=1)
for item in [
    "Phân rã yêu cầu giao diện thành trang, component, luồng người dùng và dữ liệu.",
    "Sử dụng HTML/CSS/JavaScript để tạo giao diện nhiều trang và tương tác phía trình duyệt.",
    "Kết nối client với API Python và cơ sở dữ liệu SQLite; đọc log và xử lý lỗi chạy cục bộ.",
    "Thiết kế bộ dữ liệu học phần có thể tái sử dụng; quản lý quiz và tiến độ theo khóa học.",
    "Viết và chạy kiểm thử hồi quy; kiểm tra HTTP status, Content-Type và nội dung được phục vụ.",
    "Tham khảo chuẩn HTML/CSS, tiếp cận nội dung và hướng dẫn bảo mật từ tài liệu chính thống.",
]:
    add_bullet(doc, item)

doc.add_heading("7. Khó khăn, giới hạn và hướng phát triển", level=1)
doc.add_heading("7.1. Giới hạn hiện tại", level=2)
for item in [
    "Ứng dụng được thiết kế để chạy cục bộ; README nêu server tích hợp không dành cho triển khai production.",
    "Tiến độ học được lưu trong localStorage của trình duyệt, chưa đồng bộ với tài khoản hoặc thiết bị khác.",
    "Bài học và chứng chỉ trên website là mô phỏng giáo dục; không đại diện cho credential chính thức của Coursera hay nhà cung cấp.",
    "Kiểm thử tự động hiện tập trung vào API, server pages, tìm kiếm và ranh giới tài nguyên; chưa có bộ E2E tự động phủ mọi trang và mọi trình duyệt.",
    "Báo cáo này tổng hợp theo giai đoạn từ lịch sử dự án, không thay thế bảng chấm công hoặc nhật ký thực tập có xác nhận.",
]:
    add_bullet(doc, item)
doc.add_heading("7.2. Đề xuất tiếp theo", level=2)
for item in [
    "Thực hiện rà soát accessibility theo WCAG 2.2, gồm bàn phím, focus, tương phản, nhãn biểu mẫu và nội dung thay thế cho media [4].",
    "Bổ sung E2E cho các luồng đăng nhập, tìm kiếm, mở khóa học, hoàn thành bài và phát video trên các kích thước màn hình.",
    "Đánh giá triển khai production riêng: HTTPS, cấu hình cookie/session, sao lưu dữ liệu, logging và giám sát.",
    "Nếu cần lưu tiến độ liên thiết bị, thiết kế API và schema lưu tiến độ gắn với tài khoản, kèm kiểm soát quyền truy cập.",
    "Bổ sung quy trình biên tập/kiểm chứng nội dung và thông tin nguồn cho từng lộ trình.",
]:
    add_bullet(doc, item)

doc.add_heading("8. Kết luận", level=1)
doc.add_paragraph(
    "Qua 12 giai đoạn được tổng hợp, dự án đã hình thành một ứng dụng học tập mô phỏng "
    "có danh mục khóa, trang chi tiết, tìm kiếm có gợi ý, xác thực cục bộ và nhiều lộ "
    "trình học có quiz, tiến độ riêng cùng tài nguyên video. Kết quả kiểm thử tự động "
    "gần nhất đạt 9/9. Trước khi nộp báo cáo, sinh viên cần đối chiếu lại từng nội dung "
    "với nhật ký thực tập, điền thông tin cá nhân/đơn vị và xin xác nhận của người hướng dẫn."
)

doc.add_heading("9. Tài liệu tham khảo trực tuyến", level=1)
doc.add_paragraph("Các nguồn dưới đây được tham khảo ngày 02/12/2026.")
references = [
    ("[1] MDN Web Docs. Basic HTML syntax.",
     "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax"),
    ("[2] MDN Web Docs. Getting started with CSS.",
     "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Getting_started"),
    ("[3] MDN Web Docs. JavaScript Guide: Introduction.",
     "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction"),
    ("[4] W3C WAI. WCAG 2.2 Quick Reference.",
     "https://www.w3.org/WAI/WCAG22/quickref/"),
    ("[5] OWASP Cheat Sheet Series. Authentication Cheat Sheet.",
     "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html"),
    ("[6] OWASP Cheat Sheet Series. Session Management Cheat Sheet.",
     "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html"),
    ("[7] Python Software Foundation. sqlite3 — DB-API 2.0 interface for SQLite databases.",
     "https://docs.python.org/3/library/sqlite3.html"),
    ("[8] Python Software Foundation. unittest — Unit testing framework.",
     "https://docs.python.org/3/library/unittest.html"),
    ("[9] MDN Web Docs. <video>: The Video Embed element.",
     "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video"),
]
for citation, url in references:
    paragraph = doc.add_paragraph()
    paragraph.paragraph_format.space_after = Pt(2)
    paragraph.add_run(citation + " ")
    add_hyperlink(paragraph, url, url)

doc.add_heading("Phần xác nhận", level=1)
signatures = doc.add_table(rows=2, cols=3)
signatures.alignment = WD_TABLE_ALIGNMENT.CENTER
signatures.style = "Table Grid"
for cell, text in zip(
    signatures.rows[0].cells,
    ["Sinh viên thực hiện", "Người hướng dẫn tại đơn vị", "Giảng viên hướng dẫn"],
):
    set_cell_text(cell, text, bold=True, color=NAVY, size=9)
    shade(cell, LIGHT_BLUE)
for cell in signatures.rows[1].cells:
    set_cell_text(cell, "\n\n\n(Ký và ghi rõ họ tên)", color=GRAY, size=8)

doc.core_properties.title = "Báo cáo tiến độ thực tập 12 tuần — Dự án Coursera"
doc.core_properties.subject = "Tổng hợp tiến độ phát triển website học tập mô phỏng Coursera"
doc.core_properties.author = "Sinh viên thực hiện"
doc.save(OUTPUT)
print(OUTPUT)
