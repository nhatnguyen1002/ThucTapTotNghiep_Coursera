const ibmEnterpriseAiCourse = [
    {
        id: "module-1",
        vietnameseTitle: "Tư duy tư vấn và IBM Garage",
        lessons: [
            {
                id: "1-1",
                title: "Từ PoC đến quy mô: vì sao sáng kiến AI đình trệ?",
                duration: "10 phút",
                content: `
                    <p class="lesson-lead">Một mô hình chạy tốt trong notebook chưa chắc tạo ra giá trị trong doanh nghiệp. Tư vấn chuyển đổi AI bắt đầu từ kết quả kinh doanh, dữ liệu thật, vận hành và con người, không bắt đầu từ tên công nghệ.</p>
                    <h2>Bốn nguyên nhân thường gặp</h2>
                    <ol class="step-list">
                        <li><strong>Solution-first:</strong> chọn công nghệ theo trào lưu nhưng không gắn với KPI cụ thể.</li>
                        <li><strong>Data Reality Gap:</strong> PoC dùng dữ liệu đã làm sạch thủ công, trong khi dữ liệu production phân mảnh, thiếu nhãn hoặc bị giới hạn quyền sử dụng.</li>
                        <li><strong>Thiếu MLOps/LLMOps và governance:</strong> không theo dõi drift, chất lượng, chi phí, rủi ro ảo giác và thay đổi phiên bản.</li>
                        <li><strong>Ma sát quy trình/văn hóa:</strong> công cụ không hòa vào công việc, nhân viên không tin tưởng hoặc lo ngại bị thay thế.</li>
                    </ol>
                    <div class="lesson-callout"><strong>Câu hỏi tư vấn:</strong> Nút thắt kinh doanh nào có giá trị đủ lớn, dữ liệu khả dụng, rủi ro chấp nhận được và có thể đo lường sau triển khai?</div>
                    <p>Đặt baseline trước thử nghiệm. Nếu không biết thời gian, chi phí, chất lượng hoặc tỷ lệ lỗi ban đầu, nhóm khó chứng minh giải pháp có cải thiện hay không.</p>`,
                quiz: {
                    question: "Điều gì giúp tránh tư duy “có công nghệ rồi mới tìm bài toán”?",
                    options: ["Bắt đầu bằng KPI, người dùng và quy trình cần cải thiện", "Chọn mô hình lớn nhất trước", "Đo số lượng prompt đã chạy"],
                    answer: 0,
                    explanation: "Tư vấn nên bắt đầu từ nhu cầu và giá trị kinh doanh đo được, sau đó mới đánh giá AI có phù hợp hay không."
                }
            },
            {
                id: "1-2",
                title: "IBM Garage: Co-create, Co-execute, Co-operate",
                duration: "12 phút",
                content: `
                    <p class="lesson-lead">IBM Garage kết hợp đồng sáng tạo, đồng thực thi và đồng vận hành để kiểm chứng giá trị sớm, đồng thời chuyển giao năng lực cho đội ngũ khách hàng.</p>
                    <ul>
                        <li><strong>Enterprise Design Thinking:</strong> Empathy Map, hành trình As-Is/To-Be, Problem Statement/Hill để hiểu người dùng và vấn đề.</li>
                        <li><strong>Agile:</strong> chia công việc thành sprint ngắn, giả thuyết rõ, backlog ưu tiên theo giá trị.</li>
                        <li><strong>DevOps/MLOps:</strong> tự động kiểm thử, triển khai và giám sát dữ liệu/mô hình qua vòng đời.</li>
                    </ul>
                    <ol class="step-list"><li><strong>Co-create:</strong> workshop khám phá, thống nhất tầm nhìn và chọn use case.</li><li><strong>Co-execute:</strong> đội hỗn hợp làm MVP và học cùng nhau.</li><li><strong>Co-operate:</strong> vận hành, đo lường, cải tiến và mở rộng.</li></ol>
                    <div class="lesson-callout"><strong>Điểm khác outsourcing:</strong> khách hàng tham gia cùng làm, sở hữu kỹ năng và có thể tiếp tục vận hành/mở rộng sau dự án.</div>`,
                quiz: {
                    question: "Mục đích cốt lõi của Co-execute là gì?",
                    options: ["Chuyển giao năng lực và đồng xây dựng giải pháp với đội khách hàng", "Bàn giao hộp đen sau khi nhà thầu làm xong", "Tránh để người dùng tham gia"],
                    answer: 0,
                    explanation: "Đội hỗn hợp vừa triển khai vừa chuyển giao kiến thức để tổ chức tự chủ hơn."
                }
            },
            {
                id: "1-3",
                title: "Discovery Workshop với lãnh đạo",
                duration: "10 phút",
                content: `
                    <p class="lesson-lead">Discovery Workshop giúp làm rõ mục tiêu, ràng buộc, người dùng và tiêu chí thành công. Với lãnh đạo, hãy kết nối câu hỏi với doanh thu, chi phí, rủi ro và trải nghiệm thay vì bắt đầu bằng thuật toán.</p>
                    <ul><li><strong>CEO/chiến lược:</strong> đâu là rào cản ảnh hưởng tốc độ phục vụ, tăng trưởng hoặc lợi thế cạnh tranh?</li><li><strong>CFO:</strong> quy trình nào tốn nguồn lực nhất; cách tính TCO, payback và kịch bản bảo thủ là gì?</li><li><strong>CIO/CTO:</strong> dữ liệu đang ở đâu, tích hợp và vận hành ra sao, giới hạn bảo mật nào không thể vượt qua?</li><li><strong>COO/người dùng:</strong> công việc nào mất thời gian; ngoại lệ nào cần con người xử lý?</li></ul>
                    <h2>Đầu ra cần thống nhất</h2><p>Problem statement, baseline, stakeholder map, dữ liệu cần có, red lines, giả thuyết giá trị và bước kiểm chứng tiếp theo. Ghi rõ điều đã biết, điều còn giả định và người chịu trách nhiệm xác minh.</p>`,
                quiz: {
                    question: "CFO hỏi vì sao không dùng mô hình AI miễn phí trên mạng. Cách phản hồi tư vấn phù hợp nhất?",
                    options: ["Chỉ so sánh số tham số của các mô hình", "Đánh giá bảo mật, quyền sử dụng, TCO và chi phí quản trị khi đưa vào quy mô", "Đề nghị mua GPU trước khi xác định nhu cầu"],
                    answer: 1,
                    explanation: "Quyết định doanh nghiệp cần cân nhắc rủi ro và tổng chi phí vòng đời, không chỉ chi phí thử nghiệm ban đầu."
                }
            },
            {
                id: "1-4",
                title: "Lab 1: Design Thinking cho MegaMart",
                duration: "15 phút",
                content: `
                    <p class="lesson-lead">Case giả lập: MegaMart có 120 cửa hàng; hủy hàng tươi sống cuối ngày ở mức 18%, cuối tuần thường thiếu hàng. Cửa hàng trưởng ước lượng thủ công bằng Excel, mất gần 2 giờ mỗi sáng.</p>
                    <h2>Nhiệm vụ</h2><ol class="step-list"><li>Lập Empathy Map cho anh Nam: Says, Thinks, Does, Feels. Tách quan sát khỏi giả định.</li><li>Viết Problem Statement/Hill theo mẫu: “[Người dùng] cần [nhu cầu] bởi vì [insight], nhằm giúp [kết quả đo được]”.</li><li>Đề xuất một MVP có phạm vi hẹp và một KPI chính cùng guardrail.</li></ol>
                    <h2>Ví dụ khung tự đối chiếu</h2><p>Người dùng cần dự báo nhu cầu nhập hàng tươi sống dựa trên dữ liệu bán hàng phù hợp, bởi vì ước lượng thủ công mất thời gian và khó theo kịp biến động, nhằm giảm hủy hàng và thiếu hàng. KPI mục tiêu phải được xác nhận bằng baseline, thử nghiệm và điều kiện vận hành.</p>
                    <div class="lesson-callout"><strong>Checklist:</strong> Có người dùng cụ thể? Nhu cầu không gắn sẵn với công nghệ? Insight có bằng chứng? Kết quả đo được? KPI không tạo động cơ tối ưu một mặt mà làm hại mặt khác?</div>`,
                quiz: {
                    question: "Một Problem Statement/Hill tốt nên ưu tiên điều gì?",
                    options: ["Tên mô hình sẽ dùng", "Người dùng, nhu cầu, insight và kết quả kinh doanh đo được", "Danh sách mọi công nghệ có sẵn"],
                    answer: 1,
                    explanation: "Hill tập trung vào người dùng và giá trị cần đạt; giải pháp công nghệ được xác định sau khi hiểu vấn đề."
                }
            }
        ]
    },
    {
        id: "module-2",
        vietnameseTitle: "AI Maturity và chiến lược dữ liệu",
        lessons: [
            {
                id: "2-1",
                title: "Đánh giá mức độ trưởng thành AI",
                duration: "12 phút",
                content: `
                    <p class="lesson-lead">Đánh giá trưởng thành AI trước khi đề xuất đầu tư giúp chọn lộ trình phù hợp với khả năng hấp thụ của tổ chức. Khung trong tài liệu nhìn qua chiến lược, dữ liệu, công nghệ, quản trị, nhân sự và văn hóa.</p>
                    <ol class="step-list"><li><strong>Exploring/Ad-hoc:</strong> thử nghiệm rời rạc, dữ liệu silo, chưa có chiến lược/KPI chung.</li><li><strong>Experimenting/Operationalizing:</strong> có PoC và nhóm kỹ thuật nhưng khó đưa vào production.</li><li><strong>Scaling/Advancing:</strong> AI tích hợp nhiều quy trình, có nền tảng hybrid và quản trị rủi ro.</li><li><strong>Leading/AI-first:</strong> AI tạo năng lực/mô hình kinh doanh mới, vận hành và cải tiến có hệ thống.</li></ol>
                    <p>Không chấm maturity chỉ dựa vào số PoC. Thu thập bằng chứng: quyền dữ liệu, chất lượng, KPI, pipeline, monitoring, người chịu trách nhiệm và mức độ dùng thực tế.</p>`,
                quiz: {
                    question: "Tổ chức có PoC thất bại, dữ liệu phân mảnh và chưa có KPI chung gần với cấp độ nào trong khung tài liệu?",
                    options: ["Exploring/Ad-hoc", "Scaling/Advancing", "Leading/AI-first"],
                    answer: 0,
                    explanation: "Sáng kiến rời rạc, dữ liệu silo và thiếu chiến lược là dấu hiệu của cấp độ Exploring/Ad-hoc."
                }
            },
            {
                id: "2-2",
                title: "No AI without IA: IBM AI Ladder",
                duration: "12 phút",
                content: `
                    <p class="lesson-lead">“No AI without IA” nhấn mạnh cần có kiến trúc thông tin và dữ liệu đủ tin cậy trước khi kỳ vọng AI tạo giá trị. IBM AI Ladder trong tài liệu có bốn bước.</p>
                    <ol class="step-list"><li><strong>Collect:</strong> kết nối nguồn dữ liệu được phép, tại chỗ hoặc cloud.</li><li><strong>Organize:</strong> làm sạch, chuẩn hóa, gắn metadata, quản lý chất lượng và quyền riêng tư.</li><li><strong>Analyze:</strong> phân tích và xây dựng AI với khả năng giải thích/đánh giá phù hợp.</li><li><strong>Infuse:</strong> đưa năng lực vào quy trình nghiệp vụ và đo tác động thực tế.</li></ol>
                    <div class="lesson-callout"><strong>Garbage in, garbage out:</strong> dữ liệu sai, thiếu ngữ cảnh hoặc quyền sử dụng không rõ sẽ làm giảm độ tin cậy. Không có tỷ lệ đầu tư cố định áp dụng cho mọi tổ chức; hãy khảo sát nhu cầu trước.</div>`,
                quiz: {
                    question: "Trong IBM AI Ladder, bước nào tập trung vào làm sạch và quản lý metadata?",
                    options: ["Collect", "Organize", "Infuse"],
                    answer: 1,
                    explanation: "Organize chuẩn hóa, quản lý chất lượng và quyền dữ liệu để sẵn sàng cho phân tích."
                }
            },
            {
                id: "2-3",
                title: "Data Fabric, Lakehouse và dữ liệu phân tán",
                duration: "12 phút",
                content: `
                    <p class="lesson-lead">Doanh nghiệp có thể có dữ liệu ở hệ thống lõi, SaaS, cloud, mainframe và tệp rời. Kiến trúc dữ liệu cần cân bằng khả năng truy cập, quyền kiểm soát, chất lượng, chi phí và độ trễ.</p>
                    <ul><li><strong>Data Fabric:</strong> lớp kiến trúc/kết nối và quản trị dữ liệu phân tán; không nhất thiết là một kho vật lý mới.</li><li><strong>Lakehouse:</strong> cách kết hợp khả năng lưu trữ dữ liệu linh hoạt với truy vấn/analytics; lựa chọn định dạng, engine và governance phụ thuộc kiến trúc.</li><li><strong>Data catalog/lineage:</strong> giúp hiểu nguồn, ý nghĩa, chủ sở hữu và luồng biến đổi dữ liệu.</li></ul>
                    <p>Không đồng nhất “không di chuyển dữ liệu” với “không có rủi ro”. Truy vấn liên kết vẫn cần phân quyền, mã hóa, logging, kiểm soát xuất dữ liệu và kiểm tra luật về residency.</p>`,
                quiz: {
                    question: "Data Fabric được mô tả phù hợp nhất như thế nào?",
                    options: ["Một lớp kiến trúc kết nối/quản trị dữ liệu phân tán", "Một mô hình ngôn ngữ", "Một ứng dụng vẽ biểu đồ"],
                    answer: 0,
                    explanation: "Data Fabric hỗ trợ kết nối và quản trị dữ liệu qua nhiều nguồn; cách triển khai cụ thể phụ thuộc nền tảng."
                }
            },
            {
                id: "2-4",
                title: "Lab 2: AI Maturity cho NewAsia Bank",
                duration: "15 phút",
                content: `
                    <p class="lesson-lead">Case giả lập: NewAsia Bank muốn AI cho phê duyệt vay và chăm sóc khách hàng nhưng chưa có KPI. Dữ liệu định danh ở Core Banking, lịch sử thẻ ở hệ thống khác, cuộc gọi/Excel phân tán. Nhóm IT nhỏ; chatbot thuê ngoài từng bị tắt vì trả lời sai lãi suất.</p>
                    <h2>Nhiệm vụ</h2><ol class="step-list"><li>Xác định cấp AI Maturity hiện tại và nêu bằng chứng.</li><li>Nêu hai rủi ro nếu triển khai phê duyệt vay tự động ngay.</li><li>Đề xuất hai ưu tiên 3 tháng đầu theo Collect và Organize.</li></ol>
                    <h2>Gợi ý rubric</h2><ul><li>Phân loại cấp độ dựa trên KPI, silo, PoC và khả năng vận hành.</li><li>Rủi ro cần tính đến dữ liệu không đồng nhất, bias, giải trình và quyền riêng tư.</li><li>Ưu tiên danh mục dữ liệu/owner/quyền và chất lượng, cùng use case an toàn có KPI.</li></ul>
                    <div class="lesson-callout"><strong>Tham khảo:</strong> Dấu hiệu phù hợp với Exploring/Ad-hoc. Chưa nên tự động quyết định tín dụng; cần củng cố dữ liệu, KPI, governance và human review trước.</div>`,
                quiz: {
                    question: "Bước ưu tiên nào phù hợp với NewAsia Bank trong giai đoạn đầu?",
                    options: ["Tự động phê duyệt mọi khoản vay ngay", "Làm rõ KPI, quyền dữ liệu và chuẩn hóa danh mục/nguồn dữ liệu", "Tải toàn bộ dữ liệu định danh lên chatbot công cộng"],
                    answer: 1,
                    explanation: "Cần xử lý Collect/Organize và xác định giá trị, quyền, chất lượng trước use case rủi ro cao."
                }
            }
        ]
    },
    {
        id: "module-3",
        vietnameseTitle: "IBM watsonx và kiến trúc giải pháp",
        lessons: [
            {
                id: "3-1",
                title: "Ba thành phần IBM watsonx",
                duration: "12 phút",
                content: `
                    <p class="lesson-lead">Tài liệu mô tả watsonx như hệ sinh thái AI và dữ liệu doanh nghiệp với các vai trò bổ trợ. Tên dịch vụ, tính năng, quyền sử dụng và cam kết thương mại cần được kiểm tra theo tài liệu/hợp đồng hiện hành.</p>
                    <ul><li><strong>watsonx.ai:</strong> môi trường làm việc với mô hình, prompt, fine-tuning/ML và xây dựng ứng dụng; khả năng RAG phụ thuộc cấu hình.</li><li><strong>watsonx.data:</strong> nền tảng dữ liệu theo hướng lakehouse cho workload phân tích/AI.</li><li><strong>watsonx.governance:</strong> hỗ trợ quản lý vòng đời, đánh giá rủi ro, theo dõi và hồ sơ quản trị theo chức năng được cấp.</li></ul>
                    <p>Kiến trúc cần nói rõ nguồn, luồng dữ liệu, danh tính/quyền, model gateway, lưu vết, điểm kiểm duyệt, triển khai và vận hành; không chỉ liệt kê sản phẩm.</p>`,
                quiz: {
                    question: "Trong cách phân vai được trình bày ở tài liệu, watsonx.data chủ yếu gắn với nhiệm vụ nào?",
                    options: ["Lakehouse và dữ liệu phục vụ phân tích/AI", "Quản lý lịch họp", "Thay thế toàn bộ hệ thống danh tính"],
                    answer: 0,
                    explanation: "watsonx.data được giới thiệu như nền tảng dữ liệu lakehouse cho analytics và AI."
                }
            },
            {
                id: "3-2",
                title: "RAG và chiến lược đa mô hình",
                duration: "14 phút",
                content: `
                    <p class="lesson-lead">Retrieval-Augmented Generation (RAG) truy xuất nội dung liên quan từ nguồn được phép rồi đưa vào ngữ cảnh để mô hình tạo câu trả lời. RAG không tự bảo đảm câu trả lời đúng; chất lượng phụ thuộc dữ liệu, retrieval, model và kiểm soát.</p>
                    <ol class="step-list"><li>Nạp tài liệu được phê duyệt, lưu metadata như nguồn, trang, phiên bản và ngày hiệu lực.</li><li>Chia đoạn (chunk), tạo embedding và lập chỉ mục có quyền truy cập.</li><li>Truy xuất đoạn liên quan theo câu hỏi và quyền người dùng.</li><li>Tạo câu trả lời có trích dẫn; từ chối hoặc chuyển người dùng khi không đủ căn cứ.</li><li>Đánh giá retrieval, groundedness, quyền truy cập, prompt injection và phản hồi người dùng.</li></ol>
                    <h2>Right-sized, multi-model</h2><p>Chọn mô hình theo độ phức tạp, chất lượng, độ trễ, chi phí, quyền riêng tư, giấy phép và khả năng vận hành. Mô hình nhỏ có thể phù hợp tác vụ hẹp; mô hình lớn chỉ dùng khi lợi ích biện minh được chi phí/rủi ro. Xác minh điều khoản IP và dữ liệu với nhà cung cấp; không giả định tuyên bố chung áp dụng cho mọi phiên bản/hợp đồng.</p>`,
                quiz: {
                    question: "Một điều kiện quan trọng để RAG trả lời có thể kiểm chứng là gì?",
                    options: ["Giữ metadata nguồn/trang và yêu cầu trích dẫn đoạn truy xuất", "Bỏ toàn bộ metadata để giảm kích thước", "Cho mô hình trả lời từ trí nhớ nếu không tìm thấy nguồn"],
                    answer: 0,
                    explanation: "Metadata và citations hỗ trợ truy vết; khi nguồn không đủ, hệ thống cần nêu giới hạn hoặc từ chối."
                }
            },
            {
                id: "3-3",
                title: "Hybrid Cloud và Red Hat OpenShift",
                duration: "11 phút",
                content: `
                    <p class="lesson-lead">Hybrid cloud kết hợp môi trường tại chỗ và cloud để đáp ứng nhu cầu residency, tích hợp, năng lực và chi phí. Red Hat OpenShift là nền tảng container/Kubernetes doanh nghiệp trong kiến trúc được tài liệu nêu.</p>
                    <h2>Thiết kế triển khai</h2><ul><li>Xác định dữ liệu nào phải ở on-prem và luồng nào được phép đi ra ngoài.</li><li>Đánh giá mạng, danh tính, secrets, logging, backup, DR và năng lực vận hành.</li><li>Kiểm thử khả năng tương thích, nâng cấp, hiệu năng và chi phí ở từng môi trường.</li><li>Thiết kế portability có thực chất; Kubernetes không tự loại bỏ mọi dạng vendor lock-in.</li></ul>
                    <div class="lesson-callout"><strong>Nguyên tắc:</strong> Vị trí chạy mô hình không thay thế phân loại dữ liệu, IAM, mã hóa, kiểm soát xuất dữ liệu và kiểm toán.</div>`,
                quiz: {
                    question: "OpenShift đóng vai trò gì trong kiến trúc hybrid được mô tả?",
                    options: ["Nền tảng điều phối container để triển khai ứng dụng trên các môi trường", "Kho dữ liệu quan hệ duy nhất", "Công cụ tự động phê duyệt use case"],
                    answer: 0,
                    explanation: "OpenShift dựa trên Kubernetes để triển khai và quản lý workload container; thiết kế portability vẫn cần kiểm thử."
                }
            },
            {
                id: "3-4",
                title: "Lab 3: thiết kế RAG cho VinaTel",
                duration: "16 phút",
                content: `
                    <p class="lesson-lead">Case giả lập: 15.000 nhân viên call center/kỹ thuật mất 3–4 phút tra cứu hơn 5.000 PDF. Dữ liệu phải ở on-prem, chính sách cập nhật hàng tuần, câu trả lời cần trích đúng tài liệu/trang và theo dõi ảo giác.</p>
                    <h2>Phác thảo bốn tầng</h2><ol class="step-list"><li><strong>Infrastructure:</strong> môi trường được phê duyệt, on-prem, HA, backup, IAM và quan sát.</li><li><strong>Data/Knowledge:</strong> ingest PDF, OCR khi cần, chunking, metadata tên/trang/phiên bản, embedding/vector store, cập nhật và gỡ tài liệu hết hiệu lực.</li><li><strong>Model:</strong> chọn model phù hợp, RAG có citations, quyền truy cập theo tài liệu, không trả lời khi thiếu căn cứ.</li><li><strong>Governance:</strong> đo groundedness, đánh giá bộ câu hỏi, log, phản hồi, red-team prompt injection và chính sách chuyển tiếp.</li></ol>
                    <div class="lesson-callout"><strong>Tiêu chí tự đánh giá:</strong> Mỗi câu trả lời truy ngược được tới nguồn? Người dùng chỉ thấy tài liệu có quyền? Có quy trình cập nhật/rollback? Có ngưỡng từ chối và người tiếp nhận câu hỏi chưa trả lời?</div>`,
                quiz: {
                    question: "VinaTel bắt buộc dữ liệu ở on-prem và cần trích dẫn số trang. Yêu cầu nào cần có trong thiết kế RAG?",
                    options: ["Lưu metadata nguồn/trang, kiểm soát truy cập và trả lời dựa trên đoạn truy xuất", "Dùng chatbot công cộng không lưu nguồn", "Cho phép mô hình bịa trang khi không truy xuất được"],
                    answer: 0,
                    explanation: "Citations, quyền tài liệu, nguồn truy xuất và cơ chế từ chối là kiểm soát cốt lõi của tình huống."
                }
            }
        ]
    },
    {
        id: "module-4",
        vietnameseTitle: "AI Governance, Trust và tuân thủ",
        lessons: [
            {
                id: "4-1",
                title: "Năm trụ cột Trustworthy AI",
                duration: "13 phút",
                content: `
                    <p class="lesson-lead">AI đáng tin cậy cần được quản trị xuyên vòng đời, gắn với mục đích sử dụng và người chịu trách nhiệm. Giáo trình đưa ra năm trụ cột.</p>
                    <ol class="step-list"><li><strong>Explainability:</strong> giải thích yếu tố ảnh hưởng đến đầu ra phù hợp với người dùng.</li><li><strong>Fairness:</strong> đánh giá và giảm phân biệt đối xử giữa các nhóm phù hợp với bài toán.</li><li><strong>Robustness:</strong> kiểm tra nhiễu, lỗi, tấn công đối kháng và hành vi không mong đợi.</li><li><strong>Transparency:</strong> thông báo khi có AI, mô tả mục đích, giới hạn và dữ liệu liên quan.</li><li><strong>Privacy:</strong> giảm thiểu, bảo vệ và quản lý dữ liệu trong toàn vòng đời.</li></ol>
                    <p>Các trụ cột có thể xung đột; cần ghi lại trade-off, ngưỡng chấp nhận, biện pháp giảm thiểu, người phê duyệt và quy trình khi có sự cố.</p>`,
                quiz: {
                    question: "Khả năng chống chịu trước dữ liệu nhiễu hoặc tấn công thuộc trụ cột nào?",
                    options: ["Robustness", "Transparency", "Privacy"],
                    answer: 0,
                    explanation: "Robustness xem xét khả năng duy trì hành vi an toàn khi gặp nhiễu, lỗi hoặc tấn công."
                }
            },
            {
                id: "4-2",
                title: "Giám sát drift, bias và GenAI guardrails",
                duration: "14 phút",
                content: `
                    <p class="lesson-lead">Giám sát production cần gắn metric với hành động. Data drift là thay đổi phân phối đầu vào; concept drift là quan hệ giữa đầu vào và kết quả thay đổi; accuracy/performance drift là chất lượng suy giảm theo tiêu chí đánh giá.</p>
                    <ul><li>Định nghĩa baseline, nhóm phân tích, ngưỡng và người nhận cảnh báo.</li><li>Đánh giá fairness theo nhóm liên quan; xem tỷ lệ mẫu, sai số và bối cảnh thay vì dùng một ngưỡng máy móc.</li><li>GenAI guardrails có thể hỗ trợ lọc nội dung, phát hiện PII hoặc đánh giá groundedness; cần kiểm thử false positive/negative.</li><li>Factsheet/model card và audit trail ghi lại nguồn, phiên bản, đánh giá, phê duyệt và thay đổi.</li></ul>
                    <div class="lesson-callout"><strong>Quan trọng:</strong> Cảnh báo không nên tự động huấn luyện lại production mà không có kiểm soát. Xác minh, đánh giá và phê duyệt trước khi triển khai phiên bản mới.</div>`,
                quiz: {
                    question: "Mối quan hệ giữa đầu vào và kết quả thay đổi theo thời gian được gọi là gì?",
                    options: ["Concept drift", "Prompt formatting", "Data lineage"],
                    answer: 0,
                    explanation: "Concept drift là thay đổi quan hệ giữa đặc trưng đầu vào và kết quả/mục tiêu."
                }
            },
            {
                id: "4-3",
                title: "Phân loại rủi ro và khung tuân thủ",
                duration: "12 phút",
                content: `
                    <p class="lesson-lead">Quy định phụ thuộc quốc gia, mục đích, lĩnh vực và thời điểm. Giáo trình dùng các mức rủi ro EU AI Act để minh họa; đây không phải ý kiến pháp lý và không thay thế phân tích pháp chế.</p>
                    <ul><li><strong>Không thể chấp nhận:</strong> một số hành vi bị cấm theo phạm vi/quy định áp dụng.</li><li><strong>Rủi ro cao:</strong> một số use case như tuyển dụng, tín dụng, y tế hoặc hạ tầng có thể chịu yêu cầu nghiêm ngặt; cần xác định chính xác phân loại pháp lý.</li><li><strong>Rủi ro hạn chế:</strong> có thể cần minh bạch rằng người dùng đang tương tác với AI hoặc nội dung được tạo.</li><li><strong>Rủi ro tối thiểu:</strong> vẫn cần security/privacy phù hợp dù mức nghĩa vụ có thể khác.</li></ul>
                    <p>Đối với Việt Nam và thị trường khác, xác nhận văn bản hiện hành, dữ liệu cá nhân, ngành nghề, hợp đồng và yêu cầu lưu trữ cùng bộ phận pháp chế/tuân thủ.</p>`,
                quiz: {
                    question: "Use case AI chấm điểm tín dụng nên được tiếp cận ra sao?",
                    options: ["Đánh giá phân loại pháp lý, fairness, explainability, human oversight và audit", "Coi là rủi ro tối thiểu vì chỉ đưa ra điểm số", "Bỏ qua đánh giá pháp lý nếu mô hình chính xác"],
                    answer: 0,
                    explanation: "Use case ảnh hưởng đến cơ hội tài chính có thể chịu yêu cầu cao; phải xác định nghĩa vụ cụ thể theo luật áp dụng."
                }
            },
            {
                id: "4-4",
                title: "Lab 4: kiểm toán mô hình tín dụng FinTrust",
                duration: "16 phút",
                content: `
                    <p class="lesson-lead">Case giả lập: tỷ lệ duyệt nhóm tỉnh lẻ là 22%, thành phố 78% dù hồ sơ được mô tả có thu nhập/lịch sử trả nợ tương tự; Disparate Impact được nêu là 0,28. Hệ thống từ chối chỉ trả mã REJECT_04.</p>
                    <h2>Nhiệm vụ</h2><ol class="step-list"><li>Đề xuất nguyên nhân cần điều tra, như mất cân bằng lịch sử, biến proxy, sai khác lấy mẫu hoặc quy trình gán nhãn. Không kết luận chỉ từ một chỉ số.</li><li>Đề xuất kiểm tra dữ liệu, metric theo nhóm, giải thích cục bộ và quy trình đánh giá giảm bias.</li><li>Thiết kế human review/appeal cho hồ sơ từ chối hoặc không chắc chắn.</li><li>Xác định metadata, lý do quyết định và audit trail cần lưu.</li></ol>
                    <div class="lesson-callout"><strong>Gợi ý:</strong> Tỷ lệ 0,28 là tín hiệu cần điều tra, không tự nó chứng minh nguyên nhân hoặc là kết luận pháp lý. Biện pháp “debiasing” cần được kiểm chứng về tác động phụ, tính hợp lệ và luật áp dụng.</div>`,
                quiz: {
                    question: "Khi disparity indicator thấp, bước phù hợp là gì?",
                    options: ["Điều tra dữ liệu/biến proxy, đánh giá metric theo nhóm và thiết kế remediation có kiểm chứng", "Xóa nhóm bị ảnh hưởng khỏi báo cáo", "Tăng threshold mà không đo tác động"],
                    answer: 0,
                    explanation: "Cần phân tích nguyên nhân và đánh giá biện pháp trên các nhóm liên quan, có governance và human oversight."
                }
            }
        ]
    },
    {
        id: "module-5",
        vietnameseTitle: "Business Case, ROI và quản trị thay đổi",
        lessons: [
            {
                id: "5-1",
                title: "TCO ba năm và công thức ROI",
                duration: "13 phút",
                content: `
                    <p class="lesson-lead">Business case phải tính toàn bộ chi phí và lợi ích trong cùng khoảng thời gian, nêu giả định, độ không chắc chắn và kịch bản. Không trình bày ước lượng như cam kết kết quả.</p>
                    <h2>Các nhóm chi phí TCO</h2><ul><li><strong>Đầu tư/triển khai:</strong> chuẩn bị dữ liệu, nền tảng/license, hạ tầng, tích hợp, tư vấn và xây MVP.</li><li><strong>Vận hành:</strong> inference (GPU/token), lưu trữ, monitoring, governance, bảo mật, kiểm toán, retraining, hỗ trợ và đào tạo.</li></ul>
                    <h2>Giá trị và ROI</h2><p>Lợi ích có thể gồm tiết kiệm chi phí, tăng doanh thu hoặc giảm rủi ro, nhưng cần tránh tính trùng. Theo giáo trình:</p>
                    <pre><code>ROI (%) = ((Tổng lợi ích 3 năm - Tổng TCO 3 năm)
          / Tổng TCO 3 năm) × 100%</code></pre>
                    <p>Payback Period là thời gian để lợi ích tích lũy bù chi phí đầu tư; cách tính phải phản ánh dòng tiền theo kỳ, chi phí ramp-up và tỷ lệ adoption.</p>`,
                quiz: {
                    question: "Khoản nào thường là OpEx tăng theo mức sử dụng GenAI?",
                    options: ["Chi phí inference GPU/token", "Chi phí mua bàn ghế một lần", "Chi phí thiết kế logo"],
                    answer: 0,
                    explanation: "Inference cost phụ thuộc khối lượng truy vấn, kích thước model và cách triển khai."
                }
            },
            {
                id: "5-2",
                title: "Tính ROI và payback: ví dụ VietHung",
                duration: "12 phút",
                content: `
                    <p class="lesson-lead">Dùng giả định bài tập trong tài liệu: thiệt hại downtime là 3,5 triệu USD/năm; giải pháp giả định giảm 40%; TCO 3 năm là 1,2 triệu USD.</p>
                    <ol class="step-list"><li>Lợi ích giả định mỗi năm: 3,5 × 40% = 1,4 triệu USD.</li><li>Tổng lợi ích 3 năm nếu duy trì đầy đủ: 1,4 × 3 = 4,2 triệu USD.</li><li>ROI: ((4,2 − 1,2) / 1,2) × 100% = 250%.</li><li>Payback đơn giản theo lợi ích ổn định: 1,2 / 1,4 năm ≈ 0,857 năm ≈ 10,3 tháng.</li></ol>
                    <div class="lesson-callout"><strong>Diễn giải thận trọng:</strong> Đây là phép tính theo giả định tuyến tính của bài tập, chưa tính ramp-up, chiết khấu, thuế, rủi ro không đạt mục tiêu, thời điểm dòng tiền hoặc lợi ích không tiền mặt. Cần xây kịch bản conservative/base/upside và xác nhận bằng pilot.</div>`,
                quiz: {
                    question: "Theo phép tính đơn giản của case, lợi ích giả định mỗi năm là bao nhiêu?",
                    options: ["0,14 triệu USD", "1,4 triệu USD", "4,2 triệu USD"],
                    answer: 1,
                    explanation: "40% × 3,5 triệu USD = 1,4 triệu USD mỗi năm; tổng 3 năm theo giả định là 4,2 triệu USD."
                }
            },
            {
                id: "5-3",
                title: "Stage-gates: MVP, Pilot, Enterprise Scale",
                duration: "12 phút",
                content: `
                    <p class="lesson-lead">Lộ trình theo giai đoạn giới hạn rủi ro và tạo điểm dừng dựa trên bằng chứng, thay vì cam kết mở rộng trước khi biết hiệu quả.</p>
                    <ol class="step-list"><li><strong>MVP:</strong> use case hẹp, nhóm thử nghiệm nhỏ, kiểm tra khả thi kỹ thuật và giá trị.</li><li><strong>Pilot:</strong> tích hợp quy trình của một phòng ban/khu vực; đo ổn định, chi phí, adoption, chất lượng và governance.</li><li><strong>Enterprise Scale:</strong> mở rộng sau khi KPI, vận hành, kiểm soát, năng lực hỗ trợ và ownership nội bộ đạt tiêu chí.</li></ol>
                    <p>Gate criteria nên bao gồm metric chất lượng theo use case, rủi ro, bảo mật, latency, cost per task, phản hồi người dùng, khả năng rollback và người chịu trách nhiệm. Ngưỡng như độ chính xác 85% trong tài liệu chỉ là ví dụ; không dùng như chuẩn chung cho mọi bài toán.</p>`,
                quiz: {
                    question: "Khi nào nên quyết định mở rộng Pilot ra toàn doanh nghiệp?",
                    options: ["Sau khi đạt tiêu chí chất lượng, an toàn, vận hành, chi phí và giá trị đã thống nhất", "Ngay khi MVP tạo được một câu trả lời đúng", "Trước khi có baseline để tiết kiệm thời gian"],
                    answer: 0,
                    explanation: "Scale cần bằng chứng đa chiều và các gate được xác định trước, bao gồm cả khả năng vận hành/rollback."
                }
            },
            {
                id: "5-4",
                title: "Change Management và nâng cao kỹ năng",
                duration: "11 phút",
                content: `
                    <p class="lesson-lead">Chuyển đổi AI thay đổi cách làm việc, quyền quyết định và kỹ năng. Đưa người dùng vào từ sớm giúp phát hiện ma sát và thiết kế workflow phù hợp.</p>
                    <ul><li><strong>AI + Human:</strong> truyền thông AI hỗ trợ công việc, xác định rõ nhiệm vụ nào không tự động hóa.</li><li><strong>AI Champions:</strong> chọn người tin cậy từ các nhóm nghiệp vụ tham gia thử nghiệm và hỗ trợ đồng nghiệp.</li><li><strong>Workflow redesign:</strong> tích hợp vào công cụ/quy trình hiện có khi hợp lý, không tạo thêm thao tác vô ích.</li><li><strong>Role-based upskilling:</strong> lãnh đạo học chiến lược/rủi ro; nghiệp vụ học prompting/verification; kỹ thuật học dữ liệu, triển khai và monitoring.</li></ul>
                    <p>Đo adoption có ý nghĩa: tác vụ hoàn thành tốt hơn, thời gian xử lý, tỷ lệ sửa đầu ra, sự hài lòng và tỷ lệ người dùng quay lại; không chỉ đo lượt đăng nhập.</p>`,
                quiz: {
                    question: "Cách nào thường hỗ trợ nhân viên tiếp nhận công cụ AI tốt hơn?",
                    options: ["Đồng thiết kế, tích hợp workflow và có AI Champions/đào tạo theo vai trò", "Ép sử dụng và tắt ngay mọi hệ thống cũ", "Chỉ gửi email thông báo sau khi triển khai"],
                    answer: 0,
                    explanation: "Sự tham gia sớm, hỗ trợ đồng nghiệp, workflow phù hợp và đào tạo giúp giảm ma sát."
                }
            },
            {
                id: "5-5",
                title: "Capstone: chuyển đổi AI cho VietHung Corp",
                duration: "18 phút",
                content: `
                    <p class="lesson-lead">Case giả lập: VietHung có 8 nhà máy, 4.500 nhân viên, downtime gây thiệt hại 3,5 triệu USD/năm. Tài liệu IoT/PDF tiếng Anh-Nhật ở on-prem; gợi ý sửa chữa phải trích dẫn trang để giảm rủi ro an toàn. TCO mục tiêu 3 năm là 1,2 triệu USD và cần thấy giá trị sớm.</p>
                    <h2>Hoàn thiện bốn phần đề xuất</h2><ol class="step-list"><li><strong>Kiến trúc:</strong> mô tả luồng sensor/maintenance data và RAG PDF trên hạ tầng phù hợp yêu cầu on-prem; phân quyền, citations và cập nhật phiên bản.</li><li><strong>Governance/safety:</strong> ngưỡng groundedness, từ chối khi thiếu nguồn, human approval cho hướng dẫn an toàn, log/Factsheet và quy trình sự cố.</li><li><strong>Business case:</strong> tính ROI theo giả định bài tập, ghi rõ giới hạn; lập kịch bản thấp/cơ sở/cao, baseline và KPI.</li><li><strong>Roadmap/change:</strong> MVP có kiểm soát ở một nhà máy, pilot tiếp theo theo gate, sau đó mới scale; đồng thiết kế với kỹ sư và đào tạo theo vai trò.</li></ol>
                    <h2>Tham khảo đáp án theo tài liệu</h2><p>Phép tính lý tưởng cho 3 năm cho ROI 250% và payback đơn giản khoảng 10,3 tháng. Một roadmap mẫu là MVP tại một nhà máy rồi pilot ở hai nhà máy tiếp theo trước khi xem xét 8 nhà máy. Đây là giả định học tập, không phải dự báo hiệu quả thật.</p>
                    <div class="lesson-callout"><strong>Rubric:</strong> bài toán/KPI rõ; kiến trúc đáp ứng residency; có RAG citations và safety fallback; governance đo được; ROI minh bạch giả định; lộ trình có stage gate và kế hoạch adoption.</div>`,
                quiz: {
                    question: "Với tài liệu kỹ thuật on-prem và yêu cầu an toàn lao động, thiết kế nào phù hợp nhất?",
                    options: ["RAG có trích nguồn, chạy trong môi trường được phê duyệt, từ chối khi thiếu căn cứ và có người duyệt", "Chatbot công cộng trả lời tự do không cần citations", "Tự động gửi hướng dẫn sửa chữa cho kỹ sư mà không log"],
                    answer: 0,
                    explanation: "Tình huống cần residency, grounding, traceability, cơ chế từ chối và kiểm soát của con người."
                }
            },
            {
                id: "5-6",
                title: "Kiểm tra tổng kết chương trình",
                duration: "12 phút",
                content: `
                    <p class="lesson-lead">Bài kiểm tra tổng kết gồm năm câu về tư duy tư vấn, dữ liệu, kiến trúc, governance và business case. Chọn đáp án cho tất cả câu hỏi rồi nhấn kiểm tra.</p>
                    <div class="lesson-callout"><strong>Ghi nhớ:</strong> Kiểm tra tài liệu sản phẩm, điều khoản, quy định pháp lý và giả định kinh doanh hiện hành trước mọi quyết định triển khai thực tế.</div>`,
                quiz: {
                    questions: [
                        {
                            question: "IBM Garage Co-execute nhấn mạnh điều gì?",
                            options: ["Đội hỗn hợp đồng thực thi và chuyển giao năng lực", "Outsource toàn bộ rồi không cần đội nội bộ", "Chỉ tổ chức workshop"],
                            answer: 0,
                            explanation: "Đồng thực thi giúp cùng xây dựng và phát triển năng lực để khách hàng tiếp tục sở hữu."
                        },
                        {
                            question: "Trong AI Ladder, bước Organize tập trung vào gì?",
                            options: ["Làm sạch, chuẩn hóa, metadata và quyền dữ liệu", "Đưa AI vào quy trình trước khi kiểm tra dữ liệu", "Mua thêm GPU"],
                            answer: 0,
                            explanation: "Organize chuẩn bị dữ liệu có chất lượng, ngữ nghĩa và quyền phù hợp."
                        },
                        {
                            question: "RAG doanh nghiệp nên làm gì khi không tìm được nguồn hỗ trợ câu trả lời?",
                            options: ["Từ chối/nêu giới hạn hoặc chuyển người xử lý", "Tự bịa nguồn trích dẫn", "Bỏ qua quyền truy cập"],
                            answer: 0,
                            explanation: "Hệ thống cần nêu không đủ bằng chứng thay vì tạo thông tin hoặc citation giả."
                        },
                        {
                            question: "AI Factsheet/audit trail hỗ trợ mục tiêu nào?",
                            options: ["Minh bạch và truy vết thông tin vòng đời mô hình", "Tăng tốc mạng không dây", "Thay thế đánh giá rủi ro"],
                            answer: 0,
                            explanation: "Hồ sơ vòng đời giúp theo dõi nguồn, phiên bản, kiểm thử và phê duyệt."
                        },
                        {
                            question: "ROI 3 năm theo công thức của tài liệu cần so sánh gì?",
                            options: ["Tổng lợi ích 3 năm và tổng TCO 3 năm", "Số prompt và số nhân viên", "Chi phí tháng đầu với lợi ích một ngày"],
                            answer: 0,
                            explanation: "Cần cùng kỳ đo và định nghĩa đầy đủ lợi ích/TCO; kịch bản phải nêu giả định."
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
                    <p class="lesson-lead">Video bổ trợ giới thiệu Python, những người có thể học ngôn ngữ này và thời gian học dự kiến. Đây là tài liệu tham khảo thêm bên cạnh nội dung tư vấn và chuyển đổi AI doanh nghiệp.</p>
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
    id: "ibm-enterprise-ai-transformation-and-consulting",
    provider: "Chứng chỉ Chuyên môn IBM",
    title: "Tư vấn và chuyển đổi AI doanh nghiệp của IBM",
    modules: ibmEnterpriseAiCourse
};
