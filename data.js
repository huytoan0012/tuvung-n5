// data.js - Chứa toàn bộ dữ liệu tĩnh

const CATS = [
  ["num", "1. Số đếm & Lượng từ"],["time", "2. Thời gian & Ngày tháng"],
  ["people", "3. Con người & Cơ thể"],["things", "4. Đồ vật, Quần áo, Đồ ăn"],
  ["places", "5. Địa điểm & Thiên nhiên"],["verbs", "6. Động từ"],
  ["adj", "7. Tính từ"],["misc", "8. Từ thường dùng & Câu chào"]
];

const RAW = {
  num: ["ゼロ|零|số không","いち|一|một","に|二|hai","さん|三|ba","よん|四|bốn","ご|五|năm","ろく|六|sáu","なな|七|bảy","はち|八|tám","きゅう|九|chín","じゅう|十|mười","ひゃく|百|trăm","せん|千|nghìn","まん|万|mười nghìn (vạn)","ひとつ|一つ|một cái","ふたつ|二つ|hai cái","みっつ|三つ|ba cái","よっつ|四つ|bốn cái","いつつ|五つ|năm cái","むっつ|六つ|sáu cái","ななつ|七つ|bảy cái","やっつ|八つ|tám cái","ここのつ|九つ|chín cái","とお|十|mười cái","いくつ|—|mấy cái, bao nhiêu cái","いくら|—|bao nhiêu tiền","ひとり|一人|một người","ふたり|二人|hai người","~にん|~人|~ người (từ 3 người)","~さい|~歳|~ tuổi","~まい|~枚|~ tờ, tấm","~だい|~台|~ chiếc (máy móc)","~ほん|~本|~ cái (vật dài)","~ひき|~匹|~ con (động vật nhỏ)","~さつ|~冊|~ quyển","~かい|~回|~ lần","~かい|~階|tầng ~","~はい|~杯|~ cốc, bát","~こ|~個|~ cái, viên","~えん|~円|~ yên"],
  time: ["いま|今|bây giờ","きのう|昨日|hôm qua","きょう|今日|hôm nay","あした|明日|ngày mai","おととい|一昨日|hôm kia","あさって|明後日|ngày kia","まいにち|毎日|mỗi ngày","まいあさ|毎朝|mỗi sáng","まいばん|毎晩|mỗi tối","まいしゅう|毎週|mỗi tuần","まいつき|毎月|mỗi tháng","まいとし|毎年|mỗi năm","らいしゅう|来週|tuần sau","せんしゅう|先週|tuần trước","こんしゅう|今週|tuần này","らいげつ|来月|tháng sau","せんげつ|先月|tháng trước","こんげつ|今月|tháng này","ことし|今年|năm nay","きょねん|去年|năm ngoái","らいねん|来年|năm sau","あさ|朝|buổi sáng","ひる|昼|buổi trưa","ばん|晩|buổi tối","よる|夜|ban đêm","けさ|今朝|sáng nay","こんばん|今晩|tối nay","ごぜん|午前|buổi sáng (trước 12h)","ごご|午後|buổi chiều (sau 12h)","~じ|~時|~ giờ","~ふん|~分|~ phút","~じかん|~時間|~ tiếng","~はん|~半|rưỡi, nửa","にちようび|日曜日|Chủ nhật","げつようび|月曜日|thứ Hai","かようび|火曜日|thứ Ba","すいようび|水曜日|thứ Tư","もくようび|木曜日|thứ Năm","きんようび|金曜日|thứ Sáu","どようび|土曜日|thứ Bảy","ついたち|一日|ngày mùng 1","ふつか|二日|ngày mùng 2","みっか|三日|ngày mùng 3","よっか|四日|ngày mùng 4","いつか|五日|ngày mùng 5","むいか|六日|ngày mùng 6","なのか|七日|ngày mùng 7","ようか|八日|ngày mùng 8","ここのか|九日|ngày mùng 9","とおか|十日|ngày mùng 10","はつか|二十日|ngày 20","なんじ|何時|mấy giờ","なんぷん|何分|mấy phút","なんにち|何日|ngày mấy","なんようび|何曜日|thứ mấy","なんがつ|何月|tháng mấy","なんねん|何年|năm nào","まえ|前|trước (thời gian)","あと|後|sau (thời gian)","はじめ|初め|ban đầu","おわり|終わり|kết thúc","しゅうまつ|週末|cuối tuần","ときどき|時々|thỉnh thoảng","いつも|—|luôn luôn","いつ|—|khi nào"],
  people: ["わたし|私|tôi","わたしたち|私たち|chúng tôi","あなた|—|bạn","あのひと|あの人|người kia","みなさん|皆さん|mọi người","ひと|人|người","おとこ|男|nam, đàn ông","おんな|女|nữ, phụ nữ","おとこのひと|男の人|người đàn ông","おんなのひと|女の人|người phụ nữ","おとこのこ|男の子|bé trai","おんなのこ|女の子|bé gái","こども|子供|trẻ con","おとな|大人|người lớn","ともだち|友達|bạn bè","かぞく|家族|gia đình","りょうしん|両親|bố mẹ","ちち|父|bố (mình)","はは|母|mẹ (mình)","おとうさん|お父さん|bố (người khác)","おかあさん|お母さん|mẹ (người khác)","あに|兄|anh trai (mình)","あね|姉|chị gái (mình)","おにいさん|お兄さん|anh trai (người khác)","おねえさん|お姉さん|chị gái (người khác)","おとうと|弟|em trai","いもうと|妹|em gái","きょうだい|兄弟|anh chị em","おじいさん|—|ông","おばあさん|—|bà","おじさん|—|chú, bác","おばさん|—|cô, dì","ごしゅじん|ご主人|chồng (người khác)","おくさん|奥さん|vợ (người khác)","がくせい|学生|học sinh, sinh viên","だいがくせい|大学生|sinh viên đại học","りゅうがくせい|留学生|du học sinh","せんせい|先生|giáo viên","きょうし|教師|giáo viên (nghề)","いしゃ|医者|bác sĩ","かんごし|看護師|y tá","かいしゃいん|会社員|nhân viên công ty","ぎんこういん|銀行員|nhân viên ngân hàng","けんきゅうしゃ|研究者|nhà nghiên cứu","エンジニア|—|kỹ sư","おまわりさん|—|cảnh sát","てんいん|店員|nhân viên cửa hàng","しゅふ|主婦|nội trợ","からだ|体|cơ thể","あたま|頭|đầu","かお|顔|mặt","め|目|mắt","みみ|耳|tai","はな|鼻|mũi","くち|口|miệng","は|歯|răng","かみ|髪|tóc","くび|首|cổ","のど|喉|họng","て|手|tay","ゆび|指|ngón tay","うで|腕|cánh tay","おなか|—|bụng","せなか|背中|lưng","あし|足|chân","かぜ|風邪|cảm lạnh","ねつ|熱|sốt","くすり|薬|thuốc","びょうき|病気|bệnh","けが|—|vết thương","いたい|痛い|đau","だいじょうぶ|大丈夫|ổn, không sao","なまえ|名前|tên","でんわばんごう|電話番号|số điện thoại","じゅうしょ|住所|địa chỉ","たんじょうび|誕生日|sinh nhật"],
  things: ["ほん|本|sách","ざっし|雑誌|tạp chí","しんぶん|新聞|báo","じしょ|辞書|từ điển","ノート|—|vở","てちょう|手帳|sổ tay","かみ|紙|giấy","えんぴつ|鉛筆|bút chì","ボールペン|—|bút bi","シャープペンシル|—|bút chì kim","けしゴム|消しゴム|cục tẩy","かばん|鞄|cặp, túi","ふで|筆|bút lông","はさみ|—|cái kéo","ホッチキス|—|cái dập ghim","のり|—|hồ dán","きって|切手|tem","はがき|—|bưu thiếp","ふうとう|封筒|phong bì","てがみ|手紙|thư","にもつ|荷物|hành lý","おみやげ|お土産|quà lưu niệm","プレゼント|—|quà tặng","おかね|お金|tiền","さいふ|財布|ví","かぎ|鍵|chìa khóa","かさ|傘|ô, dù","めがね|眼鏡|kính mắt","とけい|時計|đồng hồ","くつ|靴|giày","くつした|靴下|tất, vớ","ぼうし|帽子|mũ","ふく|服|quần áo","ようふく|洋服|quần áo kiểu Tây","シャツ|—|áo sơ mi","ワイシャツ|—|áo sơ mi trắng","セーター|—|áo len","ズボン|—|quần dài","スカート|—|váy","コート|—|áo khoác","ネクタイ|—|cà vạt","ポケット|—|túi","カメラ|—|máy ảnh","しゃしん|写真|ảnh","テレビ|—|tivi","ラジオ|—|đài radio","ビデオ|—|video","カセット|—|băng cát-xét","テープ|—|băng dính","テープレコーダー|—|máy ghi âm","ステレオ|—|dàn âm thanh","パソコン|—|máy tính","でんわ|電話|điện thoại","けいたいでんわ|携帯電話|điện thoại di động","でんき|電気|điện","ライター|—|bật lửa","マッチ|—|diêm","はいざら|灰皿|gạt tàn","たばこ|—|thuốc lá","ごはん|ご飯|cơm, bữa ăn","あさごはん|朝ご飯|bữa sáng","ひるごはん|昼ご飯|bữa trưa","ばんごはん|晩ご飯|bữa tối","たべもの|食べ物|đồ ăn","のみもの|飲み物|đồ uống","りょうり|料理|món ăn","おべんとう|お弁当|cơm hộp","パン|—|bánh mì","たまご|卵|trứng","にく|肉|thịt","とりにく|鶏肉|thịt gà","ぶたにく|豚肉|thịt lợn","ぎゅうにく|牛肉|thịt bò","さかな|魚|cá","やさい|野菜|rau","くだもの|果物|trái cây","りんご|—|táo","みかん|—|quýt","バナナ|—|chuối","いちご|—|dâu tây","ぶどう|—|nho","ケーキ|—|bánh ngọt","おかし|お菓子|bánh kẹo","アイスクリーム|—|kem","チョコレート|—|sô-cô-la","あめ|飴|kẹo","カレー|—|cà ri","サラダ|—|salad","サンドイッチ|—|bánh mì kẹp","ハンバーガー|—|hamburger","スープ|—|súp","ステーキ|—|bít tết","てんぷら|天ぷら|tempura","すし|寿司|sushi","みそしる|味噌汁|súp miso","しょうゆ|醤油|nước tương","しお|塩|muối","さとう|砂糖|đường","バター|—|bơ","ジャム|—|mứt","こめ|米|gạo","みず|水|nước","おちゃ|お茶|trà","こうちゃ|紅茶|trà đen","コーヒー|—|cà phê","ミルク|—|sữa","ぎゅうにゅう|牛乳|sữa bò","ジュース|—|nước ép","ビール|—|bia","ワイン|—|rượu vang","おさけ|お酒|rượu","コップ|—|cốc","グラス|—|ly thủy tinh","さら|皿|đĩa","はし|箸|đũa","スプーン|—|thìa","ナイフ|—|dao","フォーク|—|dĩa (nĩa)","いえ|家|nhà","へや|部屋|phòng","にわ|庭|vườn","まど|窓|cửa sổ","ドア|—|cửa","つくえ|机|bàn học","いす|椅子|ghế","ベッド|—|giường","トイレ|—|nhà vệ sinh","おふろ|お風呂|bồn tắm","だいどころ|台所|nhà bếp"],
  places: ["がっこう|学校|trường học","だいがく|大学|đại học","としょかん|図書館|thư viện","びょういん|病院|bệnh viện","ぎんこう|銀行|ngân hàng","ゆうびんきょく|郵便局|bưu điện","えき|駅|ga tàu","くうこう|空港|sân bay","かいしゃ|会社|công ty","みせ|店|cửa hàng","こうえん|公園|công viên","レストラン|—|nhà hàng","ホテル|—|khách sạn","スーパー|—|siêu thị","デパート|—|trung tâm bách hóa","きっさてん|喫茶店|quán cà phê","えいがかん|映画館|rạp chiếu phim","おてら|お寺|chùa","じんじゃ|神社|đền thần đạo","くに|国|đất nước","にほん|日本|Nhật Bản","ベトナム|—|Việt Nam","ちゅうごく|中国|Trung Quốc","かんこく|韓国|Hàn Quốc","アメリカ|—|Mỹ","まち|町|thị trấn, phố","みち|道|con đường","こうさてん|交差点|ngã tư","でんしゃ|電車|tàu điện","ちかてつ|地下鉄|tàu điện ngầm","バス|—|xe buýt","タクシー|—|taxi","くるま|車|ô tô","じてんしゃ|自転車|xe đạp","ひこうき|飛行機|máy bay","ふね|船|tàu thủy","ちず|地図|bản đồ","てんき|天気|thời tiết","あめ|雨|mưa","ゆき|雪|tuyết","かぜ|風|gió","そら|空|bầu trời","つき|月|mặt trăng","ほし|星|ngôi sao","やま|山|núi","かわ|川|sông","うみ|海|biển","いけ|池|ao","もり|森|rừng","き|木|cây","はな|花|hoa","いぬ|犬|chó","ねこ|猫|mèo","とり|鳥|chim","うま|馬|ngựa","みぎ|右|phải","ひだり|左|trái","うえ|上|trên","した|下|dưới","なか|中|bên trong","そと|外|bên ngoài","うしろ|後ろ|phía sau","となり|隣|bên cạnh","きた|北|hướng bắc","みなみ|南|hướng nam","ひがし|東|hướng đông","にし|西|hướng tây"],
  verbs: ["いく|行く|đi","くる|来る|đến","かえる|帰る|về","でかける|出かける|ra ngoài","はいる|入る|vào","でる|出る|ra","たべる|食べる|ăn","のむ|飲む|uống","みる|見る|xem","きく|聞く|nghe, hỏi","よむ|読む|đọc","かく|書く|viết","はなす|話す|nói","いう|言う|nói","かう|買う|mua","うる|売る|bán","あう|会う|gặp","ねる|寝る|ngủ","おきる|起きる|thức dậy","はたらく|働く|làm việc","やすむ|休む|nghỉ","あるく|歩く|đi bộ","はしる|走る|chạy","およぐ|泳ぐ|bơi","あそぶ|遊ぶ|chơi","まつ|待つ|đợi","つかう|使う|sử dụng","つくる|作る|làm","おしえる|教える|dạy","ならう|習う|học","わかる|分かる|hiểu","しる|知る|biết","すむ|住む|sống","のる|乗る|lên xe","おりる|降りる|xuống xe","あける|開ける|mở","しめる|閉める|đóng","つける|—|bật","けす|消す|tắt","かりる|借りる|mượn","かす|貸す|cho mượn","あらう|洗う|rửa","きる|着る|mặc","とる|撮る|chụp ảnh","ふる|降る|rơi (mưa)","わすれる|忘れる|quên","おぼえる|覚える|nhớ","おわる|終わる|kết thúc","はじまる|始まる|bắt đầu","あげる|—|cho, tặng","もらう|—|nhận","かかる|—|tốn","すわる|座る|ngồi","たつ|立つ|đứng","おく|置く|để, đặt","もつ|持つ|cầm, mang","よぶ|呼ぶ|gọi","ひく|引く|kéo","おす|押す|đẩy, nhấn","まがる|曲がる|rẽ","わたる|渡る|băng qua","のぼる|登る|leo","する|—|làm"],
  adj: ["おおきい|大きい|to","ちいさい|小さい|nhỏ","たかい|高い|cao, đắt","やすい|安い|rẻ","ひくい|低い|thấp","あたらしい|新しい|mới","ふるい|古い|cũ","ながい|長い|dài","みじかい|短い|ngắn","ちかい|近い|gần","とおい|遠い|xa","はやい|早い|sớm","おそい|遅い|chậm, muộn","ひろい|広い|rộng","せまい|狭い|hẹp","おもい|重い|nặng","かるい|軽い|nhẹ","おおい|多い|nhiều","すくない|少ない|ít","むずかしい|難しい|khó","やさしい|易しい|dễ","おいしい|—|ngon","まずい|—|dở","あまい|甘い|ngọt","からい|辛い|cay","にがい|苦い|đắng","たのしい|楽しい|vui","つまらない|—|chán","おもしろい|面白い|thú vị","いそがしい|忙しい|bận","あぶない|危ない|nguy hiểm","いたい|痛い|đau","こわい|怖い|sợ","かわいい|可愛い|dễ thương","きたない|汚い|bẩn","あつい|暑い|nóng (tt)","さむい|寒い|lạnh (tt)","すずしい|涼しい|mát","つめたい|冷たい|lạnh (đồ)","あたたかい|暖かい|ấm","つよい|強い|mạnh","よわい|弱い|yếu","わかい|若い|trẻ","あかるい|明るい|sáng","くらい|暗い|tối","いい|良い|tốt","わるい|悪い|xấu","あかい|赤い|đỏ","あおい|青い|xanh dương","しろい|白い|trắng","くろい|黒い|đen","きいろい|黄色い|vàng","しずか|静か|yên tĩnh","にぎやか|賑やか|náo nhiệt","げんき|元気|khỏe","ゆうめい|有名|nổi tiếng","べんり|便利|tiện","ふべん|不便|bất tiện","すき|好き|thích","きらい|嫌い|ghét","じょうず|上手|giỏi","へた|下手|kém","しんせつ|親切|tốt bụng","きれい|綺麗|đẹp, sạch","ひま|暇|rảnh","たいへん|大変|vất vả"],
  misc: ["だれ|誰|ai","なに|何|cái gì","どう|—|thế nào","どこ|—|ở đâu","これ|—|cái này","それ|—|cái đó","あれ|—|cái kia","ここ|—|chỗ này","そこ|—|chỗ đó","あそこ|—|chỗ kia","とても|—|rất","ちょっと|—|hơi","すこし|少し|một chút","たくさん|沢山|nhiều","ぜんぜん|全然|hoàn toàn không","よく|—|thường","もう|—|đã","まだ|—|chưa","いちばん|一番|nhất","もっと|—|hơn nữa","いっしょに|一緒に|cùng nhau","みんな|皆|mọi người","ぜんぶ|全部|toàn bộ","すぐ|—|ngay","ゆっくり|—|chậm rãi","はじめて|初めて|lần đầu","たぶん|多分|có lẽ","そして|—|và","でも|—|nhưng","だから|—|vì vậy","しかし|—|tuy nhiên","おはよう|—|chào buổi sáng","こんにちは|今日は|xin chào","こんばんは|今晩は|chào buổi tối","おやすみなさい|お休みなさい|chúc ngủ ngon","さようなら|—|tạm biệt","ありがとう|有難う|cảm ơn","すみません|—|xin lỗi","ごめんなさい|—|xin lỗi","おねがいします|お願いします|xin nhờ","どうぞ|—|xin mời","はじめまして|初めまして|rất vui được gặp","いってきます|行ってきます|tôi đi đây","ただいま|—|tôi về rồi","いただきます|—|xin phép ăn","ごちそうさま|—|cảm ơn bữa ăn","はい|—|vâng","いいえ|—|không","そうです|—|đúng vậy"]
};

const GRAMMAR = [
  { title: "1. A は B です", formula: "A は B です", meaning: "A là B", usage: "Dùng để giới thiệu tên, nghề nghiệp, quốc tịch. Trợ từ は đọc là 'wa'.", examples: [{ jp: "わたしは学生です。", r: "watashi wa gakusei desu.", vi: "Tôi là học sinh." }, { jp: "これは本です。", r: "kore wa hon desu.", vi: "Đây là sách." }] },
  { title: "2. A は B じゃありません", formula: "A は B じゃありません / ではありません", meaning: "A không phải là B", usage: "Phủ định của mẫu câu 1. じゃ là cách nói thân mật của では.", examples: [{ jp: "わたしは先生じゃありません。", r: "watashi wa sensei ja arimasen.", vi: "Tôi không phải là giáo viên." }] },
  { title: "3. A は B ですか", formula: "A は B ですか", meaning: "A có phải là B không?", usage: "Mẫu câu hỏi Yes/No. Cuối câu thêm trợ từ nghi vấn か.", examples: [{ jp: "あなたは学生ですか。", r: "anata wa gakusei desu ka.", vi: "Bạn có phải là học sinh không?" }, { jp: "はい、そうです。", r: "hai, sou desu.", vi: "Vâng, đúng vậy." }, { jp: "いいえ、ちがいます。", r: "iie, chigaimasu.", vi: "Không, không phải vậy." }] },
  { title: "4. Trợ từ も (cũng)", formula: "A も B です", meaning: "A cũng là B", usage: "Thay thế cho trợ từ は khi muốn nói 'cũng'. Dùng khi câu trước đã nhắc đến đối tượng tương tự.", examples: [{ jp: "わたしは学生です。田中さんも学生です。", r: "watashi wa gakusei desu. tanaka san mo gakusei desu.", vi: "Tôi là học sinh. Anh Tanaka cũng là học sinh." }] },
  { title: "5. Trợ từ の (sở hữu)", formula: "A の B", meaning: "B của A", usage: "Dùng để chỉ sự sở hữu hoặc nguồn gốc.", examples: [{ jp: "これはわたしの本です。", r: "kore wa watashi no hon desu.", vi: "Đây là sách của tôi." }, { jp: "ベトナムの料理です。", r: "betonamu no ryouri desu.", vi: "Là món ăn Việt Nam." }] },
  { title: "6. Trợ từ を (tân ngữ)", formula: "N を V", meaning: "Làm gì đó với N", usage: "Đi kèm với tha động từ (ngoại động từ), chỉ đối tượng chịu tác động của hành động.", examples: [{ jp: "ごはんを食べます。", r: "gohan o tabemasu.", vi: "Tôi ăn cơm." }, { jp: "テレビを見ます。", r: "terebi o mimasu.", vi: "Tôi xem TV." }] },
  { title: "7. Trợ từ で (địa điểm hành động)", formula: "N で V", meaning: "Làm gì đó ở N", usage: "Chỉ địa điểm diễn ra hành động.", examples: [{ jp: "図書館で勉強します。", r: "toshokan de benkyou shimasu.", vi: "Tôi học ở thư viện." }] },
  { title: "8. Trợ từ へ / に (hướng di chuyển)", formula: "N へ / に 行きます", meaning: "Đi đến N", usage: "Chỉ hướng hoặc đích đến của hành động di chuyển.", examples: [{ jp: "日本へ行きます。", r: "nihon e ikimasu.", vi: "Tôi đi Nhật Bản." }] },
  { title: "9. Động từ (thể ます)", formula: "V ます / V ません / V ました / V ませんでした", meaning: "Khẳng định / Phủ định / Quá khứ / Phủ định quá khứ", usage: "Thể lịch sự của động từ. Dùng trong giao tiếp hàng ngày.", examples: [{ jp: "行きます", r: "ikimasu", vi: "đi" }, { jp: "行きません", r: "ikimasen", vi: "không đi" }, { jp: "行きました", r: "ikimashita", vi: "đã đi" }, { jp: "行きませんでした", r: "ikimasen deshita", vi: "đã không đi" }] },
  { title: "10. Tính từ đuôi い", formula: "Aい です / Aくないです / Aかったです", meaning: "Khẳng định / Phủ định / Quá khứ", usage: "Tính từ đuôi い có cách chia đặc biệt: bỏ い thêm くない (phủ định), thêm かった (quá khứ).", examples: [{ jp: "おいしいです。", r: "oishii desu.", vi: "Ngon." }, { jp: "おいしくないです。", r: "oishikunai desu.", vi: "Không ngon." }, { jp: "おいしかったです。", r: "oishikatta desu.", vi: "Đã ngon." }] },
  { title: "11. Tính từ đuôi な", formula: "Aな です / Aじゃありません / Aでした", meaning: "Khẳng định / Phủ định / Quá khứ", usage: "Tính từ đuôi な chỉ thêm な khi bổ nghĩa cho danh từ. Khi làm vị ngữ thì chia giống danh từ.", examples: [{ jp: "きれいです。", r: "kirei desu.", vi: "Đẹp." }, { jp: "きれいじゃありません。", r: "kirei ja arimasen.", vi: "Không đẹp." }] },
  { title: "12. が (nhưng)", formula: "Mệnh đề 1 が Mệnh đề 2", meaning: "Nhưng", usage: "Dùng để nối hai câu mang ý nghĩa tương phản, trái ngược nhau.", examples: [{ jp: "日本語は難しいですが、面白いです。", r: "nihongo wa muzukashii desu ga, omoshiroi desu.", vi: "Tiếng Nhật khó nhưng mà thú vị." }] },
  { title: "13. から (vì)", formula: "Mệnh đề 1 から Mệnh đề 2", meaning: "Vì... nên...", usage: "Mệnh đề đứng trước から là nguyên nhân, mệnh đề sau là kết quả.", examples: [{ jp: "時間がありませんから、早く行きましょう。", r: "jikan ga arimasen kara, hayaku ikimashou.", vi: "Vì không có thời gian nên chúng ta đi nhanh thôi." }] },
  { title: "14. ましょう (rủ rê)", formula: "V ましょう", meaning: "Chúng ta hãy cùng...", usage: "Dùng để rủ rê, đề xuất cùng làm gì đó với người khác.", examples: [{ jp: "一緒に昼ご飯を食べましょう。", r: "issho ni hirugohan o tabemashou.", vi: "Chúng ta cùng ăn trưa nhé." }] },
  { title: "15. ませんか (mời mọc)", formula: "V ませんか", meaning: "Bạn có muốn... không?", usage: "Lịch sự hơn ましょう, dùng để mời ai đó làm gì một cách nhã nhặn.", examples: [{ jp: "コーヒーを飲みませんか。", r: "koohii o nomimasen ka.", vi: "Bạn có muốn uống cà phê không?" }] },
  { title: "16. てください (yêu cầu)", formula: "Vて ください", meaning: "Hãy làm...", usage: "Dùng để đưa ra yêu cầu, đề nghị ai đó làm gì.", examples: [{ jp: "名前を書いてください。", r: "namae o kaite kudasai.", vi: "Hãy viết tên vào." }] },
  { title: "17. ています (đang làm gì)", formula: "Vて います", meaning: "Đang làm gì đó", usage: "Diễn tả hành động đang diễn ra ở hiện tại hoặc trạng thái tiếp diễn.", examples: [{ jp: "今、本を読んでいます。", r: "ima, hon o yonde imasu.", vi: "Bây giờ tôi đang đọc sách." }] },
  { title: "18. てもいいです (cho phép)", formula: "Vて もいいです", meaning: "Có thể làm... (xin phép)", usage: "Dùng để xin phép hoặc cho phép ai đó làm gì.", examples: [{ jp: "写真を撮ってもいいですか。", r: "shashin o totte mo ii desu ka.", vi: "Tôi có thể chụp ảnh được không?" }] },
  { title: "19. てはいけません (cấm đoán)", formula: "Vて はいけません", meaning: "Không được làm...", usage: "Dùng để cấm đoán, không cho phép ai đó làm gì.", examples: [{ jp: "ここでタバコを吸ってはいけません。", r: "koko de tabako o sutte wa ikemasen.", vi: "Không được hút thuốc ở đây." }] },
  { title: "20. が ほしいです (muốn)", formula: "N が ほしいです", meaning: "Tôi muốn có N", usage: "Diễn tả mong muốn sở hữu một vật gì đó.", examples: [{ jp: "新しい車がほしいです。", r: "atarashii kuruma ga hoshii desu.", vi: "Tôi muốn có một chiếc xe mới." }] }
];

const ALPHABET = {
  hiragana: [
    { romaji: "a", char: "あ" }, { romaji: "i", char: "い" }, { romaji: "u", char: "う" }, { romaji: "e", char: "え" }, { romaji: "o", char: "お" },
    { romaji: "ka", char: "か" }, { romaji: "ki", char: "き" }, { romaji: "ku", char: "く" }, { romaji: "ke", char: "け" }, { romaji: "ko", char: "こ" },
    { romaji: "sa", char: "さ" }, { romaji: "shi", char: "し" }, { romaji: "su", char: "す" }, { romaji: "se", char: "せ" }, { romaji: "so", char: "そ" },
    { romaji: "ta", char: "た" }, { romaji: "chi", char: "ち" }, { romaji: "tsu", char: "つ" }, { romaji: "te", char: "て" }, { romaji: "to", char: "と" },
    { romaji: "na", char: "な" }, { romaji: "ni", char: "に" }, { romaji: "nu", char: "ぬ" }, { romaji: "ne", char: "ね" }, { romaji: "no", char: "の" },
    { romaji: "ha", char: "は" }, { romaji: "hi", char: "ひ" }, { romaji: "fu", char: "ふ" }, { romaji: "he", char: "へ" }, { romaji: "ho", char: "ほ" },
    { romaji: "ma", char: "ま" }, { romaji: "mi", char: "み" }, { romaji: "mu", char: "む" }, { romaji: "me", char: "め" }, { romaji: "mo", char: "も" },
    { romaji: "ya", char: "や" }, { romaji: "yu", char: "ゆ" }, { romaji: "yo", char: "よ" },
    { romaji: "ra", char: "ら" }, { romaji: "ri", char: "り" }, { romaji: "ru", char: "る" }, { romaji: "re", char: "れ" }, { romaji: "ro", char: "ろ" },
    { romaji: "wa", char: "わ" }, { romaji: "wo", char: "を" }, { romaji: "n", char: "ん" }
  ],
  katakana: [
    { romaji: "a", char: "ア" }, { romaji: "i", char: "イ" }, { romaji: "u", char: "ウ" }, { romaji: "e", char: "エ" }, { romaji: "o", char: "オ" },
    { romaji: "ka", char: "カ" }, { romaji: "ki", char: "キ" }, { romaji: "ku", char: "ク" }, { romaji: "ke", char: "ケ" }, { romaji: "ko", char: "コ" },
    { romaji: "sa", char: "サ" }, { romaji: "shi", char: "シ" }, { romaji: "su", char: "ス" }, { romaji: "se", char: "セ" }, { romaji: "so", char: "ソ" },
    { romaji: "ta", char: "タ" }, { romaji: "chi", char: "チ" }, { romaji: "tsu", char: "ツ" }, { romaji: "te", char: "テ" }, { romaji: "to", char: "ト" },
    { romaji: "na", char: "ナ" }, { romaji: "ni", char: "ニ" }, { romaji: "nu", char: "ヌ" }, { romaji: "ne", char: "ネ" }, { romaji: "no", char: "ノ" },
    { romaji: "ha", char: "ハ" }, { romaji: "hi", char: "ヒ" }, { romaji: "fu", char: "フ" }, { romaji: "he", char: "ヘ" }, { romaji: "ho", char: "ホ" },
    { romaji: "ma", char: "マ" }, { romaji: "mi", char: "ミ" }, { romaji: "mu", char: "ム" }, { romaji: "me", char: "メ" }, { romaji: "mo", char: "モ" },
    { romaji: "ya", char: "ヤ" }, { romaji: "yu", char: "ユ" }, { romaji: "yo", char: "ヨ" },
    { romaji: "ra", char: "ラ" }, { romaji: "ri", char: "リ" }, { romaji: "ru", char: "ル" }, { romaji: "re", char: "レ" }, { romaji: "ro", char: "ロ" },
    { romaji: "wa", char: "ワ" }, { romaji: "wo", char: "ヲ" }, { romaji: "n", char: "ン" }
  ]
};

const ALPHABET_ROWS = [
  { title: "Nguyên âm", romaji: ["a", "i", "u", "e", "o"] },
  { title: "Hàng K", romaji: ["ka", "ki", "ku", "ke", "ko"] },
  { title: "Hàng S", romaji: ["sa", "shi", "su", "se", "so"] },
  { title: "Hàng T", romaji: ["ta", "chi", "tsu", "te", "to"] },
  { title: "Hàng N", romaji: ["na", "ni", "nu", "ne", "no"] },
  { title: "Hàng H", romaji: ["ha", "hi", "fu", "he", "ho"] },
  { title: "Hàng M", romaji: ["ma", "mi", "mu", "me", "mo"] },
  { title: "Hàng Y", romaji: ["ya", "yu", "yo"] },
  { title: "Hàng R", romaji: ["ra", "ri", "ru", "re", "ro"] },
  { title: "Hàng W và N", romaji: ["wa", "wo", "n"] }
];

function makeKanaLesson(title, romaji, chars, note) {
  var kanaChars = Array.isArray(chars) ? chars : Array.from(chars);
  return {
    title: title,
    note: note || "",
    items: kanaChars.map(function (char, index) {
      return { romaji: romaji[index], char: char };
    })
  };
}

const ALPHABET_EXTRA = {
  hiragana: [
    makeKanaLesson("Âm đục: hàng G", ["ga", "gi", "gu", "ge", "go"], "がぎぐげご"),
    makeKanaLesson("Âm đục: hàng Z", ["za", "ji", "zu", "ze", "zo"], "ざじずぜぞ"),
    makeKanaLesson("Âm đục: hàng D", ["da", "ji", "zu", "de", "do"], "だぢづでど", "ぢ và づ ít gặp; thường đọc gần giống じ và ず."),
    makeKanaLesson("Âm đục: hàng B", ["ba", "bi", "bu", "be", "bo"], "ばびぶべぼ"),
    makeKanaLesson("Âm bán đục: hàng P", ["pa", "pi", "pu", "pe", "po"], "ぱぴぷぺぽ"),
    makeKanaLesson("Âm ghép: K", ["kya", "kyu", "kyo"], ["きゃ", "きゅ", "きょ"]),
    makeKanaLesson("Âm ghép: SH", ["sha", "shu", "sho"], ["しゃ", "しゅ", "しょ"]),
    makeKanaLesson("Âm ghép: CH", ["cha", "chu", "cho"], ["ちゃ", "ちゅ", "ちょ"]),
    makeKanaLesson("Âm ghép: N", ["nya", "nyu", "nyo"], ["にゃ", "にゅ", "にょ"]),
    makeKanaLesson("Âm ghép: H", ["hya", "hyu", "hyo"], ["ひゃ", "ひゅ", "ひょ"]),
    makeKanaLesson("Âm ghép: M", ["mya", "myu", "myo"], ["みゃ", "みゅ", "みょ"]),
    makeKanaLesson("Âm ghép: R", ["rya", "ryu", "ryo"], ["りゃ", "りゅ", "りょ"]),
    makeKanaLesson("Âm ghép: G", ["gya", "gyu", "gyo"], ["ぎゃ", "ぎゅ", "ぎょ"]),
    makeKanaLesson("Âm ghép: J", ["ja", "ju", "jo"], ["じゃ", "じゅ", "じょ"]),
    makeKanaLesson("Âm ghép: B", ["bya", "byu", "byo"], ["びゃ", "びゅ", "びょ"]),
    makeKanaLesson("Âm ghép: P", ["pya", "pyu", "pyo"], ["ぴゃ", "ぴゅ", "ぴょ"]),
    makeKanaLesson("Âm ngắt", ["ngắt phụ âm"], "っ", "Chữ nhỏ っ làm ngắt và nhân đôi phụ âm đầu của âm tiết tiếp theo.")
  ],
  katakana: [
    makeKanaLesson("Âm đục: hàng G", ["ga", "gi", "gu", "ge", "go"], "ガギグゲゴ"),
    makeKanaLesson("Âm đục: hàng Z", ["za", "ji", "zu", "ze", "zo"], "ザジズゼゾ"),
    makeKanaLesson("Âm đục: hàng D", ["da", "ji", "zu", "de", "do"], "ダヂヅデド", "ヂ và ヅ ít gặp; thường đọc gần giống ジ và ズ."),
    makeKanaLesson("Âm đục: hàng B", ["ba", "bi", "bu", "be", "bo"], "バビブベボ"),
    makeKanaLesson("Âm bán đục: hàng P", ["pa", "pi", "pu", "pe", "po"], "パピプペポ"),
    makeKanaLesson("Âm ghép: K", ["kya", "kyu", "kyo"], ["キャ", "キュ", "キョ"]),
    makeKanaLesson("Âm ghép: SH", ["sha", "shu", "sho"], ["シャ", "シュ", "ショ"]),
    makeKanaLesson("Âm ghép: CH", ["cha", "chu", "cho"], ["チャ", "チュ", "チョ"]),
    makeKanaLesson("Âm ghép: N", ["nya", "nyu", "nyo"], ["ニャ", "ニュ", "ニョ"]),
    makeKanaLesson("Âm ghép: H", ["hya", "hyu", "hyo"], ["ヒャ", "ヒュ", "ヒョ"]),
    makeKanaLesson("Âm ghép: M", ["mya", "myu", "myo"], ["ミャ", "ミュ", "ミョ"]),
    makeKanaLesson("Âm ghép: R", ["rya", "ryu", "ryo"], ["リャ", "リュ", "リョ"]),
    makeKanaLesson("Âm ghép: G", ["gya", "gyu", "gyo"], ["ギャ", "ギュ", "ギョ"]),
    makeKanaLesson("Âm ghép: J", ["ja", "ju", "jo"], ["ジャ", "ジュ", "ジョ"]),
    makeKanaLesson("Âm ghép: B", ["bya", "byu", "byo"], ["ビャ", "ビュ", "ビョ"]),
    makeKanaLesson("Âm ghép: P", ["pya", "pyu", "pyo"], ["ピャ", "ピュ", "ピョ"]),
    makeKanaLesson("Âm ngắt", ["ngắt phụ âm"], "ッ", "Chữ nhỏ ッ làm ngắt và nhân đôi phụ âm đầu của âm tiết tiếp theo."),
    makeKanaLesson("Trường âm", ["kéo dài âm"], "ー", "Dấu ー kéo dài nguyên âm đứng trước; thường gặp trong từ Katakana.")
  ]
};