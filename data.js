const GAMES_DATA = [
    {
        id: "pubg",
        name: "PUBG Mobile",
        currency: "UC",
        inputLabel: "Player ID (معرف اللاعب)",
        inputPlaceholder: "مثال: 5123456789",
        image: "images/pubg.jpg",
        badge: "الأكثر طلباً",
        packages: [
            { id: "pubg-60", amount: "60 UC", price: 55 },
            { id: "pubg-325", amount: "325 UC", price: 270 },
            { id: "pubg-660", amount: "660 UC", price: 530 },
            { id: "pubg-1800", amount: "1,800 UC", price: 1420 }
        ]
    },
    {
        id: "roblox",
        name: "Roblox",
        currency: "Robux",
        inputLabel: "اسم الحساب (Username)",
        inputPlaceholder: "مثال: MahmoudVx_Play",
        image: "images/roblox.jpg",
        badge: "شحن فوري",
        packages: [
            { id: "rbx-80", amount: "80 Robux", price: 70 },
            { id: "rbx-400", amount: "400 Robux", price: 310 },
            { id: "rbx-800", amount: "800 Robux", price: 590 },
            { id: "rbx-1700", amount: "1,700 Robux", price: 1180 }
        ]
    },
    {
        id: "freefire",
        name: "Free Fire",
        currency: "Diamonds",
        inputLabel: "Player UID",
        inputPlaceholder: "مثال: 198472615",
        image: "images/freefire.jpg",
        badge: "جواهر",
        packages: [
            { id: "ff-110", amount: "110 Diamonds", price: 60 },
            { id: "ff-231", amount: "231 Diamonds", price: 120 },
            { id: "ff-583", amount: "583 Diamonds", price: 295 },
            { id: "ff-1188", amount: "1,188 Diamonds", price: 580 }
        ]
    },
    {
        id: "efootball",
        name: "eFootball",
        currency: "Coins",
        inputLabel: "Konami ID / البريد أو المعرف",
        inputPlaceholder: "مثال: efootball_user123",
        image: "images/efootball.jpg",
        badge: "كوينز",
        packages: [
            { id: "ef-130", amount: "130 Coins", price: 65 },
            { id: "ef-300", amount: "300 Coins", price: 145 },
            { id: "ef-1040", amount: "1,040 Coins", price: 470 },
            { id: "ef-2130", amount: "2,130 Coins", price: 920 }
        ]
    },
    {
        id: "codm",
        name: "Call of Duty Mobile",
        currency: "CP",
        inputLabel: "Player ID / UID",
        inputPlaceholder: "مثال: 67482910482716",
        image: "images/codm.jpg",
        badge: "CP",
        packages: [
            { id: "cod-80", amount: "80 CP", price: 60 },
            { id: "cod-420", amount: "420 CP", price: 285 },
            { id: "cod-880", amount: "880 CP", price: 560 },
            { id: "cod-2400", amount: "2,400 CP", price: 1450 }
        ]
    },
    {
        id: "valorant",
        name: "Valorant",
        currency: "VP",
        inputLabel: "Riot ID (#Tag)",
        inputPlaceholder: "مثال: Nasser#EG1",
        image: "images/valorant.jpg",
        badge: "VP",
        packages: [
            { id: "val-475", amount: "475 VP", price: 260 },
            { id: "val-1000", amount: "1,000 VP", price: 520 },
            { id: "val-2050", amount: "2,050 VP", price: 1020 },
            { id: "val-3650", amount: "3,650 VP", price: 1780 }
        ]
    }
];

const THEME_COLORS = [
    { id: "blue", name: "أزرق نيون", accent: "#0a84ff", soft: "rgba(10, 132, 255, 0.16)" },
    { id: "purple", name: "بنفسجي جيمرز", accent: "#a855f7", soft: "rgba(168, 85, 247, 0.16)" },
    { id: "emerald", name: "أخضر زمردي", accent: "#10b981", soft: "rgba(16, 185, 129, 0.16)" },
    { id: "orange", name: "برتقالي ناري", accent: "#f97316", soft: "rgba(249, 115, 22, 0.16)" },
    { id: "crimson", name: "أحمر قرمزي", accent: "#ef4444", soft: "rgba(239, 68, 68, 0.16)" }
];