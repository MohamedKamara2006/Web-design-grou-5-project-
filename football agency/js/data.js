// Player Data with Age and Club History
const playersData = [
    {
        id: 1,
        name: "Mohamed Kamara",
        position: "Midfielder",
        age: 22,
        nationality: "Sierra Leone",
        image: "../images/mohamed.jpeg",
        stats: {
            matches: 22,
            goals: 8,
            assists: 10
        },
        clubHistory: [
            { club: "East End Lions", years: "2020-2023", appearances: 45 },
            { club: "Bo Rangers", years: "2023-Present", appearances: 22 }
        ],
        bio: "Mohamed Kamara is a versatile midfielder known for his excellent ball control and passing accuracy. He has established himself as a key player for his clubs."
    },
    {
        id: 2,
        name: "Emmanuel Brandon",
        position: "Forward",
        age: 20,
        nationality: "Sierra Leone",
        image: "../images/Emmanuel.jpeg",
        stats: {
            matches: 20,
            goals: 15,
            assists: 5
        },
        clubHistory: [
            { club: "Kallon FC", years: "2019-2022", appearances: 38 },
            { club: "East End Lions", years: "2022-Present", appearances: 20 }
        ],
        bio: "Emmanuel Brandon is a talented young forward with exceptional speed and finishing ability. He's considered one of the most promising strikers in Sierra Leone."
    },
    {
        id: 3,
        name: "Abdul Kamara",
        position: "Defender",
        age: 24,
        nationality: "Sierra Leone",
        image: "../images/abdul.jpeg",
        stats: {
            matches: 15,
            goals: 1,
            assists: 0
        },
        clubHistory: [
            { club: "Ports Authority", years: "2019-2021", appearances: 35 },
            { club: "Bo Rangers", years: "2021-Present", appearances: 15 }
        ],
        bio: "Abdul Kamara is a solid defender with strong positioning and leadership qualities. He's a regular starter for his club and an important part of the defense."
    },
    {
        id: 4,
        name: "John Turay",
        position: "Goalkeeper",
        age: 26,
        nationality: "Sierra Leone",
        image: "../images/john.jpeg",
        stats: {
            matches: 22,
            goals: 0,
            assists: 0,
            cleanSheets: 8
        },
        clubHistory: [
            { club: "Wusum FC", years: "2018-2020", appearances: 40 },
            { club: "Kallon FC", years: "2020-Present", appearances: 22 }
        ],
        bio: "John Turay is an experienced goalkeeper with excellent reflexes and distribution skills. He commands his penalty area with confidence and authority."
    }
];

// Matches Data with Fixtures, Results, and Upcoming Games
const matchesData = {
    upcoming: [
        {
            id: 1,
            homeTeam: "Kallon FC",
            awayTeam: "East End Lions",
            homeImage: "../images/kallon fc.jpeg",
            awayImage: "../images/east end lions.jpeg",
            date: "Dec 15, 2025",
            time: "15:00 GMT",
            stadium: "Siaka Stevens Stadium",
            competition: "League Match"
        },
        {
            id: 2,
            homeTeam: "Wusum FC",
            awayTeam: "Ports Authority",
            homeImage: "../images/wusum.jpeg",
            awayImage: "../images/ports.jpeg",
            date: "Dec 20, 2025",
            time: "16:30 GMT",
            stadium: "National Stadium",
            competition: "League Match"
        },
        {
            id: 3,
            homeTeam: "Luawa FC",
            awayTeam: "Bo Rangers",
            homeImage: "../images/luawa.jpeg",
            awayImage: "../images/bo rangers.jpeg",
            date: "Dec 22, 2025",
            time: "15:00 GMT",
            stadium: "Bo City Stadium",
            competition: "League Match"
        },
        {
            id: 4,
            homeTeam: "Eagles",
            awayTeam: "Bai Bureh Warriors",
            homeImage: "../images/eagles.jpeg",
            awayImage: "../images/bai bureh warriors.jpeg",
            date: "Dec 26, 2025",
            time: "14:00 GMT",
            stadium: "Freetown Sports Complex",
            competition: "Cup Match"
        }
    ],
    results: [
        {
            id: 1,
            homeTeam: "East End Lions",
            awayTeam: "Bo Rangers",
            homeScore: 2,
            awayScore: 1,
            homeImage: "../images/east end lions.jpeg",
            awayImage: "../images/bo rangers.jpeg",
            date: "Dec 8, 2025",
            competition: "League Match"
        },
        {
            id: 2,
            homeTeam: "Kallon FC",
            awayTeam: "Wusum FC",
            homeScore: 3,
            awayScore: 2,
            homeImage: "../images/kallon fc.jpeg",
            awayImage: "../images/wusum.jpeg",
            date: "Dec 5, 2025",
            competition: "League Match"
        },
        {
            id: 3,
            homeTeam: "Ports Authority",
            awayTeam: "Luawa FC",
            homeScore: 1,
            awayScore: 1,
            homeImage: "../images/ports.jpeg",
            awayImage: "../images/luawa.jpeg",
            date: "Dec 1, 2025",
            competition: "League Match"
        }
    ]
};

// Teams and League Table (sample data)
const teamsData = [
    {
        name: "Kallon FC",
        image: "../images/kallon fc.jpeg",
        founded: 2004,
        stadium: "Siaka Stevens Stadium",
        coach: "Amadu Kargbo",
        description: "Kallon FC are a strong side with a focus on youth development.",
        recentForm: ["W","W","D","L","W"]
    },
    {
        name: "East End Lions",
        image: "../images/east end lions.jpeg",
        founded: 1970,
        stadium: "National Stadium",
        coach: "Musa Kamara",
        description: "Historically one of the most successful clubs in the league.",
        recentForm: ["L","W","W","W","D"]
    },
    {
        name: "Bo Rangers",
        image: "../images/bo rangers.jpeg",
        founded: 2018,
        stadium: "Bo City Stadium",
        coach: "Ibrahim Conteh",
        description: "Bo Rangers have rapidly improved and challenge near the top.",
        recentForm: ["D","L","W","W","W"]
    },
    {
        name: "Wusum FC",
        image: "../images/wusum.jpeg",
        founded: 1995,
        stadium: "Wusum Stadium",
        coach: "Paulo Mendes",
        description: "A disciplined defensive unit that frustrates opponents.",
        recentForm: ["W","D","L","D","L"]
    }
];

// leagueTable removed as requested

// Agency Details
const agencyDetails = {
    foundedYear: 2015,
    headquarters: "42 Siaka Stevens Street, Freetown, Sierra Leone",
    email: "info@footballagencysl.com",
    phone: "+232 30 230 347",
    staff: [
        { name: "Mohamed Kamara", role: "Chief Executive Officer", specialization: "Player Development" },
        { name: "Naomi N'Givie Kamara", role: "Head of Operations", specialization: "International Relations" },
        { name: "Henry Bangura", role: "Chief Scout", specialization: "Talent Identification" },
        { name: "Osman Sheriff", role: "Player Manager", specialization: "Contract Negotiations" }
    ],
    achievements: [
        "20+ players signed to international clubs",
        "5 players competing in European leagues",
        "Official partner with 15+ international clubs",
        "Training facility built in 2018",
        "ISO 9001 Certified Agency"
    ]
};
