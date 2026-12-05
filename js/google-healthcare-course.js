const googleHealthcareCourse = [
    {
        id: "module-1",
        vietnameseTitle: "Tuần 1: AI trong y tế và hệ sinh thái Google",
        lessons: [
            {
                id: "1-1",
                title: "AI và học máy trong chăm sóc sức khỏe",
                duration: "12 phút",
                content: `
                    <p class="lesson-lead">Y tế tạo ra dữ liệu có cấu trúc như xét nghiệm, cùng dữ liệu phi cấu trúc như hình ảnh và ghi chú lâm sàng. AI có thể hỗ trợ khai thác các mẫu dữ liệu, nhưng vai trò cần được xác định trong quy trình chuyên môn có giám sát.</p>
                    <h2>Machine Learning và Generative AI</h2>
                    <p>Mô hình học máy truyền thống thường phân loại hoặc ước lượng dựa trên ví dụ đã gắn nhãn, chẳng hạn ưu tiên ảnh cần bác sĩ xem xét. AI tạo sinh có thể hỗ trợ tóm tắt văn bản, tạo bản nháp hoặc diễn đạt lại thông tin dựa trên ngữ cảnh được cung cấp. Hai nhóm công nghệ có khả năng, giới hạn và yêu cầu đánh giá khác nhau.</p>
                    <div class="lesson-callout"><strong>Nguyên tắc lâm sàng:</strong> AI là công cụ hỗ trợ công việc, không tự đưa ra chẩn đoán, kê đơn hay thay thế phán đoán của nhân viên y tế.</div>
                    <h2>Câu hỏi trước khi áp dụng</h2>
                    <ul><li>Nhiệm vụ cụ thể nào cần hỗ trợ?</li><li>Ai chịu trách nhiệm kiểm tra đầu ra?</li><li>Hậu quả gì xảy ra nếu hệ thống sai hoặc không hoạt động?</li></ul>`,
                quiz: {
                    question: "Cách mô tả phù hợp nhất về vai trò của AI trong chăm sóc sức khỏe là gì?",
                    options: ["Thay thế nhân viên y tế đưa ra quyết định cuối cùng", "Hỗ trợ một nhiệm vụ xác định dưới sự giám sát chuyên môn", "Bảo đảm mọi kết quả lâm sàng chính xác"],
                    answer: 1,
                    explanation: "AI có thể hỗ trợ nhiệm vụ cụ thể; nhân viên y tế và tổ chức vẫn phải kiểm soát, xác minh và chịu trách nhiệm theo quy trình."
                }
            },
            {
                id: "1-2",
                title: "Khám phá hệ sinh thái Google AI cho y tế",
                duration: "13 phút",
                content: `
                    <p class="lesson-lead">Giáo trình giới thiệu nhiều nhóm công cụ Google Cloud/AI. Tên sản phẩm, phạm vi khả dụng và trạng thái triển khai có thể thay đổi; cần kiểm tra tài liệu và phê duyệt hiện hành trước khi dùng thực tế.</p>
                    <ul>
                        <li><strong>Gemini / MedLM:</strong> tên các dòng mô hình được tài liệu nêu cho tác vụ ngôn ngữ y tế; khả năng thực tế phụ thuộc sản phẩm, phiên bản và điều kiện truy cập.</li>
                        <li><strong>Cloud Healthcare API:</strong> hỗ trợ tích hợp và trao đổi dữ liệu y tế theo các chuẩn như FHIR, HL7v2 và DICOM.</li>
                        <li><strong>Vertex AI Search / Vertex AI:</strong> các dịch vụ nền tảng có thể hỗ trợ tìm kiếm trên nguồn được phê duyệt hoặc xây dựng/đánh giá ứng dụng AI.</li>
                    </ul>
                    <h2>Chọn công cụ theo bài toán</h2>
                    <p>Lập sơ đồ nguồn dữ liệu, người dùng, quyền truy cập, nơi xử lý và điểm kiểm duyệt. Không chọn sản phẩm chỉ theo tên mô hình; đánh giá bảo mật, khả năng tích hợp, hiệu năng, chi phí, giám sát và yêu cầu pháp lý.</p>
                    <div class="lesson-callout"><strong>Lưu ý:</strong> Đây là nội dung học tập mô phỏng, không xác nhận tính năng, chứng nhận hoặc khả năng sẵn sàng lâm sàng của bất kỳ sản phẩm nào.</div>`,
                quiz: {
                    question: "Trước khi đưa một dịch vụ AI vào quy trình y tế, cần làm gì?",
                    options: ["Kiểm tra tài liệu hiện hành, quyền truy cập, bảo mật và phê duyệt tổ chức", "Giả định tên sản phẩm đồng nghĩa với đã được phê duyệt lâm sàng", "Tải dữ liệu thật lên để thử trước"],
                    answer: 0,
                    explanation: "Tính năng và điều kiện sử dụng tùy sản phẩm, cấu hình và tổ chức; cần đánh giá và phê duyệt trước khi thử nghiệm với dữ liệu."
                }
            },
            {
                id: "1-3",
                title: "Quyền riêng tư, tuân thủ và AI có trách nhiệm",
                duration: "14 phút",
                content: `
                    <p class="lesson-lead">Thông tin sức khỏe cá nhân (PHI) và dữ liệu định danh cần được bảo vệ nghiêm ngặt. Chỉ xử lý dữ liệu trong môi trường được tổ chức cho phép và theo quy định áp dụng tại địa phương.</p>
                    <h2>Kiểm soát trước khi sử dụng AI</h2>
                    <ul><li>Không đưa tên, mã hồ sơ, địa chỉ, số điện thoại, hình ảnh hoặc bệnh án thật vào công cụ AI công cộng.</li><li>Dùng dữ liệu tổng hợp/giả lập; ẩn danh hóa khi được phê duyệt và đánh giá nguy cơ tái nhận diện.</li><li>Xác minh cơ sở pháp lý, hợp đồng, lưu giữ, truyền tải, quyền truy cập và vị trí xử lý dữ liệu.</li><li>HIPAA, GDPR và quy định địa phương có phạm vi áp dụng khác nhau; tham vấn bộ phận pháp chế/bảo vệ dữ liệu.</li></ul>
                    <h2>Bias và trách nhiệm</h2>
                    <p>Mô hình có thể kém phù hợp với quần thể, ngôn ngữ hoặc điều kiện chăm sóc không đại diện trong dữ liệu đánh giá. Theo dõi chất lượng theo nhóm, thiết lập kiểm soát và quy trình báo cáo sự cố.</p>
                    <div class="lesson-callout"><strong>Human-in-the-loop:</strong> Đầu ra AI phải được người có chuyên môn kiểm tra trước khi ảnh hưởng đến bệnh nhân.</div>`,
                quiz: {
                    question: "Cách an toàn để thực hành prompt trong khóa học này là gì?",
                    options: ["Dùng dữ liệu giả lập, không định danh và được phép", "Chụp ảnh bệnh án thật rồi tải lên chatbot công cộng", "Thay tên bệnh nhân nhưng giữ nguyên số hồ sơ và địa chỉ"],
                    answer: 0,
                    explanation: "Dữ liệu giả lập giảm nguy cơ lộ thông tin; bỏ tên thôi chưa chắc đã ẩn danh nếu còn định danh gián tiếp."
                }
            },
            {
                id: "1-4",
                title: "Tình huống tuần 1: đánh giá sử dụng AI an toàn",
                duration: "12 phút",
                content: `
                    <p class="lesson-lead">Tình huống học tập giả lập: một bác sĩ muốn dùng điện thoại cá nhân chụp hồ sơ chuyển viện có thông tin nhận dạng rồi tải lên chatbot công cộng để tóm tắt nhanh.</p>
                    <h2>Phân tích theo các câu hỏi kiểm soát</h2>
                    <ol class="step-list"><li>Dữ liệu nào có thể nhận diện bệnh nhân trực tiếp hoặc gián tiếp?</li><li>Công cụ và thiết bị đã được cơ sở y tế phê duyệt chưa?</li><li>Có thỏa thuận xử lý dữ liệu và kiểm soát truy cập phù hợp không?</li><li>Cách nào giảm tải mà không chuyển dữ liệu nhạy cảm ra ngoài môi trường được phép?</li></ol>
                    <p>Phương án an toàn có thể là dùng quy trình nội bộ đã phê duyệt, dữ liệu giả lập để thử nghiệm, hoặc yêu cầu bộ phận an toàn thông tin/pháp chế xác nhận trước. Bản tóm tắt AI, nếu được sử dụng, vẫn phải được nhân viên y tế đối chiếu với hồ sơ gốc.</p>
                    <div class="lesson-callout"><strong>Thảo luận:</strong> Viết một checklist ngắn cho nhóm của bạn. Không dùng hồ sơ hoặc thông tin bệnh nhân thật trong bài tập.</div>`,
                quiz: {
                    question: "Bác sĩ nên làm gì trước khi thử tóm tắt hồ sơ bệnh nhân bằng AI?",
                    options: ["Dùng chatbot công cộng nếu cần nhanh", "Dừng việc tải dữ liệu và kiểm tra quy trình/công cụ đã được tổ chức phê duyệt", "Chỉ che tên nhưng giữ ảnh và mã hồ sơ"],
                    answer: 1,
                    explanation: "Không chuyển hồ sơ có thể nhận diện sang công cụ chưa được phê duyệt; cần theo quy trình bảo mật của cơ sở."
                }
            }
        ]
    },
    {
        id: "module-2",
        vietnameseTitle: "Tuần 2: Gemini, prompt và hỗ trợ công việc",
        lessons: [
            {
                id: "2-1",
                title: "Prompt y tế theo khung R-C-T-F",
                duration: "12 phút",
                content: `
                    <p class="lesson-lead">Khung R-C-T-F giúp yêu cầu rõ ràng hơn: Role (vai trò), Context (bối cảnh), Task (nhiệm vụ), Format (định dạng và giới hạn). Trong y tế, dữ liệu bối cảnh của bài tập phải là dữ liệu giả lập hoặc đã được tổ chức cho phép.</p>
                    <ol class="step-list"><li><strong>Role:</strong> xác định góc nhìn hỗ trợ, không gán quyền quyết định lâm sàng cho AI.</li><li><strong>Context:</strong> cung cấp thông tin tối thiểu cần thiết; loại bỏ PII/PHI.</li><li><strong>Task:</strong> nêu việc cụ thể như sắp xếp ghi chú hoặc tạo bản nháp giáo dục.</li><li><strong>Format:</strong> yêu cầu cấu trúc, nguồn được phép và cách nêu thông tin chưa rõ.</li></ol>
                    <pre><code>Vai trò: Trợ lý biên tập tài liệu giáo dục sức khỏe.
Bối cảnh: Nội dung giả lập đã được chuyên gia duyệt: [nội dung].
Nhiệm vụ: Viết lại cho người đọc không chuyên.
Định dạng: 5 gạch đầu dòng; không thêm khuyến cáo, liều dùng
hoặc thông tin ngoài nội dung đã cung cấp; nêu điểm cần chuyên gia duyệt.</code></pre>`,
                quiz: {
                    question: "Trong R-C-T-F, phần nào mô tả nhiệm vụ AI cần thực hiện?",
                    options: ["Role", "Task", "Format"],
                    answer: 1,
                    explanation: "Task nêu rõ hành động cần thực hiện; Format quy định cách trình bày và giới hạn."
                }
            },
            {
                id: "2-2",
                title: "Medical scribing và tóm tắt hồ sơ",
                duration: "13 phút",
                content: `
                    <p class="lesson-lead">AI tạo sinh có thể hỗ trợ tạo bản nháp ghi chú từ hội thoại hoặc tổ chức thông tin từ hồ sơ. Những khả năng này cần được đánh giá trong môi trường đã phê duyệt; nội dung nhạy cảm không được đưa vào công cụ công cộng.</p>
                    <h2>Điểm cần thiết kế trong quy trình</h2>
                    <ul><li>Đồng thuận và thông báo phù hợp trước khi ghi âm/ghi nhận hội thoại.</li><li>Phân biệt lời bệnh nhân, quan sát lâm sàng và nội dung do AI suy ra.</li><li>Không tự bổ sung dấu hiệu, tiền sử, thuốc hoặc kế hoạch không có trong nguồn.</li><li>Nhân viên y tế đối chiếu bản nháp với hội thoại/hồ sơ trước khi ký hoặc lưu.</li><li>Quản lý lưu trữ, truy cập, chỉnh sửa và nhật ký theo chính sách tổ chức.</li></ul>
                    <div class="lesson-callout"><strong>Thực hành mô phỏng:</strong> Dùng đoạn hội thoại giả lập, yêu cầu AI sắp xếp thành các mục ghi chú và đánh dấu mọi trường chưa có dữ liệu.</div>`,
                quiz: {
                    question: "Ai cần kiểm tra bản ghi chú lâm sàng do AI tạo trước khi lưu chính thức?",
                    options: ["Nhân viên y tế chịu trách nhiệm theo quy trình", "Không cần ai kiểm tra nếu văn bản trôi chảy", "Bệnh nhân tự chịu trách nhiệm sửa toàn bộ"],
                    answer: 0,
                    explanation: "Bản nháp cần được người có trách nhiệm đối chiếu với nguồn và phê duyệt theo quy trình."
                }
            },
            {
                id: "2-3",
                title: "Giáo dục bệnh nhân có kiểm duyệt",
                duration: "12 phút",
                content: `
                    <p class="lesson-lead">AI có thể giúp chuyển một nội dung đã được chuyên gia duyệt sang ngôn ngữ dễ hiểu hoặc định dạng khác. Không để mô hình tự tạo hướng dẫn điều trị, thay đổi liều dùng hoặc đưa ra lời khuyên cá nhân hóa khi chưa được bác sĩ xác nhận.</p>
                    <h2>Quy trình biên tập an toàn</h2>
                    <ol class="step-list"><li>Dùng nội dung nguồn đã được cơ sở phê duyệt.</li><li>Yêu cầu ngôn ngữ đơn giản, độ dài và nhóm độc giả cụ thể.</li><li>Không yêu cầu suy đoán dữ kiện cá nhân còn thiếu.</li><li>Nhờ chuyên gia kiểm tra thuật ngữ, tính chính xác, bản dịch và khả năng tiếp cận.</li><li>Cung cấp cho bệnh nhân theo quy trình giao tiếp đã phê duyệt.</li></ol>
                    <p>Các kế hoạch thuốc, chế độ ăn hoặc chăm sóc cần được nhân viên y tế xác nhận theo tình trạng của từng bệnh nhân.</p>`,
                quiz: {
                    question: "Khi dùng AI viết lại tài liệu giáo dục sức khỏe, đầu ra nên được xử lý thế nào?",
                    options: ["Phát cho bệnh nhân ngay nếu ngôn ngữ đơn giản", "Chuyên gia kiểm tra nội dung, thuật ngữ và bản dịch trước khi dùng", "Cho phép AI tự thêm liều thuốc để đầy đủ hơn"],
                    answer: 1,
                    explanation: "Viết dễ hiểu không bảo đảm đúng chuyên môn; cần kiểm duyệt trước khi sử dụng."
                }
            },
            {
                id: "2-4",
                title: "Bài tập tuần 2: xây dựng Prompt Library",
                duration: "15 phút",
                content: `
                    <p class="lesson-lead">Tạo một bộ prompt tái sử dụng cho tác vụ hành chính hoặc giáo dục không khẩn cấp. Chỉ dùng dữ liệu tổng hợp/giả lập; không dùng ca bệnh thật.</p>
                    <h2>Mẫu bài tập</h2>
                    <ol class="step-list"><li>Chọn một nhiệm vụ an toàn, như biên tập nội dung giáo dục đã duyệt hoặc sắp xếp ghi chú giả lập.</li><li>Viết prompt theo R-C-T-F.</li><li>Thêm giới hạn: không chẩn đoán, kê đơn, tự bổ sung sự kiện hoặc tiết lộ dữ liệu.</li><li>Thử với ít nhất hai tình huống giả lập, ghi nhận lỗi/điểm mơ hồ.</li><li>Đề xuất checklist kiểm duyệt và phiên bản quản lý.</li></ol>
                    <pre><code>Role: trợ lý biên tập nội dung đã duyệt
Context: [dữ liệu giả lập, không định danh]
Task: [một nhiệm vụ cụ thể]
Format: [cấu trúc, độ dài, nguồn và giới hạn]</code></pre>
                    <div class="lesson-callout"><strong>Kết quả cần nộp:</strong> Prompt, hai ca thử giả lập, rủi ro phát hiện và quy trình người duyệt.</div>`,
                quiz: {
                    question: "Điều gì nên có trong Prompt Library dùng cho môi trường y tế?",
                    options: ["Giới hạn dữ liệu, mục đích, người duyệt và kiểm thử giả lập", "Thông tin đăng nhập dùng chung cho cả nhóm", "Chỉ prompt, không cần ghi phiên bản"],
                    answer: 0,
                    explanation: "Prompt cần có mục đích, giới hạn, kiểm soát thay đổi và người chịu trách nhiệm duyệt kết quả."
                }
            }
        ]
    },
    {
        id: "module-3",
        vietnameseTitle: "Tuần 3: Dữ liệu y tế, hình ảnh và dự đoán",
        lessons: [
            {
                id: "3-1",
                title: "FHIR, DICOM và phân tích dữ liệu y tế",
                duration: "13 phút",
                content: `
                    <p class="lesson-lead">Dữ liệu lâm sàng và hình ảnh có thể nằm rải rác ở EMR/EHR, LIS và PACS. Khả năng trao đổi dữ liệu phụ thuộc vào chuẩn, triển khai và chất lượng mapping.</p>
                    <ul><li><strong>FHIR:</strong> chuẩn trao đổi thông tin y tế dựa trên tài nguyên và API.</li><li><strong>DICOM:</strong> chuẩn thường dùng để lưu trữ/truyền tải ảnh y tế và metadata liên quan.</li><li><strong>BigQuery:</strong> nền tảng kho dữ liệu/analytics đám mây; cần thiết kế quyền, vùng dữ liệu, lineage và truy vấn phù hợp.</li><li><strong>Vertex AI:</strong> nền tảng xây dựng/đánh giá ứng dụng ML/AI; không tự làm dữ liệu sạch hoặc bảo đảm tính hợp lệ lâm sàng.</li></ul>
                    <p>Trước phân tích, xác định mục đích sử dụng, cơ sở quyền truy cập, chất lượng mã hóa, thời điểm, nguồn và mức độ đại diện của dữ liệu.</p>`,
                quiz: {
                    question: "DICOM thường liên quan đến loại dữ liệu nào?",
                    options: ["Hình ảnh y tế và thông tin liên quan", "Chỉ bảng lương", "Tệp âm thanh nhạc"],
                    answer: 0,
                    explanation: "DICOM là chuẩn được sử dụng rộng rãi cho ảnh y tế và metadata."
                }
            },
            {
                id: "3-2",
                title: "AI trong hình ảnh y tế: lợi ích và giới hạn",
                duration: "14 phút",
                content: `
                    <p class="lesson-lead">Thị giác máy tính có thể hỗ trợ phát hiện hoặc ưu tiên hình ảnh cần xem xét. Giáo trình nhắc đến các nghiên cứu/hệ thống như ARDA, phân tích nhũ ảnh, CXR Foundation và LYNA như ví dụ theo lĩnh vực.</p>
                    <h2>Câu hỏi cần đặt ra khi đánh giá</h2>
                    <ul><li>Hệ thống được đánh giá trên quần thể, thiết bị và cơ sở nào?</li><li>Đầu ra là nghiên cứu, công cụ hỗ trợ hay sản phẩm được phê duyệt cho chỉ định cụ thể?</li><li>Độ nhạy, độ đặc hiệu, giá trị dự báo và tác động của tỷ lệ bệnh nền được báo cáo ra sao?</li><li>Ai xem xét ca bị gắn cờ, ca không bị gắn cờ và trường hợp không chắc chắn?</li></ul>
                    <p>Hiệu năng trong nghiên cứu không tự động áp dụng cho cơ sở khác. Không sử dụng nội dung bài học này để đọc phim hoặc ra quyết định cho bệnh nhân.</p>`,
                quiz: {
                    question: "Khi xem một kết quả nghiên cứu AI hình ảnh, cần xem xét điều gì ngoài chỉ số tổng quát?",
                    options: ["Quần thể đánh giá, chỉ định, sai số và quy trình giám sát", "Chỉ tên mô hình", "Màu sắc của dashboard"],
                    answer: 0,
                    explanation: "Khả năng áp dụng phụ thuộc quần thể, thiết bị, mục đích, sai số và quy trình lâm sàng."
                }
            },
            {
                id: "3-3",
                title: "Dự đoán nguy cơ và quản lý bệnh mạn",
                duration: "13 phút",
                content: `
                    <p class="lesson-lead">Mô hình dự đoán có thể hỗ trợ ưu tiên theo dõi khi được đánh giá và tích hợp phù hợp. Điểm nguy cơ không phải chẩn đoán và không nên tự động quyết định điều trị.</p>
                    <p>Ví dụ ứng dụng nghiên cứu gồm theo dõi dấu hiệu sinh tồn để cảnh báo suy giảm hoặc ước lượng nguy cơ tái nhập viện. Đánh giá cần xét thời điểm dữ liệu, tỷ lệ cảnh báo sai/bỏ sót, calibration, độ công bằng giữa nhóm và khả năng nhân viên phản hồi.</p>
                    <div class="lesson-callout"><strong>Đưa vào quy trình:</strong> xác định ai nhận cảnh báo, thời hạn phản hồi, hành động chuyên môn được phép, phương án khi hệ thống lỗi và cách theo dõi kết quả.</div>`,
                quiz: {
                    question: "Điểm nguy cơ do mô hình tạo ra nên được hiểu thế nào?",
                    options: ["Một thông tin hỗ trợ cần được chuyên gia diễn giải trong ngữ cảnh", "Chẩn đoán xác định", "Chỉ định tự động cho điều trị"],
                    answer: 0,
                    explanation: "Dự đoán phản ánh mô hình và dữ liệu; người có chuyên môn phải đánh giá trước mọi quyết định."
                }
            },
            {
                id: "3-4",
                title: "Bài tập tuần 3: dữ liệu giả lập tái nhập viện",
                duration: "16 phút",
                content: `
                    <p class="lesson-lead">Bài tập chỉ dùng ca giả lập trong tài liệu. Không đưa dữ liệu này vào mô hình thực tế và không coi kết luận là đánh giá lâm sàng.</p>
                    <div class="lesson-table-wrap"><table class="lesson-table"><thead><tr><th>Mã giả lập</th><th>Tuổi</th><th>HbA1c</th><th>Nhập viện 6 tháng</th><th>Bối cảnh</th><th>Tuân thủ tái khám</th></tr></thead><tbody>
                    <tr><td>BN-001</td><td>68</td><td>9.8%</td><td>3</td><td>Suy tim độ II, bệnh thận mạn giai đoạn 3</td><td>Thấp</td></tr>
                    <tr><td>BN-002</td><td>52</td><td>7.1%</td><td>0</td><td>Tăng huyết áp kiểm soát tốt</td><td>Cao</td></tr>
                    <tr><td>BN-003</td><td>74</td><td>8.5%</td><td>1</td><td>Suy giảm thị lực, sống một mình</td><td>Trung bình</td></tr>
                    </tbody></table></div>
                    <h2>Câu hỏi phân tích</h2><ol><li>Yếu tố nào có thể cần nhóm chăm sóc xem xét thêm? Không tự kết luận xác suất hoặc chẩn đoán.</li><li>Thông tin nào còn thiếu để diễn giải công bằng?</li><li>Đề xuất hỗ trợ theo dõi nào cần được chuyên gia và bệnh nhân xác nhận?</li></ol>
                    <div class="lesson-callout"><strong>Gợi ý học tập:</strong> BN-001 có nhiều yếu tố cần được nhóm chăm sóc đánh giá; BN-003 có yếu tố xã hội/thị lực cần tìm hiểu. Đây không phải xếp hạng nguy cơ đã được xác thực, cũng không phải khuyến cáo điều trị.</div>`,
                quiz: {
                    question: "Bài tập BN-001/BN-003 cho phép kết luận điều gì?",
                    options: ["Có thể tự chẩn đoán hoặc chỉ định chăm sóc từ bảng", "Chỉ dùng để thảo luận giả lập; cần thêm dữ liệu và đánh giá chuyên môn", "Mô hình đã được xác thực cho bệnh nhân thật"],
                    answer: 1,
                    explanation: "Bảng là dữ liệu tổng hợp giả lập, không thay thế mô hình được đánh giá hoặc quyết định chăm sóc."
                }
            }
        ]
    },
    {
        id: "module-4",
        vietnameseTitle: "Tuần 4: Tương lai, an toàn và Capstone",
        lessons: [
            {
                id: "4-1",
                title: "AI tác nhân, y học chính xác và y tế từ xa",
                duration: "13 phút",
                content: `
                    <p class="lesson-lead">Các xu hướng được tài liệu nêu gồm tác nhân AI điều phối quy trình, y học chính xác và y tế từ xa có hỗ trợ AI. Đây là lĩnh vực đang phát triển; nội dung mô tả khái niệm, không khẳng định mọi ứng dụng đã sẵn sàng cho lâm sàng.</p>
                    <ul><li><strong>Agentic AI / Gemini for Healthcare:</strong> có thể điều phối chuỗi tác vụ hành chính như chuẩn bị thông tin hoặc định tuyến việc cần làm; hành động nhạy cảm phải có xác nhận, phân quyền và nhật ký.</li><li><strong>Y học chính xác:</strong> tài liệu nhắc đến Med-Gemini, MedGemma và AlphaFold trong nghiên cứu về mô hình y khoa, dữ liệu sinh học và protein. Đây không phải khuyến nghị sử dụng lâm sàng; cần kiểm chứng trạng thái, mục đích và bằng chứng hiện hành.</li><li><strong>Telehealth/triage:</strong> tài liệu nêu AMIE như hướng nghiên cứu hội thoại y khoa. AI có thể hỗ trợ thu thập thông tin ban đầu trong quy trình được thiết kế an toàn; cần chuyển tiếp nhanh đến người thật khi có dấu hiệu khẩn cấp hoặc không chắc chắn.</li></ul>`,
                quiz: {
                    question: "Đối với tác nhân AI thực hiện nhiều bước trong quy trình chăm sóc, biện pháp nào quan trọng?",
                    options: ["Phân quyền, nhật ký, điểm xác nhận của con người và cơ chế dừng/chuyển tiếp", "Cho phép tác nhân tự thay đổi mọi y lệnh", "Không cần theo dõi hành động"],
                    answer: 0,
                    explanation: "Tác vụ nhiều bước cần giới hạn quyền, khả năng kiểm toán và người giám sát."
                }
            },
            {
                id: "4-2",
                title: "Ảo giác, automation bias và trách nhiệm chuyên môn",
                duration: "13 phút",
                content: `
                    <p class="lesson-lead">Mô hình có thể tạo câu trả lời trôi chảy nhưng sai, thiếu hoặc không phù hợp; automation bias xảy ra khi người dùng quá tin vào gợi ý tự động.</p>
                    <h2>Kiểm soát rủi ro</h2><ul><li>Đối chiếu với hồ sơ và nguồn chuyên môn được phê duyệt.</li><li>Yêu cầu hệ thống nêu dữ kiện chưa biết; không để tự lấp khoảng trống.</li><li>Đánh giá riêng theo nhóm tuổi, bệnh cảnh, ngôn ngữ và cơ sở.</li><li>Cho phép bác sĩ bỏ qua/góp ý; theo dõi sai sót và sự cố.</li><li>Tuân thủ quy định, phạm vi hành nghề và quy trình phê duyệt thiết bị/phần mềm liên quan.</li></ul>
                    <div class="lesson-callout"><strong>Ranh giới an toàn:</strong> Nội dung khóa học không phải hướng dẫn điều trị. Nhân viên y tế cần dùng quy trình chuyên môn và quy định của tổ chức/quốc gia.</div>`,
                quiz: {
                    question: "Automation bias trong sử dụng AI y tế là gì?",
                    options: ["Quá tin vào gợi ý tự động và bỏ qua đánh giá độc lập", "Kiểm tra đầu ra bằng nguồn khác", "Ghi nhật ký phiên bản mô hình"],
                    answer: 0,
                    explanation: "Automation bias là xu hướng phụ thuộc quá mức vào tự động hóa, có thể khiến người dùng bỏ qua bằng chứng trái chiều."
                }
            },
            {
                id: "4-3",
                title: "Capstone: đề xuất ứng dụng Google AI tại cơ sở y tế",
                duration: "16 phút",
                content: `
                    <p class="lesson-lead">Đóng vai nhóm chuyển đổi số và xây dựng đề xuất cho một vấn đề hành chính hoặc vận hành. Chỉ mô tả ở mức kế hoạch học tập; không xử lý hồ sơ bệnh nhân thật.</p>
                    <h2>Năm phần cần hoàn thiện</h2>
                    <ol class="step-list"><li><strong>Bài toán:</strong> quy trình hiện tại, người dùng, mức độ ảnh hưởng và số liệu nền.</li><li><strong>Công cụ:</strong> chọn giải pháp phù hợp sau khi xác minh tính năng và khả năng được tổ chức phê duyệt.</li><li><strong>Workflow:</strong> vị trí AI tham gia, đầu vào/đầu ra, ai duyệt, quy trình chuyển tiếp và xử lý lỗi.</li><li><strong>Bảo mật/tuân thủ:</strong> giảm thiểu dữ liệu, phân quyền, lưu trữ, kiểm toán và yêu cầu pháp lý cần xác minh.</li><li><strong>KPIs:</strong> chỉ số an toàn/chất lượng và vận hành, baseline, mục tiêu, thời hạn và phương pháp đo.</li></ol>
                    <p>Ví dụ bài toán có thể là giảm thời gian chuẩn bị bản nháp hành chính hoặc cải thiện tìm kiếm quy trình nội bộ. Tránh tuyên bố giảm tái nhập viện/biến cố nếu chưa có nghiên cứu và đánh giá phù hợp.</p>`,
                quiz: {
                    question: "Đề xuất Capstone tốt nên đo lường điều gì ngoài thời gian tiết kiệm?",
                    options: ["Chất lượng, an toàn, lỗi, công bằng và trải nghiệm người dùng", "Chỉ số lượt gọi AI", "Không cần baseline"],
                    answer: 0,
                    explanation: "Tác động cần được đo cùng baseline và chỉ số an toàn/chất lượng, không chỉ hiệu quả vận hành."
                }
            },
            {
                id: "4-4",
                title: "Kiểm tra tổng kết khóa học",
                duration: "12 phút",
                content: `
                    <p class="lesson-lead">Bài kiểm tra tổng kết gồm năm câu về an toàn dữ liệu, vai trò hỗ trợ của AI, prompt, dự đoán và giám sát. Chọn đáp án cho tất cả câu hỏi rồi kiểm tra kết quả.</p>
                    <div class="lesson-callout"><strong>Nhắc lại:</strong> Không đưa dữ liệu sức khỏe thật vào công cụ chưa được tổ chức phê duyệt. Mọi ứng dụng lâm sàng cần đánh giá chuyên môn và tuân thủ quy trình hiện hành.</div>`,
                quiz: {
                    questions: [
                        {
                            question: "Trước khi gửi dữ liệu bệnh nhân đến một dịch vụ AI, cần làm gì?",
                            options: ["Dùng ngay nếu tài khoản cá nhân có mật khẩu", "Xác minh phê duyệt, quyền xử lý dữ liệu và biện pháp bảo vệ", "Chỉ bỏ tên là đủ trong mọi tình huống"],
                            answer: 1,
                            explanation: "Cần xác minh công cụ, cơ sở sử dụng, quyền truy cập và nguy cơ tái nhận diện theo chính sách."
                        },
                        {
                            question: "Trong R-C-T-F, chữ F chủ yếu mô tả điều gì?",
                            options: ["Định dạng đầu ra và giới hạn", "Danh tính bệnh nhân", "Kết quả chẩn đoán"],
                            answer: 0,
                            explanation: "Format nêu cấu trúc đầu ra và các giới hạn cần tuân theo."
                        },
                        {
                            question: "Một bản ghi chú lâm sàng AI tạo ra cần được xử lý thế nào?",
                            options: ["Được nhân viên y tế đối chiếu và duyệt theo quy trình", "Tự động xem là hồ sơ chính thức", "Dùng thay cho hội thoại gốc trong mọi trường hợp"],
                            answer: 0,
                            explanation: "Đầu ra là bản nháp cần xác minh với nguồn và phê duyệt theo chính sách."
                        },
                        {
                            question: "Điểm dự đoán tái nhập viện nên được dùng ra sao trong bài học?",
                            options: ["Như một tín hiệu hỗ trợ để chuyên gia xem xét, không phải chẩn đoán", "Như quyết định điều trị tự động", "Như bằng chứng chắc chắn rằng bệnh nhân sẽ tái nhập viện"],
                            answer: 0,
                            explanation: "Mô hình tạo ước lượng không chắc chắn; cần ngữ cảnh, đánh giá và giám sát của con người."
                        },
                        {
                            question: "Mục tiêu quan trọng của Capstone là gì?",
                            options: ["Đề xuất workflow, bảo mật, người duyệt và KPI có baseline", "Chứng minh AI luôn chính xác", "Triển khai ngay trên dữ liệu thật"],
                            answer: 0,
                            explanation: "Đề xuất cần mô tả bài toán, workflow có giám sát, bảo mật và cách đánh giá tác động."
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
                    <p class="lesson-lead">Video bổ trợ giới thiệu Python, những người có thể học ngôn ngữ này và thời gian học dự kiến. Đây là tài liệu tham khảo thêm, không phải nội dung y tế hay hướng dẫn chăm sóc bệnh nhân.</p>
                    <video class="lesson-video" controls preload="metadata" playsinline aria-label="Video giới thiệu học Python">
                        <source src="assets/videos/google-data-analytics-python-intro.mp4" type="video/mp4">
                        Trình duyệt của bạn không hỗ trợ phát video MP4.
                    </video>
                    <p class="lesson-video-note">Dùng các nút điều khiển trên video để phát, tạm dừng hoặc điều chỉnh âm lượng. Đây là tài liệu bổ trợ, không phải nội dung chứng chỉ chính thức của Google.</p>`
            }
        ]
    }
];

window.courseLearning = {
    id: "google-ai-for-healthcare-professionals",
    provider: "Chuyên ngành Google",
    title: "Google AI dành cho chuyên gia chăm sóc sức khỏe",
    modules: googleHealthcareCourse
};
