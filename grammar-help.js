var GRAMMAR_HELP = {
  N5: [
    [
      { pattern: "N は N です", text: "は đánh dấu điều đang được nói tới; ở đây đọc là “wa”. です đặt cuối câu để giới thiệu hoặc xác nhận một cách lịch sự." },
      { pattern: "じゃありません・ですか", text: "じゃありません phủ định lịch sự của です. Thêm か cuối câu để hỏi; thường không cần đổi trật tự từ." },
      { pattern: "も・の", text: "も thay cho は khi muốn nói “cũng”. の nối hai danh từ, thường chỉ sở hữu hoặc quan hệ: “A の B” = B của A." }
    ],
    [
      { pattern: "これ・それ・あれ", text: "Các từ này đứng một mình để chỉ đồ vật: これ gần người nói, それ gần người nghe, あれ xa cả hai." },
      { pattern: "この・その・あの + N", text: "Muốn đặt từ chỉ định trước danh từ thì phải dùng この／その／あの; không nói このです để thay cho この本です." },
      { pattern: "N1 ですか、N2 ですか", text: "Dùng khi đưa ra hai lựa chọn. Người nghe trả lời bằng lựa chọn đúng, không cần lặp lại cả câu hỏi." }
    ],
    [
      { pattern: "ここ・そこ・あそこ", text: "Chỉ địa điểm theo khoảng cách như これ／それ／あれ. こちら／そちら／あちら lịch sự hơn và cũng có thể chỉ phương hướng." },
      { pattern: "N はどこですか", text: "Hỏi vị trí của người hoặc vật. は đưa đối tượng cần tìm lên làm chủ đề; どこ là “ở đâu”." },
      { pattern: "N はいくらですか", text: "いくら hỏi giá tiền. Trả lời thường dùng số tiền + 円です." }
    ],
    [
      { pattern: "N時・N分", text: "Số đứng trước 時／分 chỉ giờ và phút. Một số cách đọc thay đổi, chẳng hạn ４時 là よじ và ９時 là くじ." },
      { pattern: "N から N まで", text: "から đánh dấu điểm bắt đầu, まで đánh dấu điểm kết thúc; có thể dùng cả hai hoặc chỉ dùng một." },
      { pattern: "Vます・Vません・Vました", text: "ます nói việc hiện tại, thói quen hoặc tương lai; ません phủ định. ました nói việc đã xảy ra, còn ませんでした là đã không làm." }
    ],
    [
      { pattern: "N へ行く・来る・帰る", text: "へ chỉ hướng di chuyển và đọc là “e”. Câu tập trung vào nơi hướng tới, không phải điểm đến chính xác." },
      { pattern: "Phương tiện で", text: "で đứng sau phương tiện để nói đi bằng gì: 電車で行きます. Với đi bộ thường dùng 歩いて." },
      { pattern: "Người と", text: "と đứng sau người đi cùng, mang nghĩa “cùng với”. Nếu tự đi, có thể nói 一人で." }
    ],
    [
      { pattern: "N を V", text: "を đánh dấu vật trực tiếp chịu tác động của động từ, như パンを食べます. を đọc là “o”." },
      { pattern: "Nơi chốn で V", text: "で chỉ nơi hành động diễn ra. Phân biệt với に／へ thường chỉ nơi tồn tại hoặc hướng đến." },
      { pattern: "Vませんか・Vましょう", text: "Vませんか là lời mời nhẹ, để người nghe dễ từ chối; Vましょう là lời đề nghị cùng làm hoặc quyết định cùng nhau." }
    ],
    [
      { pattern: "N で V", text: "で có thể chỉ công cụ hoặc ngôn ngữ dùng để làm việc gì: はしで食べます, 日本語で話します." },
      { pattern: "あげます・もらいます", text: "あげます nhìn từ người cho; もらいます nhìn từ người nhận. に thường đánh dấu người nhận hoặc người cho." },
      { pattern: "もう Vました", text: "もう + quá khứ diễn tả việc đã hoàn tất. Khi trả lời chưa làm, thường dùng まだです." }
    ],
    [
      { pattern: "Tính từ い", text: "Giữ い trước です. Phủ định hiện tại đổi い thành くないです; quá khứ đổi thành かったです." },
      { pattern: "Tính từ な", text: "Trước です không thêm な; trước danh từ phải thêm な, như 静かな町. Phủ định lịch sự thường dùng じゃありません." },
      { pattern: "Nối tính từ", text: "い-adj đổi い thành くて; な-adj thêm で. Dạng này nối hai đặc điểm trong cùng một câu." }
    ],
    [
      { pattern: "N が好き・きらいです", text: "Trong mẫu nói thích hoặc không thích, đối tượng thường đi với が, không phải を. 好き／きらい là tính từ な." },
      { pattern: "N がわかります", text: "わかります cũng thường dùng が cho điều hiểu được. Không nhầm với động từ hành động như 本を読みます." },
      { pattern: "どうして・から", text: "どうして hỏi lý do; から đặt sau mệnh đề nêu nguyên nhân. Khi trả lời ngắn, có thể nói ～からです." }
    ],
    [
      { pattern: "あります・います", text: "あります dùng cho đồ vật và cây cối; います dùng cho người và động vật. Đây là cách nói “có/tồn tại”, không phải “sở hữu”." },
      { pattern: "N は nơi にあります／います", text: "に đánh dấu nơi vật hoặc người đang tồn tại. Khi nói một hành động xảy ra ở đâu, thường dùng で thay vì に." },
      { pattern: "N や N", text: "や liệt kê một vài ví dụ, ngụ ý còn những thứ khác. と thường liệt kê đầy đủ những thứ đang kể." }
    ],
    [
      { pattern: "Số lượng + danh từ", text: "Lượng từ thường đặt trước động từ hoặc sau danh từ được đếm. Chọn bộ đếm theo loại: 人 cho người, 枚 cho vật mỏng, 本 cho vật dài." },
      { pattern: "Thời lượng + V", text: "Khoảng thời gian làm việc gì thường đứng trước động từ và không cần に: ３時間勉強します." },
      { pattern: "Thời lượng に số lần", text: "Mẫu này nói tần suất trong một khoảng: 一週間に二回 = hai lần mỗi tuần. に gắn với khoảng thời gian." }
    ],
    [
      { pattern: "Tính từ ở quá khứ", text: "Tính từ い đổi い thành かった; tính từ な và danh từ dùng でした. Phủ định quá khứ cũng đổi theo đúng loại từ." },
      { pattern: "A は B より…", text: "より đánh dấu đối tượng làm mốc so sánh. Cấu trúc này nói A có đặc điểm hơn B." },
      { pattern: "どちら・一番", text: "どちら hỏi cái nào hơn giữa hai lựa chọn; 一番 dùng khi chọn mức cao nhất trong một nhóm." }
    ],
    [
      { pattern: "N がほしいです", text: "ほしい diễn tả mong muốn có một đồ vật; đồ vật thường đi với が. Không dùng mẫu này trực tiếp cho mong muốn người khác hành động." },
      { pattern: "Vます-stem + たい", text: "Bỏ ます khỏi dạng lịch sự rồi thêm たい: 食べます → 食べたい. たい biến đổi giống tính từ い và nói mong muốn của người nói." },
      { pattern: "Nơiへ Vます-stem に行く", text: "Bỏ ます, thêm に để nêu mục đích của việc đi đến đâu: 買いに行きます = đi để mua." }
    ],
    [
      { pattern: "Vてください", text: "Dùng để nhờ hoặc yêu cầu lịch sự ai làm việc gì. Đây là lời yêu cầu, không phải câu hỏi xin phép." },
      { pattern: "Vています", text: "Có thể diễn tả việc đang diễn ra, thói quen lặp lại hoặc trạng thái còn lại sau một hành động; ngữ cảnh quyết định nghĩa." },
      { pattern: "Vましょうか", text: "Dùng để chủ động đề nghị giúp: 荷物を持ちましょうか = tôi xách hành lý giúp nhé?" }
    ],
    [
      { pattern: "Vてもいいです", text: "Hỏi hoặc cho phép làm việc gì. Câu hỏi thường lên giọng ở cuối; trả lời được phép có thể dùng いいです." },
      { pattern: "Vてはいけません", text: "Nêu điều không được phép làm, mạnh hơn lời khuyên. Không nhầm với Vないでください, thường là yêu cầu đừng làm." },
      { pattern: "Trạng thái + ています", text: "Một số động từ dùng ています để nói kết quả đang còn: 結婚しています là đang trong tình trạng đã kết hôn, không phải đang làm lễ cưới." }
    ],
    [
      { pattern: "Vて、V", text: "Nối các hành động theo thứ tự thường gặp; động từ cuối cho biết thì và mức lịch sự của cả câu." },
      { pattern: "い-adj くて・な-adj／N で", text: "Dùng くて sau tính từ い; dùng で sau tính từ な hoặc danh từ. Không giữ い trước くて." },
      { pattern: "どうやって", text: "Hỏi cách làm hoặc phương thức đi lại. Câu trả lời thường nêu phương pháp trước động từ." }
    ],
    [
      { pattern: "Vないでください", text: "Yêu cầu ai đừng làm; đây là dạng phủ định của yêu cầu Vてください." },
      { pattern: "Vなければなりません", text: "Diễn tả nghĩa vụ “phải làm”. Động từ chuyển sang dạng ない, bỏ い rồi thêm ければなりません." },
      { pattern: "Vなくてもいいです", text: "Nghĩa là “không làm cũng được/không cần làm”. Khác với なければなりません, mẫu này không bắt buộc." }
    ],
    [
      { pattern: "Vることができます", text: "Động từ dạng từ điển + こと biến hành động thành một cụm danh từ; cả mẫu nói khả năng làm việc đó." },
      { pattern: "趣味は Vることです", text: "Dùng こと để gọi tên một hoạt động như một sở thích: 趣味は写真を撮ることです." },
      { pattern: "Vる前に", text: "Trước 前に dùng động từ dạng từ điển, kể cả khi câu chính ở quá khứ: 寝る前に本を読みました." }
    ],
    [
      { pattern: "Vたことがあります", text: "Hỏi hoặc kể trải nghiệm đã từng có. Dùng dạng た; thường không dùng cho một việc vừa xảy ra vào thời điểm xác định." },
      { pattern: "Vたり Vたりします", text: "Nêu một số hoạt động tiêu biểu, không nhất thiết là danh sách đầy đủ. Đổi mỗi động từ sang dạng た rồi thêm り." },
      { pattern: "～く／に なります", text: "Diễn tả một trạng thái thay đổi: tính từ い đổi thành く, tính từ な hoặc danh từ nối với に." }
    ],
    [
      { pattern: "Thể thông thường của động từ", text: "Mỗi động từ có dạng từ điển, phủ định, quá khứ và phủ định quá khứ. Đây là dạng nền trước と／と思います và nhiều mẫu ngữ pháp khác." },
      { pattern: "Tính từ い ở thể thường", text: "Giữ nguyên ở hiện tại; đổi thành くない, かった hoặc くなかった tùy phủ định và thời gian." },
      { pattern: "Tính từ な・danh từ ở thể thường", text: "Thường thêm だ ở khẳng định; dùng じゃない, だった, じゃなかった cho các dạng còn lại." }
    ],
    [
      { pattern: "普通形 + と思います", text: "Đặt điều mình nghĩ ở dạng thông thường trước と. Câu này nêu ý kiến, không khẳng định đó là sự thật chắc chắn." },
      { pattern: "普通形 + と言います", text: "と đánh dấu nội dung được nói hoặc trích dẫn. Nếu thuật lại lời đã nói, động từ chính thường chuyển sang 言いました／言っていました." },
      { pattern: "～でしょう", text: "Nêu dự đoán tương đối có căn cứ hoặc hỏi xác nhận nhẹ. Mức chắc chắn thường cao hơn かもしれません." }
    ],
    [
      { pattern: "普通形 + danh từ", text: "Cụm mô tả đứng ngay trước danh từ, không dùng の ở giữa: 昨日買った本 = quyển sách đã mua hôm qua." },
      { pattern: "Chủ ngữ bên trong cụm", text: "Trong mệnh đề bổ nghĩa, chủ ngữ thường dùng が thay vì は. Cả cụm đứng trước danh từ chính." },
      { pattern: "Thì của mệnh đề", text: "Dạng quá khứ trong mệnh đề cho biết việc đã xảy ra; danh từ chính vẫn đứng cuối cụm." }
    ],
    [
      { pattern: "Vる／Vた とき", text: "Vるとき thường nói về lúc trước hoặc trong khi làm; Vたとき nhấn mạnh hành động đã hoàn tất rồi mới đến mốc đó." },
      { pattern: "N のとき", text: "Danh từ nối với とき bằng の: 子どものとき = khi còn nhỏ." },
      { pattern: "Vると", text: "Nêu kết quả thường xảy ra khi có điều kiện. Không thường dùng với mệnh lệnh, lời mời hoặc ý muốn ở vế sau." }
    ],
    [
      { pattern: "Vてあげます", text: "Người nói hoặc nhóm mình làm giúp người khác; nêu người nhận bằng に. Tránh dùng trực tiếp với người trên vì có thể nghe như khoe ơn." },
      { pattern: "Vてくれます", text: "Người khác làm điều có lợi cho người nói hoặc người thân thuộc về phía mình." },
      { pattern: "Vてもらいます", text: "Nhấn mạnh người nhận được giúp; người thực hiện thường đi với に. くれる nhìn từ người cho, もらう nhìn từ người nhận." }
    ],
    [
      { pattern: "Vたら・Aかったら", text: "Tạo điều kiện bằng cách đổi động từ sang dạng た rồi thêm ら; tính từ い đổi thành かったら." },
      { pattern: "N・Aな: だったら", text: "Với danh từ và tính từ な, dùng だったら: 学生だったら／静かだったら. Không thêm な ngay trước だったら." },
      { pattern: "～ても", text: "Nghĩa là “dù… vẫn…”. Đặt ても sau điều kiện, rồi nêu kết quả không thay đổi như dự đoán." }
    ]
  ],
  N4: [
    [
      { pattern: "普通形 + んです／なんです", text: "Dùng để giải thích bối cảnh hoặc hỏi lý do, thường khi người nói muốn nối với điều vừa thấy/nghe. Với danh từ và tính từ な, dùng なんです." },
      { pattern: "Vていただけませんか", text: "Lời nhờ rất lịch sự: “anh/chị có thể vui lòng… giúp tôi không?”. Đặt động từ ở thể て trước いただけませんか." },
      { pattern: "Vたらいいですか", text: "Hỏi xin lời khuyên “tôi nên làm gì?”. たら đặt sau dạng た; không có nghĩa là yêu cầu người nghe làm thay." }
    ],
    [
      { pattern: "Thể khả năng", text: "Nhóm 1 đổi âm cuối sang hàng え rồi thêm る; nhóm 2 đổi る thành られる; する thành できる, 来る thành 来られる." },
      { pattern: "N が見えます／聞こえます", text: "Diễn tả thứ tự lọt vào mắt hoặc tai một cách tự nhiên. 見られます／聞けます thường nhấn mạnh khả năng hoặc việc chủ động xem/nghe." },
      { pattern: "N ができます", text: "Có thể nói làm được một việc, tạo ra thứ gì hoặc hình thành một năng lực. Danh từ chỉ việc có thể làm thường đi với が." }
    ],
    [
      { pattern: "Vます-stem + ながら", text: "Bỏ ます rồi thêm ながら để nói vừa làm việc này vừa làm việc khác. Hai hành động phải do cùng một chủ thể thực hiện; hành động chính đặt cuối câu." },
      { pattern: "普通形 + し", text: "Dùng し để nêu một lý do hoặc đặc điểm trong nhiều lý do. Danh từ/tính từ な thường cần だ trước し." },
      { pattern: "それに・それで", text: "それに bổ sung thêm ý; それで thường nối sang kết quả hoặc điều xảy ra tiếp theo." }
    ],
    [
      { pattern: "Tự động từ・tha động từ", text: "Tự động từ mô tả vật tự thay đổi và thường đi với が; tha động từ nêu ai tác động lên vật và thường đi với を: ドアが閉まる／ドアを閉める." },
      { pattern: "Vてしまいます", text: "Có thể nhấn mạnh việc đã làm xong hoàn toàn hoặc sự tiếc nuối vì việc ngoài ý muốn đã xảy ra." },
      { pattern: "Vちゃいました", text: "Dạng nói thân mật rút gọn của てしまいました／でしまいました. Trong văn viết hoặc khi cần lịch sự, dùng dạng đầy đủ." }
    ],
    [
      { pattern: "Vてあります", text: "Diễn tả trạng thái hiện tại là kết quả của việc ai đó đã chủ ý làm trước; thường dùng tha động từ và đánh dấu vật bằng が." },
      { pattern: "Vておきます", text: "Làm trước để chuẩn bị cho việc sau, hoặc để nguyên trạng thái hiện có. Chủ thể thường là người chủ động chuẩn bị." },
      { pattern: "Phân biệt てあります・ています", text: "てあります nhấn mạnh kết quả của một hành động có chủ ý; ています có thể chỉ hành động đang diễn ra hoặc trạng thái nói chung." }
    ],
    [
      { pattern: "意向形 + と思っています", text: "Nêu dự định người nói đã suy nghĩ hoặc quyết định từ trước. Dạng ý chí nhóm 1 đổi âm cuối sang hàng お rồi thêm う; nhóm 2 đổi る thành よう." },
      { pattern: "Vるつもりです", text: "Diễn tả ý định cá nhân tương đối rõ. Dạng phủ định Vないつもりです nghĩa là định không làm." },
      { pattern: "N の予定です", text: "Nói lịch hoặc kế hoạch đã được sắp xếp; thường khách quan và cụ thể hơn つもり." }
    ],
    [
      { pattern: "Vた／Vないほうがいい", text: "Dùng dạng た để khuyên nên làm, dạng ない để khuyên không nên làm. Đây là lời khuyên, không phải mệnh lệnh." },
      { pattern: "でしょう", text: "Dự đoán tương đối có cơ sở hoặc hỏi xác nhận nhẹ nhàng; sắc thái chắc hơn かもしれません." },
      { pattern: "かもしれません", text: "Nêu khả năng chưa chắc chắn, tương đương “có thể”. Không dùng để đưa lời khuyên." }
    ],
    [
      { pattern: "命令形・禁止形", text: "Dạng mệnh lệnh thường mạnh và dùng trong biển báo, cảnh báo hoặc quan hệ thân mật; tránh dùng tùy tiện trong giao tiếp lịch sự." },
      { pattern: "～と書いてあります", text: "と đánh dấu nội dung được viết; 書いてあります nhấn mạnh chữ vẫn đang hiện diện trên biển/bảng." },
      { pattern: "～と言っていました", text: "Thuật lại lời người khác đã nói. Nội dung trước と thường dùng thể thông thường." }
    ],
    [
      { pattern: "Vる／Vた とおりに", text: "Làm đúng theo hướng dẫn hoặc điều đã thấy. Dạng từ điển thường nói làm theo cách/thói quen; dạng た nhấn mạnh điều đã xảy ra hoặc đã chỉ dẫn." },
      { pattern: "Vたあとで", text: "Hành động trước hoàn tất rồi mới thực hiện hành động sau." },
      { pattern: "Vないで", text: "Nghĩa là làm việc sau mà không làm việc trước. Phân biệt với ないでください, vốn là lời yêu cầu đừng làm." }
    ],
    [
      { pattern: "Vば・Aければ", text: "Tạo điều kiện bằng cách đổi động từ hoặc tính từ い sang dạng ば／ければ. Thường dùng để nói “nếu… thì…” theo quan hệ điều kiện." },
      { pattern: "Nなら", text: "Dùng khi tiếp nhận chủ đề người nghe vừa nêu rồi đưa thông tin/gợi ý về chủ đề đó; không phải lúc nào cũng thay được cho ば." },
      { pattern: "～ても", text: "Nêu tình huống nhượng bộ “dù… vẫn…”. Vế sau thường trái với điều người nghe có thể đoán." }
    ],
    [
      { pattern: "Vる／Vないように", text: "Nêu mục tiêu để một việc xảy ra hoặc không xảy ra; thường dùng khi kết quả phụ thuộc vào khả năng hay trạng thái." },
      { pattern: "Vるようになります", text: "Diễn tả một khả năng hoặc thói quen thay đổi dần theo thời gian." },
      { pattern: "Vるようにします", text: "Nói người nói chủ động cố gắng tạo thành thói quen; khác với ようになります, vốn mô tả sự thay đổi." }
    ],
    [
      { pattern: "Cách tạo thể bị động", text: "Nhóm 1 đổi âm cuối sang hàng あ rồi thêm れる; nhóm 2 đổi る thành られる; する thành される, 来る thành 来られる." },
      { pattern: "N は／が N に Vられます", text: "Đưa người/vật chịu tác động lên làm chủ đề; に thường đánh dấu người thực hiện hành động." },
      { pattern: "N によって", text: "Thường dùng với sự kiện hoặc sản phẩm để nêu tác nhân tạo ra, nhất là trong câu bị động mang tính thông tin." }
    ],
    [
      { pattern: "V普通形 + の", text: "の biến cả hành động thành một việc/sự kiện, gần nghĩa “việc…”. Có thể thay bằng こと trong một số trường hợp, nhưng cách dùng không phải lúc nào cũng giống nhau." },
      { pattern: "のは・のが・のを", text: "は đưa hành động thành chủ đề; が thường xuất hiện với 好き／上手; を dùng khi cụm hành động là đối tượng của động từ." },
      { pattern: "Trước の", text: "Động từ đứng ở thể thông thường ngay trước の; không dùng ます-form trong mẫu này." }
    ],
    [
      { pattern: "普通形 + ので", text: "Nêu nguyên nhân với sắc thái mềm và giải thích. Với danh từ/tính từ な, dùng なので." },
      { pattern: "普通形 + のに", text: "Nối hai ý tương phản, thường mang sắc thái bất ngờ hoặc tiếc nuối. Với danh từ/tính từ な, dùng なのに." },
      { pattern: "ので・のに", text: "ので trả lời “vì sao”; のに gần nghĩa “mặc dù… nhưng…”. Không nhầm のに với mẫu chỉ mục đích/công dụng." }
    ],
    [
      { pattern: "疑問詞 + 普通形 + か", text: "Đưa câu hỏi có từ để hỏi vào trong câu lớn hơn: 何時に始まるか知っていますか. Không giữ ですか ở cuối phần câu hỏi bên trong." },
      { pattern: "～かどうか", text: "Dùng cho câu hỏi có/không khi đưa vào câu lớn: 開いているかどうか聞きます." },
      { pattern: "～か", text: "か đóng phần câu hỏi gián tiếp; toàn câu bên ngoài mới quyết định có phải câu hỏi hay không." }
    ],
    [
      { pattern: "Vてあげます", text: "Người nói hoặc nhóm mình làm giúp người khác. Cẩn thận khi dùng với người trên vì có thể nghe như nhấn mạnh công lao của mình." },
      { pattern: "Vてくれます・Vてもらいます", text: "くれる nhìn từ phía người nhận là mình/nhóm mình; もらう nhìn từ người nhận và thường nêu người giúp bằng に." },
      { pattern: "Vていただきます", text: "Cách nói khiêm nhường, lịch sự của Vてもらいます; dùng khi nhận sự giúp đỡ từ người cần kính trọng." }
    ],
    [
      { pattern: "Vるために・Nのために", text: "Nêu mục đích hoặc việc làm vì lợi ích của ai/cái gì. Với động từ, thường dùng dạng từ điển trước ために." },
      { pattern: "Vるのに", text: "Nói một vật/việc phù hợp hoặc cần thiết để làm gì: はさみは紙を切るのに便利です." },
      { pattern: "ために・ように", text: "ために thường gắn với mục tiêu có chủ ý; ように hay dùng khi nói về khả năng hoặc kết quả cần đạt." }
    ],
    [
      { pattern: "Vます-stem + そうです", text: "Bỏ ます rồi thêm そうです để đoán việc sắp xảy ra dựa trên dấu hiệu nhìn thấy: 雨が降りそうです." },
      { pattern: "Tính từ + そう", text: "Tính từ い bỏ い; tính từ な bỏ な. いい đổi thành よさそう." },
      { pattern: "そうなN・そうにV", text: "そうな đứng trước danh từ; そうに đứng trước động từ. Đây là vẻ ngoài/cảm nhận, khác với そうです dùng để thuật lại tin nghe được." }
    ],
    [
      { pattern: "V／A + すぎます", text: "Động từ bỏ ます rồi thêm すぎる; tính từ い bỏ い, tính từ な nối trực tiếp. Diễn tả mức độ quá mức." },
      { pattern: "Vます-stem + やすい／にくい", text: "Nói việc gì dễ hoặc khó thực hiện; やすい／にくい biến cụm động từ thành tính từ." },
      { pattern: "Nにする・Aく／にする", text: "Diễn tả chủ động làm cho trạng thái thay đổi: danh từ/tính từ な + にする; tính từ い đổi い thành くする." }
    ],
    [
      { pattern: "N の場合・Vる場合", text: "場合 nghĩa là “trường hợp”. Dùng để nêu cách xử lý hoặc điều cần làm nếu tình huống ấy xảy ra." },
      { pattern: "Vるはずです", text: "Dự đoán điều được cho là đúng dựa trên thông tin hoặc lý do đã có; không chỉ là mong muốn." },
      { pattern: "Vないはずです", text: "Nói người nói tin rằng việc đó không xảy ra. Khác với はずがありません, vốn phủ định mạnh rằng điều đó không thể đúng." }
    ],
    [
      { pattern: "Vるところ", text: "Hành động sắp bắt đầu; thường dịch là “sắp làm”." },
      { pattern: "Vているところ・Vたところ", text: "ているところ là đang đúng lúc làm; たところ là vừa hoàn tất xong." },
      { pattern: "Vたばかり", text: "Cũng là “vừa mới”, nhưng khoảng thời gian được xem là mới mang tính cảm nhận của người nói; có thể lâu hơn たところ." }
    ],
    [
      { pattern: "普通形 + そうです", text: "Thuật lại thông tin nghe được. Gắn sau câu ở thể thông thường; danh từ/tính từ な thường dùng だそうです." },
      { pattern: "普通形 + ようです", text: "Người nói suy đoán dựa trên dấu hiệu hoặc thông tin có được; cách nói tương đối lịch sự." },
      { pattern: "Nみたいです", text: "Cũng diễn tả suy đoán hoặc so sánh, nhưng thân mật hơn ようです. そうです ở bài này là “nghe nói”, không phải “trông có vẻ”." }
    ],
    [
      { pattern: "Cách tạo thể sai khiến", text: "Nhóm 1 đổi âm cuối sang hàng あ rồi thêm せる; nhóm 2 đổi る thành させる; する thành させる, 来る thành 来させる." },
      { pattern: "N に／を Vさせます", text: "を thường đánh dấu người bị yêu cầu/bắt làm với tha động từ; に thường gặp khi động từ đã có tân ngữ を. Trợ từ còn phụ thuộc vào cấu trúc câu." },
      { pattern: "Vさせてください", text: "Xin phép người nghe cho mình làm việc gì: “xin hãy để tôi…”. Đây là cách xin phép, không phải sai khiến người khác." }
    ],
    [
      { pattern: "お + Vます-stem + になります", text: "Mẫu kính ngữ cho hành động của người nghe hoặc người trên; bỏ ます trước khi thêm になります." },
      { pattern: "ご + danh từ gốc Hán + になります", text: "Nhiều động từ gốc Hán dùng ご, chẳng hạn ご利用になります. Không gắn お／ご tùy ý vào mọi từ." },
      { pattern: "Động từ kính ngữ đặc biệt", text: "Một số động từ có dạng riêng như いらっしゃる, おっしゃる, 召し上がる. Dùng cho hành động của người cần kính trọng, không dùng cho hành động của mình." }
    ],
    [
      { pattern: "お + Vます-stem + します", text: "Dùng cho hành động của mình hoặc người cùng nhóm để thể hiện kính trọng với người nhận hành động." },
      { pattern: "ご + danh từ gốc Hán + します", text: "Áp dụng với một số động từ gốc Hán như ご連絡します. Cách dùng phụ thuộc từ; không phải danh từ nào cũng ghép được." },
      { pattern: "Động từ khiêm nhường đặc biệt", text: "伺う, 参る, いたす, 申し上げる là một số dạng riêng. Dùng để nói về mình/nhóm mình; phân biệt với kính ngữ dùng cho người khác." }
    ]
  ]
};
