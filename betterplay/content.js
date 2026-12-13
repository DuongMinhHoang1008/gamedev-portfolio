window.portfolioVariant = {
  base: "/gamedev-portfolio/betterplay/",
  defaultLanguage: "en",
  languageStorageKey: "betterplay-language",
  profile: {
    cvLinks: [
      { href: "d/UNITY%20GAME%20DEVELOPER.pdf?v=20261116", label: "profile.devCv" },
      { href: "d/DuongMinhHoang_GameDesignerIntern_CV.pdf", label: "profile.designCv" },
    ],
    work: [
      { title: "Shikaku Cats: Number Puzzle", description: "profile.shikaku" },
      { title: "Cookingdom (ABI Games)", description: "profile.cookingdom" },
      { title: "Shuriken Rush", description: "profile.shuriken" },
    ],
    personal: [
      { title: "MissileRally", description: "profile.missileRally" },
      { title: "Dog Simulator", description: "profile.dogSimulator" },
    ],
    skills: [
      { title: "profile.devSkillsTitle", description: "profile.devSkills" },
      { title: "profile.designSkillsTitle", description: "profile.designSkills" },
    ],
  },
  featuredProjects: ["shikaku-cats", "shuriken-rush", "cookingdom"],
  projects: {
    "shikaku-cats": {
      highlight: "shikaku.highlight",
      caseIntro: {
        title: "shikaku.title",
        description: "shikaku.intro",
        screenshots: [
          { src: "img/projects/shikaku-cats-ss2.png", caption: "shikaku.level10" },
          { src: "img/projects/shikaku-cats-ss3.png", caption: "shikaku.level50" },
        ],
      },
    },
    "shuriken-rush": {
      highlight: "shuriken.highlight",
      image: "img/projects/superhot-ss1.png",
      caseIntro: {
        title: "shuriken.title",
        description: "shuriken.intro",
        screenshots: [{ src: "img/projects/superhot-ss1.png", caption: "shuriken.combo" }],
        showContext: true,
        showRelease: true,
      },
    },
    cookingdom: {
      highlight: "cookingdom.highlight",
      caseIntro: {
        title: "cookingdom.title",
        description: "cookingdom.intro",
        screenshots: [{ src: "img/projects/cookingdom-ss2.png", caption: "Chuẩn bị nguyên liệu, cuộn và cắt sushi." }],
      },
    },
  },
  messages: {
    "Dương Minh Hoàng": { vi: "Dương Minh Hoàng", en: "Duong Minh Hoang" },
    "Games": { vi: "Trò chơi", en: "Games" },
    "Case Study": { vi: "Phân tích dự án", en: "Case Study" },
    "GDD": { vi: "Tài liệu thiết kế", en: "Game Design Document" },
    "Mini GDD": { vi: "Tài liệu thiết kế", en: "Mini GDD" },
    "Xem GDD": { vi: "Xem tài liệu thiết kế", en: "View GDD" },
    "Xem Case Study": { vi: "Xem phân tích dự án", en: "View Case Study" },
    "Xem Level Sheet": { vi: "Xem bảng thiết kế màn chơi", en: "View Level Sheet" },
    "about.role": { vi: "Phát triển game Unity + Thiết kế game", en: "Unity Developer + Game Designer" },
    "about.motivation": {
      vi: "Điều khiến tôi háo hức với Better Play Jam là cơ hội làm một trò chơi có sẵn trở nên thú vị hơn. Khi làm lập trình viên Unity, tôi từng đề xuất vài thay đổi cho một game mobile gặp khó khăn trong việc giữ chân người chơi. Từ khi học thêm về thiết kế game, tôi thường tự hỏi mình sẽ tiếp cận bài toán đó khác đi như thế nào.",
      en: "What excites me about Better Play Jam is the chance to make an existing game more enjoyable. As a Unity developer, I once proposed changes to a mobile game that struggled to retain players. Since studying game design, I’ve often wondered how I would approach that problem today.",
    },
    "about.jam": {
      vi: "Trong 48 giờ, tôi muốn kiểm chứng những giả định của mình về điều người chơi thấy thú vị, thử các hướng thiết kế khác nhau và dùng Unity để biến ý tưởng triển vọng nhất thành một prototype có thể chơi thử. Tôi mong được ban giám khảo Gameloft góp ý về cách tôi đưa ra các quyết định thiết kế.",
      en: "In 48 hours, I want to test my assumptions about what players enjoy, explore different design approaches, and use Unity to turn the most promising one into a playable prototype. I’m looking forward to hearing what Gameloft’s judges think of the reasoning behind my design choices.",
    },
    "about.goal": {
      vi: "Từ hồi cấp ba, tôi đã mơ làm ra một trò chơi mà người chơi sẽ nhớ. Tôi muốn dốc sức cho jam lần này và tiến thêm một bước tới mục tiêu đó.",
      en: "Since high school, I’ve dreamed of making a game players remember. I want to give this jam everything I have and take a step toward that goal.",
    },
    "about.resultsTitle": { vi: "Thành tích cuộc thi", en: "Competition results" },
    "about.miro": { vi: "Giải ba MIRO Game Contest 2023 với Tò He", en: "3rd place at MIRO Game Contest 2023 with Tò He" },
    "about.sunflower": { vi: "Top 4 Pixel Sunflower Game Jam 2024 với The Forest Doctor", en: "Top 4 at Pixel Sunflower Game Jam 2024 with The Forest Doctor" },
    "profile.role": { vi: "Phát triển game Unity + Thiết kế game · Hà Nội, Việt Nam", en: "Unity Developer + Game Designer · Hanoi, Vietnam" },
    "profile.devCv": { vi: "CV Unity Game Developer (PDF)", en: "Unity Game Developer CV (PDF)" },
    "profile.designCv": { vi: "CV Game Designer (PDF)", en: "Game Designer CV (PDF)" },
    "profile.summary": {
      vi: "Tôi có 1,5 năm kinh nghiệm phát triển game mobile bằng Unity và C#, tập trung vào game giải đố, casual và hành động. Tôi xây dựng prototype, lập trình gameplay và công cụ làm màn, phân tích hiệu năng và chuẩn bị bản dựng Android. Khi thiết kế màn chơi, tôi dùng playtest và dữ liệu người chơi để điều chỉnh độ khó và nhịp độ.",
      en: "I have 1.5 years of experience building mobile puzzle, casual, and action games with Unity and C#. I prototype mechanics, implement gameplay and level tools, profile performance, and prepare Android builds. When designing levels, I use playtesting and player data to tune difficulty and pacing.",
    },
    "profile.shikaku": {
      vi: "Hoàn thiện gameplay từ bản thử nghiệm, tách phần quản lý dữ liệu thành các thành phần riêng và mở rộng công cụ sinh màn với độ khó tùy chỉnh. Xây dựng đường cong độ khó dựa trên đánh giá tự động, chơi thử và dữ liệu người chơi.",
      en: "Developed the prototype into a playable game, refactored data management, and extended the level generator with configurable difficulty. Shaped the difficulty curve using automated scoring, playtesting, and player data.",
    },
    "profile.cookingdom": {
      vi: "Triển khai các màn nấu ăn trên hệ thống gameplay có sẵn, tái sử dụng logic giữa các màn và phối hợp với artist, tester để tinh chỉnh tương tác và độ khó.",
      en: "Built cooking levels within an existing gameplay system, reused logic across levels, and worked with artists and testers to refine interactions and difficulty.",
    },
    "profile.shuriken": {
      vi: "Tự phát triển hệ thống chiến đấu 3D, sinh kẻ địch, tiến trình mở khóa vũ khí và công cụ tạo màn bằng kéo thả. Dùng Unity Profiler để phân tích hoạt ảnh và render, đồng thời tích hợp SDK và chuẩn bị bản dựng Android.",
      en: "Built the 3D combat, enemy spawning, weapon progression, and drag-and-drop level editor as the solo developer. Used Unity Profiler to investigate animation and rendering costs, integrated SDKs, and prepared the Android build.",
    },
    "profile.personalTitle": { vi: "Dự án cá nhân", en: "Personal projects" },
    "profile.missileRally": {
      vi: "Trong khóa luận về game đua xe multiplayer, tôi cải tiến đồng bộ chuyển động bằng dead reckoning, client-side prediction và server reconciliation.",
      en: "For my multiplayer racing thesis project, I worked on movement synchronization using dead reckoning, client-side prediction, and server reconciliation.",
    },
    "profile.dogSimulator": {
      vi: "Dùng Photon Fusion 2 để tạo và tham gia phòng bằng mã, đồng bộ nhân vật và xử lý người chơi vào hoặc rời phòng.",
      en: "Used Photon Fusion 2 to create and join rooms by code, synchronize characters, and handle players joining or leaving.",
    },
    "profile.devSkillsTitle": { vi: "Lập trình game Unity", en: "Unity Development" },
    "profile.devSkills": {
      vi: "C#, gameplay 2D/3D, công cụ Unity Editor, Unity Profiler, tích hợp SDK, Android build, Git, Netcode for GameObjects, Photon Fusion 2.",
      en: "C#, 2D/3D gameplay, Unity Editor tools, Unity Profiler, SDK integration, Android builds, Git, Netcode for GameObjects, Photon Fusion 2.",
    },
    "profile.designSkillsTitle": { vi: "Thiết kế game và màn chơi", en: "Game & Level Design" },
    "profile.designSkills": {
      vi: "Prototype gameplay, thiết kế màn giải đố và casual, cân bằng độ khó và nhịp độ, GDD và level sheet, playtest, phân tích retention, tỷ lệ chơi lại và điểm rời game.",
      en: "Gameplay prototyping, puzzle and casual level design, difficulty and pacing, GDDs and level sheets, playtesting, and analysis of retention, retries, and drop-off.",
    },
    "shikaku.highlight": { vi: "Thiết kế độ khó và nhịp độ màn chơi", en: "Puzzle difficulty and level pacing" },
    "shikaku.title": { vi: "Tôi sắp xếp độ khó trong Shikaku Cats như thế nào", en: "How I paced difficulty in Shikaku Cats" },
    "shikaku.intro": {
      vi: "Tôi tham gia một đội hai người để phát triển tiếp bản thử nghiệm game giải đố hình chữ nhật. Khi sắp xếp các màn, tôi muốn người chơi có khoảng nghỉ sau những câu đố đòi hỏi nhiều suy luận. Tôi đánh giá độ khó dựa trên số cách đặt hình mà người chơi cần cân nhắc và mức suy luận cần để tìm lời giải. Từ đó, tôi xếp các màn dễ hơn sau những màn khó, rồi kết hợp chấm độ khó tự động, chơi thử nội bộ và rà soát thủ công để chọn và cân bằng màn.",
      en: "I worked in a two-person team on an existing rectangle puzzle prototype. I wanted players to have a breather after boards that demanded more reasoning. I assessed difficulty by how many placements a player had to consider and how much reasoning a solution required. I used easier recovery boards after harder ones and combined automated difficulty scoring, internal playtesting, and manual review to select and balance levels.",
    },
    "shikaku.level10": { vi: "Màn 10 · Kéo để hoàn thành một vùng trên bàn", en: "Level 10 · Drag to complete a region on the board" },
    "shikaku.level50": { vi: "Màn 50 · Bàn lớn hơn với nhiều ô gợi ý", en: "Level 50 · A larger board with more clues" },
    "shuriken.highlight": { vi: "Tự phát triển · Bản thử nghiệm trong 3 ngày · Bản dựng Android trong 3 tuần", en: "Solo development · 3-day prototype · Android build in 3 weeks" },
    "shuriken.title": { vi: "Từ bản thử nghiệm đến bản dựng Android", en: "From prototype to Android build" },
    "shuriken.intro": {
      vi: "Tôi tự phát triển Shuriken Rush, với bản thử nghiệm chơi được trong 3 ngày và bản dựng Android trong 3 tuần. Tôi thiết kế và triển khai chiến đấu bằng thao tác cảm ứng và tiến trình mở khóa vũ khí. Khi người chơi hạ địch liên tiếp, thanh Combo đầy dần và kích hoạt Frenzy, tạo một đợt bùng nổ ngắn mà người chơi tự giành được qua cách chơi.",
      en: "I developed Shuriken Rush solo, with a playable prototype in three days and an Android build in three weeks. I designed and implemented touch combat and weapon progression. Chaining kills fills the Combo gauge and triggers Frenzy, giving players a short burst of power they earn through play.",
    },
    "shuriken.combo": { vi: "Thanh Combo trong một màn Shuriken Rush", en: "The Combo gauge during a Shuriken Rush level" },
    "cookingdom.highlight": { vi: "Triển khai và cân bằng hơn 10 màn chơi", en: "Implemented and balanced 10+ levels" },
    "cookingdom.title": { vi: "Thiết kế và cân bằng thao tác trong màn chơi", en: "Level implementation and balancing" },
    "cookingdom.intro": {
      vi: "Tôi triển khai và cân bằng hơn 10 màn trên hệ thống gameplay đã có. Tôi điều chỉnh thứ tự và độ phức tạp của các bước nấu ăn để người chơi có thể suy ra thao tác tiếp theo từ những hành động quen thuộc và trạng thái của nguyên liệu.",
      en: "I implemented and balanced more than 10 levels within an existing mobile gameplay system. I adjusted the order and complexity of cooking steps so players could work out what to do from familiar actions and ingredient states.",
    },
    "Chuẩn bị nguyên liệu, cuộn và cắt sushi.": { vi: "Các thao tác chuẩn bị và cắt sushi trong Cookingdom", en: "Preparing and cutting sushi in Cookingdom" },
    "Public testing · Android qua Google Play Console · gần 3.000 người chơi.": {
      vi: "Thử nghiệm công khai trên Android qua Google Play Console.",
      en: "Android public testing via Google Play Console.",
    },
    "Tích hợp và cấu hình Firebase Remote Config, AppLovin, AppsFlyer và IAP. Triển khai bản Android và sửa lỗi trong giai đoạn public testing với gần 3.000 người chơi.": {
      vi: "Tích hợp và cấu hình Firebase Remote Config, AppLovin, AppsFlyer và IAP. Triển khai bản Android và sửa lỗi trong giai đoạn thử nghiệm công khai.",
      en: "Integrated and configured Firebase Remote Config, AppLovin, AppsFlyer, and IAP. Deployed the Android build and fixed bugs during public testing.",
    },
    "Hỗ trợ tạo hàng trăm level với cấu hình độ khó tùy chỉnh.": {
      vi: "Hỗ trợ tạo màn chơi theo cấu hình độ khó tùy chỉnh.",
      en: "Supported level generation with configurable difficulty.",
    },
    "Triển khai bản Android qua Google Play Console để public testing với gần 3.000 người chơi.": {
      vi: "Triển khai bản Android qua Google Play Console để thử nghiệm công khai.",
      en: "Deployed the Android build via Google Play Console for public testing.",
    },
    "Thiết kế Difficulty Curve. Mở rộng công cụ sinh Level có thể tùy chỉnh độ khó để tạo khoảng 100 Level. Kết hợp đánh giá tự động, Internal Playtesting và chỉnh sửa thủ công để cân bằng Level. Triển khai gameplay, hiệu ứng và tham gia Public Testing với gần 3.000 người chơi.": {
      vi: "Thiết kế đường cong độ khó. Mở rộng công cụ sinh màn với độ khó tùy chỉnh. Kết hợp chấm điểm tự động, chơi thử nội bộ và chỉnh sửa thủ công để cân bằng màn. Triển khai gameplay, hiệu ứng và tham gia thử nghiệm công khai.",
      en: "Designed the difficulty curve. Extended the level generator with configurable difficulty. Combined automated scoring, internal playtesting, and manual adjustments to balance levels. Implemented gameplay and effects, and supported public testing.",
    },
    "Mở rộng hệ thống sinh level từ DLL có sẵn, bổ sung cấu hình độ khó để tạo hàng trăm level. Triển khai Daily Reward, Daily Quest và phối hợp đưa game lên Google Play Public Testing với gần 3.000 người chơi.": {
      vi: "Mở rộng hệ thống sinh màn từ DLL có sẵn và bổ sung cấu hình độ khó. Triển khai Daily Reward, Daily Quest và phối hợp đưa game lên Google Play để thử nghiệm công khai.",
      en: "Extended the level generator from an existing DLL and added difficulty settings. Implemented Daily Reward and Daily Quest, and helped bring the game to Google Play for public testing.",
    },
  },
};
