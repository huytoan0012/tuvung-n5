const N4_GRAMMAR = [
  { title: "Giải thích tình huống và nhờ giúp đỡ", formula: "普通形 + んです · Vていただけませんか · Vたらいいですか", meaning: "Giải thích bối cảnh, nhờ ai làm giúp và hỏi nên làm gì.", usage: "んです thường dùng để giải thích hoặc hỏi thêm thông tin; ていただけませんか là lời nhờ lịch sự.", examples: [{ jp: "どうして遅れたんですか。電車が止まったんです。", r: "doushite okureta n desu ka. densha ga tomatta n desu.", vi: "Sao bạn đến muộn? Tàu bị dừng ạ.", focus: "んです" }, { jp: "申込書の書き方を教えていただけませんか。", r: "moushikomisho no kakikata o oshiete itadakemasen ka.", vi: "Anh/chị có thể chỉ giúp tôi cách điền đơn không ạ?", focus: "ていただけませんか" }], vocab: [
    ["おくれる","遅れる","bị muộn","verbs","verb"], ["とまる","止まる","dừng lại","verbs","verb"], ["もうしこむ","申し込む","đăng ký, nộp đơn","verbs","verb"], ["もうしこみ","申し込み","việc đăng ký","things","noun"], ["かきかた","書き方","cách viết","things","noun"], ["おしえる","教える","chỉ, dạy","verbs","verb"], ["こしょう","故障","hỏng hóc","things","noun"], ["ちこく","遅刻","việc đi muộn","things","noun"], ["りゆう","理由","lý do","things","noun"], ["たしかめる","確かめる","xác nhận, kiểm tra","verbs","verb"], ["しんぱい","心配","lo lắng","adj","adj_na"]
  ]},
  { title: "Khả năng và điều có thể nhìn thấy", formula: "V可能形 · Nが見えます／聞こえます · Nができます", meaning: "Nói về khả năng thực hiện và điều mắt thấy, tai nghe được.", usage: "Thể khả năng diễn tả năng lực; 見えます／聞こえます thường chỉ điều tự nhiên lọt vào tầm nhìn hoặc tai nghe.", examples: [{ jp: "この窓から海が見えます。", r: "kono mado kara umi ga miemasu.", vi: "Từ cửa sổ này có thể nhìn thấy biển.", focus: ["が", "見えます"] }, { jp: "妹は一人で料理ができます。", r: "imouto wa hitori de ryouri ga dekimasu.", vi: "Em gái tôi có thể tự nấu ăn.", focus: ["が", "できます"] }], vocab: [
    ["みえる","見える","nhìn thấy được","verbs","verb"], ["きこえる","聞こえる","nghe thấy được","verbs","verb"], ["できる","出来る","có thể; hoàn thành","verbs","verb"], ["まど","窓","cửa sổ","things","noun"], ["けしき","景色","phong cảnh","places","noun"], ["おと","音","âm thanh","things","noun"], ["こえ","声","giọng nói","people","noun"], ["ひとりで","一人で","một mình","misc","adverb"], ["うんてん","運転","việc lái xe","things","noun"], ["きかい","機会","cơ hội","things","noun"], ["じゆう","自由","tự do","adj","adj_na"]
  ]},
  { title: "Hành động đồng thời và liệt kê lý do", formula: "Vます-stem + ながら · 普通形 + し · それに／それで", meaning: "Nói hai hành động song song hoặc liệt kê lý do, đặc điểm.", usage: "ながら nối hai hành động cùng chủ thể; し liệt kê lý do hoặc đặc điểm, thường để ngỏ ý còn lý do khác.", examples: [{ jp: "音楽を聞きながら宿題をします。", r: "ongaku o kikinagara shukudai o shimasu.", vi: "Tôi vừa nghe nhạc vừa làm bài tập.", focus: "ながら" }, { jp: "この町は静かだし、交通も便利です。", r: "kono machi wa shizuka da shi, koutsuu mo benri desu.", vi: "Thị trấn này yên tĩnh, giao thông cũng tiện lợi.", focus: "し" }], vocab: [
    ["おんがく","音楽","âm nhạc","things","noun"], ["こうつう","交通","giao thông","places","noun"], ["しゅうかん","習慣","thói quen","things","noun"], ["ちゅうい","注意","chú ý","things","noun"], ["じゅんび","準備","sự chuẩn bị","things","noun"], ["そうだん","相談","việc trao đổi, hỏi ý kiến","things","noun"], ["いそぐ","急ぐ","vội, nhanh lên","verbs","verb"], ["つづける","続ける","tiếp tục","verbs","verb"], ["なれる","慣れる","quen với","verbs","verb"], ["べつ","別","khác, riêng","adj","adj_na"], ["それに","—","hơn nữa","misc","conjunction"]
  ]},
  { title: "Tự động từ, tha động từ và việc lỡ hoàn tất", formula: "自動詞／他動詞 · Vてしまいます · Vちゃいました", meaning: "Phân biệt sự việc tự xảy ra với hành động có chủ ý; nói việc đã xong hoặc lỡ xảy ra.", usage: "Tha động từ thường có を; tự động từ thường có が. てしまう nhấn mạnh hoàn tất hoặc tiếc nuối.", examples: [{ jp: "窓が開いています。風で開けてしまいました。", r: "mado ga aite imasu. kaze de akete shimaimashita.", vi: "Cửa sổ đang mở. Gió làm tôi lỡ mở nó ra.", focus: "てしまいました" }, { jp: "財布を忘れてしまいました。", r: "saifu o wasurete shimaimashita.", vi: "Tôi lỡ quên ví mất rồi.", focus: "てしまいました" }], vocab: [
    ["あく","開く","mở ra","verbs","verb"], ["あける","開ける","mở (cái gì)","verbs","verb"], ["しまる","閉まる","đóng lại","verbs","verb"], ["しめる","閉める","đóng (cái gì)","verbs","verb"], ["こわれる","壊れる","bị hỏng","verbs","verb"], ["こわす","壊す","làm hỏng","verbs","verb"], ["おちる","落ちる","rơi xuống","verbs","verb"], ["おとす","落とす","làm rơi","verbs","verb"], ["なくす","無くす","làm mất","verbs","verb"], ["さいふ","財布","ví tiền","things","noun"], ["ざんねん","残念","đáng tiếc","adj","adj_na"]
  ]},
  { title: "Trạng thái có sẵn và chuẩn bị trước", formula: "Vてあります · Vておきます", meaning: "Diễn tả kết quả của việc ai đó đã làm và hành động chuẩn bị trước.", usage: "てあります thường đi với tha động từ để nhấn mạnh trạng thái còn lại; ておきます là làm trước để dùng sau.", examples: [{ jp: "会議室に資料が置いてあります。", r: "kaigishitsu ni shiryou ga oite arimasu.", vi: "Tài liệu đã được đặt sẵn trong phòng họp.", focus: "てあります" }, { jp: "旅行の前に切符を買っておきます。", r: "ryokou no mae ni kippu o katte okimasu.", vi: "Tôi sẽ mua vé trước chuyến đi.", focus: "ておきます" }], vocab: [
    ["おいておく","置いておく","đặt sẵn","verbs","verb"], ["しりょう","資料","tài liệu","things","noun"], ["かいぎしつ","会議室","phòng họp","places","noun"], ["きっぷ","切符","vé tàu, vé xe","things","noun"], ["よやく","予約","đặt trước","things","noun"], ["たてる","立てる","lập, dựng","verbs","verb"], ["かくにん","確認","việc xác nhận","things","noun"], ["せつめい","説明","việc giải thích","things","noun"], ["ばしょ","場所","địa điểm","places","noun"], ["あとで","後で","sau đó","misc","adverb"], ["ひつよう","必要","cần thiết","adj","adj_na"]
  ]},
  { title: "Ý định và kế hoạch", formula: "意向形 + と思っています · Vるつもりです · Nの予定です", meaning: "Nói dự định cá nhân và lịch trình đã lên kế hoạch.", usage: "意向形 + と思っています diễn tả dự định; つもり là ý định; 予定 nhấn vào lịch đã định.", examples: [{ jp: "来年、日本へ留学しようと思っています。", r: "rainen, Nihon e ryuugaku shiyou to omotte imasu.", vi: "Năm sau tôi định đi du học Nhật.", focus: "ようと思っています" }, { jp: "週末は友達と出かけるつもりです。", r: "shuumatsu wa tomodachi to dekakeru tsumori desu.", vi: "Cuối tuần tôi định ra ngoài với bạn.", focus: "つもりです" }], vocab: [
    ["よてい","予定","dự định, lịch trình","things","noun"], ["つもり","—","ý định","things","noun"], ["りゅうがく","留学","du học","things","noun"], ["しゅっぱつ","出発","khởi hành","things","noun"], ["しゅっちょう","出張","chuyến công tác","things","noun"], ["ひっこす","引っ越す","chuyển nhà","verbs","verb"], ["きめる","決める","quyết định","verbs","verb"], ["きまる","決まる","được quyết định","verbs","verb"], ["もうすぐ","—","sắp sửa","misc","adverb"], ["しょうらい","将来","tương lai","time","noun"], ["けいかく","計画","kế hoạch","things","noun"]
  ]},
  { title: "Lời khuyên và phỏng đoán", formula: "Vたほうがいい · Vないほうがいい · でしょう · かもしれません", meaning: "Khuyên nên hoặc không nên làm và nêu phỏng đoán.", usage: "たほうがいい đưa lời khuyên; でしょう là dự đoán khá chắc; かもしれません thể hiện khả năng chưa chắc.", examples: [{ jp: "熱があるなら、今日は休んだほうがいいです。", r: "netsu ga aru nara, kyou wa yasunda hou ga ii desu.", vi: "Nếu bị sốt thì hôm nay bạn nên nghỉ.", focus: "ほうがいい" }, { jp: "午後は雨が降るかもしれません。", r: "gogo wa ame ga furu kamoshiremasen.", vi: "Buổi chiều có thể trời sẽ mưa.", focus: "かもしれません" }], vocab: [
    ["ねつ","熱","sốt","people","noun"], ["せき","咳","ho","people","noun"], ["くすり","薬","thuốc","things","noun"], ["びょういん","病院","bệnh viện","places","noun"], ["なおす","治す","chữa khỏi","verbs","verb"], ["なおる","治る","khỏi bệnh","verbs","verb"], ["むり","無理","quá sức, không thể","adj","adj_na"], ["からだ","体","cơ thể","people","noun"], ["けんこう","健康","sức khỏe","adj","adj_na"], ["たぶん","多分","có lẽ","misc","adverb"], ["あんぜん","安全","an toàn","adj","adj_na"]
  ]},
  { title: "Mệnh lệnh, cấm đoán và trích dẫn", formula: "命令形／禁止形 · ～と書いてあります · ～と言っていました", meaning: "Đọc biển báo, truyền đạt lời dặn và hiểu chỉ dẫn ngắn.", usage: "Dạng mệnh lệnh trực tiếp có thể mạnh; と書いてあります nói nội dung được viết; と言っていました thuật lại lời đã nghe.", examples: [{ jp: "入口に「ここで靴を脱げ」と書いてあります。", r: "iriguchi ni koko de kutsu o nuge to kaite arimasu.", vi: "Ở lối vào có ghi “hãy cởi giày ở đây”.", focus: "と書いてあります" }, { jp: "先生は明日までに出すようにと言っていました。", r: "sensei wa ashita made ni dasu you ni to itte imashita.", vi: "Thầy/cô đã dặn phải nộp trước ngày mai.", focus: "と言っていました" }], vocab: [
    ["いりぐち","入口","lối vào","places","noun"], ["でぐち","出口","lối ra","places","noun"], ["きんし","禁止","cấm","things","noun"], ["ひょうじ","表示","biển hiển thị","things","noun"], ["おす","押す","ấn, đẩy","verbs","verb"], ["ひく","引く","kéo","verbs","verb"], ["ぬぐ","脱ぐ","cởi (quần áo, giày)","verbs","verb"], ["わたる","渡る","băng qua","verbs","verb"], ["さわる","触る","chạm vào","verbs","verb"], ["まもる","守る","tuân thủ, bảo vệ","verbs","verb"], ["きけん","危険","nguy hiểm","adj","adj_na"]
  ]},
  { title: "Theo thứ tự và không làm việc khác", formula: "Vる／Vたとおりに · Vたあとで · Vないで", meaning: "Nói làm theo hướng dẫn, làm sau một việc hoặc không làm việc gì đó.", usage: "とおりに là làm đúng như; あとで chỉ việc xảy ra sau; ないで nối hành động không thực hiện với hành động tiếp theo.", examples: [{ jp: "説明書に書いてあるとおりに組み立てます。", r: "setsumeisho ni kaite aru toori ni kumitatemasu.", vi: "Tôi lắp theo đúng hướng dẫn trong sách.", focus: "とおりに" }, { jp: "朝ご飯を食べないで学校へ行きました。", r: "asagohan o tabenai de gakkou e ikimashita.", vi: "Tôi đã đến trường mà không ăn sáng.", focus: "ないで" }], vocab: [
    ["せつめいしょ","説明書","sách hướng dẫn","things","noun"], ["くみたてる","組み立てる","lắp ráp","verbs","verb"], ["じゅんばん","順番","thứ tự","things","noun"], ["さいしょ","最初","đầu tiên","time","noun"], ["さいご","最後","cuối cùng","time","noun"], ["さきに","先に","trước","misc","adverb"], ["あと","後","sau","time","noun"], ["あさごはん","朝ご飯","bữa sáng","things","noun"], ["わすれもの","忘れ物","đồ bỏ quên","things","noun"], ["かたづける","片付ける","dọn dẹp","verbs","verb"], ["ていねい","丁寧","cẩn thận, lịch sự","adj","adj_na"]
  ]},
  { title: "Điều kiện ば và lựa chọn なら", formula: "Vば／Aければ · Nなら · ～ても", meaning: "Nêu điều kiện, lời gợi ý theo chủ đề và tình huống dù có trở ngại.", usage: "ば diễn tả điều kiện; なら tiếp nhận chủ đề người nghe vừa nêu; ても diễn tả “dù… vẫn…”.", examples: [{ jp: "時間があれば、いっしょに昼ご飯を食べましょう。", r: "jikan ga areba, issho ni hirugohan o tabemashou.", vi: "Nếu có thời gian, chúng ta cùng ăn trưa nhé.", focus: { text: "ば", after: "あれ" } }, { jp: "京都なら、秋に行くのがいいですよ。", r: "Kyouto nara, aki ni iku no ga ii desu yo.", vi: "Nếu là Kyoto thì đi vào mùa thu sẽ hay đấy.", focus: "なら" }], vocab: [
    ["じかん","時間","thời gian","time","noun"], ["あき","秋","mùa thu","time","noun"], ["はる","春","mùa xuân","time","noun"], ["なつ","夏","mùa hè","time","noun"], ["ふゆ","冬","mùa đông","time","noun"], ["きょうと","京都","Kyoto","places","noun"], ["かんこう","観光","tham quan","things","noun"], ["ちかく","近く","gần đó","places","noun"], ["べんり","便利","tiện lợi","adj","adj_na"], ["とく","得","có lợi","adj","adj_na"], ["えらぶ","選ぶ","chọn","verbs","verb"]
  ]},
  { title: "Mục tiêu và sự thay đổi thói quen", formula: "Vる／Vないように · Vるようになります · Vるようにします", meaning: "Nói mục đích, khả năng dần hình thành và nỗ lực duy trì thói quen.", usage: "ように có thể nêu mục tiêu; ようになる là sự thay đổi; ようにする là cố gắng thực hiện.", examples: [{ jp: "忘れないように、予定を手帳に書きます。", r: "wasurenai you ni, yotei o techou ni kakimasu.", vi: "Để không quên, tôi ghi lịch vào sổ tay.", focus: "ように" }, { jp: "毎日練習して、漢字が読めるようになりました。", r: "mainichi renshuu shite, kanji ga yomeru you ni narimashita.", vi: "Nhờ luyện tập mỗi ngày, tôi đã đọc được kanji.", focus: "ようになりました" }], vocab: [
    ["もくひょう","目標","mục tiêu","things","noun"], ["どりょく","努力","nỗ lực","things","noun"], ["れんしゅう","練習","luyện tập","things","noun"], ["おぼえる","覚える","ghi nhớ","verbs","verb"], ["わすれる","忘れる","quên","verbs","verb"], ["てちょう","手帳","sổ tay","things","noun"], ["せいこう","成功","thành công","things","noun"], ["しっぱい","失敗","thất bại","things","noun"], ["じょうず","上手","giỏi","adj","adj_na"], ["まいにち","毎日","mỗi ngày","time","noun"], ["つづく","続く","tiếp diễn","verbs","verb"]
  ]},
  { title: "Câu bị động", formula: "Nは／が Nに Vられます · Nは Nによって Vられます", meaning: "Nêu người hoặc vật chịu tác động của hành động.", usage: "Chủ thể chịu tác động thường đi với は／が; người thực hiện có thể đi với に. Một số sự kiện dùng によって.", examples: [{ jp: "駅で財布を盗まれました。", r: "eki de saifu o nusumaremashita.", vi: "Tôi bị lấy trộm ví ở nhà ga.", focus: "れました" }, { jp: "この橋は百年前に建てられました。", r: "kono hashi wa hyaku-nen mae ni tateraremashita.", vi: "Cây cầu này được xây dựng cách đây một trăm năm.", focus: "られました" }], vocab: [
    ["ぬすむ","盗む","ăn trộm","verbs","verb"], ["ぬすまれる","盗まれる","bị lấy trộm","verbs","verb"], ["たてる","建てる","xây dựng","verbs","verb"], ["はし","橋","cây cầu","places","noun"], ["せかい","世界","thế giới","places","noun"], ["せかいじゅう","世界中","khắp thế giới","places","noun"], ["はっけん","発見","sự phát hiện","things","noun"], ["はつめい","発明","sự phát minh","things","noun"], ["こうじょう","工場","nhà máy","places","noun"], ["せいさん","生産","sản xuất","things","noun"], ["えいきょう","影響","ảnh hưởng","things","noun"]
  ]},
  { title: "Danh từ hóa bằng の", formula: "V普通形 + のは／のが／のを", meaning: "Biến hành động thành chủ đề, điều yêu thích hoặc đối tượng của động từ.", usage: "の thay cho cụm hành động; は nêu chủ đề, が thường đi với 好き／上手, を đi với động từ tác động.", examples: [{ jp: "一人で旅行するのは楽しいです。", r: "hitori de ryokou suru no wa tanoshii desu.", vi: "Đi du lịch một mình thì vui.", focus: "のは" }, { jp: "妹が歌うのを聞きました。", r: "imouto ga utau no o kikimashita.", vi: "Tôi đã nghe em gái hát.", focus: "のを" }], vocab: [
    ["りょこう","旅行","du lịch","things","noun"], ["うたう","歌う","hát","verbs","verb"], ["おどる","踊る","nhảy múa","verbs","verb"], ["えんそう","演奏","biểu diễn nhạc","things","noun"], ["しゅみ","趣味","sở thích","things","noun"], ["しゃしん","写真","ảnh","things","noun"], ["とる","撮る","chụp","verbs","verb"], ["うんどう","運動","vận động","things","noun"], ["さんぽ","散歩","đi dạo","things","noun"], ["たのしみ","楽しみ","niềm vui, điều mong đợi","things","noun"], ["たいせつ","大切","quan trọng, quý giá","adj","adj_na"]
  ]},
  { title: "Nguyên nhân, kết quả và tương phản", formula: "普通形 + ので · 普通形 + のに", meaning: "Giải thích nguyên nhân nhẹ nhàng hoặc nêu kết quả trái mong đợi.", usage: "ので trình bày lý do mềm hơn から; のに nối hai ý tương phản, thường thể hiện ngạc nhiên hoặc tiếc nuối.", examples: [{ jp: "道が混んでいたので、約束に遅れました。", r: "michi ga konde ita node, yakusoku ni okuremashita.", vi: "Vì đường đông nên tôi đến muộn cuộc hẹn.", focus: "ので" }, { jp: "一生懸命勉強したのに、試験に落ちました。", r: "isshoukenmei benkyou shita noni, shiken ni ochimashita.", vi: "Dù đã học hết sức nhưng tôi vẫn trượt kỳ thi.", focus: "のに" }], vocab: [
    ["みち","道","con đường","places","noun"], ["こむ","込む","đông, tắc nghẽn","verbs","verb"], ["やくそく","約束","lời hẹn","things","noun"], ["いっしょうけんめい","一生懸命","hết sức","misc","adverb"], ["しけん","試験","kỳ thi","things","noun"], ["おちる","落ちる","trượt, rơi","verbs","verb"], ["うかる","受かる","đỗ (kỳ thi)","verbs","verb"], ["ざんぎょう","残業","làm thêm giờ","things","noun"], ["つごう","都合","điều kiện, sự thuận tiện","things","noun"], ["りょう","量","lượng","things","noun"], ["むだ","無駄","lãng phí","adj","adj_na"]
  ]},
  { title: "Câu hỏi gián tiếp", formula: "～か · ～かどうか · 疑問詞 + 普通形 + か", meaning: "Đưa câu hỏi vào trong một câu lớn hơn.", usage: "Dùng か sau nội dung câu hỏi; thêm どうか khi câu hỏi chỉ có lựa chọn có/không.", examples: [{ jp: "会議が何時に始まるか知っていますか。", r: "kaigi ga nanji ni hajimaru ka shitte imasu ka.", vi: "Bạn có biết cuộc họp bắt đầu lúc mấy giờ không?", focus: ["何時に", { text: "か", after: "始まる" }] }, { jp: "店が開いているかどうか電話で聞きます。", r: "mise ga aite iru ka dou ka denwa de kikimasu.", vi: "Tôi sẽ gọi điện hỏi cửa hàng có mở cửa hay không.", focus: "かどうか" }], vocab: [
    ["しらべる","調べる","tra cứu, kiểm tra","verbs","verb"], ["たずねる","尋ねる","hỏi","verbs","verb"], ["しつもん","質問","câu hỏi","things","noun"], ["こたえ","答え","câu trả lời","things","noun"], ["はじまる","始まる","bắt đầu","verbs","verb"], ["おわる","終わる","kết thúc","verbs","verb"], ["あいている","開いている","đang mở cửa","verbs","verb"], ["でんわ","電話","điện thoại","things","noun"], ["じょうほう","情報","thông tin","things","noun"], ["たしか","確か","chắc là","misc","adverb"], ["わからない","分からない","không biết","verbs","verb"]
  ]},
  { title: "Cho và nhận sự giúp đỡ", formula: "Vてあげます · Vてくれます · Vてもらいます · Vていただきます", meaning: "Nói ai làm giúp ai và thể hiện góc nhìn, mức độ lịch sự.", usage: "くれる hướng hành động về phía mình; もらう nhấn mạnh người nhận; いただく là cách nói khiêm nhường của もらう.", examples: [{ jp: "友達が駅まで迎えに来てくれました。", r: "tomodachi ga eki made mukae ni kite kuremashita.", vi: "Bạn đã đến nhà ga đón tôi.", focus: "てくれました" }, { jp: "先生に作文を直していただきました。", r: "sensei ni sakubun o naoshite itadakimashita.", vi: "Tôi đã được thầy/cô sửa bài văn giúp.", focus: "ていただきました" }], vocab: [
    ["むかえ","迎え","việc đón","things","noun"], ["むかえる","迎える","đón","verbs","verb"], ["さそう","誘う","rủ, mời","verbs","verb"], ["てつだう","手伝う","giúp đỡ","verbs","verb"], ["なおす","直す","sửa lại","verbs","verb"], ["さくぶん","作文","bài văn","things","noun"], ["おれい","お礼","lời cảm ơn","things","noun"], ["おくる","送る","tiễn, gửi","verbs","verb"], ["おくりもの","贈り物","quà tặng","things","noun"], ["おみまい","お見舞い","thăm người bệnh","things","noun"], ["おかげ","—","nhờ có","misc","noun"]
  ]},
  { title: "Mục đích và phương tiện", formula: "Vるために · Nのために · Vるのに", meaning: "Nêu mục đích hoặc việc một vật, phương tiện phù hợp để làm.", usage: "ために đứng sau hành động hoặc danh từ để nêu mục đích; のに có thể chỉ công dụng hoặc sự cần thiết.", examples: [{ jp: "日本で働くために、日本語を勉強しています。", r: "Nihon de hataraku tame ni, Nihongo o benkyou shite imasu.", vi: "Tôi đang học tiếng Nhật để làm việc ở Nhật.", focus: "ために" }, { jp: "このはさみは紙を切るのに便利です。", r: "kono hasami wa kami o kiru noni benri desu.", vi: "Cái kéo này tiện để cắt giấy.", focus: "のに" }], vocab: [
    ["しごと","仕事","công việc","things","noun"], ["はたらく","働く","làm việc","verbs","verb"], ["りよう","利用","việc sử dụng","things","noun"], ["もくてき","目的","mục đích","things","noun"], ["はさみ","—","cái kéo","things","noun"], ["きる","切る","cắt","verbs","verb"], ["やくにたつ","役に立つ","có ích","verbs","verb"], ["せんもん","専門","chuyên môn","things","noun"], ["しかく","資格","bằng cấp","things","noun"], ["ため","—","vì, nhằm mục đích","misc","noun"], ["しゅうしょく","就職","tìm được việc, đi làm","things","noun"]
  ]},
  { title: "Vẻ ngoài và cảm nhận", formula: "Vます-stem／A + そうです · AそうなN · AそうにV", meaning: "Đoán vẻ ngoài hoặc tình trạng dựa trên quan sát.", usage: "そうです gắn với gốc tính từ hoặc gốc động từ; không dùng như cách thuật lại thông tin nghe được.", examples: [{ jp: "このケーキは甘そうです。", r: "kono keeki wa amasou desu.", vi: "Chiếc bánh này trông có vẻ ngọt.", focus: "そうです" }, { jp: "雨が降りそうなので、傘を持って行きます。", r: "ame ga furisou na node, kasa o motte ikimasu.", vi: "Có vẻ sắp mưa nên tôi mang ô theo.", focus: "そう" }], vocab: [
    ["あまい","甘い","ngọt","adj","adj_i"], ["からい","辛い","cay","adj","adj_i"], ["にがい","苦い","đắng","adj","adj_i"], ["すっぱい","酸っぱい","chua","adj","adj_i"], ["におい","匂い","mùi","things","noun"], ["あじ","味","vị","things","noun"], ["かさ","傘","ô, dù","things","noun"], ["ふる","降る","rơi (mưa, tuyết)","verbs","verb"], ["はれる","晴れる","trời quang","verbs","verb"], ["くもる","曇る","trời nhiều mây","verbs","verb"], ["かわく","乾く","khô","verbs","verb"]
  ]},
  { title: "Quá mức, dễ làm và thay đổi", formula: "Vすぎます · Vやすい／にくい · Nにします · Aくします", meaning: "Nói làm quá mức, mức độ dễ/khó và chủ động thay đổi trạng thái.", usage: "すぎる gắn sau gốc động từ hoặc tính từ; やすい／にくい nói thao tác dễ/khó; にする／くする diễn tả làm cho trở nên.", examples: [{ jp: "この説明は少し分かりにくいです。", r: "kono setsumei wa sukoshi wakarinikui desu.", vi: "Lời giải thích này hơi khó hiểu.", focus: "にくい" }, { jp: "部屋を明るくしてください。", r: "heya o akaruku shite kudasai.", vi: "Xin hãy làm căn phòng sáng lên.", focus: [{ text: "く", after: "明る" }, "してください"] }], vocab: [
    ["すぎる","過ぎる","quá mức","verbs","verb"], ["やすい","易い","dễ","adj","adj_i"], ["にくい","難い","khó","adj","adj_i"], ["せつめい","説明","lời giải thích","things","noun"], ["あかるい","明るい","sáng","adj","adj_i"], ["くらい","暗い","tối","adj","adj_i"], ["かんたん","簡単","đơn giản","adj","adj_na"], ["ふくざつ","複雑","phức tạp","adj","adj_na"], ["おおきさ","大きさ","kích thước","things","noun"], ["かえる","変える","thay đổi","verbs","verb"], ["かわる","変わる","thay đổi","verbs","verb"]
  ]},
  { title: "Tình huống và điều chắc chắn", formula: "Nの場合 · Vるはずです · Vないはずです", meaning: "Nêu cách xử lý trong tình huống và phán đoán dựa trên căn cứ.", usage: "場合 nói “trong trường hợp”; はずです diễn tả điều người nói tin là đúng dựa trên thông tin đã có.", examples: [{ jp: "電車が遅れた場合は、駅員に聞いてください。", r: "densha ga okureta baai wa, ekiin ni kiite kudasai.", vi: "Nếu tàu bị trễ, hãy hỏi nhân viên nhà ga.", focus: "場合" }, { jp: "田中さんはもう家に着いたはずです。", r: "Tanaka-san wa mou ie ni tsuita hazu desu.", vi: "Chắc anh Tanaka đã về đến nhà rồi.", focus: "はずです" }], vocab: [
    ["ばあい","場合","trường hợp","things","noun"], ["えきいん","駅員","nhân viên nhà ga","people","noun"], ["おくれる","遅れる","bị trễ","verbs","verb"], ["つく","着く","đến nơi","verbs","verb"], ["じこ","事故","tai nạn","things","noun"], ["れんらく","連絡","liên lạc","things","noun"], ["ひつよう","必要","cần thiết","adj","adj_na"], ["たしかめる","確かめる","xác nhận","verbs","verb"], ["しんせつ","親切","tốt bụng","adj","adj_na"], ["たぶん","多分","có lẽ","misc","adverb"], ["きっと","—","chắc chắn","misc","adverb"]
  ]},
  { title: "Đang ở giai đoạn nào và vừa mới làm", formula: "Vるところ · Vているところ · Vたところ · Vたばかり", meaning: "Diễn tả hành động sắp làm, đang làm, vừa xong hoặc mới xảy ra.", usage: "ところ thay đổi nghĩa theo thể động từ; たばかり là cảm nhận chủ quan rằng việc mới xảy ra.", examples: [{ jp: "今から昼ご飯を食べるところです。", r: "ima kara hirugohan o taberu tokoro desu.", vi: "Bây giờ tôi sắp ăn trưa.", focus: "ところです" }, { jp: "駅に着いたばかりです。", r: "eki ni tsuita bakari desu.", vi: "Tôi vừa mới đến ga.", focus: "たばかり" }], vocab: [
    ["ところ","所","chỗ; giai đoạn","things","noun"], ["いまから","今から","từ bây giờ","time","adverb"], ["たったいま","たった今","vừa mới đây","time","adverb"], ["とうちゃく","到着","sự đến nơi","things","noun"], ["かいし","開始","bắt đầu","things","noun"], ["しゅうりょう","終了","kết thúc","things","noun"], ["まにあう","間に合う","kịp giờ","verbs","verb"], ["おわった","終わった","đã kết thúc","verbs","verb"], ["じゅうぶん","十分","đủ","adj","adverb"], ["まだ","—","vẫn còn, chưa","misc","adverb"], ["すぐ","—","ngay","misc","adverb"]
  ]},
  { title: "Nghe nói và suy đoán", formula: "普通形 + そうです · 普通形 + ようです · Nみたいです", meaning: "Truyền đạt tin nghe được hoặc đưa ra suy đoán dựa trên dấu hiệu.", usage: "そうです sau câu thường thuật lại thông tin; ようです／みたいです là nhận định của người nói dựa trên căn cứ.", examples: [{ jp: "天気予報によると、明日は雪が降るそうです。", r: "tenki yohou ni yoru to, ashita wa yuki ga furu sou desu.", vi: "Theo dự báo thời tiết, nghe nói ngày mai sẽ có tuyết.", focus: "そうです" }, { jp: "電気がついています。誰かいるようです。", r: "denki ga tsuite imasu. dareka iru you desu.", vi: "Đèn đang bật. Hình như có ai đó ở trong.", focus: "ようです" }], vocab: [
    ["てんきよほう","天気予報","dự báo thời tiết","things","noun"], ["ゆき","雪","tuyết","places","noun"], ["でんき","電気","đèn, điện","things","noun"], ["だれか","誰か","ai đó","misc","question"], ["うわさ","噂","tin đồn","things","noun"], ["ほんとう","本当","sự thật","adj","adj_na"], ["じしん","地震","động đất","places","noun"], ["かみなり","雷","sấm","places","noun"], ["きく","聞く","nghe, hỏi","verbs","verb"], ["つく","付く","bật sáng; gắn vào","verbs","verb"], ["たしか","確か","có lẽ, chắc là","misc","adverb"]
  ]},
  { title: "Sai khiến và nhờ làm", formula: "V使役形 · Nに Vさせます · Vさせてください", meaning: "Nói cho phép, yêu cầu hoặc buộc ai thực hiện hành động.", usage: "Thể sai khiến có thể mang nghĩa cho phép hoặc bắt làm; に đánh dấu người được yêu cầu thực hiện.", examples: [{ jp: "母は子どもに野菜を食べさせます。", r: "haha wa kodomo ni yasai o tabesasemasu.", vi: "Mẹ cho/bắt con ăn rau.", focus: "させます" }, { jp: "今日は早く帰らせてください。", r: "kyou wa hayaku kaerasete kudasai.", vi: "Hôm nay xin hãy cho phép tôi về sớm.", focus: "せてください" }], vocab: [
    ["むすこ","息子","con trai","people","noun"], ["むすめ","娘","con gái","people","noun"], ["やさい","野菜","rau","things","noun"], ["せんたく","洗濯","việc giặt giũ","things","noun"], ["そうじ","掃除","việc dọn dẹp","things","noun"], ["しかられる","叱られる","bị mắng","verbs","verb"], ["ゆるす","許す","tha thứ, cho phép","verbs","verb"], ["きょういく","教育","giáo dục","things","noun"], ["おや","親","cha mẹ","people","noun"], ["せわ","世話","sự chăm sóc","things","noun"], ["じゅく","塾","lớp học thêm","places","noun"]
  ]},
  { title: "Cách nói kính trọng", formula: "お／ご + Vます-stem + になります · 尊敬語", meaning: "Thể hiện sự kính trọng khi nói về hành động của người nghe hoặc người trên.", usage: "Dùng cấu trúc kính ngữ với hành động của người cần tôn trọng; một số động từ có dạng kính ngữ riêng.", examples: [{ jp: "社長はもうお帰りになりました。", r: "shachou wa mou okaeri ni narimashita.", vi: "Giám đốc đã về rồi ạ.", focus: [{ text: "お", after: "もう" }, "になりました"] }, { jp: "先生は何時にいらっしゃいますか。", r: "sensei wa nanji ni irasshaimasu ka.", vi: "Thầy/cô sẽ đến lúc mấy giờ ạ?", focus: "いらっしゃいます" }], vocab: [
    ["しゃちょう","社長","giám đốc","people","noun"], ["ぶちょう","部長","trưởng phòng","people","noun"], ["しゃいん","社員","nhân viên công ty","people","noun"], ["いらっしゃる","—","đến, đi, ở (kính ngữ)","verbs","verb"], ["おっしゃる","—","nói (kính ngữ)","verbs","verb"], ["めしあがる","召し上がる","ăn, uống (kính ngữ)","verbs","verb"], ["ごらんになる","ご覧になる","xem (kính ngữ)","verbs","verb"], ["おいでになる","—","đến, đi, ở (kính ngữ)","verbs","verb"], ["おたく","お宅","nhà (kính ngữ)","places","noun"], ["おなまえ","お名前","tên (kính ngữ)","people","noun"], ["おきゃくさま","お客様","quý khách","people","noun"]
  ]},
  { title: "Cách nói khiêm nhường và lịch sự", formula: "お／ご + Vます-stem + します · 謙譲語", meaning: "Hạ thấp hành động của mình để thể hiện sự kính trọng với người đối thoại.", usage: "Dùng khi mình hoặc người trong nhóm mình làm việc gì cho người cần tôn trọng; cấu trúc thường gặp là お／ご～します.", examples: [{ jp: "わたしが資料をお持ちします。", r: "watashi ga shiryou o omochi shimasu.", vi: "Để tôi mang tài liệu giúp ạ.", focus: [{ text: "お", after: "資料を" }, "します"] }, { jp: "後ほどこちらからご連絡します。", r: "nochi hodo kochira kara go-renraku shimasu.", vi: "Lát nữa phía chúng tôi sẽ liên lạc lại ạ.", focus: [{ text: "ご", after: "から" }, "します"] }], vocab: [
    ["もつ","持つ","mang, cầm","verbs","verb"], ["れんらく","連絡","liên lạc","things","noun"], ["ほうもん","訪問","việc thăm, ghé thăm","things","noun"], ["うかがう","伺う","hỏi, đến thăm (khiêm nhường)","verbs","verb"], ["もうしあげる","申し上げる","thưa, trình bày","verbs","verb"], ["いたす","致す","làm (khiêm nhường)","verbs","verb"], ["ぞんじる","存じる","biết (khiêm nhường)","verbs","verb"], ["はいけん","拝見","việc xem (khiêm nhường)","things","noun"], ["こちら","—","phía này, chúng tôi","misc","other"], ["のちほど","後ほど","lát nữa","time","adverb"], ["よろしく","—","mong được giúp đỡ","misc","other"]
  ]}
];

const N4_EXTRA_VOCAB = [
  [0, "しょるい", "書類", "giấy tờ, hồ sơ", "things", "noun"],
  [0, "きゅうりょう", "給料", "tiền lương", "things", "noun"],
  [0, "めんせつ", "面接", "phỏng vấn", "things", "noun"],
  [0, "しゅっちょう", "出張", "chuyến công tác", "things", "noun"],
  [0, "かいぎ", "会議", "cuộc họp", "things", "noun"],
  [1, "きこえる", "聞こえる", "nghe thấy", "verbs", "verb"],
  [1, "ちから", "力", "sức lực, khả năng", "people", "noun"],
  [1, "ちしき", "知識", "kiến thức", "things", "noun"],
  [1, "のうりょく", "能力", "năng lực", "things", "noun"],
  [1, "せいのう", "性能", "tính năng, hiệu suất", "things", "noun"],
  [2, "かつどう", "活動", "hoạt động", "things", "noun"],
  [2, "しゅうかん", "習慣", "thói quen", "things", "noun"],
  [2, "けいけん", "経験", "kinh nghiệm", "things", "noun"],
  [2, "じゅうぶん", "十分", "đầy đủ, đủ", "adj", "adj_na"],
  [2, "だんだん", "段々", "dần dần", "misc", "adverb"],
  [3, "なくす", "無くす", "làm mất", "verbs", "verb"],
  [3, "しまる", "閉まる", "đóng lại (tự động từ)", "verbs", "verb"],
  [3, "おちる", "落ちる", "rơi; trượt (thi, phỏng vấn)", "verbs", "verb"],
  [3, "まちがう", "間違う", "nhầm, mắc lỗi", "verbs", "verb"],
  [3, "なくなる", "無くなる", "biến mất, hết", "verbs", "verb"],
  [4, "かたづける", "片付ける", "dọn dẹp, sắp xếp", "verbs", "verb"],
  [4, "せいりする", "整理する", "sắp xếp, chỉnh lý", "verbs", "verb"],
  [4, "じゅんび", "準備", "sự chuẩn bị", "things", "noun"],
  [4, "ざいりょう", "材料", "nguyên liệu", "things", "noun"],
  [4, "ほぞんする", "保存する", "lưu giữ, bảo quản", "verbs", "verb"],
  [5, "もくひょう", "目標", "mục tiêu", "things", "noun"],
  [5, "けいかく", "計画", "kế hoạch", "things", "noun"],
  [5, "きぼう", "希望", "hy vọng, nguyện vọng", "things", "noun"],
  [5, "しゅっぱつ", "出発", "sự khởi hành", "places", "noun"],
  [5, "じっこう", "実行", "việc thực hiện", "things", "noun"],
  [6, "たいちょう", "体調", "tình trạng sức khỏe", "people", "noun"],
  [6, "きゅうけい", "休憩", "sự nghỉ giải lao", "things", "noun"],
  [6, "ちゅうい", "注意", "sự chú ý, cảnh giác", "things", "noun"],
  [6, "げんいん", "原因", "nguyên nhân", "things", "noun"],
  [6, "ねむい", "眠い", "buồn ngủ", "adj", "adj_i"],
  [7, "ひょうしき", "標識", "biển báo", "places", "noun"],
  [7, "かんばん", "看板", "bảng hiệu", "things", "noun"],
  [7, "きそく", "規則", "quy tắc", "things", "noun"],
  [7, "ちゅうしゃ", "駐車", "việc đỗ xe", "things", "noun"],
  [7, "しよう", "使用", "việc sử dụng", "things", "noun"],
  [8, "じゅんばん", "順番", "thứ tự", "things", "noun"],
  [8, "てじゅん", "手順", "trình tự, thủ tục", "things", "noun"],
  [8, "やりかた", "やり方", "cách làm", "things", "noun"],
  [8, "さき", "先", "phía trước; trước đó", "time", "noun"],
  [8, "さいご", "最後", "cuối cùng", "time", "noun"],
  [9, "もし", "—", "nếu, giả sử", "misc", "adverb"],
  [9, "けっか", "結果", "kết quả", "things", "noun"],
  [9, "せいこう", "成功", "thành công", "things", "noun"],
  [9, "しっぱい", "失敗", "thất bại, sai sót", "things", "noun"],
  [9, "じこ", "事故", "tai nạn", "things", "noun"],
  [10, "せいかつ", "生活", "đời sống, sinh hoạt", "things", "noun"],
  [10, "うんどう", "運動", "vận động, tập thể dục", "things", "noun"],
  [10, "ふえる", "増える", "tăng lên", "verbs", "verb"],
  [10, "へる", "減る", "giảm đi", "verbs", "verb"],
  [10, "ふとる", "太る", "tăng cân", "verbs", "verb"],
  [11, "えいきょう", "影響", "ảnh hưởng", "things", "noun"],
  [11, "ひがい", "被害", "thiệt hại", "things", "noun"],
  [11, "けんか", "喧嘩", "cuộc cãi nhau, đánh nhau", "people", "noun"],
  [11, "ささえる", "支える", "chống đỡ, hỗ trợ", "verbs", "verb"],
  [11, "うばう", "奪う", "cướp đi, lấy mất", "verbs", "verb"],
  [12, "せつめい", "説明", "lời giải thích", "things", "noun"],
  [12, "りょうり", "料理", "món ăn; việc nấu ăn", "things", "noun"],
  [12, "せんたく", "洗濯", "việc giặt giũ", "things", "noun"],
  [12, "うんてん", "運転", "việc lái xe", "things", "noun"],
  [12, "そうじ", "掃除", "việc dọn vệ sinh", "things", "noun"],
  [13, "じしん", "地震", "động đất", "places", "noun"],
  [13, "たいふう", "台風", "bão", "places", "noun"],
  [13, "こうつうじこ", "交通事故", "tai nạn giao thông", "things", "noun"],
  [13, "かいぜん", "改善", "sự cải thiện", "things", "noun"],
  [13, "こまる", "困る", "gặp khó khăn, lúng túng", "verbs", "verb"],
  [14, "たずねる", "尋ねる", "hỏi, thăm hỏi", "verbs", "verb"],
  [14, "こたえる", "答える", "trả lời", "verbs", "verb"],
  [14, "かくにん", "確認", "việc xác nhận", "things", "noun"],
  [14, "しょうかい", "紹介", "sự giới thiệu", "things", "noun"],
  [14, "たしか", "確か", "đúng như nhớ; có lẽ", "misc", "adverb"],
  [15, "おれい", "お礼", "lời cảm ơn, quà cảm ơn", "things", "noun"],
  [15, "おみまい", "お見舞い", "lời thăm hỏi người bệnh", "people", "noun"],
  [15, "おくる", "贈る", "tặng", "verbs", "verb"],
  [15, "かえす", "返す", "trả lại", "verbs", "verb"],
  [15, "せわ", "世話", "sự chăm sóc, giúp đỡ", "people", "noun"],
  [16, "どうぐ", "道具", "dụng cụ", "things", "noun"],
  [16, "もくてき", "目的", "mục đích", "things", "noun"],
  [16, "りよう", "利用", "việc sử dụng", "things", "noun"],
  [16, "つかいかた", "使い方", "cách sử dụng", "things", "noun"],
  [16, "きかい", "機会", "dịp, cơ hội", "things", "noun"],
  [17, "まるい", "丸い", "tròn", "adj", "adj_i"],
  [17, "ふかい", "深い", "sâu", "adj", "adj_i"],
  [17, "あさい", "浅い", "nông, cạn", "adj", "adj_i"],
  [17, "めずらしい", "珍しい", "hiếm, lạ", "adj", "adj_i"],
  [17, "きびしい", "厳しい", "nghiêm khắc, khắc nghiệt", "adj", "adj_i"],
  [18, "ふくざつ", "複雑", "phức tạp", "adj", "adj_na"],
  [18, "ていねい", "丁寧", "lịch sự, cẩn thận", "adj", "adj_na"],
  [18, "しつれい", "失礼", "thất lễ, bất lịch sự", "adj", "adj_na"],
  [18, "せいちょう", "成長", "sự trưởng thành, phát triển", "things", "noun"],
  [18, "じゅうよう", "重要", "quan trọng", "adj", "adj_na"],
  [19, "じょうきょう", "状況", "tình hình", "things", "noun"],
  [19, "まちがい", "間違い", "lỗi, sự nhầm lẫn", "things", "noun"],
  [19, "ひつよう", "必要", "cần thiết", "adj", "adj_na"],
  [19, "じょうけん", "条件", "điều kiện", "things", "noun"],
  [19, "じじつ", "事実", "sự thật, sự việc", "things", "noun"],
  [20, "さいちゅう", "最中", "đang giữa lúc", "time", "noun"],
  [20, "はじめる", "始める", "bắt đầu làm", "verbs", "verb"],
  [20, "おわる", "終わる", "kết thúc", "verbs", "verb"],
  [20, "さっき", "—", "vừa nãy", "time", "adverb"],
  [20, "もうすぐ", "—", "sắp, chẳng bao lâu nữa", "time", "adverb"],
  [21, "うわさ", "噂", "tin đồn", "misc", "noun"],
  [21, "じょうほう", "情報", "thông tin", "things", "noun"],
  [21, "ほんとう", "本当", "sự thật, thật sự", "things", "noun"],
  [21, "どうやら", "—", "có vẻ như, hình như", "misc", "adverb"],
  [21, "おそらく", "恐らく", "có lẽ", "misc", "adverb"],
  [22, "しどう", "指導", "sự hướng dẫn", "things", "noun"],
  [22, "しゃちょう", "社長", "giám đốc công ty", "people", "noun"],
  [22, "かちょう", "課長", "trưởng phòng", "people", "noun"],
  [22, "ぶちょう", "部長", "trưởng bộ phận", "people", "noun"],
  [22, "てんちょう", "店長", "quản lý cửa hàng", "people", "noun"],
  [23, "じょうし", "上司", "cấp trên", "people", "noun"],
  [23, "らいきゃく", "来客", "khách đến thăm", "people", "noun"],
  [23, "おきゃくさま", "お客様", "quý khách", "people", "noun"],
  [23, "おっしゃる", "仰る", "nói (kính ngữ)", "verbs", "verb"],
  [23, "めしあがる", "召し上がる", "ăn, uống (kính ngữ)", "verbs", "verb"],
  [24, "まいる", "参る", "đi, đến (khiêm nhường)", "verbs", "verb"],
  [24, "いただく", "頂く", "nhận; ăn, uống (khiêm nhường)", "verbs", "verb"],
  [24, "おめにかかる", "お目にかかる", "gặp (khiêm nhường)", "verbs", "verb"]
];

const N4_TOPIC_VOCAB = [
  [0, "おっと", "夫", "chồng (cách gọi của mình)", "people", "noun"],
  [0, "つま", "妻", "vợ (cách gọi của mình)", "people", "noun"],
  [0, "おや", "親", "cha mẹ; phụ huynh", "people", "noun"],
  [0, "まご", "孫", "cháu (con của con mình)", "people", "noun"],
  [0, "どうりょう", "同僚", "đồng nghiệp", "people", "noun"],
  [22, "だんせい", "男性", "nam giới", "people", "noun"],
  [22, "じょせい", "女性", "nữ giới", "people", "noun"],
  [22, "はいしゃ", "歯医者", "nha sĩ", "people", "noun"],
  [22, "えきいん", "駅員", "nhân viên nhà ga", "people", "noun"],
  [22, "うんてんしゅ", "運転手", "tài xế", "people", "noun"],
  [22, "かしゅ", "歌手", "ca sĩ", "people", "noun"],
  [22, "あるばいと", "アルバイト", "việc làm thêm", "things", "noun"],
  [22, "りれきしょ", "履歴書", "sơ yếu lý lịch", "things", "noun"],
  [22, "ぼうえき", "貿易", "thương mại, ngoại thương", "things", "noun"],
  [12, "たまねぎ", "玉ねぎ", "hành tây", "things", "noun"],
  [12, "にんじん", "人参", "cà rốt", "things", "noun"],
  [12, "なす", "茄子", "cà tím", "things", "noun"],
  [12, "おゆ", "お湯", "nước nóng", "things", "noun"],
  [12, "わしょく", "和食", "món ăn kiểu Nhật", "things", "noun"],
  [12, "ようしょく", "洋食", "món ăn kiểu phương Tây", "things", "noun"],
  [12, "ちょうしょく", "朝食", "bữa sáng", "things", "noun"],
  [12, "ちゅうしょく", "昼食", "bữa trưa", "things", "noun"],
  [12, "ゆうしょく", "夕食", "bữa tối", "things", "noun"],
  [13, "のりもの", "乗り物", "phương tiện giao thông", "places", "noun"],
  [13, "きゅうきゅうしゃ", "救急車", "xe cứu thương", "places", "noun"],
  [13, "しょうぼうしゃ", "消防車", "xe cứu hỏa", "places", "noun"],
  [13, "しんかんせん", "新幹線", "tàu Shinkansen", "places", "noun"],
  [13, "ふつうでんしゃ", "普通電車", "tàu thường", "places", "noun"],
  [13, "きゅうこう", "急行", "tàu tốc hành", "places", "noun"],
  [13, "とっきゅう", "特急", "tàu tốc hành đặc biệt", "places", "noun"],
  [13, "こうつうじゅうたい", "交通渋滞", "tình trạng kẹt xe", "places", "noun"],
  [13, "こうじちゅう", "工事中", "đang thi công", "places", "noun"],
  [13, "とまる", "泊まる", "trọ, nghỉ lại qua đêm", "places", "verb"],
  [13, "ひっこす", "引っ越す", "chuyển nhà", "verbs", "verb"],
  [13, "ふく", "吹く", "thổi (gió)", "verbs", "verb"],
  [13, "ふく", "拭く", "lau, chùi", "verbs", "verb"],
  [4, "マフラー", "—", "khăn quàng cổ", "things", "noun"],
  [4, "スーツ", "—", "bộ com-lê", "things", "noun"],
  [4, "ドレス", "—", "váy dạ hội", "things", "noun"],
  [4, "ゆびわ", "指輪", "nhẫn", "things", "noun"],
  [4, "てぶくろ", "手袋", "găng tay", "things", "noun"],
  [4, "したぎ", "下着", "đồ lót", "things", "noun"],
  [4, "ブーツ", "—", "bốt, ủng", "things", "noun"],
  [4, "スニーカー", "—", "giày thể thao", "things", "noun"],
  [4, "ハイヒール", "—", "giày cao gót", "things", "noun"],
  [4, "サンダル", "—", "dép xăng-đan", "things", "noun"],
  [4, "アクセサリー", "—", "đồ trang sức, phụ kiện", "things", "noun"],
  [4, "うわぎ", "上着", "áo khoác ngoài", "things", "noun"],
  [5, "ほくとう", "北東", "hướng đông bắc", "places", "noun"],
  [5, "ほくせい", "北西", "hướng tây bắc", "places", "noun"],
  [5, "なんとう", "南東", "hướng đông nam", "places", "noun"],
  [5, "なんせい", "南西", "hướng tây nam", "places", "noun"],
  [5, "せかい", "世界", "thế giới", "places", "noun"],
  [5, "アジア", "—", "châu Á", "places", "noun"],
  [5, "ヨーロッパ", "—", "châu Âu", "places", "noun"],
  [5, "きたアメリカ", "北アメリカ", "Bắc Mỹ", "places", "noun"],
  [5, "みなみアメリカ", "南アメリカ", "Nam Mỹ", "places", "noun"],
  [6, "けしき", "景色", "phong cảnh", "places", "noun"],
  [6, "くうき", "空気", "không khí", "places", "noun"],
  [6, "みずうみ", "湖", "hồ", "places", "noun"],
  [6, "はやし", "林", "rừng thưa", "places", "noun"],
  [6, "ひかり", "光", "ánh sáng", "things", "noun"],
  [6, "おと", "音", "âm thanh", "things", "noun"],
  [6, "たいよう", "太陽", "mặt trời", "places", "noun"],
  [6, "くも", "雲", "mây", "places", "noun"],
  [6, "きせつ", "季節", "mùa, mùa trong năm", "time", "noun"],
  [6, "てんきよほう", "天気予報", "dự báo thời tiết", "time", "noun"],
  [6, "つゆ", "梅雨", "mùa mưa đầu hè ở Nhật", "time", "noun"],
  [7, "まんが", "漫画", "truyện tranh", "things", "noun"],
  [7, "てんらんかい", "展覧会", "triển lãm", "things", "noun"],
  [7, "コンサート", "—", "buổi hòa nhạc", "things", "noun"],
  [7, "けっこんしき", "結婚式", "lễ cưới", "things", "noun"],
  [7, "うんどうかい", "運動会", "hội thao", "things", "noun"],
  [7, "はなびたいかい", "花火大会", "lễ hội pháo hoa", "things", "noun"],
  [7, "クリスマス", "—", "Giáng sinh", "time", "noun"],
  [7, "アニメ", "—", "phim hoạt hình Nhật Bản", "things", "noun"],
  [7, "テニス", "—", "quần vợt", "things", "noun"],
  [7, "バスケットボール", "—", "bóng rổ", "things", "noun"],
  [7, "やきゅう", "野球", "bóng chày", "things", "noun"],
  [17, "うれしい", "嬉しい", "vui mừng", "adj", "adj_i"],
  [17, "かなしい", "悲しい", "buồn", "adj", "adj_i"],
  [17, "さびしい", "寂しい", "cô đơn, buồn", "adj", "adj_i"],
  [17, "すごい", "—", "đáng kinh ngạc, tuyệt vời", "adj", "adj_i"],
  [17, "かたい", "硬い", "cứng", "adj", "adj_i"],
  [17, "やわらかい", "柔らかい", "mềm", "adj", "adj_i"],
  [17, "うるさい", "—", "ồn ào", "adj", "adj_i"],
  [17, "うつくしい", "美しい", "đẹp", "adj", "adj_i"],
  [17, "きもちがいい", "気持ちがいい", "dễ chịu, thoải mái", "adj", "adj_i"],
  [17, "うらやましい", "羨ましい", "đáng ghen tị", "adj", "adj_i"],
  [17, "はずかしい", "恥ずかしい", "xấu hổ", "adj", "adj_i"],
  [17, "ひどい", "—", "tồi tệ, nghiêm trọng", "adj", "adj_i"],
  [17, "つごうがわるい", "都合が悪い", "không tiện, không phù hợp thời gian", "adj", "adj_i"],
  [18, "ざんねん", "残念", "đáng tiếc", "adj", "adj_na"],
  [18, "しあわせ", "幸せ", "hạnh phúc", "adj", "adj_na"],
  [18, "だめ", "駄目", "không được, vô ích", "adj", "adj_na"],
  [18, "けち", "—", "keo kiệt", "adj", "adj_na"],
  [18, "びんぼう", "貧乏", "nghèo", "adj", "adj_na"],
  [18, "らく", "楽", "nhàn, dễ chịu", "adj", "adj_na"],
  [18, "いじわる", "意地悪", "xấu tính, hay trêu chọc", "adj", "adj_na"],
  [18, "むり", "無理", "quá sức, không thể", "adj", "adj_na"],
  [18, "むだ", "無駄", "lãng phí, vô ích", "adj", "adj_na"],
  [18, "ねっしん", "熱心", "nhiệt tình, chăm chỉ", "adj", "adj_na"]
];

var n4VocabularyKeys = Object.create(null);
N4_GRAMMAR.forEach(function (lesson) {
  lesson.vocab.forEach(function (entry) {
    n4VocabularyKeys[entry[0] + "|" + entry[1]] = true;
  });
});
N4_EXTRA_VOCAB.concat(N4_TOPIC_VOCAB).forEach(function (entry) {
  var lesson = N4_GRAMMAR[entry[0]];
  if (!lesson) throw new Error("N4 vocabulary references a missing lesson: " + entry[0]);
  var word = entry.slice(1);
  var key = word[0] + "|" + word[1];
  if (n4VocabularyKeys[key]) return;
  lesson.vocab.push(word);
  n4VocabularyKeys[key] = true;
});
