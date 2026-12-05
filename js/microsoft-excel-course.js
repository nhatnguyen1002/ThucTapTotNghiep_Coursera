const microsoftExcelCourse = [
    {
        id: "week-1",
        vietnameseTitle: "Tuần 1: Giao diện và nhập liệu thông minh",
        lessons: [
            {
                id: "1-1",
                title: "Làm quen với Workbook, Worksheet và Ribbon",
                duration: "12 phút",
                content: `
                    <p class="lesson-lead">Excel tổ chức công việc theo ô, hàng và cột. Nắm được cấu trúc này giúp bạn nhập liệu có trật tự, tìm đúng công cụ và xây dựng bảng tính người khác có thể đọc được.</p>
                    <h2>Các thành phần cần biết</h2>
                    <ul>
                        <li><strong>Workbook:</strong> toàn bộ tệp Excel, thường có phần mở rộng .xlsx.</li>
                        <li><strong>Worksheet:</strong> từng trang tính bên trong workbook; mỗi trang có các hàng được đánh số, cột được đặt tên chữ cái và các ô giao nhau như A1.</li>
                        <li><strong>Ribbon:</strong> thanh công cụ chia thành các tab như Home, Insert, Formulas và Data.</li>
                        <li><strong>Formula Bar:</strong> hiển thị và cho phép sửa giá trị hoặc công thức của ô đang chọn.</li>
                        <li><strong>Name Box:</strong> hiển thị địa chỉ ô hiện tại, ví dụ A1; có thể nhập địa chỉ để di chuyển nhanh.</li>
                    </ul>
                    <h2>Thực hành đầu tiên</h2>
                    <ol class="step-list"><li>Tạo một workbook mới và đổi tên Sheet1 thành <strong>Chi tiêu</strong>.</li><li>Nhập các tiêu đề Ngày, Danh mục, Mô tả, Số tiền vào hàng đầu tiên.</li><li>Chọn một ô đã nhập và quan sát địa chỉ trong Name Box, nội dung trong Formula Bar.</li><li>Lưu tệp với tên <strong>Quan-ly-chi-tieu.xlsx</strong>.</li></ol>
                    <div class="lesson-callout"><strong>Mẹo tổ chức:</strong> Mỗi cột nên chứa một loại thông tin, hàng đầu tiên dùng làm tên cột, tránh gộp ô trong vùng dữ liệu sẽ dùng để sắp xếp hoặc phân tích.</div>`,
                quiz: {
                    question: "Một tệp Excel có thể chứa nhiều thành phần nào?",
                    options: ["Workbook chứa nhiều Worksheet", "Formula Bar chứa nhiều workbook", "Ribbon chứa nhiều tệp"],
                    answer: 0,
                    explanation: "Workbook là tệp làm việc; bên trong có thể có nhiều worksheet."
                }
            },
            {
                id: "1-2",
                title: "Nhập dữ liệu và định dạng ô đúng cách",
                duration: "14 phút",
                content: `
                    <p class="lesson-lead">Định dạng làm dữ liệu dễ đọc hơn, nhưng cần phân biệt cách hiển thị với giá trị thực tế. Một con số trông giống tiền tệ vẫn cần được Excel nhận diện là số thì mới tính toán được.</p>
                    <h2>Nhận biết kiểu dữ liệu</h2>
                    <ul><li>Văn bản thường căn trái; số và ngày tháng thường căn phải theo thiết lập mặc định.</li><li>Nếu số bị căn trái hoặc công thức không tính, kiểm tra xem ô có đang ở dạng Text hay chứa dấu nháy đơn/khoảng trắng thừa không.</li><li>Nhập dữ liệu cùng một cột theo một quy tắc thống nhất; ngày tháng nên dùng một định dạng rõ ràng.</li></ul>
                    <h2>Định dạng bằng Format Cells</h2>
                    <p>Chọn vùng dữ liệu rồi nhấn <kbd>Ctrl</kbd> + <kbd>1</kbd> để mở Format Cells. Chọn Number, Currency, Percentage hoặc Date phù hợp; điều chỉnh số chữ số thập phân, căn lề và đường viền khi cần.</p>
                    <ol class="step-list"><li>Trong bảng chi tiêu, nhập số tiền dưới dạng số, không gõ thêm chữ “đồng” vào cùng ô.</li><li>Chọn cột Số tiền, mở Format Cells và chọn định dạng Currency hoặc Number có dấu phân cách hàng nghìn.</li><li>In đậm hàng tiêu đề và áp dụng đường viền vừa đủ để phân biệt dữ liệu.</li></ol>
                    <div class="lesson-callout"><strong>Quy tắc:</strong> Lưu giá trị thuần trong ô; dùng định dạng ô để quyết định cách trình bày. Điều này giúp tổng, lọc và sắp xếp hoạt động chính xác.</div>`,
                quiz: {
                    question: "Cách nào phù hợp để hiển thị số tiền mà vẫn giữ dữ liệu có thể tính toán?",
                    options: ["Nhập số thuần rồi dùng định dạng tiền tệ cho ô", "Gõ cả số và chữ “đồng” trong mọi ô", "Chuyển toàn bộ cột thành văn bản"],
                    answer: 0,
                    explanation: "Định dạng Currency thay đổi cách hiển thị mà vẫn giữ giá trị số."
                }
            },
            {
                id: "1-3",
                title: "Điền nhanh với AutoFill và Flash Fill",
                duration: "12 phút",
                content: `
                    <p class="lesson-lead">AutoFill lặp lại giá trị hoặc tiếp tục một chuỗi; Flash Fill nhận biết mẫu văn bản bạn làm mẫu. Hai công cụ giảm thao tác lặp nhưng kết quả vẫn cần được kiểm tra.</p>
                    <h2>AutoFill</h2>
                    <p>Nhập Tháng 1 rồi kéo nút vuông ở góc dưới bên phải ô để tiếp tục chuỗi. Với số, nhập hai giá trị đầu như 1 và 2 rồi chọn cả hai trước khi kéo để Excel nhận biết bước tăng.</p>
                    <h2>Flash Fill</h2>
                    <p>Nếu cột A chứa họ tên đầy đủ, nhập họ của dòng đầu tiên vào cột B, sau đó nhấn <kbd>Ctrl</kbd> + <kbd>E</kbd>. Flash Fill sẽ suy ra mẫu và điền các dòng còn lại. Có thể dùng cách này để tách/gộp văn bản theo mẫu.</p>
                    <ol class="step-list"><li>Tạo vài dòng ngày và danh mục trong bảng chi tiêu bằng AutoFill.</li><li>Thử tách tên từ một danh sách họ tên giả lập bằng Flash Fill.</li><li>Đọc lại các kết quả có tên ghép, dấu tiếng Việt hoặc mẫu ngoại lệ; sửa những dòng chưa đúng.</li></ol>
                    <div class="lesson-callout"><strong>Lưu ý:</strong> Flash Fill tạo ra giá trị tĩnh, không phải công thức tự cập nhật khi dữ liệu nguồn thay đổi.</div>`,
                quiz: {
                    question: "Phím tắt nào trong giáo trình dùng để kích hoạt Flash Fill?",
                    options: ["Ctrl + E", "Ctrl + 1", "Ctrl + Shift + L"],
                    answer: 0,
                    explanation: "Ctrl + E gọi Flash Fill trong Excel."
                }
            },
            {
                id: "1-4",
                title: "Cố định tiêu đề và thực hành bảng chi tiêu",
                duration: "18 phút",
                content: `
                    <p class="lesson-lead">Khi cuộn trong bảng dài, Freeze Panes giữ lại tiêu đề để bạn biết mình đang xem cột nào. Bài thực hành tuần 1 kết hợp bố cục bảng, định dạng và các thao tác cơ bản.</p>
                    <h2>Freeze Top Row</h2>
                    <p>Mở tab View, chọn Freeze Panes rồi chọn Freeze Top Row để giữ hàng đầu tiên luôn hiển thị. Nếu cần cố định cả hàng và cột, chọn ô nằm dưới hàng và bên phải cột muốn giữ rồi dùng Freeze Panes.</p>
                    <h2>Phím tắt nền tảng</h2>
                    <ul><li><kbd>Ctrl</kbd> + <kbd>N</kbd>: tạo workbook mới; <kbd>Ctrl</kbd> + <kbd>O</kbd>: mở tệp.</li><li><kbd>Ctrl</kbd> + <kbd>S</kbd>: lưu; <kbd>Ctrl</kbd> + <kbd>Z</kbd>: hoàn tác.</li><li><kbd>Ctrl</kbd> + <kbd>C</kbd> / <kbd>Ctrl</kbd> + <kbd>V</kbd>: sao chép / dán; <kbd>Ctrl</kbd> + <kbd>A</kbd>: chọn vùng dữ liệu hoặc toàn bộ trang tính.</li><li><kbd>Ctrl</kbd> + <kbd>B</kbd>: in đậm; <kbd>Ctrl</kbd> + <kbd>1</kbd>: Format Cells.</li><li><kbd>Ctrl</kbd> + phím mũi tên: đi nhanh đến rìa vùng dữ liệu theo hướng tương ứng.</li></ul>
                    <h2>Bài tập: quản lý chi tiêu cá nhân</h2>
                    <ol class="step-list"><li>Tạo các cột Ngày, Danh mục, Mô tả, Số tiền; nhập một số dòng dữ liệu mẫu.</li><li>Định dạng ngày và tiền, làm rõ hàng tiêu đề, cố định hàng trên cùng.</li><li>Dùng AutoFill cho ngày hoặc danh mục lặp lại, lưu workbook và kiểm tra lại bố cục.</li></ol>
                    <div class="lesson-callout"><strong>Tự đánh giá:</strong> Tiêu đề có dễ đọc khi cuộn không? Cột Số tiền có phải dữ liệu số? Mỗi hàng có biểu diễn đúng một khoản chi không?</div>`,
                quiz: {
                    question: "Muốn giữ hàng tiêu đề trên màn hình khi cuộn xuống, nên chọn mục nào?",
                    options: ["View → Freeze Panes → Freeze Top Row", "Insert → Chart", "Data → Remove Duplicates"],
                    answer: 0,
                    explanation: "Freeze Top Row cố định hàng đầu tiên khi bạn cuộn trang tính."
                }
            }
        ]
    },
    {
        id: "week-2",
        vietnameseTitle: "Tuần 2: Công thức và hàm thiết yếu",
        lessons: [
            {
                id: "2-1",
                title: "Công thức và thứ tự ưu tiên phép tính",
                duration: "14 phút",
                content: `
                    <p class="lesson-lead">Công thức giúp bảng tính tự cập nhật theo dữ liệu đầu vào. Mọi công thức Excel bắt đầu bằng dấu bằng (=), sau đó có thể dùng số, phép toán, địa chỉ ô và hàm.</p>
                    <h2>Toán tử và thứ tự tính</h2>
                    <p>Các toán tử cơ bản: cộng (+), trừ (-), nhân (*), chia (/) và lũy thừa (^). Excel tính trong ngoặc trước, rồi đến lũy thừa, nhân/chia và cuối cùng cộng/trừ.</p>
                    <div class="lesson-callout"><strong>Ví dụ:</strong> <code>=5+2*3</code> cho kết quả 11 vì phép nhân được thực hiện trước. <code>=(5+2)*3</code> cho kết quả 21.</div>
                    <ol class="step-list"><li>Trong bảng lương mẫu, thêm cột Lương cơ bản, Số ngày công và Lương theo ngày công.</li><li>Nhập một công thức như <code>=B2*C2</code> vào ô kết quả.</li><li>Dùng ngoặc để làm rõ công thức có nhiều phép toán và đối chiếu kết quả bằng phép tính tay.</li></ol>
                    <p>Sao chép công thức xuống các dòng tiếp theo bằng cách kéo nút điền. Luôn kiểm tra một vài dòng đầu và cuối để phát hiện tham chiếu sai.</p>`,
                quiz: {
                    question: "Kết quả của công thức =5+2*3 là bao nhiêu?",
                    options: ["21", "11", "13"],
                    answer: 1,
                    explanation: "Nhân trước cộng sau nên kết quả là 5 + 6 = 11."
                }
            },
            {
                id: "2-2",
                title: "Tham chiếu tương đối và tuyệt đối",
                duration: "12 phút",
                content: `
                    <p class="lesson-lead">Khi sao chép công thức, tham chiếu tương đối thay đổi theo vị trí mới; tham chiếu tuyệt đối được giữ nguyên. Hiểu khác biệt này là chìa khóa để xây bảng tính dùng được cho nhiều dòng.</p>
                    <h2>So sánh cách tham chiếu</h2>
                    <ul><li><strong>A1:</strong> tương đối; khi sao chép xuống một dòng thường trở thành A2.</li><li><strong>$A$1:</strong> cố định cả cột A và hàng 1.</li><li><strong>$A1:</strong> cố định cột; <strong>A$1:</strong> cố định hàng.</li></ul>
                    <p>Trong khi sửa công thức, chọn địa chỉ ô rồi nhấn <kbd>F4</kbd> (có thể cần <kbd>Fn</kbd> + <kbd>F4</kbd> trên một số bàn phím) để chuyển kiểu tham chiếu.</p>
                    <h2>Ví dụ: tính lương và thưởng</h2>
                    <p>Giả sử tỷ lệ thưởng nằm trong ô E1 và doanh thu của nhân viên ở C2. Công thức <code>=C2*$E$1</code> khi sao chép xuống sẽ đổi C2 thành C3, nhưng vẫn dùng tỷ lệ thưởng cố định ở E1.</p>
                    <div class="lesson-callout"><strong>Thực hành:</strong> Sao chép một công thức có A1 và một công thức có $A$1 sang dòng kế tiếp; quan sát trên Formula Bar địa chỉ nào thay đổi.</div>`,
                quiz: {
                    question: "Ký hiệu nào khóa cả cột lẫn hàng khi sao chép công thức?",
                    options: ["A1", "$A$1", "A$1"],
                    answer: 1,
                    explanation: "Dấu $ trước cả tên cột và số hàng tạo tham chiếu tuyệt đối."
                }
            },
            {
                id: "2-3",
                title: "Tổng hợp dữ liệu với các hàm thống kê",
                duration: "14 phút",
                content: `
                    <p class="lesson-lead">Hàm giúp thực hiện phép tính lặp lại một cách nhất quán. Hầu hết hàm bắt đầu bằng dấu bằng, tên hàm và vùng dữ liệu đặt trong ngoặc.</p>
                    <h2>Các hàm nền tảng</h2>
                    <ul><li><code>=SUM(B2:B10)</code>: cộng các giá trị số trong vùng.</li><li><code>=AVERAGE(B2:B10)</code>: tính trung bình.</li><li><code>=MIN(C2:C50)</code> / <code>=MAX(C2:C50)</code>: tìm giá trị nhỏ nhất / lớn nhất.</li><li><code>=COUNT(A1:A20)</code>: đếm ô chứa số.</li><li><code>=COUNTA(A1:A20)</code>: đếm ô không trống, gồm chữ và số.</li></ul>
                    <p>Dấu hai chấm trong <code>B2:B10</code> biểu thị vùng liên tục từ B2 đến B10. Có thể chọn vùng bằng chuột khi đang viết công thức.</p>
                    <h2>Thực hành trên bảng lương</h2>
                    <ol class="step-list"><li>Tính tổng lương bằng SUM và mức lương trung bình bằng AVERAGE.</li><li>Tìm mức thấp nhất và cao nhất bằng MIN/MAX.</li><li>Dùng COUNT để đếm ô số trong cột lương và COUNTA để đếm tên nhân viên.</li><li>Đối chiếu kết quả với một phép tính hoặc bộ lọc đơn giản.</li></ol>
                    <div class="lesson-callout"><strong>Hay nhầm:</strong> COUNT bỏ qua ô văn bản; COUNTA đếm mọi ô không trống.</div>`,
                quiz: {
                    question: "Hàm nào đếm số ô có chứa dữ liệu dạng số?",
                    options: ["COUNTA", "COUNT", "SUM"],
                    answer: 1,
                    explanation: "COUNT đếm các giá trị dạng số trong vùng được chỉ định."
                }
            },
            {
                id: "2-4",
                title: "Hàm IF, AND, OR và bài tập bảng lương",
                duration: "20 phút",
                content: `
                    <p class="lesson-lead">IF chọn một kết quả khi điều kiện đúng và một kết quả khác khi điều kiện sai. AND và OR cho phép kiểm tra nhiều điều kiện trong cùng một công thức.</p>
                    <h2>Cú pháp IF</h2>
                    <p><code>=IF(điều_kiện, kết_quả_nếu_đúng, kết_quả_nếu_sai)</code></p>
                    <ul><li><strong>AND:</strong> đúng khi tất cả điều kiện đều đúng.</li><li><strong>OR:</strong> đúng khi ít nhất một điều kiện đúng.</li><li>Văn bản trong công thức cần đặt trong dấu nháy kép.</li></ul>
                    <div class="lesson-callout"><strong>Ví dụ:</strong> <code>=IF(C2&gt;=10000000,"Đạt","Cố gắng")</code> ghi “Đạt” nếu doanh thu ở C2 đạt ngưỡng 10 triệu.</div>
                    <h2>Bài tập: xây dựng bảng lương tự động</h2>
                    <ol class="step-list"><li>Tạo các cột Mã nhân viên, Họ tên, Ngày công, Lương cơ bản, Thưởng và Tổng lương.</li><li>Tính tổng lương theo quy tắc bài tập của bạn; cố định ô tỷ lệ thưởng nếu dùng một giá trị chung.</li><li>Dùng IF để phân loại “Đạt” khi doanh thu đạt ngưỡng; thử thêm AND/OR nếu cần kết hợp điều kiện.</li><li>Sao chép công thức xuống toàn bộ bảng, kiểm tra trường hợp đúng ngưỡng và dưới ngưỡng.</li></ol>
                    <p>Ghi rõ giả định về ngày công, mức thưởng và ngưỡng đánh giá. Dùng dữ liệu giả lập, không đưa thông tin lương cá nhân thật vào ví dụ chia sẻ công khai.</p>`,
                quiz: {
                    question: "Thứ tự đối số chuẩn của hàm IF là gì?",
                    options: ["Kết quả đúng, điều kiện, kết quả sai", "Điều kiện, kết quả đúng, kết quả sai", "Điều kiện, kết quả sai, kết quả đúng"],
                    answer: 1,
                    explanation: "IF nhận điều kiện trước, tiếp theo là giá trị khi đúng rồi đến giá trị khi sai."
                }
            }
        ]
    },
    {
        id: "week-3",
        vietnameseTitle: "Tuần 3: Tra cứu và xử lý dữ liệu",
        lessons: [
            {
                id: "3-1",
                title: "Tra cứu với VLOOKUP, HLOOKUP và XLOOKUP",
                duration: "16 phút",
                content: `
                    <p class="lesson-lead">Hàm tra cứu nối một mã với thông tin tương ứng trong bảng khác. Chọn chế độ tìm chính xác khi tra mã sản phẩm, mã nhân viên hoặc mã đơn hàng để tránh ghép nhầm giá trị gần đúng.</p>
                    <h2>VLOOKUP và HLOOKUP</h2>
                    <p>VLOOKUP tìm theo cột đầu tiên của vùng rồi trả về một cột nằm bên phải: <code>=VLOOKUP(A2,D$2:F$10,2,0)</code>. Số 0 (hoặc FALSE) yêu cầu khớp chính xác. HLOOKUP có cấu trúc tương tự nhưng tìm theo hàng đầu tiên.</p>
                    <h2>XLOOKUP</h2>
                    <p>XLOOKUP tách vùng tìm và vùng trả kết quả, nên có thể trả về dữ liệu nằm bên trái vùng tìm: <code>=XLOOKUP(A2,D2:D10,B2:B10)</code>.</p>
                    <ol class="step-list"><li>Tạo bảng mã hàng, tên hàng và đơn giá.</li><li>Nhập một mã hàng vào bảng giao dịch.</li><li>Dùng hàm tra cứu để lấy đúng tên và đơn giá; với VLOOKUP chọn đối sánh chính xác.</li><li>Thử mã không tồn tại và xử lý thông báo phù hợp thay vì giữ kết quả sai.</li></ol>
                    <div class="lesson-callout"><strong>Kiểm tra:</strong> Vùng dò có chứa mã cần tìm không? Mã có thừa khoảng trắng hoặc khác kiểu dữ liệu không? Kết quả có khớp một dòng mẫu đã biết không?</div>`,
                quiz: {
                    question: "Khi dò chính xác mã bằng VLOOKUP, đối số cuối thường đặt là gì?",
                    options: ["0 hoặc FALSE", "1 hoặc TRUE", "Để trống luôn"],
                    answer: 0,
                    explanation: "0/FALSE yêu cầu tìm kết quả khớp chính xác."
                }
            },
            {
                id: "3-2",
                title: "Làm sạch văn bản với các hàm xử lý chuỗi",
                duration: "14 phút",
                content: `
                    <p class="lesson-lead">Dữ liệu lấy từ biểu mẫu, website hoặc PDF thường có khoảng trắng và cách viết không thống nhất. Các hàm chuỗi giúp chuẩn hóa trước khi tra cứu hoặc tổng hợp.</p>
                    <ul><li><code>TRIM(A2)</code>: loại khoảng trắng thừa đầu/cuối và khoảng trắng lặp giữa các từ.</li><li><code>LEFT(A2,n)</code>, <code>RIGHT(A2,n)</code>: lấy n ký tự từ trái hoặc phải.</li><li><code>MID(A2,vị_trí,n)</code>: lấy n ký tự bắt đầu tại vị trí chỉ định.</li><li><code>UPPER</code> / <code>LOWER</code> / <code>PROPER</code>: chuyển chữ hoa, chữ thường hoặc viết hoa chữ đầu mỗi từ.</li></ul>
                    <div class="lesson-callout"><strong>Ví dụ:</strong> <code>=PROPER(TRIM(A2))</code> làm gọn khoảng trắng rồi chuẩn hóa chữ hoa đầu từ cho một tên tiếng Anh/văn bản phù hợp.</div>
                    <h2>Thực hành làm sạch mã hàng</h2>
                    <ol class="step-list"><li>Sao chép dữ liệu nguồn sang cột mới để luôn giữ bản gốc.</li><li>Dùng TRIM loại khoảng trắng thừa; dùng LEFT/RIGHT/MID tách phần mã theo cấu trúc đã biết.</li><li>Áp dụng UPPER/LOWER/PROPER nếu quy tắc dữ liệu yêu cầu.</li><li>So sánh kết quả với dữ liệu gốc và kiểm tra các chuỗi ngắn hoặc thiếu ký tự.</li></ol>
                    <p>TRIM xử lý khoảng trắng thông thường; một số ký tự trắng đặc biệt khi sao chép từ web có thể cần bước làm sạch riêng.</p>`,
                quiz: {
                    question: "Hàm nào loại bỏ khoảng trắng thừa trong chuỗi?",
                    options: ["TRIM", "PROPER", "RIGHT"],
                    answer: 0,
                    explanation: "TRIM loại bỏ các khoảng trắng thừa thông thường ở đầu, cuối và giữa từ."
                }
            },
            {
                id: "3-3",
                title: "Ngày tháng và định dạng có điều kiện",
                duration: "14 phút",
                content: `
                    <p class="lesson-lead">Ngày trong Excel được lưu dưới dạng giá trị ngày để có thể tính toán. Conditional Formatting giúp làm nổi bật các giá trị đáp ứng điều kiện mà không thay đổi dữ liệu gốc.</p>
                    <h2>Hàm ngày tháng</h2>
                    <ul><li><code>TODAY()</code>: ngày hiện tại; <code>NOW()</code>: ngày và giờ hiện tại.</li><li><code>DATE(năm,tháng,ngày)</code>: tạo một giá trị ngày rõ ràng từ các thành phần.</li><li><code>DATEDIF(ngày_bắt_đầu,ngày_kết_thúc,"Y")</code>: tính số năm trọn vẹn giữa hai ngày; "M" hoặc "D" dùng cho tháng/ngày.</li></ul>
                    <h2>Conditional Formatting</h2>
                    <p>Chọn vùng cần theo dõi, vào Home → Conditional Formatting. Dùng Highlight Cells Rules để tô các giá trị lớn/nhỏ/trùng lặp, hoặc Data Bars để biểu diễn tương quan trực tiếp trong ô.</p>
                    <ol class="step-list"><li>Trong bảng kho, tạo cột ngày nhập và ngày kiểm kê.</li><li>Tính số ngày giữa hai mốc bằng phép trừ ngày hoặc dùng hàm phù hợp với mục tiêu.</li><li>Tô nổi bật lượng tồn thấp bằng một quy tắc có ngưỡng cụ thể.</li><li>Thử thay đổi dữ liệu để xác nhận định dạng cập nhật theo điều kiện.</li></ol>
                    <div class="lesson-callout"><strong>Lưu ý:</strong> TODAY và NOW là hàm biến động; kết quả có thể đổi theo ngày/giờ hệ thống khi workbook tính lại.</div>`,
                quiz: {
                    question: "Hàm nào trả về ngày hiện tại của hệ thống?",
                    options: ["TODAY()", "TRIM()", "COUNT()"],
                    answer: 0,
                    explanation: "TODAY() trả về ngày hiện tại và tự cập nhật khi workbook tính lại."
                }
            },
            {
                id: "3-4",
                title: "Bài tập: quản lý kho và tra cứu đơn giá",
                duration: "20 phút",
                content: `
                    <p class="lesson-lead">Kết hợp tra cứu, xử lý chuỗi, ngày tháng và định dạng có điều kiện để tạo một bảng kho dễ kiểm tra. Hãy làm từng bước và giữ riêng dữ liệu nguồn với dữ liệu đã chuẩn hóa.</p>
                    <h2>Cấu trúc workbook</h2>
                    <ul><li>Sheet <strong>Danh mục</strong>: Mã hàng, Tên hàng, Đơn giá.</li><li>Sheet <strong>Giao dịch</strong>: Ngày, Mã hàng, Số lượng, Tên hàng, Đơn giá, Thành tiền.</li><li>Sheet <strong>Kiểm tra</strong>: ghi lại các mã thiếu, trùng hoặc cần xác minh.</li></ul>
                    <h2>Quy trình thực hành</h2>
                    <ol class="step-list"><li>Chuẩn hóa mã hàng bằng TRIM và thống nhất kiểu chữ theo quy tắc.</li><li>Dùng VLOOKUP chính xác hoặc XLOOKUP để lấy tên hàng và đơn giá từ danh mục.</li><li>Tính thành tiền bằng Số lượng nhân Đơn giá; kiểm tra một vài phép tính thủ công.</li><li>Dùng Conditional Formatting để nhận biết tồn kho thấp hoặc mã hàng chưa có trong danh mục.</li><li>Thử tra mã hợp lệ, mã sai và mã có khoảng trắng ở đầu/cuối; ghi lại cách phát hiện ngoại lệ.</li></ol>
                    <div class="lesson-callout"><strong>Đầu ra:</strong> Một workbook trong đó mỗi giao dịch có thể truy về mã hàng nguồn, giá được tra đúng và trường hợp thiếu dữ liệu được nhận biết rõ ràng.</div>`,
                quiz: {
                    question: "Nếu một mã hàng không có trong danh mục, bước phù hợp nhất là gì?",
                    options: ["Đánh dấu để kiểm tra, không tự đoán đơn giá", "Tự lấy giá của dòng ngay phía trên", "Xóa mã khỏi dữ liệu nguồn"],
                    answer: 0,
                    explanation: "Ngoại lệ cần được phát hiện và xác minh, tránh ghi nhận nhầm giá trị."
                }
            }
        ]
    },
    {
        id: "week-4",
        vietnameseTitle: "Tuần 4: Sắp xếp, lọc và trực quan hóa",
        lessons: [
            {
                id: "4-1",
                title: "Sắp xếp và lọc dữ liệu",
                duration: "14 phút",
                content: `
                    <p class="lesson-lead">Sort thay đổi thứ tự hiển thị bản ghi; Filter tạm ẩn những dòng không đáp ứng điều kiện. Hãy chọn toàn bộ bảng để tránh làm lệch các cột liên quan.</p>
                    <h2>Filter và các điều kiện lọc</h2>
                    <p>Chọn vùng dữ liệu rồi nhấn <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>L</kbd> để bật/tắt bộ lọc. Có thể lọc theo giá trị, tìm từ khóa, hoặc dùng Number Filters như lớn hơn, nhỏ hơn và Top 10.</p>
                    <h2>Custom Sort nhiều cấp</h2>
                    <p>Vào Data → Sort để sắp xếp theo nhiều cột. Ví dụ: sắp xếp theo Phòng ban A-Z trước, rồi theo Mức lương giảm dần trong từng phòng ban.</p>
                    <ol class="step-list"><li>Chọn một ô bên trong bảng rồi bật Filter.</li><li>Lọc theo một danh mục, quan sát số dòng hiển thị.</li><li>Dùng Custom Sort để sắp xếp theo hai tiêu chí.</li><li>Xóa bộ lọc và xác nhận tổng số bản ghi vẫn giữ nguyên.</li></ol>
                    <div class="lesson-callout"><strong>Cảnh báo:</strong> Không sắp xếp riêng một cột của bảng nhiều cột; hãy bảo đảm các hàng dữ liệu được di chuyển cùng nhau.</div>`,
                quiz: {
                    question: "Phím tắt trong giáo trình để bật hoặc tắt Filter là gì?",
                    options: ["Ctrl + Shift + L", "Ctrl + F", "Ctrl + 1"],
                    answer: 0,
                    explanation: "Ctrl + Shift + L bật hoặc tắt AutoFilter trên vùng dữ liệu."
                }
            },
            {
                id: "4-2",
                title: "Tạo danh sách chọn với Data Validation",
                duration: "12 phút",
                content: `
                    <p class="lesson-lead">Data Validation giới hạn hoặc hướng dẫn giá trị được nhập vào ô. Danh sách thả xuống giúp dùng thống nhất tên phòng ban, trạng thái đơn hàng hoặc danh mục doanh thu.</p>
                    <h2>Tạo dropdown list</h2>
                    <ol class="step-list"><li>Chọn vùng ô cần áp dụng.</li><li>Mở Data → Data Validation.</li><li>Trong Allow, chọn List.</li><li>Chọn vùng chứa các lựa chọn hoặc nhập danh sách phân tách theo thiết lập vùng trên máy.</li><li>Xác nhận tùy chọn hiển thị danh sách trong ô rồi nhấn OK.</li></ol>
                    <p>Nếu danh mục dài hoặc cần tái sử dụng, đặt các lựa chọn trong một vùng riêng để dễ cập nhật. Kiểm tra thông báo lỗi và các giá trị đã tồn tại trước khi áp dụng quy tắc.</p>
                    <h2>Thực hành</h2>
                    <p>Tạo danh sách trạng thái đơn hàng gồm “Mới”, “Đang xử lý”, “Hoàn tất”. Thử nhập một giá trị không có trong danh sách và xác nhận Excel cảnh báo hoặc từ chối theo cấu hình.</p>
                    <div class="lesson-callout"><strong>Lợi ích:</strong> dữ liệu đầu vào đồng nhất sẽ giúp lọc, tổng hợp và tạo báo cáo đáng tin cậy hơn.</div>`,
                quiz: {
                    question: "Tùy chọn nào tạo danh sách thả xuống bằng Data Validation?",
                    options: ["Allow: List", "Allow: Any value", "Conditional Formatting: Data Bars"],
                    answer: 0,
                    explanation: "Data Validation với Allow: List giới hạn giá trị theo các lựa chọn có sẵn."
                }
            },
            {
                id: "4-3",
                title: "Chọn và trình bày biểu đồ phù hợp",
                duration: "14 phút",
                content: `
                    <p class="lesson-lead">Biểu đồ tốt làm nổi bật thông điệp chính mà không gây hiểu nhầm. Chọn loại biểu đồ theo câu hỏi cần trả lời, đặt tiêu đề rõ ràng và không bỏ qua ngữ cảnh của dữ liệu.</p>
                    <ul><li><strong>Cột hoặc thanh:</strong> so sánh giá trị giữa các nhóm như doanh thu chi nhánh.</li><li><strong>Đường:</strong> thể hiện xu hướng liên tục theo thời gian như doanh thu 12 tháng.</li><li><strong>Tròn:</strong> thể hiện tỷ trọng của một tổng thể; nên có ít nhóm để dễ đọc.</li></ul>
                    <h2>Tạo và tinh chỉnh</h2>
                    <ol class="step-list"><li>Chọn vùng dữ liệu có cả tiêu đề.</li><li>Vào Insert và chọn biểu đồ phù hợp với mục tiêu so sánh.</li><li>Đặt Chart Title mô tả chỉ số, đơn vị và giai đoạn.</li><li>Thêm Data Labels khi cần; giảm đường lưới và yếu tố trang trí không phục vụ thông điệp.</li><li>Kiểm tra trục, đơn vị, nguồn và thời kỳ dữ liệu trước khi chia sẻ.</li></ol>
                    <div class="lesson-callout"><strong>Chọn biểu đồ theo câu hỏi:</strong> “Nhóm nào cao hơn?” thường hợp biểu đồ cột/thanh; “xu hướng biến đổi ra sao theo tháng?” thường hợp biểu đồ đường.</div>`,
                quiz: {
                    question: "Loại biểu đồ nào thường phù hợp để biểu diễn doanh thu qua 12 tháng?",
                    options: ["Biểu đồ tròn", "Biểu đồ đường", "Biểu đồ phân tán"],
                    answer: 1,
                    explanation: "Biểu đồ đường thể hiện xu hướng biến động theo thời gian."
                }
            },
            {
                id: "4-4",
                title: "PivotTable, Dashboard và báo cáo doanh thu",
                duration: "20 phút",
                content: `
                    <p class="lesson-lead">PivotTable tổng hợp dữ liệu bằng cách kéo thả trường; PivotChart biến phần tổng hợp thành biểu đồ. Kết hợp bộ lọc hoặc Slicer có thể tạo dashboard tương tác cho báo cáo.</p>
                    <h2>Chuẩn bị dữ liệu</h2>
                    <p>Mỗi cột cần một tiêu đề duy nhất; mỗi hàng là một bản ghi; tránh dòng/cột trống xen giữa, ô gộp và tổng phụ thủ công trong vùng nguồn. Kiểm tra kiểu ngày, số và danh mục trước khi chèn PivotTable.</p>
                    <h2>Thực hành: báo cáo doanh thu theo quý</h2>
                    <ol class="step-list"><li>Tạo bảng giao dịch mẫu gồm Ngày, Khu vực, Sản phẩm và Doanh thu.</li><li>Chọn vùng dữ liệu, vào Insert → PivotTable.</li><li>Kéo Khu vực vào Rows, Ngày vào Columns hoặc nhóm theo quý, Doanh thu vào Values; xác nhận phép tổng hợp là Sum.</li><li>Chèn PivotChart phù hợp; thêm bộ lọc/Slicer nếu phiên bản Excel hỗ trợ.</li><li>Thêm tiêu đề, đơn vị và ghi rõ phạm vi thời gian; đối chiếu tổng với dữ liệu nguồn.</li></ol>
                    <h2>Hướng phát triển tiếp</h2>
                    <p>PivotTable/PivotChart hỗ trợ phân tích kéo thả. Power Query có thể tự động hóa các bước nhập, làm sạch và gộp dữ liệu; Dashboard kết hợp chỉ số, biểu đồ và Slicer để người xem khám phá báo cáo. Đây là định hướng nâng cao sau nền tảng trong giáo trình.</p>
                    <div class="lesson-callout"><strong>Checklist bàn giao:</strong> dữ liệu nguồn sạch; tổng số khớp; biểu đồ trả lời một câu hỏi cụ thể; nhãn và đơn vị rõ ràng; workbook được lưu và mở lại kiểm tra.</div>`,
                quiz: {
                    question: "PivotTable được dùng chủ yếu để làm gì?",
                    options: ["Tổng hợp và phân tích dữ liệu bằng cách sắp xếp các trường", "Tạo một bản sao lưu của workbook", "Tự động sửa mọi lỗi dữ liệu nguồn"],
                    answer: 0,
                    explanation: "PivotTable giúp tổng hợp và phân tích dữ liệu bằng cách bố trí các trường."
                }
            }
        ]
    },
    {
        id: "final-assessment",
        vietnameseTitle: "Đánh giá cuối khóa",
        lessons: [
            {
                id: "final-quiz",
                title: "Bài kiểm tra tổng kết 10 câu",
                duration: "15 phút",
                content: `
                    <p class="lesson-lead">Bài đánh giá tổng hợp kiến thức về giao diện, tham chiếu, công thức, hàm, tra cứu, làm sạch dữ liệu, lọc, biểu đồ và Data Validation.</p>
                    <div class="lesson-callout"><strong>Cách làm:</strong> Chọn đáp án cho cả 10 câu rồi nhấn “Kiểm tra câu trả lời”. Hãy xem giải thích để ôn lại nội dung cần củng cố.</div>
                    <p>Sau bài kiểm tra, tự rà soát bốn sản phẩm thực hành: bảng chi tiêu, bảng lương, bảng quản lý kho và báo cáo doanh thu theo quý.</p>`,
                quiz: {
                    questions: [
                        {
                            question: "Thành phần nào hiển thị nội dung hoặc công thức thực tế của ô đang được chọn?",
                            options: ["Thanh trạng thái (Status Bar)", "Thanh công thức (Formula Bar)", "Thanh truy cập nhanh (Quick Access Toolbar)", "Hộp tên (Name Box)"],
                            answer: 1,
                            explanation: "Formula Bar hiển thị và cho phép chỉnh sửa nội dung ô đang chọn."
                        },
                        {
                            question: "Phím nào dùng nhanh để cố định địa chỉ ô khi đang viết công thức?",
                            options: ["F2", "F4", "Ctrl + S", "Alt + Enter"],
                            answer: 1,
                            explanation: "F4 chuyển đổi kiểu tham chiếu ô, bao gồm tham chiếu tuyệt đối."
                        },
                        {
                            question: "Kết quả của =5+2*3 là bao nhiêu?",
                            options: ["21", "11", "13", "10"],
                            answer: 1,
                            explanation: "Phép nhân được thực hiện trước phép cộng: 5 + 6 = 11."
                        },
                        {
                            question: "Hàm nào đếm các ô có chứa số trong một vùng?",
                            options: ["COUNTA", "SUM", "COUNT", "COUNTIF"],
                            answer: 2,
                            explanation: "COUNT đếm các giá trị số; COUNTA đếm mọi ô không trống."
                        },
                        {
                            question: "Cấu trúc đúng của hàm IF là gì?",
                            options: ["=IF(kết_quả_đúng, điều_kiện, kết_quả_sai)", "=IF(điều_kiện, kết_quả_sai, kết_quả_đúng)", "=IF(điều_kiện, kết_quả_đúng, kết_quả_sai)", "=IF(điều_kiện; kết_quả)"],
                            answer: 2,
                            explanation: "IF nhận điều kiện, kết quả khi đúng và kết quả khi sai theo thứ tự."
                        },
                        {
                            question: "Trong VLOOKUP, Col_index_num có ý nghĩa gì?",
                            options: ["Giá trị cần dò", "Vùng bảng dữ liệu", "Số thứ tự cột chứa kết quả cần trả về", "Kiểu tìm kiếm chính xác hay tương đối"],
                            answer: 2,
                            explanation: "Col_index_num là vị trí cột trả kết quả, tính từ cột đầu của vùng dò."
                        },
                        {
                            question: "Hàm nào loại bỏ khoảng trắng thừa trong một chuỗi?",
                            options: ["CLEAN", "TRIM", "PROPER", "LEFT"],
                            answer: 1,
                            explanation: "TRIM loại bỏ khoảng trắng thừa thông thường trong chuỗi."
                        },
                        {
                            question: "Phím tắt nào bật hoặc tắt bộ lọc dữ liệu?",
                            options: ["Ctrl + Shift + L", "Ctrl + F", "Ctrl + Alt + V", "Ctrl + 1"],
                            answer: 0,
                            explanation: "Ctrl + Shift + L bật/tắt AutoFilter."
                        },
                        {
                            question: "Biểu đồ nào phù hợp nhất để thể hiện doanh thu qua 12 tháng?",
                            options: ["Biểu đồ tròn", "Biểu đồ đường", "Biểu đồ phân tán", "Biểu đồ thanh chồng"],
                            answer: 1,
                            explanation: "Biểu đồ đường thường thể hiện rõ xu hướng liên tục theo thời gian."
                        },
                        {
                            question: "Tính năng nào giới hạn dữ liệu nhập bằng danh sách thả xuống?",
                            options: ["Conditional Formatting", "Flash Fill", "Freeze Panes", "Data Validation"],
                            answer: 3,
                            explanation: "Data Validation với kiểu List tạo danh sách lựa chọn và kiểm soát dữ liệu nhập."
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
                    <p class="lesson-lead">Video bổ trợ giới thiệu Python, những người có thể học ngôn ngữ này và thời gian học dự kiến. Đây là tài liệu tham khảo thêm bên cạnh khóa học Microsoft Excel.</p>
                    <video class="lesson-video" controls preload="metadata" playsinline aria-label="Video giới thiệu học Python">
                        <source src="assets/videos/google-data-analytics-python-intro.mp4" type="video/mp4">
                        Trình duyệt của bạn không hỗ trợ phát video MP4.
                    </video>
                    <p class="lesson-video-note">Dùng các nút điều khiển trên video để phát, tạm dừng hoặc điều chỉnh âm lượng. Đây là tài liệu bổ trợ, không phải nội dung chứng chỉ chính thức của Microsoft.</p>`
            }
        ]
    }
];

window.courseLearning = {
    id: "microsoft-excel-for-beginners",
    provider: "Chứng chỉ Chuyên môn Microsoft",
    title: "Microsoft Excel cho người mới bắt đầu",
    modules: microsoftExcelCourse
};
