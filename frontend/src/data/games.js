// const gameData = [
//   // Existing games
//   ["Cyberpunk 2077", "RPG", "PC • PS5", 4.8, 2499],
//   ["Elden Ring", "Action RPG", "PC • Xbox", 4.9, 1799],
//   ["GTA V", "Open World", "PC • PS5", 4.9, 3599],
//   ["Black Myth Wukong", "Adventure", "PC • PS5", 4.7, 1699],

//   // RPG / Action
//   ["The Witcher 3", "RPG", "PC • PS5", 4.9, 1499],
//   ["God of War", "Action Adventure", "PC • PS5", 4.9, 2499],
//   ["Horizon Forbidden West", "Action RPG", "PC • PS5", 4.8, 2999],
//   ["Spider-Man Remastered", "Action Adventure", "PC • PS5", 4.8, 2999],
//   ["Spider-Man 2", "Action Adventure", "PC • PS5", 4.9, 3999],
//   ["Ghost of Tsushima", "Action Adventure", "PC • PS5", 4.9, 2999],
//   ["The Last of Us Part I", "Action Adventure", "PC • PS5", 4.8, 3499],
//   ["Uncharted 4", "Action Adventure", "PC • PS5", 4.8, 2499],
//   ["Resident Evil 4", "Survival Horror", "PC • PS5", 4.9, 2499],
//   ["Resident Evil Village", "Survival Horror", "PC • PS5", 4.8, 1999],
//   ["Assassin's Creed Valhalla", "Action RPG", "PC • PS5", 4.6, 1799],
//   ["Assassin's Creed Mirage", "Action Adventure", "PC • PS5", 4.5, 1999],
//   ["Far Cry 6", "FPS", "PC • PS5", 4.5, 1499],
//   ["Watch Dogs Legion", "Open World", "PC • PS5", 4.4, 1299],
//   ["Hitman 3", "Stealth", "PC • PS5", 4.7, 1799],
//   ["Hogwarts Legacy", "Action RPG", "PC • PS5", 4.8, 2499],
//   ["Starfield", "RPG", "PC • Xbox", 4.5, 2999],
//   ["Baldur's Gate 3", "RPG", "PC • PS5", 4.9, 2999],
//   ["Dragon Age", "RPG", "PC • Xbox", 4.6, 2499],
//   ["Mass Effect Legendary Edition", "RPG", "PC • Xbox", 4.8, 1999],
//   ["Fallout 4", "RPG", "PC • Xbox", 4.7, 999],
//   ["Skyrim", "RPG", "PC • Xbox", 4.9, 999],
//   ["Doom Eternal", "FPS", "PC • PS5", 4.8, 1499],

//   // Fighting / Sports
//   ["Mortal Kombat 1", "Fighting", "PC • PS5", 4.6, 2499],
//   ["Tekken 8", "Fighting", "PC • PS5", 4.8, 2999],
//   ["Street Fighter 6", "Fighting", "PC • PS5", 4.8, 2499],
//   ["Forza Horizon 5", "Racing", "PC • Xbox", 4.9, 2999],
//   ["Forza Motorsport", "Racing", "PC • Xbox", 4.6, 2499],
//   ["Need for Speed Unbound", "Racing", "PC • PS5", 4.5, 1999],
//   ["F1 25", "Racing", "PC • PS5", 4.7, 2999],
//   ["EA Sports FC 25", "Sports", "PC • PS5", 4.5, 2499],
//   ["NBA 2K25", "Sports", "PC • PS5", 4.4, 2499],
//   ["WWE 2K25", "Sports", "PC • PS5", 4.5, 2499],

//   // Survival / Sandbox
//   ["Minecraft", "Sandbox", "PC • Xbox", 4.9, 1999],
//   ["Terraria", "Sandbox", "PC • Xbox", 4.8, 499],
//   ["Stardew Valley", "Simulation", "PC • Xbox", 4.9, 699],
//   ["Palworld", "Survival", "PC • Xbox", 4.5, 1299],
//   ["Valheim", "Survival", "PC", 4.7, 999],
//   ["Rust", "Survival", "PC", 4.6, 1999],
//   ["ARK Survival Ascended", "Survival", "PC • Xbox", 4.4, 2499],
//   ["Subnautica", "Survival", "PC • PS5", 4.8, 999],
//   ["No Man's Sky", "Adventure", "PC • PS5", 4.7, 1999],
//   ["Sea of Thieves", "Adventure", "PC • Xbox", 4.6, 1999],

//   // Multiplayer
//   ["Destiny 2", "FPS", "PC • PS5 • Xbox", 4.6, 0],
//   ["Warframe", "Action", "PC • PS5 • Xbox", 4.7, 0],
//   ["The Division 2", "TPS", "PC • PS5", 4.5, 1499],
//   ["Borderlands 3", "FPS", "PC • PS5 • Xbox", 4.7, 999],
//   ["Diablo IV", "Action RPG", "PC • PS5 • Xbox", 4.6, 2999],
//   ["Path of Exile 2", "Action RPG", "PC", 4.7, 0],
//   ["Counter-Strike 2", "FPS", "PC", 4.8, 0],
//   ["Valorant", "FPS", "PC", 4.7, 0],
//   ["Overwatch 2", "FPS", "PC • Xbox", 4.5, 0],
//   ["Apex Legends", "Battle Royale", "PC • PS5 • Xbox", 4.6, 0],
//   ["PUBG", "Battle Royale", "PC • PS5 • Xbox", 4.5, 999],
//   ["Call of Duty Black Ops 6", "FPS", "PC • PS5 • Xbox", 4.6, 3999],
//   ["Call of Duty Modern Warfare III", "FPS", "PC • PS5 • Xbox", 4.5, 3499],
//   ["Battlefield 2042", "FPS", "PC • PS5 • Xbox", 4.2, 1499],
//   ["Rainbow Six Siege", "FPS", "PC • PS5 • Xbox", 4.7, 999],
//   ["Rocket League", "Sports", "PC • Xbox", 4.8, 0],
//   ["Fall Guys", "Party", "PC • PS5 • Xbox", 4.5, 0],
//   ["Among Us", "Party", "PC • Xbox", 4.4, 199],

//   // JRPG / Souls
//   ["Final Fantasy VII Rebirth", "JRPG", "PC • PS5", 4.9, 3999],
//   ["Final Fantasy XVI", "Action RPG", "PC • PS5", 4.7, 3499],
//   ["Persona 5 Royal", "JRPG", "PC • Xbox", 4.9, 1999],
//   ["Metaphor ReFantazio", "JRPG", "PC • PS5", 4.8, 3499],
//   ["Monster Hunter Wilds", "Action RPG", "PC • PS5 • Xbox", 4.8, 3999],
//   ["Monster Hunter World", "Action RPG", "PC • PS5", 4.8, 1499],
//   ["Sekiro", "Action", "PC • PS5", 4.9, 2499],
//   ["Dark Souls III", "Action RPG", "PC • PS5", 4.9, 1999],
//   ["Dark Souls Remastered", "Action RPG", "PC • PS5", 4.8, 1799],
//   ["Lies of P", "Action RPG", "PC • PS5", 4.7, 2499],
//   ["Armored Core VI", "Action", "PC • PS5", 4.7, 2499],

//   // Horror / Story
//   ["Death Stranding", "Adventure", "PC • PS5", 4.7, 2499],
//   ["Control", "Action Adventure", "PC • PS5", 4.6, 999],
//   ["Alan Wake 2", "Survival Horror", "PC • PS5", 4.8, 2999],
//   ["Metro Exodus", "FPS", "PC • PS5", 4.7, 999],
//   ["Dying Light 2", "Survival", "PC • PS5", 4.5, 1499],
//   ["Dead Space", "Survival Horror", "PC • PS5", 4.8, 2499],
//   ["Days Gone", "Action Adventure", "PC • PS5", 4.6, 1499],
//   ["Detroit Become Human", "Adventure", "PC • PS5", 4.8, 1999],
//   ["Life Is Strange", "Adventure", "PC • PS5", 4.7, 999],
//   ["Stray", "Adventure", "PC • PS5", 4.7, 1499],
//   ["Little Nightmares II", "Horror", "PC • PS5", 4.6, 999],

//   // Indie / Casual
//   ["It Takes Two", "Co-op Adventure", "PC • PS5 • Xbox", 4.9, 1999],
//   ["A Way Out", "Co-op Adventure", "PC • PS5 • Xbox", 4.7, 999],
//   ["Portal 2", "Puzzle", "PC", 4.9, 499],
//   ["Half-Life Alyx", "VR FPS", "PC VR", 4.9, 2499],
//   ["Left 4 Dead 2", "FPS", "PC", 4.8, 499],
//   ["Hades", "Roguelike", "PC • PS5", 4.9, 999],
//   ["Hades II", "Roguelike", "PC", 4.8, 1299],
//   ["Hollow Knight", "Metroidvania", "PC • PS5", 4.9, 699],
//   ["Cuphead", "Platformer", "PC • Xbox", 4.8, 999],
//   ["Celeste", "Platformer", "PC • Xbox", 4.8, 499],
//   ["Ori and the Will of the Wisps", "Platformer", "PC • Xbox", 4.8, 999],
//   ["Dead Cells", "Roguelike", "PC • PS5", 4.8, 999],
//   ["Dave the Diver", "Adventure", "PC • PS5", 4.7, 1299],
//   ["Disco Elysium", "RPG", "PC • PS5", 4.8, 999],

//   // GTA / Open World
//   ["Grand Theft Auto IV", "Open World", "PC", 4.7, 1499],
//   ["Watch Dogs 2", "Open World", "PC • PS5", 4.6, 999],
//   ["Sleeping Dogs", "Open World", "PC • PS5", 4.7, 699],
//   ["Just Cause 4", "Open World", "PC • PS5", 4.4, 999],
//   ["Saints Row", "Open World", "PC • PS5", 4.2, 1299],
//   ["Mafia Definitive Edition", "Open World", "PC • PS5", 4.7, 1999],
//   ["Mafia II Definitive Edition", "Open World", "PC", 4.6, 999],
//   ["Red Dead Redemption 2", "Open World", "PC • PS5", 4.9, 2999],
// ];

// const games = gameData.map(
//   (
//     [title, genre, platform, rating, price],
//     index
//   ) => ({
//     id: index + 1,
//     title,
//     genre,
//     platform,
//     rating,
//     price,

//     // Stable image!
//     // Same game = same image every time
//     image: `https://picsum.photos/seed/game-garage-${index + 1}/400/250`,

//     releaseDate: "2024",
//     developer: "Game Garage Studios",

//     description: `${title} is an exciting ${genre.toLowerCase()} experience available on ${platform}. Explore its world, complete challenging missions and enjoy an immersive gaming experience.`,
//   })
// );

// export default games;