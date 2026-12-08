// grammar-practice.js - Dữ liệu luyện tập cho 25 bài N5 và 25 bài N4 (hỗ trợ Romaji & gợi ý từ vựng)
const GRAMMAR_PRACTICE = {
  N5: [
    // N5 Bài 01: Chào hỏi và giới thiệu
    {
      match: [
        { jp: "わたしは学生です。", r: "watashi wa gakusei desu.", vi: "Tôi là học sinh." },
        { jp: "先生じゃありません。", r: "sensei ja arimasen.", vi: "Không phải là giáo viên." },
        { jp: "ミンさんも学生ですか。", r: "Min-san mo gakusei desu ka.", vi: "Bạn Minh cũng là học sinh à?" },
        { jp: "わたしのノート", r: "watashi no nooto", vi: "Quyển vở của tôi" }
      ],
      questions: [
        {
          type: "cloze",
          before: "わたし", after: "学生です。",
          rBefore: "watashi", rAfter: "gakusei desu.",
          vi: "Tôi là học sinh.",
          answer: "は",
          options: [
            { jp: "は", r: "wa" },
            { jp: "の", r: "no" },
            { jp: "か", r: "ka" },
            { jp: "へ", r: "e" }
          ],
          explain: "Trợ từ は (đọc là wa) dùng để đánh dấu chủ đề của câu."
        },
        {
          type: "cloze",
          before: "ミンさん", after: "学生ですか。",
          rBefore: "Min-san", rAfter: "gakusei desu ka.",
          vi: "Bạn Minh cũng là học sinh à?",
          answer: "も",
          options: [
            { jp: "も", r: "mo" },
            { jp: "の", r: "no" },
            { jp: "は", r: "wa" },
            { jp: "と", r: "to" }
          ],
          explain: "Trợ từ も mang nghĩa 'cũng', thay thế cho は khi đối tượng có cùng tính chất."
        },
        {
          type: "mcq",
          prompt: "先生じゃありません。",
          promptR: "sensei ja arimasen.",
          promptVi: "Chọn câu tiếng Nhật có nghĩa: 'Đây là quyển vở của bạn Minh.'",
          answer: "これはミンさんのノートです。",
          options: [
            { jp: "これはミンさんのノートです。", r: "kore wa Min-san no nooto desu." },
            { jp: "ミンさんはノートじゃありません。", r: "Min-san wa nooto ja arimasen." },
            { jp: "わたしもノートですか。", r: "watashi mo nooto desu ka." },
            { jp: "ノートはミンさんですか。", r: "nooto wa Min-san desu ka." }
          ],
          explain: "Dùng N1 の N2 để nói quyền sở hữu: ミンさんのノート (vở của Minh)."
        }
      ]
    },
    // N5 Bài 02: Chỉ định người và đồ vật
    {
      match: [
        { jp: "これはかさです。", r: "kore wa kasa desu.", vi: "Đây là cái ô." },
        { jp: "この本", r: "kono hon", vi: "Quyển sách này" },
        { jp: "だれのですか。", r: "dare no desu ka.", vi: "Là của ai vậy?" },
        { jp: "ちがいます。", r: "chigaimasu.", vi: "Không phải đâu." }
      ],
      questions: [
        {
          type: "cloze",
          before: "", after: "はわたしのかさです。",
          rBefore: "", rAfter: "wa watashi no kasa desu.",
          vi: "Đây là cái ô của tôi.",
          answer: "これ",
          options: [
            { jp: "これ", r: "kore" },
            { jp: "この", r: "kono" },
            { jp: "ここ", r: "koko" },
            { jp: "だれ", r: "dare" }
          ],
          explain: "これ đứng độc lập làm chủ ngữ trước は; còn この phải đi kèm danh từ ngay sau."
        },
        {
          type: "cloze",
          before: "", after: "本はだれのですか。",
          rBefore: "", rAfter: "hon wa dare no desu ka.",
          vi: "Quyển sách này là của ai?",
          answer: "この",
          options: [
            { jp: "この", r: "kono" },
            { jp: "これ", r: "kore" },
            { jp: "それ", r: "sore" },
            { jp: "あれ", r: "are" }
          ],
          explain: "Trước danh từ 本 (hon - sách), phải dùng この / その / あの."
        },
        {
          type: "mcq",
          prompt: "あれはだれの自転車ですか。",
          promptR: "are wa dare no jitensha desu ka.",
          promptVi: "Chọn cách trả lời xác nhận 'Vâng, đúng rồi':",
          answer: "はい、そうです。",
          options: [
            { jp: "はい、そうです。", r: "hai, sou desu." },
            { jp: "いいえ、これです。", r: "iie, kore desu." },
            { jp: "はい、ちがいます。", r: "hai, chigaimasu." },
            { jp: "いいえ、だれですか。", r: "iie, dare desu ka." }
          ],
          explain: "はい、そうです dùng để xác nhận đúng; いいえ、ちがいます dùng khi phủ nhận."
        }
      ]
    },
    // N5 Bài 03: Địa điểm và giá cả
    {
      match: [
        { jp: "ここは銀行です。", r: "koko wa ginkou desu.", vi: "Đây là ngân hàng." },
        { jp: "郵便局はどこですか。", r: "yuubinkyoku wa doko desu ka.", vi: "Bưu điện ở đâu?" },
        { jp: "いくらですか。", r: "ikura desu ka.", vi: "Giá bao nhiêu?" },
        { jp: "こちらへどうぞ。", r: "kochira e douzo.", vi: "Xin mời lối này." }
      ],
      questions: [
        {
          type: "cloze",
          before: "銀行は", after: "ですか。",
          rBefore: "ginkou wa", rAfter: "desu ka.",
          vi: "Ngân hàng ở đâu vậy?",
          answer: "どこ",
          options: [
            { jp: "どこ", r: "doko" },
            { jp: "いくら", r: "ikura" },
            { jp: "だれ", r: "dare" },
            { jp: "これ", r: "kore" }
          ],
          explain: "どこ (doko) là từ để hỏi địa điểm 'ở đâu'."
        },
        {
          type: "cloze",
          before: "このりんごは", after: "ですか。",
          rBefore: "kono ringo wa", rAfter: "desu ka.",
          vi: "Quả táo này giá bao nhiêu?",
          answer: "いくら",
          options: [
            { jp: "いくら", r: "ikura" },
            { jp: "どこ", r: "doko" },
            { jp: "ここ", r: "koko" },
            { jp: "あそこ", r: "asoko" }
          ],
          explain: "いくら (ikura) dùng để hỏi giá tiền 'bao nhiêu'."
        },
        {
          type: "mcq",
          prompt: "郵便局はあそこです。",
          promptR: "yuubinkyoku wa asoko desu.",
          promptVi: "Chọn câu hỏi lịch sự hơn của どこ (ở đâu):",
          answer: "郵便局はどちらですか。",
          options: [
            { jp: "郵便局はどちらですか。", r: "yuubinkyoku wa dochira desu ka." },
            { jp: "郵便局はいくらですか。", r: "yuubinkyoku wa ikura desu ka." },
            { jp: "郵便局はだれですか。", r: "yuubinkyoku wa dare desu ka." },
            { jp: "郵便局はこれですか。", r: "yuubinkyoku wa kore desu ka." }
          ],
          explain: "こちら / そちら / あちら / どちら là dạng lịch sự của ここ / そこ / あそこ / どこ."
        }
      ]
    },
    // N5 Bài 04: Giờ giấc và lịch sinh hoạt
    {
      match: [
        { jp: "いま七時です。", r: "ima shichi-ji desu.", vi: "Bây giờ là 7 giờ." },
        { jp: "九時から十時まで", r: "ku-ji kara juu-ji made", vi: "Từ 9 giờ đến 10 giờ" },
        { jp: "勉強しました。", r: "benkyou shimashita.", vi: "Đã học bài." },
        { jp: "休みません。", r: "yasumimasen.", vi: "Không nghỉ ngơi." }
      ],
      questions: [
        {
          type: "cloze",
          before: "毎朝七時", after: "起きます。",
          rBefore: "maiasa shichi-ji", rAfter: "okimasu.",
          vi: "Mỗi sáng tôi thức dậy lúc 7 giờ.",
          answer: "に",
          options: [
            { jp: "に", r: "ni" },
            { jp: "を", r: "o" },
            { jp: "から", r: "kara" },
            { jp: "の", r: "no" }
          ],
          explain: "Dùng trợ từ に sau mốc thời gian cụ thể (7 giờ) khi đi với động từ hành động."
        },
        {
          type: "cloze",
          before: "会議は九時から十時", after: "です。",
          rBefore: "kaigi wa ku-ji kara juu-ji", rAfter: "desu.",
          vi: "Cuộc họp từ 9 giờ đến 10 giờ.",
          answer: "まで",
          options: [
            { jp: "まで", r: "made" },
            { jp: "から", r: "kara" },
            { jp: "に", r: "ni" },
            { jp: "と", r: "to" }
          ],
          explain: "から chỉ điểm bắt đầu ('từ'), まで chỉ điểm kết thúc ('đến')."
        },
        {
          type: "mcq",
          prompt: "きのう勉強しませんでした。",
          promptR: "kinou benkyou shimasen deshita.",
          promptVi: "Chọn đúng dạng quá khứ phủ định của 働きます (làm việc):",
          answer: "働きませんでした。",
          options: [
            { jp: "働きませんでした。", r: "hatarakimasen deshita." },
            { jp: "働きます。", r: "hatarakimasu." },
            { jp: "働きました。", r: "hatarakimashita." },
            { jp: "働きません。", r: "hatarakimasen." }
          ],
          explain: "Quá khứ phủ định lịch sự dùng đuôi ～ませんでした."
        }
      ]
    },
    // N5 Bài 05: Đi, đến và trở về
    {
      match: [
        { jp: "学校へ行きます。", r: "gakkou e ikimasu.", vi: "Tôi đi đến trường." },
        { jp: "電車で行きます。", r: "densha de ikimasu.", vi: "Tôi đi bằng tàu điện." },
        { jp: "友だちと来ます。", r: "tomodachi to kimasu.", vi: "Tôi đến cùng bạn." },
        { jp: "うちへ帰ります。", r: "uchi e kaerimasu.", vi: "Tôi trở về nhà." }
      ],
      questions: [
        {
          type: "cloze",
          before: "電車", after: "学校へ行きます。",
          rBefore: "densha", rAfter: "gakkou e ikimasu.",
          vi: "Tôi đi đến trường bằng tàu điện.",
          answer: "で",
          options: [
            { jp: "で", r: "de" },
            { jp: "へ", r: "e" },
            { jp: "と", r: "to" },
            { jp: "を", r: "o" }
          ],
          explain: "Trợ từ で đặt sau phương tiện di chuyển (電車で = bằng tàu điện)."
        },
        {
          type: "cloze",
          before: "日曜日に家族", after: "公園へ行きます。",
          rBefore: "nichiyoubi ni kazoku", rAfter: "kouen e ikimasu.",
          vi: "Chủ nhật tôi đi công viên cùng gia đình.",
          answer: "と",
          options: [
            { jp: "と", r: "to" },
            { jp: "で", r: "de" },
            { jp: "へ", r: "e" },
            { jp: "に", r: "ni" }
          ],
          explain: "Trợ từ と đi sau người để diễn tả 'cùng với ai đó'."
        },
        {
          type: "mcq",
          prompt: "いつ日本へ来ましたか。",
          promptR: "itsu Nihon e kimashita ka.",
          promptVi: "Chọn câu hỏi đúng nghĩa: 'Bạn đã đến Nhật khi nào?'",
          answer: "いつ日本へ来ましたか。",
          options: [
            { jp: "いつ日本へ来ましたか。", r: "itsu Nihon e kimashita ka." },
            { jp: "どこで日本へ帰りますか。", r: "doko de Nihon e kaerimasu ka." },
            { jp: "だれと日本ですか。", r: "dare to Nihon desu ka." },
            { jp: "なにで日本へ来ましたか。", r: "nani de Nihon e kimashita ka." }
          ],
          explain: "いつ hỏi thời gian ('khi nào'), kết hợp 来ましたか (đã đến chưa)."
        }
      ]
    },
    // N5 Bài 06: Hành động hằng ngày và lời mời
    {
      match: [
        { jp: "昼ご飯を食べます。", r: "hirugohan o tabemasu.", vi: "Tôi ăn cơm trưa." },
        { jp: "食堂で食べます。", r: "shokudou de tabemasu.", vi: "Tôi ăn ở nhà ăn." },
        { jp: "いっしょに行きませんか。", r: "issho ni ikimasen ka.", vi: "Đi cùng nhau nhé?" },
        { jp: "買いましょう。", r: "kaimashou.", vi: "Cùng mua nhé." }
      ],
      questions: [
        {
          type: "cloze",
          before: "駅で新聞", after: "買います。",
          rBefore: "eki de shinbun", rAfter: "kaimasu.",
          vi: "Tôi mua báo ở nhà ga.",
          answer: "を",
          options: [
            { jp: "を", r: "o" },
            { jp: "で", r: "de" },
            { jp: "へ", r: "e" },
            { jp: "に", r: "ni" }
          ],
          explain: "Trợ từ を (đọc là o) đánh dấu tân ngữ trực tiếp của hành động (mua báo)."
        },
        {
          type: "cloze",
          before: "食堂", after: "昼ご飯を食べませんか。",
          rBefore: "shokudou", rAfter: "hirugohan o tabemasen ka.",
          vi: "Mình ăn trưa ở nhà ăn nhé?",
          answer: "で",
          options: [
            { jp: "で", r: "de" },
            { jp: "へ", r: "e" },
            { jp: "を", r: "o" },
            { jp: "が", r: "ga" }
          ],
          explain: "Trợ từ で đánh dấu địa điểm nơi hành động xảy ra (ăn ở nhà ăn)."
        },
        {
          type: "mcq",
          prompt: "いっしょに帰りましょう。",
          promptR: "issho ni kaerimashou.",
          promptVi: "Chọn mẫu rủ rê lịch sự 'Cùng uống cà phê nhé?':",
          answer: "コーヒーを飲みませんか。",
          options: [
            { jp: "コーヒーを飲みませんか。", r: "koohii o nomimasen ka." },
            { jp: "コーヒーで飲みます。", r: "koohii de nomimasu." },
            { jp: "コーヒーに飲みました。", r: "koohii ni nomimashita." },
            { jp: "コーヒーは飲みません。", r: "koohii wa nomimasen." }
          ],
          explain: "Vませんか dùng để mời hoặc rủ ai đó một cách lịch sự."
        }
      ]
    },
    // N5 Bài 07: Dùng đồ vật và trao nhận
    {
      match: [
        { jp: "はしで食べます。", r: "hashi de tabemasu.", vi: "Ăn bằng đũa." },
        { jp: "友だちにあげます。", r: "tomodachi ni agemasu.", vi: "Tặng cho bạn." },
        { jp: "先生にもらいます。", r: "sensei ni moraimasu.", vi: "Nhận từ thầy/cô." },
        { jp: "もう宿題をしました。", r: "mou shukudai o shimashita.", vi: "Đã làm bài tập xong rồi." }
      ],
      questions: [
        {
          type: "cloze",
          before: "日本語", after: "手紙を書きました。",
          rBefore: "Nihongo", rAfter: "tegami o kakimashita.",
          vi: "Tôi đã viết thư bằng tiếng Nhật.",
          answer: "で",
          options: [
            { jp: "で", r: "de" },
            { jp: "を", r: "o" },
            { jp: "に", r: "ni" },
            { jp: "と", r: "to" }
          ],
          explain: "で dùng để chỉ công cụ, phương tiện hoặc ngôn ngữ (bằng tiếng Nhật)."
        },
        {
          type: "cloze",
          before: "わたしは友だちにプレゼントを", after: "。",
          rBefore: "watashi wa tomodachi ni purezento o", rAfter: ".",
          vi: "Tôi tặng quà cho bạn.",
          answer: "あげます",
          options: [
            { jp: "あげます", r: "agemasu" },
            { jp: "もらいます", r: "moraimasu" },
            { jp: "つかいます", r: "tsukaimasu" },
            { jp: "おしえます", r: "oshiemasu" }
          ],
          explain: "あげます nghĩa là 'tặng/cho' ai đó; người nhận đi với trợ từ に."
        },
        {
          type: "mcq",
          prompt: "もう昼ご飯を食べましたか。",
          promptR: "mou hirugohan o tabemashita ka.",
          promptVi: "Chọn câu trả lời phù hợp khi 'Đã ăn xong rồi':",
          answer: "はい、もう食べました。",
          options: [
            { jp: "はい、もう食べました。", r: "hai, mou tabemashita." },
            { jp: "はい、まだ食べます。", r: "hai, mada tabemasu." },
            { jp: "いいえ、もう食べました。", r: "iie, mou tabemashita." },
            { jp: "いいえ、まだあげます。", r: "iie, mada agemasu." }
          ],
          explain: "もう + Vました diễn tả hành động đã hoàn tất rồi."
        }
      ]
    },
    // N5 Bài 08: Miêu tả bằng tính từ
    {
      match: [
        { jp: "高くないです。", r: "takakunai desu.", vi: "Không đắt." },
        { jp: "静かじゃありません。", r: "shizuka ja arimasen.", vi: "Không yên tĩnh." },
        { jp: "おいしくて、安いです。", r: "oishikute, yasui desu.", vi: "Ngon và rẻ." },
        { jp: "きれいな部屋", r: "kirei na heya", vi: "Căn phòng đẹp" }
      ],
      questions: [
        {
          type: "cloze",
          before: "このかばんは", after: "です。",
          rBefore: "kono kaban wa", rAfter: "desu.",
          vi: "Chiếc cặp này không đắt.",
          answer: "高くない",
          options: [
            { jp: "高くない", r: "takakunai" },
            { jp: "高いじゃない", r: "takai ja nai" },
            { jp: "高くて", r: "takakute" },
            { jp: "高いでした", r: "takai deshita" }
          ],
          explain: "Tính từ い (高い) bỏ い thêm くない để thành phủ định: 高くないです."
        },
        {
          type: "cloze",
          before: "ここは", after: "町です。",
          rBefore: "koko wa", rAfter: "machi desu.",
          vi: "Đây là một thị trấn yên tĩnh.",
          answer: "静かな",
          options: [
            { jp: "静かな", r: "shizuka na" },
            { jp: "静かい", r: "shizuka i" },
            { jp: "静かで", r: "shizuka de" },
            { jp: "静かの", r: "shizuka no" }
          ],
          explain: "Tính từ な (静か) khi đứng trước danh từ phải thêm な."
        },
        {
          type: "mcq",
          prompt: "この町は静かで、きれいです。",
          promptR: "kono machi wa shizuka de, kirei desu.",
          promptVi: "Chọn câu nối đúng hai tính từ い 'Ngon và rẻ':",
          answer: "この料理はおいしくて、安いです。",
          options: [
            { jp: "この料理はおいしくて、安いです。", r: "kono ryouri wa oishikute, yasui desu." },
            { jp: "この料理はおいしいで、安いです。", r: "kono ryouri wa oishii de, yasui desu." },
            { jp: "この料理はおいしく、安いじゃない。", r: "kono ryouri wa oishiku, yasui ja nai." },
            { jp: "この料理はおいしいな安いです。", r: "kono ryouri wa oishii na yasui desu." }
          ],
          explain: "Tính từ い khi nối ý dùng dạng ～くて (おいしい → おいしくて)."
        }
      ]
    },
    // N5 Bài 09: Sở thích, hiểu biết và lý do
    {
      match: [
        { jp: "音楽が好きです。", r: "ongaku ga suki desu.", vi: "Thích âm nhạc." },
        { jp: "漢字がわかります。", r: "kanji ga wakarimasu.", vi: "Hiểu chữ Kanji." },
        { jp: "用事がありますから。", r: "youji ga arimasu kara.", vi: "Vì tôi có việc bận." },
        { jp: "どうしてですか。", r: "doushite desu ka.", vi: "Tại sao vậy?" }
      ],
      questions: [
        {
          type: "cloze",
          before: "わたしは日本の料理", after: "好きです。",
          rBefore: "watashi wa Nihon no ryouri", rAfter: "suki desu.",
          vi: "Tôi thích món ăn Nhật.",
          answer: "が",
          options: [
            { jp: "が", r: "ga" },
            { jp: "を", r: "o" },
            { jp: "で", r: "de" },
            { jp: "へ", r: "e" }
          ],
          explain: "好き (thích), きらい (ghét), わかります (hiểu) đi với trợ từ が."
        },
        {
          type: "cloze",
          before: "時間がありません", after: "、タクシーで行きます。",
          rBefore: "jikan ga arimasen", rAfter: ", takushii de ikimasu.",
          vi: "Vì không có thời gian nên tôi đi bằng taxi.",
          answer: "から",
          options: [
            { jp: "から", r: "kara" },
            { jp: "まで", r: "made" },
            { jp: "どうして", r: "doushite" },
            { jp: "より", r: "yori" }
          ],
          explain: "から đặt sau mệnh đề nguyên nhân để nối với kết quả."
        },
        {
          type: "order",
          vi: "Tôi hiểu một chút chữ Kanji.",
          chunks: [
            { jp: "漢字が", r: "kanji ga" },
            { jp: "少し", r: "sukoshi" },
            { jp: "わかります。", r: "wakarimasu." }
          ],
          explain: "Phó từ chỉ mức độ 少し (một chút) đặt trước động từ わかります."
        }
      ]
    },
    // N5 Bài 10: Có và ở đâu
    {
      match: [
        { jp: "本があります。", r: "hon ga arimasu.", vi: "Có quyển sách." },
        { jp: "学生がいます。", r: "gakusei ga imasu.", vi: "Có học sinh." },
        { jp: "机の上", r: "tsukue no ue", vi: "Trên bàn" },
        { jp: "犬や猫", r: "inu ya neko", vi: "Chó, mèo (v.v.)" }
      ],
      questions: [
        {
          type: "cloze",
          before: "教室に学生が三人", after: "。",
          rBefore: "kyoushitsu ni gakusei ga sannin", rAfter: ".",
          vi: "Có ba học sinh trong lớp học.",
          answer: "います",
          options: [
            { jp: "います", r: "imasu" },
            { jp: "あります", r: "arimasu" },
            { jp: "します", r: "shimasu" },
            { jp: "きます", r: "kimasu" }
          ],
          explain: "Dùng います cho người và động vật; あります dùng cho đồ vật, cây cối."
        },
        {
          type: "cloze",
          before: "机の上", after: "本があります。",
          rBefore: "tsukue no ue", rAfter: "hon ga arimasu.",
          vi: "Có quyển sách ở trên bàn.",
          answer: "に",
          options: [
            { jp: "に", r: "ni" },
            { jp: "を", r: "o" },
            { jp: "で", r: "de" },
            { jp: "へ", r: "e" }
          ],
          explain: "Với あります / います, địa điểm tồn tại luôn đi với trợ từ に."
        },
        {
          type: "order",
          vi: "Có hai con chó ở trong vườn.",
          chunks: [
            { jp: "庭に", r: "niwa ni" },
            { jp: "犬が", r: "inu ga" },
            { jp: "二匹います。", r: "nihiki imasu." }
          ],
          explain: "Nơi chốn に + con vật が + số lượng + います."
        }
      ]
    },
    // N5 Bài 11: Số lượng và tần suất
    {
      match: [
        { jp: "りんごを三つ", r: "ringo o mittsu", vi: "Ba quả táo" },
        { jp: "一週間に二回", r: "isshuukan ni nikai", vi: "Hai lần một tuần" },
        { jp: "三十分", r: "sanjuppun", vi: "30 phút" },
        { jp: "いくつありますか。", r: "ikutsu arimasu ka.", vi: "Có bao nhiêu cái?" }
      ],
      questions: [
        {
          type: "cloze",
          before: "一週間", after: "二回泳ぎます。",
          rBefore: "isshuukan", rAfter: "nikai oyogimasu.",
          vi: "Tôi bơi hai lần mỗi tuần.",
          answer: "に",
          options: [
            { jp: "に", r: "ni" },
            { jp: "で", r: "de" },
            { jp: "を", r: "o" },
            { jp: "と", r: "to" }
          ],
          explain: "Khoảng thời gian + に + số lần diễn tả tần suất."
        },
        {
          type: "cloze",
          before: "りんごを", after: "買いました。",
          rBefore: "ringo o", rAfter: "kaimashita.",
          vi: "Tôi đã mua ba quả táo.",
          answer: "三つ",
          options: [
            { jp: "三つ", r: "mittsu" },
            { jp: "三人", r: "sannin" },
            { jp: "三回", r: "sankai" },
            { jp: "三枚", r: "sanmai" }
          ],
          explain: "Đồ vật tròn nhỏ đếm bằng ～つ: ひとつ, ふたつ, みっつ (三つ)."
        },
        {
          type: "order",
          vi: "Mỗi tối tôi học tiếng Nhật 30 phút.",
          chunks: [
            { jp: "毎晩", r: "maiban" },
            { jp: "三十分", r: "sanjuppun" },
            { jp: "日本語を勉強します。", r: "Nihongo o benkyou shimasu." }
          ],
          explain: "Khoảng thời lượng (三十分) đứng trước động từ và không cần に."
        }
      ]
    },
    // N5 Bài 12: Quá khứ và so sánh
    {
      match: [
        { jp: "寒かったです。", r: "samukatta desu.", vi: "Trời đã lạnh." },
        { jp: "簡単でした。", r: "kantan deshita.", vi: "Đã đơn giản." },
        { jp: "バスより速いです。", r: "basu yori hayai desu.", vi: "Nhanh hơn xe buýt." },
        { jp: "の中で一番", r: "no naka de ichiban", vi: "Nhất trong số..." }
      ],
      questions: [
        {
          type: "cloze",
          before: "きのうは", after: "です。",
          rBefore: "kinou wa", rAfter: "desu.",
          vi: "Hôm qua trời đã lạnh.",
          answer: "寒かった",
          options: [
            { jp: "寒かった", r: "samukatta" },
            { jp: "寒いかった", r: "samuikatta" },
            { jp: "寒いでした", r: "samui deshita" },
            { jp: "寒くない", r: "samukunai" }
          ],
          explain: "Tính từ い ở quá khứ: bỏ い thêm かった (寒い → 寒かった)."
        },
        {
          type: "cloze",
          before: "電車はバス", after: "速いです。",
          rBefore: "densha wa basu", rAfter: "hayai desu.",
          vi: "Tàu điện nhanh hơn xe buýt.",
          answer: "より",
          options: [
            { jp: "より", r: "yori" },
            { jp: "から", r: "kara" },
            { jp: "一番", r: "ichiban" },
            { jp: "どちら", r: "dochira" }
          ],
          explain: "A は B より tính từ: A có tính chất đó hơn B."
        },
        {
          type: "order",
          vi: "Trong mùa, mùa thu là đẹp nhất.",
          chunks: [
            { jp: "季節の中で", r: "kisetsu no naka de" },
            { jp: "秋が", r: "aki ga" },
            { jp: "一番きれいです。", r: "ichiban kirei desu." }
          ],
          explain: "Nhóm の中で + đối tượng が + 一番 + tính từ."
        }
      ]
    },
    // N5 Bài 13: Mong muốn và dự định đi đâu
    {
      match: [
        { jp: "自転車がほしいです。", r: "jitensha ga hoshii desu.", vi: "Muốn có xe đạp." },
        { jp: "泳ぎたいです。", r: "oyogitai desu.", vi: "Muốn bơi." },
        { jp: "本を買いに行きます。", r: "hon o kai ni ikimasu.", vi: "Đi mua sách." },
        { jp: "何がほしいですか。", r: "nani ga hoshii desu ka.", vi: "Bạn muốn gì?" }
      ],
      questions: [
        {
          type: "cloze",
          before: "新しい自転車", after: "ほしいです。",
          rBefore: "atarashii jitensha", rAfter: "hoshii desu.",
          vi: "Tôi muốn có một chiếc xe đạp mới.",
          answer: "が",
          options: [
            { jp: "が", r: "ga" },
            { jp: "を", r: "o" },
            { jp: "に", r: "ni" },
            { jp: "で", r: "de" }
          ],
          explain: "Danh từ + が + ほしいです dùng để nói muốn sở hữu vật gì."
        },
        {
          type: "cloze",
          before: "本を買い", after: "店へ行きます。",
          rBefore: "hon o kai", rAfter: "mise e ikimasu.",
          vi: "Tôi đến cửa hàng để mua sách.",
          answer: "に",
          options: [
            { jp: "に", r: "ni" },
            { jp: "を", r: "o" },
            { jp: "で", r: "de" },
            { jp: "から", r: "kara" }
          ],
          explain: "Vます-stem + に + 行きます / 来ます nghĩa là đi/đến để làm gì."
        },
        {
          type: "order",
          vi: "Cuối tuần tôi muốn bơi ở biển.",
          chunks: [
            { jp: "週末に", r: "shuumatsu ni" },
            { jp: "海で", r: "umi de" },
            { jp: "泳ぎたいです。", r: "oyogitai desu." }
          ],
          explain: "Gốc động từ (泳ぎ) + たいです diễn tả mong muốn làm gì."
        }
      ]
    },
    // N5 Bài 14: Thể て: yêu cầu và hành động đang diễn ra
    {
      match: [
        { jp: "書いてください。", r: "kaite kudasai.", vi: "Xin hãy viết." },
        { jp: "テレビを見ています。", r: "terebi o mite imasu.", vi: "Đang xem ti vi." },
        { jp: "持ちましょうか。", r: "mochimashou ka.", vi: "Để tôi xách giúp nhé?" },
        { jp: "待ってください。", r: "matte kudasai.", vi: "Xin hãy đợi một chút." }
      ],
      questions: [
        {
          type: "cloze",
          before: "ここに名前を", after: "ください。",
          rBefore: "koko ni namae o", rAfter: "kudasai.",
          vi: "Xin hãy viết tên vào đây.",
          answer: "書いて",
          options: [
            { jp: "書いて", r: "kaite" },
            { jp: "書きます", r: "kakimasu" },
            { jp: "書いた", r: "kaita" },
            { jp: "書く", r: "kaku" }
          ],
          explain: "Vて + ください dùng để yêu cầu hoặc nhờ ai làm gì một cách lịch sự."
        },
        {
          type: "cloze",
          before: "妹は今テレビを", after: "います。",
          rBefore: "imouto wa ima terebi o", rAfter: "imasu.",
          vi: "Em gái tôi hiện đang xem ti vi.",
          answer: "見て",
          options: [
            { jp: "見て", r: "mite" },
            { jp: "見ます", r: "mimasu" },
            { jp: "見た", r: "mita" },
            { jp: "見ない", r: "minai" }
          ],
          explain: "Vています diễn tả hành động đang diễn ra ngay tại thời điểm nói."
        },
        {
          type: "order",
          vi: "Để tôi xách hành lý giúp nhé?",
          chunks: [
            { jp: "荷物を", r: "nimotsu o" },
            { jp: "持ち", r: "mochi" },
            { jp: "ましょうか。", r: "mashou ka." }
          ],
          explain: "Vましょうか dùng để đề nghị làm giúp ai đó."
        }
      ]
    },
    // N5 Bài 15: Xin phép và cấm đoán
    {
      match: [
        { jp: "撮ってもいいですか。", r: "totte mo ii desu ka.", vi: "Chụp ảnh được không?" },
        { jp: "入ってはいけません。", r: "haitte wa ikemasen.", vi: "Không được vào." },
        { jp: "東京に住んでいます。", r: "Toukyou ni sunde imasu.", vi: "Đang sống ở Tokyo." },
        { jp: "靴を脱ぎます。", r: "kutsu o nugimasu.", vi: "Cởi giày." }
      ],
      questions: [
        {
          type: "cloze",
          before: "ここで写真を", after: "いいですか。",
          rBefore: "koko de shashin o", rAfter: "ii desu ka.",
          vi: "Tôi chụp ảnh ở đây được không?",
          answer: "撮っても",
          options: [
            { jp: "撮っても", r: "totte mo" },
            { jp: "撮っては", r: "totte wa" },
            { jp: "撮るも", r: "toru mo" },
            { jp: "撮ったも", r: "totta mo" }
          ],
          explain: "Vてもいいですか dùng để xin phép 'làm... có được không?'."
        },
        {
          type: "cloze",
          before: "この部屋に入って", after: "。",
          rBefore: "kono heya ni haitte", rAfter: ".",
          vi: "Không được phép vào căn phòng này.",
          answer: "はいけません",
          options: [
            { jp: "はいけません", r: "wa ikemasen" },
            { jp: "もいいです", r: "mo ii desu" },
            { jp: "ください", r: "kudasai" },
            { jp: "います", r: "imasu" }
          ],
          explain: "Vてはいけません diễn tả sự cấm đoán 'không được phép làm'."
        },
        {
          type: "order",
          vi: "Ở đây có thể cởi giày.",
          chunks: [
            { jp: "ここで", r: "koko de" },
            { jp: "靴を", r: "kutsu o" },
            { jp: "脱いでもいいです。", r: "nuide mo ii desu." }
          ],
          explain: "Thể て của 脱ぎます là 脱いで, ghép với もいいです thành 'có thể cởi'."
        }
      ]
    },
    // N5 Bài 16: Nối hành động và tính chất
    {
      match: [
        { jp: "起きて、浴びます。", r: "okite, abimasu.", vi: "Thức dậy rồi tắm." },
        { jp: "安くて、おいしい", r: "yasukute, oishii", vi: "Rẻ và ngon" },
        { jp: "きれいで、静か", r: "kirei de, shizuka", vi: "Đẹp và yên tĩnh" },
        { jp: "どうやって行きますか。", r: "douyatte ikimasu ka.", vi: "Đi bằng cách nào?" }
      ],
      questions: [
        {
          type: "cloze",
          before: "朝", after: "、シャワーを浴びます。",
          rBefore: "asa", rAfter: ", shawaa o abimasu.",
          vi: "Buổi sáng tôi thức dậy rồi tắm vòi sen.",
          answer: "起きて",
          options: [
            { jp: "起きて", r: "okite" },
            { jp: "起きます", r: "okimasu" },
            { jp: "起きる", r: "okiru" },
            { jp: "起きない", r: "okinai" }
          ],
          explain: "Dùng thể て (起きて) để nối các hành động xảy ra theo trình tự."
        },
        {
          type: "cloze",
          before: "この店は", after: "、おいしいです。",
          rBefore: "kono mise wa", rAfter: ", oishii desu.",
          vi: "Quán này rẻ và ngon.",
          answer: "安くて",
          options: [
            { jp: "安くて", r: "yasukute" },
            { jp: "安い", r: "yasui" },
            { jp: "安いで", r: "yasui de" },
            { jp: "安かった", r: "yasukatta" }
          ],
          explain: "Tính từ い nối với ý tiếp theo bằng ～くて (安い → 安くて)."
        },
        {
          type: "order",
          vi: "Tôi mở cửa sổ rồi dọn phòng.",
          chunks: [
            { jp: "窓を", r: "mado o" },
            { jp: "開けて、", r: "akete," },
            { jp: "部屋を掃除します。", r: "heya o souji shimasu." }
          ],
          explain: "Mở cửa sổ (開けて) rồi dọn phòng (掃除します)."
        }
      ]
    },
    // N5 Bài 17: Thể ない: không làm và nghĩa vụ
    {
      match: [
        { jp: "泳がないでください。", r: "oyoganaide kudasai.", vi: "Xin đừng bơi." },
        { jp: "飲まなければなりません。", r: "nomanakereba narimasen.", vi: "Phải uống." },
        { jp: "行かなくてもいいです。", r: "ikanakute mo ii desu.", vi: "Không cần đi cũng được." },
        { jp: "早く寝ます。", r: "hayaku nemasu.", vi: "Ngủ sớm." }
      ],
      questions: [
        {
          type: "cloze",
          before: "ここで", after: "ください。",
          rBefore: "koko de", rAfter: "kudasai.",
          vi: "Xin đừng bơi ở đây.",
          answer: "泳がないで",
          options: [
            { jp: "泳がないで", r: "oyoganaide" },
            { jp: "泳いで", r: "oyoide" },
            { jp: "泳がない", r: "oyoganai" },
            { jp: "泳ぎません", r: "oyogimasen" }
          ],
          explain: "Vないでください mang nghĩa yêu cầu 'xin đừng làm...'."
        },
        {
          type: "cloze",
          before: "毎日薬を", after: "。",
          rBefore: "mainichi kusuri o", rAfter: ".",
          vi: "Tôi phải uống thuốc mỗi ngày.",
          answer: "飲まなければなりません",
          options: [
            { jp: "飲まなければなりません", r: "nomanakereba narimasen" },
            { jp: "飲まなくてもいいです", r: "nomanakute mo ii desu" },
            { jp: "飲まないでください", r: "nomanaide kudasai" },
            { jp: "飲んでもいいです", r: "nonde mo ii desu" }
          ],
          explain: "Vなければなりません diễn tả nghĩa vụ bắt buộc 'phải làm'."
        },
        {
          type: "order",
          vi: "Ngày mai không cần phải đến trường cũng được.",
          chunks: [
            { jp: "あしたは", r: "ashita wa" },
            { jp: "学校へ", r: "gakkou e" },
            { jp: "行かなくてもいいです。", r: "ikanakute mo ii desu." }
          ],
          explain: "Vなくてもいいです mang nghĩa 'không cần làm cũng được'."
        }
      ]
    },
    // N5 Bài 18: Thể từ điển: khả năng và sở thích
    {
      match: [
        { jp: "読むことができます。", r: "yomu koto ga dekimasu.", vi: "Có thể đọc." },
        { jp: "趣味は映画を見ることです。", r: "shumi wa eiga o miru koto desu.", vi: "Sở thích là xem phim." },
        { jp: "寝る前に", r: "neru mae ni", vi: "Trước khi ngủ" },
        { jp: "写真を撮ること", r: "shashin o toru koto", vi: "Việc chụp ảnh" }
      ],
      questions: [
        {
          type: "cloze",
          before: "妹は漢字を", after: "ことができます。",
          rBefore: "imouto wa kanji o", rAfter: "koto ga dekimasu.",
          vi: "Em gái tôi có thể đọc chữ Kanji.",
          answer: "読む",
          options: [
            { jp: "読む", r: "yomu" },
            { jp: "読みます", r: "yomimasu" },
            { jp: "読んで", r: "yonde" },
            { jp: "読んだ", r: "yonda" }
          ],
          explain: "Trước ことができます phải dùng động từ thể từ điển (Vる)."
        },
        {
          type: "cloze",
          before: "寝る", after: "歯を磨きます。",
          rBefore: "neru", rAfter: "ha o migakimasu.",
          vi: "Tôi đánh răng trước khi ngủ.",
          answer: "前に",
          options: [
            { jp: "前に", r: "mae ni" },
            { jp: "あとで", r: "ato de" },
            { jp: "ながら", r: "nagara" },
            { jp: "とき", r: "toki" }
          ],
          explain: "Vる + 前に diễn tả 'trước khi làm việc gì đó'."
        },
        {
          type: "order",
          vi: "Sở thích của tôi là chụp ảnh.",
          chunks: [
            { jp: "わたしの趣味は", r: "watashi no shumi wa" },
            { jp: "写真を", r: "shashin o" },
            { jp: "撮ることです。", r: "toru koto desu." }
          ],
          explain: "Nói sở thích: 趣味は + Vる + ことです."
        }
      ]
    },
    // N5 Bài 19: Thể た: trải nghiệm và thay đổi
    {
      match: [
        { jp: "登ったことがあります。", r: "nobotta koto ga arimasu.", vi: "Đã từng leo núi." },
        { jp: "読んだり、聞いたりします。", r: "yondari, kiitari shimasu.", vi: "Đọc, nghe v.v." },
        { jp: "暖かくなりました。", r: "atakaku narimashita.", vi: "Đã trở nên ấm áp." },
        { jp: "元気になりました。", r: "genki ni narimashita.", vi: "Đã khỏe lên." }
      ],
      questions: [
        {
          type: "cloze",
          before: "富士山に", after: "ことがあります。",
          rBefore: "Fujisan ni", rAfter: "koto ga arimasu.",
          vi: "Tôi đã từng leo núi Phú Sĩ.",
          answer: "登った",
          options: [
            { jp: "登った", r: "nobotta" },
            { jp: "登る", r: "noboru" },
            { jp: "登って", r: "nobotte" },
            { jp: "登り", r: "nobori" }
          ],
          explain: "Kinh nghiệm đã từng trải qua dùng thể た + ことがあります."
        },
        {
          type: "cloze",
          before: "最近、", after: "なりました。",
          rBefore: "saikin,", rAfter: "narimashita.",
          vi: "Gần đây trời đã ấm lên.",
          answer: "暖かく",
          options: [
            { jp: "暖かく", r: "atatakaku" },
            { jp: "暖かい", r: "atatakai" },
            { jp: "暖かに", r: "atataka ni" },
            { jp: "暖かくて", r: "atatakakute" }
          ],
          explain: "Tính từ い đi với なります đổi đuôi い thành く (暖かい → 暖かく)."
        },
        {
          type: "order",
          vi: "Ngày nghỉ tôi đọc sách và nghe nhạc.",
          chunks: [
            { jp: "休みの日は", r: "yasumi no hi wa" },
            { jp: "本を読んだり、", r: "hon o yondari," },
            { jp: "音楽を聞いたりします。", r: "ongaku o kiitari shimasu." }
          ],
          explain: "Vたり Vたりします liệt kê các hành động tiêu biểu."
        }
      ]
    },
    // N5 Bài 20: Thể thông thường
    {
      match: [
        { jp: "学校へ行かない。", r: "gakkou e ikanai.", vi: "Không đi học (thân mật)." },
        { jp: "おもしろかった。", r: "omoshirokatta.", vi: "Đã thú vị (thân mật)." },
        { jp: "どこにも行かなかった。", r: "doko ni mo ikanakatta.", vi: "Đã không đi đâu cả." },
        { jp: "あしたは休みだ。", r: "ashita wa yasumi da.", vi: "Ngày mai nghỉ (thân mật)." }
      ],
      questions: [
        {
          type: "cloze",
          before: "今日は学校へ", after: "。",
          rBefore: "kyou wa gakkou e", rAfter: ".",
          vi: "Hôm nay tôi không đi học (nói thân mật).",
          answer: "行かない",
          options: [
            { jp: "行かない", r: "ikanai" },
            { jp: "行きません", r: "ikimasen" },
            { jp: "行かなくて", r: "ikanakute" },
            { jp: "行った", r: "itta" }
          ],
          explain: "Dạng thông thường phủ định của 行きます là 行かない."
        },
        {
          type: "mcq",
          prompt: "この映画はおもしろかった。",
          promptR: "kono eiga wa omoshirokatta.",
          promptVi: "Chọn dạng thông thường quá khứ của '食べません' (đã không ăn):",
          answer: "食べなかった。",
          options: [
            { jp: "食べなかった。", r: "tabenakatta." },
            { jp: "食べない。", r: "tabenai." },
            { jp: "食べた。", r: "tabeta." },
            { jp: "食べませんでした。", r: "tabemasen deshita." }
          ],
          explain: "Đuôi ない đổi thành なかった để thành quá khứ phủ định thông thường."
        },
        {
          type: "order",
          vi: "Chủ nhật tôi đã không đi đâu cả.",
          chunks: [
            { jp: "日曜日は", r: "nichiyoubi wa" },
            { jp: "どこにも", r: "doko ni mo" },
            { jp: "行かなかった。", r: "ikanakatta." }
          ],
          explain: "Từ nghi vấn + も + động từ phủ định mang nghĩa 'không... nào cả'."
        }
      ]
    },
    // N5 Bài 21: Nêu ý kiến và trích dẫn
    {
      match: [
        { jp: "雨が降ると思います。", r: "ame ga furu to omoimasu.", vi: "Nghĩ rằng trời sẽ mưa." },
        { jp: "休むと言いました。", r: "yasumu to iimashita.", vi: "Nói rằng sẽ nghỉ." },
        { jp: "安いと思います。", r: "yasui to omoimasu.", vi: "Nghĩ là rẻ." },
        { jp: "寒いでしょう。", r: "samui deshou.", vi: "Chắc là lạnh nhỉ." }
      ],
      questions: [
        {
          type: "cloze",
          before: "明日は雨が", after: "と思います。",
          rBefore: "ashita wa ame ga", rAfter: "to omoimasu.",
          vi: "Tôi nghĩ ngày mai trời sẽ mưa.",
          answer: "降る",
          options: [
            { jp: "降る", r: "furu" },
            { jp: "降ります", r: "furimasu" },
            { jp: "降って", r: "futte" },
            { jp: "降り", r: "furi" }
          ],
          explain: "Trước と思います / と言います phải dùng thể thông thường (降る)."
        },
        {
          type: "cloze",
          before: "田中さんは休む", after: "言いました。",
          rBefore: "Tanaka-san wa yasumu", rAfter: "iimashita.",
          vi: "Anh Tanaka nói rằng sẽ nghỉ.",
          answer: "と",
          options: [
            { jp: "と", r: "to" },
            { jp: "を", r: "o" },
            { jp: "に", r: "ni" },
            { jp: "が", r: "ga" }
          ],
          explain: "Trợ từ と nối nội dung trích dẫn hoặc suy nghĩ với động từ 思います / 言います."
        },
        {
          type: "order",
          vi: "Tôi nghĩ cửa hàng này rẻ.",
          chunks: [
            { jp: "この店は", r: "kono mise wa" },
            { jp: "安い", r: "yasui" },
            { jp: "と思います。", r: "to omoimasu." }
          ],
          explain: "Tính từ い giữ nguyên trước と思います."
        }
      ]
    },
    // N5 Bài 22: Bổ nghĩa danh từ bằng mệnh đề
    {
      match: [
        { jp: "母が作ったケーキ", r: "haha ga tsukutta keeki", vi: "Chiếc bánh mẹ làm" },
        { jp: "日本で買った時計", r: "Nihon de katta tokei", vi: "Đồng hồ mua ở Nhật" },
        { jp: "眼鏡をかけている人", r: "megane o kakete iru hito", vi: "Người đang đeo kính" },
        { jp: "明日行く店", r: "ashita iku mise", vi: "Cửa hàng sẽ đi ngày mai" }
      ],
      questions: [
        {
          type: "cloze",
          before: "これは母が", after: "ケーキです。",
          rBefore: "kore wa haha ga", rAfter: "keeki desu.",
          vi: "Đây là chiếc bánh mẹ tôi đã làm.",
          answer: "作った",
          options: [
            { jp: "作った", r: "tsukutta" },
            { jp: "作りました", r: "tsukurimashita" },
            { jp: "作って", r: "tsukutte" },
            { jp: "作り", r: "tsukuri" }
          ],
          explain: "Mệnh đề bổ nghĩa trước danh từ phải dùng thể thông thường (không dùng ます/です)."
        },
        {
          type: "cloze",
          before: "日本で買った", after: "を使っています。",
          rBefore: "Nihon de katta", rAfter: "o tsukatte imasu.",
          vi: "Tôi đang dùng chiếc đồng hồ đã mua ở Nhật.",
          answer: "時計",
          options: [
            { jp: "時計", r: "tokei" },
            { jp: "写真", r: "shashin" },
            { jp: "料理", r: "ryouri" },
            { jp: "傘", r: "kasa" }
          ],
          explain: "Cụm 日本で買った (đã mua ở Nhật) đứng ngay trước danh từ 時計 (đồng hồ)."
        },
        {
          type: "order",
          vi: "Tôi đã ăn chiếc bánh mẹ làm.",
          chunks: [
            { jp: "母が作った", r: "haha ga tsukutta" },
            { jp: "ケーキを", r: "keeki o" },
            { jp: "食べました。", r: "tabemashita." }
          ],
          explain: "Chủ ngữ trong mệnh đề bổ nghĩa dùng trợ từ が (母が作った)."
        }
      ]
    },
    // N5 Bài 23: Nói “khi” và quy luật tự nhiên
    {
      match: [
        { jp: "日本へ行ったとき", r: "Nihon e itta toki", vi: "Khi đã đến Nhật" },
        { jp: "ボタンを押すと", r: "botan o osu to", vi: "Hễ nhấn nút thì" },
        { jp: "家を出るとき", r: "ie o deru toki", vi: "Khi sắp ra khỏi nhà" },
        { jp: "ドアが開きます。", r: "doa ga akimasu.", vi: "Cửa mở ra." }
      ],
      questions: [
        {
          type: "cloze",
          before: "このボタンを押す", after: "、ドアが開きます。",
          rBefore: "kono botan o osu", rAfter: ", doa ga akimasu.",
          vi: "Nếu nhấn nút này thì cửa tự động mở.",
          answer: "と",
          options: [
            { jp: "と", r: "to" },
            { jp: "から", r: "kara" },
            { jp: "ので", r: "node" },
            { jp: "が", r: "ga" }
          ],
          explain: "Vる + と diễn tả kết quả tự nhiên hoặc thao tác máy móc lặp lại."
        },
        {
          type: "cloze",
          before: "家を", after: "とき、電気を消します。",
          rBefore: "ie o", rAfter: "toki, denki o keshimasu.",
          vi: "Khi sắp ra khỏi nhà, tôi tắt điện.",
          answer: "出る",
          options: [
            { jp: "出る", r: "deru" },
            { jp: "出て", r: "dete" },
            { jp: "出ます", r: "demasu" },
            { jp: "出ない", r: "denai" }
          ],
          explain: "Vる + とき chỉ thời điểm trước khi hoặc lúc sắp thực hiện hành động."
        },
        {
          type: "order",
          vi: "Khi đến Nhật, tôi đã ăn sushi.",
          chunks: [
            { jp: "日本へ行ったとき、", r: "Nihon e itta toki," },
            { jp: "すしを", r: "sushi o" },
            { jp: "食べました。", r: "tabemashita." }
          ],
          explain: "Thể た + とき diễn tả sau khi đã đến Nhật rồi làm việc khác."
        }
      ]
    },
    // N5 Bài 24: Cho và nhận hành động
    {
      match: [
        { jp: "手伝ってくれました。", r: "tetsudatte kuremashita.", vi: "Bạn đã giúp tôi." },
        { jp: "教えてあげます。", r: "oshiete agemasu.", vi: "Tôi dạy cho (ai đó)." },
        { jp: "直してもらいました。", r: "naoshite moraimashita.", vi: "Tôi được sửa giúp." },
        { jp: "傘を貸してくれました。", r: "kasa o kashite kuremashita.", vi: "Đã cho tôi mượn ô." }
      ],
      questions: [
        {
          type: "cloze",
          before: "友だちが宿題を手伝って", after: "。",
          rBefore: "tomodachi ga shukudai o tetsudatte", rAfter: ".",
          vi: "Bạn đã giúp tôi làm bài tập.",
          answer: "くれました",
          options: [
            { jp: "くれました", r: "kuremashita" },
            { jp: "あげました", r: "agemashita" },
            { jp: "もらいました", r: "moraimashita" },
            { jp: "しました", r: "shimashita" }
          ],
          explain: "Người khác làm giúp cho mình (chủ ngữ là người giúp) dùng ～てくれます."
        },
        {
          type: "cloze",
          before: "わたしは妹に日本語を教えて", after: "。",
          rBefore: "watashi wa imouto ni Nihongo o oshiete", rAfter: ".",
          vi: "Tôi dạy tiếng Nhật cho em gái.",
          answer: "あげます",
          options: [
            { jp: "あげます", r: "agemasu" },
            { jp: "くれます", r: "kuremasu" },
            { jp: "もらいます", r: "moraimasu" },
            { jp: "います", r: "imasu" }
          ],
          explain: "Mình làm giúp cho người khác dùng ～てあげます."
        },
        {
          type: "order",
          vi: "Anh trai đã cho tôi mượn ô.",
          chunks: [
            { jp: "兄が", r: "ani ga" },
            { jp: "わたしに傘を", r: "watashi ni kasa o" },
            { jp: "貸してくれました。", r: "kashite kuremashita." }
          ],
          explain: "Người cho mượn (兄) đi với が, nhận về phía わたし nên dùng くれました."
        }
      ]
    },
    // N5 Bài 25: Điều kiện “nếu” và “dù”
    {
      match: [
        { jp: "時間があったら", r: "jikan ga attara", vi: "Nếu có thời gian" },
        { jp: "雨が降っても", r: "ame ga futte mo", vi: "Dù trời có mưa" },
        { jp: "忙しくても", r: "isogashikute mo", vi: "Dù bận rộn" },
        { jp: "出かけます。", r: "dekakemasu.", vi: "Tôi vẫn ra ngoài." }
      ],
      questions: [
        {
          type: "cloze",
          before: "時間が", after: "、映画を見ます。",
          rBefore: "jikan ga", rAfter: ", eiga o mimasu.",
          vi: "Nếu có thời gian, tôi sẽ xem phim.",
          answer: "あったら",
          options: [
            { jp: "あったら", r: "attara" },
            { jp: "あっても", r: "atte mo" },
            { jp: "あると", r: "aru to" },
            { jp: "あった", r: "atta" }
          ],
          explain: "Thể た + ら (あった + ら) diễn tả giả định 'nếu/khi...'."
        },
        {
          type: "cloze",
          before: "雨が", after: "、出かけます。",
          rBefore: "ame ga", rAfter: ", dekakemasu.",
          vi: "Dù trời mưa, tôi vẫn ra ngoài.",
          answer: "降っても",
          options: [
            { jp: "降っても", r: "futte mo" },
            { jp: "降ったら", r: "futtara" },
            { jp: "降ると", r: "furu to" },
            { jp: "降って", r: "futte" }
          ],
          explain: "Vても diễn tả tình huống nghịch lý 'dù... vẫn...'."
        },
        {
          type: "order",
          vi: "Dù bận, tôi vẫn học tiếng Nhật mỗi ngày.",
          chunks: [
            { jp: "忙しくても、", r: "isogashikute mo," },
            { jp: "毎日", r: "mainichi" },
            { jp: "日本語を勉強します。", r: "Nihongo o benkyou shimasu." }
          ],
          explain: "Tính từ い đổi い → くても (忙しい → 忙しくても: dù bận)."
        }
      ]
    }
  ],

  N4: [
    // N4 Bài 26: Giải thích tình huống và nhờ giúp đỡ
    {
      match: [
        { jp: "電車が止まったんです。", r: "densha ga tomatta n desu.", vi: "Tại vì tàu bị dừng ạ." },
        { jp: "教えていただけませんか。", r: "oshiete itadakemasen ka.", vi: "Anh/chị chỉ giúp tôi được không?" },
        { jp: "どうしたらいいですか。", r: "dou shitara ii desu ka.", vi: "Tôi nên làm thế nào?" },
        { jp: "遅れた理由", r: "okureta riyuu", vi: "Lý do bị muộn" }
      ],
      questions: [
        {
          type: "cloze",
          before: "どうして遅れた", after: "。",
          rBefore: "doushite okureta", rAfter: ".",
          vi: "Sao bạn lại đến muộn vậy?",
          answer: "んですか",
          options: [
            { jp: "んですか", r: "n desu ka" },
            { jp: "でしょうか", r: "deshou ka" },
            { jp: "ますか", r: "masu ka" },
            { jp: "ですか", r: "desu ka" }
          ],
          explain: "んですか dùng khi muốn hỏi thêm giải thích, bối cảnh từ người nghe."
        },
        {
          type: "cloze",
          before: "書き方を教えて", after: "。",
          rBefore: "kakikata o oshiete", rAfter: ".",
          vi: "Anh/chị có thể chỉ giúp tôi cách viết không ạ?",
          answer: "いただけませんか",
          options: [
            { jp: "いただけませんか", r: "itadakemasen ka" },
            { jp: "あげませんか", r: "agemasen ka" },
            { jp: "くださいませんか", r: "kudasaimasen ka" },
            { jp: "いいですか", r: "ii desu ka" }
          ],
          explain: "Vていただけませんか là lời nhờ vả lịch sự hơn Vてください."
        },
        {
          type: "order",
          vi: "Tôi nên làm thế nào thì tốt ạ?",
          chunks: [
            { jp: "どう", r: "dou" },
            { jp: "したら", r: "shitara" },
            { jp: "いいですか。", r: "ii desu ka." }
          ],
          explain: "Từ để hỏi + Vたらいいですか dùng để xin lời khuyên."
        }
      ]
    },
    // N4 Bài 27: Khả năng và điều có thể nhìn thấy
    {
      match: [
        { jp: "海が見えます。", r: "umi ga miemasu.", vi: "Nhìn thấy biển." },
        { jp: "音が聞こえます。", r: "oto ga kikoemasu.", vi: "Nghe thấy âm thanh." },
        { jp: "料理ができます。", r: "ryouri ga dekimasu.", vi: "Có thể nấu ăn." },
        { jp: "漢字が読めます。", r: "kanji ga yomemasu.", vi: "Có thể đọc Kanji." }
      ],
      questions: [
        {
          type: "cloze",
          before: "この窓から海が", after: "。",
          rBefore: "kono mado kara umi ga", rAfter: ".",
          vi: "Từ cửa sổ này có thể nhìn thấy biển.",
          answer: "見えます",
          options: [
            { jp: "見えます", r: "miemasu" },
            { jp: "見られます", r: "miraremasu" },
            { jp: "見ます", r: "mimasu" },
            { jp: "聞こえます", r: "kikoemasu" }
          ],
          explain: "見えます chỉ cảnh vật tự nhiên lọt vào tầm mắt."
        },
        {
          type: "cloze",
          before: "妹は一人で料理が", after: "。",
          rBefore: "imouto wa hitori de ryouri ga", rAfter: ".",
          vi: "Em gái tôi có thể tự nấu ăn một mình.",
          answer: "できます",
          options: [
            { jp: "できます", r: "dekimasu" },
            { jp: "見えます", r: "miemasu" },
            { jp: "聞こえます", r: "kikoemasu" },
            { jp: "なります", r: "narimasu" }
          ],
          explain: "Danh từ が できます diễn tả khả năng thực hiện việc gì."
        },
        {
          type: "order",
          vi: "Có thể nghe thấy giọng nói của bạn.",
          chunks: [
            { jp: "あなたの", r: "anata no" },
            { jp: "声が", r: "koe ga" },
            { jp: "聞こえます。", r: "kikoemasu." }
          ],
          explain: "聞こえます đi với trợ từ が khi âm thanh tự nhiên vọng tới."
        }
      ]
    },
    // N4 Bài 28: Hành động đồng thời và liệt kê lý do
    {
      match: [
        { jp: "音楽を聞きながら", r: "ongaku o kikinagara", vi: "Vừa nghe nhạc vừa..." },
        { jp: "静かだし", r: "shizuka da shi", vi: "Vừa yên tĩnh lại vừa..." },
        { jp: "それに便利です。", r: "sore ni benri desu.", vi: "Hơn nữa còn tiện lợi." },
        { jp: "慣れてきました。", r: "narete kimashita.", vi: "Dần quen với..." }
      ],
      questions: [
        {
          type: "cloze",
          before: "音楽を", after: "宿題をします。",
          rBefore: "ongaku o", rAfter: "shukudai o shimasu.",
          vi: "Tôi vừa nghe nhạc vừa làm bài tập.",
          answer: "聞きながら",
          options: [
            { jp: "聞きながら", r: "kikinagara" },
            { jp: "聞いてから", r: "kiite kara" },
            { jp: "聞くまえに", r: "kiku mae ni" },
            { jp: "聞くし", r: "kiku shi" }
          ],
          explain: "Vます-stem + ながら diễn tả hai hành động xảy ra song song."
        },
        {
          type: "cloze",
          before: "この町は静かだ", after: "、交通も便利です。",
          rBefore: "kono machi wa shizuka da", rAfter: ", koutsuu mo benri desu.",
          vi: "Thị trấn này yên tĩnh, giao thông cũng tiện lợi.",
          answer: "し",
          options: [
            { jp: "し", r: "shi" },
            { jp: "ながら", r: "nagara" },
            { jp: "のに", r: "noni" },
            { jp: "より", r: "yori" }
          ],
          explain: "普通形 + し dùng để liệt kê các lý do hoặc đặc điểm."
        },
        {
          type: "order",
          vi: "Tôi vừa uống cà phê vừa đọc báo.",
          chunks: [
            { jp: "コーヒーを", r: "koohii o" },
            { jp: "飲みながら", r: "nominagara" },
            { jp: "新聞を読みます。", r: "shinbun o yomimasu." }
          ],
          explain: "Hành động phụ đặt với ながら, hành động chính đặt ở cuối câu."
        }
      ]
    },
    // N4 Bài 29: Tự động từ, tha động từ và việc lỡ hoàn tất
    {
      match: [
        { jp: "窓が開いています。", r: "mado ga aite imasu.", vi: "Cửa sổ đang mở." },
        { jp: "忘れてしまいました。", r: "wasurete shimaimashita.", vi: "Lỡ quên mất rồi." },
        { jp: "財布を落としました。", r: "saifu o otoshimashita.", vi: "Làm rơi ví." },
        { jp: "コップが壊れました。", r: "koppu ga kowaremashita.", vi: "Cái cốc bị vỡ." }
      ],
      questions: [
        {
          type: "cloze",
          before: "財布を", after: "。",
          rBefore: "saifu o", rAfter: ".",
          vi: "Tôi lỡ quên mất ví rồi.",
          answer: "忘れてしまいました",
          options: [
            { jp: "忘れてしまいました", r: "wasurete shimaimashita" },
            { jp: "忘れておきました", r: "wasurete okimashita" },
            { jp: "忘れてあります", r: "wasurete arimasu" },
            { jp: "忘れています", r: "wasurete imasu" }
          ],
          explain: "Vてしまいました thể hiện sự tiếc nuối khi lỡ làm hoặc việc đã hoàn tất hẳn."
        },
        {
          type: "cloze",
          before: "窓", after: "閉まっています。",
          rBefore: "mado", rAfter: "shimatte imasu.",
          vi: "Cửa sổ đang đóng.",
          answer: "が",
          options: [
            { jp: "が", r: "ga" },
            { jp: "を", r: "o" },
            { jp: "で", r: "de" },
            { jp: "と", r: "to" }
          ],
          explain: "Tự động từ diễn tả trạng thái (閉まっています) đi với trợ từ が."
        },
        {
          type: "mcq",
          prompt: "コップが壊れてしまいました。",
          promptR: "koppu ga kowarete shimaimashita.",
          promptVi: "Chọn câu đúng cho nghĩa 'Tôi đã mở cửa sổ' (tha động từ):",
          answer: "わたしは窓を開けました。",
          options: [
            { jp: "わたしは窓を開けました。", r: "watashi wa mado o akemashita." },
            { jp: "わたしは窓が開きました。", r: "watashi wa mado ga akimashita." },
            { jp: "窓を開いています。", r: "mado o aite imasu." },
            { jp: "窓が開けました。", r: "mado ga akemashita." }
          ],
          explain: "開ける (mở cái gì) là tha động từ đi với を; 開く (tự mở) là tự động từ đi với が."
        }
      ]
    },
    // N4 Bài 30: Trạng thái có sẵn và chuẩn bị trước
    {
      match: [
        { jp: "資料が置いてあります。", r: "shiryou ga oite arimasu.", vi: "Tài liệu đã được đặt sẵn." },
        { jp: "切符を買っておきます。", r: "kippu o katte okimasu.", vi: "Mua sẵn vé trước." },
        { jp: "予約しておきました。", r: "yoyaku shite okimashita.", vi: "Đã đặt trước rồi." },
        { jp: "名前が書いてあります。", r: "namae ga kaite arimasu.", vi: "Tên đã được viết sẵn." }
      ],
      questions: [
        {
          type: "cloze",
          before: "会議室に資料が", after: "。",
          rBefore: "kaigishitsu ni shiryou ga", rAfter: ".",
          vi: "Tài liệu đã được đặt sẵn trong phòng họp.",
          answer: "置いてあります",
          options: [
            { jp: "置いてあります", r: "oite arimasu" },
            { jp: "置いておきます", r: "oite okimasu" },
            { jp: "置いています", r: "oite imasu" },
            { jp: "置いてしまいました", r: "oite shimaimashita" }
          ],
          explain: "Vてあります mô tả kết quả trạng thái hiện có do ai đó đã làm trước."
        },
        {
          type: "cloze",
          before: "旅行の前に切符を買って", after: "。",
          rBefore: "ryokou no mae ni kippu o katte", rAfter: ".",
          vi: "Tôi sẽ mua sẵn vé trước chuyến du lịch.",
          answer: "おきます",
          options: [
            { jp: "おきます", r: "okimasu" },
            { jp: "あります", r: "arimasu" },
            { jp: "います", r: "imasu" },
            { jp: "しまいます", r: "shimaimasu" }
          ],
          explain: "Vておきます diễn tả việc làm chuẩn bị trước cho mục đích sau này."
        },
        {
          type: "order",
          vi: "Tôi đã đặt phòng khách sạn trước rồi.",
          chunks: [
            { jp: "ホテルを", r: "hoteru o" },
            { jp: "予約して", r: "yoyaku shite" },
            { jp: "おきました。", r: "okimashita." }
          ],
          explain: "Dùng ておきました khi việc chuẩn bị đã làm xong trước."
        }
      ]
    },
    // N4 Bài 31: Ý định và kế hoạch
    {
      match: [
        { jp: "留学しようと思っています。", r: "ryuugaku shiyou to omotte imasu.", vi: "Đang định du học." },
        { jp: "出かけるつもりです。", r: "dekakeru tsumori desu.", vi: "Dự định ra ngoài." },
        { jp: "出発の予定です。", r: "shuppatsu no yotei desu.", vi: "Theo lịch sẽ khởi hành." },
        { jp: "引っ越すことにしました。", r: "hikkosu koto ni shimashita.", vi: "Đã quyết định chuyển nhà." }
      ],
      questions: [
        {
          type: "cloze",
          before: "来年、日本へ留学", after: "と思っています。",
          rBefore: "rainen, Nihon e ryuugaku", rAfter: "to omotte imasu.",
          vi: "Năm sau tôi đang định đi du học Nhật.",
          answer: "しよう",
          options: [
            { jp: "しよう", r: "shiyou" },
            { jp: "する", r: "suru" },
            { jp: "して", r: "shite" },
            { jp: "した", r: "shita" }
          ],
          explain: "Thể ý hướng (しよう) + と思っています diễn tả dự định cá nhân ấp ủ từ trước."
        },
        {
          type: "cloze",
          before: "週末は友達と出かける", after: "です。",
          rBefore: "shuumatsu wa tomodachi to dekakeru", rAfter: "desu.",
          vi: "Cuối tuần tôi định ra ngoài với bạn.",
          answer: "つもり",
          options: [
            { jp: "つもり", r: "tsumori" },
            { jp: "予定", r: "yotei" },
            { jp: "こと", r: "koto" },
            { jp: "ところ", r: "tokoro" }
          ],
          explain: "Vる + つもりです diễn tả ý định chắc chắn của bản thân."
        },
        {
          type: "order",
          vi: "Tháng sau tôi dự kiến đi công tác.",
          chunks: [
            { jp: "来月、", r: "raigetsu," },
            { jp: "出張の", r: "shucchou no" },
            { jp: "予定です。", r: "yotei desu." }
          ],
          explain: "Danh từ + の予定です diễn tả lịch trình đã ấn định."
        }
      ]
    },
    // N4 Bài 32: Lời khuyên và phỏng đoán
    {
      match: [
        { jp: "休んだほうがいいです。", r: "yasunda hou ga ii desu.", vi: "Nên nghỉ ngơi." },
        { jp: "無理をしないほうがいい", r: "muri o shinai hou ga ii", vi: "Không nên cố quá sức" },
        { jp: "降るかもしれません。", r: "furu kamoshiremasen.", vi: "Có lẽ sẽ mưa." },
        { jp: "大丈夫でしょう。", r: "daijoubu deshou.", vi: "Chắc là ổn thôi." }
      ],
      questions: [
        {
          type: "cloze",
          before: "熱があるなら、今日は", after: "ほうがいいです。",
          rBefore: "netsu ga aru nara, kyou wa", rAfter: "hou ga ii desu.",
          vi: "Nếu bị sốt thì hôm nay bạn nên nghỉ.",
          answer: "休んだ",
          options: [
            { jp: "休んだ", r: "yasunda" },
            { jp: "休む", r: "yasumu" },
            { jp: "休んで", r: "yasunde" },
            { jp: "休み", r: "yasumi" }
          ],
          explain: "Khuyên 'nên làm' dùng thể た + ほうがいいです."
        },
        {
          type: "cloze",
          before: "午後は雨が降る", after: "。",
          rBefore: "gogo wa ame ga furu", rAfter: ".",
          vi: "Buổi chiều có thể trời sẽ mưa.",
          answer: "かもしれません",
          options: [
            { jp: "かもしれません", r: "kamoshiremasen" },
            { jp: "ほうがいいです", r: "hou ga ii desu" },
            { jp: "つもりです", r: "tsumori desu" },
            { jp: "ておきます", r: "te okimasu" }
          ],
          explain: "かもしれません diễn tả phỏng đoán có khả năng xảy ra (~50%)."
        },
        {
          type: "order",
          vi: "Hôm nay không nên uống cà phê.",
          chunks: [
            { jp: "今日はコーヒーを", r: "kyou wa koohii o" },
            { jp: "飲まない", r: "nomanai" },
            { jp: "ほうがいいです。", r: "hou ga ii desu." }
          ],
          explain: "Khuyên 'không nên làm' dùng thể ない + ほうがいいです."
        }
      ]
    },
    // N4 Bài 33: Mệnh lệnh, cấm đoán và trích dẫn
    {
      match: [
        { jp: "立ち入り禁止", r: "tachiiri kinshi", vi: "Cấm vào" },
        { jp: "靴を脱げと書いてある", r: "kutsu o nuge to kaite aru", vi: "Ghi là hãy cởi giày" },
        { jp: "触るな", r: "sawaru na", vi: "Cấm chạm vào!" },
        { jp: "と言っていました。", r: "to itte imashita.", vi: "Đã nói rằng..." }
      ],
      questions: [
        {
          type: "cloze",
          before: "入口に「ここで靴を脱げ」と", after: "。",
          rBefore: "iriguchi ni koko de kutsu o nuge to", rAfter: ".",
          vi: "Ở lối vào có ghi 'hãy cởi giày ở đây'.",
          answer: "書いてあります",
          options: [
            { jp: "書いてあります", r: "kaite arimasu" },
            { jp: "書いています", r: "kaite imasu" },
            { jp: "書きます", r: "kakimasu" },
            { jp: "見えます", r: "miemasu" }
          ],
          explain: "～と書いてあります dùng để đọc lại nội dung biển báo, bảng hiệu."
        },
        {
          type: "cloze",
          before: "危険ですから、機械に", after: "。",
          rBefore: "kiken desu kara, kikai ni", rAfter: ".",
          vi: "Vì nguy hiểm nên đừng chạm vào máy! (cấm trực tiếp)",
          answer: "触るな",
          options: [
            { jp: "触るな", r: "sawaru na" },
            { jp: "触れ", r: "saware" },
            { jp: "触って", r: "sawatte" },
            { jp: "触る", r: "sawaru" }
          ],
          explain: "Vる + な là dạng cấm đoán trực tiếp rất mạnh."
        },
        {
          type: "order",
          vi: "Thầy giáo nói ngày mai sẽ có bài kiểm tra.",
          chunks: [
            { jp: "先生は", r: "sensei wa" },
            { jp: "明日テストがあると", r: "ashita tesuto ga aru to" },
            { jp: "言っていました。", r: "itte imashita." }
          ],
          explain: "Thuật lại lời người khác đã dặn dùng ～と言っていました."
        }
      ]
    },
    // N4 Bài 34: Theo thứ tự và không làm việc khác
    {
      match: [
        { jp: "書いたとおりに", r: "kaita toori ni", vi: "Đúng như đã viết" },
        { jp: "食べたあとで", r: "tabeta ato de", vi: "Sau khi ăn" },
        { jp: "食べないで出かける", r: "tabenaide dekakeru", vi: "Ra ngoài mà không ăn" },
        { jp: "順番に並びます。", r: "junban ni narabimasu.", vi: "Xếp hàng theo thứ tự." }
      ],
      questions: [
        {
          type: "cloze",
          before: "説明書に書いてある", after: "組み立てます。",
          rBefore: "setsumeisho ni kaite aru", rAfter: "kumitatemasu.",
          vi: "Tôi lắp ráp theo đúng như hướng dẫn đã viết.",
          answer: "とおりに",
          options: [
            { jp: "とおりに", r: "toori ni" },
            { jp: "あとで", r: "ato de" },
            { jp: "ないで", r: "naide" },
            { jp: "ながら", r: "nagara" }
          ],
          explain: "とおりに diễn tả làm đúng theo mẫu, hướng dẫn."
        },
        {
          type: "cloze",
          before: "朝ご飯を", after: "学校へ行きました。",
          rBefore: "asagohan o", rAfter: "gakkou e ikimashita.",
          vi: "Tôi đã đến trường mà không ăn sáng.",
          answer: "食べないで",
          options: [
            { jp: "食べないで", r: "tabenaide" },
            { jp: "食べなくて", r: "tabenakute" },
            { jp: "食べたあとで", r: "tabeta ato de" },
            { jp: "食べながら", r: "tabenagara" }
          ],
          explain: "V1ないで V2: làm V2 trong trạng thái không làm V1."
        },
        {
          type: "order",
          vi: "Sau khi công việc kết thúc, tôi đi uống trà.",
          chunks: [
            { jp: "仕事が終わった", r: "shigoto ga owatta" },
            { jp: "あとで、", r: "ato de," },
            { jp: "お茶を飲みます。", r: "ocha o nomimasu." }
          ],
          explain: "Vた + あとで diễn tả 'sau khi làm xong việc trước'."
        }
      ]
    },
    // N4 Bài 35: Điều kiện ば và lựa chọn なら
    {
      match: [
        { jp: "時間があれば", r: "jikan ga areba", vi: "Nếu có thời gian" },
        { jp: "京都なら秋がいい", r: "Kyouto nara aki ga ii", vi: "Nếu là Kyoto thì mùa thu đẹp" },
        { jp: "安ければ買います。", r: "yasukereba kaimasu.", vi: "Nếu rẻ thì tôi mua." },
        { jp: "雨が降っても", r: "ame ga futte mo", vi: "Dù mưa cũng..." }
      ],
      questions: [
        {
          type: "cloze",
          before: "時間が", after: "、いっしょに行きましょう。",
          rBefore: "jikan ga", rAfter: ", issho ni ikimashou.",
          vi: "Nếu có thời gian, chúng ta cùng đi nhé.",
          answer: "あれば",
          options: [
            { jp: "あれば", r: "areba" },
            { jp: "あるなら", r: "aru nara" },
            { jp: "あっても", r: "atte mo" },
            { jp: "あるし", r: "aru shi" }
          ],
          explain: "Thể điều kiện ば của あります là あれば."
        },
        {
          type: "cloze",
          before: "京都", after: "、秋に行くのがいいですよ。",
          rBefore: "Kyouto", rAfter: ", aki ni iku no ga ii desu yo.",
          vi: "Nếu nói về Kyoto thì đi vào mùa thu rất tuyệt đấy.",
          answer: "なら",
          options: [
            { jp: "なら", r: "nara" },
            { jp: "ば", r: "ba" },
            { jp: "ても", r: "te mo" },
            { jp: "と", r: "to" }
          ],
          explain: "N + なら dùng để gợi ý hoặc nhận xét về chủ đề vừa nhắc."
        },
        {
          type: "order",
          vi: "Nếu phòng rẻ hơn nữa thì tôi sẽ chọn.",
          chunks: [
            { jp: "もっと", r: "motto" },
            { jp: "安ければ", r: "yasukereba" },
            { jp: "選びます。", r: "erabimasu." }
          ],
          explain: "Tính từ い chia thể ば bằng cách đổi い thành ければ (安い → 安ければ)."
        }
      ]
    },
    // N4 Bài 36: Mục tiêu và sự thay đổi thói quen
    {
      match: [
        { jp: "忘れないように", r: "wasurenai you ni", vi: "Để không quên" },
        { jp: "読めるようになりました。", r: "yomeru you ni narimashita.", vi: "Đã đọc được rồi." },
        { jp: "運動するようにしています。", r: "undou suru you ni shite imasu.", vi: "Đang cố gắng tập thể dục." },
        { jp: "目標を決めます。", r: "mokuhyou o kimemasu.", vi: "Đặt mục tiêu." }
      ],
      questions: [
        {
          type: "cloze",
          before: "忘れない", after: "、手帳に書きます。",
          rBefore: "wasurenai", rAfter: ", techou ni kakimasu.",
          vi: "Để không bị quên, tôi ghi vào sổ tay.",
          answer: "ように",
          options: [
            { jp: "ように", r: "you ni" },
            { jp: "ために", r: "tame ni" },
            { jp: "とおりに", r: "toori ni" },
            { jp: "ことに", r: "koto ni" }
          ],
          explain: "Vない + ように diễn tả mục đích 'để không bị...'."
        },
        {
          type: "cloze",
          before: "毎日練習して、漢字が読める", after: "。",
          rBefore: "mainichi renshuu shite, kanji ga yomeru", rAfter: ".",
          vi: "Nhờ luyện mỗi ngày, tôi đã đọc được Kanji.",
          answer: "ようになりました",
          options: [
            { jp: "ようになりました", r: "you ni narimashita" },
            { jp: "ようにしました", r: "you ni shimashita" },
            { jp: "ことになりました", r: "koto ni narimashita" },
            { jp: "つもりでした", r: "tsumori deshita" }
          ],
          explain: "V可能形 + ようになりました diễn tả sự thay đổi từ chưa làm được sang làm được."
        },
        {
          type: "order",
          vi: "Tôi cố gắng mỗi ngày ngủ sớm.",
          chunks: [
            { jp: "毎日", r: "mainichi" },
            { jp: "早く寝るように", r: "hayaku neru you ni" },
            { jp: "しています。", r: "shite imasu." }
          ],
          explain: "Vる + ようにしています diễn tả nỗ lực duy trì thói quen tốt."
        }
      ]
    },
    // N4 Bài 37: Câu bị động
    {
      match: [
        { jp: "財布を盗まれました。", r: "saifu o nusumaremashita.", vi: "Bị lấy trộm ví." },
        { jp: "先生にほめられました。", r: "sensei ni homeraremashita.", vi: "Được thầy/cô khen." },
        { jp: "百年前に建てられました。", r: "hyaku-nen mae ni tateraremashita.", vi: "Được xây cách đây 100 năm." },
        { jp: "世界中で使われている", r: "sekaijuu de tsukawarete iru", vi: "Đang được dùng khắp thế giới" }
      ],
      questions: [
        {
          type: "cloze",
          before: "駅で財布を", after: "。",
          rBefore: "eki de saifu o", rAfter: ".",
          vi: "Tôi bị lấy trộm ví ở nhà ga.",
          answer: "盗まれました",
          options: [
            { jp: "盗まれました", r: "nusumaremashita" },
            { jp: "盗みました", r: "nusumimashita" },
            { jp: "盗ませました", r: "nusumasemashita" },
            { jp: "盗みましたか", r: "nusumimashita ka" }
          ],
          explain: "Thể bị động của 盗む là 盗まれる (bị trộm)."
        },
        {
          type: "cloze",
          before: "この橋は百年前に", after: "。",
          rBefore: "kono hashi wa hyaku-nen mae ni", rAfter: ".",
          vi: "Cây cầu này đã được xây dựng cách đây 100 năm.",
          answer: "建てられました",
          options: [
            { jp: "建てられました", r: "tateraremashita" },
            { jp: "建てました", r: "tatemashita" },
            { jp: "建てさせました", r: "tatesasemashita" },
            { jp: "建ちました", r: "tachimashita" }
          ],
          explain: "Công trình/vật được tạo ra dùng thể bị động 建てられました."
        },
        {
          type: "order",
          vi: "Em trai đã bị mẹ mắng.",
          chunks: [
            { jp: "弟は", r: "otouto wa" },
            { jp: "母に", r: "haha ni" },
            { jp: "叱られました。", r: "shikararemashita." }
          ],
          explain: "Trong câu bị động, người thực hiện hành động đi với trợ từ に."
        }
      ]
    },
    // N4 Bài 38: Danh từ hóa bằng の
    {
      match: [
        { jp: "旅行するのは楽しい", r: "ryokou suru no wa tanoshii", vi: "Việc đi du lịch rất vui" },
        { jp: "歌うのが好きです。", r: "utau no ga suki desu.", vi: "Thích hát." },
        { jp: "話すのを聞きました。", r: "hanasu no o kikimashita.", vi: "Đã nghe việc nói chuyện." },
        { jp: "買うのを忘れました。", r: "kau no o wasuremashita.", vi: "Quên mất việc mua." }
      ],
      questions: [
        {
          type: "cloze",
          before: "一人で旅行する", after: "楽しいです。",
          rBefore: "hitori de ryokou suru", rAfter: "tanoshii desu.",
          vi: "Đi du lịch một mình rất vui.",
          answer: "のは",
          options: [
            { jp: "のは", r: "no wa" },
            { jp: "のが", r: "no ga" },
            { jp: "のを", r: "no o" },
            { jp: "ので", r: "no de" }
          ],
          explain: "Vる + のは + tính từ dùng để nhận xét về một hành động."
        },
        {
          type: "cloze",
          before: "牛乳を買う", after: "忘れました。",
          rBefore: "gyuunyuu o kau", rAfter: "wasuremashita.",
          vi: "Tôi đã quên mua sữa.",
          answer: "のを",
          options: [
            { jp: "のを", r: "no o" },
            { jp: "のは", r: "no wa" },
            { jp: "のが", r: "no ga" },
            { jp: "のに", r: "no ni" }
          ],
          explain: "Trước động từ tác động như 忘れる (quên), 知っている (biết) dùng のを."
        },
        {
          type: "order",
          vi: "Tôi thích chụp ảnh.",
          chunks: [
            { jp: "わたしは", r: "watashi wa" },
            { jp: "写真を撮る", r: "shashin o toru" },
            { jp: "のが好きです。", r: "no ga suki desu." }
          ],
          explain: "Các tính từ sở thích/năng lực (好き, 上手, へた) đi với のが."
        }
      ]
    },
    // N4 Bài 39: Nguyên nhân, kết quả và tương phản
    {
      match: [
        { jp: "混んでいたので", r: "konde ita node", vi: "Vì đường đông nên" },
        { jp: "勉強したのに", r: "benkyou shita noni", vi: "Dù đã học vậy mà" },
        { jp: "試験に落ちました。", r: "shiken ni ochimashita.", vi: "Đã trượt kỳ thi." },
        { jp: "都合が悪いです。", r: "tsugou ga warui desu.", vi: "Không thuận tiện." }
      ],
      questions: [
        {
          type: "cloze",
          before: "道が混んでいた", after: "、約束に遅れました。",
          rBefore: "michi ga konde ita", rAfter: ", yakusoku ni okuremashita.",
          vi: "Vì đường đông nên tôi đến trễ hẹn.",
          answer: "ので",
          options: [
            { jp: "ので", r: "node" },
            { jp: "のに", r: "noni" },
            { jp: "ても", r: "te mo" },
            { jp: "なら", r: "nara" }
          ],
          explain: "ので trình bày nguyên nhân một cách khách quan, nhẹ nhàng hơn から."
        },
        {
          type: "cloze",
          before: "一生懸命勉強した", after: "、試験に落ちました。",
          rBefore: "isshoukenmei benkyou shita", rAfter: ", shiken ni ochimashita.",
          vi: "Dù đã học hết sức vậy mà vẫn trượt kỳ thi.",
          answer: "のに",
          options: [
            { jp: "のに", r: "noni" },
            { jp: "ので", r: "node" },
            { jp: "から", r: "kara" },
            { jp: "し", r: "shi" }
          ],
          explain: "のに nối hai vế trái ngược nhau, thường mang sắc thái tiếc nuối hoặc ngạc nhiên."
        },
        {
          type: "order",
          vi: "Vì hôm nay trời mưa nên tôi ở nhà.",
          chunks: [
            { jp: "今日は雨なので、", r: "kyou wa ame na node," },
            { jp: "うちに", r: "uchi ni" },
            { jp: "います。", r: "imasu." }
          ],
          explain: "Danh từ và tính từ な thêm な trước ので (雨なので)."
        }
      ]
    },
    // N4 Bài 40: Câu hỏi gián tiếp
    {
      match: [
        { jp: "何時に始まるか", r: "nanji ni hajimaru ka", vi: "Mấy giờ bắt đầu" },
        { jp: "開いているかどうか", r: "aite iru ka dou ka", vi: "Có mở cửa hay không" },
        { jp: "知っていますか。", r: "shitte imasu ka.", vi: "Bạn có biết không?" },
        { jp: "電話で調べます。", r: "denwa de shirabemasu.", vi: "Gọi điện để kiểm tra." }
      ],
      questions: [
        {
          type: "cloze",
          before: "会議が何時に始まる", after: "知っていますか。",
          rBefore: "kaigi ga nanji ni hajimaru", rAfter: "shitte imasu ka.",
          vi: "Bạn có biết cuộc họp bắt đầu lúc mấy giờ không?",
          answer: "か",
          options: [
            { jp: "か", r: "ka" },
            { jp: "を", r: "o" },
            { jp: "と", r: "to" },
            { jp: "の", r: "no" }
          ],
          explain: "Câu hỏi có từ để hỏi lồng vào câu lớn kết thúc bằng thể thông thường + か."
        },
        {
          type: "cloze",
          before: "店が開いている", after: "電話で聞きます。",
          rBefore: "mise ga aite iru", rAfter: "denwa de kikimasu.",
          vi: "Tôi gọi điện hỏi xem cửa hàng có mở cửa hay không.",
          answer: "かどうか",
          options: [
            { jp: "かどうか", r: "ka dou ka" },
            { jp: "とおもいます", r: "to omoimasu" },
            { jp: "ように", r: "you ni" },
            { jp: "ので", r: "node" }
          ],
          explain: "Câu hỏi Có/Không lồng vào câu dùng ～かどうか."
        },
        {
          type: "order",
          vi: "Tôi không biết ngày mai trời có mưa hay không.",
          chunks: [
            { jp: "明日雨が降る", r: "ashita ame ga furu" },
            { jp: "かどうか", r: "ka dou ka" },
            { jp: "わかりません。", r: "wakarimasen." }
          ],
          explain: "Đặt 雨が降るかどうか trước động từ わかりません."
        }
      ]
    },
    // N4 Bài 41: Cho và nhận sự giúp đỡ
    {
      match: [
        { jp: "迎えに来てくれました。", r: "mukae ni kite kuremashita.", vi: "Đã đến đón tôi." },
        { jp: "直していただきました。", r: "naoshite itadakimashita.", vi: "Đã được (thầy) sửa giúp." },
        { jp: "手伝ってあげました。", r: "tetsudatte agemashita.", vi: "Tôi đã giúp đỡ (ai đó)." },
        { jp: "お礼を言いました。", r: "orei o iimashita.", vi: "Đã nói lời cảm ơn." }
      ],
      questions: [
        {
          type: "cloze",
          before: "先生に作文を直して", after: "。",
          rBefore: "sensei ni sakubun o naoshite", rAfter: ".",
          vi: "Tôi đã được thầy/cô sửa bài văn giúp (khiêm nhường).",
          answer: "いただきました",
          options: [
            { jp: "いただきました", r: "itadakimashita" },
            { jp: "あげました", r: "agemashita" },
            { jp: "くれました", r: "kuremashita" },
            { jp: "やりました", r: "yarimashita" }
          ],
          explain: "いただく là dạng kính trọng khiêm nhường của もらう khi nhận giúp đỡ từ bề trên."
        },
        {
          type: "cloze",
          before: "友達が駅まで迎えに来て", after: "。",
          rBefore: "tomodachi ga eki made mukae ni kite", rAfter: ".",
          vi: "Bạn đã đến nhà ga đón tôi.",
          answer: "くれました",
          options: [
            { jp: "くれました", r: "kuremashita" },
            { jp: "あげました", r: "agemashita" },
            { jp: "もらいました", r: "moraimashita" },
            { jp: "おきました", r: "okimashita" }
          ],
          explain: "Khi người khác (友達が) làm việc tốt cho mình, dùng ～てくれました."
        },
        {
          type: "order",
          vi: "Tôi đã mang quà tặng cho em gái.",
          chunks: [
            { jp: "わたしは妹に", r: "watashi wa imouto ni" },
            { jp: "おくりものを", r: "okurimono o" },
            { jp: "買ってあげました。", r: "katte agemashita." }
          ],
          explain: "Mình làm giúp/tặng cho người dưới dùng ～てあげました."
        }
      ]
    },
    // N4 Bài 42: Mục đích và phương tiện
    {
      match: [
        { jp: "日本で働くために", r: "Nihon de hataraku tame ni", vi: "Để làm việc ở Nhật" },
        { jp: "紙を切るのに便利", r: "kami o kiru noni benri", vi: "Tiện để cắt giấy" },
        { jp: "家族のために", r: "kazoku no tame ni", vi: "Vì gia đình" },
        { jp: "役に立ちます。", r: "yaku ni tachimasu.", vi: "Có ích." }
      ],
      questions: [
        {
          type: "cloze",
          before: "日本で働く", after: "、日本語を勉強しています。",
          rBefore: "Nihon de hataraku", rAfter: ", Nihongo o benkyou shite imasu.",
          vi: "Tôi đang học tiếng Nhật để làm việc ở Nhật.",
          answer: "ために",
          options: [
            { jp: "ために", r: "tame ni" },
            { jp: "のに", r: "noni" },
            { jp: "ので", r: "node" },
            { jp: "ばかり", r: "bakari" }
          ],
          explain: "Vる + ために nêu mục đích có chủ đích ('để làm...')."
        },
        {
          type: "cloze",
          before: "このはさみは紙を切る", after: "便利です。",
          rBefore: "kono hasami wa kami o kiru", rAfter: "benri desu.",
          vi: "Cái kéo này tiện lợi để cắt giấy.",
          answer: "のに",
          options: [
            { jp: "のに", r: "noni" },
            { jp: "ために", r: "tame ni" },
            { jp: "ように", r: "you ni" },
            { jp: "ばかり", r: "bakari" }
          ],
          explain: "Vる + のに đi với 便利, 役に立つ, 必要... để chỉ công dụng."
        },
        {
          type: "order",
          vi: "Tôi tiết kiệm tiền vì gia đình.",
          chunks: [
            { jp: "家族の", r: "kazoku no" },
            { jp: "ために", r: "tame ni" },
            { jp: "お金を貯めます。", r: "okane o tamemasu." }
          ],
          explain: "Với danh từ, cần thêm の trước ために (家族のために)."
        }
      ]
    },
    // N4 Bài 43: Vẻ ngoài và cảm nhận
    {
      match: [
        { jp: "甘そうです。", r: "amasou desu.", vi: "Trông có vẻ ngọt." },
        { jp: "雨が降りそうです。", r: "ame ga furisou desu.", vi: "Có vẻ sắp mưa." },
        { jp: "おいしそうなケーキ", r: "oishisou na keeki", vi: "Chiếc bánh trông ngon" },
        { jp: "うれしそうに笑う", r: "ureshisou ni warau", vi: "Cười có vẻ vui sướng" }
      ],
      questions: [
        {
          type: "cloze",
          before: "このケーキはとても", after: "です。",
          rBefore: "kono keeki wa totemo", rAfter: "desu.",
          vi: "Chiếc bánh này trông có vẻ rất ngọt.",
          answer: "甘そう",
          options: [
            { jp: "甘そう", r: "amasou" },
            { jp: "甘いそう", r: "amaisou" },
            { jp: "甘くそう", r: "amakusou" },
            { jp: "甘かったそう", r: "amakattasou" }
          ],
          explain: "Tính từ い bỏ đuôi い rồi gắn そうです (甘い → 甘そう)."
        },
        {
          type: "cloze",
          before: "雨が", after: "なので、傘を持って行きます。",
          rBefore: "ame ga", rAfter: "na node, kasa o motte ikimasu.",
          vi: "Vì có vẻ sắp mưa nên tôi mang ô theo.",
          answer: "降りそう",
          options: [
            { jp: "降りそう", r: "furisou" },
            { jp: "降るそう", r: "furusou" },
            { jp: "降ってそう", r: "futtesou" },
            { jp: "降ったそう", r: "futtasou" }
          ],
          explain: "Gốc Vます (降り) + そうです diễn tả việc sắp xảy ra qua quan sát."
        },
        {
          type: "order",
          vi: "Đây là món ăn trông có vẻ cay.",
          chunks: [
            { jp: "これは", r: "kore wa" },
            { jp: "辛そうな", r: "karasou na" },
            { jp: "料理です。", r: "ryouri desu." }
          ],
          explain: "～そう bổ nghĩa cho danh từ đóng vai trò như tính từ な (辛そうな料理)."
        }
      ]
    },
    // N4 Bài 44: Quá mức, dễ làm và thay đổi
    {
      match: [
        { jp: "食べすぎました。", r: "tabesugimashita.", vi: "Đã ăn quá nhiều." },
        { jp: "分かりにくいです。", r: "wakarinikui desu.", vi: "Khó hiểu." },
        { jp: "書きやすいペン", r: "kakiyasui pen", vi: "Cây bút dễ viết" },
        { jp: "部屋を明るくする", r: "heya o akaruku suru", vi: "Làm căn phòng sáng lên" }
      ],
      questions: [
        {
          type: "cloze",
          before: "この説明は少し分かり", after: "です。",
          rBefore: "kono setsumei wa sukoshi wakari", rAfter: "desu.",
          vi: "Lời giải thích này hơi khó hiểu.",
          answer: "にくい",
          options: [
            { jp: "にくい", r: "nikui" },
            { jp: "やすい", r: "yasui" },
            { jp: "すぎる", r: "sugiru" },
            { jp: "そう", r: "sou" }
          ],
          explain: "Vます-stem + にくい mang nghĩa 'khó thực hiện...'; + やすい là 'dễ...'."
        },
        {
          type: "cloze",
          before: "きのうお酒を", after: "。",
          rBefore: "kinou osake o", rAfter: ".",
          vi: "Hôm qua tôi đã uống quá nhiều rượu.",
          answer: "飲みすぎました",
          options: [
            { jp: "飲みすぎました", r: "nomisugimashita" },
            { jp: "飲みやすかったです", r: "nomiyasukatta desu" },
            { jp: "飲みにくかったです", r: "nominikukatta desu" },
            { jp: "飲みました", r: "nomimashita" }
          ],
          explain: "Vます-stem + すぎる nghĩa là làm việc gì quá mức."
        },
        {
          type: "order",
          vi: "Xin hãy làm căn phòng sáng lên.",
          chunks: [
            { jp: "部屋を", r: "heya o" },
            { jp: "明るく", r: "akaruku" },
            { jp: "してください。", r: "shite kudasai." }
          ],
          explain: "Tính từ い đổi い → く + する nghĩa là chủ động làm cho trở nên thế."
        }
      ]
    },
    // N4 Bài 45: Tình huống và điều chắc chắn
    {
      match: [
        { jp: "遅れた場合は", r: "okureta baai wa", vi: "Trong trường hợp bị trễ" },
        { jp: "着いたはずです。", r: "tsuita hazu desu.", vi: "Chắc hẳn đã đến rồi." },
        { jp: "来ないはずです。", r: "konai hazu desu.", vi: "Chắc chắn sẽ không đến." },
        { jp: "駅員に聞きます。", r: "ekiin ni kikimasu.", vi: "Hỏi nhân viên nhà ga." }
      ],
      questions: [
        {
          type: "cloze",
          before: "電車が遅れた", after: "、駅員に聞いてください。",
          rBefore: "densha ga okureta", rAfter: ", ekiin ni kiite kudasai.",
          vi: "Trong trường hợp tàu bị trễ, hãy hỏi nhân viên nhà ga.",
          answer: "場合は",
          options: [
            { jp: "場合は", r: "baai wa" },
            { jp: "はずは", r: "hazu wa" },
            { jp: "ために", r: "tame ni" },
            { jp: "そうに", r: "sou ni" }
          ],
          explain: "～場合は nêu giả định 'trong trường hợp xảy ra tình huống đó'."
        },
        {
          type: "cloze",
          before: "田中さんはもう家に", after: "はずです。",
          rBefore: "Tanaka-san wa mou ie ni", rAfter: "hazu desu.",
          vi: "Chắc hẳn anh Tanaka đã về đến nhà rồi.",
          answer: "着いた",
          options: [
            { jp: "着いた", r: "tsuita" },
            { jp: "着いて", r: "tsuite" },
            { jp: "着きます", r: "tsukimasu" },
            { jp: "着き", r: "tsuki" }
          ],
          explain: "Trước はずです dùng thể thông thường (着いたはず = chắc là đã đến)."
        },
        {
          type: "order",
          vi: "Hôm nay chắc chắn cô ấy sẽ đến.",
          chunks: [
            { jp: "今日、彼女は", r: "kyou, kanojo wa" },
            { jp: "来る", r: "kuru" },
            { jp: "はずです。", r: "hazu desu." }
          ],
          explain: "はずです thể hiện niềm tin có căn cứ của người nói."
        }
      ]
    },
    // N4 Bài 46: Đang ở giai đoạn nào và vừa mới làm
    {
      match: [
        { jp: "食べるところです。", r: "taberu tokoro desu.", vi: "Sắp sửa ăn." },
        { jp: "食べているところです。", r: "tabete iru tokoro desu.", vi: "Đang ăn dở." },
        { jp: "食べたところです。", r: "tabeta tokoro desu.", vi: "Vừa mới ăn xong." },
        { jp: "着いたばかりです。", r: "tsuita bakari desu.", vi: "Vừa mới đến (cảm giác mới)." }
      ],
      questions: [
        {
          type: "cloze",
          before: "今から昼ご飯を", after: "ところです。",
          rBefore: "ima kara hirugohan o", rAfter: "tokoro desu.",
          vi: "Bây giờ tôi sắp sửa ăn trưa.",
          answer: "食べる",
          options: [
            { jp: "食べる", r: "taberu" },
            { jp: "食べた", r: "tabeta" },
            { jp: "食べている", r: "tabete iru" },
            { jp: "食べて", r: "tabete" }
          ],
          explain: "Vる + ところです diễn tả hành động chuẩn bị bắt đầu ngay bây giờ."
        },
        {
          type: "cloze",
          before: "たった今、駅に", after: "です。",
          rBefore: "tatta ima, eki ni", rAfter: "desu.",
          vi: "Tôi vừa mới đến ga xong.",
          answer: "着いたところ",
          options: [
            { jp: "着いたところ", r: "tsuita tokoro" },
            { jp: "着くところ", r: "tsuku tokoro" },
            { jp: "着いているところ", r: "tsuite iru tokoro" },
            { jp: "着いたはず", r: "tsuita hazu" }
          ],
          explain: "Vた + ところです dùng với たった今 (vừa mới tức thì)."
        },
        {
          type: "order",
          vi: "Tôi vừa mới mua chiếc điện thoại này tuần trước.",
          chunks: [
            { jp: "この携帯は先週", r: "kono keitai wa senshuu" },
            { jp: "買った", r: "katta" },
            { jp: "ばかりです。", r: "bakari desu." }
          ],
          explain: "Vた + ばかり diễn tả cảm nhận rằng việc mới xảy ra gần đây."
        }
      ]
    },
    // N4 Bài 47: Nghe nói và suy đoán
    {
      match: [
        { jp: "雪が降るそうです。", r: "yuki ga furu sou desu.", vi: "Nghe nói trời sẽ có tuyết." },
        { jp: "誰かいるようです。", r: "dareka iru you desu.", vi: "Hình như có ai đó." },
        { jp: "雨みたいです。", r: "ame mitai desu.", vi: "Trông giống như mưa." },
        { jp: "天気予報によると", r: "tenki yohou ni yoru to", vi: "Theo dự báo thời tiết" }
      ],
      questions: [
        {
          type: "cloze",
          before: "天気予報によると、明日は雪が", after: "。",
          rBefore: "tenki yohou ni yoru to, ashita wa yuki ga", rAfter: ".",
          vi: "Theo dự báo thời tiết, nghe nói ngày mai có tuyết rơi.",
          answer: "降るそうです",
          options: [
            { jp: "降るそうです", r: "furu sou desu" },
            { jp: "降りそうです", r: "furisou desu" },
            { jp: "降るはずです", r: "furu hazu desu" },
            { jp: "降るところです", r: "furu tokoro desu" }
          ],
          explain: "普通形 + そうです thuật lại thông tin nghe được từ nguồn khác (nghe nói)."
        },
        {
          type: "cloze",
          before: "電気がついています。誰かいる", after: "。",
          rBefore: "denki ga tsuite imasu. dareka iru", rAfter: ".",
          vi: "Đèn đang bật. Hình như có ai đó ở trong.",
          answer: "ようです",
          options: [
            { jp: "ようです", r: "you desu" },
            { jp: "そうです", r: "sou desu" },
            { jp: "ばかりです", r: "bakari desu" },
            { jp: "つもりです", r: "tsumori desu" }
          ],
          explain: "ようです diễn tả suy đoán chủ quan dựa trên dấu hiệu quan sát thấy."
        },
        {
          type: "order",
          vi: "Nghe nói quán ăn này rất nổi tiếng.",
          chunks: [
            { jp: "この店は", r: "kono mise wa" },
            { jp: "とても有名だ", r: "totemo yuumei da" },
            { jp: "そうです。", r: "sou desu." }
          ],
          explain: "Với danh từ hoặc tính từ な, thêm だ trước そうです (nghe nói)."
        }
      ]
    },
    // N4 Bài 48: Sai khiến và nhờ làm
    {
      match: [
        { jp: "野菜を食べさせます。", r: "yasai o tabesasemasu.", vi: "Cho/bắt ăn rau." },
        { jp: "帰らせてください。", r: "kaerasete kudasai.", vi: "Xin cho phép tôi về." },
        { jp: "掃除させます。", r: "souji sasemasu.", vi: "Bắt dọn dẹp." },
        { jp: "休ませてください。", r: "yasumasete kudasai.", vi: "Xin cho tôi nghỉ." }
      ],
      questions: [
        {
          type: "cloze",
          before: "母は子どもに野菜を", after: "。",
          rBefore: "haha wa kodomo ni yasai o", rAfter: ".",
          vi: "Mẹ cho/bắt con ăn rau.",
          answer: "食べさせます",
          options: [
            { jp: "食べさせます", r: "tabesasemasu" },
            { jp: "食べられます", r: "taberaremasu" },
            { jp: "食べます", r: "tabemasu" },
            { jp: "食べておきます", r: "tabete okimasu" }
          ],
          explain: "Thể sai khiến của 食べる là 食べさせる (cho/bắt ai làm gì)."
        },
        {
          type: "cloze",
          before: "今日は早く", after: "ください。",
          rBefore: "kyou wa hayaku", rAfter: "kudasai.",
          vi: "Hôm nay xin hãy cho phép tôi về sớm.",
          answer: "帰らせて",
          options: [
            { jp: "帰らせて", r: "kaerasete" },
            { jp: "帰られて", r: "kaerarete" },
            { jp: "帰って", r: "kaette" },
            { jp: "帰らないで", r: "kaeranaide" }
          ],
          explain: "Vさせてください là cách lịch sự xin phép được làm gì."
        },
        {
          type: "order",
          vi: "Xin hãy cho tôi suy nghĩ một chút.",
          chunks: [
            { jp: "少し", r: "sukoshi" },
            { jp: "考えさせて", r: "kangaesasete" },
            { jp: "ください。", r: "kudasai." }
          ],
          explain: "考える chuyển sang sai khiến thể て là 考えさせて."
        }
      ]
    },
    // N4 Bài 49: Cách nói kính trọng
    {
      match: [
        { jp: "お帰りになりました。", r: "okaeri ni narimashita.", vi: "(Giám đốc) đã về rồi." },
        { jp: "いらっしゃいます", r: "irasshaimasu", vi: "Đi / đến / ở (kính ngữ)" },
        { jp: "おっしゃいました", r: "osshaimashita", vi: "Đã nói (kính ngữ)" },
        { jp: "召し上がります", r: "meshiagarimasu", vi: "Ăn / uống (kính ngữ)" }
      ],
      questions: [
        {
          type: "cloze",
          before: "社長はもう", after: "。",
          rBefore: "shachou wa mou", rAfter: ".",
          vi: "Giám đốc đã về rồi ạ.",
          answer: "お帰りになりました",
          options: [
            { jp: "お帰りになりました", r: "okaeri ni narimashita" },
            { jp: "お帰りしました", r: "okaeri shimashita" },
            { jp: "帰りました", r: "kaerimashita" },
            { jp: "お帰りました", r: "okaerimashita" }
          ],
          explain: "お + Vます-stem + になります là công thức kính ngữ tôn trọng hành động của bề trên."
        },
        {
          type: "cloze",
          before: "先生は何時に", after: "か。",
          rBefore: "sensei wa nanji ni", rAfter: "ka.",
          vi: "Thầy/cô sẽ đến lúc mấy giờ ạ?",
          answer: "いらっしゃいます",
          options: [
            { jp: "いらっしゃいます", r: "irasshaimasu" },
            { jp: "まいります", r: "mairimasu" },
            { jp: "おります", r: "orimasu" },
            { jp: "いたします", r: "itashimasu" }
          ],
          explain: "いらっしゃいます là kính ngữ đặc biệt của 行きます / 来ます / います."
        },
        {
          type: "order",
          vi: "Quý khách dùng cà phê nhé?",
          chunks: [
            { jp: "お客様は", r: "okyakusama wa" },
            { jp: "コーヒーを", r: "koohii o" },
            { jp: "召し上がりますか。", r: "meshiagarimasu ka." }
          ],
          explain: "召し上がります là kính ngữ của 食べます / 飲みます."
        }
      ]
    },
    // N4 Bài 50: Cách nói khiêm nhường và lịch sự
    {
      match: [
        { jp: "お持ちします。", r: "omochi shimasu.", vi: "Để tôi mang giúp ạ." },
        { jp: "ご連絡します。", r: "go-renraku shimasu.", vi: "Tôi xin liên lạc lại ạ." },
        { jp: "うかがいます。", r: "ukagaimasu.", vi: "Tôi xin hỏi / ghé thăm." },
        { jp: "拝見しました。", r: "haiken shimashita.", vi: "Tôi đã xem (khiêm nhường)." }
      ],
      questions: [
        {
          type: "cloze",
          before: "わたしが資料を", after: "。",
          rBefore: "watashi ga shiryou o", rAfter: ".",
          vi: "Để tôi mang tài liệu giúp ạ.",
          answer: "お持ちします",
          options: [
            { jp: "お持ちします", r: "omochi shimasu" },
            { jp: "お持ちになります", r: "omochi ni narimasu" },
            { jp: "お持ちられます", r: "omochiraremasu" },
            { jp: "持ち上げます", r: "mochiagemasu" }
          ],
          explain: "お + Vます-stem + します hạ mình lịch sự khi mình làm việc gì cho người khác."
        },
        {
          type: "cloze",
          before: "後ほどこちらから", after: "。",
          rBefore: "nochi hodo kochira kara", rAfter: ".",
          vi: "Lát nữa phía chúng tôi sẽ liên lạc lại ạ.",
          answer: "ご連絡します",
          options: [
            { jp: "ご連絡します", r: "go-renraku shimasu" },
            { jp: "ご連絡になります", r: "go-renraku ni narimasu" },
            { jp: "ご連絡いたしますか", r: "go-renraku itashimasu ka" },
            { jp: "ご連絡されました", r: "go-renraku saremashita" }
          ],
          explain: "Động từ nhóm III (連絡します) dùng ご + N + します để khiêm nhường."
        },
        {
          type: "order",
          vi: "Ngày mai tôi xin phép đến thăm nhà anh/chị ạ.",
          chunks: [
            { jp: "明日", r: "ashita" },
            { jp: "お宅へ", r: "otaku e" },
            { jp: "うかがいます。", r: "ukagaimasu." }
          ],
          explain: "うかがいます là khiêm nhường ngữ của 行きます / 聞きます."
        }
      ]
    }
  ]
};
