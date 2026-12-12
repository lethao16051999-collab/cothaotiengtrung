/* ===== DỮ LIỆU CÁC LỚP TUYỂN SINH (12/12/2026) =====
   Mở lớp mới / đổi lịch / đổi học phí: chỉ sửa file này.
   - DANG_TUYEN: các lớp hiện trên trang chủ (nhấp nháy) và trang tuyen-sinh/. Bỏ mã lớp ra khỏi danh sách = ẩn lớp đó.
   - Học phí KHÔNG để ở file này (trang công khai). Giá nằm trong trang khóa tu-van.html (chỉ giáo viên).
   - khai, lich: để "" thì trang ghi "Sắp thông báo".
   - Mỗi lớp có trang riêng: tuyen-sinh/<mã>.html (vd. tuyen-sinh/hsk1.html). */
var DANG_TUYEN=["hsk1","hsk2","hsk3","hsk4"];
var ZALO="https://zalo.me/0366534081";
var LOP_TS={
hsk1:{ten:"HSK1",mo:"Lớp tiếng Trung cho người mới bắt đầu",mau:"#2f8a5b",mau2:"#8fe0b4",bia:"../img/bia-hsk1.webp",
buoi:30,thang:"Khoảng 4 tháng",khai:"",lich:"",
 vao:["Bạn <b>chưa biết gì</b> về tiếng Trung, muốn học bài bản từ phát âm","Bạn từng học nhưng <b>mất gốc</b>, muốn học lại cho chắc từ đầu"],
 ra:["Đạt chuẩn <b>HSK1 khung mới</b> (phiên bản 3.0)","Phát âm chuẩn thanh điệu, tự giới thiệu và hỏi đáp các chủ đề quen thuộc: gia đình, thời gian, công việc, mua sắm, gọi món","Nhận mặt và viết được chữ Hán của từng bài"],
 gt:["Giáo trình <b>New HSK 教程1 (3.0)</b>","Sách bài tập New HSK 1","Slide bài giảng, phiếu ôn luyện và web luyện tập do cô Thảo biên soạn"],
 bai:["AI小语，你好！|Xin chào AI Tiểu Ngữ!","我叫李文|Mình tên là Lý Văn","我是中国人|Mình là người Trung Quốc","我有两个孩子|Chị có hai con","今天我休息|Hôm nay anh được nghỉ","你的手机号是多少？|Số điện thoại của bạn là bao nhiêu?","我晚上六点半下班|Em tan làm lúc 6 rưỡi tối","我爸爸也在医院工作|Bố em cũng làm việc ở bệnh viện","我明天上午在学校学习|Sáng mai mình học ở trường","这儿的苹果真便宜！|Táo ở đây rẻ thật!","我读大学呢|Em đang học đại học","昨天下雪了|Hôm qua tuyết rơi rồi","请给我一杯茶|Cho tôi một cốc trà","我看了一个电影|Mình đã xem một bộ phim","大兴机场见！|Hẹn gặp ở sân bay Đại Hưng!"]},
hsk2:{ten:"HSK2",mo:"Lớp tiếng Trung trình độ sơ cấp",mau:"#b8860b",mau2:"#f3d77a",bia:"../img/bia-hsk2.webp",
buoi:25,thang:"Khoảng 3 tháng",khai:"",lich:"",
 vao:["Bạn đã học xong <b>HSK1</b> hoặc có nền tảng tiếng Trung cơ bản tương đương","Bạn muốn hệ thống lại kiến thức sơ cấp và nói phản xạ hơn"],
 ra:["Đạt chuẩn <b>HSK2 khung mới</b> (phiên bản 3.0)","Giao tiếp được các tình huống thường ngày: đi lại, du lịch, mua sắm, mời khách, chúc mừng","Nói câu dài hơn, biết so sánh, kể lại việc đã làm"],
 gt:["Giáo trình <b>New HSK 教程2 (3.0)</b>","Sách bài tập New HSK 2","Slide bài giảng, phiếu ôn luyện và web luyện tập do cô Thảo biên soạn"],
 bai:["她请我们吃了北京烤鸭|Chị ấy mời chúng tôi ăn vịt quay Bắc Kinh","还是打车去北大吧|Hay là bắt taxi đến Đại học Bắc Kinh đi","我想去西安旅游|Em muốn đi Tây An du lịch","你穿红色的很好看|Con mặc đồ màu đỏ rất đẹp","第一次去中国朋友家|Lần đầu đến thăm nhà bạn người Trung Quốc","小雪，生日快乐！|Chúc mừng sinh nhật Tiểu Tuyết!","他篮球打得很好|Bạn ấy chơi bóng rổ rất hay","虽然你忘了，但是我记得|Mặc dù em quên, nhưng anh vẫn nhớ","我去买杯奶茶|Em đi mua một cốc trà sữa","就要考试了|Sắp thi rồi","我最喜欢吃中国菜|Em thích ăn món Trung Quốc nhất","这里比北京冷多了|Ở đây lạnh hơn Bắc Kinh nhiều","我们爱上中文课|Chúng tôi yêu thích môn tiếng Trung Quốc","一个人过年多没意思啊|Một mình đón năm mới thì thật vô vị","我想再去一次中国|Em muốn đi Trung Quốc một lần nữa"]},
hsk3:{ten:"HSK3",mo:"Lớp tiếng Trung trình độ sơ trung cấp",mau:"#b3364f",mau2:"#ffb3c2",bia:"../img/bia-hsk3.webp",
buoi:40,thang:"Khoảng 4,5 tháng",khai:"",lich:"",
 vao:["Bạn đã học xong <b>HSK2</b> hoặc có nền tảng sơ cấp tương đương","Bạn muốn mở rộng từ vựng, ngữ pháp và giao tiếp tự tin hơn ở công việc, học tập"],
 ra:["Đạt chuẩn <b>HSK3 khung mới</b> (phiên bản 3.0)","Trao đổi được về công việc, học tập, sinh hoạt; diễn đạt ý kiến, kể chuyện có đầu có cuối","Nắm chắc các cấu trúc trọng tâm: 把, 被, bổ ngữ, so sánh… làm nền để lên HSK4"],
 gt:["Giáo trình <b>New HSK 教程3 (3.0)</b>","Sách bài tập New HSK 3","Slide bài giảng, đề kiểm tra nhanh và web luyện tập do cô Thảo biên soạn"],
 bai:["我们去机场接你们|Anh chị sẽ đến sân bay đón các em","你们想吃什么就点什么|Các em muốn ăn món gì thì gọi món đó","这个小区挺好的|Khu dân cư này khá tốt","这家宾馆跟别的都不一样|Khách sạn này không giống như những khách sạn khác","这样的照片才好看|Những bức ảnh như thế này mới đẹp","高铁上还可以点外卖|Trên tàu cao tốc vẫn có thể đặt đồ ăn giao tận nơi","那条裙子比短裤更好看|Chiếc váy đó đẹp hơn quần soóc","今天我出院了|Hôm nay tôi xuất viện rồi","打不好没关系|Chơi không tốt cũng không sao","你明天再把书还给我|Ngày mai em trả lại sách cho cô nhé","看来我没办法解决这个问题|Xem ra em không thể giải quyết vấn đề này","这个季节天气变化很快|Thời tiết thay đổi rất nhanh vào mùa này","我的新邻居来自英国|Hàng xóm mới của tôi đến từ Vương quốc Anh","这本书被别人借走了|Quyển sách này đã bị người khác mượn rồi","我是半个南京人|Em cũng là một nửa người Nam Kinh","我听说有的熊猫出国了|Con nghe nói có một số con gấu trúc đã ra nước ngoài","我要多向认真的人学习|Mình sẽ học hỏi từ những người cẩn thận","我学会了包饺子|Cháu đã học được cách gói sủi cảo"]},
hsk4:{ten:"HSK4",mo:"Lớp tiếng Trung trình độ trung cấp",mau:"#3c5f8f",mau2:"#a9c8f0",bia:"../img/bia-hsk4.webp",
 buoi:42,thang:"Khoảng 5 tháng",khai:"",lich:"",
 vao:["Bạn đã học xong <b>HSK3</b> hoặc có nền tảng tương đương","Bạn cần chứng chỉ HSK4 để du học, xin việc, hoặc muốn dùng tiếng Trung trong công việc"],
 ra:["Đạt chuẩn <b>HSK4 khung mới</b> (phiên bản 3.0), làm quen phần thi nói","Giao tiếp tự tin các chủ đề công việc, xã hội, cuộc sống; trình bày được quan điểm của mình","Đọc hiểu đoạn văn dài, viết đoạn văn ngắn có liên kết"],
 gt:["Giáo trình <b>New HSK 教程4 (3.0)</b>","Sách bài tập New HSK 4","Slide bài giảng, đề luyện và web luyện tập do cô Thảo biên soạn"],
 bai:["我们来中国学习了|Chúng tôi đến Trung Quốc du học rồi", "租到了合适的房子|Thuê được căn nhà phù hợp", "手机扫一下|Quét bằng điện thoại là xong", "很高兴能帮到你|Rất vui vì đã giúp được bạn", "“不怕辣”和“怕不辣”|“Không sợ cay” và “sợ không cay”", "我陪你去看病|Mình đưa bạn đi khám bệnh", "在工作中学习|Học hỏi trong công việc", "该放松时就放松|Lúc cần thư giãn thì hãy thư giãn", "遇见你，刚刚好|Gặp được bạn, vừa đúng lúc", "南方不懂北方的冷|Miền Nam chẳng hiểu cái lạnh miền Bắc", "活到老学到老|Học, học nữa, học mãi", "幸福的家庭|Gia đình hạnh phúc", "美好的日子|Những ngày tươi đẹp", "合适才买|Hợp thì mới mua", "我去应聘了|Tôi đi ứng tuyển rồi", "计划赶不上变化|Kế hoạch không theo kịp thay đổi", "运动让我更健康|Vận động giúp tôi khỏe hơn", "科技改变生活|Khoa học công nghệ thay đổi cuộc sống", "他们都很棒|Họ đều rất giỏi", "看不完也读不完|Xem không hết, đọc cũng không hết"]}
};
/* Phần dùng chung cho mọi lớp */
var TS_CHUNG={
si:"6–12 học viên",
cam:"Cam kết đầu ra nếu hoàn thành từ 80% nhiệm vụ buổi học",
quyen:["Học theo phương pháp <b>Task-based Learning</b>: mỗi buổi hoàn thành một nhiệm vụ giao tiếp thật, học xong là dùng được","<b>Video ghi lại bài giảng</b>: nghỉ buổi nào xem lại buổi đó, không lo mất bài","<b>Web luyện tập</b> nghe – nói – đọc – viết sau giờ học, có lưu tiến độ và lưu bài đã làm","<b>Kiểm tra nhanh</b> đầu mỗi buổi và <b>vấn đáp khẩu ngữ</b> cuối khóa, cô theo dõi tiến độ từng bạn","Hỏi bài, chữa bài qua nhóm Zalo của lớp"],
yeu:["Dành thời gian <b>làm bài tập</b> trên web và <b>chuẩn bị bài</b> trước mỗi buổi","Được <b>học thử 1 buổi miễn phí</b> trước khi đóng học phí","Học phí đóng sau buổi học thử, <b>không hoàn lại</b> sau khi đã đăng ký chính thức"],
gv:{ten:"Lê Phương Thảo",vai:"Giảng viên tiếng Trung · Phiên dịch",anh:"../img/co-thao.webp",
 ds:["Cử nhân Tiếng Trung loại <b>Giỏi</b>, Đại học Mở Hà Nội (2022)","<b>HSK 6 · HSKK Cao cấp</b> · Chứng chỉ nghiệp vụ sư phạm","Đã dạy hơn <b>200 học viên</b>; học viên theo đúng lộ trình thi: <b>90%+ đỗ chứng chỉ</b>","Khóa bồi dưỡng giáo viên tiếng Trung quốc tế CTCSOL (2025); bồi dưỡng sư phạm tại Vân Nam, Trung Quốc (2026) – <b>Học viên ưu tú</b>","Phiên dịch doanh nghiệp từ 2021, làm việc trực tiếp với lãnh đạo Trung Quốc, Đài Loan"]}
};
