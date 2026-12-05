const courseCatalog = [
    {
        id: "google-data-analytics",
        title: "Phân tích dữ liệu của Google",
        officialTitle: "Google Data Analytics Professional Certificate",
        provider: "Google",
        mark: "G",
        kind: "Chứng chỉ Chuyên môn",
        rating: "4.8",
        hours: "Dưới 10 giờ mỗi tuần",
        duration: "Hoàn thành trong khoảng 6 tháng",
        level: "Người mới bắt đầu",
        lessons: "9 khóa học",
        theme: "data",
        summary: "Xây dựng kỹ năng phân tích dữ liệu từ nền tảng, thực hành với bảng tính, SQL, Tableau và Python qua các dự án thực tế.",
        skills: ["Làm sạch dữ liệu", "SQL", "Phân tích dữ liệu", "Trực quan hóa dữ liệu", "Python"],
        outcomes: [
            "Thu thập, làm sạch và sắp xếp dữ liệu để trả lời câu hỏi thực tế.",
            "Phân tích dữ liệu bằng bảng tính, SQL và Python.",
            "Trình bày kết quả bằng biểu đồ, bảng điều khiển và nghiên cứu tình huống."
        ],
        description: "Chương trình do Google thiết kế dành cho người muốn bắt đầu sự nghiệp trong lĩnh vực phân tích dữ liệu. Người học thực hành các công cụ và kỹ năng thường dùng trong công việc phân tích."
    },
    {
        id: "google-ai",
        title: "AI của Google",
        officialTitle: "Google AI Professional Certificate",
        provider: "Google",
        mark: "G",
        kind: "Chứng chỉ Chuyên môn",
        rating: "4.7",
        hours: "Học theo lịch trình linh hoạt",
        duration: "Hơn 20 hoạt động thực hành",
        level: "Người mới bắt đầu",
        lessons: "Chương trình thực hành",
        theme: "google-ai",
        summary: "Phát triển năng lực ứng dụng AI vào công việc với các hoạt động thực hành về nghiên cứu, giao tiếp, phân tích dữ liệu và xây dựng ứng dụng.",
        skills: ["AI tạo sinh", "Viết prompt", "Nghiên cứu với AI", "Phân tích dữ liệu", "AI có trách nhiệm"],
        outcomes: [
            "Sử dụng AI để lập kế hoạch, nghiên cứu và tạo nội dung.",
            "Phân tích dữ liệu và tìm xu hướng bằng ngôn ngữ tự nhiên.",
            "Thực hành xây dựng công cụ AI mà không cần viết mã."
        ],
        description: "Chương trình do chuyên gia Google xây dựng để giúp người học áp dụng AI vào nhiều nhiệm vụ công việc. Nội dung gồm các bài thực hành có thể tùy chỉnh theo nhu cầu."
    },
    {
        id: "ibm-data-analyst",
        title: "Nhà phân tích dữ liệu của IBM",
        officialTitle: "IBM Data Analyst Professional Certificate",
        provider: "IBM",
        mark: "IBM",
        kind: "Chứng chỉ Chuyên môn",
        rating: "3.0",
        hours: "Học theo lịch trình linh hoạt",
        duration: "Có thể hoàn thành trong khoảng 4 tháng",
        level: "Người mới bắt đầu",
        lessons: "Chương trình nhiều khóa học",
        theme: "ibm-data",
        summary: "Học Excel, Python, SQL và các công cụ phân tích dữ liệu của IBM qua bài tập thực hành và dự án xây dựng hồ sơ năng lực.",
        skills: ["Excel", "Python", "SQL", "Pandas", "Bảng điều khiển dữ liệu"],
        outcomes: [
            "Chuẩn bị, làm sạch và phân tích dữ liệu bằng Excel và Python.",
            "Truy vấn dữ liệu với SQL và trực quan hóa kết quả.",
            "Tạo các dự án thực tế để thể hiện kỹ năng phân tích."
        ],
        description: "Chương trình nền tảng của IBM dành cho người muốn phát triển kỹ năng phân tích dữ liệu. Nội dung kết hợp công cụ phổ biến, phòng thực hành và các tình huống gần với công việc."
    },
    {
        id: "google-ai-for-healthcare-professionals",
        title: "Google AI dành cho chuyên gia chăm sóc sức khỏe",
        officialTitle: "Google AI for Healthcare Professionals Specialization",
        provider: "Google",
        mark: "G",
        kind: "Chuyên ngành",
        rating: "4.7",
        hours: "Dưới 5 giờ",
        duration: "Học theo tốc độ của bạn",
        level: "Dành cho chuyên gia chăm sóc sức khỏe",
        lessons: "Chương trình ngắn, thực hành",
        theme: "healthcare",
        summary: "Tìm hiểu cách sử dụng AI có trách nhiệm trong chăm sóc sức khỏe, hỗ trợ giao tiếp với bệnh nhân và giảm bớt công việc hành chính.",
        skills: ["AI có trách nhiệm", "Bảo vệ quyền riêng tư", "Giao tiếp với bệnh nhân", "Nghiên cứu y khoa"],
        outcomes: [
            "Đánh giá nhiệm vụ phù hợp để AI hỗ trợ và kiểm tra kết quả bằng chuyên môn lâm sàng.",
            "Diễn giải thông tin y khoa theo cách dễ hiểu với bệnh nhân.",
            "Ứng dụng AI vào tổng hợp nghiên cứu và công việc hành chính."
        ],
        description: "Chương trình tự học do Google xây dựng cùng các chuyên gia lâm sàng, tập trung vào ứng dụng AI an toàn, quyền riêng tư và phán đoán chuyên môn."
    },
    {
        id: "ibm-enterprise-ai-transformation-and-consulting",
        title: "Tư vấn và chuyển đổi AI doanh nghiệp của IBM",
        officialTitle: "IBM Enterprise AI Transformation and Consulting Professional Certificate",
        provider: "IBM",
        mark: "IBM",
        kind: "Chứng chỉ Chuyên môn",
        rating: "4.6",
        hours: "Học theo lịch trình linh hoạt",
        duration: "7 khóa học, bao gồm dự án tổng kết",
        level: "Người mới bắt đầu",
        lessons: "7 khóa học",
        theme: "enterprise-ai",
        summary: "Học cách đánh giá cơ hội AI, mức độ sẵn sàng của tổ chức, xây dựng lộ trình chuyển đổi và trình bày đề xuất với lãnh đạo.",
        skills: ["Chiến lược AI", "Quản trị AI", "Phân tích ROI", "Quản lý rủi ro", "Tư vấn doanh nghiệp"],
        outcomes: [
            "Xếp hạng các trường hợp sử dụng AI theo giá trị và mức độ sẵn sàng.",
            "Xây dựng lộ trình chuyển đổi, kế hoạch đầu tư và luận cứ ROI.",
            "Chuẩn bị đề xuất chiến lược AI và kế hoạch quản trị rủi ro."
        ],
        description: "Chứng chỉ IBM dành cho người muốn tư vấn và dẫn dắt việc ứng dụng AI trong doanh nghiệp, không yêu cầu kinh nghiệm lập trình trước đó."
    },
    {
        id: "microsoft-excel-for-beginners",
        title: "Microsoft Excel cho người mới bắt đầu",
        officialTitle: "Microsoft Excel for Beginners Professional Certificate",
        provider: "Microsoft",
        mark: "▦",
        kind: "Chứng chỉ Chuyên môn",
        rating: "4.7",
        hours: "Học theo lịch trình linh hoạt",
        duration: "Học từ nền tảng đến phân tích dữ liệu",
        level: "Người mới bắt đầu",
        lessons: "Chương trình thực hành",
        theme: "excel",
        summary: "Phát triển kỹ năng Excel từ công thức, bảng và biểu đồ đến PivotTable, Power Query, mô hình dữ liệu và phân tích có AI hỗ trợ.",
        skills: ["Công thức Excel", "PivotTable", "Power Query", "Bảng điều khiển", "Phân tích dữ liệu"],
        outcomes: [
            "Sắp xếp, định dạng và tính toán dữ liệu bằng các hàm Excel.",
            "Tạo báo cáo tương tác với PivotTable và biểu đồ.",
            "Làm sạch dữ liệu và xây dựng workbook hoàn chỉnh cho tình huống thực tế."
        ],
        description: "Chứng chỉ Microsoft dành cho người mới bắt đầu, tập trung vào kỹ năng bảng tính sử dụng trong môi trường làm việc và các dự án thực hành."
    },
    {
        id: "generative-ai-for-growth-marketing",
        title: "AI tạo sinh cho tiếp thị tăng trưởng",
        officialTitle: "Generative AI for Growth Marketing Specialization",
        provider: "Nhiều giảng viên",
        mark: "AI",
        kind: "Chuyên ngành",
        rating: "4.7",
        hours: "Học theo tốc độ của bạn",
        duration: "Khoảng 24 giờ học",
        level: "Người mới bắt đầu",
        lessons: "6 học phần • 18 bài học",
        theme: "growth-marketing",
        summary: "Ứng dụng AI tạo sinh để xây dựng chiến lược tăng trưởng, tạo nội dung, tự động hóa quy trình và tối ưu chiến dịch tiếp thị.",
        skills: ["AI tạo sinh", "Tiếp thị tăng trưởng", "Prompt engineering", "Tự động hóa", "Phân tích chiến dịch"],
        outcomes: [
            "Tạo nội dung và hình ảnh cho chiến dịch bằng AI.",
            "Thiết kế chiến lược tiếp thị theo hành trình khách hàng.",
            "Thực hành xây dựng chiến dịch tăng trưởng có AI hỗ trợ."
        ],
        description: "Chuyên ngành nhập môn dành cho người làm tiếp thị, doanh nhân và chuyên gia muốn thực hành các công cụ AI trong chiến dịch tăng trưởng."
    },
    {
        id: "generative-ai-strategic-leader",
        title: "AI tạo sinh dành cho lãnh đạo chiến lược",
        officialTitle: "Generative AI for Strategic Leaders Specialization",
        provider: "Vanderbilt University",
        mark: "V",
        kind: "Chuyên ngành",
        rating: "4.8",
        hours: "Học theo lịch trình linh hoạt",
        duration: "Chương trình thực hành",
        level: "Dành cho lãnh đạo và quản lý",
        lessons: "Chuyên ngành",
        theme: "strategic-ai",
        summary: "Khám phá cách lãnh đạo ứng dụng AI tạo sinh, nghiên cứu chuyên sâu và hệ thống AI dạng tác tử để hỗ trợ quyết định chiến lược.",
        skills: ["Chiến lược AI", "Prompt engineering", "Nghiên cứu chuyên sâu", "AI tác tử", "Ra quyết định"],
        outcomes: [
            "Sử dụng công cụ nghiên cứu AI để phân tích thị trường và cạnh tranh.",
            "Tổ chức quy trình nghiên cứu chiến lược có AI hỗ trợ.",
            "Đánh giá cách thiết kế và triển khai AI trong tổ chức."
        ],
        description: "Chuyên ngành dành cho lãnh đạo và người ra quyết định muốn hiểu và ứng dụng AI tạo sinh vào phân tích, nghiên cứu và chiến lược tổ chức."
    },
    {
        id: "google-cloud-ai-agents-foundations-enterprise-scale",
        title: "Tác tử AI trên Google Cloud: từ nền tảng đến quy mô doanh nghiệp",
        officialTitle: "Google Cloud AI Agents: Foundations to Enterprise Scale",
        provider: "Google Cloud",
        mark: "☁",
        kind: "Chứng chỉ Chuyên môn",
        rating: "4.7",
        hours: "Học theo lịch trình linh hoạt",
        duration: "Lộ trình thực hành chuyên sâu",
        level: "Trung cấp",
        lessons: "Hoạt động thực hành và bài kiểm tra",
        theme: "cloud-agents",
        summary: "Thiết kế, xây dựng và triển khai tác tử AI với Gemini Enterprise, MCP, Vertex AI Agent Engine và Cloud Run.",
        skills: ["Google Cloud", "Tác tử AI", "Gemini", "Vertex AI", "Python"],
        outcomes: [
            "Xây dựng tác tử AI bằng Python và cấu hình YAML.",
            "Quản lý công cụ, bộ nhớ và trạng thái cho hệ thống đa tác tử.",
            "Triển khai tác tử lên môi trường mở rộng và áp dụng cơ chế giám sát phù hợp."
        ],
        description: "Lộ trình thực hành trên Google Cloud hướng dẫn từ kiến trúc tác tử AI nền tảng đến triển khai các hệ thống có thể vận hành ở quy mô doanh nghiệp."
    },
    {
        id: "university-michigan-python-everybody",
        title: "Lập trình Python cho mọi người",
        officialTitle: "Python for Everybody Specialization",
        provider: "University of Michigan",
        mark: "M",
        kind: "Chuyên ngành",
        rating: "4.8",
        hours: "Học theo lịch trình linh hoạt",
        duration: "Có thể hoàn thành trong khoảng 2 tháng",
        level: "Người mới bắt đầu",
        lessons: "5 khóa học",
        theme: "python",
        summary: "Học những kiến thức nền tảng về lập trình Python, cấu trúc dữ liệu, truy cập web và cơ sở dữ liệu qua bài tập thực hành.",
        skills: ["Python", "Cấu trúc dữ liệu", "Truy cập web", "SQL", "Xử lý dữ liệu"],
        outcomes: [
            "Viết chương trình Python để xử lý dữ liệu và tự động hóa các tác vụ cơ bản.",
            "Làm việc với cấu trúc dữ liệu, tệp và dữ liệu từ web.",
            "Lưu trữ và truy vấn dữ liệu bằng SQL."
        ],
        description: "Chuyên ngành nhập môn giúp người học xây dựng nền tảng lập trình Python thông qua các bài tập có hướng dẫn và ví dụ thực tế."
    },
    {
        id: "google-project-management",
        title: "Quản lý dự án của Google",
        officialTitle: "Google Project Management Professional Certificate",
        provider: "Google",
        mark: "G",
        kind: "Chứng chỉ Chuyên môn",
        rating: "4.8",
        hours: "Dưới 10 giờ mỗi tuần",
        duration: "Có thể hoàn thành trong khoảng 6 tháng",
        level: "Người mới bắt đầu",
        lessons: "6 khóa học",
        theme: "project-management",
        summary: "Tìm hiểu cách lập kế hoạch dự án, phối hợp nhóm, quản lý rủi ro và áp dụng phương pháp Agile trong công việc.",
        skills: ["Lập kế hoạch dự án", "Agile", "Quản lý rủi ro", "Giao tiếp nhóm", "Theo dõi tiến độ"],
        outcomes: [
            "Xây dựng mục tiêu, kế hoạch và tài liệu khởi động dự án.",
            "Theo dõi tiến độ, ngân sách, rủi ro và trao đổi với các bên liên quan.",
            "Áp dụng nguyên tắc Agile để hỗ trợ nhóm làm việc linh hoạt."
        ],
        description: "Chứng chỉ nền tảng dành cho người muốn học các quy trình, công cụ và kỹ năng cần thiết để điều phối dự án."
    },
    {
        id: "ibm-cybersecurity-analyst",
        title: "Nhà phân tích an ninh mạng của IBM",
        officialTitle: "IBM Cybersecurity Analyst Professional Certificate",
        provider: "IBM",
        mark: "IBM",
        kind: "Chứng chỉ Chuyên môn",
        rating: "4.6",
        hours: "Dưới 10 giờ mỗi tuần",
        duration: "Có thể hoàn thành trong khoảng 4 tháng",
        level: "Người mới bắt đầu",
        lessons: "6 học phần • 18 bài học",
        theme: "cybersecurity",
        summary: "Phát triển kỹ năng bảo mật mạng, phân tích mối đe dọa, ứng phó sự cố và sử dụng công cụ an ninh trong phòng lab.",
        skills: ["An ninh mạng", "Phân tích mối đe dọa", "Linux", "Ứng phó sự cố", "Bảo mật hệ thống"],
        outcomes: [
            "Nhận diện các rủi ro và dấu hiệu của sự cố an ninh.",
            "Sử dụng công cụ và quy trình cơ bản để điều tra mối đe dọa.",
            "Thực hành các bước ứng phó và báo cáo sự cố bảo mật."
        ],
        description: "Chương trình nhập môn kết hợp kiến thức an ninh mạng với các hoạt động thực hành và tình huống mô phỏng."
    },
    {
        id: "meta-front-end-developer",
        title: "Nhà phát triển giao diện người dùng Meta",
        officialTitle: "Meta Front-End Developer Professional Certificate",
        provider: "Meta",
        mark: "M",
        kind: "Chứng chỉ Chuyên môn",
        rating: "4.7",
        hours: "Dưới 10 giờ mỗi tuần",
        duration: "Có thể hoàn thành trong khoảng 7 tháng",
        level: "Người mới bắt đầu",
        lessons: "9 học phần • 16 bài học",
        theme: "frontend",
        summary: "Học HTML, CSS, JavaScript và React để xây dựng giao diện web tương tác, đồng thời thực hành kiểm soát phiên bản và quy trình phát triển.",
        skills: ["HTML", "CSS", "JavaScript", "React", "Git"],
        outcomes: [
            "Tạo cấu trúc và giao diện web thích ứng bằng HTML và CSS.",
            "Viết JavaScript để bổ sung tương tác cho trang web.",
            "Xây dựng giao diện thành phần với React và quản lý mã nguồn."
        ],
        description: "Chứng chỉ thực hành dành cho người muốn bắt đầu phát triển giao diện web và xây dựng các dự án đưa vào hồ sơ năng lực."
    },
    {
        id: "google-ux-design",
        title: "Thiết kế trải nghiệm người dùng của Google",
        officialTitle: "Google UX Design Professional Certificate",
        provider: "Google",
        mark: "G",
        kind: "Chứng chỉ Chuyên môn",
        rating: "4.8",
        hours: "Dưới 10 giờ mỗi tuần",
        duration: "Có thể hoàn thành trong khoảng 6 tháng",
        level: "Người mới bắt đầu",
        lessons: "7 khóa học",
        theme: "ux-design",
        summary: "Thực hành nghiên cứu người dùng, xây dựng wireframe, tạo nguyên mẫu và kiểm thử thiết kế cho sản phẩm số.",
        skills: ["Nghiên cứu người dùng", "Wireframe", "Nguyên mẫu", "Kiểm thử khả dụng", "Thiết kế UX"],
        outcomes: [
            "Xác định vấn đề và nhu cầu của người dùng qua nghiên cứu.",
            "Tạo wireframe và nguyên mẫu cho ứng dụng hoặc trang web.",
            "Kiểm thử thiết kế, tổng hợp phản hồi và cải thiện trải nghiệm."
        ],
        description: "Chương trình hướng dẫn quy trình thiết kế UX từ nghiên cứu đến nguyên mẫu và kiểm thử thông qua các dự án thực hành."
    },
    {
        id: "google-it-support",
        title: "Hỗ trợ CNTT của Google",
        officialTitle: "Google IT Support Professional Certificate",
        provider: "Google",
        mark: "G",
        kind: "Chứng chỉ Chuyên môn",
        rating: "4.8",
        hours: "Dưới 10 giờ mỗi tuần",
        duration: "Có thể hoàn thành trong khoảng 6 tháng",
        level: "Người mới bắt đầu",
        lessons: "5 khóa học",
        theme: "it-support",
        summary: "Tìm hiểu hỗ trợ kỹ thuật, hệ điều hành, mạng máy tính, quản trị hệ thống và bảo mật thông tin ở cấp độ nền tảng.",
        skills: ["Hỗ trợ kỹ thuật", "Mạng máy tính", "Linux", "Hệ điều hành", "Bảo mật CNTT"],
        outcomes: [
            "Giải quyết các vấn đề phần cứng, phần mềm và hệ điều hành thông dụng.",
            "Nắm kiến thức nền tảng về mạng và quản trị hệ thống.",
            "Áp dụng các nguyên tắc bảo mật trong hỗ trợ người dùng."
        ],
        description: "Chứng chỉ nhập môn giúp người học làm quen với những kiến thức và quy trình thường gặp trong công việc hỗ trợ CNTT."
    },
    {
        id: "machine-learning-specialization",
        title: "Chuyên ngành Học máy",
        officialTitle: "Machine Learning Specialization",
        provider: "DeepLearning.AI và Stanford Online",
        mark: "ML",
        kind: "Chuyên ngành",
        rating: "4.9",
        hours: "Dưới 10 giờ mỗi tuần",
        duration: "Có thể hoàn thành trong khoảng 3 tháng",
        level: "Trình độ cơ bản đến trung cấp",
        lessons: "3 khóa học",
        theme: "machine-learning",
        summary: "Khám phá các mô hình học máy có giám sát, mạng nơ-ron và phương pháp học không giám sát qua bài tập lập trình.",
        skills: ["Học máy", "Python", "Mạng nơ-ron", "Hồi quy", "Phân cụm"],
        outcomes: [
            "Huấn luyện mô hình hồi quy và phân loại cho dữ liệu thực tế.",
            "Xây dựng mạng nơ-ron và đánh giá hiệu quả mô hình.",
            "Khám phá thuật toán phân cụm và hệ thống gợi ý."
        ],
        description: "Chuyên ngành giới thiệu các khái niệm học máy cốt lõi, kết hợp giải thích trực quan với bài tập lập trình có hướng dẫn."
    },
    {
        id: "google-cloud-generative-ai-introduction",
        title: "Nhập môn AI tạo sinh",
        officialTitle: "Introduction to Generative AI",
        provider: "Google Cloud",
        mark: "☁",
        kind: "Khóa học",
        rating: "4.7",
        hours: "Khoảng 1 giờ",
        duration: "Khóa học ngắn",
        level: "Người mới bắt đầu",
        lessons: "Bài học ngắn và câu hỏi kiểm tra",
        theme: "generative-ai-intro",
        summary: "Làm quen với mô hình tạo sinh, cách thức hoạt động, ứng dụng phổ biến và những nguyên tắc sử dụng AI có trách nhiệm.",
        skills: ["AI tạo sinh", "Mô hình ngôn ngữ", "Ứng dụng AI", "AI có trách nhiệm"],
        outcomes: [
            "Giải thích các khái niệm cơ bản về AI tạo sinh.",
            "Nhận biết một số ứng dụng thực tiễn của mô hình tạo sinh.",
            "Hiểu các cân nhắc cơ bản về chất lượng và sử dụng AI có trách nhiệm."
        ],
        description: "Khóa học ngắn giúp người mới làm quen với AI tạo sinh và các khái niệm nền tảng trước khi tìm hiểu sâu hơn."
    },
    {
        id: "yale-financial-markets",
        title: "Thị trường tài chính",
        officialTitle: "Financial Markets",
        provider: "Yale University",
        mark: "Y",
        kind: "Khóa học",
        rating: "4.8",
        hours: "Học theo lịch trình linh hoạt",
        duration: "Chương trình tự học",
        level: "Người mới bắt đầu",
        lessons: "Nhiều chủ đề về tài chính",
        theme: "finance",
        summary: "Tìm hiểu các nguyên tắc của thị trường tài chính, quản lý rủi ro, hành vi nhà đầu tư và vai trò của các tổ chức tài chính.",
        skills: ["Thị trường tài chính", "Quản lý rủi ro", "Đầu tư", "Tổ chức tài chính"],
        outcomes: [
            "Mô tả vai trò của thị trường và các tổ chức tài chính.",
            "Nhận diện cách đa dạng hóa và quản lý rủi ro.",
            "Phân tích một số nguyên tắc cơ bản trong quyết định đầu tư."
        ],
        description: "Khóa học giới thiệu các khái niệm tài chính và cách thị trường hỗ trợ cá nhân, doanh nghiệp và xã hội quản lý rủi ro."
    }
];

const catalogGroups = [
    { title: "Phổ biến nhất", courseIds: ["google-data-analytics", "google-ai", "ibm-data-analyst"] },
    { title: "Khóa học mới", courseIds: ["google-ai-for-healthcare-professionals", "ibm-enterprise-ai-transformation-and-consulting", "microsoft-excel-for-beginners"] },
    { title: "Khóa học AI thịnh hành", courseIds: ["generative-ai-for-growth-marketing", "generative-ai-strategic-leader", "google-cloud-ai-agents-foundations-enterprise-scale"] },
    { title: "Khóa học công nghệ", courseIds: ["university-michigan-python-everybody", "ibm-cybersecurity-analyst", "meta-front-end-developer"] },
    { title: "Phát triển nghề nghiệp", courseIds: ["google-project-management", "google-ux-design", "google-it-support"] },
    { title: "AI và kinh doanh", courseIds: ["machine-learning-specialization", "google-cloud-generative-ai-introduction", "yale-financial-markets"] }
];

function courseCard(course) {
    return `
        <a class="catalog-card" href="course.html?id=${encodeURIComponent(course.id)}" aria-label="Xem khóa học ${course.title}">
            <span class="catalog-art catalog-art-${course.theme}" aria-hidden="true"><span>${course.mark}</span></span>
            <span class="catalog-card-copy">
                <span class="catalog-provider"><b class="provider-mark provider-${course.theme}">${course.mark}</b>${course.provider}</span>
                <strong class="catalog-course-title">${course.title}</strong>
                <span class="catalog-meta">${course.kind}<span aria-hidden="true"> · </span><span class="catalog-rating"><i class="fa-solid fa-star"></i> ${course.rating}</span></span>
            </span>
            <i class="fa-solid fa-arrow-right catalog-arrow" aria-hidden="true"></i>
        </a>`;
}

const catalog = document.querySelector("#course-catalog");
if (catalog) {
    catalog.innerHTML = catalogGroups.map((group) => `
        <section class="catalog-column" aria-label="${group.title}">
            <h3 class="catalog-heading">${group.title}<i class="fa-solid fa-arrow-right" aria-hidden="true"></i></h3>
            ${group.courseIds.map((id) => courseCard(courseCatalog.find((course) => course.id === id))).join("")}
        </section>
    `).join("");
}

const courseDetail = document.querySelector("#course-detail");
if (courseDetail) {
    const course = courseCatalog.find((item) => item.id === new URLSearchParams(location.search).get("id"));
    if (!course) {
        document.title = "Không tìm thấy khóa học | Coursera";
        courseDetail.innerHTML = `
            <section class="course-not-found">
                <h1>Không tìm thấy khóa học</h1>
                <p>Khóa học này không có trong danh mục hiện tại.</p>
                <a class="course-primary-button" href="index.html#courses">Quay lại danh sách khóa học</a>
            </section>`;
    } else {
        document.title = `${course.title} | Coursera`;
        const skills = course.skills.map((skill) => `<li>${skill}</li>`).join("");
        const outcomes = course.outcomes.map((outcome) => `<li>${outcome}</li>`).join("");
        const learningPages = {
            "google-data-analytics": "learn.html",
            "google-ai": "learn-ai.html",
            "ibm-data-analyst": "learn-ibm.html",
            "google-ai-for-healthcare-professionals": "learn-healthcare.html",
            "ibm-enterprise-ai-transformation-and-consulting": "learn-ibm-enterprise-ai.html",
            "microsoft-excel-for-beginners": "learn-excel.html",
            "generative-ai-for-growth-marketing": "learn-growth-marketing.html",
            "university-michigan-python-everybody": "learn-python.html",
            "ibm-cybersecurity-analyst": "learn-cybersecurity.html",
            "meta-front-end-developer": "learn-meta-frontend.html"
        };
        const learningPage = learningPages[course.id];
        const learnAction = learningPage
            ? `<a class="course-primary-button" href="${learningPage}?course=${encodeURIComponent(course.id)}">Bắt đầu học chứng chỉ</a>
               <p class="course-enroll-note">Mở lộ trình học trực tuyến với bài học và câu hỏi thực hành.</p>`
            : `<button class="course-primary-button" type="button" data-auth-open="register">Đăng ký miễn phí</button>
               <p class="course-enroll-note">Tạo tài khoản để bắt đầu hành trình học tập của bạn.</p>`;
        courseDetail.innerHTML = `
            <nav class="course-breadcrumb" aria-label="Đường dẫn">
                <a href="index.html">Trang chủ</a><i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
                <a href="index.html#courses">Khóa học</a><i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
                <span>${course.provider}</span>
            </nav>
            <div class="course-detail-layout">
                <article class="course-overview">
                    <div class="course-provider-line"><span class="provider-mark provider-${course.theme}">${course.mark}</span>${course.provider}</div>
                    <p class="course-eyebrow">${course.kind}</p>
                    <h1>${course.title}</h1>
                    <p class="course-official-title">${course.officialTitle}</p>
                    <p class="course-summary">${course.summary}</p>
                    <div class="course-rating"><i class="fa-solid fa-star" aria-hidden="true"></i><strong>${course.rating}</strong><span>Đánh giá khóa học</span></div>
                    <div class="course-provider-credit">Được phát triển bởi <strong>${course.provider}</strong></div>
                    <div class="course-highlights">
                        <div><i class="fa-regular fa-clock" aria-hidden="true"></i><span><strong>${course.duration}</strong><small>Thời lượng học</small></span></div>
                        <div><i class="fa-solid fa-signal" aria-hidden="true"></i><span><strong>${course.level}</strong><small>Cấp độ</small></span></div>
                        <div><i class="fa-solid fa-book-open" aria-hidden="true"></i><span><strong>${course.lessons}</strong><small>Nội dung học</small></span></div>
                    </div>
                    <section class="course-description">
                        <h2>Giới thiệu khóa học</h2>
                        <p>${course.description}</p>
                    </section>
                    <section class="course-skills">
                        <h2>Kỹ năng bạn sẽ phát triển</h2>
                        <ul>${skills}</ul>
                    </section>
                    <section class="course-outcomes">
                        <h2>Bạn sẽ học được gì</h2>
                        <ul>${outcomes}</ul>
                    </section>
                </article>
                <aside class="course-enroll-card" aria-label="Thông tin đăng ký khóa học">
                    <div class="course-enroll-art catalog-art-${course.theme}" aria-hidden="true"><span>${course.mark}</span></div>
                    <p class="course-enroll-type">${course.kind}</p>
                    <h2>${course.title}</h2>
                    <p>Học trực tuyến theo lịch trình linh hoạt.</p>
                    ${learnAction}
                    <hr>
                    <div class="course-enroll-facts">
                        <span><i class="fa-regular fa-clock" aria-hidden="true"></i>${course.hours}</span>
                        <span><i class="fa-solid fa-signal" aria-hidden="true"></i>${course.level}</span>
                        <span><i class="fa-solid fa-award" aria-hidden="true"></i>${course.kind}</span>
                    </div>
                </aside>
            </div>`;
    }
}
