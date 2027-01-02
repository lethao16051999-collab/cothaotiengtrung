# Trang web cô Thảo tiếng Trung — quy tắc cho Claude

## Trang khóa mật khẩu (từ 25/11/2026)
Các thư mục sau chỉ được chứa bản **đã mã hóa**: `on-thi-hsk6/`, `luyen-viet-hsk6/`.

- Thêm hoặc sửa một trang trong các thư mục này: làm bản gốc ở ngoài repo, rồi khóa bằng
  `KHOA_MK='<mật khẩu>' python3 tools/khoa-trang.py <file-gốc.html> <đích-trong-repo.html>`.
- Mật khẩu KHÔNG ghi vào repo, commit, file hay log. Hỏi cô Thảo mật khẩu khi cần.
- Tuyệt đối không commit bản chưa khóa vào các thư mục trên (lịch sử git công khai).

## PPT giáo trình (`ppt/`) — chỉ học viên có mã
`ppt/` KHÔNG mã hóa. Mỗi file slide phải có đoạn script chặn ngay sau thẻ `<head>` (chép từ một file có sẵn trong `ppt/`): chưa có mã học viên (`ct_trk_me`) thì chuyển về `../#ma`. Nút PPT trên trang chủ (`js/ppt.js`) cũng đòi mã trước khi mở.
- Muốn sửa một trang đã khóa: cần file gốc; nếu không có, giải mã bằng mật khẩu (thuật toán trong `tools/khoa-trang.py`: base64 → salt 16 byte, iv 12 byte, AES-256-GCM, PBKDF2-SHA256 250.000 vòng).

## Trang mục lục (trang ôn có nhiều mục, từ 9/12/2026)
Mọi trang mục lục mới (vd. Ôn thi HSK4, HSK5…) làm theo khung TAB NGANG đã duyệt, không tự nghĩ layout mới:
- Chép `tools/mau-trang-tab.html`, chỉ điền `window.TRANG` (ten, dau, mo_ta, nen, muc[] → the[]). Giao diện nằm ở `css/trang-tab.css` + `js/trang-tab.js`.
- Vào trang chỉ hiện các tab, chưa mở mục nào; bấm tab mới hiện ô bài; bấm lại thì đóng. Link `#ten-muc` mở sẵn tab đó.
- Ảnh nền: `nen:"/cothaotiengtrung/img/nen-co-ba-la.jpg"` (hoặc ảnh khác cô gửi); để trống = nền kem.
- Mẫu đang dùng thật: trang `on-thi-hsk6/` (bản khóa).

## Trang tuyển sinh (`tuyen-sinh/`, từ 12/12/2026)
- `du-lieu.js`: thông tin các lớp (công khai). `DANG_TUYEN` = các lớp hiện trên trang chủ (nút nhấp nháy) và trang danh sách. KHÔNG ghi học phí vào file này.
- Mỗi lớp một trang `<mã>.html` (chỉ đặt `window.LOP`), giao diện chung ở `lop.js` + `lop.css`.
- `tu-van.html` = Bảng tư vấn cho giáo viên (học phí, tin nhắn thông tin lớp, câu hỏi hỏi khách, mẫu trả lời) — bản ĐÃ KHÓA, mật khẩu giáo viên riêng (hỏi cô Thảo, không ghi vào repo). Sửa: giải mã bằng mật khẩu → sửa → khóa lại bằng `tools/khoa-trang.py`. Mở khóa xong, trang lưu học phí vào localStorage `ts_gv_phi` để máy giáo viên thấy giá trên các trang lớp.

## Kế hoạch bài giảng (tab trong ⚙ Quản trị, từ 19/12/2026)
- `js/kehoach.js`: tab và bảng một trang cho từng cấp (bản gốc ở `data/kehoach.js`, công khai).
- `js/kehoach-excel.js`: cấp nào cô tải file .xlsx lên thì hiện cả file nhiều trang tính, sửa trên trang, tải về lại. Nội dung lưu trong Google Sheets (loại `kh`, khóa `f<cấp>|…`).
- KHÔNG commit file kế hoạch có đề kiểm tra / bài mẫu vào repo (repo công khai). Kế hoạch mới: soạn .xlsx (dòng 1 = tiêu đề, dòng 2 = tên cột, cột đầu "Buổi" thì trang có ô chọn buổi) rồi gửi cô tải lên.

## Kế hoạch quay dựng (Quản trị › 🎬, từ 19/12/2026)
- Bảng kiểu Excel cho video TikTok/Facebook: trang Lịch tuần, Kho chủ đề (9 trụ cột, mỗi trụ cột một trang), Dạng thức, Tham khảo. Code `js/quaydung.js`, bản gốc `data/quaydung.js`.
- Cô sửa trên web thì lưu Google Sheets loại `qd` (mỗi trang một khóa: `tuan`, `k1`…`k9`, `kx`, `dt`, `tk`), mỗi trang dưới 45.000 ký tự. Bản trên Google Sheets được dùng thay bản gốc.
- Biến toàn cục dùng tiền tố `QDG`/`QD_`/`qd…` (tên `QD` đã có trong `js/app.js`).

## Bài đăng tuyển sinh (Quản trị › 🎯 Tuyển sinh › 📝 Bài đăng, từ 28/12/2026)
- Code và bài gốc: `js/baidang.js` (công khai, không ghi học phí, tên học viên). Cô sửa trên web thì lưu Google Sheets loại `ts`, khóa `bai`, dùng thay bài gốc: muốn thay cả bộ bài sau khi cô đã sửa thì sửa `BDG_DEF` và tăng `BDG_V` (xem ghi chú trong file; bộ cũ cất ở khóa `bai_cu`).
- Cách viết cô chọn (28/12/2026): ngắn, mở bằng nỗi lo của phụ huynh rồi đến cách lớp cô giải quyết; không dùng giọng hài. Sĩ số ghi 6–10 bạn.

## Nhóm đăng (Quản trị › 🎯 Tuyển sinh › 👥 Nhóm đăng, từ 28/12/2026)
- `js/nhomdang.js`: danh sách nhóm Facebook quanh Thanh Hà, mỗi ngày gợi ý 4 nhóm đã tham gia, nghỉ 3 ngày mới lặp. Lưu Google Sheets loại `ts`, khóa `nhom`. Không làm chức năng tự đăng vào nhóm (spam, dễ khóa tài khoản).

## Đóng vai nhân vật (`dong-vai/`, từ 28/12/2026)
- Mục "🎬 Đóng vai nhân vật" trong bài học, đứng ngay sau "🗣 Luyện nói" (cô Thảo chốt tên và vị trí). Code `js/dongvai.js`; số bài đã có ở `DVCO`.
- `dong-vai/hsk1.html` (Bài 1–15), `dong-vai/hsk2.html` (Bài 1–10), `dong-vai/hsk3.html` (Bài 1–18), `dong-vai/hsk4.html` (Bài 1–3): mỗi trang một file, chỉ học viên có mã (đoạn script chặn đầu file giống `ppt/`). Bản gốc là các artifact "Truyện bài khóa HSK1/HSK2/HSK3/HSK4" của cô; sửa ở đó xong thì cập nhật lại file tương ứng, giữ 4 chỗ riêng của web: script chặn, tên trang, link về, nút `bBack`.
- HSK3: Bài 10–12 (trong sách) nằm trong `hsk3.html`; Bài 1–9, 13–18 và mọi tình huống Công ty / Công xưởng của cả 18 bài nằm trong `dong-vai/hsk3-bai.js` (`window.H3`: `D`, `T`, `BAI`; sửa thì tăng `?v=`). Tình huống có `ng` (Sale, Kế toán, Công xưởng), `w` (từ chuyên ngành, tự thành đồ vật trên bàn và danh sách ở cửa vào). `sc` = bối cảnh, dạng `tên@bài` là mượn đồ vật của bài kia. Ký tự ẩn U+200B sau 还, 得 nghĩa là đọc huán, děi. Câu để trống phương án sai thì trang tự lấy câu khác trong bài. Mã bài hai chữ số dùng `BJ/SO_/GOC`, không cắt chuỗi theo vị trí.
- Quy tắc soạn tình huống nơi làm việc (cô Thảo chốt 02/01/2027): cùng mô típ và điểm ngữ pháp với bài khóa, lồng từ chuyên ngành khẩu ngữ người Trung Quốc thật sự dùng ở đó; Công ty thiên về khối văn phòng (sale, kế toán); ngữ pháp không khó hơn bài. Chỉ giữ ngữ pháp, không chép cốt truyện: phải là một việc có thật ở chỗ làm, không thay tên người rồi dùng lại câu của sách. Ngữ pháp chỉ dùng tới điểm đã học ở bài đó (đối chiếu `gp` trong `data/hsk1..3`): 把 từ Bài 10, 遍 Bài 10, bổ ngữ khả năng Bài 9, 被 Bài 14; 连…也 không có trong HSK1–3.
- HSK4 (`hsk4.html`): đoạn văn không có người nói thì AI Tiểu Ngữ kể (`solo:"para"`, người nghe ở `e`), câu dài của sách tách thành nhiều lượt nhưng ghép lại phải đúng nguyên văn. Mục lục HSK4 là `H4T`, `js/dongvai.js` chèn qua `h4Tabs`. Từ điển `D`, bài khóa `T`, bối cảnh `S4`, `SC`, `PL`, `KW`, đồ trên bàn `THEM`.
- Bản thu giọng học viên chỉ nằm trong trình duyệt, không gửi đi.
- **Đóng vai theo kịch bản** (một mình / theo cặp chung một máy, 31/12/2026): `dong-vai/kich-ban.js` + `kich-ban.css`, dùng chung cho 4 trang; sửa thì tăng `?v=` trong cả 4 trang. Lời Việt lấy thẳng từ `T[…].l`, bài mới tự có kịch bản, không phải soạn thêm.
- Vì vậy web có thêm chỗ riêng so với artifact gốc: thẻ link `kich-ban.css`, thẻ script `kich-ban.js`, khối `const KB=KichBan({…})` sau `faceInit()`, và mọi chỗ gọi `KB.` (faces, faceInit, render, look, end, click của #app). Cập nhật từ artifact thì chỉ chép dữ liệu bài (D, T, BAI, SC…), không chép đè cả file.

## File nghe giáo trình (từ 29/12/2026)
- `js/nghe-sgk.js`: đầu phần 📖 Bài khóa HSK1, HSK2 (Bài 1–15), HSK3 (Bài 1–18) có nút mở trình phát YouTube đúng bài. Mã video ở `NSGK[cấp][bài]`.
- Video của kênh khác nên chỉ nhúng, KHÔNG tách mp3 đưa vào repo.

## Đánh dấu và ghi chú đề HSKK5 (từ 29/12/2026)
- `on-thi/hskk/hskk5-danh-dau.js`: nút Đã đọc / Đã làm / Ghi chú trên từng đề của `hskk5-tra-loi-cau-hoi.html`. Lưu trên máy (`ct_gd_hskk5`); máy đã đăng nhập Quản trị thì đồng bộ Google Sheets loại `gd`, khóa `hskk5|<câu hỏi chữ Hán>`.
- Ghi chú gắn theo câu hỏi chữ Hán (`q.qs`): sửa hoặc gộp đề thì giữ câu cũ trong `q.qs` để không mất ghi chú.
- Cô bấm "📋 Sao chép mọi ghi chú" rồi dán vào chat để yêu cầu sửa bài. Không commit nội dung ghi chú vào repo.

## Chế độ ban đêm cả web (từ 30/12/2026)
- `js/ban-dem.js` nạp ngay sau `<meta charset>` trong `<head>` của mọi trang (đường dẫn tương đối theo độ sâu thư mục). Trang mới cũng phải thêm dòng này. Không gắn vào `ppt/` (slide chiếu lớp) và các trang khóa mật khẩu.
- Màu tối do Dark Reader (`js/lib/darkreader.min.js`, MIT) tự tính từ màu gốc, nên KHÔNG viết CSS tối riêng cho từng trang; chỉ chỗ nào ra màu sai mới thêm luật `html[data-dem] …`. Lưu ở `ct_dem`.
- Nút 🌙 nằm trong phần tử có `data-ban-dem` nếu trang có, không thì nổi ở góc dưới bên trái.

## Nghe rảnh tay HSKK5 (từ 30/12/2026)
- `on-thi/hskk/hskk5-ranh-tay.js`, mở bằng `#nghe` hoặc `#nghe-<mã đề>` trên `hskk5-tra-loi-cau-hoi.html`. File tiếng và phụ đề ở `on-thi/hskk/nghe/` (`<mã>.mp3`, `<mã>.json`, `ds.js` = danh sách đề đã có tiếng).
- Giọng đọc máy Kokoro v1.1-zh (Apache 2.0): giọng nữ zf_001 đọc bài, giọng nam zm_010 đọc đề; phát âm theo đúng pinyin ghi trong bài mẫu.
- Sửa chữ trong bài mẫu thì phải làm lại file tiếng + phụ đề của đề đó, nếu không lời đọc sẽ lệch với bài.
- Video mp4 từng đề KHÔNG đưa vào repo (nặng khoảng 0,5 GB).
- 31/12/2026: kho đủ 100/100 đề có bài mẫu và file nghe (67 đề thật, 33 đề mẫu/mô phỏng/dự đoán). Thêm đề mới thì phải có đủ: bài mẫu trong `DETAILS`, `done` trong `BANK`, mã trong `ORDER`, file tiếng + phụ đề, số giây trong `ds.js`, và sửa số đề ở `on-thi/index.html`.

## Bài test HSK1, HSK2 sau mỗi 3 bài (HSK2 từ 31/12/2026 thay trang Ôn tập; HSK1 từ 2/1/2027)
- HSK1 dùng chung code: `test-hsk1-b*.html` (đặt `CAP=1`), dữ liệu `data/hsk1/test3.js`, ô trong danh sách bài ở `data/hsk1/ot.js`. Từ vựng bỏ từ phụ (số đếm, thứ trong tuần, từ ôn lại) giống Test nhanh. Trang Giáo trình chuẩn (`hsk1/`) chưa có.
- `test-hsk2-b1-3.html` … `b13-15.html` (vỏ trang, chỉ đặt `BO`), code `js/test3bai.js`, giao diện `css/test3bai.css`, dữ liệu `data/hsk2/test3.js`. `on-tap-hsk2-b789.html`, `on-tap-hsk2-b10-12.html` chỉ còn chuyển hướng (giữ link cũ).
- Hai cách làm: "Học chữ Hán" (nhìn chữ Hán gõ phiên âm; ô sắp xếp chỉ chữ Hán) và "Chỉ học phiên âm" (nhìn nghĩa tiếng Việt gõ phiên âm; ô sắp xếp có thêm phiên âm).
- Trình tự (cô chốt): vào bài hỏi cách học trước, chưa hiện gì khác; rồi ① → ② → ③, phần sau khóa đến khi nộp phần trước, có dòng "👉 Tiếp theo" chỉ phần còn lại.
- ĐẠT = Từ vựng ≥ 90% + Ngữ pháp ≥ 90% + cô chấm ✓ video ở tab ✍ Chấm bài (cô Thảo chốt mức 90%). Không có phần Luyện nói trong bài test.
- Lưu vào Sổ theo dõi như "bài" 103, 106, 109, 112, 115 của HSK1 / HSK2 (100 + bài cuối); `gvBn` trong `js/theodoi.js` đổi thành "Test 7–9".
- Thêm câu sắp xếp: mỗi câu 5–6 cụm (cô chốt 2/1/2027, tách nhỏ hơn là quá khó), cụm chứa điểm ngữ pháp để riêng; đổi cách chia ô thì tăng `GV` trong `js/test3bai.js`; chỉ dùng từ đã học, ghi đủ mọi thứ tự đúng vào mảng đáp án.
