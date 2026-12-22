/* ===== HSK3 · Đề SBT (新HSK教程3 学练手册 · 模拟测练) gộp vào Test nhanh =====
   Từ 10/12/2026 mỗi bài một file riêng: data/hsk3/sbt/bNN.js. File này chỉ là mục lục (rất nhẹ);
   đề của bài nào chỉ tải khi học viên mở Test nhanh bài đó (js/sbt3.js → sbNeed), để trang không nặng.
   Thêm bài N: tạo data/hsk3/sbt/bNN.js (chép b01.js, đổi nội dung), thêm N vào SBT3N, tăng SBT3V;
   ảnh + mp3 để ở sbt-hsk3/bNN-*. Tranh D (ví dụ 第一部分) các bài giống nhau → dùng chung sbt-hsk3/b01-D.jpg.
   Câu: [số, đề (html), lựa chọn (mảng chữ; "ABCD"/"ABCDEF" = chỉ chữ cái), đáp án, chữ cái đã dùng ở ví dụ]
   Câu viết: [số, phần trước, pinyin, phần sau, đáp án]; đặt câu: [số, từ, ảnh, câu mẫu] (cô chấm, không tính điểm máy)
   py: pinyin cho các cụm chữ Hán ở phần Nghe (chế độ 2 kỹ năng bật pinyin), mỗi chữ một âm tiết, 儿 = "r". */
var SBT3=window.SBT3||{};
var SBT3N=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18],SBT3V=8;
