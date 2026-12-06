// Dữ liệu học N5–N4. Mỗi dòng: chữ|cách đọc|nghĩa
const VOCAB_RAW = {
N5: `私|わたし|tôi
人|ひと|người
友達|ともだち|bạn bè
先生|せんせい|giáo viên
学生|がくせい|học sinh, sinh viên
学校|がっこう|trường học
家族|かぞく|gia đình
父|ちち|bố (của mình)
母|はは|mẹ (của mình)
子供|こども|trẻ con
名前|なまえ|tên
国|くに|đất nước
日本|にほん|Nhật Bản
日本語|にほんご|tiếng Nhật
水|みず|nước
お茶|おちゃ|trà
ご飯|ごはん|cơm, bữa ăn
肉|にく|thịt
魚|さかな|cá
野菜|やさい|rau
果物|くだもの|hoa quả
朝|あさ|buổi sáng
昼|ひる|buổi trưa
夜|よる|buổi tối, đêm
今日|きょう|hôm nay
明日|あした|ngày mai
昨日|きのう|hôm qua
毎日|まいにち|mỗi ngày
今|いま|bây giờ
時間|じかん|thời gian
週末|しゅうまつ|cuối tuần
天気|てんき|thời tiết
雨|あめ|mưa
雪|ゆき|tuyết
山|やま|núi
川|かわ|sông
海|うみ|biển
駅|えき|nhà ga
電車|でんしゃ|tàu điện
車|くるま|ô tô
道|みち|con đường
店|みせ|cửa hàng
部屋|へや|căn phòng
本|ほん|sách
新聞|しんぶん|báo
電話|でんわ|điện thoại
お金|おかね|tiền
仕事|しごと|công việc
会社|かいしゃ|công ty
病院|びょういん|bệnh viện
図書館|としょかん|thư viện
犬|いぬ|con chó
猫|ねこ|con mèo
花|はな|hoa
目|め|mắt
耳|みみ|tai
口|くち|miệng
手|て|tay
足|あし|chân
食べる|たべる|ăn
飲む|のむ|uống
行く|いく|đi
来る|くる|đến
帰る|かえる|về
見る|みる|xem, nhìn
聞く|きく|nghe, hỏi
話す|はなす|nói chuyện
読む|よむ|đọc
書く|かく|viết
買う|かう|mua
会う|あう|gặp
待つ|まつ|đợi
起きる|おきる|thức dậy
寝る|ねる|ngủ
働く|はたらく|làm việc
休む|やすむ|nghỉ ngơi
分かる|わかる|hiểu
勉強する|べんきょうする|học
大きい|おおきい|to, lớn
小さい|ちいさい|nhỏ
新しい|あたらしい|mới
古い|ふるい|cũ
高い|たかい|cao, đắt
安い|やすい|rẻ
暑い|あつい|nóng (thời tiết)
寒い|さむい|lạnh (thời tiết)
美味しい|おいしい|ngon
楽しい|たのしい|vui
忙しい|いそがしい|bận
難しい|むずかしい|khó
易しい|やさしい|dễ
長い|ながい|dài
白い|しろい|trắng
好き|すき|thích
嫌い|きらい|ghét
元気|げんき|khỏe mạnh
静か|しずか|yên tĩnh
有名|ゆうめい|nổi tiếng
綺麗|きれい|đẹp, sạch`,
N4: `経験|けいけん|kinh nghiệm
準備|じゅんび|chuẩn bị
予定|よてい|dự định
約束|やくそく|lời hứa, cuộc hẹn
旅行|りょこう|du lịch
趣味|しゅみ|sở thích
意味|いみ|ý nghĩa
説明|せつめい|giải thích
質問|しつもん|câu hỏi
答え|こたえ|câu trả lời
試験|しけん|kỳ thi
会議|かいぎ|cuộc họp
空港|くうこう|sân bay
地図|ちず|bản đồ
季節|きせつ|mùa
気分|きぶん|tâm trạng
世界|せかい|thế giới
社会|しゃかい|xã hội
生活|せいかつ|cuộc sống
文化|ぶんか|văn hóa
運動|うんどう|vận động, thể dục
台所|だいどころ|nhà bếp
場所|ばしょ|địa điểm
春|はる|mùa xuân
夏|なつ|mùa hè
秋|あき|mùa thu
冬|ふゆ|mùa đông
急ぐ|いそぐ|vội vàng
決める|きめる|quyết định
始める|はじめる|bắt đầu
終わる|おわる|kết thúc
続ける|つづける|tiếp tục
集める|あつめる|thu thập
届ける|とどける|giao, gửi đến
調べる|しらべる|tra cứu, điều tra
比べる|くらべる|so sánh
選ぶ|えらぶ|lựa chọn
運ぶ|はこぶ|vận chuyển
送る|おくる|gửi
貸す|かす|cho mượn
借りる|かりる|mượn
返す|かえす|trả lại
探す|さがす|tìm kiếm
使う|つかう|sử dụng
作る|つくる|làm, chế tạo
思う|おもう|nghĩ
知る|しる|biết
考える|かんがえる|suy nghĩ
忘れる|わすれる|quên
覚える|おぼえる|nhớ, ghi nhớ
負ける|まける|thua
勝つ|かつ|thắng
壊れる|こわれる|bị hỏng
迷う|まよう|bị lạc, phân vân
慣れる|なれる|quen với
怒る|おこる|tức giận
喜ぶ|よろこぶ|vui mừng
褒める|ほめる|khen
優しい|やさしい|hiền, tốt bụng
厳しい|きびしい|nghiêm khắc
恥ずかしい|はずかしい|xấu hổ
珍しい|めずらしい|hiếm
眠い|ねむい|buồn ngủ
危ない|あぶない|nguy hiểm
早い|はやい|sớm
近い|ちかい|gần
遠い|とおい|xa
大切|たいせつ|quan trọng
大丈夫|だいじょうぶ|không sao
簡単|かんたん|đơn giản
複雑|ふくざつ|phức tạp
丁寧|ていねい|lịch sự, cẩn thận
特別|とくべつ|đặc biệt
残念|ざんねん|đáng tiếc
必ず|かならず|nhất định
なかなか|なかなか|mãi mà (không); khá là
ずっと|ずっと|suốt; hơn hẳn
もうすぐ|もうすぐ|sắp sửa`
};

// Kanji: chữ|Hán Việt|Âm On|Âm Kun|nghĩa
const KANJI_RAW = {
N5: `日|NHẬT|ニチ、ジツ|ひ、か|mặt trời, ngày
月|NGUYỆT|ゲツ、ガツ|つき|mặt trăng, tháng
火|HỎA|カ|ひ|lửa
水|THỦY|スイ|みず|nước
木|MỘC|モク、ボク|き|cây
金|KIM|キン|かね|vàng, tiền
土|THỔ|ド|つち|đất
人|NHÂN|ジン、ニン|ひと|người
口|KHẨU|コウ|くち|miệng
目|MỤC|モク|め|mắt
耳|NHĨ|ジ|みみ|tai
手|THỦ|シュ|て|tay
足|TÚC|ソク|あし|chân
山|SƠN|サン|やま|núi
川|XUYÊN|セン|かわ|sông
田|ĐIỀN|デン|た|ruộng
天|THIÊN|テン|あめ、あま|trời
雨|VŨ|ウ|あめ|mưa
花|HOA|カ|はな|hoa
一|NHẤT|イチ|ひと(つ)|một
二|NHỊ|ニ|ふた(つ)|hai
三|TAM|サン|みっ(つ)|ba
四|TỨ|シ|よ、よん|bốn
五|NGŨ|ゴ|いつ(つ)|năm
六|LỤC|ロク|むっ(つ)|sáu
七|THẤT|シチ|なな|bảy
八|BÁT|ハチ|やっ(つ)|tám
九|CỬU|キュウ、ク|ここの(つ)|chín
十|THẬP|ジュウ|とお|mười
百|BÁCH|ヒャク|—|trăm
千|THIÊN|セン|ち|nghìn
万|VẠN|マン、バン|—|vạn, mười nghìn
円|VIÊN|エン|まる(い)|yên (tiền), tròn
上|THƯỢNG|ジョウ|うえ|trên
下|HẠ|カ、ゲ|した|dưới
中|TRUNG|チュウ|なか|giữa, bên trong
大|ĐẠI|ダイ、タイ|おお(きい)|to, lớn
小|TIỂU|ショウ|ちい(さい)|nhỏ
左|TẢ|サ|ひだり|bên trái
右|HỮU|ウ、ユウ|みぎ|bên phải
前|TIỀN|ゼン|まえ|phía trước
後|HẬU|ゴ、コウ|うし(ろ)、あと|phía sau
年|NIÊN|ネン|とし|năm
時|THỜI|ジ|とき|thời gian, giờ
分|PHÂN|ブン、フン|わ(かる)|phút, phân chia
今|KIM|コン|いま|bây giờ
先|TIÊN|セン|さき|trước, tiên
生|SINH|セイ|い(きる)、う(まれる)|sống, sinh ra
学|HỌC|ガク|まな(ぶ)|học
校|HIỆU|コウ|—|trường học
本|BẢN|ホン|もと|sách, gốc
男|NAM|ダン|おとこ|đàn ông
女|NỮ|ジョ|おんな|phụ nữ
子|TỬ|シ|こ|con, đứa trẻ
父|PHỤ|フ|ちち|bố
母|MẪU|ボ|はは|mẹ
友|HỮU|ユウ|とも|bạn
行|HÀNH|コウ|い(く)|đi
来|LAI|ライ|く(る)|đến
食|THỰC|ショク|た(べる)|ăn
飲|ẨM|イン|の(む)|uống
見|KIẾN|ケン|み(る)|nhìn
聞|VĂN|ブン|き(く)|nghe
読|ĐỘC|ドク|よ(む)|đọc
書|THƯ|ショ|か(く)|viết
話|THOẠI|ワ|はな(す)|nói chuyện
買|MÃI|バイ|か(う)|mua
休|HƯU|キュウ|やす(む)|nghỉ
語|NGỮ|ゴ|かた(る)|ngôn ngữ
国|QUỐC|コク|くに|đất nước
電|ĐIỆN|デン|—|điện
車|XA|シャ|くるま|xe
駅|DỊCH|エキ|—|nhà ga
道|ĐẠO|ドウ|みち|con đường
店|ĐIẾM|テン|みせ|cửa hàng
新|TÂN|シン|あたら(しい)|mới
古|CỔ|コ|ふる(い)|cũ
高|CAO|コウ|たか(い)|cao, đắt
安|AN|アン|やす(い)|rẻ, yên ổn
長|TRƯỜNG|チョウ|なが(い)|dài
白|BẠCH|ハク|しろ|màu trắng`,
N4: `会|HỘI|カイ|あ(う)|gặp, hội
社|XÃ|シャ|やしろ|công ty, đền thờ
仕|SĨ|シ|つか(える)|làm việc, phục vụ
事|SỰ|ジ|こと|việc
思|TƯ|シ|おも(う)|nghĩ
知|TRI|チ|し(る)|biết
考|KHẢO|コウ|かんが(える)|suy nghĩ
始|THỦY|シ|はじ(める)|bắt đầu
終|CHUNG|シュウ|お(わる)|kết thúc
使|SỬ|シ|つか(う)|sử dụng
作|TÁC|サク、サ|つく(る)|làm, chế tạo
動|ĐỘNG|ドウ|うご(く)|chuyển động
働|ĐỘNG|ドウ|はたら(く)|làm việc
送|TỐNG|ソウ|おく(る)|gửi
借|TÁ|シャク|か(りる)|mượn
貸|THẢI|タイ|か(す)|cho mượn
急|CẤP|キュウ|いそ(ぐ)|gấp, vội
早|TẢO|ソウ|はや(い)|sớm
近|CẬN|キン|ちか(い)|gần
遠|VIỄN|エン|とお(い)|xa
春|XUÂN|シュン|はる|mùa xuân
夏|HẠ|カ|なつ|mùa hè
秋|THU|シュウ|あき|mùa thu
冬|ĐÔNG|トウ|ふゆ|mùa đông
朝|TRIỀU|チョウ|あさ|buổi sáng
昼|TRÚ|チュウ|ひる|buổi trưa
夜|DẠ|ヤ|よる|đêm
旅|LỮ|リョ|たび|du lịch, chuyến đi
病|BỆNH|ビョウ|やまい|bệnh
院|VIỆN|イン|—|viện
医|Y|イ|—|y, chữa bệnh
楽|LẠC|ラク、ガク|たの(しい)|vui, âm nhạc
意|Ý|イ|—|ý, tâm ý
味|VỊ|ミ|あじ|vị
世|THẾ|セ、セイ|よ|thế giới, đời
界|GIỚI|カイ|—|giới, ranh giới
家|GIA|カ、ケ|いえ、うち|nhà
族|TỘC|ゾク|—|dòng tộc`
};

// Ngữ pháp: mẫu|ý nghĩa|ví dụ tiếng Nhật|dịch
const GRAMMAR_RAW = {
N5: `〜は〜です|A là B|私は学生です。|Tôi là sinh viên.
〜じゃありません|Không phải là|これは本じゃありません。|Đây không phải là sách.
〜か|Câu hỏi có / không|あの人は先生ですか。|Người kia là giáo viên à?
〜の〜|Của (sở hữu)|これは私の本です。|Đây là sách của tôi.
〜に行きます|Đi đến đâu|明日、学校に行きます。|Ngày mai tôi đi đến trường.
〜で〜ます|Làm gì ở đâu|図書館で本を読みます。|Tôi đọc sách ở thư viện.
〜を〜ます|Tân ngữ của động từ|ご飯を食べます。|Tôi ăn cơm.
〜ませんか|Rủ rê: … không?|一緒にお茶を飲みませんか。|Cùng uống trà không?
〜ましょう|Cùng … nào|行きましょう。|Đi thôi nào.
〜があります／います|Có (đồ vật / người, con vật)|部屋に猫がいます。|Trong phòng có con mèo.
〜たいです|Muốn làm|日本に行きたいです。|Tôi muốn đi Nhật.
〜てください|Hãy làm …|ここに名前を書いてください。|Hãy viết tên vào đây.
〜ています|Đang làm|今、雨が降っています。|Bây giờ trời đang mưa.
〜てもいいです|Được phép làm|写真を撮ってもいいですか。|Tôi chụp ảnh được không?
〜てはいけません|Không được làm|ここでタバコを吸ってはいけません。|Không được hút thuốc ở đây.
〜ないでください|Xin đừng làm|心配しないでください。|Xin đừng lo lắng.
〜より〜のほうが|So sánh: … hơn …|バスより電車のほうが速いです。|Tàu điện nhanh hơn xe buýt.
〜から|Vì (lý do)|忙しいですから、行きません。|Vì bận nên tôi không đi.
〜たことがあります|Đã từng làm|富士山に登ったことがあります。|Tôi đã từng leo núi Phú Sĩ.`,
N4: `〜ことができます|Có thể làm|日本語を話すことができます。|Tôi có thể nói tiếng Nhật.
〜つもりです|Định làm|来年、日本へ行くつもりです。|Năm sau tôi định đi Nhật.
〜ようと思います|Định làm (ý chí)|週末、映画を見ようと思います。|Cuối tuần tôi định xem phim.
〜なければなりません|Phải làm|薬を飲まなければなりません。|Tôi phải uống thuốc.
〜なくてもいいです|Không cần làm|明日は来なくてもいいです。|Ngày mai không đến cũng được.
〜たら|Nếu / khi … thì|雨が降ったら、行きません。|Nếu trời mưa thì tôi không đi.
〜ば|Nếu (điều kiện)|安ければ、買います。|Nếu rẻ thì tôi mua.
〜ても|Dù … cũng|雨が降っても、行きます。|Dù mưa tôi cũng đi.
〜そうです (trông)|Trông có vẻ|このケーキは美味しそうです。|Cái bánh này trông ngon.
〜そうです (nghe)|Nghe nói|明日は雨だそうです。|Nghe nói mai trời mưa.
〜ようです|Hình như|誰もいないようです。|Hình như không có ai.
〜てしまいました|Lỡ làm / làm xong mất|財布を忘れてしまいました。|Tôi lỡ quên ví mất rồi.
〜ておきます|Làm sẵn|旅行の前に、ホテルを予約しておきます。|Trước chuyến đi, tôi đặt sẵn khách sạn.
〜てくれる|Ai đó làm cho mình|友達が手伝ってくれました。|Bạn tôi đã giúp tôi.
〜られる (bị động)|Bị, được|先生に褒められました。|Tôi được thầy khen.
〜させる (sai khiến)|Bắt / cho làm|母は私に野菜を食べさせました。|Mẹ bắt tôi ăn rau.
〜ながら|Vừa … vừa …|音楽を聞きながら勉強します。|Tôi vừa nghe nhạc vừa học.
〜のに|Mặc dù … vậy mà|約束したのに、来ませんでした。|Đã hẹn rồi vậy mà không đến.
〜すぎる|Quá …|食べすぎました。|Tôi ăn quá nhiều.
〜やすい／にくい|Dễ / khó làm|このペンは書きやすいです。|Cây bút này dễ viết.`
};

function parse(raw, keys){
  const out = [];
  for (const lv of Object.keys(raw)){
    raw[lv].trim().split('\n').forEach((line, i) => {
      const parts = line.split('|');
      const o = { level: lv };
      keys.forEach((k, j) => o[k] = (parts[j] || '').trim());
      out.push(o);
    });
  }
  return out;
}
const VOCAB = parse(VOCAB_RAW, ['word','kana','mean']).map(v => ({...v, id: 'v:' + v.word}));
const KANJI = parse(KANJI_RAW, ['char','hv','on','kun','mean']).map(k => ({...k, id: 'k:' + k.char}));
const GRAMMAR = parse(GRAMMAR_RAW, ['pat','mean','ex','exvi']);
