window.courseLearning = {
    id: "ibm-cybersecurity-analyst",
    title: "Nhà phân tích an ninh mạng của IBM",
    provider: "IBM",
    modules: [
        {
            id: "module-1",
            vietnameseTitle: "Module 1: Giới thiệu về an ninh mạng",
            lessons: [
                {
                    id: "1-1",
                    title: "Bộ ba CIA và mục tiêu bảo mật",
                    duration: "16 phút",
                    content: `
                        <div class="lesson-callout"><strong>Lộ trình học:</strong> 6 học phần đi từ nền tảng an ninh mạng đến SOC và dự án tổng hợp. Dành thời gian đọc lý thuyết, làm bài tập trên dữ liệu mô phỏng hoặc môi trường bạn được phép quản lý, rồi ghi lại kết luận như một nhà phân tích.</div>
                        <p class="lesson-lead">An ninh mạng bảo vệ thông tin và dịch vụ trước truy cập, thay đổi hoặc gián đoạn không mong muốn. Bộ ba CIA giúp phân loại mục tiêu bảo mật và mô tả tác động của một sự cố.</p>
                        <ul class="concept-list">
                            <li><strong>Confidentiality — Tính bảo mật:</strong> chỉ người và hệ thống được cấp quyền mới xem được thông tin.</li>
                            <li><strong>Integrity — Tính toàn vẹn:</strong> dữ liệu chính xác, đầy đủ và không bị thay đổi trái phép.</li>
                            <li><strong>Availability — Tính sẵn sàng:</strong> người dùng hợp lệ truy cập được dịch vụ khi cần.</li>
                        </ul>
                        <h2>Phân tích tác động</h2>
                        <p>Nếu dịch vụ bán hàng ngừng hoạt động nhưng dữ liệu không bị lộ hoặc sửa đổi, tác động trực tiếp nhất là Availability. Nếu bảng lương bị sửa trái phép thì Integrity bị ảnh hưởng; nếu hồ sơ bị xem bởi người không có quyền thì Confidentiality bị ảnh hưởng.</p>
                        <div class="lesson-callout"><strong>Thói quen phân tích:</strong> ghi nhận tài sản, dữ liệu, người dùng và hoạt động kinh doanh bị ảnh hưởng trước khi đề xuất biện pháp.</div>`,
                    quiz: {
                        question: "Một dịch vụ không thể truy cập trong vài giờ, nhưng chưa có dấu hiệu dữ liệu bị lộ hoặc sửa đổi. Mục tiêu CIA nào chịu ảnh hưởng trực tiếp nhất?",
                        options: ["Confidentiality", "Integrity", "Availability"],
                        answer: 2,
                        explanation: "Availability là khả năng truy cập và sử dụng dịch vụ đúng lúc cần thiết."
                    }
                },
                {
                    id: "1-2",
                    title: "Mối đe dọa phổ biến và yếu tố con người",
                    duration: "18 phút",
                    content: `
                        <p class="lesson-lead">Nhà phân tích cần nhận diện dấu hiệu và giảm rủi ro, không cần tái tạo hành vi gây hại. Phishing thường lợi dụng niềm tin hoặc cảm giác khẩn cấp; malware là phần mềm có hành vi gây hại; ransomware có thể làm dữ liệu không sử dụng được; DDoS làm suy giảm khả năng cung cấp dịch vụ.</p>
                        <h2>Phòng ngừa ở lớp người dùng</h2>
                        <ul>
                            <li>Xác minh yêu cầu nhạy cảm qua kênh liên lạc độc lập; không dùng đường dẫn trong thông điệp đáng ngờ.</li>
                            <li>Báo cáo email hoặc tệp nghi vấn theo quy trình của tổ chức, không chuyển tiếp cho đồng nghiệp để “thử”.</li>
                            <li>Dùng xác thực đa yếu tố, cập nhật thiết bị và sao lưu dữ liệu theo chính sách.</li>
                            <li>Ghi lại sự kiện, thời điểm và tài khoản liên quan để đội hỗ trợ kiểm tra.</li>
                        </ul>
                        <h2>Defense in Depth</h2>
                        <p>Đào tạo người dùng chỉ là một lớp. Kiểm soát danh tính, cập nhật phần mềm, lọc email, bảo vệ endpoint, phân đoạn mạng, sao lưu và giám sát giúp hạn chế tác động nếu một lớp không ngăn được sự cố.</p>`,
                    quiz: {
                        question: "Một email giả danh bộ phận IT thúc giục nhập mật khẩu vào trang lạ. Yếu tố nào đang bị lợi dụng chủ yếu?",
                        options: ["Niềm tin và tâm lý khẩn cấp của người dùng", "Lỗi định dạng bảng tính", "Mất kết nối màn hình"],
                        answer: 0,
                        explanation: "Đây là dấu hiệu phishing/social engineering; cần xác minh và báo cáo qua kênh chính thức."
                    }
                },
                {
                    id: "1-3",
                    title: "Bài tập phân loại kịch bản và biện pháp đầu tiên",
                    duration: "22 phút",
                    content: `
                        <p class="lesson-lead">Với từng tình huống, hãy xác định lớp bị ảnh hưởng (người dùng, mạng, hệ thống hoặc ứng dụng), mục tiêu CIA chịu tác động và một biện pháp phòng ngừa hoặc xác minh đầu tiên.</p>
                        <h2>10 tình huống mô phỏng</h2>
                        <ol class="step-list">
                            <li>Email giả danh IT yêu cầu nhập mật khẩu ngay để tránh khóa tài khoản.</li>
                            <li>Nhân viên không truy cập được dịch vụ đặt hàng trong giờ làm việc.</li>
                            <li>Một tệp cấu hình quan trọng thay đổi mà không có phiếu thay đổi được duyệt.</li>
                            <li>Tài khoản cũ của nhân viên vẫn còn quyền truy cập sau khi nghỉ việc.</li>
                            <li>Máy trạm có nhiều lần đăng nhập thất bại ngoài giờ làm việc.</li>
                            <li>Một ứng dụng nội bộ không được cập nhật theo lịch bảo trì.</li>
                            <li>Máy chủ ứng dụng có thể kết nối tới vùng mạng không cần cho chức năng của nó.</li>
                            <li>Người dùng nhận được tệp đính kèm không mong đợi từ người gửi lạ.</li>
                            <li>Báo cáo kinh doanh chứa số liệu đã bị sửa sai so với nguồn được phê duyệt.</li>
                            <li>Cảnh báo đăng nhập bất thường trùng với chuyến công tác đã được xác nhận.</li>
                        </ol>
                        <div class="lesson-callout"><strong>Đầu ra:</strong> bảng 10 dòng gồm sự kiện, tài sản, lớp rủi ro, CIA, bằng chứng cần kiểm tra và hành động đầu tiên. Phân biệt “dấu hiệu cần xác minh” với “đã xác nhận sự cố”.</div>`,
                    quiz: {
                        questions: [
                            { question: "Biện pháp đầu tiên phù hợp khi nhận email bất ngờ yêu cầu nhập thông tin đăng nhập là gì?", options: ["Mở đường dẫn để kiểm tra", "Không tương tác, xác minh qua kênh chính thức và báo cáo", "Chuyển tiếp cho nhiều người để hỏi"], answer: 1, explanation: "Không dùng liên kết đáng ngờ; xác minh độc lập và báo cáo theo quy trình." },
                            { question: "Một nhân viên đã nghỉ việc nhưng tài khoản vẫn hoạt động. Lớp kiểm soát nào cần rà soát trước?", options: ["Quản lý danh tính và vòng đời tài khoản", "Độ sáng màn hình", "Bố cục trang web"], answer: 0, explanation: "Quy trình cấp, rà soát và thu hồi quyền thuộc quản lý danh tính." },
                            { question: "Một cảnh báo đăng nhập lạ xuất hiện nhưng có thể trùng chuyến công tác. Kết luận đúng nhất là gì?", options: ["Đã chắc chắn có xâm nhập", "Bỏ qua vì người dùng quen thuộc", "Giữ trạng thái cần xác minh và đối chiếu thêm bằng chứng"], answer: 2, explanation: "Cảnh báo đơn lẻ cần được kiểm chứng với ngữ cảnh và nguồn dữ liệu khác." }
                        ]
                    }
                }
            ]
        },
        {
            id: "module-2",
            vietnameseTitle: "Module 2: Mạng máy tính và bảo mật mạng",
            lessons: [
                {
                    id: "2-1",
                    title: "OSI, TCP/IP và giao thức thường gặp",
                    duration: "20 phút",
                    content: `
                        <p class="lesson-lead">Mô hình OSI giúp chia giao tiếp mạng thành các lớp để phân tích sự cố. TCP/IP là bộ giao thức được dùng rộng rãi trong mạng thực tế; nhà phân tích thường kết hợp góc nhìn lớp ứng dụng, vận chuyển, mạng và liên kết dữ liệu.</p>
                        <div class="lesson-table-wrap"><table class="lesson-table">
                            <thead><tr><th>Khái niệm</th><th>Vai trò</th><th>Câu hỏi phân tích</th></tr></thead>
                            <tbody>
                                <tr><th>DNS</th><td>Phân giải tên miền thành địa chỉ</td><td>Tên nào được hỏi? Có phản hồi hợp lệ không?</td></tr>
                                <tr><th>TCP</th><td>Giao tiếp có kết nối, có xác nhận</td><td>Phiên kết nối hoàn tất hay bị từ chối?</td></tr>
                                <tr><th>HTTP / HTTPS</th><td>Trao đổi nội dung web; HTTPS mã hóa phiên</td><td>Đích đến và ứng dụng có phù hợp không?</td></tr>
                                <tr><th>Port</th><td>Định danh dịch vụ ở đầu cuối kết nối</td><td>Dịch vụ có cần thiết và được cho phép không?</td></tr>
                            </tbody>
                        </table></div>
                        <p>Một gói tin đi qua nhiều lớp; sự cố có thể đến từ cấu hình, định tuyến, phân giải tên, kiểm soát truy cập hoặc dịch vụ đích. Phân tích theo thời gian và bối cảnh thay vì suy luận từ một trường đơn lẻ.</p>`,
                    quiz: {
                        question: "DNS chủ yếu hỗ trợ chức năng nào?",
                        options: ["Phân giải tên miền thành địa chỉ", "Cấp quyền cho thư mục", "Mã hóa ổ đĩa"],
                        answer: 0,
                        explanation: "DNS giúp thiết bị tìm địa chỉ tương ứng với tên miền."
                    }
                },
                {
                    id: "2-2",
                    title: "Firewall, IDS/IPS, VPN và phân đoạn mạng",
                    duration: "19 phút",
                    content: `
                        <p class="lesson-lead">Kiểm soát mạng được đặt ở nhiều lớp để hạn chế kết nối không cần thiết, phát hiện hành vi bất thường và thu hẹp phạm vi ảnh hưởng khi một thiết bị gặp sự cố.</p>
                        <ul class="concept-list">
                            <li><strong>Firewall:</strong> cho phép hoặc từ chối lưu lượng theo chính sách được phê duyệt; quy tắc cần có chủ sở hữu và được rà soát.</li>
                            <li><strong>IDS/IPS:</strong> phát hiện dấu hiệu đáng ngờ; IPS có thể tự động ngăn chặn nên cần đánh giá nguy cơ chặn nhầm.</li>
                            <li><strong>VPN:</strong> tạo kênh truy cập từ xa được bảo vệ; cần xác thực mạnh và giới hạn quyền.</li>
                            <li><strong>Network Segmentation:</strong> tách vùng người dùng, ứng dụng và dữ liệu để giới hạn đường đi hợp lệ.</li>
                        </ul>
                        <h2>Đặt kiểm soát theo luồng dữ liệu</h2>
                        <p>Ghi rõ nguồn, đích, dịch vụ, lý do nghiệp vụ, chủ sở hữu và cách giám sát. Quy tắc tối thiểu cần thiết dễ kiểm toán hơn một chính sách mở rộng không có thời hạn.</p>`,
                    quiz: {
                        question: "Mục đích chính của việc tách vùng mạng người dùng và máy chủ dữ liệu là gì?",
                        options: ["Hạn chế truy cập không cần thiết và thu hẹp phạm vi lan rộng", "Loại bỏ nhu cầu cập nhật phần mềm", "Tự động thay thế mọi mật khẩu"],
                        answer: 0,
                        explanation: "Phân đoạn giúp kiểm soát luồng hợp lệ và giới hạn tác động khi có sự cố."
                    }
                },
                {
                    id: "2-3",
                    title: "Lab an toàn: đọc mẫu lưu lượng mạng",
                    duration: "28 phút",
                    content: `
                        <div class="lesson-callout"><strong>An toàn trước tiên:</strong> dùng bảng dữ liệu mô phỏng bên dưới hoặc capture được cung cấp/được phép phân tích. Không quét, bắt gói hay thử kết nối vào mạng bên ngoài hoặc hệ thống không thuộc phạm vi của bạn.</div>
                        <p class="lesson-lead">Đọc các sự kiện theo thứ tự thời gian. Hãy phân loại từng dòng là bình thường, cần xác minh hoặc bất thường; ghi rõ bằng chứng nào hỗ trợ nhận định và kiểm soát nào có thể giảm rủi ro.</p>
                        <div class="lesson-table-wrap"><table class="lesson-table">
                            <thead><tr><th>Thời gian</th><th>Nguồn</th><th>Sự kiện mô phỏng</th></tr></thead>
                            <tbody>
                                <tr><th>08:15</th><td>DNS</td><td>Máy trạm hỏi tên dịch vụ nội bộ đã biết; có phản hồi.</td></tr>
                                <tr><th>08:16</th><td>TCP</td><td>Kết nối tới dịch vụ web nội bộ hoàn tất và có dữ liệu hai chiều.</td></tr>
                                <tr><th>08:17</th><td>TCP</td><td>Một kết nối tới dịch vụ không được cấu hình bị từ chối.</td></tr>
                                <tr><th>08:19</th><td>DNS</td><td>Máy trạm lặp lại truy vấn tên không tồn tại nhiều lần.</td></tr>
                                <tr><th>08:21</th><td>Endpoint</td><td>Ứng dụng không liên quan có kết nối mạng mà người dùng không giải thích được.</td></tr>
                            </tbody>
                        </table></div>
                        <h2>Câu hỏi phân tích</h2>
                        <ol class="step-list"><li>Phiên nào có dấu hiệu bình thường? Dựa vào đâu?</li><li>Kết nối bị từ chối có đủ để kết luận có tấn công không?</li><li>Những trường nào cần đối chiếu thêm: chủ sở hữu thiết bị, tiến trình, DNS, firewall hay lịch thay đổi?</li><li>Đề xuất một biện pháp giám sát hoặc kiểm soát phù hợp.</li></ol>
                        <p>Nếu dùng Wireshark, chỉ mở capture hợp pháp và quan sát DNS/TCP theo thời gian. Lưu ý gói RST thường biểu thị kết nối bị từ chối/đặt lại, nhưng tự nó không chứng minh hành vi xấu.</p>`,
                    quiz: {
                        questions: [
                            { question: "Một gói RST xuất hiện sau yêu cầu kết nối TCP cho biết điều gì hợp lý nhất?", options: ["Kết nối bị từ chối hoặc đặt lại; cần xem thêm ngữ cảnh", "Chắc chắn dữ liệu đã bị đánh cắp", "DNS đã mã hóa toàn bộ lưu lượng"], answer: 0, explanation: "RST mô tả trạng thái kết nối, không đủ để kết luận động cơ hay sự cố." },
                            { question: "Nhiều truy vấn DNS lặp lại tới tên không tồn tại nên được xử lý thế nào?", options: ["Đối chiếu thiết bị, tiến trình và ngữ cảnh trước khi kết luận", "Xóa log để tránh cảnh báo", "Cho phép mọi kết nối ra ngoài"], answer: 0, explanation: "Cần tương quan với dữ liệu khác để phân biệt lỗi cấu hình và hoạt động đáng ngờ." },
                            { question: "Nơi phù hợp để thực hành phân tích gói tin là gì?", options: ["Capture mẫu hoặc mạng do bạn sở hữu/được phép kiểm thử", "Bất kỳ mạng công cộng nào", "Mạng của tổ chức khác không cần xin phép"], answer: 0, explanation: "Chỉ phân tích dữ liệu thuộc quyền của bạn hoặc được ủy quyền." }
                        ]
                    }
                }
            ]
        },
        {
            id: "module-3",
            vietnameseTitle: "Module 3: Hệ điều hành và bảo mật endpoint",
            lessons: [
                {
                    id: "3-1",
                    title: "IAM, xác thực và phân quyền RBAC",
                    duration: "19 phút",
                    content: `
                        <p class="lesson-lead"><strong>Authentication</strong> xác minh danh tính; <strong>Authorization</strong> quyết định danh tính đó được làm gì. Phân biệt hai khái niệm giúp điều tra đúng nguyên nhân khi quyền truy cập bị lạm dụng hoặc cấu hình sai.</p>
                        <ul>
                            <li><strong>Least Privilege:</strong> tài khoản và dịch vụ chỉ nhận quyền cần cho nhiệm vụ.</li>
                            <li><strong>RBAC:</strong> gom quyền theo vai trò công việc để cấp, rà soát và thu hồi nhất quán.</li>
                            <li><strong>MFA:</strong> bổ sung yếu tố xác minh ngoài mật khẩu, đặc biệt cho quyền nhạy cảm.</li>
                            <li><strong>Service account:</strong> cần chủ sở hữu, mục đích, quyền giới hạn và lịch rà soát.</li>
                        </ul>
                        <div class="lesson-callout"><strong>Ví dụ:</strong> tài khoản cần đọc một thư mục không nên thuộc nhóm quản trị hệ thống. Ghi rõ quyền cần thiết và xác minh tác động trước khi thay đổi.</div>`,
                    quiz: {
                        question: "Tài khoản dịch vụ chỉ cần đọc một thư mục nhưng có quyền quản trị toàn hệ thống. Nguyên tắc nào bị vi phạm?",
                        options: ["Đặc quyền tối thiểu", "Tính sẵn sàng", "Nén dữ liệu"],
                        answer: 0,
                        explanation: "Least Privilege giới hạn quyền đúng theo nhiệm vụ cần thực hiện."
                    }
                },
                {
                    id: "3-2",
                    title: "Tiến trình, dịch vụ, nhật ký và EDR",
                    duration: "22 phút",
                    content: `
                        <p class="lesson-lead">Endpoint gồm máy trạm, máy chủ hoặc máy ảo. Nhật ký hệ điều hành, công cụ EDR và dữ liệu quản lý danh tính có thể cho biết ai đăng nhập, tiến trình nào chạy và dịch vụ nào thay đổi.</p>
                        <h2>Những trường cần xem</h2>
                        <ul><li>Thời gian, tên máy, người dùng và nguồn sự kiện.</li><li>Tiến trình cha/con, đường dẫn thực thi và quyền của tiến trình.</li><li>Thay đổi tài khoản, nhóm, dịch vụ hoặc thiết lập tự khởi động.</li><li>Kết quả kiểm tra bảo mật và lịch cập nhật.</li></ul>
                        <p>Tiến trình chạy từ thư mục người dùng hoặc quan hệ cha/con bất thường là dấu hiệu để xác minh, không phải kết luận tự động. Đối chiếu thời điểm, chủ sở hữu, phiếu thay đổi và log từ nguồn khác.</p>
                        <div class="lesson-callout"><strong>Windows:</strong> Event Viewer lưu log Security, System và Application. <strong>Linux:</strong> journal và log xác thực ghi nhận hoạt động hệ thống. Bảo toàn bản gốc và tuân theo quy trình xử lý bằng chứng.</div>`,
                    quiz: {
                        question: "Tiến trình lạ xuất hiện trên một máy trạm. Bước phân tích nào phù hợp nhất?",
                        options: ["Đối chiếu người dùng, đường dẫn, tiến trình cha/con, thời gian và log liên quan", "Xóa ngay toàn bộ nhật ký", "Cấp quyền quản trị cho người dùng để thử"],
                        answer: 0,
                        explanation: "Thu thập ngữ cảnh từ nhiều trường giúp xác minh mà không phá hủy bằng chứng."
                    }
                },
                {
                    id: "3-3",
                    title: "Lab an toàn: rà soát quyền và cấu hình endpoint",
                    duration: "30 phút",
                    content: `
                        <div class="lesson-callout"><strong>Phạm vi:</strong> làm trên bảng dữ liệu mô phỏng hoặc máy ảo bạn sở hữu/được phép quản lý. Các bước dưới đây là rà soát chỉ đọc; không thay đổi máy sản xuất.</div>
                        <p class="lesson-lead">Dùng dữ liệu giả lập sau để đề xuất kiểm tra và hardening. Không cần chạy tệp lạ hay tạo sự kiện gây hại.</p>
                        <div class="lesson-table-wrap"><table class="lesson-table">
                            <thead><tr><th>Đối tượng</th><th>Quan sát mô phỏng</th><th>Câu hỏi cần trả lời</th></tr></thead>
                            <tbody>
                                <tr><th>user-finance</th><td>Đọc/ghi thư mục phòng ban; là thành viên nhóm quản trị.</td><td>Quyền quản trị có cần thiết không?</td></tr>
                                <tr><th>svc-report</th><td>Dịch vụ báo cáo cần đọc cấu hình; chủ sở hữu chưa được ghi nhận.</td><td>Ai chịu trách nhiệm và quyền nào tối thiểu?</td></tr>
                                <tr><th>process-17</th><td>Tiến trình không rõ nguồn chạy dưới tài khoản người dùng.</td><td>Cần đối chiếu đường dẫn, thời gian và sự kiện nào?</td></tr>
                                <tr><th>login-log</th><td>Nhiều đăng nhập thất bại, sau đó có một lần thành công.</td><td>Ngữ cảnh nào giúp phân biệt lỗi người dùng và rủi ro?</td></tr>
                            </tbody>
                        </table></div>
                        <ol class="step-list"><li>Lập danh sách người dùng, nhóm quyền và chủ sở hữu dịch vụ.</li><li>Ghi lại tiến trình/dịch vụ bất thường cần điều tra, không kết luận chỉ từ tên.</li><li>Đối chiếu log theo thời gian và nguồn xác thực.</li><li>Đề xuất ba cải thiện có kiểm soát, nêu cách kiểm tra lại và cách tránh ảnh hưởng dịch vụ hợp lệ.</li></ol>`,
                    quiz: {
                        questions: [
                            { question: "Trước khi giảm quyền tài khoản dịch vụ trên môi trường thật, cần làm gì?", options: ["Xác nhận chủ sở hữu, nhiệm vụ, phụ thuộc và kế hoạch thay đổi", "Xóa tài khoản ngay", "Tắt mọi dịch vụ đang chạy"], answer: 0, explanation: "Rà soát phụ thuộc và thay đổi có kiểm soát giúp tránh gián đoạn nghiệp vụ." },
                            { question: "Nhiều lần đăng nhập thất bại rồi thành công chứng minh điều gì?", options: ["Cần xác minh thêm; chưa đủ để kết luận bị xâm nhập", "Chắc chắn là mã độc", "Chắc chắn không có rủi ro"], answer: 0, explanation: "Phải đối chiếu tài khoản, thiết bị, thời gian, nguồn và hoạt động sau đăng nhập." },
                            { question: "Mục tiêu chính của hardening endpoint là gì?", options: ["Giảm bề mặt rủi ro bằng cấu hình tối thiểu, cập nhật và quyền phù hợp", "Tắt log để tiết kiệm dung lượng", "Cho mọi tiến trình quyền cao nhất"], answer: 0, explanation: "Hardening giảm thành phần và quyền không cần thiết, đồng thời duy trì giám sát." }
                        ]
                    }
                }
            ]
        },
        {
            id: "module-4",
            vietnameseTitle: "Module 4: Threat intelligence, lỗ hổng và rủi ro",
            lessons: [
                {
                    id: "4-1",
                    title: "IOC, TTP và MITRE ATT&CK",
                    duration: "20 phút",
                    content: `
                        <p class="lesson-lead">Threat intelligence là thông tin về mối đe dọa được thu thập và đặt trong ngữ cảnh. IOC có thể là chỉ dấu quan sát như tên miền hoặc hash; TTP mô tả cách hành động ở mức chiến thuật/kỹ thuật và thường hữu ích hơn khi một IOC đơn lẻ thay đổi.</p>
                        <ul>
                            <li><strong>Tactic:</strong> mục tiêu trong một giai đoạn, chẳng hạn truy cập ban đầu, duy trì truy cập hoặc di chuyển ngang.</li>
                            <li><strong>Technique:</strong> phương thức ở mức khái quát để đạt mục tiêu đó.</li>
                            <li><strong>MITRE ATT&amp;CK:</strong> ngôn ngữ chung để tổ chức quan sát, rà soát độ phủ phát hiện và chia sẻ kết quả.</li>
                        </ul>
                        <p>Khi ánh xạ, nêu bằng chứng, nguồn log và mức tin cậy; kiểm tra tên/mã kỹ thuật trên tài liệu chính thức. Không suy diễn một technique chỉ từ một sự kiện thiếu ngữ cảnh.</p>`,
                    quiz: {
                        question: "Khác biệt cốt lõi giữa Tactic và Technique là gì?",
                        options: ["Tactic là mục tiêu; Technique là cách thức cụ thể ở mức khái quát để đạt mục tiêu", "Tactic là bản vá; Technique là điểm số", "Hai khái niệm chỉ dùng cho giao diện web"],
                        answer: 0,
                        explanation: "ATT&CK phân biệt mục tiêu của giai đoạn với cách thức thực hiện."
                    }
                },
                {
                    id: "4-2",
                    title: "Đánh giá lỗ hổng, bản vá và quản lý rủi ro",
                    duration: "22 phút",
                    content: `
                        <p class="lesson-lead">Lỗ hổng tiềm ẩn không đồng nghĩa hệ thống đã bị xâm nhập. Đánh giá rủi ro cần xem xét mức độ nghiêm trọng, khả năng bị khai thác, mức phơi nhiễm, giá trị tài sản và tác động kinh doanh.</p>
                        <h2>Quản lý bản vá có kiểm soát</h2>
                        <ol class="step-list"><li>Kiểm kê tài sản, phiên bản và chủ sở hữu.</li><li>Ưu tiên theo bằng chứng, mức phơi nhiễm và tác động.</li><li>Kiểm thử bản vá trong môi trường phù hợp và chuẩn bị phương án khôi phục.</li><li>Triển khai theo lịch được phê duyệt, xác minh kết quả và ghi nhận ngoại lệ.</li></ol>
                        <p>Nếu chưa thể vá ngay, đánh giá biện pháp giảm thiểu tạm thời như giới hạn truy cập, tăng giám sát hoặc phân đoạn. Các lựa chọn rủi ro gồm giảm thiểu, chuyển giao, chấp nhận có phê duyệt hoặc tránh.</p>
                        <div class="lesson-callout"><strong>Khung tham chiếu:</strong> NIST CSF / NIST SP 800-53 và ISO/IEC 27001 giúp tổ chức kiểm soát có hệ thống; cần gắn kiểm soát với rủi ro thực tế.</div>`,
                    quiz: {
                        question: "Máy chủ quan trọng thiếu bản vá nhưng cần kiểm thử trước khi khởi động lại. Cách xử lý hợp lý là gì?",
                        options: ["Bỏ qua vì chưa thấy dấu hiệu xâm nhập", "Đánh giá phơi nhiễm, áp dụng giảm thiểu tạm thời và lên kế hoạch kiểm thử/vá", "Cài bản vá trực tiếp mà không có kế hoạch dự phòng"],
                        answer: 1,
                        explanation: "Cân bằng rủi ro bảo mật với ổn định vận hành bằng biện pháp kiểm soát có kế hoạch."
                    }
                },
                {
                    id: "4-3",
                    title: "Lab: ánh xạ hành vi mô phỏng và xếp hạng rủi ro",
                    duration: "30 phút",
                    content: `
                        <div class="lesson-callout"><strong>Lab phòng thủ:</strong> chỉ phân tích kịch bản giấy/dữ liệu mô phỏng. Không chạy mã độc, khai thác lỗ hổng hoặc thử hành vi trên hệ thống thật.</div>
                        <p class="lesson-lead">Kịch bản giả định ghi nhận tệp đính kèm đáng ngờ, tiến trình không quen thuộc, thay đổi tự khởi động và kết nối ra ngoài chưa được giải thích. Tách từng dấu hiệu thành sự kiện, rồi ghi tactic/technique phù hợp sau khi kiểm tra tài liệu MITRE ATT&amp;CK chính thức.</p>
                        <h2>Bảng ưu tiên rủi ro</h2>
                        <div class="lesson-table-wrap"><table class="lesson-table">
                            <thead><tr><th>Điểm yếu giả định</th><th>Tác động</th><th>Phơi nhiễm</th><th>Hướng xử lý</th></tr></thead>
                            <tbody>
                                <tr><th>Tài khoản quản trị thiếu MFA</th><td>Cao</td><td>Truy cập từ xa được phép</td><td>Giới hạn truy cập, bật MFA theo quy trình</td></tr>
                                <tr><th>Phần mềm chưa cập nhật</th><td>Cao</td><td>Máy chủ nghiệp vụ</td><td>Đánh giá bản vá, kiểm thử và triển khai có kế hoạch</td></tr>
                                <tr><th>Log thiếu trường nguồn</th><td>Trung bình</td><td>Nhiều hệ thống</td><td>Chuẩn hóa thu thập và thời gian</td></tr>
                                <tr><th>Phân đoạn chưa rõ</th><td>Cao</td><td>Luồng người dùng tới máy chủ</td><td>Rà soát luồng, thu hẹp quyền truy cập cần thiết</td></tr>
                            </tbody>
                        </table></div>
                        <p>Chấm điểm dựa trên tác động, khả năng xảy ra và mức phơi nhiễm; ghi lý do, chủ sở hữu, hành động ngay, khắc phục dài hạn và nhóm kiểm soát tham chiếu. Đánh dấu giả định cần xác minh thay vì trình bày như sự thật.</p>`,
                    quiz: {
                        questions: [
                            { question: "Vì sao TTP thường được theo dõi bên cạnh IOC?", options: ["TTP mô tả cách hành động và có thể bền vững hơn một chỉ dấu đơn lẻ", "IOC không bao giờ có giá trị", "TTP tự động sửa mọi lỗ hổng"], answer: 0, explanation: "IOC hữu ích nhưng có thể đổi; TTP giúp tổ chức hành vi và phát hiện." },
                            { question: "Yếu tố nào giúp xếp hạng rủi ro sát thực tế?", options: ["Tác động, khả năng khai thác và mức phơi nhiễm tài sản", "Độ dài tên lỗ hổng", "Màu giao diện công cụ"], answer: 0, explanation: "Rủi ro phụ thuộc bối cảnh tài sản và khả năng xảy ra, không chỉ điểm lý thuyết." },
                            { question: "Khi ánh xạ ATT&CK, cần ghi gì để kết luận có thể kiểm chứng?", options: ["Bằng chứng, nguồn log, mức tin cậy và tham chiếu đã xác minh", "Chỉ ghi suy đoán cá nhân", "Ẩn nguồn dữ liệu"], answer: 0, explanation: "Ánh xạ cần gắn với bằng chứng và nguồn để người khác rà soát." }
                        ]
                    }
                }
            ]
        },
        {
            id: "module-5",
            vietnameseTitle: "Module 5: Giám sát sự cố và vận hành SOC",
            lessons: [
                {
                    id: "5-1",
                    title: "Vòng đời ứng phó sự cố",
                    duration: "20 phút",
                    content: `
                        <p class="lesson-lead">SOC tiếp nhận, sàng lọc, điều tra và phối hợp xử lý cảnh báo. Quy trình rõ ràng giúp đội ngũ hành động nhất quán, bảo toàn bằng chứng và cân nhắc tính liên tục của hoạt động kinh doanh.</p>
                        <ol class="step-list">
                            <li><strong>Preparation:</strong> vai trò, playbook, log, công cụ và diễn tập.</li>
                            <li><strong>Detection &amp; Analysis:</strong> xác minh cảnh báo, đánh giá phạm vi và mức độ.</li>
                            <li><strong>Containment:</strong> giới hạn tác động bằng hành động được ủy quyền.</li>
                            <li><strong>Eradication:</strong> xử lý nguyên nhân và điểm yếu đã xác nhận.</li>
                            <li><strong>Recovery:</strong> khôi phục có kiểm soát, xác minh và giám sát tăng cường.</li>
                            <li><strong>Lessons Learned:</strong> cập nhật phát hiện, quy trình và biện pháp phòng ngừa.</li>
                        </ol>
                        <div class="lesson-callout"><strong>Nguyên tắc:</strong> hành động khẩn cấp cần đúng thẩm quyền; ghi thời gian, người thực hiện, lý do và tác động để bảo toàn khả năng kiểm toán.</div>`,
                    quiz: {
                        question: "Cô lập một máy trạm nghi bị ảnh hưởng để ngăn sự cố lan rộng thuộc giai đoạn nào?",
                        options: ["Preparation", "Containment", "Lessons Learned"],
                        answer: 1,
                        explanation: "Containment giới hạn phạm vi và ngăn sự cố tiếp tục lan rộng."
                    }
                },
                {
                    id: "5-2",
                    title: "Triage, SIEM và tương quan log đa nguồn",
                    duration: "22 phút",
                    content: `
                        <p class="lesson-lead">Mỗi nguồn log kể một phần câu chuyện: xác thực cho biết tài khoản và thời điểm; endpoint cho biết hoạt động trên máy; DNS/firewall cho biết kết nối. SIEM tập trung và tương quan dữ liệu để hỗ trợ điều tra, nhưng cảnh báo vẫn cần con người xác minh.</p>
                        <h2>Triage cảnh báo</h2>
                        <ul><li>Chuẩn hóa múi giờ; ghi nguồn, thiết bị, tài khoản và thời điểm.</li><li>Đối chiếu với lịch thay đổi, hoạt động người dùng và log khác.</li><li>Phân loại: false positive, true positive hoặc cần thêm thông tin.</li><li>Ghi rõ mức tin cậy, phạm vi ảnh hưởng và bước tiếp theo.</li></ul>
                        <p>Timeline giúp trả lời sự kiện bắt đầu khi nào, hệ thống/tài khoản nào liên quan, dấu hiệu nối tiếp ra sao và biện pháp nào đã được thực hiện.</p>`,
                    quiz: {
                        question: "Vì sao nên đối chiếu log xác thực, endpoint và mạng thay vì tin một cảnh báo đơn lẻ?",
                        options: ["Một nguồn riêng lẻ có thể thiếu ngữ cảnh để phân biệt hoạt động hợp lệ và bất thường", "Đối chiếu giúp bỏ qua bước xác minh", "Log mạng tự sửa cấu hình endpoint"],
                        answer: 0,
                        explanation: "Tương quan đa nguồn giúp xác minh giả thuyết và xác định phạm vi."
                    }
                },
                {
                    id: "5-3",
                    title: "Lab: dựng timeline và viết incident report",
                    duration: "32 phút",
                    content: `
                        <div class="lesson-callout"><strong>Dữ liệu mô phỏng:</strong> các dòng sau không đại diện cho hệ thống thật. Có thể phân tích trên giấy tính hoặc bảng tính; giữ nguyên dữ liệu gốc trong bài tập.</div>
                        <div class="lesson-table-wrap"><table class="lesson-table">
                            <thead><tr><th>UTC+7</th><th>Nguồn</th><th>Sự kiện</th></tr></thead>
                            <tbody>
                                <tr><th>08:10</th><td>Identity</td><td>Nhân viên đăng nhập thành công từ thiết bị đã biết.</td></tr>
                                <tr><th>08:18</th><td>Identity</td><td>Nhiều lần đăng nhập thất bại cho một tài khoản; nguồn cần xác minh.</td></tr>
                                <tr><th>08:21</th><td>Endpoint</td><td>Ứng dụng đọc tài liệu khởi chạy tiến trình không quen thuộc.</td></tr>
                                <tr><th>08:25</th><td>Endpoint</td><td>Ghi nhận thay đổi tự khởi động chưa có phiếu thay đổi tương ứng.</td></tr>
                                <tr><th>08:32</th><td>DNS</td><td>Thiết bị truy vấn tên miền chưa có trong danh sách nghiệp vụ.</td></tr>
                                <tr><th>08:35</th><td>Firewall</td><td>Kết nối ra ngoài bị chính sách chặn và tạo cảnh báo.</td></tr>
                                <tr><th>08:42</th><td>Identity</td><td>Tài khoản dịch vụ truy cập máy chủ ngoài khung thay đổi.</td></tr>
                                <tr><th>09:00</th><td>SOC</td><td>Máy trạm được cô lập theo quy trình ứng phó đã phê duyệt.</td></tr>
                            </tbody>
                        </table></div>
                        <ol class="step-list"><li>Sắp xếp các sự kiện thành timeline và ghi múi giờ/nguồn.</li><li>Phân loại từng sự kiện: bình thường, đáng ngờ hay cần xác minh; giải thích vì sao.</li><li>Nêu giả thuyết và bằng chứng còn thiếu; không khẳng định nguyên nhân khi chưa đủ dữ liệu.</li><li>Viết incident summary gồm tác động, timeline, bằng chứng, containment, eradication, recovery và lessons learned.</li></ol>`,
                    quiz: {
                        questions: [
                            { question: "Cảnh báo đăng nhập thất bại nhiều lần sau đó thành công luôn là true positive không?", options: ["Không; cần đối chiếu ngữ cảnh và log liên quan", "Có, trong mọi trường hợp", "Có thể xóa log để xác minh"], answer: 0, explanation: "Một cảnh báo có thể là hoạt động hợp lệ hoặc đáng ngờ; cần triage." },
                            { question: "Containment nên được thực hiện như thế nào?", options: ["Theo thẩm quyền/playbook, ghi lại hành động và cân nhắc tác động nghiệp vụ", "Tự ý tắt mọi hệ thống", "Xóa toàn bộ bằng chứng trước khi báo cáo"], answer: 0, explanation: "Ứng phó có kiểm soát vừa giới hạn rủi ro vừa duy trì khả năng điều tra." },
                            { question: "Timeline sự cố tốt cần điều gì?", options: ["Mốc thời gian, nguồn log, tài khoản/thiết bị và bằng chứng", "Chỉ có suy đoán cuối cùng", "Xóa múi giờ để các nguồn dễ so sánh"], answer: 0, explanation: "Nguồn và thời gian chuẩn hóa giúp kiểm chứng chuỗi sự kiện." }
                        ]
                    }
                }
            ]
        },
        {
            id: "module-6",
            vietnameseTitle: "Module 6: Capstone phân tích và ứng phó sự cố",
            lessons: [
                {
                    id: "6-1",
                    title: "VinaTech Commerce: tổng quan và phạm vi ảnh hưởng",
                    duration: "24 phút",
                    content: `
                        <div class="lesson-callout"><strong>Case study giả lập:</strong> VinaTech Commerce có máy trạm văn phòng, máy chủ ứng dụng, cơ sở dữ liệu và hệ thống danh tính tập trung. Mọi sự kiện dưới đây là dữ liệu tình huống phục vụ học tập.</div>
                        <p class="lesson-lead">SOC nhận chuỗi tín hiệu từ WS-FIN-01 và SRV-APP-01 trong khoảng 08:18–10:05. Có tệp đính kèm đáng ngờ, tiến trình bất thường, thay đổi tự khởi động, đăng nhập dịch vụ ngoài lịch, truy vấn DNS lạ và cảnh báo lưu lượng ra ngoài. Rà soát ban đầu cũng phát hiện quyền dịch vụ rộng, thiếu MFA và bản vá đang chờ.</p>
                        <h2>Giai đoạn 1 — Hồ sơ và mức độ</h2>
                        <ul><li>Liệt kê tài sản, tài khoản, chủ sở hữu và thời gian liên quan.</li><li>Đánh giá Confidentiality, Integrity và Availability; phân biệt tác động đã xác nhận với khả năng cần điều tra.</li><li>Chọn mức độ nghiêm trọng kèm lý do, phạm vi chưa rõ và thông tin cần thu thập.</li></ul>
                        <p>Đừng coi một tín hiệu đơn lẻ là bằng chứng đầy đủ. Mục tiêu là xây dựng giả thuyết có thể kiểm chứng và bảo vệ dữ liệu doanh nghiệp.</p>`,
                    quiz: {
                        question: "Trong capstone, điều gì cần có khi nêu mức độ nghiêm trọng?",
                        options: ["Tác động, tài sản/phạm vi, bằng chứng và phần chưa xác định", "Chỉ một điểm số không giải thích", "Suy đoán về người gây ra sự cố"],
                        answer: 0,
                        explanation: "Mức độ cần dựa trên tác động và bằng chứng, đồng thời nêu rõ điều chưa biết."
                    }
                },
                {
                    id: "6-2",
                    title: "Timeline, ánh xạ ATT&CK và kế hoạch khắc phục",
                    duration: "30 phút",
                    content: `
                        <h2>Dòng thời gian tình huống</h2>
                        <div class="lesson-table-wrap"><table class="lesson-table">
                            <thead><tr><th>Thời gian</th><th>Lớp dữ liệu</th><th>Tín hiệu đã ghi nhận</th><th>Câu hỏi điều tra</th></tr></thead>
                            <tbody>
                                <tr><th>08:18</th><td>Email / Endpoint</td><td>Tệp hóa đơn bất ngờ được mở; tiến trình phát sinh chưa được giải thích.</td><td>Người dùng có xác minh người gửi? Có log endpoint gốc?</td></tr>
                                <tr><th>08:25</th><td>Endpoint / Identity</td><td>Thay đổi tự khởi động và truy cập dữ liệu xác thực bị cảnh báo.</td><td>Thay đổi có được phê duyệt? Tài khoản nào liên quan?</td></tr>
                                <tr><th>08:42</th><td>Network / Identity</td><td>Hoạt động giữa các vùng và phiên dịch vụ bất thường được phát hiện.</td><td>Luồng nào hợp lệ? Quyền tài khoản có vượt mức?</td></tr>
                                <tr><th>09:15</th><td>DNS / Firewall</td><td>Truy vấn tới tên lạ và lưu lượng ra ngoài bị đánh dấu cần điều tra.</td><td>Đích, tiến trình, khối lượng và chính sách nào liên quan?</td></tr>
                                <tr><th>10:05</th><td>Risk review</td><td>Thiếu MFA, quyền cao và bản vá đang chờ được xác nhận.</td><td>Biện pháp giảm thiểu nào khả thi trước khi vá?</td></tr>
                            </tbody>
                        </table></div>
                        <h2>Giai đoạn 2–3 — phân tích và ATT&amp;CK</h2>
                        <p>Nối bằng chứng email, endpoint, DNS/firewall và danh tính theo thời gian. Ánh xạ tactic/technique ở mức phù hợp, trích nguồn log và xác minh mã trên MITRE ATT&amp;CK chính thức. Ghi phần không chắc chắn thay vì ép buộc một kết luận.</p>
                        <h2>Giai đoạn 4–5 — ứng phó và rủi ro</h2>
                        <p>Đề xuất containment theo playbook, bảo toàn bằng chứng, rà soát phạm vi, thu hồi quyền nghi bị lộ qua quy trình được duyệt, xử lý nguyên nhân đã xác nhận và khôi phục từ trạng thái đáng tin cậy. Sau đó xếp hạng MFA, đặc quyền, phân đoạn, bản vá và giám sát theo tác động, phơi nhiễm, chủ sở hữu và thời hạn.</p>`,
                    quiz: {
                        question: "Khi bằng chứng cho thấy một hành vi bất thường nhưng chưa xác nhận phạm vi, báo cáo nên làm gì?",
                        options: ["Nêu bằng chứng và mức tin cậy, ghi phần chưa biết và bước xác minh tiếp theo", "Khẳng định mọi máy chủ đã bị xâm nhập", "Bỏ qua sự kiện vì chưa có kết luận"],
                        answer: 0,
                        explanation: "Báo cáo phân biệt dữ kiện, giả thuyết và khoảng trống điều tra."
                    }
                },
                {
                    id: "6-3",
                    title: "Portfolio report và bài kiểm tra tổng kết",
                    duration: "35 phút",
                    content: `
                        <p class="lesson-lead">Hoàn thiện capstone thành báo cáo Markdown hoặc PDF có thể chia sẻ trong portfolio. Không đưa dữ liệu cá nhân, thông tin xác thực, địa chỉ nội bộ thật hoặc tài liệu mật vào báo cáo.</p>
                        <h2>Cấu trúc báo cáo 6 phần</h2>
                        <ol class="step-list">
                            <li><strong>Executive Summary:</strong> 5–7 câu về sự cố, phạm vi, trạng thái kiểm soát và ba ưu tiên.</li>
                            <li><strong>Incident Overview &amp; CIA Impact:</strong> tài sản, tài khoản và ảnh hưởng bảo mật/toàn vẹn/sẵn sàng.</li>
                            <li><strong>Timeline &amp; Multi-Layer Analysis:</strong> mốc giờ, nguồn log và bằng chứng.</li>
                            <li><strong>MITRE ATT&amp;CK Mapping:</strong> tactic/technique, nguồn phát hiện và mức tin cậy.</li>
                            <li><strong>Incident Response Action Plan:</strong> containment, eradication, recovery và người chịu trách nhiệm.</li>
                            <li><strong>Root Cause &amp; Lessons Learned:</strong> khắc phục 24–72 giờ và 30–90 ngày, kiểm soát tham chiếu, tiêu chí xác minh.</li>
                        </ol>
                        <h2>Tự chấm điểm</h2>
                        <p>Timeline nối được endpoint, mạng và tài khoản; kết luận có bằng chứng; hành động ứng phó tính đến hoạt động nghiệp vụ; phần tóm tắt dễ hiểu với quản lý. Phân biệt giải pháp đã thực hiện với đề xuất tương lai.</p>
                        <div class="lesson-callout"><strong>Hoàn thành:</strong> hoàn tất bài kiểm tra tổng kết, lưu báo cáo và ghi lại ba điểm cần cải thiện sau khi nhận phản hồi.</div>`,
                    quiz: {
                        questions: [
                            { question: "Email giả danh IT yêu cầu nhập thông tin đăng nhập nhằm khai thác yếu tố nào?", options: ["Phishing / social engineering và tâm lý khẩn cấp", "DDoS làm cạn băng thông", "Lỗi giao diện cơ sở dữ liệu"], answer: 0, explanation: "Phishing lợi dụng niềm tin hoặc cảm giác khẩn cấp để dụ người dùng." },
                            { question: "Dịch vụ đặt hàng không truy cập được nhưng dữ liệu chưa bị lộ hay sửa đổi. CIA nào bị ảnh hưởng trực tiếp nhất?", options: ["Confidentiality", "Integrity", "Availability"], answer: 2, explanation: "Khả năng sử dụng dịch vụ đúng lúc là Availability." },
                            { question: "Kết nối TCP nhận RST ngay sau yêu cầu kết nối thường cho biết điều gì?", options: ["Kết nối bị từ chối/đặt lại; cần xem thêm ngữ cảnh", "Cổng chắc chắn mở", "Chứng chỉ web hết hạn"], answer: 0, explanation: "RST không chứng minh có xâm nhập; cần đối chiếu thêm dữ liệu." },
                            { question: "Lợi ích chính của phân đoạn mạng là gì?", options: ["Hạn chế truy cập không cần thiết và thu hẹp phạm vi lan rộng", "Thay mọi mật khẩu bằng một mật khẩu chung", "Loại bỏ mọi bản vá"], answer: 0, explanation: "Phân đoạn kiểm soát luồng giữa các vùng và giảm phạm vi ảnh hưởng." },
                            { question: "Tiến trình lạ xuất hiện trên endpoint. Bước điều tra phù hợp là gì?", options: ["Đối chiếu PID/PPID, đường dẫn, tài khoản và log liên quan", "Xóa nhật ký hệ thống", "Tắt cập nhật bảo mật"], answer: 0, explanation: "Thu thập và đối chiếu bằng chứng trước khi kết luận." },
                            { question: "Tài khoản dịch vụ chỉ cần đọc một thư mục nhưng có quyền quản trị cao nhất vi phạm nguyên tắc nào?", options: ["Defense in Depth", "Least Privilege", "Business Continuity"], answer: 1, explanation: "Quyền cần được giới hạn đúng theo nhiệm vụ." },
                            { question: "Trong MITRE ATT&CK, Tactic và Technique khác nhau thế nào?", options: ["Tactic là mục tiêu; Technique là cách thức để đạt mục tiêu", "Tactic là điểm CVSS; Technique là tên bản vá", "Hai khái niệm chỉ áp dụng cho mạng không dây"], answer: 0, explanation: "Tactic mô tả mục tiêu giai đoạn; Technique mô tả phương thức." },
                            { question: "Yếu tố nào giúp xếp hạng rủi ro lỗ hổng sát thực tế?", options: ["Khả năng khai thác, phơi nhiễm và tác động tài sản", "Số ký tự tên lỗ hổng", "Màu giao diện công cụ"], answer: 0, explanation: "Bối cảnh và tác động giúp ưu tiên đúng hơn một điểm số đơn lẻ." },
                            { question: "Sau containment, bước nào tập trung loại bỏ nguyên nhân đã xác nhận trước recovery?", options: ["Eradication", "Lessons Learned", "Preparation"], answer: 0, explanation: "Eradication xử lý thành phần/nguyên nhân sự cố đã được xác nhận." },
                            { question: "Executive Summary cho quản lý cần ưu tiên điều gì?", options: ["Toàn bộ log thô", "Sự cố, tác động, trạng thái kiểm soát và ưu tiên hành động", "Thuật ngữ viết tắt không giải thích"], answer: 1, explanation: "Tóm tắt cần ngắn gọn, rõ tác động và các quyết định/hành động ưu tiên." }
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
                        <p class="lesson-lead">Video bổ trợ giới thiệu Python, những người có thể học ngôn ngữ này và thời gian học dự kiến. Đây là tài liệu tham khảo thêm bên cạnh khóa học Nhà phân tích an ninh mạng.</p>
                        <video class="lesson-video" controls preload="metadata" playsinline aria-label="Video giới thiệu học Python">
                            <source src="assets/videos/google-data-analytics-python-intro.mp4" type="video/mp4">
                            Trình duyệt của bạn không hỗ trợ phát video MP4.
                        </video>
                        <p class="lesson-video-note">Dùng các nút điều khiển trên video để phát, tạm dừng hoặc điều chỉnh âm lượng. Đây là tài liệu bổ trợ, không phải nội dung chứng chỉ chính thức của IBM.</p>`
                }
            ]
        }
    ]
};
