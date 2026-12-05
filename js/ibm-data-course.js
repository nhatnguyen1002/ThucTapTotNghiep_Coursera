const ibmDataCourse = [
    {
        id: "module-1",
        vietnameseTitle: "Nền tảng phân tích dữ liệu",
        lessons: [
            {
                id: "1-1", title: "Vai trò của nhà phân tích dữ liệu", duration: "10 phút",
                content: `<p class="lesson-lead">Nhà phân tích dữ liệu biến dữ liệu thành bằng chứng để hỗ trợ quyết định. Công việc thường bắt đầu từ câu hỏi kinh doanh, tiếp tục qua thu thập, làm sạch, phân tích và truyền đạt kết quả.</p>
                    <h2>Các vai trò trong hệ sinh thái dữ liệu</h2>
                    <ul><li><strong>Data Analyst:</strong> khám phá dữ liệu, trả lời câu hỏi và trình bày insight.</li><li><strong>Data Scientist:</strong> thường xây dựng mô hình thống kê hoặc học máy để giải quyết bài toán dự đoán.</li><li><strong>Data Engineer:</strong> xây dựng và duy trì hạ tầng, pipeline và hệ thống dữ liệu.</li><li><strong>Business Analyst:</strong> tập trung vào nhu cầu quy trình và yêu cầu nghiệp vụ; có thể dùng dữ liệu để đánh giá giải pháp.</li></ul>
                    <div class="lesson-callout"><strong>Thực tế:</strong> Phạm vi công việc có thể giao thoa giữa các vai trò và khác nhau theo từng tổ chức.</div>`,
                quiz: { question: "Vai trò nào thường tập trung xây dựng pipeline và hạ tầng dữ liệu?", options: ["Data Analyst", "Data Engineer", "Business Analyst"], answer: 1, explanation: "Data Engineer xây dựng và duy trì hạ tầng, pipeline giúp dữ liệu sẵn sàng cho phân tích." }
            },
            {
                id: "1-2", title: "Bốn cấp độ phân tích dữ liệu", duration: "9 phút",
                content: `<p class="lesson-lead">Một phân tích tốt bắt đầu bằng việc xác định loại câu hỏi cần trả lời. Bốn cấp độ thường dùng là mô tả, chẩn đoán, dự đoán và đề xuất.</p>
                    <ol class="step-list"><li><strong>Descriptive — Mô tả:</strong> Điều gì đã xảy ra? Ví dụ: doanh thu tháng trước là bao nhiêu?</li><li><strong>Diagnostic — Chẩn đoán:</strong> Vì sao điều đó xảy ra? Ví dụ: doanh thu giảm ở nhóm sản phẩm nào?</li><li><strong>Predictive — Dự đoán:</strong> Điều gì có thể xảy ra tiếp theo? Cần mô hình và giả định phù hợp.</li><li><strong>Prescriptive — Đề xuất:</strong> Nên làm gì? So sánh phương án và ràng buộc trước khi hành động.</li></ol>
                    <p>Các cấp độ thường xây dựng trên nhau; dự đoán không thay thế việc hiểu dữ liệu quá khứ và nguyên nhân.</p>`,
                quiz: { question: "Câu hỏi “Vì sao tỷ lệ khách quay lại giảm?” thuộc loại phân tích nào?", options: ["Descriptive", "Diagnostic", "Prescriptive"], answer: 1, explanation: "Diagnostic tìm nguyên nhân đứng sau một kết quả đã quan sát." }
            },
            {
                id: "1-3", title: "Hệ sinh thái dữ liệu, ETL và chất lượng dữ liệu", duration: "12 phút",
                content: `<p class="lesson-lead">Hiểu nguồn, định dạng và luồng dữ liệu giúp chọn phương pháp xử lý phù hợp trước khi phân tích.</p>
                    <h2>Dữ liệu và nơi lưu trữ</h2><p>Dữ liệu có thể có cấu trúc (bảng), bán cấu trúc (JSON) hoặc phi cấu trúc (văn bản, hình ảnh). CSV thường trao đổi dữ liệu dạng bảng; JSON biểu diễn các đối tượng lồng nhau; Parquet là định dạng cột thường dùng cho phân tích. Database phục vụ truy vấn và giao dịch, Data Warehouse tối ưu phân tích tổng hợp, Data Lake có thể lưu nhiều dạng dữ liệu thô.</p>
                    <h2>ETL / ELT và Big Data</h2><p>ETL là Extract, Transform, Load; ELT nạp dữ liệu trước rồi chuyển đổi trong hệ thống đích. Big Data thường được mô tả qua 5Vs: Volume, Velocity, Variety, Veracity và Value.</p>
                    <h2>Data wrangling và quyền riêng tư</h2><p>Kiểm tra kiểu dữ liệu, giá trị thiếu, bản ghi trùng, miền giá trị và tính nhất quán. Hạn chế dữ liệu PII, chỉ dùng dữ liệu được phép và tuân thủ chính sách/quy định áp dụng như GDPR.</p>`,
                quiz: { question: "Trong ETL, chữ T là viết tắt của bước nào?", options: ["Transfer", "Transform", "Track"], answer: 1, explanation: "Transform là bước làm sạch, chuẩn hóa hoặc biến đổi dữ liệu trước khi nạp." }
            }
        ]
    },
    {
        id: "module-2",
        vietnameseTitle: "Excel cho phân tích dữ liệu",
        lessons: [
            {
                id: "2-1", title: "Workbook, định dạng và làm sạch dữ liệu", duration: "11 phút",
                content: `<p class="lesson-lead">Một bảng dữ liệu dễ phân tích cần cấu trúc nhất quán: mỗi cột là một trường, mỗi hàng là một bản ghi, hàng tiêu đề rõ ràng và không trộn nhiều bảng trong cùng một vùng.</p>
                    <h2>Công cụ làm sạch nhanh</h2><ul><li><strong>Text to Columns:</strong> tách một cột theo dấu phân cách hoặc độ rộng.</li><li><strong>Flash Fill:</strong> nhận diện mẫu từ ví dụ để điền phần còn lại; luôn kiểm tra kết quả.</li><li><strong>Conditional Formatting:</strong> làm nổi bật giá trị trùng, ngoại lệ hoặc ngưỡng cần chú ý.</li></ul>
                    <p>Giữ bản dữ liệu gốc, ghi lại các bước biến đổi và kiểm tra số dòng trước/sau để tránh mất dữ liệu ngoài ý muốn.</p>`,
                quiz: { question: "Khi làm sạch một bảng quan trọng trong Excel, thao tác an toàn nào nên làm trước?", options: ["Ghi đè dữ liệu nguồn ngay lập tức", "Giữ bản gốc và kiểm tra số dòng sau biến đổi", "Xóa mọi ô trống mà không tìm hiểu"], answer: 1, explanation: "Giữ bản gốc và kiểm tra kết quả giúp phát hiện biến đổi sai hoặc mất bản ghi." }
            },
            {
                id: "2-2", title: "Hàm tính toán, logic và tra cứu", duration: "13 phút",
                content: `<p class="lesson-lead">Hàm Excel giúp tổng hợp và đối chiếu dữ liệu có thể lặp lại. Chọn hàm theo câu hỏi, kiểm tra kiểu dữ liệu và xác nhận công thức trên vài bản ghi mẫu.</p>
                    <ul><li><code>SUMIF</code> cộng các giá trị thỏa điều kiện; <code>COUNTIF</code> đếm các giá trị thỏa điều kiện.</li><li><code>IF</code> và <code>IFS</code> phân nhánh theo điều kiện; <code>IFERROR</code> xử lý lỗi hiển thị nhưng không nên che lỗi dữ liệu cần điều tra.</li><li><code>VLOOKUP</code>, <code>INDEX/MATCH</code> và <code>XLOOKUP</code> tra cứu giá trị tương ứng giữa các bảng.</li></ul>
                    <pre><code>=SUMIF(B2:B100,"Miền Bắc",C2:C100)
=COUNTIF(D2:D100,"Hoàn tất")
=IFERROR(XLOOKUP(A2,MaSP,TenSP),"Không tìm thấy")</code></pre>
                    <div class="lesson-callout"><strong>Kiểm tra:</strong> xác nhận vùng tra cứu, kiểu khớp, khóa duy nhất và cách xử lý giá trị không tìm thấy.</div>`,
                quiz: { question: "Hàm nào phù hợp để đếm số dòng thỏa một điều kiện?", options: ["COUNTIF", "SUMIF", "XLOOKUP"], answer: 0, explanation: "COUNTIF đếm số ô trong vùng thỏa điều kiện đã cho." }
            },
            {
                id: "2-3", title: "Pivot Table, Slicer và dashboard Excel", duration: "12 phút",
                content: `<p class="lesson-lead">Pivot Table giúp nhóm và tổng hợp dữ liệu mà không cần viết công thức cho từng nhóm. Trước khi tạo Pivot, hãy đảm bảo tiêu đề cột không trống và dữ liệu ở dạng bảng phẳng.</p>
                    <ol class="step-list"><li>Đặt trường phân loại vào Rows/Columns.</li><li>Đặt chỉ số cần tổng hợp vào Values và chọn phép tính đúng (Sum, Count, Average).</li><li>Dùng Slicer hoặc Timeline để lọc tương tác theo danh mục/thời gian.</li><li>Thiết kế dashboard với thông điệp chính, biểu đồ phù hợp và bộ lọc dễ hiểu.</li></ol>
                    <p>Power Query có thể hỗ trợ nhập và biến đổi dữ liệu theo bước; Power Pivot hỗ trợ mô hình dữ liệu và quan hệ phức tạp hơn.</p>`,
                quiz: { question: "Slicer trong Excel Pivot thường dùng để làm gì?", options: ["Lọc Pivot Table bằng điều khiển tương tác", "Tạo mật khẩu cho workbook", "Tự động sửa mọi lỗi dữ liệu"], answer: 0, explanation: "Slicer cung cấp bộ lọc trực quan, có thể kết nối với một hoặc nhiều Pivot Table." }
            }
        ]
    },
    {
        id: "module-3",
        vietnameseTitle: "Trực quan hóa và dashboard với Excel, Cognos",
        lessons: [
            {
                id: "3-1", title: "Chọn biểu đồ và kể chuyện bằng dữ liệu", duration: "10 phút",
                content: `<p class="lesson-lead">Biểu đồ tốt giúp người xem nhanh chóng hiểu một thông điệp. Bắt đầu từ câu hỏi, chọn cách mã hóa trực quan phù hợp rồi loại bỏ yếu tố gây nhiễu.</p>
                    <ul><li><strong>So sánh:</strong> biểu đồ cột/thanh với thang đo rõ ràng.</li><li><strong>Xu hướng theo thời gian:</strong> biểu đồ đường; giữ thứ tự thời gian liên tục.</li><li><strong>Cấu phần:</strong> stacked bar/area khi cần xem thành phần và tổng.</li><li><strong>Phân phối:</strong> histogram hoặc boxplot để thấy độ phân tán và ngoại lệ.</li></ul>
                    <p>Data storytelling kết hợp dữ liệu, bối cảnh và kết luận. Ghi rõ nguồn, khoảng thời gian, đơn vị đo và giới hạn; không dùng trục hoặc màu sắc gây hiểu nhầm.</p>`,
                quiz: { question: "Loại biểu đồ nào thường phù hợp để thể hiện xu hướng doanh thu theo tháng?", options: ["Biểu đồ đường", "Biểu đồ tròn 3D", "Bảng màu không có trục"], answer: 0, explanation: "Biểu đồ đường biểu diễn thứ tự và biến động liên tục theo thời gian." }
            },
            {
                id: "3-2", title: "Dashboard tương tác trong Excel", duration: "10 phút",
                content: `<p class="lesson-lead">Dashboard nên tập trung vào một nhóm câu hỏi cụ thể thay vì gom thật nhiều biểu đồ. Thiết kế thứ tự đọc từ chỉ số quan trọng đến phần giải thích.</p>
                    <p>Dùng Pivot Chart và Slicer để lọc tương tác. Có thể kết nối một Slicer với nhiều Pivot Table tương thích để các biểu đồ cùng phản hồi. Combo Chart hữu ích khi cần so sánh chuỗi khác đơn vị, nhưng cần nhãn và trục rõ ràng.</p>
                    <h2>Rà soát trước khi chia sẻ</h2><ul><li>Chỉ số và bộ lọc có nhãn rõ.</li><li>Đơn vị, phạm vi ngày và nguồn dữ liệu được nêu.</li><li>Không để bộ lọc tạo ra tổng số gây hiểu nhầm.</li><li>Kiểm tra hoạt động khi mở lại workbook.</li></ul>`,
                quiz: { question: "Vì sao cần ghi đơn vị và phạm vi ngày trên dashboard?", options: ["Để người xem diễn giải đúng các chỉ số", "Để tăng số lượng biểu đồ", "Để thay thế việc kiểm tra dữ liệu"], answer: 0, explanation: "Đơn vị và phạm vi giúp người xem hiểu chính xác số liệu đang được trình bày." }
            },
            {
                id: "3-3", title: "Khám phá IBM Cognos Analytics", duration: "11 phút",
                content: `<p class="lesson-lead">IBM Cognos Analytics là nền tảng phân tích và báo cáo doanh nghiệp. Quy trình học trong tài liệu gồm tải dữ liệu, khám phá dữ liệu, tổ chức Data Module và xây dựng dashboard.</p>
                    <ol class="step-list"><li>Kiểm tra nguồn và quyền sử dụng dữ liệu trước khi tải.</li><li>Khám phá trường dữ liệu, kiểu dữ liệu và chất lượng.</li><li>Tạo Data Module có quan hệ và tên trường dễ hiểu.</li><li>Xây dựng dashboard nhiều trang, dùng bộ lọc toàn cục khi cần.</li><li>Chia sẻ báo cáo theo quyền truy cập phù hợp và ghi lại nguồn.</li></ol>
                    <div class="lesson-callout"><strong>Lưu ý:</strong> Tính năng và giao diện Cognos tùy phiên bản/thiết lập của tổ chức; hãy thực hành theo môi trường được cấp.</div>`,
                quiz: { question: "Data Module trong quy trình Cognos có vai trò gì?", options: ["Tổ chức dữ liệu và các quan hệ dùng cho phân tích", "Thay thế hoàn toàn nguồn dữ liệu", "Tạo ảnh nền cho dashboard"], answer: 0, explanation: "Data Module mô hình hóa và tổ chức dữ liệu để báo cáo có thể sử dụng nhất quán." }
            }
        ]
    },
    {
        id: "module-4",
        vietnameseTitle: "Python cho Data Science và AI",
        lessons: [
            {
                id: "4-1", title: "Python, kiểu dữ liệu và điều khiển luồng", duration: "12 phút",
                content: `<p class="lesson-lead">Python là ngôn ngữ phổ biến cho xử lý và phân tích dữ liệu. Có thể thực hành theo từng ô trong Jupyter Notebook, kết hợp mã, ghi chú và kết quả.</p>
                    <pre><code>revenue = [120, 135, 150]
total = sum(revenue)
average = total / len(revenue)

if average >= 140:
    print("Đạt mục tiêu")
else:
    print("Cần phân tích thêm")</code></pre>
                    <p>Nắm các kiểu dữ liệu cơ bản (số, chuỗi, boolean, list, dictionary), vòng lặp và hàm. Chia mã thành hàm nhỏ, đặt tên có nghĩa và kiểm tra đầu vào.</p>`,
                quiz: { question: "Lợi ích của việc đóng gói thao tác lặp lại thành hàm là gì?", options: ["Tái sử dụng và kiểm tra logic dễ hơn", "Bảo đảm dữ liệu không bao giờ sai", "Tự động cài mọi thư viện"], answer: 0, explanation: "Hàm giúp tổ chức logic, giảm lặp và kiểm thử từng phần." }
            },
            {
                id: "4-2", title: "NumPy và Pandas cho dữ liệu dạng bảng", duration: "13 phút",
                content: `<p class="lesson-lead">NumPy cung cấp cấu trúc mảng và phép toán số hiệu quả; Pandas cung cấp Series và DataFrame để làm việc với dữ liệu có nhãn.</p>
                    <pre><code>import numpy as np
import pandas as pd

values = np.array([10, 20, 30])
df = pd.DataFrame({"region": ["Bắc", "Nam"], "sales": [120, 150]})
print(df.groupby("region")["sales"].sum())</code></pre>
                    <p>Đọc dữ liệu, xem <code>head()</code>, <code>info()</code>, kiểm tra kiểu và giá trị thiếu trước khi tổng hợp. Tránh giả định dữ liệu sạch chỉ vì mã chạy thành công.</p>`,
                quiz: { question: "Cấu trúc DataFrame của Pandas phù hợp nhất với dạng dữ liệu nào?", options: ["Bảng gồm hàng và cột có nhãn", "Ảnh bitmap", "Chỉ một giá trị số"], answer: 0, explanation: "DataFrame biểu diễn dữ liệu dạng bảng với hàng và cột." }
            },
            {
                id: "4-3", title: "REST API và thu thập dữ liệu web cơ bản", duration: "10 phút",
                content: `<p class="lesson-lead">Dữ liệu cho phân tích có thể đến từ tệp, database hoặc API. Trước khi thu thập, xác nhận quyền truy cập, điều khoản sử dụng, giới hạn tốc độ và cách xử lý dữ liệu cá nhân.</p>
                    <p>REST API thường trả dữ liệu theo JSON. Kiểm tra mã trạng thái, cấu trúc phản hồi, phân trang và lỗi mạng. Web scraping chỉ nên thực hiện khi được phép, tôn trọng robots/điều khoản và không vượt cơ chế kiểm soát truy cập.</p>
                    <div class="lesson-callout"><strong>Bảo mật:</strong> Không ghi API token vào notebook được chia sẻ; dùng biến môi trường hoặc kho bí mật phù hợp.</div>`,
                quiz: { question: "Trước khi lấy dữ liệu từ một website hoặc API, điều gì cần được xác nhận?", options: ["Quyền truy cập và điều khoản sử dụng", "Chỉ cần biết địa chỉ URL", "Có thể bỏ qua giới hạn tốc độ"], answer: 0, explanation: "Quyền truy cập, điều khoản và giới hạn cần được tuân thủ khi thu thập dữ liệu." }
            }
        ]
    },
    {
        id: "module-5",
        vietnameseTitle: "Dự án Python cho Data Science",
        lessons: [
            {
                id: "5-1", title: "Xác định câu hỏi và thu thập dữ liệu dự án", duration: "12 phút",
                content: `<p class="lesson-lead">Dự án phân tích bắt đầu bằng một câu hỏi có thể trả lời và dữ liệu phù hợp. Tài liệu gợi ý dự án tài chính/chứng khoán thực tế bằng cách thu thập dữ liệu web rồi trực quan hóa.</p>
                    <ol class="step-list"><li>Xác định đối tượng, khoảng thời gian và chỉ số cần tìm hiểu.</li><li>Chọn nguồn dữ liệu được phép sử dụng; ghi lại nguồn và thời điểm truy xuất.</li><li>Thu thập có kiểm soát, kiểm tra lỗi, thiếu trang và định dạng.</li><li>Lưu bản dữ liệu thô riêng trước khi làm sạch.</li></ol>
                    <p>Không đưa ra khuyến nghị đầu tư chỉ dựa trên biểu đồ mô tả; dữ liệu lịch sử không bảo đảm kết quả tương lai.</p>`,
                quiz: { question: "Vì sao nên lưu riêng bản dữ liệu thô trước khi làm sạch?", options: ["Để có thể truy vết và lặp lại các bước xử lý", "Để tránh phải ghi nguồn", "Để bảo đảm mọi phân tích đều đúng"], answer: 0, explanation: "Bản thô giúp kiểm tra lại nguồn và tái tạo quy trình biến đổi." }
            },
            {
                id: "5-2", title: "Phân tích, trực quan hóa và trình bày dự án", duration: "14 phút",
                content: `<p class="lesson-lead">Một dự án nhỏ nhưng có thể tái lập thường thuyết phục hơn một biểu đồ đẹp nhưng không rõ nguồn và phương pháp.</p>
                    <ul><li>Chuẩn hóa ngày, số và đơn vị; xử lý thiếu/duplicate có chủ đích.</li><li>Tính các chỉ số đã xác định, kiểm tra các trường hợp biên.</li><li>Trực quan hóa xu hướng và phân phối, ghi rõ trục và đơn vị.</li><li>Viết README gồm câu hỏi, nguồn dữ liệu, cách chạy, giới hạn và kết luận.</li></ul>
                    <p>Tách notebook thu thập, làm sạch, phân tích và biểu đồ khi dự án lớn dần; không cam kết hiệu quả tài chính từ dữ liệu lịch sử.</p>`,
                quiz: { question: "Một README dự án dữ liệu tốt nên gồm những gì?", options: ["Câu hỏi, nguồn, phương pháp, cách chạy và giới hạn", "Chỉ ảnh biểu đồ", "Mật khẩu API để người khác chạy"], answer: 0, explanation: "Thông tin về nguồn, phương pháp và cách tái lập giúp người khác đánh giá dự án." }
            }
        ]
    },
    {
        id: "module-6",
        vietnameseTitle: "Database và SQL cho Data Science với Python",
        lessons: [
            {
                id: "6-1", title: "RDBMS, bảng và SQL cơ bản", duration: "12 phút",
                content: `<p class="lesson-lead">RDBMS lưu dữ liệu trong các bảng có quan hệ. SQL là ngôn ngữ khai báo để định nghĩa cấu trúc và truy vấn dữ liệu.</p>
                    <ul><li><strong>DDL</strong> định nghĩa cấu trúc như bảng và chỉ mục; <strong>DML</strong> thao tác dữ liệu.</li><li><code>SELECT</code> chọn cột; <code>WHERE</code> lọc hàng; <code>DISTINCT</code> loại giá trị trùng trong kết quả; <code>LIKE</code> so khớp mẫu.</li></ul>
                    <pre><code>SELECT DISTINCT region
FROM customers
WHERE region LIKE 'N%';</code></pre>
                    <p>Chỉ chọn các cột cần thiết, kiểm tra kiểu dữ liệu và hiểu ý nghĩa khóa trước khi nối bảng.</p>`,
                quiz: { question: "Mệnh đề WHERE trong truy vấn SQL dùng để làm gì?", options: ["Lọc các hàng theo điều kiện", "Đổi tên cơ sở dữ liệu", "Vẽ biểu đồ kết quả"], answer: 0, explanation: "WHERE giới hạn các hàng thỏa một hoặc nhiều điều kiện." }
            },
            {
                id: "6-2", title: "Hàm tổng hợp, GROUP BY và subquery", duration: "11 phút",
                content: `<p class="lesson-lead">Hàm tổng hợp biến nhiều bản ghi thành chỉ số như tổng, trung bình hoặc số lượng. GROUP BY tạo nhóm; HAVING lọc nhóm sau khi tổng hợp.</p>
                    <pre><code>SELECT region, COUNT(order_id) AS order_count,
       SUM(total_amount) AS revenue
FROM orders
GROUP BY region
HAVING SUM(total_amount) > 50000
ORDER BY revenue DESC;</code></pre>
                    <p>Subquery là truy vấn lồng bên trong truy vấn khác. Xác nhận mức độ hạt (grain) của dữ liệu để không vô tình đếm hoặc cộng nhiều lần sau JOIN.</p>`,
                quiz: { question: "Mệnh đề nào lọc kết quả sau khi GROUP BY đã tổng hợp?", options: ["HAVING", "WHERE", "DISTINCT"], answer: 0, explanation: "HAVING lọc các nhóm dựa trên kết quả tổng hợp." }
            },
            {
                id: "6-3", title: "JOIN, View và Stored Procedure", duration: "12 phút",
                content: `<p class="lesson-lead">JOIN kết hợp hàng từ các bảng theo điều kiện liên kết. INNER JOIN giữ các cặp khớp; LEFT JOIN giữ mọi hàng bên trái và ghép dữ liệu khớp từ bảng phải.</p>
                    <pre><code>SELECT c.region, COUNT(o.order_id) AS orders
FROM customers AS c
LEFT JOIN orders AS o ON c.customer_id = o.customer_id
GROUP BY c.region;</code></pre>
                    <p>Kiểm tra số dòng và khóa sau JOIN để phát hiện nhân bản. View lưu định nghĩa truy vấn; Stored Procedure là thủ tục lưu trữ được hệ quản trị hỗ trợ và cú pháp thay đổi theo nền tảng.</p>`,
                quiz: { question: "LEFT JOIN trả về điều gì?", options: ["Tất cả hàng bên trái và dữ liệu bên phải nếu khớp", "Chỉ các hàng không khớp ở bên phải", "Luôn trả một hàng duy nhất"], answer: 0, explanation: "LEFT JOIN giữ toàn bộ hàng của bảng trái và ghép dữ liệu bên phải khi điều kiện khớp." }
            },
            {
                id: "6-4", title: "Kết nối SQLite và Pandas", duration: "10 phút",
                content: `<p class="lesson-lead">Có thể dùng thư viện chuẩn <code>sqlite3</code> để kết nối SQLite và đọc kết quả SQL vào Pandas DataFrame.</p>
                    <pre><code>import sqlite3
import pandas as pd

with sqlite3.connect("company_sales.db") as conn:
    query = """
        SELECT c.region, COUNT(o.order_id) AS orders,
               SUM(o.total_amount) AS revenue
        FROM customers c
        LEFT JOIN orders o ON c.customer_id = o.customer_id
        GROUP BY c.region
    """
    result = pd.read_sql_query(query, conn)
print(result.head())</code></pre>
                    <div class="lesson-callout"><strong>An toàn:</strong> Dùng tham số truy vấn cho giá trị đầu vào; không nối chuỗi dữ liệu người dùng vào SQL.</div>`,
                quiz: { question: "Cách nào an toàn hơn khi đưa giá trị đầu vào vào truy vấn SQL?", options: ["Dùng truy vấn tham số hóa", "Nối chuỗi đầu vào trực tiếp vào SQL", "Chèn giá trị vào comment SQL"], answer: 0, explanation: "Tham số hóa tách dữ liệu khỏi câu lệnh, giảm nguy cơ SQL injection." }
            }
        ]
    },
    {
        id: "module-7",
        vietnameseTitle: "Phân tích dữ liệu với Python",
        lessons: [
            {
                id: "7-1", title: "Data wrangling và xử lý dữ liệu thiếu", duration: "12 phút",
                content: `<p class="lesson-lead">Data wrangling biến dữ liệu thô thành dạng phù hợp cho phân tích. Trước khi thay đổi dữ liệu, xác định vì sao giá trị thiếu xuất hiện và ảnh hưởng của từng lựa chọn.</p>
                    <ul><li>Dùng Pandas để kiểm tra thiếu, trùng, kiểu và giá trị ngoài phạm vi.</li><li>Chuẩn hóa thang đo khi thuật toán hoặc so sánh yêu cầu.</li><li>Binning gom giá trị liên tục thành nhóm có ý nghĩa nghiệp vụ.</li><li>One-hot encoding biểu diễn biến phân loại thành các cột nhị phân khi cần cho mô hình.</li></ul>
                    <p>Không áp dụng cùng một cách điền thiếu cho mọi cột; ghi lại quyết định và kiểm tra phân phối trước/sau xử lý.</p>`,
                quiz: { question: "Khi phát hiện giá trị thiếu, bước nào nên làm trước?", options: ["Tìm hiểu nguyên nhân và tác động trước khi chọn cách xử lý", "Luôn thay bằng 0", "Xóa toàn bộ cột"], answer: 0, explanation: "Ý nghĩa của giá trị thiếu phụ thuộc nguồn và ngữ cảnh dữ liệu." }
            },
            {
                id: "7-2", title: "EDA, thống kê mô tả và tương quan", duration: "12 phút",
                content: `<p class="lesson-lead">Exploratory Data Analysis (EDA) giúp hiểu cấu trúc dữ liệu, phát hiện vấn đề và hình thành giả thuyết trước khi mô hình hóa.</p>
                    <p>Bắt đầu với số dòng/cột, kiểu dữ liệu, phân phối, thống kê mô tả và biểu đồ. So sánh các biến bằng scatterplot hoặc nhóm; tính tương quan để xem mối liên hệ tuyến tính.</p>
                    <div class="lesson-callout"><strong>Không suy diễn nhân quả:</strong> Tương quan không chứng minh một biến gây ra biến kia. Kiểm tra yếu tố gây nhiễu, phạm vi mẫu và cách thu thập.</div>`,
                quiz: { question: "Hệ số tương quan cao tự nó chứng minh điều gì?", options: ["Một biến chắc chắn gây ra biến còn lại", "Có mối liên hệ thống kê theo thước đo, chưa đủ để kết luận nhân quả", "Dữ liệu không có ngoại lệ"], answer: 1, explanation: "Tương quan mô tả mối liên hệ nhưng không chứng minh quan hệ nhân quả." }
            },
            {
                id: "7-3", title: "Hồi quy tuyến tính và đánh giá mô hình", duration: "14 phút",
                content: `<p class="lesson-lead">Hồi quy tuyến tính mô hình hóa mối quan hệ giữa biến mục tiêu liên tục và một hoặc nhiều đặc trưng. Chia dữ liệu thành tập huấn luyện và kiểm tra để đánh giá khả năng tổng quát hóa.</p>
                    <ul><li><strong>Train/Test split:</strong> dành dữ liệu chưa dùng khi huấn luyện để kiểm tra.</li><li><strong>MSE:</strong> trung bình bình phương sai số; nhạy với sai số lớn.</li><li><strong>R-squared:</strong> mức độ biến thiên được mô hình giải thích trong tập đánh giá; không phải bảo đảm dự đoán đúng.</li></ul>
                    <p>Tránh rò rỉ dữ liệu: không fit bước tiền xử lý trên toàn bộ dữ liệu trước khi tách tập.</p>`,
                quiz: { question: "Vì sao cần tập test riêng khi đánh giá mô hình?", options: ["Ước lượng hiệu suất trên dữ liệu chưa dùng để huấn luyện", "Tăng số lượng đặc trưng", "Bảo đảm mô hình không thiên lệch"], answer: 0, explanation: "Tập test cung cấp đánh giá độc lập hơn về khả năng tổng quát hóa." }
            }
        ]
    },
    {
        id: "module-8",
        vietnameseTitle: "Trực quan hóa dữ liệu với Python",
        lessons: [
            {
                id: "8-1", title: "Matplotlib: Figure, Axes và biểu đồ cơ bản", duration: "12 phút",
                content: `<p class="lesson-lead">Matplotlib cung cấp cấu trúc Figure (khung hình) và Axes (vùng vẽ) để tạo biểu đồ và tùy chỉnh nhãn, trục, chú giải.</p>
                    <pre><code>import matplotlib.pyplot as plt

fig, ax = plt.subplots()
ax.plot(["T1", "T2", "T3"], [120, 135, 150], marker="o")
ax.set(title="Doanh thu theo tháng", xlabel="Tháng", ylabel="Doanh thu")
plt.tight_layout()
plt.show()</code></pre>
                    <p>Chọn biểu đồ đường cho xu hướng, cột cho so sánh danh mục, scatter cho quan hệ giữa hai biến. Subplots giúp trình bày nhiều góc nhìn cùng thang đo.</p>`,
                quiz: { question: "Trong Matplotlib, đối tượng Axes đại diện cho gì?", options: ["Vùng vẽ chứa biểu đồ và nhãn trục", "Một hàng trong DataFrame", "Tệp dữ liệu nguồn"], answer: 0, explanation: "Axes là khu vực vẽ, nơi đặt biểu đồ, nhãn và chú giải." }
            },
            {
                id: "8-2", title: "Seaborn: phân phối và biểu đồ thống kê", duration: "11 phút",
                content: `<p class="lesson-lead">Seaborn xây dựng trên Matplotlib, cung cấp API thuận tiện cho biểu đồ thống kê và tích hợp với DataFrame.</p>
                    <ul><li>Histogram/KDE quan sát phân phối.</li><li>Boxplot so sánh trung vị, khoảng tứ phân vị và điểm ngoại lệ theo quy ước.</li><li>Heatmap thể hiện ma trận giá trị như tương quan.</li><li>Pairplot xem quan hệ giữa nhiều cặp biến.</li></ul>
                    <p>Biểu đồ thống kê cần được diễn giải cùng kích thước mẫu, cách lấy mẫu và định nghĩa biến.</p>`,
                quiz: { question: "Boxplot thường giúp quan sát điều gì?", options: ["Trung vị, độ phân tán và điểm ngoại lệ tiềm năng", "Chỉ tên các cột", "Mã nguồn của biểu đồ"], answer: 0, explanation: "Boxplot tóm tắt phân phối bằng trung vị, các tứ phân vị và các điểm nằm ngoài quy ước whisker." }
            },
            {
                id: "8-3", title: "Bản đồ tương tác với Folium", duration: "10 phút",
                content: `<p class="lesson-lead">Bản đồ giúp phân tích dữ liệu có tọa độ hoặc vùng địa lý. Folium hỗ trợ tạo bản đồ tương tác dựa trên hệ sinh thái Leaflet.</p>
                    <p>Có thể thêm Marker cho điểm, MarkerCluster để gom điểm dày đặc, hoặc Choropleth để tô màu theo chỉ số vùng. Kiểm tra hệ tọa độ, mức độ chính xác địa lý, quyền riêng tư và nguy cơ nhận diện cá nhân.</p>
                    <div class="lesson-callout"><strong>Thiết kế:</strong> Chú giải, đơn vị, thời gian và nguồn dữ liệu cần rõ ràng; tránh dùng màu khiến vùng có giá trị cao/thấp bị hiểu ngược.</div>`,
                quiz: { question: "MarkerCluster hữu ích nhất trong trường hợp nào?", options: ["Nhiều điểm gần nhau khiến bản đồ khó đọc", "Cần xóa dữ liệu địa lý", "Chỉ có một giá trị tổng"], answer: 0, explanation: "Cụm điểm giúp bản đồ dễ đọc hơn khi nhiều marker tập trung ở cùng khu vực." }
            },
            {
                id: "8-4", title: "Dashboard web tương tác với Plotly Dash", duration: "12 phút",
                content: `<p class="lesson-lead">Plotly Dash cho phép xây dựng dashboard web tương tác bằng Python. Callback kết nối thay đổi từ điều khiển giao diện với kết quả cập nhật.</p>
                    <ol class="step-list"><li>Chọn KPI và đối tượng sử dụng.</li><li>Tổ chức layout, bộ lọc và biểu đồ.</li><li>Viết callback nhận đầu vào, tính kết quả và cập nhật thành phần đầu ra.</li><li>Kiểm tra trường hợp dữ liệu rỗng, bộ lọc biên và tải lớn.</li></ol>
                    <p>Không để callback tin tưởng dữ liệu đầu vào của người dùng; cân nhắc quyền truy cập và không công khai dữ liệu nhạy cảm trong ứng dụng.</p>`,
                quiz: { question: "Callback trong Dash thường làm nhiệm vụ gì?", options: ["Cập nhật đầu ra giao diện dựa trên tương tác/đầu vào", "Tự làm sạch mọi dữ liệu nguồn", "Cấp quyền truy cập database"], answer: 0, explanation: "Callback liên kết input và output để cập nhật giao diện tương tác." }
            }
        ]
    },
    {
        id: "module-9",
        vietnameseTitle: "Dự án Capstone IBM Data Analyst",
        lessons: [
            {
                id: "9-1", title: "Định hình câu hỏi kinh doanh và phạm vi", duration: "12 phút",
                content: `<p class="lesson-lead">Capstone mô phỏng một dự án đầu-cuối trên bộ dữ liệu khảo sát nhà phát triển toàn cầu. Mục tiêu là biến yêu cầu rộng thành câu hỏi có thể đo lường.</p>
                    <ul><li>Xác định người ra quyết định và quyết định cần hỗ trợ.</li><li>Đặt câu hỏi nghiên cứu, KPI, đối tượng và thời gian.</li><li>Kiểm tra bộ dữ liệu đại diện đến đâu; ghi rõ sai lệch lấy mẫu và giới hạn khảo sát.</li><li>Lập kế hoạch thu thập, làm sạch, SQL, dashboard và thuyết trình.</li></ul>`,
                quiz: { question: "Bước đầu tiên hợp lý khi nhận một yêu cầu phân tích mơ hồ là gì?", options: ["Làm rõ câu hỏi kinh doanh và quyết định cần hỗ trợ", "Vẽ dashboard ngay", "Chọn mô hình phức tạp nhất"], answer: 0, explanation: "Làm rõ mục tiêu giúp xác định dữ liệu, phương pháp và chỉ số phù hợp." }
            },
            {
                id: "9-2", title: "Làm sạch dữ liệu khảo sát bằng Pandas", duration: "13 phút",
                content: `<p class="lesson-lead">Dữ liệu khảo sát có thể chứa câu trả lời thiếu, nhiều lựa chọn trong một ô, biến thể nhãn và bản ghi không phù hợp. Làm sạch phải có quy tắc có thể giải thích.</p>
                    <ol class="step-list"><li>Ghi lại nguồn, từ điển dữ liệu và phiên bản dữ liệu.</li><li>Kiểm tra bản ghi trùng, giá trị thiếu và kiểu.</li><li>Chuẩn hóa nhãn và xử lý lựa chọn nhiều đáp án.</li><li>Đối chiếu số lượng trước/sau mỗi bước.</li><li>Lưu dữ liệu sạch và mã xử lý riêng biệt.</li></ol>
                    <p>Không xóa mẫu chỉ vì chúng không phù hợp giả thuyết; nêu tiêu chí loại trừ trước và báo cáo số lượng bị loại.</p>`,
                quiz: { question: "Vì sao nên ghi lại số lượng bản ghi trước/sau khi làm sạch?", options: ["Để truy vết tác động của quy tắc xử lý", "Để làm biểu đồ nhiều màu", "Để tránh kiểm tra chất lượng"], answer: 0, explanation: "Đối chiếu số dòng giúp phát hiện mất dữ liệu ngoài dự kiến và hỗ trợ khả năng tái lập." }
            },
            {
                id: "9-3", title: "KPI, truy vấn SQL và xây dựng dashboard", duration: "14 phút",
                content: `<p class="lesson-lead">Sau khi xác định KPI, nạp dữ liệu phù hợp vào cơ sở dữ liệu và viết truy vấn có thể kiểm chứng.</p>
                    <pre><code>SELECT region, COUNT(*) AS respondent_count
FROM survey_responses
WHERE response_status = 'complete'
GROUP BY region
ORDER BY respondent_count DESC;</code></pre>
                    <p>Đối chiếu tổng số với bảng nguồn, kiểm tra điều kiện lọc và tránh cộng các bản ghi trùng. Dashboard Cognos nên trả lời các câu hỏi trọng tâm, có bộ lọc toàn cục phù hợp, nguồn dữ liệu và chú giải rõ ràng.</p>`,
                quiz: { question: "Trước khi trình bày KPI tổng hợp từ SQL, cần làm gì?", options: ["Đối chiếu với nguồn và xác nhận điều kiện lọc", "Chỉ xem truy vấn có chạy không", "Ẩn số lượng mẫu"], answer: 0, explanation: "Truy vấn chạy được chưa đủ; cần xác nhận logic và đối chiếu kết quả." }
            },
            {
                id: "9-4", title: "Trình bày kết quả và giới hạn dự án", duration: "10 phút",
                content: `<p class="lesson-lead">Một báo cáo tốt trình bày câu hỏi, phương pháp, phát hiện và đề xuất theo thứ tự dễ hiểu; đồng thời nêu rõ điều dữ liệu không thể kết luận.</p>
                    <ul><li>Mở đầu bằng mục tiêu và phát hiện chính.</li><li>Dùng hình ảnh hỗ trợ, không thay thế phần giải thích.</li><li>Nêu quy mô mẫu, nguồn, thời gian và giới hạn.</li><li>Liên kết từng đề xuất với bằng chứng; phân biệt sự kiện và giả thuyết.</li><li>Đưa ra bước tiếp theo có thể đo lường.</li></ul>
                    <div class="lesson-callout"><strong>Hồ sơ năng lực:</strong> Chỉ công khai dữ liệu được phép; loại bỏ PII và thông tin nội bộ.</div>`,
                quiz: { question: "Khi dữ liệu khảo sát không đại diện cho toàn bộ dân số, báo cáo nên làm gì?", options: ["Nêu giới hạn và tránh khái quát quá mức", "Ẩn phương pháp lấy mẫu", "Khẳng định kết quả áp dụng cho mọi người"], answer: 0, explanation: "Nêu giới hạn giúp người đọc hiểu phạm vi áp dụng của kết quả." }
            }
        ]
    },
    {
        id: "module-10",
        vietnameseTitle: "Generative AI cho nghề phân tích dữ liệu",
        lessons: [
            {
                id: "10-1", title: "LLM và vai trò của GenAI trong phân tích", duration: "9 phút",
                content: `<p class="lesson-lead">Mô hình ngôn ngữ lớn (LLM) có thể hỗ trợ diễn giải câu hỏi, tạo bản nháp mã, tóm tắt và giải thích. Công cụ như ChatGPT hay IBM watsonx có tính năng và chính sách khác nhau.</p>
                    <p>Dùng AI như trợ lý: kiểm tra cú pháp và kết quả mã, xác minh nguồn, thử với mẫu dữ liệu an toàn và tuân thủ quy định tổ chức. Không gửi dữ liệu khách hàng hoặc doanh nghiệp lên dịch vụ công cộng nếu chưa được phê duyệt.</p>`,
                quiz: { question: "Vai trò phù hợp của GenAI trong phân tích dữ liệu là gì?", options: ["Trợ lý tạo bản nháp cần được kiểm tra", "Nguồn sự thật không cần xác minh", "Thay thế hoàn toàn chuyên gia dữ liệu"], answer: 0, explanation: "AI có thể tăng tốc công việc nhưng kết quả cần được xác minh bởi con người." }
            },
            {
                id: "10-2", title: "Prompt engineering cho SQL và Python", duration: "11 phút",
                content: `<p class="lesson-lead">Một yêu cầu hiệu quả nêu vai trò, bối cảnh, nhiệm vụ, ràng buộc và định dạng đầu ra. Với dữ liệu, cung cấp schema giả lập và ví dụ nhỏ thay vì dữ liệu nhạy cảm.</p>
                    <pre><code>Bối cảnh: bảng orders(order_id, region, total_amount, order_date).
Nhiệm vụ: viết SQL tính doanh thu theo vùng trong năm 2025.
Ràng buộc: chỉ dùng cột đã nêu; giải thích giả định ngày.
Đầu ra: truy vấn SQL và 3 kiểm tra kết quả.</code></pre>
                    <p>Yêu cầu AI giải thích giả định và tạo test case. Chạy truy vấn trong môi trường an toàn, kiểm tra logic với kết quả độc lập trước khi dùng.</p>`,
                quiz: { question: "Khi nhờ AI viết SQL, thông tin nào giúp giảm việc tự suy diễn schema?", options: ["Cung cấp tên bảng/cột và ràng buộc rõ ràng", "Chỉ nói “viết query tốt nhất”", "Đưa mật khẩu database vào prompt"], answer: 0, explanation: "Schema và yêu cầu cụ thể giúp mô hình tạo truy vấn phù hợp hơn; bí mật không được đưa vào prompt." }
            },
            {
                id: "10-3", title: "Tự động hóa EDA, insight và bảo mật AI", duration: "12 phút",
                content: `<p class="lesson-lead">AI có thể hỗ trợ tạo checklist EDA hoặc tóm tắt kết quả, nhưng cần kiểm tra số liệu gốc và diễn giải.</p>
                    <h2>Quy trình kiểm soát</h2><ol class="step-list"><li>Ẩn danh hóa PII và loại bỏ secrets trước khi dùng.</li><li>Yêu cầu mô hình chỉ dựa trên bảng/tóm tắt đã cung cấp, nêu điều chưa biết.</li><li>Đối chiếu insight với truy vấn, biểu đồ và mẫu dữ liệu.</li><li>Rà soát bias, ảo giác, quyền riêng tư và chính sách/GDPR áp dụng.</li><li>Con người duyệt nội dung trước khi chia sẻ.</li></ol>
                    <div class="lesson-callout"><strong>Không nhập dữ liệu thật nhạy cảm:</strong> Dùng dữ liệu giả lập hoặc dữ liệu đã được tổ chức cho phép.</div>`,
                quiz: { question: "Cách nào phù hợp để dùng AI hỗ trợ EDA an toàn hơn?", options: ["Ẩn danh hóa dữ liệu, giới hạn nguồn và kiểm chứng insight", "Gửi toàn bộ dữ liệu khách hàng để AI tự chọn", "Tin mọi tương quan AI nêu ra"], answer: 0, explanation: "Ẩn danh hóa, giới hạn ngữ cảnh và xác minh giúp giảm rủi ro riêng tư và sai lệch." }
            }
        ]
    },
    {
        id: "module-11",
        vietnameseTitle: "Hướng nghiệp và chuẩn bị phỏng vấn",
        lessons: [
            {
                id: "11-1", title: "Thị trường việc làm và lộ trình phát triển", duration: "9 phút",
                content: `<p class="lesson-lead">Nhu cầu của vị trí Data Analyst khác nhau theo ngành và tổ chức. Đọc mô tả công việc để nhận diện kỹ năng cần thiết thay vì dựa vào một danh sách công cụ chung.</p>
                    <p>Vai trò đầu vào thường yêu cầu SQL, bảng tính, trực quan hóa, giao tiếp và tư duy nghiệp vụ; một số nơi ưu tiên Python hoặc nền tảng BI. Phát triển lên cấp cao hơn cần kỹ năng thiết kế phân tích, quản trị chất lượng, ảnh hưởng đến quyết định và phối hợp liên chức năng.</p>`,
                quiz: { question: "Cách nào tốt để xác định kỹ năng cần ưu tiên cho một vị trí cụ thể?", options: ["Phân tích các yêu cầu trong tin tuyển dụng mục tiêu", "Học mọi công cụ cùng lúc", "Chỉ dựa vào tên chức danh"], answer: 0, explanation: "Yêu cầu tuyển dụng cụ thể phản ánh công cụ và kỹ năng mà tổ chức đang tìm." }
            },
            {
                id: "11-2", title: "CV chuẩn ATS, LinkedIn và portfolio GitHub", duration: "12 phút",
                content: `<p class="lesson-lead">CV và portfolio nên chứng minh năng lực bằng dự án có thể kiểm tra, không chỉ liệt kê công nghệ.</p>
                    <ul><li>CV: bố cục rõ, thuật ngữ sát vị trí, thành tựu có số liệu trung thực.</li><li>LinkedIn: tiêu đề và phần giới thiệu nêu kỹ năng, lĩnh vực quan tâm.</li><li>GitHub: README, dữ liệu nguồn/quyền sử dụng, mã có thể chạy, ảnh dashboard và giới hạn phân tích.</li></ul>
                    <p>Không công khai dữ liệu cá nhân, dữ liệu doanh nghiệp hoặc secrets trong repository. Dùng dữ liệu công khai được cấp phép hoặc dữ liệu tổng hợp giả lập.</p>`,
                quiz: { question: "Điều gì làm portfolio dự án phân tích đáng tin cậy hơn?", options: ["README có nguồn, phương pháp, cách chạy và giới hạn", "Chỉ có ảnh biểu đồ không lời giải", "Đăng thông tin khách hàng thật"], answer: 0, explanation: "Tài liệu rõ ràng giúp nhà tuyển dụng đánh giá cách làm và tái lập kết quả." }
            },
            {
                id: "11-3", title: "Phỏng vấn kỹ thuật, STAR và đàm phán", duration: "13 phút",
                content: `<p class="lesson-lead">Chuẩn bị phỏng vấn kết hợp luyện công cụ và kể câu chuyện giải quyết vấn đề.</p>
                    <h2>Ôn tập và trình bày</h2><ul><li>SQL: lọc, nhóm, JOIN, subquery và kiểm tra grain.</li><li>Python/Pandas: làm sạch, tổng hợp, xử lý thiếu và giải thích lựa chọn.</li><li>Case study: làm rõ mục tiêu, chỉ số, dữ liệu, phân tích và đề xuất.</li><li>STAR: Situation, Task, Action, Result để mô tả tình huống hành vi; nêu rõ đóng góp cá nhân.</li></ul>
                    <p>Khi đàm phán, nghiên cứu mức lương theo thị trường và phạm vi vai trò; trao đổi chuyên nghiệp về tổng đãi ngộ, kỳ vọng và các điều kiện liên quan.</p>`,
                quiz: { question: "Trong mô hình STAR, chữ A đại diện cho điều gì?", options: ["Action — hành động bạn thực hiện", "Analysis — bảng dashboard", "Agreement — mức lương"], answer: 0, explanation: "STAR gồm Situation, Task, Action và Result." }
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
                content: `<p class="lesson-lead">Video bổ trợ giới thiệu Python, những người có thể học ngôn ngữ này và thời gian học dự kiến. Nội dung giúp bạn tham khảo thêm khi học Python cho phân tích dữ liệu.</p>
                    <video class="lesson-video" controls preload="metadata" playsinline aria-label="Video giới thiệu học Python">
                        <source src="assets/videos/google-data-analytics-python-intro.mp4" type="video/mp4">
                        Trình duyệt của bạn không hỗ trợ phát video MP4.
                    </video>
                    <p class="lesson-video-note">Dùng các nút điều khiển trên video để phát, tạm dừng hoặc điều chỉnh âm lượng. Đây là tài liệu bổ trợ, không phải nội dung chứng chỉ chính thức của IBM.</p>`
            }
        ]
    }
];

window.courseLearning = {
    id: "ibm-data-analyst",
    provider: "Chứng chỉ Chuyên môn IBM",
    title: "IBM Data Analyst",
    modules: ibmDataCourse
};
