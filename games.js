// Thông tin ảnh Banner của Hiểu Phong.
// Đặt ảnh thật vào thư mục images/ và điền tên file vào `CREATOR_PHOTO` (vd: "images/hieu-phong.jpg").
const CREATOR_PHOTO = "images/hieu-phong.jpg";
const GUIDE_AVATAR = "images/hieu-phong-chan-dung.jpg";

// Dữ liệu 25 trò chơi của Trần Hiểu Phong (đã đồng bộ cốt truyện từ thư mục khóa học 2023-2026).
// Gắn ảnh chụp game vào `thumb` (vd: "images/game22.jpg") và link GX.games / itch.io vào `url`.
const GAMES = [
    {
        id: 25,
        title: "RedhoodVN - Trò chơi thang máy và Ác ma địa ngục",
        category: "Truyện ma",
        palette: ["#1e1424", "#5c1b36"],
        icon: "🛗",
        thumb: "",
        status: "in-development",
        description: "Thực hiện thử thách bấm thang máy 4 bước từ bức thư của fan, Redhood, Mều và Chị Panda bị kéo vào chiều không gian quỷ ám và phải xuống địa ngục giải cứu linh hồn Chị Panda.",
        story: "Khởi đầu từ làng Pirate, nhóm Redhood mở chiếc rương trước nhà Mều và làm theo thử thách thang máy (Tầng 4 → Tầng 2 → Tầng 3 → kẹt ở Tầng 1). Bảng nút biến thành tầng -1 đến -16 dẫn xuống tầng AMPM đầy ma quái. Sau trận đánh với Ác Ma Thang Máy, Chị Panda bị mất một bên mắt và kẹt linh hồn, buộc Redhood và Mều phải nhờ Bà Phù Thủy mở thang cuốn xuống địa ngục đánh bại Quái Vật Panda cùng hai bản sao tà ác Redhood giả và Mều giả để đưa chị về.",
        characters: "Redhood, Mều, Chị Panda, HiroVN, FoxB, Bà Phù Thủy · Phản diện: Ma áo dài trắng, Ác Ma Thang Máy, Quái Vật Panda, Redhood giả & Mều giả.",
        controls: "[Mũi tên] di chuyển · [Space] đọc thoại và tương tác tầng thang máy / chiến đấu boss.",
        url: ""
    },
    {
        id: 24,
        title: "Scary Child",
        category: "Truyện ma",
        palette: ["#1d1616", "#662018"],
        icon: "🪆",
        thumb: "",
        status: "in-development",
        description: "Con búp bê gỗ từ miếu hoang hút oán khí của hai kẻ trộm cổ vật rồi hồi sinh thành Scary Child. Người chơi đột nhập biệt thự thu thập dụng cụ để tiêu diệt hoặc cảm hóa lời nguyền.",
        story: "Sau khi hai thanh niên Tùng và Khoa trộm búp bê gỗ cổ rồi gặp tai nạn trên đường đèo mưa bão, linh hồn cả hai bị hút vào con búp bê, đánh thức thực thể Scary Child mắt đỏ rực. Bà mẹ cùng Chàng trai #1 phải đột nhập căn biệt thự, né tránh Scary Child cùng con chó canh nhà, hoàn thành chuỗi tìm thang, xà beng, mật mã cửa, chìa khóa tủ, kiếm, hộp quẹt và sách thần chú với 3 kết cục: tiêu diệt bằng kiếm, bằng lửa hoặc cảm hóa.",
        characters: "Bà mẹ, Chàng trai #1 · Phản diện: Scary Child, Con chó canh nhà.",
        controls: "[Mũi tên] di chuyển và né tránh · [Space] nhặt vật phẩm, nhập mật mã và kích hoạt kết thúc.",
        url: ""
    },
    {
        id: 23,
        title: "Cuộc phiêu lưu của Giáo sư Chuối - Phần 2: Ông bác người Nhật",
        category: "Truyện ma",
        palette: ["#262116", "#5e4a1f"],
        icon: "🚧",
        thumb: "images/thumb_23_giao-su-chuoi-2.jpg",
        status: "in-development",
        description: "Dự án tiếp nối Phần 1 của nhóm Giáo sư Chuối. Hiện đang ở trạng thái Đang phát triển (Phong mới dựng màn hình Menu sơ khởi trước khi chuyển sang dự án mới).",
        story: "Tệp dự án hiện mới khởi tạo màn hình Menu mở đầu và phòng cốt truyện chờ bổ sung kịch bản. Dự án được giữ nguyên trong bộ sưu tập để lưu dấu quá trình sáng tạo của Hiểu Phong và có thể quay lại hoàn thiện sau.",
        characters: "Nhóm Giáo sư Chuối · Nhân vật mới: Ông bác người Nhật (đang xây dựng).",
        controls: "Đang phát triển — sẽ cập nhật hướng dẫn điều khiển khi hoàn thiện màn chơi.",
        url: ""
    },
    {
        id: 22,
        title: "Doraemon và Câu Chuyện ma 2 Giờ 15 sáng",
        category: "Truyện ma",
        palette: ["#182230", "#0b4f4a"],
        icon: "👻",
        thumb: "images/thumb_22_doraemon-2h15.jpg",
        description: "Suneo lén ra nghĩa trang cũ lúc 2 giờ 15 sáng rồi mất tích bí ẩn. Nhóm Nobita, Doraemon, Jaian, Shizuka cùng các phụ huynh lập biệt đội 10 người tiến vào sương mù giải cứu bạn.",
        story: "Nhận cuộc gọi cầu cứu lúc 2:15 sáng từ mẹ Suneo, biệt đội 10 người chia làm 3 mũi tiến vào nghĩa trang cũ. Tại ngôi mộ trung tâm, cả đội hợp lực đối đầu bóng ma người phụ nữ: ba mẹ Nobita rải muối phong thủy, bố Suneo rọi đèn pha làm yếu ma, Shizuka trấn an chống ảo giác, mẹ con Jaian cận chiến kìm chân và Doraemon dùng bảo bối giải cứu Suneo trước bình minh.",
        characters: "Nobita, Doraemon, Jaian, Shizuka, Suneo, Bố mẹ Suneo, Ba mẹ Nobita, Mẹ Jaian · Boss: Con ma người phụ nữ 2:15 sáng.",
        controls: "[Space] đọc thoại · Mẹ Jaian: [←/→] đi, [E] đánh · Jaian: [F/H] đi, [G] kết liễu · [TAB] đổi nhân vật (bản kịch bản mở rộng).",
        url: "",
        featured: true
    },
    {
        id: 21,
        title: "Slide in the woods",
        category: "Truyện ma",
        palette: ["#122119", "#1d4230"],
        icon: "🌲",
        thumb: "images/thumb_21_slide-in-the-woods.jpg",
        description: "Shin phát hiện chiếc cầu trượt kỳ bí giữa rừng. Sau 3 lần trượt qua ống, trời đột ngột sập tối và quái vật xuất hiện truy đuổi đến tận ngôi đền cổ.",
        story: "Gồm 7 phòng chơi: sau 3 lần trượt cầu trượt ban ngày, Shin rơi vào khu rừng tối rùng rợn. Cậu phải tìm đèn pin soi đường, nhặt tờ báo cũ kích hoạt quái vật jumpscare và sinh tồn chạy trốn suốt 30 giây để trượt sang Ngôi đền cổ. Tại đây, Shin tiếp cận quả tim quái vật, gỡ 3 sợi xích phong ấn rồi sống sót thêm 15 giây để về đích.",
        characters: "Shin · Phản diện: Quái vật trong rừng.",
        controls: "[WASD] hoặc [Mũi tên] di chuyển · [S] / [↓] chui khỏi ống trượt · [Space] bấm 3 lần gỡ xích · [R] chơi lại.",
        url: ""
    },
    {
        id: 20,
        title: "Cuộc phiêu lưu của Giáo sư Chuối - Phần 1: Ma nữ váy đỏ",
        category: "Truyện ma",
        palette: ["#2c1519", "#6e1c28"],
        icon: "🍌",
        thumb: "images/thumb_20_giao-su-chuoi-1.jpg",
        description: "Đang nghe Mazk kể truyện ma trong phòng tối, nhóm Giáo sư Chuối bắt gặp ma nữ váy đỏ và phải nhờ pháp sư Sơn Đù tổ chức trận đại chiến lúc 3 giờ sáng để phong ấn vào nồi cơm điện.",
        story: "Gồm 8 phòng chơi: sau khi thấy bóng ma nữ váy đỏ xuất hiện trong phòng đọc truyện, cả nhóm mời pháp sư Sơn Đù đến công ty điều tra rồi đi chợ buổi chiều nhặt đồ cúng, 4 cây chổi và cây búa trước 3 giờ sáng. Đúng 3 giờ sáng, trận chiến boss nổ ra; khi con ma yếu dần, Sơn Đù đọc thần chú phong ấn gọn gàng vào nồi cơm điện.",
        characters: "Giáo sư Chuối (Oops Banana), Mazk, Hiha (Mia), Rex, Pháp sư Sơn Đù · Boss: Ma nữ váy đỏ.",
        controls: "[Space] đọc thoại · [Mũi tên] di chuyển thu thập vật phẩm trước 3 giờ sáng và phối hợp đánh boss.",
        url: ""
    },
    {
        id: 19,
        title: "Ghét nhau ném đá (Minigame)",
        category: "Kinh điển",
        palette: ["#282019", "#7a471b"],
        icon: "🪨",
        thumb: "images/thumb_19_ghet-nhau-nem-da.jpg",
        description: "Minigame căn góc ném trúng đối thủ và né các đòn phản công.",
        controls: "[Chuột] hoặc [Mũi tên] căn hướng · [Space] ném.",
        url: ""
    },
    {
        id: 18,
        title: "Vương quốc nguệch ngoạc - 4 dũng sĩ bất ổn (Shin)",
        category: "Doraemon & Shin",
        palette: ["#1b2442", "#43367a"],
        icon: "🖍️",
        thumb: "images/thumb_18_vuong-quoc-nguech-ngoac.jpg",
        description: "Bầu trời Kasukabe chuyển sang nét vẽ bút chì khi Vương quốc Nguệch Ngoạc xâm lấn. Shin cùng 4 người bạn dùng cây bút sáp thần vẽ đồ vật thật để vượt qua 11 màn chơi và đánh bại Sergeant Oni.",
        story: "Mở đầu tại phòng Shin-chan khi cây bút sáp thần biến mọi nét vẽ thành thật. Nhóm Shin lần lượt băng qua Công viên Kasukabe (vẽ tường chắn), Trường Futaba (vẽ cầu vồng), đường phố ngập mực, Quảng trường (triệu hồi Buriburizaemon thủ thành), Nhà máy vẽ theo khuôn mẫu, Cầu thang mây, Cổng Vương quốc Nguệch Ngoạc (vẽ máy bay giấy), Lâu đài và Sân khấu sáng tạo để thi vẽ hạ gục Sergeant Oni.",
        characters: "Shin, Hima, Bố Hiroshi, Masao, Nene, Kazama, Bo, Yuuma, Chú họa sĩ, Buriburizaemon · Phản diện: Lính bút màu, Sergeant Oni.",
        controls: "[Mũi tên] di chuyển · [Space] dùng kỹ năng.",
        url: ""
    },
    {
        id: 17,
        title: "Tom Và Jerry (Chú Rồng Mất Tích)",
        category: "Phiêu lưu",
        palette: ["#242240", "#855218"],
        icon: "🐉",
        thumb: "images/thumb_17_tom-va-jerry.jpg",
        description: "Tom và Jerry tạm gác cuộc rượt đuổi để cùng nhau đưa chú rồng nhỏ đi lạc về nhà an toàn.",
        controls: "[Mũi tên] di chuyển và né chướng ngại vật.",
        url: ""
    },
    {
        id: 16,
        title: "Sự Trỗi Dậy Của Các Vệ Thần",
        category: "Phiêu lưu",
        palette: ["#122938", "#1f4e70"],
        icon: "❄️",
        thumb: "images/thumb_16_rise-of-the-guardians.jpg",
        description: "Đồng hành cùng các Vệ Thần bảo vệ giấc mơ của trẻ em trước thế lực bóng tối.",
        controls: "[Mũi tên] di chuyển · [Space] tung chiêu thức.",
        url: ""
    },
    {
        id: 15,
        title: "Bạch Tuyết",
        category: "Phiêu lưu",
        palette: ["#301a38", "#752443"],
        icon: "🍎",
        thumb: "images/thumb_15_bach-tuyet.jpg",
        description: "Hành trình vượt rừng của nàng Bạch Tuyết, tránh quả táo độc và tìm đến ngôi nhà bảy chú lùn.",
        controls: "[Mũi tên] di chuyển · [Space] đọc thoại.",
        url: ""
    },
    {
        id: 14,
        title: "Paranormal Shark",
        category: "Truyện ma",
        palette: ["#111c29", "#18465e"],
        icon: "🦈",
        thumb: "images/thumb_14_paranormal-shark.jpg",
        description: "Cuộc chạm trán kịch tính dưới lòng đại dương bí ẩn với chú cá mập siêu nhiên.",
        controls: "[Mũi tên] bơi né tránh · [Space] phản đòn.",
        url: ""
    },
    {
        id: 13,
        title: "Xì Trum 2025",
        category: "Phiêu lưu",
        palette: ["#152e59", "#1d5d7a"],
        icon: "🍄",
        thumb: "images/thumb_13_xi-trum-2025.jpg",
        description: "Phiêu lưu cùng ngôi làng Xì Trum phiên bản 2025, vượt thử thách và bảo vệ khu rừng nấm.",
        controls: "[Mũi tên] chạy nhảy và thu thập vật phẩm.",
        url: ""
    },
    {
        id: 12,
        title: "Cuộc phiêu lưu vào thế giới trong tranh (Doraemon)",
        category: "Doraemon & Shin",
        palette: ["#12353b", "#1d6e65"],
        icon: "🖼️",
        thumb: "images/thumb_12_doraemon-the-gioi-trong-tranh.jpg",
        description: "Bước qua bảo bối của Doraemon để khám phá thế giới sắc màu bên trong bức tranh kỳ diệu.",
        controls: "[Mũi tên] di chuyển · [Space] dùng bảo bối.",
        url: ""
    },
    {
        id: 11,
        title: "Nhật ký khủng long (Shin)",
        category: "Doraemon & Shin",
        palette: ["#17301d", "#3d6120"],
        icon: "🦖",
        thumb: "images/thumb_11_nhat-ky-khung-long.jpg",
        description: "Cùng Shin kết bạn với chú khủng long nhỏ và vượt qua các thử thách hài hước.",
        controls: "[Mũi tên] di chuyển · [Space] tương tác.",
        url: ""
    },
    {
        id: 10,
        title: "Đại chiến siêu năng lực (Shin)",
        category: "Doraemon & Shin",
        palette: ["#451d13", "#8a3c1c"],
        icon: "⚡",
        thumb: "images/thumb_10_dai-chien-sieu-nang-luc.jpg",
        description: "Trận chiến siêu năng lực của Shin và các bạn chống lại kẻ xấu bằng sức mạnh đặc biệt.",
        controls: "[Mũi tên] né đòn · [Space] tung chiêu.",
        url: ""
    },
    {
        id: 9,
        title: "Đất rừng phương Nam",
        category: "Phiêu lưu",
        palette: ["#172b23", "#20523d"],
        icon: "🌿",
        thumb: "images/thumb_09_dat-rung-phuong-nam.jpg",
        description: "Hành trình phiêu lưu qua khung cảnh sông nước và rừng tràm miền Tây.",
        controls: "[Mũi tên] di chuyển · [Space] đọc cốt truyện.",
        url: ""
    },
    {
        id: 8,
        title: "Dinh thự rồng (Pororo)",
        category: "Phiêu lưu",
        palette: ["#201e40", "#3d3a75"],
        icon: "🏰",
        thumb: "images/thumb_08_dinh-thu-rong.jpg",
        description: "Theo chân chú chim cánh cụt Pororo khám phá dinh thự rồng bí ẩn và giải cứu bạn bè.",
        controls: "[Mũi tên] di chuyển và vượt chướng ngại vật.",
        url: ""
    },
    {
        id: 7,
        title: "No way up (Pororo)",
        category: "Phiêu lưu",
        palette: ["#141e29", "#1e4b57"],
        icon: "🐧",
        thumb: "",
        description: "Thử thách sinh tồn cùng Pororo và nhóm bạn tìm đường thoát hiểm an toàn.",
        controls: "[Mũi tên] tránh nguy hiểm và tìm lối ra.",
        url: ""
    },
    {
        id: 6,
        title: "Mr.Bean",
        category: "Phiêu lưu",
        palette: ["#331e12", "#7a571e"],
        icon: "🧸",
        thumb: "",
        description: "Những tình huống dở khóc dở cười cùng Mr.Bean và chú gấu bông Teddy.",
        controls: "[Mũi tên] di chuyển · [Space] tương tác.",
        url: ""
    },
    {
        id: 5,
        title: "Open Season",
        category: "Phiêu lưu",
        palette: ["#263318", "#614c21"],
        icon: "🐻",
        thumb: "images/thumb_05_open-season.jpg",
        description: "Chuyến phiêu lưu trong khu rừng của chú gấu Boog và những người bạn động vật.",
        controls: "[Mũi tên] di chuyển và né bẫy.",
        url: ""
    },
    {
        id: 4,
        title: "Super Mario Bros",
        category: "Kinh điển",
        palette: ["#5c1818", "#942b17"],
        icon: "⭐",
        thumb: "",
        description: "Phiên bản Mario đi cảnh kinh điển: nhảy qua ống cống, ăn nấm và chinh phục cột cờ.",
        controls: "[←/→] chạy · [↑] hoặc [Space] nhảy.",
        url: ""
    },
    {
        id: 3,
        title: "Sonic the Hedgehog",
        category: "Kinh điển",
        palette: ["#142a63", "#254b96"],
        icon: "💨",
        thumb: "",
        description: "Chạy tốc độ cao cùng nhím xanh Sonic, thu thập vòng vàng và về đích nhanh nhất.",
        controls: "[←/→] tăng tốc · [Space] nhảy cuộn tròn.",
        url: ""
    },
    {
        id: 2,
        title: "Death Park",
        category: "Truyện ma",
        palette: ["#1f1d1d", "#5c1819"],
        icon: "🎪",
        thumb: "images/thumb_02_death-park.jpg",
        description: "Trò chơi kinh dị lấy bối cảnh công viên bỏ hoang với những màn rượt đuổi hồi hộp.",
        controls: "[Mũi tên] di chuyển và tìm lối thoát.",
        url: ""
    },
    {
        id: 1,
        title: "Space Shooter",
        category: "Kinh điển",
        palette: ["#131829", "#2c3766"],
        icon: "🚀",
        thumb: "",
        description: "Trò chơi bắn phi thuyền ngoài không gian đầu tay của Phong: né thiên thạch và tiêu diệt tàu địch.",
        controls: "[Mũi tên] lái phi thuyền · [Space] bắn đạn.",
        url: ""
    }
];

const state = {
    category: "Tất cả",
    query: ""
};

const dom = {
    creatorPhoto: document.getElementById("creator-photo"),
    guideAvatar: document.getElementById("guide-avatar"),
    viewShowcase: document.getElementById("view-showcase"),
    viewGuide: document.getElementById("view-guide"),
    codeSnippet: document.getElementById("code-snippet"),
    photoPicker: document.getElementById("photo-picker"),
    grid: document.getElementById("games-grid"),
    count: document.getElementById("total-count"),
    filterBar: document.getElementById("filter-bar"),
    search: document.getElementById("search-input"),
    dialog: document.getElementById("game-dialog"),
    dialogTitle: document.getElementById("dialog-title"),
    dialogStatus: document.getElementById("dialog-status"),
    dialogDesc: document.getElementById("dialog-desc"),
    dialogStory: document.getElementById("dialog-story"),
    dialogCharacters: document.getElementById("dialog-characters"),
    dialogControls: document.getElementById("dialog-controls"),
    dialogHint: document.getElementById("dialog-hint")
};

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function formatControls(text) {
    return escapeHtml(text).replace(/\[([^\]]+)\]/g, "<kbd>$1</kbd>");
}

function formatGameNumber(id) {
    return "#" + String(id).padStart(2, "0");
}

function buildCreatorFallback() {
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
            <rect width="800" height="500" fill="#16161a"/>
            <rect x="20" y="20" width="760" height="460" fill="none" stroke="#27272e" stroke-width="2" stroke-dasharray="8 8"/>
            <circle cx="400" cy="185" r="54" fill="#27272e" stroke="#00d46a" stroke-width="3"/>
            <path d="M308 320 C308 265 492 265 492 320" fill="#27272e" stroke="#00d46a" stroke-width="3"/>
            <text x="400" y="388" font-family="system-ui, sans-serif" font-size="22" font-weight="700" fill="#f4f4f6" text-anchor="middle">ẢNH BANNER CỦA TRẦN HIỂU PHONG</text>
            <text x="400" y="420" font-family="ui-monospace, Consolas, monospace" font-size="15" fill="#a1a1aa" text-anchor="middle">Đặt ảnh tại images/hieu-phong.jpg hoặc bấm "Chọn ảnh thử"</text>
        </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function buildGameFallback(game) {
    const code = formatGameNumber(game.id);
    const subtitle = game.status === "in-development" ? "IN DEVELOPMENT " + code : "GAMEMAKER SHOWCASE " + code;
    const accent = game.status === "in-development" ? "#f3c97b" : "#00d46a";
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
            <rect width="640" height="360" fill="${game.palette[0]}"/>
            <polygon points="0,360 640,220 640,360" fill="${game.palette[1]}"/>
            <line x1="24" y1="324" x2="112" y2="324" stroke="${accent}" stroke-width="4"/>
            <text x="320" y="168" font-size="82" text-anchor="middle" dominant-baseline="middle">${game.icon}</text>
            <text x="320" y="294" font-family="ui-monospace, Consolas, monospace" font-size="18" font-weight="700" fill="#f4f4f6" text-anchor="middle">${subtitle}</text>
        </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function initCreatorPhoto() {
    dom.creatorPhoto.addEventListener("error", function () {
        if (dom.creatorPhoto.dataset.fallbackApplied) return;
        dom.creatorPhoto.dataset.fallbackApplied = "1";
        dom.creatorPhoto.src = buildCreatorFallback();
    });
    dom.creatorPhoto.src = CREATOR_PHOTO;
}

function getFilteredGames() {
    const keyword = state.query.toLowerCase();
    return GAMES.filter(function (game) {
        const matchCategory = state.category === "Tất cả" || game.category === state.category;
        const matchQuery = !keyword || game.title.toLowerCase().includes(keyword);
        return matchCategory && matchQuery;
    });
}

function renderCard(game) {
    const src = game.thumb ? game.thumb : buildGameFallback(game);
    const isWip = game.status === "in-development";
    const cardClass = isWip ? "game-card game-card-wip" : "game-card";
    const badgeClass = game.featured ? "tag tag-accent" : "tag";
    const statusBadge = isWip ? '<span class="tag tag-wip">Đang phát triển</span>' : "";
    const btnClass = isWip ? "btn btn-secondary btn-block" : "btn btn-primary btn-block";
    const btnLabel = isWip ? "Đang phát triển · Xem ghi chú" : (game.url ? "Chơi ngay ▶" : "Xem cốt truyện & Chơi ▶");

    return `
        <article class="${cardClass}">
            <div class="thumb">
                <img src="${src}" alt="${escapeHtml(game.title)}" loading="lazy" data-fallback-id="${game.id}">
                <div class="thumb-meta">
                    <span class="${badgeClass}">${formatGameNumber(game.id)}</span>
                    <span class="tag">${escapeHtml(game.category)}</span>
                    ${statusBadge}
                </div>
            </div>
            <div class="card-body">
                <h3 class="card-title">${escapeHtml(game.title)}</h3>
                <p class="card-desc">${escapeHtml(game.description)}</p>
                <p class="controls-note"><strong>Hướng dẫn:</strong> ${formatControls(game.controls)}</p>
                <button type="button" class="${btnClass}" data-play-id="${game.id}">${btnLabel}</button>
            </div>
        </article>
    `;
}

function renderGrid() {
    const list = getFilteredGames();
    dom.count.textContent = String(list.length);

    if (list.length === 0) {
        dom.grid.innerHTML = `
            <div class="empty-state">
                <p>Không tìm thấy trò chơi nào khớp với từ khóa đang nhập.</p>
                <button type="button" class="btn btn-secondary" data-reset-filter="true">Xem lại toàn bộ ${GAMES.length} trò chơi</button>
            </div>
        `;
        return;
    }

    dom.grid.innerHTML = list.map(renderCard).join("");
}

function syncFilterButtons() {
    dom.filterBar.querySelectorAll(".filter-btn").forEach(function (btn) {
        btn.setAttribute("aria-pressed", String(btn.dataset.filter === state.category));
    });
}

function openGame(gameId) {
    const game = GAMES.find(function (item) {
        return item.id === gameId;
    });
    if (!game) return;

    if (game.url && game.url.trim() !== "") {
        window.open(game.url, "_blank", "noopener,noreferrer");
        return;
    }

    const isWip = game.status === "in-development";
    dom.dialogTitle.textContent = formatGameNumber(game.id) + " · " + game.title;
    dom.dialogStatus.hidden = !isWip;
    dom.dialogDesc.textContent = game.description;

    if (game.story) {
        dom.dialogStory.innerHTML = "<strong>Cốt truyện:</strong> " + escapeHtml(game.story);
        dom.dialogStory.hidden = false;
    } else {
        dom.dialogStory.hidden = true;
    }

    if (game.characters) {
        dom.dialogCharacters.innerHTML = "<strong>Nhân vật:</strong> " + escapeHtml(game.characters);
        dom.dialogCharacters.hidden = false;
    } else {
        dom.dialogCharacters.hidden = true;
    }

    dom.dialogControls.innerHTML = "<strong>Hướng dẫn:</strong> " + formatControls(game.controls);

    if (isWip) {
        dom.dialogHint.innerHTML = "Dự án này đang ở trạng thái <strong>Đang phát triển</strong> (Phong mới dựng màn hình Menu sơ khởi rồi chuyển sang dự án khác). Khi hoàn thiện và xuất web, chỉ cần dán link vào <code>games.js</code> và bỏ trường <code>status</code>.";
    } else {
        dom.dialogHint.innerHTML = 'Trò chơi này chưa gắn link trực tuyến. <a href="#huong-dan" data-open-guide>Xem hướng dẫn xuất game lên web của Phong →</a>';
    }

    if (typeof dom.dialog.showModal === "function") {
        dom.dialog.showModal();
    } else {
        dom.dialog.setAttribute("open", "");
    }
}

let previewObjectUrl = null;

dom.photoPicker.addEventListener("change", function (event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    if (previewObjectUrl) {
        URL.revokeObjectURL(previewObjectUrl);
    }
    previewObjectUrl = URL.createObjectURL(file);
    delete dom.creatorPhoto.dataset.fallbackApplied;
    dom.creatorPhoto.src = previewObjectUrl;
});

dom.filterBar.addEventListener("click", function (event) {
    const button = event.target.closest(".filter-btn");
    if (!button) return;

    state.category = button.dataset.filter;
    syncFilterButtons();
    renderGrid();
});

dom.search.addEventListener("input", function (event) {
    state.query = event.target.value.trim();
    renderGrid();
});

document.addEventListener("click", function (event) {
    const playBtn = event.target.closest("[data-play-id]");
    if (playBtn) {
        openGame(Number(playBtn.dataset.playId));
        return;
    }

    if (event.target.closest("[data-reset-filter]")) {
        state.category = "Tất cả";
        state.query = "";
        dom.search.value = "";
        syncFilterButtons();
        renderGrid();
    }
});

// Tự chuyển về ảnh SVG dự phòng nếu ảnh trong thư mục images/ chưa tồn tại
document.addEventListener("error", function (event) {
    const img = event.target;
    if (!(img instanceof HTMLImageElement) || !img.dataset.fallbackId) return;

    const game = GAMES.find(function (item) {
        return item.id === Number(img.dataset.fallbackId);
    });
    if (game) {
        delete img.dataset.fallbackId;
        img.src = buildGameFallback(game);
    }
}, true);

dom.dialog.addEventListener("click", function (event) {
    if (event.target === dom.dialog) {
        dom.dialog.close();
    }
});


// --- ĐIỀU HƯỚNG TRANG CON HƯỚNG DẪN ---
const GUIDE_HASHES = new Set(["#huong-dan", "#buoc-thuc-hanh"]);

function initGuideAvatar() {
    if (!dom.guideAvatar) return;
    dom.guideAvatar.addEventListener("error", function () {
        if (dom.guideAvatar.dataset.fallbackApplied) return;
        dom.guideAvatar.dataset.fallbackApplied = "1";
        dom.guideAvatar.src = buildCreatorFallback();
    });
    dom.guideAvatar.src = GUIDE_AVATAR || CREATOR_PHOTO || buildCreatorFallback();
}

function syncRoute() {
    const hash = window.location.hash || "";
    const isGuide = GUIDE_HASHES.has(hash);

    if (dom.viewShowcase) dom.viewShowcase.hidden = isGuide;
    if (dom.viewGuide) dom.viewGuide.hidden = !isGuide;

    document.querySelectorAll("[data-nav]").forEach(function (link) {
        const active = (link.dataset.nav === "guide") === isGuide;
        if (active) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });

    if (hash === "#huong-dan" || hash === "#top") {
        window.scrollTo({ top: 0 });
    } else if (hash === "#buoc-thuc-hanh") {
        const target = document.getElementById("buoc-thuc-hanh");
        if (target) target.scrollIntoView();
    }
}

let copyTimerId = null;

document.addEventListener("click", function (event) {
    if (event.target.closest("[data-open-guide]")) {
        if (dom.dialog && dom.dialog.open) {
            dom.dialog.close();
        }
        return;
    }

    const copyBtn = event.target.closest("[data-copy-snippet]");
    if (copyBtn && dom.codeSnippet) {
        const text = dom.codeSnippet.textContent || "";
        const finish = function (label) {
            copyBtn.textContent = label;
            clearTimeout(copyTimerId);
            copyTimerId = setTimeout(function () {
                copyBtn.textContent = "Sao chép mẫu";
            }, 1800);
        };

        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
            navigator.clipboard.writeText(text).then(function () {
                finish("Đã sao chép");
            }).catch(function () {
                finish("Không sao chép được");
            });
        } else {
            finish("Chọn & nhấn Ctrl+C");
        }
    }
});

window.addEventListener("hashchange", syncRoute);

initCreatorPhoto();
initGuideAvatar();
renderGrid();
syncRoute();
