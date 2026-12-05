const growthMarketingCourse = [
    {
        id: "module-1",
        vietnameseTitle: "Tư duy Growth Marketing và nền tảng GenAI",
        lessons: [
            {
                id: "1-1",
                title: "GenAI trong marketing và phễu tăng trưởng AARRR",
                duration: "18 phút",
                content: `
                    <p class="lesson-lead">Growth Marketing tối ưu toàn bộ vòng đời khách hàng bằng giả thuyết, thử nghiệm và dữ liệu. GenAI có thể tăng tốc công việc sáng tạo và tổng hợp thông tin, nhưng cần chọn đúng bài toán và có người chịu trách nhiệm kiểm tra.</p>
                    <h2>Hai nhóm công nghệ tạo sinh</h2>
                    <ul>
                        <li><strong>Mô hình ngôn ngữ lớn (LLM):</strong> tạo và biến đổi văn bản, tổng hợp nội dung, phân loại phản hồi, hỗ trợ lập kế hoạch. Đầu ra dựa trên mẫu xác suất nên không tự bảo đảm tính đúng sự thật.</li>
                        <li><strong>Mô hình khuếch tán:</strong> tạo hình ảnh hoặc nội dung thị giác từ mô tả; phù hợp để tạo ý tưởng và biến thể hình ảnh quảng cáo.</li>
                    </ul>
                    <h2>Áp dụng theo phễu AARRR</h2>
                    <ul>
                        <li><strong>Acquisition – Thu hút:</strong> nghiên cứu từ khóa, tạo biến thể quảng cáo và tài sản A/B test.</li>
                        <li><strong>Activation – Kích hoạt:</strong> hỗ trợ trải nghiệm “Aha!” đầu tiên, chatbot tư vấn hoặc email chào mừng.</li>
                        <li><strong>Retention – Giữ chân:</strong> phân nhóm phản hồi và đề xuất nội dung chăm sóc phù hợp.</li>
                        <li><strong>Referral – Giới thiệu:</strong> nhắc xin đánh giá đúng thời điểm và hỗ trợ chương trình giới thiệu.</li>
                        <li><strong>Revenue – Doanh thu:</strong> hỗ trợ nội dung bán thêm/bán chéo dựa trên phân khúc phù hợp.</li>
                    </ul>
                    <div class="lesson-callout"><strong>Tư duy tăng trưởng:</strong> Xác định điểm nghẽn và chỉ số nền trước khi chọn công cụ. Không dùng AI chỉ vì nó đang thịnh hành.</div>`,
                quiz: {
                    questions: [
                        { question: "Điểm mạnh thường gặp của GenAI trong Growth Marketing là gì?", options: ["Tạo và biến đổi nội dung, tổng hợp dữ liệu phi cấu trúc", "Bảo đảm mọi số liệu dự báo luôn chính xác", "Thay thế hoàn toàn trách nhiệm của marketer"], answer: 0, explanation: "GenAI hữu ích cho công việc sáng tạo và dữ liệu phi cấu trúc; đầu ra vẫn cần kiểm chứng." },
                        { question: "Tạo nhiều tiêu đề quảng cáo để thu hút lượt truy cập mới thuộc giai đoạn AARRR nào?", options: ["Acquisition", "Retention", "Referral"], answer: 0, explanation: "Acquisition tập trung vào thu hút lưu lượng và khách hàng tiềm năng." },
                        { question: "Khi nào nên ưu tiên Machine Learning dự đoán thay vì yêu cầu LLM đoán con số?", options: ["Dự báo churn trên dữ liệu giao dịch có cấu trúc quy mô lớn", "Viết nhiều cách diễn đạt cho một tiêu đề", "Tóm tắt một bài viết dài"], answer: 0, explanation: "Bài toán định lượng trên dữ liệu bảng cần phương pháp dự báo phù hợp; GenAI có thể hỗ trợ diễn giải hoặc viết nội dung." },
                        { question: "Chỉ số nền (baseline) giúp ích gì cho thử nghiệm?", options: ["Cho phép đo xem thay đổi có cải thiện kết quả hay không", "Giúp bỏ qua việc xác định mục tiêu", "Bảo đảm thử nghiệm thành công"], answer: 0, explanation: "Không có baseline thì khó xác định kết quả trước và sau thay đổi." },
                        { question: "Activation trong AARRR tập trung vào điều gì?", options: ["Giúp người dùng nhận được giá trị đầu tiên từ sản phẩm", "Tăng số lượng đối tác giới thiệu", "Tổng hợp chi phí kế toán cuối năm"], answer: 0, explanation: "Activation là lúc người dùng đạt trải nghiệm giá trị ban đầu." }
                    ]
                }
            },
            {
                id: "1-2",
                title: "Chọn đúng công cụ, bảo mật dữ liệu và kiểm toán quy trình",
                duration: "20 phút",
                content: `
                    <p class="lesson-lead">Generative AI phù hợp với sáng tạo và ngôn ngữ; predictive ML phù hợp với dự báo định lượng và dữ liệu bảng. Cần xác định loại dữ liệu, rủi ro, quyền sử dụng và bước duyệt của con người trước khi đưa AI vào quy trình.</p>
                    <h2>Quy tắc bảo mật</h2>
                    <ul><li>Không đưa thông tin định danh cá nhân (PII), dữ liệu tài chính nhạy cảm hoặc bí mật doanh nghiệp lên công cụ công cộng nếu chưa được phê duyệt.</li><li>Ẩn danh dữ liệu, bỏ trường không cần thiết và tuân theo chính sách bảo mật của tổ chức.</li><li>Kiểm tra điều khoản của nhà cung cấp; không giả định mọi công cụ có cùng cách lưu trữ hoặc sử dụng dữ liệu.</li></ul>
                    <h2>Ảo giác và kiểm duyệt</h2>
                    <p>LLM có thể tạo số liệu, nguồn hoặc thông tin nghe có vẻ hợp lý nhưng không đúng. Yêu cầu nguồn, đối chiếu dữ liệu gốc và không xuất bản tuyên bố quan trọng trước khi người có trách nhiệm duyệt.</p>
                    <h2>Guided Lab: kiểm toán phễu hiện tại</h2>
                    <ol class="step-list"><li>Chọn một sản phẩm/dịch vụ và mô tả khách hàng, kênh cùng mục tiêu kinh doanh.</li><li>Liệt kê ba việc tốn thời gian hoặc điểm nghẽn trong AARRR.</li><li>Với mỗi điểm nghẽn, ghi rõ AI có thể làm gì, con người cần kiểm tra gì, dữ liệu nào được phép dùng.</li><li>Chọn một thử nghiệm nhỏ, KPI nền, thời gian chạy và điều kiện dừng.</li></ol>
                    <div class="lesson-callout"><strong>Đầu ra:</strong> Bản đồ AARRR có ba điểm nghẽn ưu tiên, một giả thuyết thử nghiệm và quy tắc bảo mật dữ liệu.</div>`,
                quiz: {
                    questions: [
                        { question: "Muốn dự báo churn chính xác trên dữ liệu khách hàng có cấu trúc, nên bắt đầu từ đâu?", options: ["Predictive ML phù hợp, rồi dùng GenAI hỗ trợ nội dung giữ chân", "Đưa toàn bộ dữ liệu nhận dạng vào chatbot công cộng", "Dùng công cụ tạo ảnh để suy ra xác suất"], answer: 0, explanation: "Predictive ML phù hợp hơn cho dự báo định lượng trên dữ liệu có cấu trúc." },
                        { question: "Việc tải tệp CRM còn nguyên tên, email và số điện thoại lên AI công cộng có rủi ro gì?", options: ["Lộ dữ liệu định danh và vi phạm chính sách bảo mật", "Làm giảm tốc độ đọc tệp của Excel", "Chỉ làm thay đổi định dạng cột"], answer: 0, explanation: "PII cần được bảo vệ và xử lý theo chính sách được tổ chức phê duyệt." },
                        { question: "Khi AI cung cấp số liệu thị trường mới nhất, marketer nên làm gì?", options: ["Kiểm chứng bằng nguồn đáng tin cậy trước khi dùng", "Tin ngay nếu câu trả lời có nhiều chữ số", "Xóa mọi đường dẫn nguồn"], answer: 0, explanation: "LLM có thể tạo thông tin hoặc nguồn không chính xác; cần kiểm chứng độc lập." },
                        { question: "Một thử nghiệm AI tốt nên có yếu tố nào?", options: ["Giả thuyết, chỉ số nền, KPI và bước duyệt của con người", "Càng nhiều dữ liệu cá nhân càng tốt", "Không cần xác định tiêu chí thành công"], answer: 0, explanation: "Thiết kế đo lường và trách nhiệm kiểm duyệt giúp thử nghiệm an toàn, có thể đánh giá." },
                        { question: "Vai trò Human-in-the-loop trong nội dung tiếp thị là gì?", options: ["Định hướng, kiểm tra tính xác thực và duyệt trước khi xuất bản", "Để AI tự đăng mọi nội dung không cần xem", "Chỉ sửa dấu câu sau khi chiến dịch kết thúc"], answer: 0, explanation: "Con người vẫn chịu trách nhiệm về chiến lược và chất lượng nội dung cuối." }
                    ]
                }
            },
            {
                id: "1-3",
                title: "Bài kiểm tra module 1: Growth và GenAI",
                duration: "10 phút",
                content: `
                    <p class="lesson-lead">Ôn tập cách dùng AARRR, phân biệt GenAI với mô hình dự đoán, bảo vệ dữ liệu và đánh giá kết quả bằng chỉ số.</p>
                    <div class="lesson-callout"><strong>Hoàn thành lab:</strong> Trước khi sang module tiếp theo, ghi lại một điểm nghẽn có thể kiểm chứng trong 7 ngày và dữ liệu tối thiểu cần thiết cho thử nghiệm.</div>`,
                quiz: {
                    questions: [
                        { question: "LLM hữu ích nhất với việc nào sau đây?", options: ["Tổng hợp hàng trăm phản hồi ẩn danh thành chủ đề", "Bảo đảm số dự báo churn đúng tuyệt đối", "Thay thế hệ thống thanh toán"], answer: 0, explanation: "LLM có thể hỗ trợ tổng hợp dữ liệu văn bản phi cấu trúc nhưng cần đối chiếu." },
                        { question: "Tối ưu email chào mừng để người dùng trải nghiệm giá trị đầu tiên tác động trực tiếp đến giai đoạn nào?", options: ["Activation", "Referral", "Revenue"], answer: 0, explanation: "Email onboarding có thể hỗ trợ người dùng đạt giá trị đầu tiên." },
                        { question: "Chỉ số nào nên có trước khi so sánh một thử nghiệm?", options: ["Baseline cùng định nghĩa đo lường", "Một khẩu hiệu quảng cáo", "Danh sách mọi thông tin cá nhân"], answer: 0, explanation: "Baseline cần cùng định nghĩa để đánh giá thay đổi có ý nghĩa." },
                        { question: "Kết quả AI có nguồn trích dẫn nhưng nguồn chưa được kiểm tra thì nên làm gì?", options: ["Xác minh nguồn và số liệu trước khi xuất bản", "Dùng ngay vì có trích dẫn", "Chỉ thay đổi tiêu đề"], answer: 0, explanation: "Trích dẫn có thể bị bịa hoặc diễn giải sai; phải xác minh." },
                        { question: "Một nguyên tắc tối thiểu khi dùng dữ liệu khách hàng với công cụ AI là gì?", options: ["Chỉ dùng dữ liệu được phép, tối thiểu hóa và ẩn danh khi có thể", "Luôn tải dữ liệu thô đầy đủ", "Chia sẻ dữ liệu cho nhiều công cụ khác nhau"], answer: 0, explanation: "Tối thiểu hóa và ẩn danh giảm rủi ro quyền riêng tư." }
                    ]
                }
            }
        ]
    },
    {
        id: "module-2",
        vietnameseTitle: "Kỹ thuật prompt chuyên sâu cho marketer",
        lessons: [
            {
                id: "2-1",
                title: "Khung CO-STAR và prompt có cấu trúc",
                duration: "18 phút",
                content: `
                    <p class="lesson-lead">Prompt chất lượng cung cấp bối cảnh và tiêu chí đầu ra thay vì yêu cầu chung chung. CO-STAR là checklist giúp AI hiểu mục tiêu, đối tượng và định dạng mong muốn.</p>
                    <ul><li><strong>C – Context:</strong> sản phẩm, giai đoạn, USP và ràng buộc.</li><li><strong>O – Objective:</strong> việc cần làm cụ thể.</li><li><strong>S – Style:</strong> cấu trúc/lối viết như kể chuyện hoặc phân tích.</li><li><strong>T – Tone:</strong> cảm xúc như đồng cảm, hài hước hoặc tối giản.</li><li><strong>A – Audience:</strong> đối tượng, kiến thức và nhu cầu.</li><li><strong>R – Response:</strong> định dạng, độ dài và số lượng đầu ra.</li></ul>
                    <h2>Ví dụ prompt</h2>
                    <div class="lesson-callout"><strong>Context:</strong> Khóa học tiếng Anh 1-kèm-1, 20 phút mỗi ngày vào giờ trưa. <strong>Objective:</strong> Viết ba mẫu quảng cáo. <strong>Audience:</strong> Quản lý cấp trung sắp thuyết trình bằng tiếng Anh. <strong>Style/Tone:</strong> câu ngắn, thực tế, đồng cảm. <strong>Response:</strong> bảng gồm angle và nội dung, tối đa 60 từ mỗi mẫu.</div>
                    <p>Yêu cầu dữ liệu hoặc giả định phải được ghi rõ. Với thông tin chưa có, yêu cầu AI nêu câu hỏi hoặc đánh dấu giả định thay vì tự tạo bằng chứng.</p>`,
                quiz: {
                    questions: [
                        { question: "Chữ S và T trong CO-STAR lần lượt chỉ điều gì?", options: ["Style và Tone", "Speed và Target", "Summary và Template"], answer: 0, explanation: "Style là cấu trúc/lối viết; Tone là sắc thái cảm xúc." },
                        { question: "Thành phần nào mô tả người sẽ đọc nội dung?", options: ["Audience", "Response", "Context"], answer: 0, explanation: "Audience xác định đối tượng và nhu cầu của họ." },
                        { question: "Muốn có kết quả dạng bảng với giới hạn số từ, nên nêu điều đó ở đâu?", options: ["Response", "Tone", "Audience"], answer: 0, explanation: "Response quy định định dạng và giới hạn đầu ra." },
                        { question: "Vì sao nên mô tả USP và bối cảnh sản phẩm?", options: ["Để AI tạo nội dung gắn với tình huống thực, thay vì tự đoán", "Để làm prompt dài nhất có thể", "Để tránh xác định mục tiêu"], answer: 0, explanation: "Context giúp mô hình dựa vào thông tin cụ thể được cung cấp." },
                        { question: "Khi dữ kiện quan trọng còn thiếu, prompt nên yêu cầu AI làm gì?", options: ["Nêu giả định hoặc hỏi lại thay vì bịa số liệu", "Tự tạo dữ kiện nghe hợp lý", "Bỏ qua toàn bộ bối cảnh"], answer: 0, explanation: "Làm rõ giả định giúp giảm nguy cơ thông tin sai." }
                    ]
                }
            },
            {
                id: "2-2",
                title: "Few-Shot, lập luận theo bước và Brand Voice",
                duration: "20 phút",
                content: `
                    <p class="lesson-lead">Ví dụ mẫu thường truyền đạt phong cách cụ thể tốt hơn tính từ mơ hồ. Với nhiệm vụ dài, chia quy trình thành các đầu ra trung gian giúp marketer kiểm tra hướng đi trước khi tạo nội dung cuối.</p>
                    <h2>Few-Shot Prompting</h2>
                    <p>Cung cấp 2–3 ví dụ đã được duyệt để AI nhận biết nhịp điệu, cấu trúc, từ ngữ và cách trình bày. Chỉ đưa nội dung bạn có quyền sử dụng và loại bỏ dữ liệu nhạy cảm.</p>
                    <h2>Phân rã nhiệm vụ</h2>
                    <p>Thay vì yêu cầu viết ngay một landing page hoàn chỉnh, yêu cầu lần lượt: xác định nỗi đau dựa trên dữ liệu đầu vào → chọn giả thuyết/angle → lập dàn ý → viết bản nháp → rà soát claim. Đây là quy trình kiểm soát từng bước, không phải yêu cầu AI phơi bày suy nghĩ riêng tư.</p>
                    <h2>Brand Voice System Prompt</h2>
                    <ul><li><strong>Persona:</strong> thương hiệu như một người ra sao?</li><li><strong>Do's:</strong> từ ngữ, cấu trúc, độ dài được khuyến khích.</li><li><strong>Don'ts:</strong> sáo ngữ, claim hoặc cách diễn đạt phải tránh.</li><li><strong>Before/After:</strong> ví dụ chưa đạt và ví dụ đúng chuẩn.</li></ul>
                    <div class="lesson-callout"><strong>Quản trị:</strong> Brand voice là hướng dẫn, không phải giấy phép sao chép nguyên văn tài liệu của bên khác.</div>`,
                quiz: {
                    questions: [
                        { question: "Few-Shot Prompting giúp ích gì nhất?", options: ["Học cấu trúc và giọng thương hiệu từ ví dụ được cung cấp", "Tự tìm tin tức mới nhất mà không cần nguồn", "Tính chính xác ngân sách từ dữ liệu thiếu"], answer: 0, explanation: "Few-shot cung cấp các mẫu để mô hình bắt chước định dạng/phong cách." },
                        { question: "AI lặp lại sáo ngữ thương hiệu; cách khắc phục tốt là gì?", options: ["Nêu negative constraints và cung cấp mẫu viết đã duyệt", "Yêu cầu viết lại nhiều lần nhưng không bổ sung tiêu chí", "Xóa phần mô tả đối tượng"], answer: 0, explanation: "Ràng buộc phủ định và ví dụ cụ thể giúp định hướng đầu ra tốt hơn." },
                        { question: "Brand Voice System Prompt nên bao gồm nội dung nào?", options: ["Persona, nguyên tắc ngôn ngữ, từ cấm và ví dụ", "Mật khẩu tài khoản của cả nhóm", "Thông tin cá nhân khách hàng"], answer: 0, explanation: "Các thành phần này giúp đội ngũ tạo nội dung nhất quán." },
                        { question: "Vì sao chia một nhiệm vụ viết dài thành các bước?", options: ["Có thể duyệt insight và dàn ý trước khi hoàn thiện nội dung", "Bảo đảm mọi thông tin AI tạo ra đều đúng", "Loại bỏ hoàn toàn nhu cầu biên tập"], answer: 0, explanation: "Các mốc trung gian giúp phát hiện lệch hướng sớm." },
                        { question: "Điều gì cần lưu ý khi đưa ví dụ Few-Shot vào công cụ AI?", options: ["Quyền sử dụng và dữ liệu nhạy cảm trong ví dụ", "Càng nhiều PII càng tốt", "Không cần kiểm tra nội dung đầu ra"], answer: 0, explanation: "Ví dụ cần được phép sử dụng và không làm lộ dữ liệu nhạy cảm." }
                    ]
                }
            },
            {
                id: "2-3",
                title: "Guided Lab: thư viện prompt CO-STAR cho thương hiệu",
                duration: "25 phút",
                content: `
                    <p class="lesson-lead">Thực hành tạo một bộ prompt tái sử dụng cho chiến dịch, kết hợp CO-STAR, ví dụ Few-Shot và quy tắc giọng thương hiệu.</p>
                    <h2>Nhiệm vụ</h2>
                    <ol class="step-list"><li>Chọn sản phẩm và nhóm khách hàng mục tiêu; ghi rõ dữ kiện có căn cứ và giả định.</li><li>Soạn Brand Voice System Prompt gồm persona, từ nên dùng, từ cấm và một cặp ví dụ trước/sau.</li><li>Viết prompt CO-STAR để tạo ba biến thể quảng cáo, chỉ dùng claim đã được cung cấp.</li><li>Thêm 2 ví dụ mẫu bạn có quyền sử dụng; yêu cầu định dạng kết quả rõ ràng.</li><li>Đánh giá từng biến thể theo mức phù hợp insight, giọng thương hiệu, tính kiểm chứng và CTA.</li></ol>
                    <h2>Prompt khung có thể sao chép</h2>
                    <div class="lesson-callout"><strong>Vai trò:</strong> chuyên gia Growth Marketing. <strong>Bối cảnh:</strong> [sản phẩm, USP, giai đoạn]. <strong>Mục tiêu:</strong> [nhiệm vụ]. <strong>Đối tượng:</strong> [ICP, nỗi đau]. <strong>Style/Tone:</strong> [quy tắc]. <strong>Ràng buộc:</strong> không bịa số liệu, không dùng [từ cấm], nêu phần chưa xác thực. <strong>Đầu ra:</strong> [số lượng, định dạng, độ dài].</div>
                    <p><strong>Sản phẩm nộp:</strong> một Brand Voice System Prompt, ba prompt chuẩn hóa và bảng chấm nội dung do AI đề xuất.</p>`,
                quiz: {
                    questions: [
                        { question: "Nhiệm vụ lab yêu cầu đầu ra nào?", options: ["Brand Voice System Prompt và thư viện prompt có cấu trúc", "Danh sách mật khẩu quảng cáo", "Một bài viết không có tiêu chí"], answer: 0, explanation: "Mục tiêu là chuẩn hóa prompt và giọng thương hiệu để dùng lại." },
                        { question: "Nếu ví dụ mẫu là nội dung có bản quyền mà bạn không được phép dùng?", options: ["Thay bằng ví dụ tự tạo hoặc có quyền sử dụng", "Sao chép toàn bộ vào prompt", "Đưa ví dụ lên website công khai"], answer: 0, explanation: "Chỉ dùng mẫu phù hợp quyền sử dụng." },
                        { question: "Ràng buộc nào giảm nguy cơ AI tạo claim chưa xác minh?", options: ["Yêu cầu chỉ dùng dữ kiện đầu vào và đánh dấu nội dung chưa xác thực", "Yêu cầu viết hấp dẫn bằng mọi giá", "Yêu cầu bỏ tất cả thông tin nền"], answer: 0, explanation: "Giới hạn nguồn và đánh dấu phần chưa xác thực hỗ trợ kiểm duyệt." },
                        { question: "Cách nào đánh giá đầu ra tốt hơn chỉ dựa vào cảm giác?", options: ["Dùng tiêu chí insight, brand voice, claim và CTA", "Chọn bài dài nhất", "Chọn bài có nhiều tính từ nhất"], answer: 0, explanation: "Rubric gắn với mục tiêu chiến dịch giúp đánh giá nhất quán." },
                        { question: "Few-Shot và negative constraints có vai trò gì trong prompt lab?", options: ["Mẫu giúp định hình phong cách; ràng buộc giúp loại cách diễn đạt không mong muốn", "Cả hai thay thế việc cung cấp bối cảnh", "Cả hai bảo đảm tăng doanh số"], answer: 0, explanation: "Chúng hướng dẫn phong cách và biên giới nội dung, không bảo đảm hiệu quả kinh doanh." }
                    ]
                }
            }
        ]
    },
    {
        id: "module-3",
        vietnameseTitle: "Nghiên cứu thị trường và chân dung khách hàng ICP",
        lessons: [
            {
                id: "3-1",
                title: "ICP, Voice of Customer và Jobs-to-be-Done",
                duration: "18 phút",
                content: `
                    <p class="lesson-lead">Một ICP hữu ích vượt xa tuổi và giới tính: nó mô tả hoàn cảnh cần giải quyết, nỗi đau, rào cản, kết quả mong muốn và ngôn ngữ khách hàng thực sự sử dụng.</p>
                    <h2>Ba câu hỏi cho ICP thực chiến</h2>
                    <ul><li><strong>Hidden Pain Points:</strong> vấn đề nào khiến khách hàng mất thời gian, tiền bạc hoặc cơ hội?</li><li><strong>Psychological Barriers:</strong> điều gì khiến họ trì hoãn mua dù có nhu cầu?</li><li><strong>Voice of Customer:</strong> họ diễn tả vấn đề bằng từ ngữ nguyên văn nào?</li></ul>
                    <h2>Jobs-to-be-Done</h2>
                    <p>JTBD xem khách hàng “thuê” sản phẩm để hoàn thành một công việc trong hoàn cảnh cụ thể. Phân tích lực đẩy khỏi tình trạng hiện tại (Push), sức hút của giải pháp (Pull), thói quen cũ (Habits) và lo ngại khi đổi mới (Anxieties).</p>
                    <p>AI có thể gom nhóm đánh giá, bình luận và câu hỏi; hãy xác minh mẫu dữ liệu, tránh xem một nhóm nhỏ là đại diện cho toàn thị trường.</p>
                    <div class="lesson-callout"><strong>Nguyên tắc:</strong> Trích dẫn nguyên văn phản hồi khi nói về Voice of Customer; tách quan sát thực tế khỏi suy luận của marketer.</div>`,
                quiz: {
                    questions: [
                        { question: "JTBD nhìn nhận việc khách mua sản phẩm như thế nào?", options: ["Họ thuê sản phẩm để hoàn thành một công việc hoặc giải quyết vấn đề", "Họ chỉ mua vì thương hiệu nổi tiếng", "Họ luôn chọn sản phẩm đắt nhất"], answer: 0, explanation: "JTBD tập trung vào tiến bộ/kết quả khách hàng muốn đạt được." },
                        { question: "ICP phục vụ nội dung chuyển đổi nên bao gồm gì?", options: ["Nỗi đau, rào cản tâm lý và kết quả mong muốn", "Danh sách căn cước khách hàng", "Sở thích không liên quan đến quyết định"], answer: 0, explanation: "Các yếu tố này giúp nội dung giải quyết lý do mua và do dự." },
                        { question: "Voice of Customer là gì?", options: ["Ngôn từ khách hàng thực tế dùng để mô tả trải nghiệm", "Slogan do công ty tự tạo", "Dự đoán của AI không có dữ liệu"], answer: 0, explanation: "VoC ghi nhận tiếng nói và diễn đạt thực tế của khách hàng." },
                        { question: "Trong JTBD, Anxieties thường chỉ điều gì?", options: ["Lo ngại hoặc rào cản khi khách cân nhắc đổi sang giải pháp mới", "Doanh thu trung bình hàng năm", "Màu sắc của quảng cáo"], answer: 0, explanation: "Anxieties là lực cản tâm lý khiến khách ngần ngại thay đổi." },
                        { question: "AI gom nhóm một số đánh giá tiêu cực; kết luận nào phù hợp?", options: ["Đây là tín hiệu cần kiểm chứng, không mặc nhiên đại diện toàn thị trường", "Tất cả khách hàng đều có cùng vấn đề", "Có thể bịa thêm trích dẫn để hoàn thiện báo cáo"], answer: 0, explanation: "Mẫu và phương pháp thu thập cần được xem xét trước khi khái quát." }
                    ]
                }
            },
            {
                id: "3-2",
                title: "Khai thác insight và phân cụm đánh giá khách hàng",
                duration: "20 phút",
                content: `
                    <p class="lesson-lead">Đánh giá tiêu cực có thể chỉ ra khoảng trống sản phẩm và dịch vụ. Dùng AI để tăng tốc phân loại, nhưng giữ trích dẫn gốc và ngữ cảnh để không làm “đẹp hóa” cảm xúc khách hàng.</p>
                    <h2>Quy trình Voice of Customer Mining</h2>
                    <ol class="step-list"><li><strong>Gather:</strong> thu thập phản hồi công khai phù hợp, ghi nguồn và loại bỏ thông tin nhận dạng cá nhân.</li><li><strong>Cluster:</strong> yêu cầu AI nhóm các vấn đề thành chủ đề; tách số lượng quan sát khỏi tỷ lệ đại diện.</li><li><strong>Quote:</strong> yêu cầu trích nguyên văn các câu minh họa, không tự viết lại thành lời khách hàng.</li><li><strong>Translate:</strong> chuyển insight đã xác minh thành giả thuyết nội dung hoặc cải tiến sản phẩm.</li></ol>
                    <h2>Guided Lab: ghế công thái học</h2>
                    <p>Với bộ đánh giá mẫu trong giáo trình, phân loại vấn đề về lắp ráp, độ vừa vặn, độ bền, thoải mái và hướng dẫn sử dụng. Xây ICP thu nhỏ gồm nỗi đau, tiêu chí mua, rào cản, công việc cần hoàn thành và hai trích dẫn nguyên văn.</p>
                    <div class="lesson-callout"><strong>Prompt gợi ý:</strong> “Chỉ dựa trên các đánh giá đã cung cấp. Nhóm chủ đề; trích nguyên văn tối đa hai câu; phân biệt quan sát và giả thuyết; không suy rộng tỷ lệ ra toàn thị trường; không đưa thông tin cá nhân vào kết quả.”</div>
                    <p><strong>Sản phẩm nộp:</strong> bảng insight gồm chủ đề, bằng chứng nguyên văn, suy luận, mức tin cậy và câu hỏi cần nghiên cứu thêm.</p>`,
                quiz: {
                    questions: [
                        { question: "Vì sao nên yêu cầu AI trích nguyên văn đánh giá?", options: ["Để giữ ngôn từ và sắc thái thật, tránh diễn đạt lại sai", "Để tạo thêm số lượng đánh giá", "Để thay thế việc kiểm tra nguồn"], answer: 0, explanation: "Trích dẫn nguyên văn giúp marketer kiểm chứng insight với dữ liệu gốc." },
                        { question: "Trước khi tải bình luận khách hàng lên công cụ AI, cần làm gì?", options: ["Loại bỏ PII và kiểm tra quyền sử dụng dữ liệu", "Giữ nguyên email để xác định khách", "Thêm số thẻ để cá nhân hóa"], answer: 0, explanation: "Ẩn danh và kiểm tra quyền xử lý giảm rủi ro quyền riêng tư." },
                        { question: "Đánh giá tiêu cực thường hữu ích vì sao?", options: ["Có thể nêu rõ điểm thất vọng và ngôn từ khách dùng", "Chứng minh mọi sản phẩm đối thủ đều kém", "Tự động tạo ra mẫu nghiên cứu đại diện"], answer: 0, explanation: "Đánh giá giúp phát hiện giả thuyết về pain points nhưng vẫn cần kiểm chứng." },
                        { question: "Khi AI đưa tỷ lệ chủ đề từ một mẫu nhỏ, nên trình bày ra sao?", options: ["Ghi rõ mẫu và không coi tỷ lệ đó là đại diện nếu chưa có căn cứ", "Khẳng định đó là tỷ lệ của toàn thị trường", "Xóa thông tin về nguồn"], answer: 0, explanation: "Quy mô và cách lấy mẫu giới hạn mức độ khái quát." },
                        { question: "Bản ICP hữu ích cần mô tả gì ngoài nhân khẩu học?", options: ["JTBD, nỗi đau, tiêu chí mua và rào cản", "Số điện thoại cụ thể của khách", "Danh sách dữ liệu nhạy cảm"], answer: 0, explanation: "Hành vi, nhu cầu và rào cản định hướng thông điệp sát quyết định mua." }
                    ]
                }
            },
            {
                id: "3-3",
                title: "Bài kiểm tra module 3: nghiên cứu khách hàng",
                duration: "10 phút",
                content: `
                    <p class="lesson-lead">Kiểm tra cách phân biệt dữ liệu với giả định, vận dụng JTBD và dùng AI một cách có trách nhiệm trong nghiên cứu khách hàng.</p>
                    <div class="lesson-callout"><strong>Hoàn thành lab:</strong> Bản ICP cần có ít nhất một bằng chứng gốc, một rào cản tâm lý, kết quả JTBD và một câu hỏi nghiên cứu tiếp theo.</div>`,
                quiz: {
                    questions: [
                        { question: "Khách hàng phàn nàn “lắp ghế mất 45 phút”; đây là gì?", options: ["Bằng chứng trong dữ liệu về trải nghiệm lắp ráp", "Bằng chứng rằng 45% thị trường không mua", "Một kết luận về mọi sản phẩm"], answer: 0, explanation: "Đó là nội dung quan sát được trong một phản hồi; cần thêm dữ liệu để khái quát." },
                        { question: "Muốn chuyển insight thành quảng cáo, nên làm gì trước?", options: ["Kiểm tra bằng chứng và chọn một giả thuyết angle", "Bịa thêm số liệu để tăng sức thuyết phục", "Bỏ qua ngôn từ khách hàng"], answer: 0, explanation: "Insight cần được xác thực và gắn với giả thuyết có thể thử nghiệm." },
                        { question: "Khách “thuê” ghế để ngồi thoải mái hơn khi làm việc; khái niệm phù hợp là gì?", options: ["Jobs-to-be-Done", "GEO", "Data Validation"], answer: 0, explanation: "JTBD mô tả kết quả mà khách cần đạt trong hoàn cảnh cụ thể." },
                        { question: "Vì sao không nên biến mẫu đánh giá nhỏ thành tỷ lệ toàn thị trường?", options: ["Mẫu có thể thiên lệch và không đại diện", "Vì AI không thể đọc tiếng Việt", "Vì tỷ lệ không bao giờ dùng được"], answer: 0, explanation: "Cần xem xét cách thu thập và tính đại diện của mẫu." },
                        { question: "Một trích dẫn VoC có tên và số điện thoại nên được xử lý thế nào trong bài tập?", options: ["Ẩn danh hoặc bỏ dữ liệu nhận dạng trước khi phân tích/chia sẻ", "Giữ nguyên để trích dẫn chính xác", "Đăng công khai để tăng độ tin cậy"], answer: 0, explanation: "Trích dẫn không cần tiết lộ danh tính; cần bảo vệ thông tin cá nhân." }
                    ]
                }
            }
        ]
    },
    {
        id: "module-4",
        vietnameseTitle: "Sản xuất nội dung và quảng cáo đa phương tiện",
        lessons: [
            {
                id: "4-1",
                title: "Creative Testing Matrix và dây chuyền đa phương tiện",
                duration: "20 phút",
                content: `
                    <p class="lesson-lead">Tăng Testing Velocity bằng cách thử nghiệm có hệ thống các góc tiếp cận, câu mở đầu và định dạng. Tạo nhiều biến thể không đồng nghĩa với việc đăng tất cả; cần giả thuyết và cách đo rõ ràng.</p>
                    <h2>Creative Testing Matrix</h2>
                    <ul><li><strong>Angle:</strong> giả thuyết tâm lý như sức khỏe, tiết kiệm thời gian hoặc bằng chứng xã hội.</li><li><strong>Hook:</strong> câu mở đầu gây chú ý trong vài giây đầu.</li><li><strong>Format:</strong> ảnh tĩnh, video ngắn hoặc nội dung theo kênh.</li></ul>
                    <h2>Pipeline tạo nội dung</h2>
                    <ol class="step-list"><li>LLM lên ý tưởng và viết copy theo PAS (Problem – Agitate – Solve).</li><li>Công cụ tạo ảnh tạo bối cảnh/tài sản thị giác dựa trên prompt chi tiết.</li><li>Công cụ video/giọng nói hỗ trợ storyboard, voice-over và B-roll.</li><li>Con người rà soát nội dung, hình ảnh, claim, bản quyền và chính sách nền tảng.</li></ol>
                    <p>Trên landing page, AI đa phương thức có thể giúp phát hiện đoạn gây bối rối, thiếu bằng chứng tin cậy hoặc CTA chưa rõ nếu được cung cấp ảnh chụp và bối cảnh.</p>
                    <div class="lesson-callout"><strong>Thử nghiệm tốt:</strong> thay đổi một biến số chính mỗi lần hoặc thiết kế ma trận có chủ đích; ghi lại audience, ngân sách, thời gian và chỉ số đánh giá.</div>`,
                quiz: {
                    questions: [
                        { question: "Lý do chính tạo nhiều angle và hook là gì?", options: ["Tăng tốc độ thử nghiệm các giả thuyết sáng tạo", "Bắt buộc phải đăng mọi biến thể", "Không cần theo dõi hiệu quả"], answer: 0, explanation: "Các biến thể hỗ trợ thử nghiệm có chủ đích và học nhanh hơn." },
                        { question: "PAS là viết tắt của cụm nào?", options: ["Problem – Agitate – Solve", "Plan – Action – Success", "Product – Audience – Sales"], answer: 0, explanation: "PAS gồm nêu vấn đề, làm rõ hệ quả và đưa ra giải pháp." },
                        { question: "Hook trong video ngắn có vai trò gì?", options: ["Thu hút chú ý ở phần mở đầu", "Thay thế toàn bộ nội dung và CTA", "Chứng minh hiệu quả chiến dịch"], answer: 0, explanation: "Hook mở đầu giúp người xem hiểu lý do tiếp tục xem." },
                        { question: "AI đa phương thức có thể hỗ trợ CRO bằng cách nào?", options: ["Phân tích ảnh chụp landing page để gợi ý điểm gây bối rối/thiếu tin cậy", "Tự truy cập dữ liệu riêng của đối thủ", "Bảo đảm tỷ lệ chuyển đổi tăng"], answer: 0, explanation: "AI có thể gợi ý nhận xét về bố cục nhưng cần kiểm tra bằng người dùng và dữ liệu." },
                        { question: "Testing Velocity có ý nghĩa gì?", options: ["Tốc độ thiết kế và đánh giá các thử nghiệm sáng tạo", "Số lượng bài đăng không cần phân tích", "Tốc độ tải tệp quảng cáo"], answer: 0, explanation: "Tốc độ thử nghiệm giúp kiểm chứng nhiều giả thuyết phù hợp hơn." }
                    ]
                }
            },
            {
                id: "4-2",
                title: "Bản quyền, chính sách quảng cáo và Human-in-the-loop",
                duration: "18 phút",
                content: `
                    <p class="lesson-lead">Nội dung tạo bằng AI vẫn cần rà soát quyền sử dụng, tính chính xác, tính đại diện và chính sách nền tảng. Con người chịu trách nhiệm với nội dung phát hành và cách quảng cáo được trình bày.</p>
                    <h2>Rà soát hình ảnh và video</h2>
                    <ul><li>Kiểm tra lỗi hình thể, sản phẩm, chữ và chi tiết bất thường; tránh hình ảnh tạo cảm giác giả tạo.</li><li>Dùng ảnh AI như bản nháp/tài sản nền; bổ sung nhận diện, bố cục và giá trị sáng tạo phù hợp.</li><li>Kiểm tra giấy phép, điều khoản công cụ, quyền với logo, người thật, nhạc và tư liệu đầu vào.</li></ul>
                    <h2>Human-in-the-loop trước khi chạy quảng cáo</h2>
                    <ul><li>Xác minh claim, số liệu, giá, chính sách và nguồn dẫn.</li><li>Kiểm tra nội dung có phóng đại, gây hiểu lầm, nhạy cảm hoặc vi phạm quy định/ngành hàng không.</li><li>Đối chiếu quy định hiện hành của nền tảng và khu vực; AI không bảo đảm quảng cáo được duyệt.</li></ul>
                    <h2>Guided Lab: chiến dịch bình giữ nhiệt thông minh</h2>
                    <p>Sản phẩm mẫu: bình nhắc uống nước bằng đèn và hiển thị nhiệt độ. Tạo hai angle: (1) sự tiện lợi trong ngày làm việc, (2) trải nghiệm công nghệ. Với mỗi angle, soạn hai hook, một bài PAS dưới 80 từ, prompt tạo ảnh và storyboard video 15 giây.</p>
                    <div class="lesson-callout"><strong>Checklist:</strong> không hứa hẹn tác dụng sức khỏe không được chứng minh; kiểm tra sản phẩm/ảnh đúng thực tế; con người duyệt nội dung trước khi xuất bản.</div>`,
                quiz: {
                    questions: [
                        { question: "Trước khi chạy quảng cáo do AI hỗ trợ, ai cần kiểm tra claim và nội dung?", options: ["Con người có trách nhiệm duyệt chiến dịch", "Không ai nếu nội dung do AI tạo", "Chỉ công cụ tạo ảnh"], answer: 0, explanation: "Human-in-the-loop giữ trách nhiệm xác minh và duyệt nội dung phát hành." },
                        { question: "Dùng hình ảnh AI thương mại cần xem xét gì?", options: ["Điều khoản công cụ, quyền tư liệu đầu vào và nội dung hình ảnh", "Chỉ độ phân giải ảnh", "Không cần vì AI tạo ra"], answer: 0, explanation: "Quyền sử dụng phụ thuộc công cụ, nguồn đầu vào và quy định liên quan." },
                        { question: "Một claim về sức khỏe chưa có bằng chứng được AI viết ra thì nên làm gì?", options: ["Loại bỏ hoặc xác minh theo quy định trước khi dùng", "Dùng vì nghe thuyết phục", "Thêm chữ in hoa"], answer: 0, explanation: "Claim cần có căn cứ và tuân thủ quy định liên quan." },
                        { question: "Một ma trận creative test nên ghi lại gì?", options: ["Angle, hook, format, audience và KPI", "Chỉ màu nền", "Mật khẩu tài khoản quảng cáo"], answer: 0, explanation: "Ghi rõ biến số và chỉ số giúp hiểu kết quả thử nghiệm." },
                        { question: "Tác dụng phù hợp của AI phân tích landing page là gì?", options: ["Tạo giả thuyết cải thiện cần kiểm tra", "Thay thế hoàn toàn nghiên cứu người dùng", "Bảo đảm CRO tăng ngay"], answer: 0, explanation: "Gợi ý từ AI là giả thuyết cần kiểm chứng, không phải bảo đảm hiệu quả." }
                    ]
                }
            },
            {
                id: "4-3",
                title: "Bài kiểm tra module 4: quảng cáo đa phương tiện",
                duration: "10 phút",
                content: `
                    <p class="lesson-lead">Ôn tập cách xây dựng ma trận sáng tạo, áp dụng PAS và duyệt nội dung quảng cáo AI trước khi phát hành.</p>
                    <div class="lesson-callout"><strong>Hoàn thành lab:</strong> Lưu hai angle, hook, copy, prompt hình ảnh, storyboard video và checklist duyệt của con người.</div>`,
                quiz: {
                    questions: [
                        { question: "Trong PAS, “Agitate” có nhiệm vụ gì?", options: ["Làm rõ hệ quả của vấn đề trước khi đưa giải pháp", "Nêu bảng giá", "Kết thúc chiến dịch"], answer: 0, explanation: "Agitate giúp mô tả vấn đề/hệ quả; tránh phóng đại hoặc gây sợ hãi sai lệch." },
                        { question: "Thay đổi đồng thời mọi yếu tố quảng cáo khiến điều gì khó hơn?", options: ["Xác định yếu tố nào tạo ra khác biệt kết quả", "Tải ảnh lên", "Đặt tên chiến dịch"], answer: 0, explanation: "Thiết kế thử nghiệm cần giúp phân biệt ảnh hưởng của biến số." },
                        { question: "Storyboard video 15 giây nên nêu những gì?", options: ["Mốc thời gian, hình ảnh và lời thoại/voice-over", "Chỉ danh sách công cụ AI", "Dữ liệu khách hàng có định danh"], answer: 0, explanation: "Storyboard kết nối thời điểm, cảnh và lời thoại thành một video ngắn." },
                        { question: "Khi AI tạo ảnh có sai lệch sản phẩm, nên làm gì?", options: ["Sửa hoặc loại bỏ và kiểm tra hình ảnh trước khi dùng", "Đăng ngay vì chỉ là lỗi nhỏ", "Nêu claim không liên quan"], answer: 0, explanation: "Quảng cáo phải thể hiện đúng sản phẩm và được con người kiểm tra." },
                        { question: "Mục tiêu của A/B testing creative là gì?", options: ["So sánh giả thuyết sáng tạo bằng chỉ số đã xác định", "Đảm bảo mọi quảng cáo đều thành công", "Thay thế việc xác định audience"], answer: 0, explanation: "A/B testing giúp so sánh biến thể theo tiêu chí đo lường." }
                    ]
                }
            }
        ]
    },
    {
        id: "module-5",
        vietnameseTitle: "Tự động hóa phễu và cá nhân hóa quy mô lớn",
        lessons: [
            {
                id: "5-1",
                title: "GEO và tự động hóa marketing bằng AI",
                duration: "20 phút",
                content: `
                    <p class="lesson-lead">Marketing automation kết hợp trigger, dữ liệu có quyền sử dụng, quy tắc phân luồng và bước kiểm soát. GenAI có thể cá nhân hóa nội dung, nhưng không nên tự gửi mọi đầu ra mà không giới hạn.</p>
                    <h2>GEO – Generative Engine Optimization</h2>
                    <p>GEO hướng tới làm cho nội dung có cơ hội được công cụ tìm kiếm/đáp án AI trích dẫn. Tập trung vào nội dung hữu ích, chuyên sâu, có cấu trúc, nguồn rõ ràng và thông tin đáng tin cậy; không có kỹ thuật nào bảo đảm được trích dẫn.</p>
                    <h2>Luồng automation cơ bản</h2>
                    <ol class="step-list"><li>Khách hàng đồng ý và gửi biểu mẫu.</li><li>Hệ thống chỉ chuyển trường dữ liệu cần thiết sang bước phân loại.</li><li>AI gợi ý phân khúc/lead score theo tiêu chí đã định; quy tắc kiểm tra dữ liệu và mức tin cậy.</li><li>Gửi nội dung chăm sóc được duyệt hoặc chuyển cho nhân viên phụ trách.</li><li>Ghi log, theo dõi phản hồi và cho phép người dùng từ chối nhận tin theo quy định.</li></ol>
                    <div class="lesson-callout"><strong>Human handoff:</strong> Khiếu nại, vấn đề nhạy cảm, thông tin không có trong nguồn hoặc yêu cầu gặp người thật phải được chuyển cho nhân viên.</div>`,
                quiz: {
                    questions: [
                        { question: "GEO hướng đến điều gì?", options: ["Tạo nội dung hữu ích, có cấu trúc và đáng tin để công cụ AI có thể trích dẫn", "Nhồi lặp từ khóa", "Bảo đảm đứng đầu mọi kết quả AI"], answer: 0, explanation: "GEO nhấn mạnh khả năng nội dung hữu ích, đáng tin được hệ thống AI trích dẫn nhưng không bảo đảm kết quả." },
                        { question: "Bước đầu trong workflow sau khi khách gửi form là gì?", options: ["Kiểm tra sự đồng ý và chỉ xử lý dữ liệu cần thiết", "Gửi ngay mọi dữ liệu lên nhiều mô hình", "Gọi cho khách bất kể thời gian"], answer: 0, explanation: "Cần xử lý dữ liệu đúng mục đích và theo quyền đã được cấp." },
                        { question: "Lead scoring nên dựa trên điều gì?", options: ["Tiêu chí rõ ràng, dữ liệu phù hợp và có thể giải thích", "Suy đoán không kiểm chứng", "Thông tin nhạy cảm không liên quan"], answer: 0, explanation: "Quy tắc minh bạch giúp đánh giá và kiểm tra sai lệch." },
                        { question: "Human handoff nên xảy ra khi nào?", options: ["Khách yêu cầu người thật hoặc có khiếu nại/ca phức tạp", "Mọi câu hỏi FAQ đều cần dừng", "Không bao giờ"], answer: 0, explanation: "Vấn đề phức tạp, nhạy cảm hoặc yêu cầu trực tiếp cần nhân viên xử lý." },
                        { question: "Điều gì giúp GEO ngoài việc dùng từ khóa?", options: ["Nội dung chuyên sâu, nguồn và cấu trúc rõ ràng", "Lặp từ khóa trong mọi câu", "Ẩn nguồn trích dẫn"], answer: 0, explanation: "Nội dung có giá trị và cấu trúc hỗ trợ khả năng được hiểu/trích dẫn." }
                    ]
                }
            },
            {
                id: "5-2",
                title: "Knowledge Base, cá nhân hóa và kiểm soát chatbot",
                duration: "18 phút",
                content: `
                    <p class="lesson-lead">Chatbot LLM cần nguồn thông tin được quản lý, phạm vi trả lời rõ ràng và lối thoát sang con người. Cá nhân hóa chỉ nên dùng dữ liệu phù hợp, được phép và cần thiết.</p>
                    <h2>Ba lớp bảo vệ chatbot</h2>
                    <ul><li><strong>Knowledge Base:</strong> tài liệu sản phẩm, giá, FAQ và chính sách có chủ sở hữu, ngày cập nhật và nguồn.</li><li><strong>Grounding:</strong> yêu cầu trả lời dựa trên nguồn được cung cấp; nêu rõ khi không tìm thấy thông tin.</li><li><strong>Human Handoff:</strong> chuyển ngay khiếu nại gay gắt, vấn đề thanh toán phức tạp, yêu cầu gặp người thật hoặc câu hỏi vượt phạm vi.</li></ul>
                    <h2>Cá nhân hóa an toàn</h2>
                    <p>Gửi nội dung dựa trên nhu cầu khách tự khai báo, không suy đoán đặc điểm nhạy cảm. Lưu ý đồng ý nhận tin, tần suất gửi, cơ chế từ chối và khả năng sửa/xóa dữ liệu theo chính sách áp dụng.</p>
                    <h2>Guided Lab: form → phân loại → email</h2>
                    <ol class="step-list"><li>Vẽ trigger form, trường dữ liệu tối thiểu, consent và nơi lưu.</li><li>Định nghĩa tiêu chí lead nóng/ấm/lạnh và xử lý trường hợp AI không chắc.</li><li>Soạn email theo mục tiêu khách khai báo, không đưa thông tin cá nhân thừa vào prompt.</li><li>Thêm bước duyệt, log lỗi, giới hạn gửi và unsubscribe.</li><li>Vẽ nhánh handoff cho khiếu nại hoặc yêu cầu tư vấn trực tiếp.</li></ol>
                    <p><strong>Sản phẩm nộp:</strong> sơ đồ workflow, mẫu email, tiêu chí lead score và checklist an toàn.</p>`,
                quiz: {
                    questions: [
                        { question: "Knowledge Base của chatbot nên gồm gì?", options: ["Tài liệu sản phẩm/chính sách có nguồn và được cập nhật", "Mọi thông tin khách hàng thô", "Nội dung do chatbot tự bịa"], answer: 0, explanation: "Nguồn có quản trị giúp chatbot trả lời bám tài liệu đáng tin." },
                        { question: "Chatbot không tìm thấy câu trả lời trong nguồn thì nên làm gì?", options: ["Nêu giới hạn và chuyển người xử lý khi cần", "Tự hứa một chính sách", "Bịa liên kết hỗ trợ"], answer: 0, explanation: "Không có căn cứ thì không nên suy diễn; cần chuyển tiếp phù hợp." },
                        { question: "Cá nhân hóa email an toàn nên dựa trên gì?", options: ["Nhu cầu khách đã cung cấp và dữ liệu được phép sử dụng", "Suy đoán đặc điểm nhạy cảm", "Dữ liệu lấy từ bên thứ ba không rõ nguồn"], answer: 0, explanation: "Dùng dữ liệu phù hợp mục đích và có căn cứ." },
                        { question: "Workflow cần có gì khi AI phân loại với độ tin cậy thấp?", options: ["Nhánh rà soát thủ công hoặc xin thêm thông tin", "Tự gửi khuyến mãi chắc chắn", "Xóa log"], answer: 0, explanation: "Trường hợp không chắc cần xử lý an toàn thay vì hành động tự động không kiểm soát." },
                        { question: "Vì sao cần cơ chế unsubscribe trong chiến dịch email?", options: ["Tôn trọng lựa chọn nhận tin và yêu cầu tuân thủ phù hợp", "Để tăng số email gửi", "Để lưu thêm PII"], answer: 0, explanation: "Người nhận cần có cách quản lý hoặc từ chối nhận thông tin theo quy định áp dụng." }
                    ]
                }
            },
            {
                id: "5-3",
                title: "Bài kiểm tra module 5: automation và GEO",
                duration: "10 phút",
                content: `
                    <p class="lesson-lead">Ôn tập thiết kế workflow có kiểm soát, chatbot dựa trên nguồn và nội dung GEO đáng tin cậy.</p>
                    <div class="lesson-callout"><strong>Hoàn thành lab:</strong> Kiểm tra sơ đồ có consent, dữ liệu tối thiểu, phân loại, human handoff, log, bước duyệt và unsubscribe.</div>`,
                quiz: {
                    questions: [
                        { question: "AI chấm lead score không giải thích được tiêu chí; nên làm gì?", options: ["Làm rõ tiêu chí và kiểm tra sai lệch trước khi tự động hóa", "Dùng điểm đó để từ chối khách ngay", "Tăng thu thập dữ liệu nhạy cảm"], answer: 0, explanation: "Chấm điểm cần có tiêu chí có thể rà soát và phù hợp mục đích." },
                        { question: "Khách hàng phàn nàn gay gắt về khoản thanh toán với chatbot; bước phù hợp là gì?", options: ["Human handoff cho nhân viên", "Gửi email quảng cáo tự động", "Yêu cầu nhập lại thẻ"], answer: 0, explanation: "Vấn đề phức tạp/nhạy cảm cần con người tiếp nhận." },
                        { question: "Nội dung nào giúp chatbot tránh bịa chính sách?", options: ["Knowledge Base cập nhật, yêu cầu dựa vào nguồn và nêu khi không biết", "Cho phép trả lời mọi thứ", "Ẩn ngày cập nhật tài liệu"], answer: 0, explanation: "Nguồn được quản trị và giới hạn trả lời giúp giảm suy diễn." },
                        { question: "Workflow tự động hóa nên lưu gì để có thể kiểm tra vận hành?", options: ["Trạng thái xử lý và log phù hợp với chính sách dữ liệu", "Toàn bộ dữ liệu nhạy cảm không giới hạn", "Không lưu bất kỳ trạng thái nào"], answer: 0, explanation: "Log tối thiểu phù hợp hỗ trợ kiểm tra lỗi và kiểm soát." },
                        { question: "GEO có bảo đảm nội dung sẽ được AI trích dẫn không?", options: ["Không; có thể tăng tính rõ ràng/đáng tin nhưng không bảo đảm", "Có, nếu lặp từ khóa đủ lần", "Có, chỉ cần dùng chatbot"], answer: 0, explanation: "Việc được trích dẫn phụ thuộc hệ thống và không có bảo đảm." }
                    ]
                }
            }
        ]
    },
    {
        id: "module-6",
        vietnameseTitle: "Phân tích dữ liệu tăng trưởng và Capstone",
        lessons: [
            {
                id: "6-1",
                title: "CAC, LTV, ROAS và thử nghiệm tăng trưởng",
                duration: "20 phút",
                content: `
                    <p class="lesson-lead">Growth Marketing dựa trên phép đo nhất quán chứ không chỉ cảm nhận. AI có thể giúp phát hiện bất thường và đề xuất giả thuyết; số liệu và quyết định ngân sách vẫn cần được kiểm tra.</p>
                    <h2>Các chỉ số cần hiểu</h2>
                    <ul><li><strong>CAC:</strong> chi phí thu hút một khách hàng theo phạm vi chi phí và thời kỳ đã định nghĩa.</li><li><strong>LTV:</strong> giá trị vòng đời khách hàng; cần ghi rõ doanh thu hay lợi nhuận và các giả định duy trì.</li><li><strong>ROAS:</strong> doanh thu quy cho quảng cáo chia cho chi phí quảng cáo; không đồng nghĩa lợi nhuận.</li><li><strong>CTR:</strong> tỷ lệ nhấp trên lượt hiển thị theo định nghĩa nền tảng.</li><li><strong>Retention:</strong> mức độ khách tiếp tục sử dụng/mua lại trong khoảng thời gian xác định.</li></ul>
                    <h2>Phân tích dữ liệu với AI</h2>
                    <ol class="step-list"><li>Ẩn danh và kiểm tra dữ liệu CSV/Excel, định nghĩa cột và khoảng thời gian.</li><li>Yêu cầu AI mô tả dữ liệu, nêu bất thường và phân biệt quan sát với giả thuyết.</li><li>Kiểm tra phép tính bằng nguồn gốc hoặc công thức độc lập.</li><li>Đề xuất thay đổi ngân sách như giả thuyết có guardrail; không scale chỉ từ một biến động ngắn hạn.</li></ol>
                    <div class="lesson-callout"><strong>Ví dụ:</strong> CTR cao nhưng chuyển đổi thấp có thể do trang đích, chất lượng traffic, thông điệp hoặc tracking. Cần kiểm tra funnel trước khi kết luận nguyên nhân.</div>`,
                quiz: {
                    questions: [
                        { question: "ROAS cao có đồng nghĩa chiến dịch có lợi nhuận cao không?", options: ["Không nhất thiết; ROAS không tính toàn bộ chi phí và biên lợi nhuận", "Luôn luôn", "Chỉ khi CTR thấp"], answer: 0, explanation: "ROAS đo doanh thu quảng cáo so với chi phí quảng cáo, không phản ánh đầy đủ lợi nhuận." },
                        { question: "Trước khi phân tích tệp chiến dịch với AI, nên làm gì?", options: ["Ẩn danh dữ liệu và xác định ý nghĩa các cột", "Tải mọi PII lên công cụ công cộng", "Xóa các tiêu đề cột"], answer: 0, explanation: "Ẩn danh và mô tả schema giúp bảo vệ dữ liệu và diễn giải đúng." },
                        { question: "CTR tăng nhưng chuyển đổi giảm; bước tốt tiếp theo là gì?", options: ["Kiểm tra chất lượng traffic, landing page, tracking và các bước funnel", "Kết luận ngay quảng cáo thành công", "Tăng ngân sách vô hạn"], answer: 0, explanation: "Cần chẩn đoán toàn bộ hành trình và tracking trước khi hành động." },
                        { question: "CAC cần được định nghĩa cùng yếu tố nào để so sánh?", options: ["Phạm vi chi phí và thời kỳ đo", "Màu sắc quảng cáo", "Số lượng prompt"], answer: 0, explanation: "CAC chỉ có ý nghĩa khi quy tắc phân bổ chi phí và thời kỳ nhất quán." },
                        { question: "Khi AI đề xuất phân bổ lại ngân sách, marketer nên làm gì?", options: ["Kiểm chứng dữ liệu, giả định và thử thay đổi có guardrail", "Làm theo ngay không cần xem", "Bỏ qua giới hạn chi tiêu"], answer: 0, explanation: "Đề xuất cần được kiểm tra và thử nghiệm với rủi ro được kiểm soát." }
                    ]
                }
            },
            {
                id: "6-2",
                title: "Capstone: chiến dịch Growth Marketing 30 ngày",
                duration: "25 phút",
                content: `
                    <p class="lesson-lead">Capstone kết hợp các kỹ năng trong sáu module. Chọn một sản phẩm/dự án cụ thể và xây dựng hồ sơ có thể đưa vào portfolio; mọi số liệu mục tiêu cần ghi rõ là giả định hay đã được đo.</p>
                    <h2>Năm phần đầu ra bắt buộc</h2>
                    <ol class="step-list"><li><strong>ICP & Insight:</strong> nỗi đau, rào cản, JTBD và ba trích dẫn VoC có nguồn/ẩn danh.</li><li><strong>Thư viện prompt:</strong> năm prompt CO-STAR và một Brand Voice System Prompt.</li><li><strong>Quảng cáo đa phương tiện:</strong> hai angle, hai bài PAS, prompt tạo ảnh và storyboard video 15 giây.</li><li><strong>Sơ đồ automation:</strong> form → chấm điểm có tiêu chí → email cá nhân hóa → human handoff.</li><li><strong>Dự phóng 30 ngày:</strong> ngân sách giả định, CAC/LTV/ROAS mục tiêu, guardrail và kịch bản phân bổ lại.</li></ol>
                    <h2>Khung kế hoạch</h2>
                    <ul><li><strong>Ngày 1–5:</strong> xác nhận ICP, nguồn dữ liệu, baseline và consent.</li><li><strong>Ngày 6–10:</strong> chuẩn hóa prompt/brand voice và tạo nội dung nháp.</li><li><strong>Ngày 11–20:</strong> chạy thử nghiệm có giới hạn, rà soát chất lượng/tuân thủ.</li><li><strong>Ngày 21–25:</strong> phân tích funnel và phản hồi khách hàng.</li><li><strong>Ngày 26–30:</strong> tổng kết, khuyến nghị và kế hoạch vòng thử nghiệm tiếp theo.</li></ul>
                    <div class="lesson-callout"><strong>Rubric tự đánh giá:</strong> bằng chứng và giả định được phân biệt; claim có thể kiểm chứng; dữ liệu được bảo vệ; metric được định nghĩa; có human handoff; kế hoạch thử nghiệm có KPI và guardrail.</div>
                    <p><strong>Lưu ý:</strong> Đây là dự án học tập; mục tiêu số là giả định để luyện lập kế hoạch, không phải cam kết hiệu quả kinh doanh.</p>`,
                quiz: {
                    questions: [
                        { question: "Capstone yêu cầu bao nhiêu nhóm đầu ra chính?", options: ["Năm phần", "Một phần duy nhất", "Mười hai phần bắt buộc"], answer: 0, explanation: "Giáo trình yêu cầu năm phần: ICP, prompt, creative, automation và dự phóng dữ liệu." },
                        { question: "Khi lập dự phóng CAC/LTV/ROAS chưa có dữ liệu thực, cần làm gì?", options: ["Ghi rõ giả định và không trình bày như kết quả đã đo", "Khẳng định là hiệu suất thật", "Bỏ định nghĩa metric"], answer: 0, explanation: "Giả định phải được phân biệt với dữ liệu quan sát." },
                        { question: "Kế hoạch 30 ngày nên gồm gì ngoài nội dung quảng cáo?", options: ["Baseline, thử nghiệm, KPI, guardrail và đánh giá", "Chỉ lịch đăng bài", "Danh sách PII khách hàng"], answer: 0, explanation: "Kế hoạch cần có cách đo lường và kiểm soát rủi ro." },
                        { question: "LTV và ROAS khác nhau ở điểm nào?", options: ["LTV ước tính giá trị vòng đời khách hàng; ROAS so doanh thu quy cho ads với chi phí ads", "Hai chỉ số luôn giống nhau", "ROAS luôn là lợi nhuận ròng"], answer: 0, explanation: "Hai metric đo các khía cạnh khác nhau và cần định nghĩa rõ." },
                        { question: "Capstone này chứng minh điều gì khi hoàn thành?", options: ["Hoàn thành một bài tập mô phỏng; không phải chứng chỉ chính thức", "Được cấp chứng chỉ Coursera/Microsoft", "Doanh thu được bảo đảm"], answer: 0, explanation: "Đây là portfolio học tập trong dự án, không cấp credential chính thức." }
                    ]
                }
            },
            {
                id: "6-3",
                title: "Bài kiểm tra cuối khóa: Growth Marketing với GenAI",
                duration: "15 phút",
                content: `
                    <p class="lesson-lead">Bài kiểm tra cuối khóa gồm 10 câu về tư duy Growth, prompt, nghiên cứu ICP, nội dung đa phương tiện, tự động hóa và phân tích dữ liệu.</p>
                    <div class="lesson-callout"><strong>Hoàn tất lộ trình:</strong> Chọn câu trả lời cho tất cả câu hỏi rồi nhấn kiểm tra. Hãy xem giải thích để xác định nội dung cần ôn lại.</div>`,
                quiz: {
                    questions: [
                        { question: "Dự báo churn trên dữ liệu giao dịch lớn phù hợp với cách tiếp cận nào?", options: ["Predictive ML, rồi dùng GenAI hỗ trợ thông điệp giữ chân", "Tạo ảnh bằng diffusion", "Đưa dữ liệu PII lên chatbot công cộng"], answer: 0, explanation: "Predictive ML phù hợp với dự báo định lượng; GenAI có thể hỗ trợ nội dung." },
                        { question: "CO-STAR dùng để làm gì?", options: ["Cấu trúc bối cảnh, mục tiêu, phong cách, giọng điệu, đối tượng và đầu ra", "Tính CAC tự động", "Tạo mã giảm giá"], answer: 0, explanation: "CO-STAR là khung cấu trúc prompt." },
                        { question: "Few-Shot Prompting cần gì?", options: ["Ví dụ mẫu phù hợp và được phép sử dụng", "Dữ liệu cá nhân không ẩn danh", "Một lời nhắc không có bối cảnh"], answer: 0, explanation: "Ví dụ cụ thể giúp định hướng phong cách/định dạng đầu ra." },
                        { question: "JTBD giúp marketer hiểu điều gì?", options: ["Công việc/kết quả khách hàng muốn đạt trong hoàn cảnh cụ thể", "Chỉ tuổi và giới tính", "Số lượng bài đăng đối thủ"], answer: 0, explanation: "JTBD tập trung vào tiến bộ khách hàng muốn đạt được." },
                        { question: "Cách chuyển đánh giá thành insight có trách nhiệm là gì?", options: ["Ẩn danh, phân nhóm và giữ trích dẫn nguyên văn có nguồn", "Bịa thêm lời khách hàng", "Coi mẫu nhỏ là toàn thị trường"], answer: 0, explanation: "Quy trình cần giữ nguồn, ngữ cảnh và bảo vệ dữ liệu." },
                        { question: "PAS là cấu trúc nào?", options: ["Problem – Agitate – Solve", "Prompt – Analyze – Send", "Plan – Acquire – Scale"], answer: 0, explanation: "PAS gồm vấn đề, hệ quả và giải pháp." },
                        { question: "Human-in-the-loop yêu cầu gì trước khi xuất bản quảng cáo AI?", options: ["Con người kiểm tra claim, quyền sử dụng, hình ảnh và chính sách", "Tự đăng mọi kết quả AI", "Chỉ kiểm tra số lượng ký tự"], answer: 0, explanation: "Người chịu trách nhiệm cần duyệt nội dung và tuân thủ." },
                        { question: "Chatbot nên làm gì nếu không có thông tin trong Knowledge Base?", options: ["Nêu giới hạn và chuyển cho nhân viên khi phù hợp", "Tự nghĩ ra chính sách", "Gửi dữ liệu khách khác"], answer: 0, explanation: "Chatbot cần tránh suy diễn và có lối chuyển tiếp." },
                        { question: "ROAS có đồng nghĩa lợi nhuận ròng không?", options: ["Không, vì ROAS không trừ mọi chi phí kinh doanh", "Có trong mọi trường hợp", "Có nếu quảng cáo dùng video"], answer: 0, explanation: "ROAS so doanh thu quy cho quảng cáo với chi tiêu quảng cáo." },
                        { question: "Mục tiêu của Capstone 30 ngày là gì?", options: ["Tạo portfolio giả định có kế hoạch, metric, guardrail và bằng chứng", "Bảo đảm chiến dịch có lợi nhuận", "Nhận credential chính thức"], answer: 0, explanation: "Capstone là sản phẩm học tập và không đảm bảo kết quả kinh doanh hay credential." }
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
                    <p class="lesson-lead">Video bổ trợ giới thiệu Python, những người có thể học ngôn ngữ này và thời gian học dự kiến. Đây là tài liệu tham khảo thêm bên cạnh khóa học AI tạo sinh cho tiếp thị tăng trưởng.</p>
                    <video class="lesson-video" controls preload="metadata" playsinline aria-label="Video giới thiệu học Python">
                        <source src="assets/videos/google-data-analytics-python-intro.mp4" type="video/mp4">
                        Trình duyệt của bạn không hỗ trợ phát video MP4.
                    </video>
                    <p class="lesson-video-note">Dùng các nút điều khiển trên video để phát, tạm dừng hoặc điều chỉnh âm lượng. Đây là tài liệu bổ trợ, không phải nội dung chứng chỉ chính thức.</p>`
            }
        ]
    }
];

window.courseLearning = {
    id: "generative-ai-for-growth-marketing",
    provider: "Chuyên ngành",
    title: "AI tạo sinh cho tiếp thị tăng trưởng",
    modules: growthMarketingCourse
};
