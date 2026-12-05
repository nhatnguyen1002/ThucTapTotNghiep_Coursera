const googleAiCourse = [
    {
        id: "module-1",
        vietnameseTitle: "Nền tảng AI tạo sinh và Gemini",
        lessons: [
            {
                id: "1-1",
                title: "AI tạo sinh khác gì với AI truyền thống?",
                duration: "8 phút",
                content: `
                    <p class="lesson-lead">AI tạo sinh có thể tạo nội dung mới như văn bản, hình ảnh hoặc mã. Để sử dụng công cụ hiệu quả, trước hết hãy hiểu AI làm được gì và không làm được gì.</p>
                    <h2>Từ nhận diện đến tạo nội dung</h2>
                    <p>Một hệ thống AI truyền thống thường được thiết kế để phân loại hoặc dự đoán, chẳng hạn nhận diện thư rác hay ước lượng nhu cầu. Mô hình tạo sinh học các mẫu trong dữ liệu và dùng chúng để tạo ra nội dung mới theo yêu cầu.</p>
                    <div class="lesson-callout"><strong>Lưu ý:</strong> Nội dung nghe tự nhiên không đồng nghĩa với nội dung luôn đúng. Hãy xem câu trả lời là bản nháp cần được kiểm tra.</div>
                    <h2>Chọn việc phù hợp</h2>
                    <ul><li>Dùng AI để lên dàn ý, giải thích khái niệm hoặc tạo bản nháp.</li><li>Không giao quyết định rủi ro cao cho AI mà thiếu chuyên gia kiểm tra.</li><li>Nêu rõ mục tiêu, người đọc và dạng kết quả mong muốn.</li></ul>
                    <p>Ví dụ: thay vì yêu cầu “viết về dữ liệu”, hãy yêu cầu một bản giải thích ngắn cho người mới học, kèm ba ví dụ và một phần thuật ngữ.</p>`,
                quiz: {
                    question: "Điểm khác biệt tiêu biểu của AI tạo sinh là gì?",
                    options: ["Chỉ phân loại dữ liệu đã có", "Tạo nội dung mới dựa trên các mẫu đã học", "Luôn xác minh thông tin trên Internet"],
                    answer: 1,
                    explanation: "Mô hình tạo sinh tạo nội dung mới; việc đó không đồng nghĩa với khả năng tự xác minh tính đúng đắn."
                }
            },
            {
                id: "1-2",
                title: "Gemini, token và khả năng đa phương thức",
                duration: "10 phút",
                content: `
                    <p class="lesson-lead">Gemini là dòng mô hình AI của Google có thể xử lý nhiều dạng thông tin. Câu trả lời được tạo từng bước dựa trên ngữ cảnh và xác suất.</p>
                    <h2>Token là gì?</h2>
                    <p>Mô hình không nhất thiết đọc văn bản theo từng từ nguyên vẹn. Văn bản được chia thành các đơn vị gọi là token; một token có thể là cả từ, một phần từ hoặc dấu câu. Mô hình dự đoán token tiếp theo dựa trên các token và ngữ cảnh đã có, lặp lại quá trình này để tạo câu trả lời.</p>
                    <h2>Đa phương thức</h2>
                    <p>Tùy mô hình và giao diện đang dùng, đầu vào có thể gồm văn bản, hình ảnh, âm thanh hoặc video. Khả năng cụ thể và giới hạn phụ thuộc phiên bản, sản phẩm và cấu hình.</p>
                    <div class="lesson-callout"><strong>Thực hành tốt:</strong> Cung cấp ngữ cảnh cần thiết, chia yêu cầu phức tạp thành bước nhỏ và kiểm tra kết quả với nguồn đáng tin cậy.</div>`,
                quiz: {
                    question: "Token trong quá trình tạo văn bản nên được hiểu như thế nào?",
                    options: ["Luôn tương ứng đúng với một từ hoàn chỉnh", "Đơn vị văn bản có thể là từ, phần từ hoặc dấu câu", "Một nguồn dữ liệu được tải từ Internet"],
                    answer: 1,
                    explanation: "Token có thể là từ hoặc một mảnh nhỏ hơn; mô hình tạo chuỗi token dựa trên ngữ cảnh."
                }
            }
        ]
    },
    {
        id: "module-2",
        vietnameseTitle: "Prompt engineering và kỹ thuật nâng cao",
        lessons: [
            {
                id: "2-1",
                title: "Cấu trúc prompt R-C-T-C-O",
                duration: "9 phút",
                content: `
                    <p class="lesson-lead">Một prompt rõ ràng giúp mô hình hiểu vai trò, nhiệm vụ, bối cảnh và định dạng đầu ra. R-C-T-C-O là một khung gợi ý để soạn yêu cầu có cấu trúc.</p>
                    <ol class="step-list">
                        <li><strong>Role — Vai trò:</strong> Chỉ định góc nhìn phù hợp, ví dụ “Bạn là gia sư giải thích cho người mới”.</li>
                        <li><strong>Context — Bối cảnh:</strong> Cung cấp thông tin nền và đối tượng đọc.</li>
                        <li><strong>Task — Nhiệm vụ:</strong> Nêu hành động cụ thể cần thực hiện.</li>
                        <li><strong>Constraints — Ràng buộc:</strong> Đặt giới hạn về nguồn, độ dài, giọng điệu hoặc điều không được suy diễn.</li>
                        <li><strong>Output — Đầu ra:</strong> Mô tả cấu trúc, chẳng hạn bảng, danh sách hoặc JSON.</li>
                    </ol>
                    <h2>Ví dụ</h2>
                    <pre><code>Vai trò: Bạn là gia sư cho người mới học.
Bối cảnh: Người học đã biết bảng tính cơ bản.
Nhiệm vụ: Giải thích khái niệm prompt.
Ràng buộc: Dưới 150 từ, dùng tiếng Việt, không thêm thông tin ngoài nội dung đã cho.
Đầu ra: 3 gạch đầu dòng và 1 ví dụ.</code></pre>`,
                quiz: {
                    question: "Trong khung R-C-T-C-O, phần nào mô tả định dạng câu trả lời?",
                    options: ["Role", "Constraints", "Output"],
                    answer: 2,
                    explanation: "Output nêu dạng kết quả mong muốn, như bảng, danh sách hoặc cấu trúc dữ liệu."
                }
            },
            {
                id: "2-2",
                title: "Tinh chỉnh prompt qua ví dụ và phản hồi",
                duration: "8 phút",
                content: `
                    <p class="lesson-lead">Prompt engineering thường là quá trình lặp: viết yêu cầu, xem kết quả, xác định điểm chưa đạt rồi bổ sung thông tin cụ thể.</p>
                    <h2>Few-shot prompting</h2>
                    <p>Few-shot là cung cấp một vài ví dụ đầu vào và đầu ra để mô hình nhận ra mẫu cần làm theo. Ví dụ nên ngắn, nhất quán và đại diện cho trường hợp thực tế.</p>
                    <h2>Chẩn đoán câu trả lời</h2>
                    <ul><li>Nếu sai định dạng, mô tả mẫu đầu ra hoặc đưa ví dụ.</li><li>Nếu thiếu chi tiết, thêm bối cảnh và chia nhiệm vụ thành phần.</li><li>Nếu tự suy diễn, giới hạn nguồn và yêu cầu nêu rõ điều chưa biết.</li></ul>
                    <div class="lesson-callout"><strong>Thực hành:</strong> Thay đổi một yếu tố trong prompt mỗi lần để hiểu yếu tố nào đã cải thiện kết quả.</div>`,
                quiz: {
                    question: "Few-shot prompting là gì?",
                    options: ["Cho mô hình một vài ví dụ mẫu trong prompt", "Tăng tốc độ Internet của mô hình", "Yêu cầu AI chỉ trả lời trong vài giây"],
                    answer: 0,
                    explanation: "Các ví dụ đầu vào/đầu ra minh họa mẫu mà bạn muốn mô hình áp dụng."
                }
            },
            {
                id: "2-3",
                title: "Chain-of-Thought và cách yêu cầu giải thích",
                duration: "7 phút",
                content: `
                    <p class="lesson-lead">Với nhiệm vụ nhiều bước, hãy yêu cầu mô hình trình bày cách giải ở mức có thể kiểm tra, nêu giả định và kết luận. Không nên coi lời giải thích tự sinh là bằng chứng chắc chắn rằng kết quả đúng.</p>
                    <h2>Chia nhỏ nhiệm vụ</h2>
                    <p>Thay vì yêu cầu “phân tích toàn bộ báo cáo”, có thể yêu cầu lần lượt: xác định câu hỏi, trích xuất số liệu liên quan, tính toán, rồi viết kết luận kèm giới hạn dữ liệu.</p>
                    <h2>Kiểm tra độc lập</h2>
                    <p>Đối chiếu các phép tính, kiểm tra nguồn và thử trường hợp biên. Với nội dung quan trọng, sử dụng công cụ hoặc chuyên gia độc lập để xác nhận.</p>
                    <div class="lesson-callout"><strong>Nguyên tắc:</strong> Hãy yêu cầu kết quả có thể rà soát như giả định, bước tính và nguồn, thay vì dựa hoàn toàn vào suy luận nội bộ không thể xác minh.</div>`,
                quiz: {
                    question: "Khi dùng AI cho một vấn đề nhiều bước, cách làm nào đáng tin cậy hơn?",
                    options: ["Chấp nhận câu trả lời đầu tiên nếu nghe hợp lý", "Chia nhỏ yêu cầu và kiểm tra độc lập các bước quan trọng", "Ẩn dữ liệu đầu vào để AI tự đoán"],
                    answer: 1,
                    explanation: "Phân rã nhiệm vụ và xác minh kết quả giúp phát hiện giả định hoặc sai sót."
                }
            }
        ]
    },
    {
        id: "module-3",
        vietnameseTitle: "AI có trách nhiệm và bảo mật",
        lessons: [
            {
                id: "3-1",
                title: "Nhận biết và kiểm soát ảo giác AI",
                duration: "9 phút",
                content: `
                    <p class="lesson-lead">Ảo giác xảy ra khi mô hình đưa ra thông tin không chính xác nhưng diễn đạt tự tin, chẳng hạn bịa tên thư viện, hàm API hoặc trích dẫn.</p>
                    <h2>Ba cách giảm rủi ro</h2>
                    <ol class="step-list"><li><strong>Cho phép nói “không biết”:</strong> Yêu cầu mô hình nêu rõ khi thông tin được cung cấp không đủ.</li><li><strong>Grounding — neo vào nguồn:</strong> Đưa tài liệu gốc, đoạn mã hoặc tài liệu API liên quan vào ngữ cảnh.</li><li><strong>Kiểm chứng chéo:</strong> Đối chiếu câu trả lời với nguồn độc lập. Trong Gemini Web, tính năng Double-check có thể giúp đối chiếu một số câu trả lời với Google Search; vẫn cần tự đánh giá nguồn.</li></ol>
                    <pre><code>Chỉ trả lời dựa trên tài liệu được cung cấp.
Nếu không tìm thấy câu trả lời trong tài liệu, hãy nói rõ:
“Tôi không có đủ thông tin.” Không tự suy diễn.</code></pre>
                    <div class="lesson-callout"><strong>Ghi nhớ:</strong> Tra cứu web có thể hỗ trợ xác minh, nhưng không bảo đảm mọi kết quả đều đúng hoặc phù hợp.</div>`,
                quiz: {
                    question: "Grounding giúp hạn chế ảo giác bằng cách nào?",
                    options: ["Cung cấp tài liệu hoặc dữ liệu nguồn liên quan cho mô hình", "Tăng Temperature lên mức tối đa", "Ẩn câu hỏi để mô hình tự chọn chủ đề"],
                    answer: 0,
                    explanation: "Grounding neo câu trả lời vào nguồn cụ thể thay vì chỉ dựa vào kiến thức đã học."
                }
            },
            {
                id: "3-2",
                title: "Quyền riêng tư và ẩn danh hóa dữ liệu",
                duration: "8 phút",
                content: `
                    <p class="lesson-lead">Trước khi gửi dữ liệu đến dịch vụ AI công cộng, hãy xem xét chính sách của tổ chức và loại dữ liệu được phép chia sẻ.</p>
                    <h2>Không đưa thông tin nhạy cảm</h2>
                    <ul><li>Credentials: API key, mật khẩu, chuỗi kết nối, SSH key, JWT secret.</li><li>PII: số định danh, dữ liệu thanh toán, email/số điện thoại thật hoặc hồ sơ y tế.</li><li>Mã nguồn độc quyền hoặc thuật toán bí mật nếu chưa được phê duyệt.</li></ul>
                    <h2>Thay bằng dữ liệu giả lập</h2>
                    <p>Ẩn danh hóa trước khi chia sẻ. Ví dụ, đổi <code>API_KEY="sk-live-..."</code> thành <code>API_KEY="YOUR_API_KEY"</code>, và thay thông tin khách hàng bằng dữ liệu mẫu như <code>user_1</code>.</p>
                    <div class="lesson-callout"><strong>Quan trọng:</strong> Không đưa bí mật thật vào prompt với ý định yêu cầu AI giữ kín. Hãy loại bỏ hoặc thay thế trước khi gửi.</div>`,
                quiz: {
                    question: "Bạn nên làm gì trước khi nhờ AI công cộng phân tích cấu hình có API key?",
                    options: ["Gửi nguyên cấu hình vì AI sẽ tự che giấu", "Thay key bằng placeholder và loại bỏ dữ liệu nhạy cảm", "Đăng key lên kho mã nguồn riêng tư trước"],
                    answer: 1,
                    explanation: "Bí mật cần được loại bỏ hoặc thay thế bằng placeholder trước khi chia sẻ."
                }
            },
            {
                id: "3-3",
                title: "Thiên kiến, giám sát của con người và bảo mật mã",
                duration: "11 phút",
                content: `
                    <p class="lesson-lead">AI có thể phản ánh thiên kiến trong dữ liệu huấn luyện hoặc bỏ sót yêu cầu an toàn. Con người chịu trách nhiệm đánh giá đầu ra trước khi sử dụng.</p>
                    <h2>Human-in-the-loop</h2>
                    <p>Đặt AI ở vai trò trợ lý, không phải người ra quyết định cuối cùng. Với mã được sinh ra, hãy đọc hiểu, chạy kiểm thử và rà soát bảo mật trước khi đưa vào môi trường thật.</p>
                    <h2>Rà soát các lỗi thường gặp</h2>
                    <ul><li><strong>SQL Injection:</strong> Dùng truy vấn tham số hóa, không nối trực tiếp dữ liệu người dùng vào SQL.</li><li><strong>Secrets:</strong> Không hardcode khóa hoặc thông tin nhạy cảm; dùng cơ chế quản lý cấu hình an toàn.</li><li><strong>Kiểm tra đầu vào và phân quyền:</strong> Xác thực đầu vào, kiểm tra quyền truy cập và xử lý an toàn đầu ra.</li><li><strong>Thư viện và mật mã:</strong> Kiểm tra phiên bản, nguồn gốc và dùng thuật toán băm mật khẩu chuyên dụng, hiện đại như Argon2 hoặc bcrypt khi phù hợp.</li></ul>
                    <h2>Kiểm thử đa lớp</h2>
                    <p>Có thể dùng công cụ SAST như Bandit cho Python, ESLint với plugin bảo mật cho JavaScript/TypeScript, hoặc Semgrep/SonarQube. Kết hợp kiểm tra thủ công theo OWASP và chính sách nội bộ; công cụ không thay thế review.</p>`,
                quiz: {
                    question: "Trước khi đưa mã AI tạo ra lên Production, nên làm gì?",
                    options: ["Đọc hiểu, kiểm thử và rà soát bảo mật", "Chỉ kiểm tra xem mã có định dạng đẹp", "Tin rằng mã phổ biến thì chắc chắn an toàn"],
                    answer: 0,
                    explanation: "Con người cần xác minh logic, chạy kiểm thử và kiểm tra các rủi ro bảo mật."
                }
            }
        ]
    },
    {
        id: "module-4",
        vietnameseTitle: "Google AI Studio và tham số mô hình",
        lessons: [
            {
                id: "4-1",
                title: "Khám phá Google AI Studio",
                duration: "7 phút",
                content: `
                    <p class="lesson-lead">Google AI Studio là môi trường thử nghiệm và tạo nguyên mẫu với các mô hình Gemini. Tùy tính năng hiện hành, nhà phát triển có thể thử prompt, tinh chỉnh tham số và lấy ví dụ tích hợp API.</p>
                    <h2>Quy trình thử nghiệm an toàn</h2>
                    <ol class="step-list"><li>Chọn mô hình và kiểm tra khả năng, giới hạn hiện tại.</li><li>Thử prompt với dữ liệu không nhạy cảm.</li><li>Thay đổi từng tham số, quan sát chất lượng và độ ổn định.</li><li>Nếu tạo API key, lưu key an toàn và không đưa vào mã nguồn công khai.</li></ol>
                    <div class="lesson-callout"><strong>Lưu ý:</strong> Giao diện, quyền truy cập, hạn mức và tên thiết lập có thể thay đổi theo thời gian. Hãy tham khảo tài liệu sản phẩm hiện hành trước khi triển khai.</div>`,
                quiz: {
                    question: "Mục đích phù hợp của Google AI Studio là gì?",
                    options: ["Thử nghiệm prompt và tạo nguyên mẫu với mô hình Gemini", "Tự động chứng nhận ứng dụng an toàn", "Thay thế quy trình kiểm thử phần mềm"],
                    answer: 0,
                    explanation: "AI Studio hỗ trợ thử nghiệm và tạo nguyên mẫu; không thay thế kiểm thử hoặc review."
                }
            },
            {
                id: "4-2",
                title: "Temperature, Top-K và Top-P",
                duration: "10 phút",
                content: `
                    <p class="lesson-lead">Temperature, Top-K và Top-P điều chỉnh cách mô hình chọn token tiếp theo. Tác động cụ thể phụ thuộc mô hình và cấu hình; hãy thử nghiệm trên tác vụ thực tế.</p>
                    <h2>Ba tham số cốt lõi</h2>
                    <ul><li><strong>Temperature:</strong> Điều chỉnh mức độ ngẫu nhiên trong lựa chọn. Mức thấp thường cho kết quả nhất quán hơn; mức cao có thể đa dạng hơn nhưng cũng khó dự đoán.</li><li><strong>Top-K:</strong> Giới hạn lựa chọn vào K token có xác suất cao nhất ở mỗi bước. K thấp thu hẹp tập ứng viên; K cao cho phép nhiều lựa chọn hơn.</li><li><strong>Top-P:</strong> Lấy tập token theo xác suất cộng dồn đến ngưỡng P. Ví dụ P=0.9 thường giới hạn trong nhóm có tổng xác suất khoảng 90%.</li></ul>
                    <h2>Điểm khởi đầu theo mục đích</h2>
                    <ul><li><strong>Code/debug:</strong> bắt đầu Temperature thấp, ưu tiên tính nhất quán và kiểm thử kết quả.</li><li><strong>Phân tích/báo cáo:</strong> thử mức thấp đến trung bình, yêu cầu trích dẫn dữ liệu đầu vào.</li><li><strong>Viết sáng tạo:</strong> thử mức trung bình đến cao, sau đó biên tập và kiểm tra sự kiện.</li></ul>
                    <div class="lesson-callout"><strong>Không có cấu hình chung tối ưu:</strong> Thử một thay đổi mỗi lần, so sánh nhiều mẫu và chọn thiết lập phù hợp với tiêu chí chất lượng.</div>`,
                quiz: {
                    question: "Top-P hoạt động theo nguyên tắc nào?",
                    options: ["Giới hạn ứng viên theo số lượng token cố định K", "Chọn tập token dựa trên xác suất cộng dồn đến ngưỡng P", "Quy định độ dài tối đa của prompt"],
                    answer: 1,
                    explanation: "Top-P chọn nhóm ứng viên theo tổng xác suất tích lũy."
                }
            },
            {
                id: "4-3",
                title: "Bài kiểm tra tổng kết",
                duration: "10 phút",
                content: `
                    <p class="lesson-lead">Hãy kiểm tra các ý chính của khóa học. Chọn đáp án cho cả năm câu rồi nhấn “Kiểm tra câu trả lời”.</p>
                    <div class="lesson-callout"><strong>Gợi ý:</strong> Sau khi xem phản hồi, quay lại bài tương ứng để ôn tập những chủ đề cần củng cố.</div>`,
                quiz: {
                    questions: [
                        {
                            question: "Bản chất cốt lõi của việc tạo câu trả lời bằng mô hình ngôn ngữ là gì?",
                            options: ["Sao chép trực tiếp một trang web", "Dự đoán token tiếp theo dựa trên xác suất và ngữ cảnh đã học", "Tự chạy mã để xác minh mọi câu trả lời"],
                            answer: 1,
                            explanation: "Mô hình tạo chuỗi token dựa trên mẫu đã học và ngữ cảnh; điều này không tự đảm bảo tính đúng."
                        },
                        {
                            question: "Thành phần nào của prompt R-C-T-C-O nêu giới hạn và điều kiện?",
                            options: ["Role", "Constraints", "Output"],
                            answer: 1,
                            explanation: "Constraints mô tả giới hạn như phạm vi nguồn, độ dài hoặc điều không được suy diễn."
                        },
                        {
                            question: "Cách nào giúp giảm rủi ro ảo giác khi trả lời dựa trên tài liệu?",
                            options: ["Cung cấp tài liệu liên quan và yêu cầu nói rõ nếu thiếu thông tin", "Tăng Temperature tối đa", "Không đưa bối cảnh"],
                            answer: 0,
                            explanation: "Grounding bằng tài liệu và cho phép từ chối khi thiếu dữ kiện giúp giảm suy diễn."
                        },
                        {
                            question: "Trước khi gửi nội dung cho AI công cộng, cách xử lý bí mật nào đúng?",
                            options: ["Gửi API key thật nhưng yêu cầu không lưu", "Thay thông tin nhạy cảm bằng placeholder", "Đưa bí mật vào ảnh chụp màn hình"],
                            answer: 1,
                            explanation: "Loại bỏ hoặc ẩn danh hóa thông tin nhạy cảm trước khi gửi."
                        },
                        {
                            question: "Temperature cao thường có xu hướng gì?",
                            options: ["Làm lựa chọn token đa dạng/ngẫu nhiên hơn", "Bảo đảm mọi câu trả lời đúng hơn", "Giới hạn chính xác số token được chọn"],
                            answer: 0,
                            explanation: "Temperature điều chỉnh tính ngẫu nhiên; tăng mức này có thể tăng sự đa dạng nhưng không đảm bảo độ chính xác."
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
                    <p class="lesson-lead">Video bổ trợ giới thiệu Python, những người có thể học ngôn ngữ này và thời gian học dự kiến. Đây là tài liệu tham khảo thêm bên cạnh nội dung Google AI.</p>
                    <video class="lesson-video" controls preload="metadata" playsinline aria-label="Video giới thiệu học Python">
                        <source src="assets/videos/google-data-analytics-python-intro.mp4" type="video/mp4">
                        Trình duyệt của bạn không hỗ trợ phát video MP4.
                    </video>
                    <p class="lesson-video-note">Dùng các nút điều khiển trên video để phát, tạm dừng hoặc điều chỉnh âm lượng. Video này là tài nguyên bổ trợ, không phải nội dung chứng chỉ chính thức của Google.</p>`
            }
        ]
    }
];

window.courseLearning = {
    id: "google-ai",
    provider: "Chứng chỉ Chuyên môn Google",
    title: "Google AI",
    modules: googleAiCourse
};
