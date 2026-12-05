const googleDataCourse = [
    {
        id: "module-1",
        title: "Foundations: Data, Data, Everywhere",
        vietnameseTitle: "Nền tảng: Dữ liệu ở khắp mọi nơi",
        lessons: [
            {
                id: "1-1",
                title: "Phân tích dữ liệu và quy trình 6 giai đoạn",
                duration: "12 phút",
                content: `
                    <p class="lesson-lead">Phân tích dữ liệu là quá trình thu thập, chuyển đổi và tổ chức dữ liệu để rút ra kết luận, đưa ra dự đoán và hỗ trợ quyết định dựa trên bằng chứng.</p>
                    <h2>Chu trình APPASA</h2>
                    <ol class="step-list">
                        <li><strong>Ask — Đặt câu hỏi:</strong> Làm rõ vấn đề, mục tiêu và kỳ vọng của các bên liên quan.</li>
                        <li><strong>Prepare — Chuẩn bị:</strong> Thu thập dữ liệu phù hợp từ nguồn đáng tin cậy; lưu trữ và bảo vệ dữ liệu.</li>
                        <li><strong>Process — Xử lý:</strong> Làm sạch dữ liệu, xử lý trùng lặp, lỗi định dạng, ô trống và giá trị bất thường.</li>
                        <li><strong>Analyze — Phân tích:</strong> Dùng bảng tính, SQL hoặc R để tìm xu hướng, mẫu và mối quan hệ.</li>
                        <li><strong>Share — Chia sẻ:</strong> Trình bày kết quả bằng biểu đồ, dashboard và câu chuyện dữ liệu.</li>
                        <li><strong>Act — Hành động:</strong> Chuyển insight thành đề xuất có thể thực hiện và đo lường.</li>
                    </ol>
                    <div class="lesson-callout"><strong>Ghi nhớ:</strong> Quy trình có thể lặp lại. Kết quả phân tích có thể làm nảy sinh câu hỏi mới, vì vậy hãy quay lại bước Ask khi cần.</div>
                    <h2>Ví dụ nhanh</h2>
                    <p>Một quán cà phê thấy doanh thu tháng giảm 15% nhưng lượng khách gần như không đổi. Thay vì kết luận ngay là quảng cáo kém hiệu quả, hãy hỏi liệu giá trị trung bình mỗi hóa đơn (AOV) có giảm hay tỷ lệ dùng mã khuyến mãi có tăng.</p>`,
                quiz: {
                    question: "Sau khi tìm ra xu hướng đáng chú ý trong dữ liệu, bước nào tập trung truyền đạt kết quả cho người ra quyết định?",
                    options: ["Prepare", "Share", "Process"],
                    answer: 1,
                    explanation: "Share là giai đoạn trực quan hóa và truyền đạt insight; Act là bước tiếp theo để biến insight thành hành động."
                }
            },
            {
                id: "1-2",
                title: "Tư duy phân tích và case study",
                duration: "15 phút",
                content: `
                    <p class="lesson-lead">Một nhà phân tích dữ liệu cần nhiều hơn kỹ năng viết mã. Năm kỹ năng tư duy giúp đặt dữ liệu vào đúng bối cảnh và tìm lời giải có ích.</p>
                    <ul class="concept-list">
                        <li><strong>Curiosity — Sự tò mò:</strong> Hỏi “Tại sao?” thay vì chỉ mô tả con số.</li>
                        <li><strong>Understanding context — Hiểu ngữ cảnh:</strong> Xem xét thời gian, địa điểm, mùa vụ và hoạt động kinh doanh.</li>
                        <li><strong>Technical mindset — Tư duy kỹ thuật:</strong> Chia vấn đề lớn thành các bước logic có thể kiểm tra.</li>
                        <li><strong>Data design — Thiết kế dữ liệu:</strong> Tổ chức dữ liệu theo cách phù hợp với câu hỏi, chẳng hạn theo ngày, tuần hoặc tháng.</li>
                        <li><strong>Data strategy — Chiến lược dữ liệu:</strong> Phối hợp con người, quy trình và công cụ để dữ liệu luôn hữu ích.</li>
                    </ul>
                    <h2>Case study: doanh thu quán cà phê giảm</h2>
                    <p>Lượng khách không giảm nhiều nhưng doanh thu chi nhánh Quận 1 giảm 15% so với tháng trước.</p>
                    <h3>Câu hỏi phân tích nên bắt đầu</h3>
                    <ul>
                        <li>AOV có giảm không? Khách có chuyển sang món rẻ hơn hoặc giảm món ăn kèm không?</li>
                        <li>Tỷ lệ đơn hàng sử dụng khuyến mãi có tăng so với tháng trước không?</li>
                    </ul>
                    <h3>Giả thuyết cần kiểm chứng</h3>
                    <p>Chương trình giảm giá trên ứng dụng giao đồ ăn có thể làm giảm số tiền thực thu mỗi đơn. Đây chỉ là giả thuyết; cần kiểm tra dữ liệu hóa đơn, chiết khấu và kênh bán trước khi đưa ra kết luận.</p>`,
                quiz: {
                    question: "Doanh thu giảm nhưng lượng khách ổn định. Chỉ số nào giúp kiểm tra liệu giá trị chi tiêu trung bình mỗi đơn có giảm?",
                    options: ["AOV (Average Order Value)", "Số nhân viên trong ca", "Số lượt xem trang chủ"],
                    answer: 0,
                    explanation: "AOV = doanh thu / số đơn hàng. Đây là chỉ số trực tiếp để kiểm tra giá trị trung bình của mỗi hóa đơn."
                }
            }
        ]
    },
    {
        id: "module-2",
        title: "Ask Questions to Make Data-Driven Decisions",
        vietnameseTitle: "Đặt câu hỏi để ra quyết định dựa trên dữ liệu",
        lessons: [
            {
                id: "2-1",
                title: "Đặt câu hỏi SMART",
                duration: "12 phút",
                content: `
                    <p class="lesson-lead">Câu hỏi mơ hồ thường tạo ra kết quả khó hành động. Câu hỏi SMART khoanh rõ vấn đề, cách đo và khoảng thời gian.</p>
                    <ul class="concept-list">
                        <li><strong>S — Specific:</strong> Cụ thể về sản phẩm, khu vực hoặc nhóm khách hàng.</li>
                        <li><strong>M — Measurable:</strong> Có thể trả lời bằng chỉ số hoặc quan sát xác định.</li>
                        <li><strong>A — Action-oriented:</strong> Kết quả có thể định hướng bước tiếp theo.</li>
                        <li><strong>R — Relevant:</strong> Liên quan trực tiếp đến mục tiêu kinh doanh.</li>
                        <li><strong>T — Time-bound:</strong> Xác định khung thời gian.</li>
                    </ul>
                    <div class="lesson-callout"><strong>Ví dụ:</strong> Thay “Khách hàng có thích ứng dụng không?” bằng “Tỷ lệ người dùng quay lại sử dụng thanh toán một chạm ít nhất hai lần trong 30 ngày sau khi ra mắt là bao nhiêu?”</div>
                    <p>Trước khi truy vấn dữ liệu, hãy xác định đơn vị phân tích (người dùng, giao dịch hay ngày), định nghĩa chỉ số và mốc so sánh.</p>`,
                quiz: {
                    question: "Câu hỏi nào có phạm vi SMART rõ nhất để đánh giá một chiến dịch TikTok?",
                    options: [
                        "Khách hàng có thích TikTok không?",
                        "Tỷ lệ chuyển đổi và chi phí mỗi đơn hàng từ TikTok trong 14 ngày chạy chiến dịch là bao nhiêu so với mục tiêu?",
                        "TikTok có phải mạng xã hội phổ biến không?"
                    ],
                    answer: 1,
                    explanation: "Câu hỏi chỉ rõ kênh, chỉ số đo, thời gian và mục tiêu so sánh nên hỗ trợ quyết định cụ thể."
                }
            },
            {
                id: "2-2",
                title: "Dữ liệu định lượng và định tính",
                duration: "10 phút",
                content: `
                    <p class="lesson-lead">Hai loại dữ liệu thường bổ sung cho nhau: một loại mô tả điều gì đang xảy ra, loại còn lại giúp tìm hiểu lý do.</p>
                    <div class="lesson-table-wrap"><table class="lesson-table">
                        <thead><tr><th>Đặc điểm</th><th>Định lượng</th><th>Định tính</th></tr></thead>
                        <tbody>
                            <tr><th>Bản chất</th><td>Số đo, số lượng, tỷ lệ</td><td>Mô tả, ý kiến, cảm xúc, lý do</td></tr>
                            <tr><th>Câu hỏi thường gặp</th><td>“Bao nhiêu?”, “Khi nào?”</td><td>“Tại sao?”, “Như thế nào?”</td></tr>
                            <tr><th>Ví dụ</th><td>Doanh thu 500 triệu; tỷ lệ rời bỏ 12%</td><td>Phản hồi khách hàng: “Ứng dụng thường bị văng khi thanh toán”</td></tr>
                        </tbody>
                    </table></div>
                    <p>Khi tỷ lệ hủy đơn tăng, dữ liệu thời gian giao hàng có thể mô tả mức tăng; nội dung phàn nàn giúp giải thích nguyên nhân. Hãy xem nguồn, cách thu thập và giới hạn của từng loại.</p>`,
                quiz: {
                    question: "Tỷ lệ hủy đơn tăng 20%. Dữ liệu nào là định tính và có thể giúp giải thích nguyên nhân?",
                    options: [
                        "Thời gian giao hàng trung bình tăng từ 25 lên 45 phút",
                        "Nội dung tin nhắn khách gửi cho bộ phận chăm sóc khách hàng về lý do hủy",
                        "Số tài xế hoạt động giờ cao điểm giảm 15%"
                    ],
                    answer: 1,
                    explanation: "Nội dung tin nhắn là mô tả bằng văn bản; hai lựa chọn còn lại là số liệu định lượng."
                }
            },
            {
                id: "2-3",
                title: "Phạm vi công việc (SOW)",
                duration: "8 phút",
                content: `
                    <p class="lesson-lead">Thống nhất Scope of Work (SOW) với stakeholder giúp nhóm hiểu rõ kết quả cần bàn giao và hạn chế việc làm lại do kỳ vọng không thống nhất.</p>
                    <ul class="concept-list">
                        <li><strong>Deliverables:</strong> Sản phẩm bàn giao như bảng tính, dashboard hoặc bài thuyết trình.</li>
                        <li><strong>Timeline:</strong> Thời hạn và mốc hoàn thành từng giai đoạn.</li>
                        <li><strong>Milestones:</strong> Các cột mốc để rà soát và xác nhận tiến độ.</li>
                        <li><strong>Reports:</strong> Tần suất và hình thức cập nhật cho stakeholder.</li>
                    </ul>
                    <h2>Checklist khởi động dự án</h2>
                    <ol class="step-list">
                        <li>Viết lại vấn đề kinh doanh bằng câu ngắn, kiểm tra stakeholder có đồng ý không.</li>
                        <li>Xác định chỉ số thành công, nguồn dữ liệu, phạm vi thời gian và những gì nằm ngoài phạm vi.</li>
                        <li>Ghi người duyệt, thời hạn, sản phẩm bàn giao và lịch cập nhật.</li>
                    </ol>`,
                quiz: {
                    question: "Trong SOW, mục nào mô tả các sản phẩm nhà phân tích sẽ nộp?",
                    options: ["Deliverables", "Timeline", "Reports"],
                    answer: 0,
                    explanation: "Deliverables liệt kê các sản phẩm bàn giao; Timeline mô tả thời gian, Reports mô tả cập nhật định kỳ."
                }
            }
        ]
    },
    {
        id: "module-3",
        title: "Prepare Data for Exploration",
        vietnameseTitle: "Chuẩn bị dữ liệu để khám phá",
        lessons: [
            {
                id: "3-1",
                title: "Nguồn dữ liệu và quyền sở hữu",
                duration: "10 phút",
                content: `
                    <p class="lesson-lead">Trước khi phân tích, hãy tìm hiểu dữ liệu được tạo ra ở đâu, ai thu thập dữ liệu và liệu nguồn đó có phù hợp với câu hỏi hay không.</p>
                    <ul class="concept-list">
                        <li><strong>First-party data:</strong> Tổ chức trực tiếp thu thập từ khách hàng, ví dụ lịch sử mua hàng hoặc dữ liệu POS.</li>
                        <li><strong>Second-party data:</strong> Dữ liệu do một tổ chức khác thu thập trực tiếp rồi chia sẻ hoặc cung cấp cho đối tác.</li>
                        <li><strong>Third-party data:</strong> Dữ liệu được bên ngoài tổng hợp từ nhiều nguồn, chẳng hạn báo cáo nghiên cứu thị trường.</li>
                    </ul>
                    <h2>Đánh giá nguồn trước khi dùng</h2>
                    <ul>
                        <li>Nguồn gốc và phương pháp thu thập có được ghi lại không?</li>
                        <li>Định nghĩa các trường dữ liệu và thời gian cập nhật có rõ không?</li>
                        <li>Có quyền sử dụng dữ liệu cho mục đích phân tích này không?</li>
                        <li>Dữ liệu có đại diện cho nhóm cần nghiên cứu không?</li>
                    </ul>
                    <div class="lesson-callout"><strong>Ví dụ:</strong> Khảo sát do chính ứng dụng đặt đồ ăn gửi cho người dùng của mình là dữ liệu bên thứ nhất.</div>`,
                quiz: {
                    question: "Một ứng dụng tự khảo sát người dùng của chính mình. Đây là loại dữ liệu nào?",
                    options: ["First-party", "Second-party", "Third-party"],
                    answer: 0,
                    explanation: "Tổ chức trực tiếp thu thập dữ liệu từ người dùng của mình nên đó là dữ liệu bên thứ nhất."
                }
            },
            {
                id: "3-2",
                title: "Dữ liệu có cấu trúc và phi cấu trúc",
                duration: "8 phút",
                content: `
                    <p class="lesson-lead">Hiểu cấu trúc dữ liệu giúp chọn cách lưu trữ và công cụ phù hợp để truy cập và phân tích.</p>
                    <div class="lesson-table-wrap"><table class="lesson-table">
                        <thead><tr><th></th><th>Có cấu trúc</th><th>Phi cấu trúc</th></tr></thead>
                        <tbody>
                            <tr><th>Hình thức</th><td>Được tổ chức theo hàng, cột và trường xác định</td><td>Không có mô hình cố định, khó tìm kiếm trực tiếp</td></tr>
                            <tr><th>Công cụ thường gặp</th><td>Bảng tính, cơ sở dữ liệu quan hệ SQL</td><td>Kho lưu trữ đám mây, data lake, hệ thống tệp</td></tr>
                            <tr><th>Ví dụ</th><td>Danh sách khách hàng, giao dịch, điểm sinh viên</td><td>Video, âm thanh, hình ảnh, email, bài đăng</td></tr>
                        </tbody>
                    </table></div>
                    <p>Trong thực tế, dữ liệu có thể gồm nhiều định dạng. Hãy xác định cách liên kết giữa các nguồn và kiểm tra xem trường dữ liệu có ý nghĩa thống nhất không.</p>`,
                quiz: {
                    question: "Một bảng giao dịch có cột ngày, mã sản phẩm, số lượng và giá thường thuộc loại nào?",
                    options: ["Dữ liệu có cấu trúc", "Dữ liệu phi cấu trúc", "Không phải dữ liệu"],
                    answer: 0,
                    explanation: "Bảng có schema hàng/cột và trường rõ ràng là dữ liệu có cấu trúc."
                }
            },
            {
                id: "3-3",
                title: "Thiên vị dữ liệu và đạo đức",
                duration: "14 phút",
                content: `
                    <p class="lesson-lead">Dữ liệu không tự động khách quan. Cách chọn mẫu, đặt câu hỏi và diễn giải kết quả có thể khiến kết luận sai lệch.</p>
                    <ul class="concept-list">
                        <li><strong>Sampling bias:</strong> Mẫu không đại diện cho toàn bộ nhóm cần nghiên cứu.</li>
                        <li><strong>Confirmation bias:</strong> Chỉ tìm hoặc diễn giải dữ liệu để củng cố niềm tin có sẵn.</li>
                        <li><strong>Observer bias:</strong> Người thu thập dữ liệu vô tình tác động đến câu trả lời.</li>
                    </ul>
                    <h2>Quyền riêng tư và ẩn danh hóa</h2>
                    <p>Trước khi phân tích, chỉ sử dụng dữ liệu cần thiết, tuân thủ quyền truy cập và chính sách áp dụng. Ẩn danh hóa hoặc loại bỏ thông tin định danh cá nhân (PII) như họ tên, số điện thoại, địa chỉ và email khi không cần thiết.</p>
                    <h2>Tình huống</h2>
                    <p>Ứng dụng đặt đồ ăn khảo sát món ăn sáng vào 10:30 tối và chỉ gửi cho người vừa đặt đồ ăn khuya. Mẫu này có thể thiên vị vì thói quen của nhóm thức khuya không đại diện cho toàn bộ người dùng bữa sáng. Vì ứng dụng tự thu thập dữ liệu, đây vẫn là first-party data.</p>`,
                quiz: {
                    question: "Khảo sát món ăn sáng chỉ gửi lúc 10:30 tối cho người vừa đặt đồ ăn khuya có nguy cơ nào?",
                    options: ["Sampling bias", "Dữ liệu có cấu trúc", "Lỗi định dạng ngày"],
                    answer: 0,
                    explanation: "Chỉ chọn người dùng đang hoạt động khuya tạo ra mẫu không đại diện, đây là sampling bias."
                }
            }
        ]
    },
    {
        id: "module-4",
        title: "Process Data from Dirty to Clean",
        vietnameseTitle: "Xử lý dữ liệu từ bẩn sang sạch",
        lessons: [
            {
                id: "4-1",
                title: "Nhận diện dữ liệu bẩn",
                duration: "10 phút",
                content: `
                    <p class="lesson-lead">“Garbage in, garbage out”: dữ liệu không đầy đủ, không chính xác hoặc không nhất quán có thể làm cho mọi kết luận phía sau sai lệch.</p>
                    <ul class="concept-list">
                        <li><strong>Duplicate:</strong> Bản ghi bị lặp lại.</li>
                        <li><strong>Outdated:</strong> Thông tin cũ không còn đúng.</li>
                        <li><strong>Incomplete:</strong> Thiếu giá trị ở trường quan trọng.</li>
                        <li><strong>Incorrect / inaccurate:</strong> Giá trị không hợp lý, chẳng hạn tuổi 250 hoặc giá bán âm.</li>
                        <li><strong>Inconsistent:</strong> Một giá trị được ghi nhiều định dạng như “HCM”, “TP.HCM”, “Hồ Chí Minh”.</li>
                    </ul>
                    <h2>Quy trình kiểm tra ban đầu</h2>
                    <ol class="step-list">
                        <li>Giữ nguyên bản sao dữ liệu gốc.</li>
                        <li>Kiểm tra kiểu dữ liệu, số dòng, giá trị thiếu và bản ghi trùng.</li>
                        <li>Xác định quy tắc hợp lệ với stakeholder trước khi sửa hoặc loại dữ liệu.</li>
                    </ol>`,
                quiz: {
                    question: "Các giá trị “HCM”, “TP.HCM” và “Hồ Chí Minh” trong cùng cột thành phố thể hiện lỗi nào?",
                    options: ["Inconsistent data", "Outdated data", "Sampling bias"],
                    answer: 0,
                    explanation: "Cùng một khái niệm được ghi theo nhiều định dạng là dữ liệu không nhất quán."
                }
            },
            {
                id: "4-2",
                title: "Làm sạch bằng Sheets và SQL",
                duration: "16 phút",
                content: `
                    <p class="lesson-lead">Chọn công cụ theo quy mô và cách làm việc. Bảng tính phù hợp với kiểm tra nhanh; SQL hữu ích khi dữ liệu nằm trong cơ sở dữ liệu.</p>
                    <h2>Google Sheets / Excel</h2>
                    <ul>
                        <li><strong>Remove duplicates:</strong> Data → Data cleanup → Remove duplicates.</li>
                        <li><strong>TRIM:</strong> loại bỏ khoảng trắng thừa.</li>
                        <li><strong>PROPER / UPPER / LOWER:</strong> chuẩn hóa cách viết hoa.</li>
                        <li><strong>Split text to columns:</strong> tách dữ liệu gộp thành các cột.</li>
                        <li><strong>Find and replace:</strong> đồng nhất các giá trị phân loại.</li>
                    </ul>
                    <h2>Mẫu SQL</h2>
                    <pre><code>-- Xem các thành phố duy nhất
SELECT DISTINCT city
FROM customers;

-- Thay NULL bằng nhãn tạm thời khi truy vấn
SELECT COALESCE(phone_number, 'Chưa cập nhật')
FROM customers;

-- Chuẩn hóa khoảng trắng
SELECT TRIM(customer_name)
FROM customers;</code></pre>
                    <div class="lesson-callout"><strong>Lưu ý:</strong> Không tự ý thay giá trị thiếu bằng 0 nếu 0 mang ý nghĩa khác. Hãy ghi rõ quy tắc xử lý và giữ dấu vết thay đổi.</div>`,
                quiz: {
                    question: "Hàm SQL nào trong ví dụ dùng để thay giá trị NULL bằng một giá trị dự phòng?",
                    options: ["COALESCE()", "GROUP BY()", "ORDER BY()"],
                    answer: 0,
                    explanation: "COALESCE trả về giá trị đầu tiên không NULL trong danh sách đối số."
                }
            },
            {
                id: "4-3",
                title: "Xác minh tính toàn vẹn và bài thực hành",
                duration: "14 phút",
                content: `
                    <p class="lesson-lead">Sau khi làm sạch, hãy xác minh dữ liệu trước khi phân tích để đảm bảo thay đổi không làm mất thông tin hợp lệ.</p>
                    <ul class="concept-list">
                        <li><strong>Accuracy:</strong> Giá trị có khớp với nguồn hoặc thực tế không?</li>
                        <li><strong>Completeness:</strong> Có thiếu trường quan trọng hoặc mất dòng vô lý không?</li>
                        <li><strong>Consistency:</strong> Định dạng ngày, đơn vị và danh mục đã thống nhất chưa?</li>
                    </ul>
                    <h2>Bài tập</h2>
                    <p>Dữ liệu mẫu có một khách hàng lặp ID 101, tên bị thừa khoảng trắng, thành phố dùng ba cách viết, một số tiền NULL và một khoản chi tiêu -150000.</p>
                    <h3>Gợi ý xử lý</h3>
                    <ol class="step-list">
                        <li>Kiểm tra khóa ID trước khi loại bản ghi trùng.</li>
                        <li>Dùng TRIM để bỏ khoảng trắng; chuẩn hóa chữ hoa/thường theo quy ước.</li>
                        <li>Ánh xạ các cách viết thành phố về một nhãn thống nhất.</li>
                        <li>Tra cứu nguồn gốc của NULL và số âm; không tự đoán nếu chưa có căn cứ.</li>
                        <li>So sánh số dòng, tổng tiền và mẫu dữ liệu trước/sau để xác minh.</li>
                    </ol>`,
                quiz: {
                    question: "Trước khi sửa khoản chi tiêu -150000, bước an toàn nhất là gì?",
                    options: [
                        "Tự đổi thành 150000 ngay",
                        "Đối chiếu hóa đơn hoặc nguồn dữ liệu gốc và ghi lại quy tắc",
                        "Xóa toàn bộ bản ghi âm"
                    ],
                    answer: 1,
                    explanation: "Giá trị bất thường cần được kiểm tra với nguồn có thẩm quyền; không nên tự suy đoán cách sửa."
                }
            }
        ]
    },
    {
        id: "module-5",
        title: "Analyze Data to Answer Questions",
        vietnameseTitle: "Phân tích dữ liệu để trả lời câu hỏi",
        lessons: [
            {
                id: "5-1",
                title: "Kỹ thuật phân tích cơ bản",
                duration: "10 phút",
                content: `
                    <p class="lesson-lead">Khi dữ liệu đã sẵn sàng, dùng các phép phân tích phù hợp để biến dữ liệu thành thông tin trả lời câu hỏi.</p>
                    <ul class="concept-list">
                        <li><strong>Aggregation:</strong> Nhóm dữ liệu và tính SUM, AVERAGE, COUNT, MAX hoặc MIN.</li>
                        <li><strong>Sorting:</strong> Sắp xếp để tìm giá trị cao nhất, thấp nhất hoặc thứ hạng.</li>
                        <li><strong>Filtering:</strong> Tập trung vào nhóm, khu vực hoặc khoảng thời gian có liên quan.</li>
                        <li><strong>Conditional formatting:</strong> Làm nổi bật ngưỡng hoặc ngoại lệ cần điều tra.</li>
                    </ul>
                    <div class="lesson-callout"><strong>Thực hành tốt:</strong> Trước khi tính toán, kiểm tra đơn vị, phạm vi thời gian và mẫu số của từng tỷ lệ.</div>`,
                quiz: {
                    question: "Bạn muốn tìm 10 sản phẩm có doanh thu cao nhất. Kết hợp thao tác nào là phù hợp?",
                    options: ["Sort doanh thu giảm dần", "Xóa mọi dòng có số", "Chỉ đổi định dạng màu"],
                    answer: 0,
                    explanation: "Sắp xếp doanh thu theo thứ tự giảm dần giúp tìm các sản phẩm đứng đầu."
                }
            },
            {
                id: "5-2",
                title: "Pivot Table",
                duration: "12 phút",
                content: `
                    <p class="lesson-lead">Pivot Table giúp tổng hợp nhiều dòng dữ liệu bằng cách kéo trường dữ liệu vào các vùng phù hợp.</p>
                    <ul class="concept-list">
                        <li><strong>Rows:</strong> Nhóm theo các danh mục ở hàng, chẳng hạn chi nhánh hoặc sản phẩm.</li>
                        <li><strong>Columns:</strong> Phân nhóm theo chiều thứ hai, chẳng hạn quý hoặc phương thức thanh toán.</li>
                        <li><strong>Values:</strong> Chỉ số cần tính như SUM doanh thu hoặc AVERAGE điểm đánh giá.</li>
                        <li><strong>Filters:</strong> Giới hạn phạm vi dữ liệu trước khi tổng hợp.</li>
                    </ul>
                    <h2>Ví dụ</h2>
                    <p>Để xem doanh thu theo chi nhánh và tháng: đưa Chi nhánh vào Rows, Tháng vào Columns, Doanh thu vào Values với phép tính SUM; dùng Filter để chọn khu vực.</p>
                    <p>Sau khi tạo bảng, kiểm tra tổng cộng và so sánh với dữ liệu nguồn để phát hiện trường bị thiếu hoặc sai kiểu.</p>`,
                quiz: {
                    question: "Trong Pivot Table, vùng nào chứa chỉ số cần cộng hoặc tính trung bình?",
                    options: ["Rows", "Values", "Filters"],
                    answer: 1,
                    explanation: "Values chứa các trường số và phép tính tổng hợp như SUM hoặc AVERAGE."
                }
            },
            {
                id: "5-3",
                title: "SQL: GROUP BY và JOIN",
                duration: "16 phút",
                content: `
                    <p class="lesson-lead">SQL cho phép tổng hợp dữ liệu trực tiếp trong cơ sở dữ liệu và kết hợp các bảng có liên quan.</p>
                    <h2>GROUP BY</h2>
                    <pre><code>SELECT category,
       SUM(revenue) AS total_revenue
FROM sales
GROUP BY category
ORDER BY total_revenue DESC;</code></pre>
                    <p>GROUP BY tạo một kết quả cho mỗi danh mục. ORDER BY sắp xếp kết quả theo tổng doanh thu giảm dần.</p>
                    <h2>JOIN</h2>
                    <pre><code>SELECT c.customer_name,
       SUM(o.order_total) AS total_spend
FROM customers AS c
JOIN orders AS o
  ON c.customer_id = o.customer_id
GROUP BY c.customer_name;</code></pre>
                    <p>JOIN kết nối khách hàng với đơn hàng qua khóa chung. Trước khi nối, hãy kiểm tra tính duy nhất của khóa và loại JOIN để tránh nhân bản bản ghi ngoài ý muốn.</p>`,
                quiz: {
                    question: "Mệnh đề nào nhóm kết quả theo danh mục trong truy vấn tổng doanh thu?",
                    options: ["GROUP BY category", "WHERE category", "SELECT category"],
                    answer: 0,
                    explanation: "GROUP BY category gom các dòng cùng danh mục để tính giá trị tổng hợp."
                }
            }
        ]
    },
    {
        id: "module-6",
        title: "Share Data Through the Art of Visualization",
        vietnameseTitle: "Chia sẻ dữ liệu qua nghệ thuật trực quan hóa",
        lessons: [
            {
                id: "6-1",
                title: "Vì sao cần trực quan hóa dữ liệu?",
                duration: "8 phút",
                content: `
                    <p class="lesson-lead">Biểu đồ giúp người xem nhanh chóng nhận ra xu hướng, điểm bất thường và mối quan hệ mà bảng số liệu dài khó thể hiện.</p>
                    <ul>
                        <li>Giúp phát hiện xu hướng và giá trị ngoại lệ.</li>
                        <li>Truyền đạt kết quả cho người không chuyên kỹ thuật.</li>
                        <li>Hỗ trợ so sánh và ra quyết định nhanh hơn.</li>
                    </ul>
                    <h2>Nguyên tắc trình bày</h2>
                    <p>Đặt thông tin quan trọng ở vị trí dễ nhìn, dùng nhãn và đơn vị rõ ràng, hạn chế màu sắc trang trí. Biểu đồ phải giúp trả lời câu hỏi, không chỉ làm báo cáo trông đẹp hơn.</p>`,
                quiz: {
                    question: "Mục đích chính của biểu đồ trong một báo cáo phân tích là gì?",
                    options: ["Trang trí trang báo cáo", "Giúp nhận biết và truyền đạt xu hướng, kết quả", "Thay thế việc xác minh dữ liệu"],
                    answer: 1,
                    explanation: "Trực quan hóa hỗ trợ phát hiện và truyền đạt kết quả, nhưng không thay cho bước xác minh dữ liệu."
                }
            },
            {
                id: "6-2",
                title: "Chọn biểu đồ phù hợp",
                duration: "10 phút",
                content: `
                    <p class="lesson-lead">Hãy chọn biểu đồ theo dạng câu hỏi và cấu trúc dữ liệu, không chọn chỉ vì biểu đồ trông bắt mắt.</p>
                    <div class="lesson-table-wrap"><table class="lesson-table">
                        <thead><tr><th>Biểu đồ</th><th>Dùng tốt nhất cho</th><th>Ví dụ</th></tr></thead>
                        <tbody>
                            <tr><th>Cột / thanh</th><td>So sánh giữa các nhóm</td><td>Doanh thu 5 chi nhánh</td></tr>
                            <tr><th>Đường</th><td>Xu hướng theo thời gian</td><td>Truy cập website theo tháng</td></tr>
                            <tr><th>Tròn / donut</th><td>Tỷ trọng với ít nhóm</td><td>Thị phần tại một thời điểm</td></tr>
                            <tr><th>Scatter plot</th><td>Mối quan hệ giữa hai biến số</td><td>Chi phí quảng cáo và số đơn hàng</td></tr>
                        </tbody>
                    </table></div>
                    <div class="lesson-callout"><strong>Lưu ý:</strong> Biểu đồ tròn thường chỉ dễ đọc khi số phần không quá nhiều; với chuỗi thời gian, biểu đồ đường giúp thấy đỉnh và đáy.</div>`,
                quiz: {
                    question: "Muốn xem doanh thu thay đổi theo tháng trong 3 năm, nên chọn biểu đồ nào?",
                    options: ["Biểu đồ tròn", "Biểu đồ đường", "Biểu đồ phân tán"],
                    answer: 1,
                    explanation: "Dữ liệu biến đổi theo thời gian liên tục phù hợp với biểu đồ đường."
                }
            },
            {
                id: "6-3",
                title: "Dashboard và kể chuyện bằng dữ liệu",
                duration: "12 phút",
                content: `
                    <p class="lesson-lead">Một dashboard tốt giúp người dùng hiểu vấn đề, bằng chứng và hành động đề xuất theo một mạch rõ ràng.</p>
                    <ol class="step-list">
                        <li><strong>Context — Bối cảnh:</strong> Nêu vấn đề doanh nghiệp cần giải quyết.</li>
                        <li><strong>Conflict — Phát hiện:</strong> Chỉ ra dữ liệu làm rõ nguyên nhân hoặc thách thức.</li>
                        <li><strong>Resolution &amp; Action — Giải pháp:</strong> Đề xuất hành động dựa trên bằng chứng.</li>
                    </ol>
                    <h2>Thiết kế dashboard</h2>
                    <ul>
                        <li>Đặt KPI quan trọng ở khu vực dễ nhìn.</li>
                        <li>Dùng màu trung tính và dành màu nổi bật cho điều cần chú ý.</li>
                        <li>Ghi đơn vị, khoảng thời gian và định nghĩa chỉ số.</li>
                        <li>Tránh làm người xem hiểu tương quan thành quan hệ nhân quả.</li>
                    </ul>
                    <p>Ví dụ: doanh thu chững lại (bối cảnh), nhóm khách mới hủy đơn nhiều do thanh toán lỗi (phát hiện), đề xuất ưu tiên sửa luồng thanh toán và theo dõi tỷ lệ hoàn tất (hành động).</p>`,
                quiz: {
                    question: "Ba phần cơ bản của câu chuyện dữ liệu là gì?",
                    options: ["Context, Conflict, Resolution & Action", "Title, Color, Font", "Prepare, Sort, Delete"],
                    answer: 0,
                    explanation: "Câu chuyện dữ liệu tạo mạch từ bối cảnh đến phát hiện rồi đến giải pháp có thể hành động."
                }
            }
        ]
    },
    {
        id: "module-7",
        title: "Data Analysis with R Programming",
        vietnameseTitle: "Phân tích dữ liệu với ngôn ngữ R",
        lessons: [
            {
                id: "7-1",
                title: "R, RStudio và khả năng tái lập",
                duration: "9 phút",
                content: `
                    <p class="lesson-lead">R là ngôn ngữ được sử dụng rộng rãi cho phân tích thống kê. RStudio cung cấp môi trường làm việc để viết mã, xem dữ liệu và biểu đồ.</p>
                    <ul class="concept-list">
                        <li><strong>Thống kê và dữ liệu:</strong> R có nhiều công cụ cho tính toán, mô hình hóa và trực quan hóa.</li>
                        <li><strong>Tái lập quy trình:</strong> Lưu thao tác thành script giúp lặp lại phân tích nhất quán khi dữ liệu cập nhật.</li>
                        <li><strong>Tidyverse:</strong> Bộ thư viện hỗ trợ đọc, biến đổi, tổng hợp và trực quan hóa dữ liệu.</li>
                    </ul>
                    <div class="lesson-callout"><strong>Thực hành tốt:</strong> Lưu script, mô tả nguồn dữ liệu, ghi các giả định và kiểm tra kết quả sau mỗi bước.</div>`,
                quiz: {
                    question: "Lợi ích quan trọng của việc lưu phân tích dưới dạng script là gì?",
                    options: ["Tái chạy và kiểm tra quy trình nhất quán", "Không cần kiểm tra dữ liệu", "Tự động chứng minh mọi kết luận đúng"],
                    answer: 0,
                    explanation: "Script giúp tái lập các bước phân tích; kết quả vẫn cần được kiểm tra và diễn giải đúng."
                }
            },
            {
                id: "7-2",
                title: "Cú pháp R, Tidyverse và ggplot2",
                duration: "18 phút",
                content: `
                    <p class="lesson-lead">Bắt đầu bằng biến và phép gán, sau đó đọc dữ liệu, nối các bước biến đổi bằng pipe và trực quan hóa kết quả.</p>
                    <h2>Biến và phép gán</h2>
                    <pre><code>revenue &lt;- 50000000
cost &lt;- 32000000
profit &lt;- revenue - cost
print(profit)</code></pre>
                    <h2>Đọc dữ liệu và kiểm tra cấu trúc</h2>
                    <pre><code>library(tidyverse)
sales_data &lt;- read_csv("sales.csv")
head(sales_data)
glimpse(sales_data)</code></pre>
                    <h2>Pipe và tổng hợp</h2>
                    <pre><code>hcm_summary &lt;- sales_data %&gt;%
  filter(city == "TP.HCM") %&gt;%
  group_by(product_category) %&gt;%
  summarise(
    total_orders = n(),
    total_revenue = sum(amount, na.rm = TRUE)
  ) %&gt;%
  arrange(desc(total_revenue))</code></pre>
                    <h2>Vẽ biểu đồ cột</h2>
                    <pre><code>ggplot(hcm_summary,
       aes(x = product_category, y = total_revenue)) +
  geom_col(fill = "steelblue") +
  labs(
    title = "Doanh thu theo danh mục tại TP.HCM",
    x = "Danh mục sản phẩm",
    y = "Doanh thu (VND)"
  ) +
  theme_minimal()</code></pre>
                    <p>Đọc kết quả theo từng bước: lọc khu vực, nhóm danh mục, tính số đơn và doanh thu, sau đó sắp xếp giảm dần.</p>`,
                quiz: {
                    question: "Trong ví dụ Tidyverse, filter(city == 'TP.HCM') thực hiện việc gì?",
                    options: ["Chỉ giữ các dòng thuộc TP.HCM", "Nhóm dữ liệu theo doanh thu", "Vẽ biểu đồ"],
                    answer: 0,
                    explanation: "filter() chọn các dòng thỏa điều kiện; ở đây là những dòng có city bằng TP.HCM."
                }
            }
        ]
    },
    {
        id: "module-8",
        title: "Google Data Analytics Capstone",
        vietnameseTitle: "Dự án tốt nghiệp và portfolio",
        lessons: [
            {
                id: "8-1",
                title: "Thực hiện dự án Capstone theo APPASA",
                duration: "18 phút",
                content: `
                    <p class="lesson-lead">Capstone là cơ hội áp dụng toàn bộ quy trình vào một câu hỏi kinh doanh. Có thể chọn một bộ dữ liệu thực tế phù hợp, chẳng hạn hoạt động chia sẻ xe đạp, đặt phòng hoặc bán hàng.</p>
                    <ol class="step-list">
                        <li><strong>Ask:</strong> Xác định vấn đề, stakeholder, câu hỏi SMART và chỉ số thành công.</li>
                        <li><strong>Prepare:</strong> Tìm dữ liệu, xác minh nguồn, quyền sử dụng, định dạng và vấn đề riêng tư.</li>
                        <li><strong>Process:</strong> Làm sạch trong Sheets, SQL hoặc R; ghi lại các quy tắc xử lý.</li>
                        <li><strong>Analyze:</strong> Tính chỉ số, so sánh nhóm và tìm xu hướng để trả lời câu hỏi.</li>
                        <li><strong>Share:</strong> Tạo biểu đồ/dashboard và giải thích kết quả cho đối tượng mục tiêu.</li>
                        <li><strong>Act:</strong> Đưa ra ba đề xuất cụ thể, gắn với phát hiện và cách đo hiệu quả.</li>
                    </ol>
                    <h2>Checklist trước khi kết luận</h2>
                    <ul>
                        <li>Insight trả lời trực tiếp câu hỏi kinh doanh.</li>
                        <li>Phương pháp, giới hạn và giả định được nêu rõ.</li>
                        <li>Kết quả có thể tái tạo từ dữ liệu và các bước đã ghi lại.</li>
                        <li>Đề xuất có chủ sở hữu, thời hạn hoặc chỉ số theo dõi.</li>
                    </ul>`,
                quiz: {
                    question: "Trong Capstone, bước nào xác minh nguồn dữ liệu và vấn đề quyền riêng tư trước khi xử lý?",
                    options: ["Prepare", "Share", "Act"],
                    answer: 0,
                    explanation: "Prepare bao gồm thu thập, xác minh nguồn và xem xét định dạng, quyền sử dụng và quyền riêng tư."
                }
            },
            {
                id: "8-2",
                title: "Đóng gói dự án thành portfolio",
                duration: "12 phút",
                content: `
                    <p class="lesson-lead">Portfolio giúp nhà tuyển dụng hiểu cách bạn biến một câu hỏi thành phân tích và đề xuất. Hãy trình bày rõ ràng, trung thực và có thể kiểm tra.</p>
                    <ol class="step-list">
                        <li><strong>Executive Summary:</strong> Tóm tắt vấn đề, phương pháp và kết quả chính trong vài dòng.</li>
                        <li><strong>The Data &amp; Tools:</strong> Nêu nguồn dữ liệu, phạm vi, công cụ và các giới hạn.</li>
                        <li><strong>Key Findings:</strong> Trình bày phát hiện kèm biểu đồ/dashboard có nhãn rõ ràng.</li>
                        <li><strong>Recommendations:</strong> Đề xuất hành động gắn với bằng chứng và cách đo lường.</li>
                    </ol>
                    <h2>Mẫu bố cục README cho dự án</h2>
                    <pre><code># Tên dự án
## Câu hỏi kinh doanh
## Nguồn dữ liệu và giới hạn
## Các bước làm sạch
## Phương pháp và công cụ
## Phát hiện chính
## Khuyến nghị
## Tệp / dashboard đính kèm</code></pre>
                    <div class="lesson-callout"><strong>Hoàn thành chứng chỉ:</strong> Rà soát lại các học phần, hoàn thiện dự án cuối khóa và lưu portfolio ở nơi có thể chia sẻ. Nội dung tại đây là giáo trình mô phỏng do dự án xây dựng, không cấp chứng chỉ chính thức của Google hoặc Coursera.</div>`,
                quiz: {
                    question: "Phần nào của portfolio mô tả nguồn dữ liệu và công cụ đã sử dụng?",
                    options: ["Executive Summary", "The Data & Tools", "Recommendations"],
                    answer: 1,
                    explanation: "The Data & Tools ghi lại dữ liệu, phạm vi, công cụ và giới hạn của phân tích."
                }
            }
        ]
    },
    {
        id: "module-video-python",
        title: "Tài nguyên học tập bổ trợ",
        vietnameseTitle: "Video bổ trợ: Làm quen với Python",
        lessons: [
            {
                id: "video-python-intro",
                title: "Bạn muốn học Python? Bắt đầu từ đâu",
                duration: "Video",
                content: `
                    <p class="lesson-lead">Video bổ trợ giới thiệu Python, những người có thể học ngôn ngữ này và thời gian học dự kiến. Nội dung phù hợp để xem trước khi bắt đầu phần phân tích dữ liệu bằng Python.</p>
                    <video class="lesson-video" controls preload="metadata" playsinline aria-label="Video giới thiệu học Python">
                        <source src="assets/videos/google-data-analytics-python-intro.mp4" type="video/mp4">
                        Trình duyệt của bạn không hỗ trợ phát video MP4.
                    </video>
                    <p class="lesson-video-note">Dùng các nút điều khiển trên video để phát, tạm dừng hoặc điều chỉnh âm lượng.</p>`
            }
        ]
    }
];

window.courseLearning = {
    id: "google-data-analytics",
    provider: "Chứng chỉ Chuyên môn Google",
    title: "Google Data Analytics",
    modules: googleDataCourse
};
