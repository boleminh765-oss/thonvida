function openWord(e, key) {
  e.stopPropagation();
  const data = {

    /* ===== KHỔ 1 ===== */
    "thon-vi":
      "<b>Thôn Vĩ</b>: Không gian làng quê Huế thân thương, gắn với kí ức và khát vọng trở về. Thôn Vĩ hiện lên như điểm tựa tinh thần, nơi chứa đựng tình người và vẻ đẹp thuần khiết.",

    "nang":
      "<b>Nắng</b>: Hình ảnh ánh sáng sự sống, biểu tượng cho niềm hi vọng và sự hồi sinh của tâm hồn.",

    "nang-moi":
      "<b>Nắng mới</b>: Ánh nắng ban mai tinh khôi, gợi sự bắt đầu, trẻ trung và trong trẻo của cảnh vật buổi sớm.",

    "muot":
      "<b>Mướt</b>: Từ láy giàu cảm giác, gợi màu xanh non tơ, mềm mại, tràn đầy sức sống.",

    "xanh-ngoc":
      "<b>Xanh như ngọc</b>: Biện pháp so sánh làm nổi bật sắc xanh óng ả, quý giá, nâng tầm vẻ đẹp khu vườn.",

    "mat-chu-dien":
      "<b>Mặt chữ điền</b>: Hình ảnh ước lệ chỉ khuôn mặt phúc hậu, hiền lành; gợi vẻ đẹp con người kín đáo, đôn hậu sau hàng trúc.",

    /* ===== KHỔ 2 ===== */
    "buon-thiu":
      "<b>Buồn thiu</b>: Từ láy gợi nỗi buồn lặng lẽ, triền miên, thấm sâu vào cảnh vật.",

    "lay":
      "<b>Lay</b>: Chuyển động rất nhẹ, mong manh; gợi không gian hiu hắt, vắng lặng.",

    "song-trang":
      "<b>Sông trăng</b>: Hình ảnh siêu thực đặc trưng của Hàn Mặc Tử; trăng trở thành chất liệu của không gian, tạo nên thế giới mộng ảo.",

    "kip":
      "<b>Kịp</b>: Từ khóa thời gian ám ảnh. Gợi nỗi sợ lỡ hẹn, cảm giác gấp gáp trước sự hữu hạn của đời người.",

    /* ===== KHỔ 3 ===== */
    "mo":
      "<b>Mơ</b>: Đặt toàn bộ không gian vào trạng thái viễn ảo, làm mờ ranh giới thực – mộng.",

    "trang-qua":
      "<b>Trắng quá</b>: Nghịch lí thẩm mĩ: cái đẹp đạt đến cực điểm thì trở nên lóa, không thể nắm bắt.",

    "suong-khoi":
      "<b>Sương khói</b>: Hình ảnh làm nhòa ranh giới hiện hữu; con người trở nên mong manh, xa vắng.",

    "dam-da":
      "<b>Đậm đà</b>: Gợi chiều sâu của tình cảm; đặt trong câu hỏi mang ý nghĩa nghi vấn, hoài nghi về khả thể của sự thấu hiểu."
  };

  show(data[key]);
}

function openSentence(key) {
  const data = {

    /* ===== KHỔ 1 ===== */
    "cau1":
      "Câu hỏi tu từ mở đầu bài thơ. Vừa như lời mời ân cần của người thôn Vĩ, vừa là sự tự vấn của chủ thể trữ tình, bộc lộ khát khao trở về và nỗi đau chia xa.",

    "cau2":
      "Hình ảnh bình minh với điệp từ “nắng” và cụm “nắng mới” tạo cảm giác tươi non, trong trẻo, gợi sức sống và niềm hi vọng.",

    "cau3":
      "Bức tranh khu vườn quê xanh mướt, đầy sinh khí. Từ “quá” nhấn mạnh mức độ, thể hiện sự ngỡ ngàng, say mê của cái nhìn.",

    "cau4":
      "Cảnh và người hòa quyện. Con người hiện lên kín đáo, phúc hậu sau hàng trúc – một vẻ đẹp duyên dáng, hiền lành.",

    /* ===== KHỔ 2 ===== */
    "cau5":
      "Cấu trúc song hành gió – mây chia nẻo, biểu tượng cho sự chia lìa, tan tác, mất hòa điệu.",

    "cau6":
      "Không gian sông nước hiu hắt. Động – tĩnh đan xen làm nổi bật nỗi buồn thấm sâu vào cảnh vật.",

    "cau7":
      "Không gian trăng mộng ảo, siêu thực. “Thuyền ai” phiếm chỉ làm tăng cảm giác xa cách, vô định.",

    "cau8":
      "Câu hỏi tu từ xoáy vào chữ “kịp”, thể hiện khát vọng giao cảm khẩn thiết trước thời gian hữu hạn.",

    /* ===== KHỔ 3 ===== */
    "cau9":
      "Từ “mơ” mở ra cõi viễn ảo; điệp “khách đường xa” nhân đôi khoảng cách và nỗi xa vắng.",

    "cau10":
      "Nghịch lí thẩm mĩ: cái đẹp quá tinh khiết trở nên không thể nhận diện, vừa gần vừa xa.",

    "cau11":
      "Không gian hiện tại mờ nhòa bởi sương khói; con người hiện hữu mong manh, khó nắm bắt.",

    "cau12":
      "Câu hỏi kết bài với phiếm chỉ “ai… ai”, biến thành nỗi hoài nghi bản mệnh về tình yêu và sự thấu hiểu."
  };

  show(data[key]);
}

function show(text) {
  document.getElementById("popup-text").innerHTML = text;
  document.getElementById("popup").style.display = "block";
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}
