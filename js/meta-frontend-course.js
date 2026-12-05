window.courseLearning = {
    id: "meta-front-end-developer",
    title: "Nhà phát triển giao diện người dùng Meta",
    provider: "Meta",
    modules: [
        {
            id: "module-1",
            vietnameseTitle: "Học phần 1: Nền tảng giao diện web responsive",
            lessons: [
                {
                    id: "1-1",
                    title: "Cấu trúc trang, box model và responsive",
                    duration: "20 phút",
                    content: `
                        <div class="lesson-callout"><strong>Lộ trình học:</strong> 9 học phần từ nền tảng giao diện web đến JavaScript, Git, React, UX/UI, capstone và phỏng vấn. Đây là chương trình học tự học mô phỏng theo tài liệu bạn cung cấp; hoàn thành trang học không đồng nghĩa nhận chứng chỉ chính thức từ Meta hoặc Coursera.</div>
                        <p class="lesson-lead">Front-End Developer biến thiết kế và yêu cầu sản phẩm thành giao diện có cấu trúc, dễ sử dụng và hoạt động trên nhiều kích thước màn hình. Bắt đầu bằng HTML ngữ nghĩa, CSS có hệ thống và kiểm tra trên mobile lẫn desktop.</p>
                        <h2>Khung HTML cơ bản</h2>
                        <pre><code>&lt;header&gt;...&lt;/header&gt;
&lt;main&gt;
  &lt;section aria-labelledby="courses-title"&gt;
    &lt;h1 id="courses-title"&gt;Khóa học&lt;/h1&gt;
    &lt;article&gt;...&lt;/article&gt;
  &lt;/section&gt;
&lt;/main&gt;
&lt;footer&gt;...&lt;/footer&gt;</code></pre>
                        <p>Dùng phần tử theo đúng vai trò, tiêu đề phân cấp tuần tự, liên kết/nút có tên dễ hiểu và văn bản thay thế cho hình ảnh có ý nghĩa.</p>
                        <h2>Box model và responsive</h2>
                        <pre><code>* { box-sizing: border-box; }
.course-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
  gap: 1rem;
}
img { max-width: 100%; height: auto; }</code></pre>
                        <p><code>border-box</code> giúp kích thước bao gồm padding và border. Flexbox phù hợp sắp xếp theo một chiều; Grid phù hợp lưới hai chiều. Media query nên được thêm khi nội dung cần đổi bố cục, không chỉ theo một thiết bị cụ thể.</p>
                        <div class="lesson-callout"><strong>Thực hành:</strong> dựng thẻ khóa học có tiêu đề, mô tả và CTA; kiểm tra nội dung dài, màn hình hẹp, focus bàn phím và ảnh thiếu alt.</div>`,
                    quiz: {
                        question: "Thiết lập nào giúp kích thước phần tử dễ dự đoán khi có padding và border?",
                        options: ["box-sizing: border-box", "position: absolute cho mọi phần tử", "Đặt width cố định cho toàn trang"],
                        answer: 0,
                        explanation: "border-box tính padding và border bên trong kích thước khai báo."
                    }
                }
            ]
        },
        {
            id: "module-2",
            vietnameseTitle: "Học phần 2: JavaScript và tương tác trang web",
            lessons: [
                {
                    id: "2-1",
                    title: "Biến, kiểu dữ liệu, điều kiện và vòng lặp",
                    duration: "22 phút",
                    content: `
                        <p class="lesson-lead">JavaScript làm trang web phản hồi thao tác và xử lý dữ liệu. Ưu tiên <code>const</code> cho binding không gán lại và <code>let</code> khi cần gán lại; tránh <code>var</code> nếu không có lý do tương thích cụ thể.</p>
                        <pre><code>const courseName = "Front-End";
let currentLesson = 1;
const isCompleted = false;
const scores = [7.5, 8, 9];
const validScores = scores.filter((score) =>
  Number.isFinite(score) && score >= 0 && score <= 10
);
const average = validScores.reduce((sum, score) => sum + score, 0)
  / validScores.length;</code></pre>
                        <p>Primitive gồm string, number, boolean, undefined, null, symbol và bigint; object, array, function là kiểu tham chiếu. Dùng <code>===</code> để tránh ép kiểu ngầm. Các giá trị falsy gồm false, 0, -0, 0n, chuỗi rỗng, null, undefined và NaN; mảng rỗng và object rỗng vẫn truthy.</p>
                        <p>Dùng if/else hoặc switch để rẽ nhánh; for, for...of và while để lặp. Kiểm tra dữ liệu hợp lệ trước khi tính toán và xử lý mảng rỗng để tránh kết quả không xác định.</p>
                        <div class="lesson-callout"><strong>Bài tập:</strong> viết <code>grade-summary.js</code> tính tổng, min, max, trung bình từ danh sách điểm; bỏ qua hoặc báo dữ liệu ngoài 0–10 và in xếp loại.</div>`,
                    quiz: {
                        question: "Toán tử nào nên ưu tiên để so sánh cả kiểu dữ liệu lẫn giá trị?",
                        options: ["==", "===", "="],
                        answer: 1,
                        explanation: "=== so sánh nghiêm ngặt, không ép kiểu ngầm như ==."
                    }
                },
                {
                    id: "2-2",
                    title: "Hàm, mảng, object và dữ liệu bất biến",
                    duration: "24 phút",
                    content: `
                        <p class="lesson-lead">Hàm tách logic thành phần có thể tái sử dụng. Mảng lưu danh sách; object biểu diễn thực thể theo cặp key/value. Dùng các phương thức khai báo như map, filter, find và reduce để diễn đạt ý định rõ ràng.</p>
                        <ul>
                            <li><code>map</code> biến đổi từng phần tử thành mảng mới; <code>filter</code> chọn các phần tử phù hợp.</li>
                            <li><code>find</code> trả phần tử đầu tiên khớp hoặc undefined; <code>reduce</code> gộp thành một giá trị.</li>
                            <li><code>forEach</code> chỉ duyệt, không trả về mảng biến đổi như map.</li>
                            <li>Destructuring lấy thuộc tính; spread tạo bản sao nông, không tự sao chép sâu.</li>
                        </ul>
                        <pre><code>function toggleCompleted(items, id) {
  return items.map((item) =>
    item.id === id
      ? { ...item, completed: !item.completed }
      : item
  );
}</code></pre>
                        <p>Không sửa trực tiếp mảng/object gốc khi cần giữ tính bất biến. Kiểm tra dữ liệu đầu vào, phần tử không tồn tại và danh sách rỗng.</p>
                        <div class="lesson-callout"><strong>Bài tập:</strong> xây dựng <code>study-tracker.js</code> với addItem, toggleCompleted và getStudySummary; trả mảng/object mới và tính tổng phút của mục đã hoàn thành.</div>`,
                    quiz: {
                        question: "Phương thức nào tạo một mảng mới gồm các phần tử thỏa điều kiện?",
                        options: ["filter", "forEach", "findIndex"],
                        answer: 0,
                        explanation: "filter trả về mảng mới chứa các phần tử mà callback cho kết quả đúng."
                    }
                },
                {
                    id: "2-3",
                    title: "DOM, sự kiện, Promise và fetch",
                    duration: "26 phút",
                    content: `
                        <p class="lesson-lead">DOM biểu diễn tài liệu thành cây đối tượng. JavaScript có thể chọn phần tử, cập nhật nội dung và lắng nghe sự kiện để xây dựng trải nghiệm tương tác.</p>
                        <pre><code>form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  const item = document.createElement("li");
  item.textContent = title;
  list.appendChild(item);
});</code></pre>
                        <p>Dùng <code>textContent</code> cho văn bản người dùng; tránh chèn nội dung không tin cậy qua innerHTML. Event delegation hữu ích với danh sách tạo động. <code>preventDefault()</code> ngăn hành vi mặc định; <code>stopPropagation()</code> chặn sự kiện nổi bọt.</p>
                        <h2>Fetch có xử lý lỗi</h2>
                        <pre><code>async function loadTopics(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(\`HTTP \${response.status}\`);
  }
  return response.json();
}</code></pre>
                        <p>HTTP 404/500 không tự làm fetch reject; cần kiểm tra <code>response.ok</code>. Dùng try/catch để báo lỗi, trạng thái loading và thử lại phù hợp; tránh che lỗi bằng dữ liệu thành công giả.</p>
                        <div class="lesson-callout"><strong>Bài tập:</strong> làm danh sách mục tiêu học tập: thêm mục không reload, tải JSON mẫu có trạng thái lỗi, đánh dấu hoàn thành hoặc xóa.</div>`,
                    quiz: {
                        question: "Vì sao cần kiểm tra response.ok sau fetch()?",
                        options: ["Vì phản hồi HTTP 404/500 vẫn có thể hoàn tất Promise bình thường", "Để trình duyệt tự tải lại trang", "Để chuyển response thành HTML"],
                        answer: 0,
                        explanation: "fetch chỉ reject với lỗi mạng; mã HTTP lỗi cần được kiểm tra riêng."
                    }
                }
            ]
        },
        {
            id: "module-3",
            vietnameseTitle: "Học phần 3: Git, GitHub và cộng tác",
            lessons: [
                {
                    id: "3-1",
                    title: "Working directory, staging, commit và branch",
                    duration: "20 phút",
                    content: `
                        <p class="lesson-lead">Git ghi lại lịch sử thay đổi để bạn thử nghiệm, rà soát và cộng tác. Thay đổi đi qua ba vùng: working directory, staging area và repository chứa các commit.</p>
                        <pre><code>git status
git add index.html styles.css
git commit -m "feat: add responsive course cards"
git log --oneline -n 5</code></pre>
                        <p>Tạo nhánh cho từng tính năng giúp tách công việc khỏi nhánh chính. Merge conflict xảy ra khi hai nhánh sửa cùng vùng không tương thích; đọc dấu đánh dấu, giữ nội dung đúng, chạy kiểm tra rồi mới commit.</p>
                        <pre><code>git switch -c feature/contact-form
# Chỉnh sửa và kiểm tra
git add .
git commit -m "feat: add contact form"
git switch main
git merge feature/contact-form</code></pre>
                        <div class="lesson-callout"><strong>Bài tập:</strong> tạo repo thực hành, README, notes và .gitignore; commit đầu, tạo nhánh checklist, commit và merge về main.</div>`,
                    quiz: {
                        question: "Vùng staging trong Git dùng để làm gì?",
                        options: ["Chọn thay đổi sẽ được ghi vào commit tiếp theo", "Chạy ứng dụng web", "Lưu cấu hình máy chủ từ xa"],
                        answer: 0,
                        explanation: "Staging area cho phép chọn lọc các thay đổi trước khi tạo commit."
                    }
                },
                {
                    id: "3-2",
                    title: "Remote, push/pull và Pull Request",
                    duration: "22 phút",
                    content: `
                        <p class="lesson-lead">Remote kết nối repository cục bộ với repository từ xa. <code>push</code> gửi commit lên remote; <code>fetch</code> tải thông tin mới để xem xét; <code>pull</code> tải và tích hợp thay đổi vào nhánh hiện tại.</p>
                        <pre><code>git remote add origin https://github.com/user/repo.git
git branch -M main
git push -u origin main</code></pre>
                        <h2>Quy trình Pull Request</h2>
                        <ol class="step-list"><li>Cập nhật main và tạo nhánh tính năng.</li><li>Commit các thay đổi nhỏ, có thông điệp rõ nghĩa.</li><li>Push nhánh và mở Pull Request mô tả thay đổi, cách kiểm thử.</li><li>Rà soát diff, sửa phản hồi, chạy kiểm tra rồi merge.</li><li>Cập nhật main cục bộ sau khi PR được merge.</li></ol>
                        <p>Nếu push bị từ chối do remote có commit mới, fetch và xem xét thay đổi trước khi merge/rebase; không ghi đè lịch sử một cách tùy tiện.</p>
                        <div class="lesson-callout"><strong>Bài tập:</strong> đẩy repo thực hành lên GitHub, tạo nhánh update-readme, mở PR, xem Files changed, merge và đồng bộ main.</div>`,
                    quiz: {
                        question: "Điểm mạnh của git fetch so với pull là gì?",
                        options: ["Tải thông tin remote để xem xét mà chưa tự tích hợp vào nhánh hiện tại", "Xóa nhánh remote", "Tạo commit tự động"],
                        answer: 0,
                        explanation: "fetch cập nhật thông tin remote nhưng không tự merge vào nhánh hiện tại."
                    }
                }
            ]
        },
        {
            id: "module-4",
            vietnameseTitle: "Học phần 4: HTML ngữ nghĩa, accessibility và CSS",
            lessons: [
                {
                    id: "4-1",
                    title: "HTML ngữ nghĩa, form và khả năng tiếp cận",
                    duration: "23 phút",
                    content: `
                        <p class="lesson-lead">Thẻ ngữ nghĩa giúp trình duyệt, công cụ tìm kiếm và công nghệ hỗ trợ hiểu cấu trúc trang. Dùng header, nav, main, article, section, aside và footer theo vai trò; phân cấp heading rõ ràng và không bỏ qua trạng thái focus.</p>
                        <h2>Biểu mẫu tốt</h2>
                        <ul><li>Liên kết label với input bằng for/id; nhóm radio/checkbox liên quan bằng fieldset/legend.</li><li>Dùng type, required, minlength, maxlength và pattern phù hợp.</li><li>Gắn hướng dẫn với aria-describedby và thông báo lỗi dễ nhận biết.</li><li>Dùng button cho hành động; liên kết cho điều hướng; bảo đảm focus-visible.</li></ul>
                        <pre><code>&lt;label for="student-email"&gt;Email&lt;/label&gt;
&lt;input id="student-email" name="email" type="email"
  required aria-describedby="email-hint"&gt;
&lt;small id="email-hint"&gt;Nhập email hợp lệ.&lt;/small&gt;</code></pre>
                        <div class="lesson-callout"><strong>Bài tập:</strong> tạo form đăng ký với tên, email, cấp độ, checkbox đồng ý; dùng label, validation, fieldset/legend và focus-visible.</div>`,
                    quiz: {
                        question: "Cách nào giúp người dùng trình đọc màn hình biết ô nhập tương ứng với nhãn nào?",
                        options: ["Liên kết label for với input id", "Chỉ dùng placeholder", "Đặt màu chữ khác"],
                        answer: 0,
                        explanation: "for/id tạo liên kết ngữ nghĩa rõ ràng giữa label và trường nhập."
                    }
                },
                {
                    id: "4-2",
                    title: "Specificity, pseudo-class và chuyển động CSS",
                    duration: "23 phút",
                    content: `
                        <p class="lesson-lead">Cascade giải quyết xung đột CSS dựa trên nguồn, importance, specificity và thứ tự. Giữ selector gọn, tránh lạm dụng ID và <code>!important</code> để giao diện dễ bảo trì.</p>
                        <ul><li>Type selector có độ ưu tiên thấp hơn class/attribute/pseudo-class; ID thường có độ ưu tiên cao.</li><li>Pseudo-class như :hover, :focus-visible, :disabled và :checked chọn trạng thái.</li><li>Pseudo-element ::before/::after tạo phần trang trí; cần content.</li></ul>
                        <pre><code>.feature-card {
  transition: transform .2s ease, box-shadow .2s ease;
}
.feature-card:hover { transform: translateY(-4px); }
.action-btn:focus-visible { outline: 2px solid #0f172a; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms; transition-duration: .01ms; }
}</code></pre>
                        <p>Ưu tiên transform/opacity cho chuyển động nhẹ; tôn trọng cài đặt giảm chuyển động. Hãy kiểm tra hover, focus bàn phím, disabled và responsive chứ không chỉ trạng thái mặc định.</p>
                        <div class="lesson-callout"><strong>Bài tập:</strong> tạo lưới ba thẻ dùng pseudo-element làm nhãn, focus-visible và animation nhẹ có hỗ trợ prefers-reduced-motion.</div>`,
                    quiz: {
                        question: "Khi xây dựng hiệu ứng CSS, lựa chọn nào thường thân thiện hơn với người bật giảm chuyển động?",
                        options: ["Tôn trọng prefers-reduced-motion và giảm/tắt animation", "Bắt buộc chạy animation liên tục", "Chỉ đổi mọi kích thước phần tử"],
                        answer: 0,
                        explanation: "prefers-reduced-motion cho phép giao diện giảm chuyển động theo cài đặt người dùng."
                    }
                }
            ]
        },
        {
            id: "module-5",
            vietnameseTitle: "Học phần 5: React cơ bản",
            lessons: [
                {
                    id: "5-1",
                    title: "JSX, Component và Props",
                    duration: "22 phút",
                    content: `
                        <p class="lesson-lead">React tổ chức giao diện thành component có thể tái sử dụng. Component thường là hàm viết hoa chữ đầu và trả JSX. Trong JSX dùng className thay class, htmlFor thay for và bọc biểu thức JavaScript trong ngoặc nhọn.</p>
                        <pre><code>function CourseCard({ title, duration, level = "Beginner", children }) {
  return (
    &lt;article className="course-card"&gt;
      &lt;h2&gt;{title}&lt;/h2&gt;
      &lt;p&gt;{duration} · {level}&lt;/p&gt;
      {children}
    &lt;/article&gt;
  );
}</code></pre>
                        <p>Props truyền dữ liệu một chiều từ cha xuống con; component nhận không sửa trực tiếp props. Dùng destructuring và giá trị mặc định rõ ràng; bọc nhiều phần tử bằng một phần tử gốc hoặc Fragment.</p>
                        <div class="lesson-callout"><strong>Bài tập:</strong> viết CourseCard nhận title, duration, isCompleted và children; render ít nhất ba thẻ từ một mảng.</div>`,
                    quiz: {
                        question: "Props trong React nên được sử dụng theo cách nào?",
                        options: ["Component con đọc dữ liệu được truyền từ cha, không sửa trực tiếp props", "Component con luôn thay đổi props để cập nhật cha", "Props chỉ dùng để định dạng CSS"],
                        answer: 0,
                        explanation: "Props là dữ liệu đầu vào theo luồng một chiều và được xem là bất biến ở component nhận."
                    }
                },
                {
                    id: "5-2",
                    title: "useState, sự kiện và render có điều kiện",
                    duration: "24 phút",
                    content: `
                        <p class="lesson-lead">State là dữ liệu nội bộ thay đổi theo thời gian; cập nhật state làm React render lại. Hook phải được gọi ở cấp cao nhất của component hoặc custom hook, không nằm trong điều kiện/vòng lặp.</p>
                        <pre><code>const [count, setCount] = useState(0);
function increment() {
  setCount((previous) => previous + 1);
}
return (
  &lt;button type="button" onClick={increment}&gt;
    Đã hoàn thành: {count}
  &lt;/button&gt;
);</code></pre>
                        <p>Sự kiện JSX dùng camelCase như onClick/onSubmit. Truyền tham chiếu hàm thay vì gọi hàm lúc render. Có thể dùng toán tử ba ngôi, && hoặc return sớm để xử lý trạng thái loading, empty và error.</p>
                        <p>Không mutate mảng/object state; tạo bản mới. Khi giá trị tiếp theo phụ thuộc giá trị trước, dùng updater function để tránh stale state trong quá trình batching.</p>
                        <div class="lesson-callout"><strong>Bài tập:</strong> tạo danh sách học tập với bộ lọc all/completed/active, nút bật/tắt tóm tắt và empty state.</div>`,
                    quiz: {
                        question: "Khi cập nhật state dựa trên giá trị trước đó, cách nào đáng tin cậy?",
                        options: ["setCount((previous) => previous + 1)", "Sửa trực tiếp state hiện tại", "Gọi setCount trong lúc render"],
                        answer: 0,
                        explanation: "Updater function nhận state mới nhất và phù hợp khi phép cập nhật phụ thuộc giá trị trước."
                    }
                },
                {
                    id: "5-3",
                    title: "Render danh sách, key và controlled form",
                    duration: "24 phút",
                    content: `
                        <p class="lesson-lead">Khi render danh sách bằng map, mỗi phần tử cần key ổn định để React nhận biết phần tử thêm, đổi thứ tự hoặc bị xóa. Ưu tiên ID từ dữ liệu; tránh index nếu danh sách có thể thay đổi.</p>
                        <p>Controlled form gắn value của input/select với state và cập nhật qua onChange. Khi submit, gọi preventDefault, trim dữ liệu, hiển thị lỗi rõ ràng, thêm mục với ID duy nhất rồi reset trường.</p>
                        <pre><code>function addItem(items, newItem) {
  return [...items, newItem];
}
function removeItem(items, id) {
  return items.filter((item) => item.id !== id);
}</code></pre>
                        <p>Dùng các thao tác bất biến để thêm, bật/tắt hoặc xóa phần tử. Có thể dùng crypto.randomUUID() nếu môi trường hỗ trợ hoặc dùng giải pháp ID phù hợp với ứng dụng.</p>
                        <div class="lesson-callout"><strong>Bài tập:</strong> trình quản lý mục tiêu có ô nhập và select được điều khiển bằng state, thêm/xóa/đánh dấu hoàn thành và key={item.id}.</div>`,
                    quiz: {
                        question: "Vì sao nên ưu tiên key ổn định như item.id thay vì index?",
                        options: ["Giúp React nhận diện đúng phần tử khi danh sách được chèn, xóa hoặc sắp xếp", "Làm CSS tự responsive", "Bảo đảm mọi phần tử không bao giờ render lại"],
                        answer: 0,
                        explanation: "ID ổn định giúp React theo dõi danh tính phần tử qua các lần render."
                    }
                }
            ]
        },
        {
            id: "module-6",
            vietnameseTitle: "Học phần 6: React nâng cao và kiểm thử",
            lessons: [
                {
                    id: "6-1",
                    title: "useEffect, cleanup, Context và Reducer",
                    duration: "26 phút",
                    content: `
                        <p class="lesson-lead">useEffect đồng bộ component với hệ thống bên ngoài như API, timer hoặc subscription. Mảng dependency điều khiển lúc effect chạy lại; mọi giá trị reactive được dùng trong effect cần được xét phù hợp.</p>
                        <pre><code>useEffect(() => {
  const controller = new AbortController();
  async function load() {
    try {
      const response = await fetch(endpoint, { signal: controller.signal });
      if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
      setTopics(await response.json());
    } catch (error) {
      if (error.name !== "AbortError") setError(error.message);
    }
  }
  load();
  return () => controller.abort();
}, [endpoint]);</code></pre>
                        <p>Cleanup hủy request/listener/timer khi dependency đổi hoặc component unmount. Không dùng effect để tính giá trị có thể suy ra trực tiếp trong render. Context chia sẻ dữ liệu xuyên cây component; reducer gom các chuyển đổi state theo action.</p>
                        <div class="lesson-callout"><strong>Bài tập:</strong> tạo data viewer có loading/error/success, hủy fetch bằng AbortController và ThemeContext dùng bởi ít nhất hai component.</div>`,
                    quiz: {
                        question: "Khi một effect đăng ký event listener, điều gì cần có để tránh giữ listener cũ?",
                        options: ["Hàm cleanup để gỡ listener", "Chạy effect sau mỗi render vô hạn", "Sửa trực tiếp DOM trong mọi component"],
                        answer: 0,
                        explanation: "Cleanup dọn tài nguyên trước lần chạy effect tiếp theo hoặc khi component unmount."
                    }
                },
                {
                    id: "6-2",
                    title: "Custom Hook, tối ưu render và component test",
                    duration: "27 phút",
                    content: `
                        <p class="lesson-lead">Custom Hook bắt đầu bằng use và đóng gói logic có state/effect để dùng lại. Mỗi component gọi hook có state riêng, trừ khi logic kết nối một nguồn chia sẻ bên ngoài.</p>
                        <ul><li>React.memo có thể bỏ qua render khi props nông không đổi.</li><li>useMemo ghi nhớ kết quả phép tính; useCallback giữ tham chiếu hàm.</li><li>Chỉ tối ưu khi có lý do đo lường hoặc cần ổn định tham chiếu; không bọc mọi thứ máy móc.</li></ul>
                        <p>Component test nên quan sát hành vi người dùng: render, bấm nút, nhập liệu và xác minh nội dung/role. Tránh gắn test quá chặt vào state hoặc chi tiết triển khai nội bộ.</p>
                        <div class="lesson-callout"><strong>Bài tập:</strong> viết useLocalStorage hoặc useToggle; kiểm thử tương tác bằng Vitest/Jest và React Testing Library, hoặc lập checklist hành vi nếu chưa có test runner.</div>`,
                    quiz: {
                        question: "Nên dùng useMemo/useCallback khi nào?",
                        options: ["Khi có lý do rõ ràng như phép tính tốn kém hoặc tham chiếu ổn định cần thiết", "Cho mọi biến và hàm trong mọi component", "Để thay thế hoàn toàn useState"],
                        answer: 0,
                        explanation: "Tối ưu có chủ đích; memoization không cần thiết có thể làm code phức tạp hơn."
                    }
                }
            ]
        },
        {
            id: "module-7",
            vietnameseTitle: "Học phần 7: UX/UI, wireframe và prototype",
            lessons: [
                {
                    id: "7-1",
                    title: "User flow, thứ bậc thị giác và trạng thái giao diện",
                    duration: "24 phút",
                    content: `
                        <p class="lesson-lead">UX tập trung vào luồng, cấu trúc thông tin và khả năng đạt mục tiêu; UI tập trung vào cách trình bày và tương tác. Front-End Developer cần hiểu quyết định thiết kế để phát hiện trạng thái biên trước khi hiện thực hóa.</p>
                        <ol class="step-list"><li>Xác định người dùng, mục tiêu và rào cản.</li><li>Vẽ user flow happy path cùng nhánh lỗi/hủy/quay lại.</li><li>Dựng low-fidelity wireframe để chốt bố cục và thứ bậc.</li><li>Hoàn thiện UI/prototype với trạng thái default, hover, active, disabled, error và empty.</li></ol>
                        <p>Visual hierarchy dẫn mắt bằng kích thước, độ đậm, tương phản và vị trí. Whitespace giảm tải nhận thức; consistency giúp hành động cùng loại dễ nhận biết. Thiết kế cần tính đến mobile, loading, empty, lỗi mạng và nội dung dài.</p>
                        <div class="lesson-callout"><strong>Bài tập:</strong> thiết kế luồng 3–5 bước và wireframe cho desktop/mobile của danh sách khóa học; ghi ít nhất ba trạng thái như empty, loading và validation error.</div>`,
                    quiz: {
                        question: "Vì sao cần thiết kế cả trạng thái empty và error, không chỉ happy path?",
                        options: ["Để giao diện hướng dẫn người dùng khi chưa có dữ liệu hoặc thao tác thất bại", "Để tăng số lượng màu sắc", "Để tránh kiểm thử trên mobile"],
                        answer: 0,
                        explanation: "Trạng thái biên giúp trải nghiệm rõ ràng khi dữ liệu rỗng, tải lỗi hoặc nhập không hợp lệ."
                    }
                }
            ]
        },
        {
            id: "module-8",
            vietnameseTitle: "Học phần 8: Capstone phát triển ứng dụng Front-End",
            lessons: [
                {
                    id: "8-1",
                    title: "Lập kế hoạch MVP, component và bàn giao capstone",
                    duration: "35 phút",
                    content: `
                        <p class="lesson-lead">Capstone kết hợp UX flow, HTML/CSS responsive, dữ liệu bất đồng bộ, React state/effect, Git và kiểm thử. Làm MVP ổn định trước khi thêm tính năng phụ.</p>
                        <h2>Kế hoạch triển khai</h2>
                        <ol class="step-list"><li>Chọn 3–4 tính năng cốt lõi và mô hình dữ liệu có id/title/category/status/updatedAt.</li><li>Tách component theo trách nhiệm: Layout/Navigation, Search/Filter/Form, List/Card và Detail/Summary.</li><li>Quyết định dữ liệu nào thuộc state, dữ liệu nào suy dẫn và dữ liệu nào cần lưu bền vững.</li><li>Xử lý loading, empty, error và validation; kiểm tra responsive, keyboard/focus và label.</li><li>Viết test/checklist cho luồng chính, commit nhỏ có nghĩa và cập nhật README.</li></ol>
                        <p>Ví dụ dự án: quản lý lịch học, đặt lịch dịch vụ hoặc danh mục sản phẩm có tìm kiếm/lọc và yêu thích. Tránh dồn toàn bộ fetch, filter, form và state vào một component quá lớn.</p>
                        <div class="lesson-callout"><strong>Bài tập capstone:</strong> tạo ứng dụng có ít nhất hai tương tác cốt lõi, dữ liệu lưu hoặc tải rõ ràng, trạng thái giao diện đầy đủ, chạy tốt mobile/desktop và có 1–2 test/checklist.</div>`,
                    quiz: {
                        question: "Bước phù hợp trước khi thêm nhiều tính năng phụ vào capstone là gì?",
                        options: ["Hoàn thiện MVP và các luồng cốt lõi ổn định", "Đưa mọi logic vào App.jsx", "Bỏ qua trạng thái lỗi"],
                        answer: 0,
                        explanation: "Hoàn thành MVP trước giúp giảm rủi ro dự án dang dở và dễ kiểm thử."
                    }
                }
            ]
        },
        {
            id: "module-9",
            vietnameseTitle: "Học phần 9: Giải thuật và chuẩn bị phỏng vấn",
            lessons: [
                {
                    id: "9-1",
                    title: "Big O, câu hỏi Front-End và kiểm tra tổng kết",
                    duration: "32 phút",
                    content: `
                        <p class="lesson-lead">Trong phỏng vấn, hãy làm rõ đầu vào/đầu ra và trường hợp biên trước khi viết code. Nêu ý tưởng và độ phức tạp, viết giải pháp dễ đọc, rồi dry-run với dữ liệu thường và dữ liệu biên.</p>
                        <pre><code>function findFirstUniqueChar(text) {
  const counts = new Map();
  for (const char of text) {
    counts.set(char, (counts.get(char) ?? 0) + 1);
  }
  for (const char of text) {
    if (counts.get(char) === 1) return char;
  }
  return null;
}</code></pre>
                        <p>Ví dụ này chạy O(n) thời gian và O(k) bộ nhớ với k là số ký tự khác nhau. Kiểm tra chuỗi rỗng, ký tự lặp và trường hợp không có ký tự duy nhất.</p>
                        <h2>Chủ đề thường gặp</h2>
                        <ul><li>JavaScript: let/const/var, closure, this, Event Loop, Promise và async/await.</li><li>React: props/state, key, useEffect cleanup, useMemo/useCallback và derived state.</li><li>Web: box model, Flexbox/Grid, semantic HTML, accessibility, hiệu năng và tránh XSS khi xử lý dữ liệu.</li></ul>
                        <p>Trình bày dự án theo cấu trúc vấn đề → giải pháp → đánh đổi/giới hạn → điều sẽ cải thiện. Nói rõ cách kiểm thử thay vì chỉ đọc thuộc định nghĩa.</p>
                        <div class="lesson-callout"><strong>Bài tập:</strong> giải findFirstUniqueChar, nêu Big O và trả lời ngắn khi nào dùng useState/useEffect cùng một lỗi effect thường gặp.</div>`,
                    quiz: {
                        questions: [
                            { question: "Với findFirstUniqueChar dùng hai lượt duyệt và Map đếm tần suất, độ phức tạp thời gian là gì?", options: ["O(n)", "O(n²)", "O(1) với mọi đầu vào"], answer: 0, explanation: "Hai lượt duyệt tuyến tính vẫn có thời gian O(n)." },
                            { question: "React key có vai trò gì trong danh sách?", options: ["Giúp React nhận diện danh tính phần tử giữa các lần render", "Lưu dữ liệu vào localStorage", "Tạo CSS responsive"], answer: 0, explanation: "Key ổn định giúp React đối chiếu phần tử của danh sách." },
                            { question: "Một vấn đề thường gặp khi dùng useEffect là gì?", options: ["Bỏ dependency cần thiết gây stale value hoặc chạy lặp ngoài ý muốn", "Dùng semantic HTML", "Tạo component có props"], answer: 0, explanation: "Dependency thiếu/sai có thể khiến effect dùng giá trị cũ hoặc đồng bộ không như mong muốn." },
                            { question: "Câu trả lời phỏng vấn về dự án nên có cấu trúc nào?", options: ["Vấn đề, giải pháp, đánh đổi/giới hạn và cải thiện tiếp theo", "Chỉ đọc toàn bộ mã nguồn", "Chỉ nói tên framework"], answer: 0, explanation: "Cấu trúc này thể hiện tư duy kỹ thuật và khả năng đánh giá giải pháp." },
                            { question: "Bài capstone hoàn chỉnh nên xác minh điều gì ngoài giao diện mặc định?", options: ["Responsive, keyboard/focus, trạng thái empty/error và luồng chính", "Chỉ màu nền trên màn hình desktop", "Không cần kiểm tra dữ liệu"], answer: 0, explanation: "Kiểm thử các trạng thái và kích thước giúp phát hiện lỗi người dùng thực tế gặp." }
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
                        <p class="lesson-lead">Video bổ trợ giới thiệu Python, những người có thể học ngôn ngữ này và thời gian học dự kiến. Đây là tài liệu tham khảo thêm bên cạnh khóa học phát triển giao diện người dùng Meta.</p>
                        <video class="lesson-video" controls preload="metadata" playsinline aria-label="Video giới thiệu học Python">
                            <source src="assets/videos/google-data-analytics-python-intro.mp4" type="video/mp4">
                            Trình duyệt của bạn không hỗ trợ phát video MP4.
                        </video>
                        <p class="lesson-video-note">Dùng các nút điều khiển trên video để phát, tạm dừng hoặc điều chỉnh âm lượng. Đây là tài liệu bổ trợ, không phải nội dung chứng chỉ chính thức của Meta.</p>`
                }
            ]
        }
    ]
};
