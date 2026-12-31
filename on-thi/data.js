/* Dữ liệu trang Ôn thi HSK 3.0 (on-thi/). Sửa nội dung ở đây, không cần sửa index.html.
   Nguồn bài viết: "新版HSK（1-6级）考试结构与样题示例" (汉考国际, công bố 12/2025, áp dụng 7/2026).
   Nguồn bài nói: đề mẫu 样卷 "中文水平考试 HSK（三/四/五/六级）口语" (中外语言交流合作中心).
   Mỗi cấp: n (số câu viết), t (phút), sec = [kỹ năng, phút, [dạng...]], noi = bài thi nói (HSK3–6).
   Mỗi dạng: k (mã, dùng làm khóa lưu tiến độ ct_ot_<cấp>_<k>), p (phần), c (câu số), d (mô tả), vd (câu ví dụ trong đề mẫu),
   href ("" = Sắp ra mắt), x (ghi chú), on (link bài giáo trình / ngữ pháp để ôn lại khi dưới 80%), chk (dạng chưa rõ).
   Thi thử: mảng THI[cấp] {t, d, href, tag, k}. Ghi chú/mẹo của cô cho từng cấp: TIP[cấp] (HTML). */
const OT={
 1:{n:40,t:40,ten:"Sơ cấp 1",tu:300,sec:[
  ["Nghe",12,[
   {k:"n1",p:"Phần 1",c:"1–5",d:"Nghe cụm từ, chọn tranh đúng (A–C)",vd:"三个苹果"},
   {k:"n2",p:"Phần 2",c:"6–10",d:"Nghe câu hỏi, chọn câu trả lời (A–C)",vd:"今天天气怎么样？ → 非常热"},
   {k:"n3",p:"Phần 3",c:"11–15",d:"Nghe hội thoại ngắn, chọn tranh phù hợp (A–F)",vd:"女：你好！ 男：你好，很高兴认识你！"},
   {k:"n4",p:"Phần 4",c:"16–20",d:"Nghe 1 câu và câu hỏi, chọn đáp án (A–C)",vd:"下午我去超市，我想买一些水果。问：说话人下午去哪里？ → 超市"}]],
  ["Đọc",20,[
   {k:"d1",p:"Phần 1",c:"21–25",d:"Đọc câu (có phiên âm), chọn tranh phù hợp (A–F)",vd:"我很喜欢这本书。"},
   {k:"d2",p:"Phần 2",c:"26–30",d:"Nối câu hỏi với câu trả lời (A–F)",vd:"你喝水吗？ → 好的，谢谢！"},
   {k:"d3",p:"Phần 3",c:"31–35",d:"Chọn từ điền vào chỗ trống (A–F)",vd:"你（叫）什么名字？"},
   {k:"d4",p:"Phần 4",c:"36–40",d:"Đọc câu, trả lời câu hỏi ★ (A–C)",vd:"请问现在几点了？ ★说话人想知道什么？ → 时间"}]]]},
 2:{n:60,t:60,ten:"Sơ cấp 2",tu:500,sec:[
  ["Nghe",17,[
   {k:"n1",p:"Phần 1",c:"1–5",d:"Nghe câu, chọn tranh đúng (A–C)",vd:"我每天坐公交车去上班。"},
   {k:"n2",p:"Phần 2",c:"6–15",d:"Nghe hội thoại, chọn tranh phù hợp (A–F)",vd:"男：你喜欢什么运动？ 女：我最喜欢踢足球。"},
   {k:"n3",p:"Phần 3",c:"16–25",d:"Nghe hội thoại và câu hỏi, chọn đáp án (A–C)",vd:"给您笔，请在这儿写一下您的姓名。问：女的要写什么？ → 姓名"}]],
  ["Đọc",25,[
   {k:"d1",p:"Phần 1",c:"26–30",d:"Đọc câu, chọn tranh phù hợp (A–F)",vd:"每个星期六，我都去打篮球。"},
   {k:"d2",p:"Phần 2",c:"31–35",d:"Chọn từ điền vào chỗ trống (A–F)",vd:"我来这里已经三年（多）了。"},
   {k:"d3",p:"Phần 3",c:"36–45",d:"Nối câu hỏi với câu trả lời (A–F)",vd:"李老师在哪儿？你看见他了吗？ → 他出去了，一会儿就回来。"},
   {k:"d4",p:"Phần 4",c:"46–50",d:"Đọc câu, chọn ý đúng cho câu ★ (A–C)",vd:"我爱跳舞，但跳得不太好。 ★他： → 喜欢跳舞"}]],
  ["Viết",10,[
   {k:"v1",p:"Phần 1",c:"51–55",d:"Chọn bộ kiện ghép thành chữ Hán hoàn chỉnh (A–F)",vd:"亻 + 十 → 什（么）",x:"Dạng mới: nhìn chữ thiếu một bộ phận, chọn bộ phận còn thiếu"},
   {k:"v2",p:"Phần 2",c:"56–60",d:"Nhìn phiên âm, viết chữ Hán vào chỗ trống",vd:"你想喝（chá）还是喝咖啡？ → 茶"}]]]},
 3:{n:70,t:83,ten:"Sơ cấp 3",tu:1000,sec:[
  ["Nghe",23,[
   {k:"n1",p:"Phần 1",c:"1–10",d:"Nghe hội thoại, chọn tranh phù hợp (A–F)",vd:"男：喂，请问张经理在吗？ 女：他正在开会……"},
   {k:"n2",p:"Phần 2",c:"11–20",d:"Nghe hội thoại và câu hỏi, chọn đáp án (A–C)",vd:"我奶奶住院了…… 问：男的的奶奶怎么了？ → 住院了",x:"11–15: hội thoại 2 câu · 16–20: hội thoại 4 câu"},
   {k:"n3",p:"Phần 3",c:"21–30",d:"Nghe đoạn văn ngắn, trả lời câu hỏi (A–C)",vd:"这里的夏天没那么热…… 问：那里秋季的天气怎么样？ → 凉快"}]],
  ["Đọc",30,[
   {k:"d1",p:"Phần 1",c:"31–40",d:"Nối câu với câu đáp / câu hỏi tương ứng (A–F)",vd:"他休假了，你有事可以给他发邮件。 ← 经理怎么不在办公室？"},
   {k:"d2",p:"Phần 2",c:"41–50",d:"Chọn từ điền vào câu / hội thoại (A–F)",vd:"洗手间（地方）小…… / 然后跟你们（一块儿）聊天儿。",x:"41–45: câu đơn · 46–50: hội thoại A–B"},
   {k:"d3",p:"Phần 3",c:"51–60",d:"Đọc hiểu đoạn văn, trả lời câu hỏi (A–C)",vd:"兴趣是最好的老师……",x:"51–56: đoạn ngắn 1 câu hỏi · 57–60: đoạn dài 2 câu hỏi"}]],
  ["Viết",20,[
   {k:"v1",p:"Phần 1",c:"61–65",d:"Nhìn phiên âm, viết chữ Hán vào chỗ trống",vd:"咱们（yě）打出租车吧。 → 也"},
   {k:"v2",p:"Phần 2",c:"66–70",d:"Nhìn tranh, dùng từ cho sẵn đặt câu",vd:"羽毛球 → 她每周末都去打羽毛球。",x:"Dạng mới (giống viết HSK4 cũ) · Máy chấm trước, cô chấm sau"}]]],
  noi:{t:15,cb:6,d:[
   {k:"o1",p:"Phần 1",c:"8 câu",d:"Nghe rồi nhắc lại nguyên câu (听后重复)",x:"Mỗi câu 10 giây"},
   {k:"o2",p:"Phần 2",c:"5 câu",d:"Nhìn tranh nói 1 câu (看图说话)",vd:"Tranh: người đàn ông đọc báo / cô gái gọi điện cạnh xe hỏng…",x:"Mỗi tranh 1 câu, 15 giây"},
   {k:"o3",p:"Phần 3",c:"2 câu",d:"Trả lời câu hỏi (回答问题)",vd:"请介绍一下你的一位家人。 / 你喜欢做什么样的工作？为什么？",x:"Chuẩn bị 3 phút, trả lời 1,5 phút mỗi câu"}]}},
 4:{n:70,t:85,ten:"Trung cấp 1",tu:2000,sec:[
  ["Nghe",20,[
   {k:"n1",p:"Phần 1",c:"1–14",d:"Nghe hội thoại, trả lời câu hỏi (A–D)",vd:"这趟出差只有我一个人去吗？…… → 任务复杂",x:"1–7: hội thoại 2 câu · 8–14: hội thoại 4 câu · bỏ dạng phán đoán đúng sai"},
   {k:"n2",p:"Phần 2",c:"15–32",d:"Nghe đoạn văn, trả lời 1–2 câu hỏi (A–D)",vd:"我今天要给爷爷寄点儿茶叶…… 问：说话人让弟弟帮忙做什么？ → 寄快递",x:"15–19: 1 câu hỏi · 20–32: mỗi đoạn 2 câu hỏi"}]],
  ["Đọc",30,[
   {k:"d1",p:"Phần 1",c:"33–42",d:"Chọn từ điền vào câu / hội thoại (A–E)",vd:"（打扰）一下，同学…… / 给你（倒）一杯？",x:"33–37: câu đơn · 38–42: hội thoại"},
   {k:"d2",p:"Phần 2",c:"43–57",d:"Đọc hiểu, trả lời câu ★ (A–D)",vd:"记课堂笔记有很多好处…… ★记课堂笔记的好处是： → 加强理解",x:"43–50: 1 câu hỏi · 51–57: mỗi đoạn 2 câu hỏi"},
   {k:"d3",p:"Phần 3",c:"58–64",d:"Chọn vế câu điền vào đoạn văn",vd:"卖的食物既新鲜又便宜，（而且服务也值得一提）。",x:"Dạng mới (giống HSK5 cũ) · bỏ dạng sắp xếp câu"}]],
  ["Viết",25,[
   {k:"v1",p:"Phần 1",c:"65–69",d:"Nhìn tranh, dùng từ cho sẵn đặt câu",vd:"结账 → 我没带现金，请问能用信用卡结账吗？",x:"Máy chấm trước, cô chấm sau"},
   {k:"v2",p:"Phần 2",c:"70",d:"Viết đoạn văn ít nhất 80 chữ theo đề",vd:"请写一篇不少于80字的短文，介绍一下你最难忘的一次旅行。",x:"Dạng mới (giống HSK5 cũ) · Cô chấm · 2' dàn ý – 10' viết – 3' kiểm tra"}]]],
  noi:{t:20,cb:10,d:[
   {k:"o1",p:"Phần 1",c:"2 câu",d:"Nghe đoạn ngắn rồi kể lại (听后复述)",x:"Mỗi câu 40 giây"},
   {k:"o2",p:"Phần 2",c:"1 câu",d:"Nhìn chuỗi 3 tranh, kể thành câu chuyện (看图说话)",vd:"Học nhóm → tốt nghiệp tung mũ → cùng nhau ăn mừng",x:"Chuẩn bị 3 phút, nói 2 phút"},
   {k:"o3",p:"Phần 3",c:"2 câu",d:"Trả lời câu hỏi (回答问题)",vd:"如果给你七天假，你打算怎么安排？ / 刚到一个新公司工作时，你会怎么做？",x:"Chuẩn bị 3,5 phút, trả lời 2 phút mỗi câu"}]}},
 5:{n:72,t:110,ten:"Trung cấp 2",tu:3600,sec:[
  ["Nghe",25,[
   {k:"n1",p:"Phần 1",c:"1–19",d:"Nghe hội thoại ngắn và dài, trả lời câu hỏi (A–D)",vd:"国庆节我想去参观国家博物馆…… → 提前线上预约",x:"1–10: 1 câu hỏi · 11–19: hội thoại dài nhiều câu hỏi"},
   {k:"n2",p:"Phần 2",c:"20–35",d:"Nghe đoạn văn, trả lời câu hỏi (A–D)",vd:"苏洵少时不爱读书…… → 把书藏起来",x:"Mỗi đoạn 2–3 câu hỏi"}]],
  ["Đọc",35,[
   {k:"d1",p:"Phần 1",c:"36–45",d:"Chọn từ / vế câu điền vào đoạn văn (A–D)",vd:"首先是方便。（比起其他交通工具），电动自行车……占地（面积）小"},
   {k:"d2",p:"Phần 2",c:"46–55",d:"Sắp xếp các đoạn A–E thành bài hoàn chỉnh",vd:"范仲淹苦读 → B A E D C",x:"Dạng mới: cần nắm trình tự thời gian, nhân – quả, liên kết ý"},
   {k:"d3",p:"Phần 3",c:"56–70",d:"Đọc hiểu bài dài, trả lời câu hỏi (A–D)",vd:"桑国亚与中国茶文化……（có câu hỏi nghĩa phần gạch chân）"}]],
  ["Viết",40,[
   {k:"v1",p:"Phần 1",c:"71",d:"Viết câu chuyện ít nhất 100 chữ theo 4 tranh",vd:"根据四张图，写出发生在李明和伙伴们身上的故事。",x:"Cô chấm"},
   {k:"v2",p:"Phần 2",c:"72",d:"Viết bài ít nhất 200 chữ theo đề",vd:"分享你曾经做过的一次尝试，以及你尝试后的感受。",x:"Cô chấm"}]]],
  noi:{t:23,cb:10,d:[
   {k:"o1",p:"Phần 1",c:"2 câu",d:"Nghe đoạn văn rồi kể lại (听后复述)",x:"Mỗi câu 1,5 phút"},
   {k:"o2",p:"Phần 2",c:"1 câu",d:"Nhìn chuỗi 3 tranh, kể thành câu chuyện (看图说话)",vd:"Bé ngã xe → bố đỡ yên tập đi → bé tự đạp, bố chạy theo",x:"Chuẩn bị 3 phút, nói 2 phút"},
   {k:"o3",p:"Phần 3",c:"2 câu",d:"Trả lời câu hỏi, nêu quan điểm (回答问题)",vd:"你认为互联网对你的生活产生了哪些影响？ / “活到老，学到老。”你是怎么理解的？",x:"Chuẩn bị 3,5 phút, trả lời 2,5 phút mỗi câu"}]}},
 6:{n:82,t:125,ten:"Trung cấp 3",tu:5400,sec:[
  ["Nghe",30,[
   {k:"n1",p:"Phần 1",c:"1–8",d:"Nghe đoạn ngắn, chọn câu đúng với nội dung (A–D)",vd:"全红婵再现“水花消失术”…… → 全红婵跳水技艺高超",x:"Nội dung thời sự Trung Quốc"},
   {k:"n2",p:"Phần 2",c:"9–28",d:"Nghe bài nói / đoạn văn dài, trả lời câu hỏi (A–D)",vd:"微专业……",x:"Mỗi bài 3–4 câu hỏi"},
   {k:"n3",p:"Phần 3",c:"29–40",d:"Nghe phỏng vấn, trả lời câu hỏi (A–D)",vd:"《我的阿勒泰》的改编与文旅融合……",x:"Mỗi bài phỏng vấn 3–4 câu hỏi"}]],
  ["Đọc",40,[
   {k:"d1",p:"Phần 1",c:"41–50",d:"Chọn từ điền vào đoạn văn (A–D)",vd:"梅兰芳非常（好学）……受到了很多（启发）"},
   {k:"d2",p:"Phần 2",c:"51–60",d:"Chọn vế câu điền vào đoạn văn (A–F)",vd:"“蓝色循环”…… → B F E C D",x:"Có 1 phương án nhiễu · bỏ dạng tìm câu sai (找病句)"},
   {k:"d3",p:"Phần 3",c:"61–80",d:"Đọc hiểu bài dài, trả lời câu hỏi (A–D)",vd:"无陪护病房……"}]],
  ["Viết",45,[
   {k:"v1",p:"Phần 1",c:"81",d:"Viết văn bản thực dụng ít nhất 150 chữ theo tình huống",vd:"写一则招租信息，找一名室友跟你合租。",x:"Thông báo / thư / tin đăng · Cô chấm"},
   {k:"v2",p:"Phần 2",c:"82",d:"Viết bài nêu quan điểm ít nhất 300 chữ",vd:"科学发展是会促进还是抑制人的全面发展？",x:"Cô chấm"}]]],
  noi:{t:23,cb:10,d:[
   {k:"o1",p:"Phần 1",c:"2 câu",d:"Nghe đoạn văn rồi kể lại (听后复述)",x:"Mỗi câu 1,5 phút"},
   {k:"o2",p:"Phần 2",c:"1 câu",d:"Nhìn chuỗi 4 tranh, kể thành câu chuyện (看图说话)",vd:"Khám bệnh → phẫu thuật → thăm bệnh → khỏe lại đi cùng gia đình",x:"Chuẩn bị 3 phút, nói 2 phút"},
   {k:"o3",p:"Phần 3",c:"2 câu",d:"Trả lời câu hỏi, nêu quan điểm (回答问题)",vd:"你和父母那一代人有什么相同和不同？ / “最好的投资就是投资自己”，你赞成吗？",x:"Chuẩn bị 3,5 phút, trả lời 2,5 phút mỗi câu"}]}}
};
/* Ôn lại khi dạng dưới 80%: dạng có trường `on` thì dẫn tới đó; không có thì dẫn về giáo trình của cấp (ONL).
   Link bài cụ thể ở trang chính: "../#bai/<mã cấp>/<số bài>" (mã cấp trang chính: 1 HSK1 · 2 HSK2 · 3 HSK3 · 4 HSK4 · 5 Mở rộng H4). */
const ONL={
 1:{t:"Giáo trình HSK1",href:"../#hoc/1"},
 2:{t:"Giáo trình HSK2",href:"../#hoc/2"},
 3:{t:"Giáo trình HSK3",href:"../#hoc/3"},
 4:{t:"Giáo trình HSK4",href:"../#hoc/4"},
 5:{t:"Ôn HSK5",href:"../on-hsk5/"},
 6:{t:"Luyện viết HSK6",href:"../luyen-viet-hsk6/"}};
/* Ôn luyện kiến thức nền (9/12/2026): ô thứ 5 ở bước chọn mục, chỉ hiện ở cấp có dữ liệu. Thêm cấp khác: NEN[cấp]=[...] */
const NEN={6:[
 {ma:"词汇",t:"Từ vựng · 1.800 từ mới cấp 6",d:"14 chủ đề: thẻ từ, trắc nghiệm nghĩa, chọn chữ, điền cụm từ, đoạn văn và bài tập.",href:"../on-thi-hsk6/on-tap.html#p1-tv"},
 {ma:"语法",t:"Ngữ pháp trọng tâm cấp 6",d:"26 điểm ngữ pháp theo đại cương 2025, lỗi người Việt hay gặp, 24 câu bài tập.",href:"../on-thi-hsk6/on-tap.html#p1-np"}]};
/* Tài liệu luyện đọc (11/12/2026): mục riêng ở bước chọn mục, chỉ hiện ở cấp có dữ liệu. Thêm cấp khác: DOC[cấp]=[...] */
const DOC={5:[
 {ma:"阅读",t:"Mandarin Bean · Bài đọc HSK5–6",d:"Bài đọc ngắn theo chủ đề: kinh tế, văn hóa, đời sống, tin tức; có tiêu đề giản thể/phồn thể và audio. Trang tiếng Anh, mở ở tab mới.",href:"https://mandarinbean.com/all-lessons/?jsf=epro-loop-builder&tax=category:5;post_tag:9"},
 {ma:"新闻",t:"Todaii Chinese · Đọc báo tiếng Trung",d:"Báo tiếng Trung dễ đọc cho người học, có pinyin, tra từ điển ngay khi đọc, thêm video; giao diện tiếng Việt. Mở ở tab mới.",href:"https://chinese.todaiinews.com/home?hl=vi"},
 {ma:"知乎",t:"知乎日报 · Zhihu Daily",d:"Bài viết tiếng Trung của người bản xứ, cập nhật hằng ngày về đời sống, khoa học, xã hội. Không có pinyin hay dịch – hợp với bạn đã vững HSK5, muốn tập đọc tài liệu thật. Mở ở tab mới.",href:"https://daily.zhihu.com/"}]};
/* Tài liệu luyện thêm theo kỹ năng, hiện dưới nhóm dạng (khóa không trùng Nghe/Đọc/Viết, vd "Từ vựng" = nhóm riêng ở đầu) trong mục Luyện theo dạng (9/12/2026). */
/* HSK2 chưa có bài luyện theo dạng: tạm dẫn sang 5 bài test sau mỗi 3 bài (31/12/2026). Có bài luyện rồi thì bỏ. */
const THEM={2:{"Bài test sau mỗi 3 bài":[
 {t:"Bài test HSK2 · Bài 1–3",d:"Từ vựng, ngữ pháp, thuyết trình. Đạt khi từ 90%.",href:"../test-hsk2-b1-3.html"},
 {t:"Bài test HSK2 · Bài 4–6",d:"Từ vựng, ngữ pháp, thuyết trình. Đạt khi từ 90%.",href:"../test-hsk2-b4-6.html"},
 {t:"Bài test HSK2 · Bài 7–9",d:"Từ vựng, ngữ pháp, thuyết trình. Đạt khi từ 90%.",href:"../test-hsk2-b7-9.html"},
 {t:"Bài test HSK2 · Bài 10–12",d:"Từ vựng, ngữ pháp, thuyết trình. Đạt khi từ 90%.",href:"../test-hsk2-b10-12.html"},
 {t:"Bài test HSK2 · Bài 13–15",d:"Từ vựng, ngữ pháp, thuyết trình. Đạt khi từ 90%.",href:"../test-hsk2-b13-15.html"}]}};
/* Bài luyện đã có: gắn href vào dạng tương ứng (đường dẫn tính từ on-thi/) */
OT[5].sec[2][2][0].href="../on-hsk5/ta-tranh.html";
/* HSK5 · Đọc: 3 dạng mở trang luyện đọc thi-thu/hsk5-doc.html#d1|d2|d3 (bộ 1: 8 bài cô soạn, có đáp án + giải thích, 11/12/2026) */
OT[5].sec[1][2].forEach(d=>{d.href="thi-thu/hsk5-doc.html#"+d.k;d.x=(d.x?d.x+" · ":"")+"Bộ 1 · có đáp án và giải thích"});
/* HSK6 Viết (câu 81 văn bản ứng dụng, câu 82 nghị luận): trang Luyện viết HSK6 (khóa mật khẩu) */
OT[6].sec[2][2][0].href="../luyen-viet-hsk6/";OT[6].sec[2][2][1].href="../luyen-viet-hsk6/";
OT[5].sec[2][2][0].x="Đang có flashcard + luyện dịch cụm tả tranh; bản 4 tranh sắp ra mắt · Cô chấm";
/* HSK3 · Nói: 3 dạng mở trang luyện nói HSKK3 (on-thi/hskk/hskk3-luyen-noi.html) */
OT[3].noi.d.forEach((d,i)=>{d.href="hskk/hskk3-luyen-noi.html#p"+(i+1)});
/* Thi thử full đề (tính giờ). Đề cũ dạng 2.0 ghi tag "Đề 2.0". k = khóa lưu điểm ct_ot_<cấp>_<k> (đề 3.0) */
const THI={
 1:[
  {t:"Thi thử HSK1 3.0 · Đề 1",d:"Full đề 40 câu theo cấu trúc mới: Nghe 20 (có file nghe, tranh) · Đọc 20, có in pinyin như đề thật. Đạt 80% mở đáp án, lời nghe (pinyin + nghĩa) và nghe lại từng câu.",href:"thi-thu/hsk1.html?d=hsk1-de1",tag:"3.0",k:"de1"},
  {t:"Thi thử HSK1 3.0 · Đề 2",d:"Full đề 40 câu: Nghe · Đọc có pinyin. Lưu ý: file nghe gốc thiếu câu 11–20 nên tạm khóa 10 câu này, máy chấm 30 câu.",href:"thi-thu/hsk1.html?d=hsk1-de2",tag:"3.0",k:"de2"}],
 2:[],
 3:[
  {t:"Thi thử HSK3 3.0 · Đề 1",d:"Full đề 70 câu theo cấu trúc mới: Nghe 30 (có file nghe, tranh) · Đọc 30 · Viết 10. Máy chấm 65 câu, đạt 80% mở đáp án + lời nghe + câu mẫu; câu 66–70 cô chấm.",href:"thi-thu/de3.html?d=hsk3-de1",tag:"3.0",k:"de1"},
  {t:"Thi thử HSK3 3.0 · Đề 2",d:"Full đề 70 câu theo cấu trúc mới: Nghe 30 (có file nghe, tranh) · Đọc 30 · Viết 10. Máy chấm 65 câu, đạt 80% mở đáp án + lời nghe + câu mẫu; câu 66–70 cô chấm.",href:"thi-thu/de3.html?d=hsk3-de2",tag:"3.0",k:"de2"}],
 4:[
  {t:"Thi thử HSK4 3.0 · Đề 1",d:"Full đề 70 câu theo cấu trúc mới: Nghe 32 (có file nghe) · Đọc 32 · Viết 6. Đạt 80% mở đáp án, lời nghe, câu mẫu 65–69 và bài mẫu câu 70.",href:"thi-thu/de.html?d=hsk4-de1",tag:"3.0",k:"de1"},
  {t:"Thi thử HSK4 3.0 · Đề 2",d:"Full đề 70 câu theo cấu trúc mới: Nghe 32 (có file nghe) · Đọc 32 · Viết 6. Đạt 80% mở đáp án, lời nghe, câu mẫu 65–69 và bài mẫu câu 70.",href:"thi-thu/de.html?d=hsk4-de2",tag:"3.0",k:"de2"}],
 5:[
  {t:"Thi thử HSK5 3.0 · Đề 1",d:"Full đề 72 câu theo cấu trúc mới: Nghe 35 (có file nghe; câu 17–35 giọng đọc máy do file gốc bị thiếu) · Đọc 35 · Viết 2 bài. Đạt 80% mở đáp án, lời nghe, bài văn mẫu.",href:"thi-thu/de.html?d=hsk5-de1",tag:"3.0",k:"de1"},
  {t:"Thi thử HSK5 3.0 · Đề 2",d:"Full đề 72 câu theo cấu trúc mới: Nghe 35 (có file nghe; câu 20–35 giọng đọc máy do file gốc bị thiếu) · Đọc 35 · Viết 2 bài. Đạt 80% mở đáp án, lời nghe, bài văn mẫu.",href:"thi-thu/de.html?d=hsk5-de2",tag:"3.0",k:"de2"},
  {t:"Thi thử HSK5 3.0 · Đề 3 · Đề review",d:"Đề review – cô soạn lại theo review của thí sinh đã thi thật (31/1 và 20/9/2026), không phải đề gốc: chủ đề nghe gần đề thật, đọc có 2 bài sắp xếp đoạn (dạng khó nhất), viết đúng 2 đề đã thi. File nghe giọng đọc máy. Đạt 80% mở đáp án, lời nghe, bài văn mẫu.",href:"thi-thu/de.html?d=hsk5-de3",tag:"Review",k:"de3"},
  {t:"Thử thách HSK5 · Đề 5 (bản trọng tâm)",d:"Từ vựng cốt lõi, cấu trúc trọng tâm, viết câu 99 và 100.",href:"../thu-thach-hsk5-de5.html",tag:"Đề 2.0"},
  {t:"Thử thách HSK5 · Đề 4",d:"Flashcard 4 chủ đề, sắp xếp câu, viết đoạn văn.",href:"../thu-thach-hsk5-de4.html",tag:"Đề 2.0"},
  {t:"Thử thách HSK5 · Đề 3",d:"Điền từ vào đoạn văn, chọn câu đúng, đọc hiểu.",href:"../thu-thach-hsk5-de3.html",tag:"Đề 2.0"},
  {t:"Thử thách từ vựng HSK5 · Đề 1–2",d:"Cặp từ dễ nhầm, từ trọng tâm, test gõ phiên âm.",href:"../thu-thach-hsk5.html",tag:"Đề 2.0"}],
 6:[
  {t:"Phòng thi HSK6 3.0 · Đề 1",d:"Thi thử full đề có đồng hồ. Cần mật khẩu của cô.",href:"../on-thi-hsk6/de-1.html",tag:"3.0"},
  {t:"Phòng thi HSK6 3.0 · Đề 2",d:"Thi thử full đề có đồng hồ. Cần mật khẩu của cô.",href:"../on-thi-hsk6/de-2.html",tag:"3.0"}]
};
/* Điểm mới so với đề 2.0 + mẹo của cô cho từng cấp (hiện ở mục Tìm hiểu đề). Để trống thì không hiện. */
const TIP={
 1:`<p><b>Điểm cần nhớ:</b> chỉ có Nghe và Đọc, 40 câu trong khoảng 40 phút. Câu đọc có in phiên âm.</p>
<p><b>Mẹo:</b> phần nối tranh và nối câu (A–F) – làm câu chắc chắn trước, gạch đáp án đã dùng để loại trừ. Ở Đọc phần 2 và 3, đáp án của câu ví dụ (F, D) đã dùng rồi – không chọn lại.</p>
<p><b>Lỗi hay gặp của học viên Việt:</b> nghe nhầm 四 sì / 十 shí, 几 jǐ / 七 qī; nhìn chữ quen mặt mà không đọc hết câu (下雪了 → hỏi thời tiết là 冷, không phải 下雨).</p>
<p><b>Luyện nói sớm:</b> từ HSK3 có bài thi Nói. Em có thể luyện trước với <a href="hskk/hskk-nen-tang-hsk1.html">bài nói nền tảng từ 2 đề HSK1</a> (nghe nhắc lại, nhìn tranh nói câu, trả lời câu hỏi).</p>`,
 2:`<p><b>Điểm mới:</b> HSK2 có thêm phần <b>Viết 10 câu</b>: ghép bộ kiện thành chữ Hán (51–55) và nhìn phiên âm viết chữ Hán (56–60).</p>
<p><b>Mẹo:</b> ôn chữ Hán theo bộ thủ (亻、氵、口、讠…) và tập viết tay các từ hay gặp, không chỉ nhận mặt chữ.</p>`,
 3:`<p><b>Điểm mới:</b> 70 câu (Nghe 30 – Đọc 30 – Viết 10), khoảng 83 phút. Viết có <b>5 câu nhìn tranh đặt câu</b> (66–70) giống viết HSK4 cũ – khó nhất trong đề.</p>
<p><b>Mẹo đặt câu:</b> câu đủ chủ ngữ – vị ngữ, thêm thời gian/địa điểm cho tự nhiên (她<u>每周末都</u>去打羽毛球). Chỉ dùng từ và cấu trúc mình chắc chắn viết đúng.</p>`,
 4:`<p><b>Điểm mới:</b> 70 câu, khoảng 85 phút. Bỏ phán đoán đúng sai (Nghe) và sắp xếp câu (Đọc, Viết). Thêm <b>điền vế câu vào đoạn văn</b> (58–64) và <b>viết đoạn văn ≥ 80 chữ</b> (câu 70).</p>
<p><b>Mẹo điền vế câu:</b> đọc lướt cả đoạn trước, rồi dựa vào từ nối và logic câu trước – câu sau (而且、不光、而…).</p>
<p><b>Câu 70 – 6 bước:</b> ① đọc đề, gạch chân động từ yêu cầu (介绍、谈谈、说说) và phạm vi (一次、一位、好处和坏处) ② lập dàn ý 2 phút ③ mở bài 1–2 câu trả lời thẳng vào đề ④ thân bài 2–3 ý, mỗi ý có ví dụ cụ thể, nối bằng 首先…其次…、因为…所以…、虽然…但是… ⑤ kết bài 1 câu quay lại ý mở bài ⑥ kiểm tra 3 phút: đủ 80 chữ (nên 100–140), không viết pinyin, đúng 的/得/地 và dấu câu tiếng Trung.</p>
<p><b>Lỗi hay gặp của học viên Việt:</b> đặt trạng ngữ sau động từ (✗ 我学习汉语在大学 → ✓ 我在大学学习汉语); lặp chủ ngữ liên tục (我起床。我吃饭。); đề hỏi "một lần" nhưng kể chung chung.</p>`,
 5:`<p><b>Điểm mới:</b> 72 câu, khoảng 110 phút. Đọc thêm dạng <b>sắp xếp đoạn A–E thành bài</b> (46–55). Viết còn 2 bài: <b>4 tranh ≥ 100 chữ</b> và <b>bài nêu trải nghiệm/quan điểm ≥ 200 chữ</b>.</p>
<p><b>Mẹo sắp xếp đoạn:</b> tìm đoạn mở (giới thiệu nhân vật, bối cảnh), rồi lần theo thời gian, đại từ (他、这…) và quan hệ nhân – quả.</p>`,
 6:`<p><b>Điểm mới:</b> 82 câu, khoảng 125 phút. Bỏ dạng tìm câu sai (找病句). Viết thành 2 bài: <b>văn bản thực dụng ≥ 150 chữ</b> (thông báo, thư, tin đăng) và <b>nghị luận ≥ 300 chữ</b>.</p>
<p><b>Mẹo:</b> phần Nghe dùng nhiều chủ đề thời sự Trung Quốc (thể thao, giáo dục, phim ảnh – du lịch) → nên đọc tin tức tiếng Trung hằng tuần để quen từ mới.</p>`
};
/* HSK5 · Nói phần 3: mở kho 100 đề HSKK5 có bài nói mẫu (31/12/2026). Trường ghi = dòng chỉ hiện trên thẻ Luyện theo dạng. */
OT[5].noi.d[2].href="hskk/hskk5-tra-loi-cau-hoi.html";OT[5].noi.d[2].ghi="100 đề có bài nói mẫu";
/* HSKK4 Phần 1 (听后复述): bài luyện nghe – kể lại từ 2 đề thi thử HSK4 */
OT[4].noi.d[0].href="hskk/hskk4-nghe-ke-lai.html";
/* HSK1 · Luyện theo dạng: 8 dạng mở trang thi-thu/hsk1.html?dang=<mã>, câu lấy từ 2 đề thi thử HSK1 3.0 (06/12/2026) */
OT[1].sec.forEach(s=>s[2].forEach(d=>{d.href="thi-thu/hsk1.html?dang="+d.k}));
/* ① Tìm hiểu đề · Phân tích đề thi thử (06/12/2026): rút từ 2 đề HSK3.0模拟 五级 + 答案解析. Hiện dưới "Mẹo làm bài của cô". */
const PT={
 5:`<p class="hint">Cô rút ra từ 2 đề thi thử HSK5 3.0 (全真模拟试卷 1, 2) và đáp án giải thích kèm theo. Bấm từng mục để mở.</p>
<details class="pt" open><summary>✍️ Viết: thang điểm và cách viết ăn điểm</summary>
<table><thead><tr><th>Câu</th><th>Dạng bài</th><th>Yêu cầu</th><th>Bài mẫu dài</th></tr></thead><tbody>
<tr><td class="k">71</td><td>Nhìn 4 tranh, viết bài kể chuyện</td><td class="c">≥ 100 chữ</td><td class="c">120–140 chữ</td></tr>
<tr><td class="k">72</td><td>Bài nghị luận theo đề</td><td class="c">≥ 200 chữ</td><td class="c">290–300 chữ</td></tr></tbody></table>
<p><b>Thang điểm.</b> Chưa có tiêu chí chấm chính thức riêng cho Viết HSK5 3.0. Gần nhất là tiêu chí chính thức của dạng nhìn tranh viết bài HSK5 bản 2.0, chia 3 mức. Bài được xếp mức trước rồi mới quy ra điểm, nên <b>không có kiểu "mỗi lỗi trừ mấy điểm"</b>.</p>
<table><thead><tr><th>Mức</th><th>Bài như thế nào</th></tr></thead><tbody>
<tr><td class="k">Cao</td><td>Đúng tranh/đề, <b>không sai chữ, không sai ngữ pháp</b>, ý phong phú, mạch lạc, hợp logic</td></tr>
<tr><td class="k">Trung bình</td><td>Đúng đề, hợp logic nhưng có lỗi ngữ pháp, hoặc có ít chữ sai, hoặc <b>thiếu độ dài</b></td></tr>
<tr><td class="k">Thấp</td><td>Ít liên quan đến đề, rời rạc, có lỗi ngữ pháp, hoặc sai nhiều chữ</td></tr>
<tr><td class="k">0</td><td>Bỏ trống</td></tr></tbody></table>
<p>Thứ tự ưu tiên khi viết: <b>đúng đề → đủ chữ → mạch lạc → ít lỗi → sau cùng mới đến từ hay</b>.</p>
<h3>Câu 71 · 4 tranh → bài kể chuyện</h3>
<ol><li><b>Tìm chủ đề chung của cả 4 tranh trước.</b> Đề 1: <span class="zh">参观博物馆</span>. Đề 2: <span class="zh">李明组织学术讲座</span>.</li>
<li><b>Mỗi tranh lấy 3 thông tin:</b> địa điểm, việc làm, cảm xúc. VD tranh 1 Đề 1: trên xe, tắc đường, sốt ruột.</li>
<li><b>Xếp thành chuỗi có đầu có cuối:</b> xuất phát → tham quan → mua quà → chụp ảnh lưu niệm; chuẩn bị → quảng bá → tổ chức → lưu niệm.</li>
<li><b>Nối bằng từ chỉ thời gian:</b> <span class="zh">先……，然后……，接着……，最后……</span> hoặc <span class="zh">第二天、讲座当天、结束后</span>.</li>
<li><b>Tự thêm chi tiết cụ thể:</b> đặt tên đề tài (<span class="zh">“人工智能与生活”</span>), phản ứng của mọi người (<span class="zh">坐满了人、热烈鼓掌</span>), cảm xúc nhân vật.</li>
<li><b>Nhắm 130–150 chữ</b>, đừng viết vừa sát 100.</li></ol>
<h3>Câu 72 · Bài nghị luận ≥ 200 chữ</h3>
<p>Bố cục <b>总–分–总</b>, 4 đoạn. Có 2 dạng đề:</p>
<table><thead><tr><th>Dạng đề</th><th>Khung bài</th></tr></thead><tbody>
<tr><td>Cho <b>một câu nói</b><br><span class="zh">（绿水青山就是金山银山）</span></td><td>① Giải thích câu nói ② Mặt trái: phá môi trường được lợi trước mắt, hại lâu dài ③ Mặt phải: giữ môi trường → du lịch, đầu tư ④ Kêu gọi, nêu thái độ của mình</td></tr>
<tr><td>Cho <b>2 quan điểm trái ngược</b><br><span class="zh">（对自己好一点儿 / 存钱才有安全感）</span></td><td>① Nêu hiện tượng, 2 quan điểm ② Lý lẽ bên A + ví dụ ③ Lý lẽ bên B + ví dụ ④ Quan điểm của em: <b>cân bằng</b>, không nghiêng hẳn một bên</td></tr></tbody></table>
<p><b>Mỗi luận điểm cần một ví dụ cụ thể</b> (đi du lịch, đất bị ô nhiễm, vùng núi làm du lịch…). Không có ví dụ thì bài rỗng, khó vào mức cao. <b>Nhắm khoảng 250 chữ trở lên.</b></p>
<h3>Lỗi hay gặp của học viên Việt</h3>
<ul><li>Đặt trạng ngữ sau động từ: <span class="zh">✗ 我看书在图书馆 → ✓ 我在图书馆看书</span></li>
<li>Nhầm <span class="zh">的 / 得 / 地</span>; thừa <span class="zh">了</span>; viết <span class="zh">✗ 他是很高兴</span></li>
<li>Có <span class="zh">虽然</span> mà quên <span class="zh">但是</span>; dùng sai từ Hán-Việt giống nghĩa</li>
<li>Viết sai chữ có hình gần giống nhau; thiếu dấu câu, cả bài một đoạn liền</li></ul>
</details>
<details class="pt"><summary>🎧📖 Nghe – Đọc: xoay quanh chủ đề nào?</summary>
<table><thead><tr><th>Nhóm chủ đề</th><th>Ví dụ trong 2 đề</th></tr></thead><tbody>
<tr><td class="k">Đời sống, công việc</td><td>quét mã thanh toán lỗi, đặt bàn, nạp tiền điện thoại, sửa nhà, phí chung cư, tàu cao tốc, mất ngủ, giảm cân, chọn nghề <small class="note">(chủ yếu câu 1–19)</small></td></tr>
<tr><td class="k">Kinh tế – xã hội có số liệu</td><td>GDP quý 1/2025, tổng điều tra dân số, thất nghiệp thanh niên Mỹ 2025, giải bóng đá <span class="zh">苏超</span>, tỷ giá, giới trẻ mang bình nước</td></tr>
<tr><td class="k">Khoa học – công nghệ</td><td>robot, AI trong giáo dục, xe điện, thí nghiệm pin, chống rung cho nhà hòa nhạc</td></tr>
<tr><td class="k">Văn hóa – lịch sử TQ</td><td>Đỗ Phủ, Đường Bá Hổ, Tạ An, Trương Hành và địa động nghi, Từ Bi Hồng, cổ thành Bình Dao, sách <span class="zh">日用类书</span>, Tam Giang Tịnh Lưu, công viên quốc gia</td></tr>
<tr><td class="k">Giáo dục – tâm lý</td><td>học âm nhạc theo Khổng Tử, cách học thuộc bài, chọn môn thi đại học, giáo dục cầu toàn, tâm lý ngại được chú ý, lời lịch sự và "thể diện", tự do tài chính</td></tr>
<tr><td class="k">Truyện, ngụ ngôn, tản văn</td><td><span class="zh">亡羊补牢</span>, chuyện đầu bếp và con vịt một chân, bố con cãi nhau dịp Tết, sinh viên vùng núi</td></tr></tbody></table>
<h3>Đặc điểm cần lưu ý</h3>
<ul><li><b>Bài rất thời sự:</b> lấy tin tức năm 2025 rồi biên tập lại → phải quen từ báo chí: <span class="zh">同比、环比、占比、就业、投入、推广</span>.</li>
<li><b>Bẫy số liệu:</b> một bài có 5–6 con số, phương án sai chính là các số khác trong bài (câu 25 Đề 1 có đủ 2,18 / 7,23 / 8,94 / 12,86 亿). Nghe đến đâu ghi số đến đó.</li>
<li><b>Hỏi nghĩa thành ngữ / câu gạch chân</b> (2–3 câu mỗi đề): <span class="zh">囊中羞涩、一劳永逸、胸有成竹、水到渠成、头疼医头脚疼医脚</span>. Đoán nghĩa từ câu trước – câu sau, không dịch từng chữ.</li>
<li><b>Câu hỏi ý chính</b> (<span class="zh">主要想告诉我们什么 / 最适合做标题</span>) có ở cuối hầu hết bài dài → câu trả lời thường nằm ở câu đầu hoặc câu cuối.</li>
<li><b>Sắp xếp đoạn 46–55:</b> đoạn mở luôn giới thiệu nhân vật/khái niệm; lần theo từ nối và đại từ (<span class="zh">这样、从此、饭后、另外</span>).</li></ul>
</details>
<details class="pt"><summary>📚 Lấy nguồn ở đâu để luyện đọc?</summary>
<p>Chọn theo đúng 6 nhóm chủ đề trên (văn phong giống đề, không phải đề lấy đúng từ nguồn này):</p>
<table><thead><tr><th>Nguồn</th><th>Luyện cho dạng bài</th></tr></thead><tbody>
<tr><td class="zh">人民日报、新华网、中国新闻网</td><td>Tin kinh tế – xã hội ngắn, có số liệu. Mỗi ngày 1 tin 300–500 chữ.</td></tr>
<tr><td class="zh">科普中国、果壳</td><td>Khoa học, công nghệ, sức khỏe (robot, AI, lão khoa).</td></tr>
<tr><td class="zh">中国国家地理</td><td>Địa lý, thiên nhiên (kiểu Tam Giang Tịnh Lưu, công viên quốc gia).</td></tr>
<tr><td class="zh">中华上下五千年、成语故事</td><td>Danh nhân, điển cố, thành ngữ.</td></tr>
<tr><td class="zh">读者、意林、青年文摘</td><td>Tản văn, truyện ngắn tình cảm – triết lý (gần nhất với bài bố con, sinh viên vùng núi).</td></tr>
<tr><td class="zh">三联生活周刊、澎湃新闻</td><td>Phóng sự văn hóa – xã hội dài, cho học viên khá (kiểu bài <span class="zh">苏超</span>, nhà hòa nhạc).</td></tr>
<tr><td>Bộ <span class="zh">《汉语风》</span> 1000–2500 từ</td><td>Sách đọc phân cấp, cho em chưa đọc nổi báo.</td></tr>
<tr><td>Đề HSK5 bản 2.0</td><td>Phần Đọc vẫn dùng tốt để luyện tốc độ (dạng điền từ, đọc hiểu gần như giữ nguyên).</td></tr></tbody></table>
<p><b>Mỗi bài đọc xong làm 3 việc:</b> ① tóm ý chính trong 1 câu ② chép 3 từ báo chí/thành ngữ mới ③ tự đặt 1 câu hỏi kiểu <span class="zh">画线部分的意思最可能是</span>.</p>
</details>`
};
