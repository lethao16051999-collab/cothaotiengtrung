/* ===== PPT GIÁO TRÌNH · link slide từng bài (6/11/2026) =====
   Cách gắn link: dán link vào giữa hai dấu "" đúng số bài, ví dụ  1:"https://www.canva.com/design/....../view",
   Bài nào để trống "" thì trang hiện "Sắp có". Tên bài lấy tự động từ giáo trình trên trang. */
var PPT_LINK={
 hsk1:{1:"ppt/hsk1-b01.html",2:"",3:"ppt/hsk1-b03.html",4:"ppt/hsk1-b04.html",5:"ppt/hsk1-b05.html",6:"ppt/hsk1-b06.html",7:"ppt/hsk1-b07.html",8:"ppt/hsk1-b08.html",9:"ppt/hsk1-b09.html",10:"ppt/hsk1-b10.html",11:"ppt/hsk1-b11.html",12:"ppt/hsk1-b12.html",13:"ppt/hsk1-b13.html",14:"ppt/hsk1-b14.html",15:"ppt/hsk1-b15.html"},
 hsk2:{1:"ppt/hsk2-b01.html",2:"",3:"",4:"",5:"ppt/hsk2-b05.html",6:"ppt/hsk2-b06.html",7:"ppt/hsk2-b07.html",8:"ppt/hsk2-b08.html",9:"ppt/hsk2-b09.html",10:"ppt/hsk2-b10.html",11:"ppt/hsk2-b11.html",12:"ppt/hsk2-b12.html",13:"",14:"",15:""},
 hsk3:{1:"ppt/hsk3-b01.html",2:"ppt/hsk3-b02.html",3:"ppt/hsk3-b03.html",4:"ppt/hsk3-b04.html",5:"ppt/hsk3-b05.html",6:"ppt/hsk3-b06.html",7:"ppt/hsk3-b07.html",8:"",9:"",10:"",11:"ppt/hsk3-b11.html",12:"ppt/hsk3-b12.html",13:"",14:"",15:"ppt/hsk3-b15.html",16:"",17:"ppt/hsk3-b17.html",18:"ppt/hsk3-b18.html"},
 hsk4:{1:"ppt/hsk4-b01.html",2:"ppt/hsk4-b02.html",3:"ppt/hsk4-b03.html",4:"ppt/hsk4-b04.html",5:"",6:"",7:"ppt/hsk4-b07.html",8:"",9:"",10:"ppt/hsk4-b10.html",11:"",12:"",13:"",14:"",15:"",16:"",17:"",18:"",19:"",20:""}
};
/* Slide ôn tập (không thuộc một bài): hiện ngay sau bài số [khóa]. Mỗi mục: [đường dẫn, tên, nhãn ô]. Thêm 30/11/2026. */
var PPT_EXTRA={hsk1:{8:[["ppt/hsk1-on678.html","复习课 · Ôn Bài 6–7, từ mới Bài 8: vấn đáp, luyện dịch, luyện nói tình huống","Ôn 6–8"]]},hsk2:{9:[["ppt/hsk2-on789.html","复习课 · Ôn tập Bài 7–9: chữ Hán, cấu trúc, luyện nói, thuyết trình","Ôn 7–9"]],12:[["ppt/hsk2-on10-12.html","复习课 · Ôn tập Bài 10–12: chữ Hán, cấu trúc, luyện nói, thuyết trình","Ôn 10–12"]]},hsk3:{12:[["ppt/hsk3-on8-12.html","复习课 · Ôn tập Bài 8–12: chữ Hán, trò chơi 2 đội, luyện nói tình huống","Ôn 8–12"]],18:[["ppt/hsk3-on15-17-18.html","复习课 · Ôn tập Bài 15, 17, 18: chữ Hán, ngữ pháp, trò chơi 2 đội, luyện nói, thuyết trình","Ôn 15·17·18"]]}};
/* Buổi phiên âm đầu khóa (trước Bài 1): hiện ở đầu danh sách cấp. Mỗi mục: [đường dẫn, tên, nhãn ô]. Thêm 17/12/2026. */
var PPT_PA={hsk1:[["ppt/hsk1-phien-am-b1.html","b p m f, d t n l, g k h, thanh điệu, 8 nét cơ bản, viết 你好","Buổi 1"],["ppt/hsk1-phien-am-b2.html","j q x, vần i- và ü-, cách viết y, biến điệu 不, viết 您 们 不 谢 客 气, cảm ơn","Buổi 2"],["ppt/hsk1-phien-am-b3.html","z c s, zh ch sh r, vần u-, dấu thanh, viết 对不起 没关系 再见","Buổi 3"]]};
