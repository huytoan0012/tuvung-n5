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

const RAW_EXTRA = {
  num: [
    "なんこ|何個|bao nhiêu cái","なんにん|何人|bao nhiêu người","なんまい|何枚|bao nhiêu tờ, cái mỏng",
    "なんぼん|何本|bao nhiêu vật dài","なんさつ|何冊|bao nhiêu quyển","なんかい|何回|bao nhiêu lần",
    "なんかい|何階|tầng mấy","なんばん|何番|số thứ tự nào","おおぜい|大勢|đông người",
    "すうじ|数字|chữ số","いちど|一度|một lần"
  ],
  time: [
    "いちがつ|一月|tháng Một","にがつ|二月|tháng Hai","さんがつ|三月|tháng Ba","しがつ|四月|tháng Tư",
    "ごがつ|五月|tháng Năm","ろくがつ|六月|tháng Sáu","しちがつ|七月|tháng Bảy","はちがつ|八月|tháng Tám",
    "くがつ|九月|tháng Chín","じゅうがつ|十月|tháng Mười","じゅういちがつ|十一月|tháng Mười Một",
    "じゅうにがつ|十二月|tháng Mười Hai","おととし|一昨年|năm kia","さらいねん|再来年|năm sau nữa",
    "せんせんしゅう|先々週|hai tuần trước","さらいしゅう|再来週|hai tuần nữa","さらいげつ|再来月|tháng sau nữa",
    "げつまつ|月末|cuối tháng","ねんまつ|年末|cuối năm","しあさって|明々後日|ba ngày nữa"
  ],
  people: [
    "ぼく|僕|tôi (nam giới, thân mật)","かれ|彼|anh ấy","かのじょ|彼女|cô ấy, bạn gái","じぶん|自分|bản thân",
    "そふ|祖父|ông (của mình)","そぼ|祖母|bà (của mình)","おじ|叔父|chú, cậu, bác (của mình)",
    "おば|叔母|cô, dì, bác (của mình)","いとこ|—|anh chị em họ","むすこ|息子|con trai",
    "むすめ|娘|con gái","あかちゃん|赤ちゃん|em bé","おきゃくさん|お客さん|khách",
    "せんぱい|先輩|tiền bối","こうはい|後輩|hậu bối","かた|方|vị, người (cách nói lịch sự)",
    "かた|肩|vai","ひじ|肘|khuỷu tay","ひざ|膝|đầu gối","むね|胸|ngực"
  ],
  things: [
    "きょうかしょ|教科書|sách giáo khoa","しゅくだい|宿題|bài tập về nhà","しけん|試験|bài thi",
    "もんだい|問題|câu hỏi, vấn đề","こたえ|答え|câu trả lời","しつもん|質問|câu hỏi",
    "じゅぎょう|授業|tiết học","れんしゅう|練習|bài luyện tập","さくぶん|作文|bài văn","ページ|—|trang sách",
    "ふとん|布団|đệm ngủ kiểu Nhật","まくら|枕|gối","もうふ|毛布|chăn","れいぞうこ|冷蔵庫|tủ lạnh",
    "せんたくき|洗濯機|máy giặt","そうじき|掃除機|máy hút bụi","エアコン|—|máy điều hòa",
    "せんぷうき|扇風機|quạt điện","アイロン|—|bàn là","シャワー|—|vòi sen",
    "かがみ|鏡|gương","ほんだな|本棚|giá sách","ごみばこ|ごみ箱|thùng rác","タオル|—|khăn tắm",
    "せっけん|石鹸|xà phòng","シャンプー|—|dầu gội","はぶらし|歯ブラシ|bàn chải đánh răng",
    "はみがきこ|歯磨き粉|kem đánh răng","くし|櫛|lược","ふくろ|袋|túi",
    "もも|桃|đào","なし|梨|lê","すいか|西瓜|dưa hấu","メロン|—|dưa lưới","レモン|—|chanh vàng",
    "トマト|—|cà chua","きゅうり|胡瓜|dưa chuột","キャベツ|—|bắp cải","たまねぎ|玉ねぎ|hành tây",
    "じゃがいも|—|khoai tây","にんじん|人参|cà rốt","だいこん|大根|củ cải trắng","とうふ|豆腐|đậu phụ",
    "チーズ|—|phô mai","ヨーグルト|—|sữa chua","ほうき|箒|chổi","ちりとり|塵取り|cái hốt rác",
    "ぞうきん|雑巾|giẻ lau","じょうぎ|定規|thước kẻ","ふでばこ|筆箱|hộp bút",
    "せんす|扇子|quạt giấy","ゆびわ|指輪|nhẫn","ほうちょう|包丁|dao làm bếp",
    "まないた|まな板|thớt","かびん|花瓶|lọ hoa"
  ],
  places: [
    "ほんや|本屋|hiệu sách","はなや|花屋|tiệm hoa","やおや|八百屋|cửa hàng rau quả",
    "にくや|肉屋|cửa hàng thịt","さかなや|魚屋|cửa hàng cá","くすりや|薬屋|hiệu thuốc",
    "パンや|パン屋|tiệm bánh mì","しょくどう|食堂|nhà ăn","きょうしつ|教室|phòng học",
    "じむしょ|事務所|văn phòng","かいぎしつ|会議室|phòng họp","うけつけ|受付|quầy lễ tân",
    "ろうか|廊下|hành lang","かいだん|階段|cầu thang","エレベーター|—|thang máy",
    "エスカレーター|—|thang cuốn","たてもの|建物|tòa nhà","みなと|港|cảng",
    "はし|橋|cây cầu","ちゅうしゃじょう|駐車場|bãi đỗ xe","きっぷうりば|切符売り場|quầy bán vé",
    "きょうかい|教会|nhà thờ","ゆうえんち|遊園地|công viên giải trí","どうぶつえん|動物園|sở thú",
    "はくぶつかん|博物館|bảo tàng"
  ],
  verbs: [
    "うたう|歌う|hát","おどる|踊る|nhảy, múa","おくる|送る|gửi, tiễn","あびる|浴びる|tắm (vòi sen)",
    "うごく|動く|chuyển động","かたづける|片付ける|dọn dẹp","かえる|変える|thay đổi",
    "きえる|消える|biến mất, tắt","かわる|変わる|thay đổi","かわく|乾く|khô",
    "くもる|曇る|trời nhiều mây","こまる|困る|gặp khó khăn","さがす|探す|tìm kiếm",
    "しまる|閉まる|đóng lại","すてる|捨てる|vứt bỏ","つづく|続く|tiếp diễn",
    "つづける|続ける|tiếp tục","つれていく|連れて行く|dẫn theo (đi)","つれてくる|連れて来る|dẫn theo (đến)",
    "とまる|止まる|dừng lại","とめる|止める|dừng, đỗ","なおす|直す|sửa chữa",
    "なく|泣く|khóc","なくす|無くす|làm mất","なくなる|無くなる|bị mất, hết",
    "ひっこす|引っ越す|chuyển nhà","ひろう|拾う|nhặt","まける|負ける|thua",
    "まにあう|間に合う|kịp giờ","みつける|見つける|tìm thấy","むかえる|迎える|đón",
    "やく|焼く|nướng","わらう|笑う|cười","わたす|渡す|đưa, trao",
    "うれる|売れる|bán chạy","うまれる|生まれる|được sinh ra","おくれる|遅れる|muộn, trễ",
    "おこる|怒る|tức giận","ある|有る|có (đồ vật)","いる|居る|có (người, động vật)",
    "きる|切る|cắt","かぶる|被る|đội (mũ)","はく|履く|mặc (quần, giày)",
    "ぬぐ|脱ぐ|cởi","つく|着く|đến nơi","いそぐ|急ぐ|vội, nhanh lên",
    "しぬ|死ぬ|chết","つかれる|疲れる|mệt","とどく|届く|được gửi tới",
    "かつ|勝つ|thắng","さく|咲く|nở (hoa)","ぬる|塗る|bôi, sơn",
    "とおる|通る|đi qua","こわれる|壊れる|bị hỏng"
  ],
  adj: [
    "すっぱい|酸っぱい|chua","しょっぱい|塩っぱい|mặn","うすい|薄い|mỏng, nhạt",
    "あつい|熱い|nóng (đồ vật)","あつい|厚い|dày","ふとい|太い|béo, to (đường kính)",
    "ほそい|細い|gầy, mảnh","かたい|硬い|cứng","やわらかい|柔らかい|mềm",
    "まるい|丸い|tròn","しかくい|四角い|vuông","きびしい|厳しい|nghiêm khắc",
    "うれしい|嬉しい|vui mừng","かなしい|悲しい|buồn","さびしい|寂しい|cô đơn",
    "ねむい|眠い|buồn ngủ","ひどい|酷い|tệ, nghiêm trọng","こまかい|細かい|nhỏ, chi tiết",
    "おかしい|—|lạ, buồn cười","うまい|—|ngon, giỏi","えらい|偉い|đáng kính, giỏi",
    "めずらしい|珍しい|hiếm","うるさい|—|ồn","うつくしい|美しい|đẹp",
    "へん|変|lạ","ていねい|丁寧|lịch sự, cẩn thận","りっぱ|立派|tuyệt vời, đáng nể",
    "あんぜん|安全|an toàn","たいせつ|大切|quan trọng","じょうぶ|丈夫|bền, khỏe"
  ],
  misc: [
    "どれ|—|cái nào","どちら|—|phía nào, cái nào (lịch sự)","どの|—|nào (đứng trước danh từ)",
    "どんな|—|như thế nào, loại nào","どうして|—|tại sao","だれか|誰か|ai đó",
    "なにか|何か|cái gì đó","どこか|—|nơi nào đó","いつか|—|một ngày nào đó",
    "どこでも|—|bất cứ đâu","だれでも|誰でも|bất cứ ai","なにも|何も|không gì (đi với phủ định)",
    "だれも|誰も|không ai (đi với phủ định)","どれも|—|cái nào cũng","あまり|—|không… lắm (đi với phủ định)",
    "かなり|—|khá, tương đối","だんだん|—|dần dần","もちろん|—|tất nhiên",
    "たとえば|例えば|ví dụ như","まず|—|trước tiên","つぎに|次に|tiếp theo",
    "さいごに|最後に|cuối cùng","あとで|後で|sau đó","それから|—|sau đó, rồi",
    "それに|—|hơn nữa","それでは|—|vậy thì","では|—|vậy thì",
    "また|—|lại, cũng","もし|—|nếu","もうすぐ|—|sắp, chẳng bao lâu nữa",
    "ちょうど|—|vừa đúng","いろいろ|色々|nhiều loại, nhiều thứ",
    "いっしょうけんめい|一生懸命|hết sức, chăm chỉ","だいたい|大体|đại khái, khoảng",
    "まっすぐ|—|thẳng, thẳng tiến"
  ]
};

Object.keys(RAW_EXTRA).forEach(function (category) {
  RAW[category] = RAW[category].concat(RAW_EXTRA[category]);
});
RAW.adj = RAW.adj.filter(function (word) { return word !== "いたい|痛い|đau"; });

const GRAMMAR = [
  { title: "Chào hỏi và giới thiệu", formula: "N は N です · N は N じゃありません · N ですか · N も · N の N", meaning: "Nói ai là ai, hỏi xác nhận, nói “cũng” và sở hữu.", usage: "は nêu chủ đề (đọc là wa); も thay は khi nghĩa là “cũng”; の nối hai danh từ.", examples: [{ jp: "わたしは学生です。", r: "watashi wa gakusei desu.", vi: "Tôi là học sinh." }, { jp: "ミンさんも学生ですか。", r: "Min-san mo gakusei desu ka.", vi: "Bạn Minh cũng là học sinh à?" }] },
  { title: "Chỉ định người và đồ vật", formula: "これ／それ／あれ · この／その／あの + N · N1 ですか、N2 ですか", meaning: "Chọn và xác định người/vật theo khoảng cách.", usage: "これ đứng độc lập; この phải đứng trước danh từ. そうです xác nhận, ちがいます phủ nhận.", examples: [{ jp: "これはわたしのかさです。", r: "kore wa watashi no kasa desu.", vi: "Đây là ô của tôi." }, { jp: "この本はだれのですか。", r: "kono hon wa dare no desu ka.", vi: "Quyển sách này là của ai?" }] },
  { title: "Địa điểm và giá cả", formula: "ここ／そこ／あそこ · N はどこですか · N はいくらですか", meaning: "Hỏi nơi chốn, vị trí và giá tiền.", usage: "こちら／そちら／あちら lịch sự hơn; どこの N hỏi về nơi xuất xứ.", examples: [{ jp: "銀行はどこですか。", r: "ginkou wa doko desu ka.", vi: "Ngân hàng ở đâu?" }, { jp: "このりんごはいくらですか。", r: "kono ringo wa ikura desu ka.", vi: "Quả táo này giá bao nhiêu?" }] },
  { title: "Giờ giấc và lịch sinh hoạt", formula: "いま N 時 N 分です · N から N まで · Vます／ません／ました", meaning: "Nói thời gian và hành động theo hiện tại/quá khứ.", usage: "ます là khẳng định lịch sự; ません phủ định; ました là quá khứ. から／まで chỉ mốc bắt đầu/kết thúc.", examples: [{ jp: "毎朝七時に起きます。", r: "maiasa shichi-ji ni okimasu.", vi: "Mỗi sáng tôi thức dậy lúc 7 giờ." }, { jp: "きのう勉強しませんでした。", r: "kinou benkyou shimasen deshita.", vi: "Hôm qua tôi đã không học." }] },
  { title: "Đi, đến và trở về", formula: "N へ行きます／来ます／帰ります · phương tiện で · người と", meaning: "Nói nơi đến, phương tiện và người đi cùng.", usage: "へ đánh dấu hướng đến (đọc là e); で đánh dấu phương tiện; と nghĩa là cùng với.", examples: [{ jp: "友だちと電車で学校へ行きます。", r: "tomodachi to densha de gakkou e ikimasu.", vi: "Tôi đi tàu đến trường cùng bạn." }, { jp: "いつ日本へ来ましたか。", r: "itsu Nihon e kimashita ka.", vi: "Bạn đã đến Nhật khi nào?" }] },
  { title: "Hành động hằng ngày và lời mời", formula: "N を V · nơi chốn で V · Vませんか · Vましょう", meaning: "Nói làm gì ở đâu, rủ hoặc mời ai đó.", usage: "を đánh dấu vật chịu tác động; で đánh dấu nơi hành động xảy ra. ませんか là lời mời nhẹ nhàng.", examples: [{ jp: "食堂で昼ご飯を食べませんか。", r: "shokudou de hirugohan o tabemasen ka.", vi: "Mình ăn trưa ở nhà ăn nhé?" }, { jp: "いっしょに帰りましょう。", r: "issho ni kaerimashou.", vi: "Cùng về nhé." }] },
  { title: "Dùng đồ vật và trao nhận", formula: "N で V · A は B に N をあげます · N をもらいます · もう Vました", meaning: "Nói công cụ/ngôn ngữ, cho–nhận đồ và việc đã làm xong.", usage: "で có thể chỉ công cụ hoặc ngôn ngữ; あげます là cho, もらいます là nhận. もう đi với hành động đã hoàn tất.", examples: [{ jp: "はしで魚を食べます。", r: "hashi de sakana o tabemasu.", vi: "Tôi ăn cá bằng đũa." }, { jp: "もう宿題をしました。", r: "mou shukudai o shimashita.", vi: "Tôi làm bài tập xong rồi." }] },
  { title: "Miêu tả bằng tính từ", formula: "い-adj: ～いです／～くないです · な-adj: ～です／～じゃありません · N は A です", meaning: "Miêu tả đặc điểm và nối hai ý.", usage: "Tính từ い thường bỏ い, thêm くない để phủ định; tính từ な dùng な trước danh từ. が có thể nối ý tương phản.", examples: [{ jp: "この町は静かで、きれいです。", r: "kono machi wa shizuka de, kirei desu.", vi: "Thị trấn này yên tĩnh và đẹp." }, { jp: "このかばんは高くないです。", r: "kono kaban wa takakunai desu.", vi: "Chiếc cặp này không đắt." }] },
  { title: "Sở thích, hiểu biết và lý do", formula: "N が好き／きらいです · N がわかります · ～から · どうして", meaning: "Nói sở thích, khả năng hiểu và giải thích nguyên nhân.", usage: "好き／きらい／わかります thường đi với が. Đặt lý do trước から; hỏi lý do bằng どうして.", examples: [{ jp: "日本の音楽が好きです。", r: "Nihon no ongaku ga suki desu.", vi: "Tôi thích nhạc Nhật." }, { jp: "どうして早く帰りますか。用事がありますから。", r: "doushite hayaku kaerimasu ka. youji ga arimasu kara.", vi: "Sao bạn về sớm? Vì tôi có việc." }] },
  { title: "Có và ở đâu", formula: "N があります · người／động vật がいます · nơi に N がいます／あります · N や N", meaning: "Nói sự tồn tại và vị trí của đồ vật, người, động vật.", usage: "あります dùng cho đồ vật/cây cối; います dùng cho người/động vật. や liệt kê một vài ví dụ, không nhất thiết là toàn bộ.", examples: [{ jp: "机の上に本があります。", r: "tsukue no ue ni hon ga arimasu.", vi: "Có quyển sách trên bàn." }, { jp: "教室に学生が三人います。", r: "kyoushitsu ni gakusei ga sannin imasu.", vi: "Có ba học sinh trong lớp." }] },
  { title: "Số lượng và tần suất", formula: "số lượng + N · thời lượng + V · thời lượngに số lần", meaning: "Đếm đồ vật/người, nói khoảng thời gian và tần suất.", usage: "Số lượng thường đứng trước động từ; với danh từ có bộ đếm, đặt bộ đếm ngay sau danh từ. Hỏi số lượng bằng いくつ／何人／何枚.", examples: [{ jp: "りんごを三つ買いました。", r: "ringo o mittsu kaimashita.", vi: "Tôi đã mua ba quả táo." }, { jp: "一週間に二回泳ぎます。", r: "isshuukan ni nikai oyogimasu.", vi: "Tôi bơi hai lần mỗi tuần." }] },
  { title: "Quá khứ và so sánh", formula: "Aかったです／Aでした · A は B より… · どちらが… · N の中で一番", meaning: "Nhận xét quá khứ và so sánh hai hay nhiều sự vật.", usage: "Tính từ い đổi い thành かった; tính từ な/danh từ dùng でした. より nêu đối tượng làm mốc so sánh.", examples: [{ jp: "きのうは寒かったです。", r: "kinou wa samukatta desu.", vi: "Hôm qua trời lạnh." }, { jp: "電車はバスより速いです。", r: "densha wa basu yori hayai desu.", vi: "Tàu điện nhanh hơn xe buýt." }] },
  { title: "Mong muốn và dự định đi đâu", formula: "N がほしいです · Vます-stem + たいです · địa điểm へ Vます-stem に行きます", meaning: "Nói muốn có gì, muốn làm gì hoặc đi đâu để làm gì.", usage: "ほしい đi với danh từ; たい gắn vào gốc động từ. Mẫu “đi để làm” dùng に trước 行きます／来ます.", examples: [{ jp: "新しい自転車がほしいです。", r: "atarashii jitensha ga hoshii desu.", vi: "Tôi muốn có xe đạp mới." }, { jp: "本を買いに店へ行きます。", r: "hon o kai ni mise e ikimasu.", vi: "Tôi đến cửa hàng để mua sách." }] },
  { title: "Thể て: yêu cầu và hành động đang diễn ra", formula: "Vてください · Vています · Vましょうか", meaning: "Nhờ ai làm, nói đang làm và đề nghị giúp đỡ.", usage: "Thể て nối với ください để yêu cầu; ています diễn tả hành động đang diễn ra; ましょうか dùng để đề nghị làm giúp.", examples: [{ jp: "ここに名前を書いてください。", r: "koko ni namae o kaite kudasai.", vi: "Xin hãy viết tên vào đây." }, { jp: "荷物を持ちましょうか。", r: "nimotsu o mochimashou ka.", vi: "Để tôi xách hành lý giúp nhé?" }] },
  { title: "Xin phép và cấm đoán", formula: "Vてもいいです · Vてはいけません · trạng thái + ています", meaning: "Hỏi/cho phép, cấm làm và diễn tả trạng thái hiện tại.", usage: "てもいいですか hỏi xin phép; はいけません nêu điều không được làm. ています cũng diễn tả trạng thái kéo dài như đang sống ở đâu.", examples: [{ jp: "ここで写真を撮ってもいいですか。", r: "koko de shashin o totte mo ii desu ka.", vi: "Tôi chụp ảnh ở đây được không?" }, { jp: "この部屋に入ってはいけません。", r: "kono heya ni haitte wa ikemasen.", vi: "Không được vào phòng này." }] },
  { title: "Nối hành động và tính chất", formula: "Vて、V · い-adj → くて · な-adj／N → で · どうやって", meaning: "Kể các hành động theo thứ tự, nối tính chất và hỏi cách làm.", usage: "Thể て nối các hành động; くて／で nối tính từ hoặc danh từ. どうやって hỏi phương pháp/đường đi.", examples: [{ jp: "朝起きて、シャワーを浴びます。", r: "asa okite, shawaa o abimasu.", vi: "Sáng tôi thức dậy rồi tắm." }, { jp: "この店は安くて、おいしいです。", r: "kono mise wa yasukute, oishii desu.", vi: "Quán này rẻ và ngon." }] },
  { title: "Thể ない: không làm và nghĩa vụ", formula: "Vないでください · Vなければなりません · Vなくてもいいです", meaning: "Yêu cầu đừng làm, nói phải làm và không cần làm.", usage: "なければなりません là bắt buộc; なくてもいいです là không cần thiết. Chú ý hai cấu trúc này không mang cùng nghĩa.", examples: [{ jp: "ここで泳がないでください。", r: "koko de oyoganaide kudasai.", vi: "Xin đừng bơi ở đây." }, { jp: "毎日薬を飲まなければなりません。", r: "mainichi kusuri o nomanakereba narimasen.", vi: "Tôi phải uống thuốc mỗi ngày." }] },
  { title: "Thể từ điển: khả năng và sở thích", formula: "Vることができます · 趣味は Vることです · Vる前に", meaning: "Nói có thể làm gì, sở thích và việc cần làm trước.", usage: "Động từ thể từ điển + こと biến hành động thành danh từ; 前に nghĩa là trước khi làm.", examples: [{ jp: "妹は漢字を読むことができます。", r: "imouto wa kanji o yomu koto ga dekimasu.", vi: "Em gái tôi có thể đọc kanji." }, { jp: "寝る前に歯を磨きます。", r: "neru mae ni ha o migakimasu.", vi: "Tôi đánh răng trước khi ngủ." }] },
  { title: "Thể た: trải nghiệm và thay đổi", formula: "Vたことがあります · Vたり Vたりします · Aく／に なります", meaning: "Kể trải nghiệm, nêu vài hoạt động và nói sự thay đổi.", usage: "ことがあります nói đã từng; たり liệt kê ví dụ tiêu biểu. なります diễn tả trạng thái chuyển thành.", examples: [{ jp: "富士山に登ったことがあります。", r: "Fujisan ni nobotta koto ga arimasu.", vi: "Tôi đã từng leo núi Phú Sĩ." }, { jp: "最近、暖かくなりました。", r: "saikin, atatakaku narimashita.", vi: "Gần đây trời đã ấm lên." }] },
  { title: "Thể thông thường", formula: "Vる／Vない／Vた／Vなかった · い-adj · な-adj／N", meaning: "Dạng ngắn dùng trong hội thoại thân mật và làm nền cho mẫu câu khác.", usage: "Động từ có bốn dạng cơ bản: hiện tại khẳng định/phủ định và quá khứ khẳng định/phủ định. Danh từ/tính từ な ở hiện tại khẳng định thường bỏ だ trước けど.", examples: [{ jp: "今日は学校へ行かない。", r: "kyou wa gakkou e ikanai.", vi: "Hôm nay tôi không đi học." }, { jp: "この映画はおもしろかった。", r: "kono eiga wa omoshirokatta.", vi: "Bộ phim này hay." }] },
  { title: "Nêu ý kiến và trích dẫn", formula: "普通形 + と思います · câu + と言います · ～でしょう", meaning: "Nói điều mình nghĩ, thuật lại lời nói và phỏng đoán.", usage: "と nối nội dung được nghĩ/nói với động từ phía sau; でしょう diễn tả dự đoán hoặc xác nhận nhẹ.", examples: [{ jp: "明日は雨が降ると思います。", r: "ashita wa ame ga furu to omoimasu.", vi: "Tôi nghĩ ngày mai trời sẽ mưa." }, { jp: "田中さんは休むと言いました。", r: "Tanaka-san wa yasumu to iimashita.", vi: "Anh Tanaka nói rằng sẽ nghỉ." }] },
  { title: "Bổ nghĩa danh từ bằng mệnh đề", formula: "普通形 + N", meaning: "Thêm thông tin phía trước để xác định hoặc mô tả danh từ.", usage: "Mệnh đề bổ nghĩa đứng ngay trước danh từ; không dùng です／ます ở cuối mệnh đề bổ nghĩa.", examples: [{ jp: "これは母が作ったケーキです。", r: "kore wa haha ga tsukutta keeki desu.", vi: "Đây là chiếc bánh mẹ làm." }, { jp: "日本で買った時計を使っています。", r: "Nihon de katta tokei o tsukatte imasu.", vi: "Tôi đang dùng chiếc đồng hồ mua ở Nhật." }] },
  { title: "Nói “khi” và quy luật tự nhiên", formula: "Vる／Vた とき · N のとき · Vると、…", meaning: "Nói thời điểm xảy ra việc và kết quả thường theo sau một điều kiện.", usage: "Thể từ điển + とき thường là trước/sắp làm; thể た + とき là sau khi đã làm. と nêu kết quả tự nhiên hoặc lặp lại.", examples: [{ jp: "日本へ行ったとき、すしを食べました。", r: "Nihon e itta toki, sushi o tabemashita.", vi: "Khi đến Nhật, tôi đã ăn sushi." }, { jp: "このボタンを押すと、ドアが開きます。", r: "kono botan o osu to, doa ga akimasu.", vi: "Nếu nhấn nút này thì cửa mở." }] },
  { title: "Cho và nhận hành động", formula: "Vてあげます · Vてもらいます · Vてくれます", meaning: "Diễn tả ai làm giúp ai, nhìn từ người cho/nhận.", usage: "あげる: mình/người khác làm cho người khác; もらう: mình nhận sự giúp đỡ; くれる: người khác làm cho mình/nhóm mình.", examples: [{ jp: "友だちが宿題を手伝ってくれました。", r: "tomodachi ga shukudai o tetsudatte kuremashita.", vi: "Bạn đã giúp tôi làm bài tập." }, { jp: "わたしは妹に日本語を教えてあげます。", r: "watashi wa imouto ni Nihongo o oshiete agemasu.", vi: "Tôi dạy tiếng Nhật cho em gái." }] },
  { title: "Điều kiện “nếu” và “dù”", formula: "Vたら／Aかったら／Nだったら · ～ても", meaning: "Nói điều kiện có thể xảy ra và tình huống trái dự đoán.", usage: "たら thường dùng cho “nếu/khi”; ても mang nghĩa “dù… vẫn…”. Với danh từ/tính từ な dùng でも.", examples: [{ jp: "時間があったら、映画を見ます。", r: "jikan ga attara, eiga o mimasu.", vi: "Nếu có thời gian, tôi sẽ xem phim." }, { jp: "雨が降っても、出かけます。", r: "ame ga futte mo, dekakemasu.", vi: "Dù trời mưa, tôi vẫn ra ngoài." }] }
];

const GRAMMAR_CHECKLIST = [
  { id: "dake", title: "だけ: chỉ, chỉ có", formula: "N + だけ", meaning: "Giới hạn sự vật hoặc số lượng ở mức “chỉ”.", example: { jp: "水だけ飲みます。", r: "mizu dake nomimasu.", vi: "Tôi chỉ uống nước.", focus: "だけ" } },
  { id: "shika", title: "しか～ない: chỉ có", formula: "N + しか + phủ định", meaning: "Diễn tả “chỉ có”; động từ phía sau phải ở dạng phủ định.", example: { jp: "りんごが一つしかありません。", r: "ringo ga hitotsu shika arimasen.", vi: "Chỉ có một quả táo.", focus: ["しか", "ありません"] } },
  { id: "te-kara", title: "てから: sau khi", formula: "Vてから、V", meaning: "Hành động phía sau xảy ra sau khi hành động trước hoàn tất.", example: { jp: "ご飯を食べてから、勉強します。", r: "gohan o tabete kara, benkyou shimasu.", vi: "Sau khi ăn cơm, tôi học bài.", focus: "てから" } },
  { id: "mada-teinai", title: "まだ～ていません: vẫn chưa", formula: "まだ + Vていません", meaning: "Nói việc gì đó đến hiện tại vẫn chưa xảy ra hoặc chưa hoàn tất.", example: { jp: "まだ宿題をしていません。", r: "mada shukudai o shite imasen.", vi: "Tôi vẫn chưa làm bài tập.", focus: ["まだ", "ていません"] } },
  { id: "houga", title: "～のほうが: ... hơn", formula: "N1 より N2 のほうが + tính từ", meaning: "So sánh hai sự vật và nói N2 có đặc điểm đó hơn N1.", example: { jp: "バスより電車のほうが速いです。", r: "basu yori densha no hou ga hayai desu.", vi: "Tàu điện nhanh hơn xe buýt.", focus: ["より", "のほうが"] } }
];

const GRAMMAR_VOCAB = {
  "Chào hỏi và giới thiệu": ["わたし","わたしたち","あなた","あのひと","みなさん","ひと","がくせい","だいがくせい","せんせい","なまえ","ともだち","だれ","そうです"],
  "Chỉ định người và đồ vật": ["これ","それ","あれ","ここ","そこ","あそこ","だれ","なに","ほん","ノート","かさ","じてんしゃ","そうです"],
  "Địa điểm và giá cả": ["ここ","そこ","あそこ","どこ","いくら","ぎんこう","ゆうびんきょく","えき","みせ","スーパー","りんご","おかね","さいふ"],
  "Giờ giấc và lịch sinh hoạt": ["いま","きのう","きょう","あした","まいにち","まいあさ","まいばん","しゅうまつ","~じ","~ふん","~じかん","なんじ","なんぷん","おきる","ならう","はたらく","やすむ"],
  "Đi, đến và trở về": ["いく","くる","かえる","でかける","はいる","でる","つく","ともだち","かぞく","でんしゃ","ちかてつ","バス","タクシー","くるま","じてんしゃ","ひこうき","がっこう","にほん","いつ"],
  "Hành động hằng ngày và lời mời": ["たべる","のむ","みる","よむ","かう","かえる","いっしょに","しょくどう","ひるごはん","たべもの","のみもの","りょうり","おべんとう","パン","さかな","しんぶん","えき"],
  "Dùng đồ vật và trao nhận": ["つかう","かく","おしえる","ならう","あげる","もらう","する","てがみ","ボールペン","えんぴつ","しゅくだい","おかね","プレゼント","おみやげ","にもつ","さかな"],
  "Miêu tả bằng tính từ": ["おおきい","ちいさい","たかい","やすい","あたらしい","ふるい","おいしい","たのしい","むずかしい","やさしい","しずか","きれい","べんり","げんき","にぎやか","まち","かばん","へや"],
  "Sở thích, hiểu biết và lý do": ["すき","きらい","わかる","どうして","はやい","おそい","よく","ちょっと","とても","たぶん","もちろん","にほん","しる"],
  "Có và ở đâu": ["ある","いる","つくえ","いす","ほん","ねこ","いぬ","とり","はな","き","にわ","へや","がっこう","きょうしつ","がくせい","ひと","~にん","~ひき"],
  "Số lượng và tần suất": ["いくつ","なんにん","なんまい","なんぼん","なんさつ","なんかい","ひとり","ふたり","~にん","~さい","~まい","~ほん","~ひき","~さつ","~かい","~こ","りんご","みかん","いちど","まいしゅう","まいつき"],
  "Quá khứ và so sánh": ["きのう","さむい","あつい","おおきい","ちいさい","たかい","やすい","はやい","おそい","でんしゃ","バス","くるま","あたらしい","ふるい","おいしい","たのしい","まち"],
  "Mong muốn và dự định đi đâu": ["じてんしゃ","ほん","かばん","カメラ","しゃしん","おかね","プレゼント","かう","みる","たべる","のむ","いく","くる","みせ","ほんや","レストラン"],
  "Thể て: yêu cầu và hành động đang diễn ra": ["かく","なまえ","にもつ","もつ","まつ","よむ","きく","みる","はなす","おしえる","ならう","おねがいします","どうぞ","かばん"],
  "Xin phép và cấm đoán": ["とる","はいる","ぬぐ","くつ","しゃしん","へや","ここ","みせ","びょういん","おてら","じんじゃ","かさ","カメラ"],
  "Nối hành động và tính chất": ["あさ","おきる","あびる","あらう","かたづける","つくる","まど","へや","シャワー","せっけん","そうじき","ふく","きれい","たのしい","おいしい"],
  "Thể ない: không làm và nghĩa vụ": ["およぐ","くすり","ねる","やすむ","まいにち","きょう","ここ","うみ","びょうき","かぜ","からだ","あぶない","いそぐ"],
  "Thể từ điển: khả năng và sở thích": ["いもうと","よむ","ねる","まえ","は","はぶらし","はみがきこ","しゃしん","とる","およぐ","うたう","ならう","れんしゅう","きょうかしょ"],
  "Thể た: trải nghiệm và thay đổi": ["のぼる","やま","うみ","およぐ","すし","たべる","にほん","しゅうまつ","あたたかい","つよい","かわる","つづく","いく","くる"],
  "Thể thông thường": ["がっこう","いく","きょう","しけん","もんだい","えいがかん","おもしろい","よむ","みる","たべる","はなす","ねる","やすむ","しずか"],
  "Nêu ý kiến và trích dẫn": ["みせ","やすい","たかい","てんき","あめ","ふる","やすむ","いう","たぶん","もちろん","そうです","いそがしい","いそぐ"],
  "Bổ nghĩa danh từ bằng mệnh đề": ["はは","つくる","ケーキ","たべる","にほん","かう","とけい","つかう","おかあさん","りょうり","おべんとう","れいぞうこ","しゃしん"],
  "Nói “khi” và quy luật tự nhiên": ["いえ","でる","でんき","けす","あめ","ふる","おす","ドア","あける","あさ","でかける","つく","まど","かえる"],
  "Cho và nhận hành động": ["ともだち","かぞく","あに","いもうと","おしえる","ならう","あげる","もらう","わたす","する","しゅくだい","かす","かりる","てがみ"],
  "Điều kiện “nếu” và “dù”": ["~じかん","あめ","ふる","でかける","いそがしい","やすむ","もし","たぶん","うみ","まいにち","がっこう","いく","みる","えいがかん"]
};

GRAMMAR[0].examples.push({ jp: "これはミンさんのノートです。", r: "kore wa Min-san no nooto desu.", vi: "Đây là quyển vở của bạn Minh.", focus: { text: "の", after: "ミンさん" } });
GRAMMAR[1].examples.push({ jp: "あれはだれの自転車ですか。", r: "are wa dare no jitensha desu ka.", vi: "Kia là xe đạp của ai?", focus: "あれ" });
GRAMMAR[2].examples.push({ jp: "郵便局はどこですか。", r: "yuubinkyoku wa doko desu ka.", vi: "Bưu điện ở đâu?", focus: ["どこ", "ですか"] });
GRAMMAR[3].examples.push({ jp: "会議は九時から十時までです。", r: "kaigi wa ku-ji kara juu-ji made desu.", vi: "Cuộc họp từ 9 giờ đến 10 giờ.", focus: ["から", "まで"] });
GRAMMAR[4].examples.push({ jp: "日曜日に家族と公園へ行きます。", r: "nichiyoubi ni kazoku to kouen e ikimasu.", vi: "Chủ nhật tôi đi công viên với gia đình.", focus: ["と", "へ"] });
GRAMMAR[5].examples.push({ jp: "駅で新聞を買いましょう。", r: "eki de shinbun o kaimashou.", vi: "Cùng mua báo ở nhà ga nhé.", focus: ["で", "を", "ましょう"] });
GRAMMAR[6].examples.push({ jp: "日本語で手紙を書きました。", r: "Nihongo de tegami o kakimashita.", vi: "Tôi đã viết thư bằng tiếng Nhật.", focus: ["で", "を"] });
GRAMMAR[7].examples.push({ jp: "この料理はおいしくて、安いです。", r: "kono ryouri wa oishikute, yasui desu.", vi: "Món này ngon và rẻ.", focus: "くて" });
GRAMMAR[8].examples.push({ jp: "漢字が少しわかります。", r: "kanji ga sukoshi wakarimasu.", vi: "Tôi hiểu được một chút kanji.", focus: ["が", "わかります"] });
GRAMMAR[9].examples.push({ jp: "庭に犬が二匹います。", r: "niwa ni inu ga nihiki imasu.", vi: "Có hai con chó trong vườn.", focus: ["に", "が", "います"] });
GRAMMAR[10].examples.push({ jp: "毎晩三十分日本語を勉強します。", r: "maiban sanjuppun Nihongo o benkyou shimasu.", vi: "Mỗi tối tôi học tiếng Nhật 30 phút.", focus: "三十分" });
GRAMMAR[11].examples.push({ jp: "きのうのテストは簡単でした。", r: "kinou no tesuto wa kantan deshita.", vi: "Bài kiểm tra hôm qua đã dễ.", focus: "でした" });
GRAMMAR[12].examples.push({ jp: "週末に海で泳ぎたいです。", r: "shuumatsu ni umi de oyogitai desu.", vi: "Cuối tuần tôi muốn bơi ở biển.", focus: "たいです" });
GRAMMAR[13].examples.push({ jp: "妹は今テレビを見ています。", r: "imouto wa ima terebi o mite imasu.", vi: "Em gái tôi đang xem ti vi.", focus: "ています" });
GRAMMAR[14].examples.push({ jp: "ここで靴を脱いでもいいです。", r: "koko de kutsu o nuide mo ii desu.", vi: "Ở đây có thể cởi giày.", focus: "でもいいです" });
GRAMMAR[15].examples.push({ jp: "窓を開けて、部屋を掃除します。", r: "mado o akete, heya o souji shimasu.", vi: "Tôi mở cửa sổ rồi dọn phòng.", focus: { text: "て", after: "開け" } });
GRAMMAR[16].examples.push({ jp: "今日は早く寝なければなりません。", r: "kyou wa hayaku nenakereba narimasen.", vi: "Hôm nay tôi phải ngủ sớm.", focus: "なければなりません" });
GRAMMAR[17].examples.push({ jp: "わたしの趣味は写真を撮ることです。", r: "watashi no shumi wa shashin o toru koto desu.", vi: "Sở thích của tôi là chụp ảnh.", focus: "ことです" });
GRAMMAR[18].examples.push({ jp: "休みの日は本を読んだり、音楽を聞いたりします。", r: "yasumi no hi wa hon o yondari, ongaku o kiitari shimasu.", vi: "Ngày nghỉ tôi đọc sách, nghe nhạc và làm vài việc khác.", focus: ["だり", "たりします"] });
GRAMMAR[19].examples.push({ jp: "日曜日はどこにも行かなかった。", r: "nichiyoubi wa doko ni mo ikanakatta.", vi: "Chủ nhật tôi đã không đi đâu cả.", focus: "なかった" });
GRAMMAR[20].examples.push({ jp: "この店は安いと思います。", r: "kono mise wa yasui to omoimasu.", vi: "Tôi nghĩ quán này rẻ.", focus: "と思います" });
GRAMMAR[21].examples.push({ jp: "母が作ったケーキを食べました。", r: "haha ga tsukutta keeki o tabemashita.", vi: "Tôi đã ăn chiếc bánh mẹ làm.", focus: "作った" });
GRAMMAR[22].examples.push({ jp: "家を出るとき、電気を消します。", r: "ie o deru toki, denki o keshimasu.", vi: "Khi ra khỏi nhà, tôi tắt điện.", focus: "とき" });
GRAMMAR[23].examples.push({ jp: "兄がわたしに傘を貸してくれました。", r: "ani ga watashi ni kasa o kashite kuremashita.", vi: "Anh trai đã cho tôi mượn ô.", focus: "てくれました" });
GRAMMAR[24].examples.push({ jp: "忙しくても、毎日日本語を勉強します。", r: "isogashikute mo, mainichi Nihongo o benkyou shimasu.", vi: "Dù bận, tôi vẫn học tiếng Nhật mỗi ngày.", focus: "ても" });
var GRAMMAR_EXAMPLE_FOCUS = [
  [["は", "です"], ["も", "ですか"]], ["これ", ["この", { text: "の", after: "だれ" }]], [["どこ", "ですか"], ["いくら", "ですか"]],
  [["に", "ます"], "ませんでした"], [["と", "で", "へ"], ["へ", "ました"]], [["で", "を", "ませんか"], "ましょう"],
  [["で", "を"], ["もう", "ました"]], [[{ text: "で", after: "静か" }, "です"], "くないです"], [[{ text: "が", after: "音楽" }, "好き"], ["どうして", "から"]],
  [["に", "が", "あります"], ["に", "が", "います"]], ["三つ", "一週間に二回"],
  ["かったです", "より"], ["がほしいです", [{ text: "に", after: "買い" }, "へ", "行きます"]],
  ["てください", "ましょうか"], ["てもいいですか", "てはいけません"],
  [{ text: "て", after: "起き" }, "くて"], ["ないでください", "なければなりません"],
  ["ことができます", "前に"], ["たことがあります", [{ text: "く", after: "暖か" }, "なりました"]],
  ["ない", "かった"], ["と思います", "と言いました"],
  ["作った", "買った"], ["たとき", { text: "と", after: "押す" }],
  ["てくれました", "てあげます"], ["たら", "ても"]
];
GRAMMAR.forEach(function (lesson, lessonIndex) {
  GRAMMAR_EXAMPLE_FOCUS[lessonIndex].forEach(function (focus, exampleIndex) {
    lesson.examples[exampleIndex].focus = focus;
  });
});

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