// =========================================================================
// CATÁLOGO COMPACTO DE PALETAS (GAMAS + PERSONAJES TEMÁTICOS)
// Formato compacto: [nombre, bg, card, primary, primaryDark, textMain, textMuted, border]
// =========================================================================
const mkP = (name, bg, card, primary, primaryDark, textMain, textMuted, border) => ({
  name, bg, card, primary, primaryDark, textMain, textMuted, border
});

const PALETTE_GROUPS = [
  { key: "princesas", label: "Princesas y XV Años (Personajes)", items: [
    mkP("La Bella y la Bestia (Amarillo y Azul)", "#fcf9f0", "#ffffff", "#d4a62a", "#1d3b66", "#232a38", "#6b6552", "#e8dfb8"),
    mkP("La Sirenita - Ariel (Turquesa y Coral)", "#f0f9f8", "#ffffff", "#1ca39b", "#d94e5a", "#1c3332", "#4e6b69", "#c8e6e4"),
    mkP("Frozen - Elsa (Azul Hielo y Plata)", "#f2f8fc", "#ffffff", "#4da6d6", "#2a6f9e", "#1e3240", "#556e80", "#d0e4f2"),
    mkP("Frozen - Anna (Turquesa y Magenta)", "#f5f4f8", "#ffffff", "#9c2b5c", "#1f687a", "#261e2b", "#64566b", "#dfd4e6"),
    mkP("La Princesa y el Sapo - Tiana (Verde y Oro)", "#f3f7f1", "#ffffff", "#4d8c4a", "#a68529", "#1f2e1e", "#586b56", "#d2e2cf"),
    mkP("Princesa Sofía (Lila y Blanco)", "#f8f4fb", "#ffffff", "#8f5cb8", "#6a3c91", "#2b1f36", "#6a5978", "#e2d4ed"),
    mkP("La Bella Durmiente - Aurora (Rosa y Dorado)", "#fcf5f7", "#ffffff", "#d96b98", "#b0843c", "#33222a", "#755b66", "#edd7e0"),
    mkP("Cenicienta (Azul Pastel y Plata)", "#f4f8fc", "#ffffff", "#6ea8d9", "#4278a8", "#202f3d", "#5b6f82", "#d6e4f2"),
    mkP("Rapunzel - Enredados (Lavanda y Dorado)", "#f7f3fa", "#ffffff", "#9b6bc4", "#d1a32e", "#2b2036", "#685878", "#e3d6ed"),
    mkP("Blancanieves (Azul, Rojo y Amarillo)", "#fbf9f5", "#ffffff", "#c92a35", "#1f4788", "#242633", "#63605c", "#e6dfd3"),
    mkP("Jazmín - Aladdín (Turquesa y Oro)", "#f1f9f8", "#ffffff", "#1e968f", "#c99b32", "#1b3332", "#4f6b69", "#c8e3e1"),
    mkP("Valiente - Mérida (Esmeralda y Cobre)", "#f2f6f4", "#ffffff", "#1d6b57", "#c25b2a", "#1b2b27", "#526660", "#d1e0da"),
    mkP("Moana (Turquesa y Coral Tropical)", "#f3f9f8", "#ffffff", "#e06d53", "#1e8f9e", "#2e2622", "#695f59", "#e6d9d1"),
    mkP("Mulan (Rojo Imperial y Jade)", "#faf4f4", "#ffffff", "#b82935", "#2d7a67", "#2e1f21", "#6e5658", "#e8d5d7"),
    mkP("Encanto - Mirabel (Magenta, Verde y Oro)", "#fcf5f8", "#ffffff", "#c72c75", "#1d856f", "#2e1d27", "#6e5263", "#ecd3df"),
    mkP("Pocahontas (Terracota y Turquesa)", "#faf5f1", "#ffffff", "#c26d48", "#2a8c8a", "#30241e", "#705d54", "#e6d6cc"),
    mkP("Raya (Ámbar y Verde Agua)", "#fbf7f0", "#ffffff", "#c47d2b", "#207a78", "#30261b", "#70604e", "#e8dbc8"),
    mkP("Barbie (Rosa Fucsia y Pastel)", "#fdf3f8", "#ffffff", "#e0218a", "#ad1468", "#361c2a", "#785167", "#f2d3e4"),
    mkP("Alicia en el País de las Maravillas", "#f3f8fc", "#ffffff", "#3a8fd1", "#c92a42", "#1e2a38", "#57687a", "#d2e2f0"),
    mkP("Campanita / Hadas (Verde Limón y Oro)", "#f7faf0", "#ffffff", "#7eb530", "#c29b30", "#26301b", "#606e50", "#dce6c8"),
    mkP("Mariposas Monarca (Naranja y Dorado)", "#fcf6f0", "#ffffff", "#d96b27", "#a64a12", "#30221a", "#705a4d", "#ebd7c8")
  ]},
  { key: "xv_anos", label: "XV Años (Gamas y Clásicos)", items: [
    mkP("XV Princesa Rosa y Oro", "#fff5f7", "#ffffff", "#d97a96", "#ad4d6a", "#361e26", "#78535f", "#f0d6de"),
    mkP("XV Rose Gold Imperial", "#fcf4f3", "#ffffff", "#c9847c", "#9c5750", "#362220", "#755855", "#ebd7d4"),
    mkP("XV Bosque Encantado Esmeralda", "#f0f7f4", "#ffffff", "#1e6e54", "#114736", "#132620", "#466359", "#c9e0d7"),
    mkP("XV Noche Estrellada Azul", "#101829", "#19243d", "#d4af37", "#f2d675", "#f2f5fa", "#a8b6cf", "#2c3b5e"),
    mkP("XV Cenicienta Azul Cielo", "#f2f7fc", "#ffffff", "#6ca6d9", "#417bb0", "#1b2a38", "#51697d", "#d2e3f2"),
    mkP("XV Lavanda Real", "#f6f2fb", "#ffffff", "#8f6cb8", "#65438c", "#271d33", "#625373", "#e0d4ee"),
    mkP("XV Rojo Rubí y Dorado", "#fbf3f3", "#ffffff", "#a61c2e", "#75101e", "#2e1418", "#6e494f", "#e8cfd3"),
    mkP("XV Gala Negro y Oro", "#131315", "#1d1d21", "#d4af37", "#f0d475", "#f7f4ed", "#b5aea0", "#33312b"),
    mkP("XV Bella y Bestia Amarillo", "#fcf9f0", "#ffffff", "#c99b26", "#967012", "#302714", "#706244", "#ece1c3"),
    mkP("XV Tiana Verde y Oro", "#f2f7f1", "#ffffff", "#4f8a4b", "#32612f", "#1a2919", "#4e664d", "#d1e3cf"),
    mkP("XV Sirenita Turquesa", "#f0fafa", "#ffffff", "#22a6a6", "#147575", "#142e2e", "#496e6e", "#c8e6e6"),
    mkP("XV Vino Borgoña", "#f9f1f3", "#ffffff", "#751f33", "#4c101e", "#2c1419", "#6b4950", "#e4ccd2"),
    mkP("XV Fucsia Neón Glam", "#fdf2f8", "#ffffff", "#c92a7c", "#941858", "#331424", "#73495e", "#f0cde0"),
    mkP("XV Palo de Rosa Vintage", "#faf3f4", "#ffffff", "#bd8389", "#91585f", "#332224", "#705659", "#e8d5d7"),
    mkP("XV Morado Amatista", "#f6f0fa", "#ffffff", "#7a3e9d", "#52246e", "#261630", "#624b70", "#e0cfeb")
  ]},
  { key: "bodas_gala", label: "Bodas y Gala (Temáticas)", items: [
    mkP("Gran Gatsby (Negro y Oro)", "#f6f5f0", "#ffffff", "#c9a227", "#1e1d1a", "#1c1b18", "#5e5a4f", "#dfd9c5"),
    mkP("Bosque Encantado (Esmeralda y Madera)", "#f3f6f3", "#ffffff", "#2f6b4f", "#7a5b3e", "#1e2b24", "#54665c", "#d3ded7"),
    mkP("Jardín Inglés (Rosa Palo y Salvia)", "#f9f6f5", "#ffffff", "#c98b94", "#6e8c72", "#2f2627", "#6e6163", "#e5dadb"),
    mkP("Boda en la Playa (Arena y Turquesa)", "#f4f8f9", "#ffffff", "#3c9cb0", "#c2a878", "#1f2e33", "#596b70", "#d4e2e6"),
    mkP("Noche Estrellada (Azul Noche y Oro)", "#f2f4fa", "#ffffff", "#213661", "#c9a236", "#1a2236", "#535d75", "#cfd6e8"),
    mkP("Toscana / Viñedo (Vino y Olivo)", "#f8f4f2", "#ffffff", "#7a2c3b", "#6d7847", "#2d2123", "#6b595c", "#e4d7d4"),
    mkP("Elegancia Blanca y Plata", "#f5f6f8", "#ffffff", "#7c8594", "#4f5763", "#20242b", "#5f6673", "#d8dce3"),
    mkP("Boda Clásica Marfil y Oro", "#faf7f2", "#ffffff", "#b08d57", "#8e6e3e", "#2f2a24", "#6e655b", "#e6dfd3"),
    mkP("Boda Champán y Perla", "#f9f6f0", "#ffffff", "#c5a46d", "#9b7b46", "#332e27", "#736b60", "#e8e0d2"),
    mkP("Boda Jardín Verde Olivo", "#f4f6f1", "#ffffff", "#6b7d56", "#4a5a3a", "#262e20", "#5e6856", "#d8dfd1"),
    mkP("Boda Salvia y Eucalipto", "#f1f5f3", "#ffffff", "#5f8575", "#3e5c50", "#202b26", "#566860", "#d1dfd9"),
    mkP("Boda Terracota y Arena", "#fbf5f0", "#ffffff", "#b86b4b", "#8d4b30", "#36251e", "#755d52", "#ead8cf"),
    mkP("Boda Bohemio Pampas", "#f7f2eb", "#fffdf9", "#b58d6d", "#876347", "#33271e", "#6f5f52", "#e3d6c8"),
    mkP("Boda Azul Marino y Oro", "#f2f5f9", "#ffffff", "#1e3a5f", "#10233d", "#16202e", "#4e5d70", "#d2dbe6"),
    mkP("Boda Azul Polvo y Plata", "#f3f6f9", "#ffffff", "#6e8ca8", "#496580", "#1f2a35", "#586878", "#d4dfe9"),
    mkP("Boda Vino Tinto y Champán", "#faf3f4", "#ffffff", "#7a263a", "#531524", "#2e181d", "#6e4e55", "#e6d2d6"),
    mkP("Boda Esmeralda y Dorado", "#f1f7f4", "#ffffff", "#1f6e55", "#124a38", "#142620", "#49635a", "#cbe0d7"),
    mkP("Boda Lavanda y Gris Perla", "#f6f4fa", "#ffffff", "#8472a8", "#5f4e82", "#262033", "#615973", "#dfd9ec"),
    mkP("Boda Palo de Rosa y Marfil", "#faf4f5", "#ffffff", "#c48b91", "#9c6269", "#362527", "#735a5d", "#ebd9dc"),
    mkP("Boda Minimalista Blanco y Negro", "#f5f5f5", "#ffffff", "#2c2c2c", "#111111", "#1a1a1a", "#5c5c5c", "#dcdcdc"),
    mkP("Boda Noche de Gala y Oro", "#141416", "#1e1e22", "#d4af37", "#f0d475", "#f5f1e8", "#b8b0a0", "#35332d"),
    mkP("Boda Playa Turquesa y Arena", "#f1f9f9", "#ffffff", "#2a9d8f", "#1b6e64", "#182e2c", "#4d6b68", "#cde5e2"),
    mkP("Boda Otoño Cobre y Nuez", "#f8f2ec", "#ffffff", "#a65e3e", "#7a3f26", "#302018", "#6e564a", "#e3d1c5")
  ]},
  { key: "bautizo_nina", label: "Bautizo de Niña", items: [
    mkP("Bautizo Niña Rosa Pastel y Oro", "#fff6f8", "#ffffff", "#e09fb0", "#b86f83", "#3b262c", "#7c5e66", "#f2dce2"),
    mkP("Bautizo Niña Palo de Rosa", "#faf3f4", "#ffffff", "#c88d94", "#9e626a", "#362527", "#755b5e", "#ecd9dc"),
    mkP("Bautizo Niña Perla y Blush", "#fdf8f9", "#ffffff", "#d9a9b3", "#ad7884", "#38292c", "#786266", "#f0e1e4"),
    mkP("Bautizo Niña Lila Angelical", "#f9f5fc", "#ffffff", "#b392cc", "#8662a1", "#2e2238", "#6a5978", "#e7dcf0"),
    mkP("Bautizo Niña Durazno y Marfil", "#fff8f4", "#ffffff", "#e6a68a", "#bc785a", "#3b2820", "#7d6155", "#f4dfd4"),
    mkP("Bautizo Niña Rosa Viejo y Beige", "#f9f3f1", "#ffffff", "#b88284", "#8d585a", "#362526", "#735a5b", "#e8d8d6"),
    mkP("Bautizo Niña Coral Suave", "#fff6f4", "#ffffff", "#e28d82", "#b86055", "#3b2320", "#7d5b57", "#f2dad6"),
    mkP("Bautizo Niña Menta y Rosa", "#f5fbf9", "#ffffff", "#7eb8a8", "#538a7b", "#22332e", "#567069", "#d6ebe5"),
    mkP("Bautizo Niña Malva y Plata", "#f7f3f6", "#ffffff", "#a8829a", "#7d5a70", "#30232b", "#6e5c67", "#e5dae1"),
    mkP("Bautizo Niña Algodón de Azúcar", "#fdf6fb", "#ffffff", "#df94c2", "#b36495", "#36202e", "#78576b", "#f1dbea")
  ]},
  { key: "bautizo_nino", label: "Bautizo de Niño", items: [
    mkP("Bautizo Niño Azul Cielo y Plata", "#f2f8fc", "#ffffff", "#6ea8d6", "#457eab", "#1c2b36", "#53697a", "#d4e5f2"),
    mkP("Bautizo Niño Azul Bebé y Marfil", "#f4f9fd", "#ffffff", "#84b6dc", "#5789b0", "#1f2e3a", "#596f80", "#d9e8f4"),
    mkP("Bautizo Niño Azul Polvo y Beige", "#f5f7f9", "#ffffff", "#7393b0", "#4f6d88", "#212b33", "#5b6975", "#d9e1e8"),
    mkP("Bautizo Niño Verde Menta", "#f1faf7", "#ffffff", "#63b39c", "#3f8772", "#1a2f29", "#4f6e65", "#cfe8e0"),
    mkP("Bautizo Niño Azul Acero y Oro", "#f3f6f9", "#ffffff", "#4f7296", "#325170", "#1b2633", "#526375", "#d4dde6"),
    mkP("Bautizo Niño Arena y Celeste", "#f9f7f3", "#ffffff", "#7da2ba", "#53768c", "#283036", "#606a73", "#e2e0da"),
    mkP("Bautizo Niño Salvia Angelical", "#f3f7f4", "#ffffff", "#789982", "#51705a", "#212c24", "#566b5c", "#d7e3da"),
    mkP("Bautizo Niño Azul Rey y Blanco", "#f1f4fa", "#ffffff", "#335c9c", "#1f3e6e", "#172233", "#4c5c75", "#d0dbed"),
    mkP("Bautizo Niño Acua Pastel", "#f1fbfb", "#ffffff", "#5ab3b3", "#388585", "#1a3030", "#4e6e6e", "#cfe8e8"),
    mkP("Bautizo Niño Gris Perla y Oro", "#f5f6f7", "#ffffff", "#8c969e", "#606970", "#25292c", "#5e6469", "#dcdfe2")
  ]},
  { key: "primera_comunion", label: "Primera Comunión", items: [
    mkP("Comunión Clásica Blanco y Oro", "#fbf9f4", "#ffffff", "#c4a25e", "#977738", "#302a20", "#706655", "#e8e0cf"),
    mkP("Comunión Perla y Champán", "#faf7f2", "#ffffff", "#b89b72", "#8c714b", "#2e2820", "#6e6456", "#e5dccd"),
    mkP("Comunión Marfil y Eucalipto", "#f5f7f3", "#ffffff", "#78947c", "#526b56", "#232b24", "#59695b", "#d8e2d9"),
    mkP("Comunión Celeste y Plata", "#f4f8fc", "#ffffff", "#7ea5c9", "#53789c", "#1e2933", "#566878", "#d6e3ef"),
    mkP("Comunión Rosa Palo y Oro", "#fbf5f6", "#ffffff", "#c9969c", "#9e6b71", "#332527", "#735c5f", "#ebd9dc"),
    mkP("Comunión Lavanda y Perla", "#f7f5fb", "#ffffff", "#9c87ba", "#715d8f", "#282233", "#635a73", "#e2dced"),
    mkP("Comunión Trigo y Beige", "#f8f4ec", "#ffffff", "#b8985f", "#8a6d3b", "#2f271c", "#6e6250", "#e3d9c5"),
    mkP("Comunión Olivo y Lino", "#f6f6f0", "#ffffff", "#848e68", "#5c6644", "#292c21", "#626656", "#dddfd2"),
    mkP("Comunión Blanco Puro y Plata", "#f6f7f8", "#ffffff", "#8c96a0", "#5e6872", "#22262a", "#5c646c", "#dde1e5"),
    mkP("Comunión Durazno y Dorado", "#fcf7f2", "#ffffff", "#d9a27e", "#ad7450", "#36271e", "#756053", "#eedcd0")
  ]},
  { key: "confirmacion", label: "Confirmación", items: [
    mkP("Confirmación Vino y Dorado", "#faf3f4", "#ffffff", "#802a3b", "#571724", "#2e191d", "#6e4e54", "#e6d2d6"),
    mkP("Confirmación Terracota y Marfil", "#faf4f0", "#ffffff", "#b86446", "#8a442a", "#33221c", "#705950", "#e8d6ce"),
    mkP("Confirmación Azul Real y Oro", "#f2f5fa", "#ffffff", "#26467a", "#162d52", "#162030", "#4d5c73", "#d1daea"),
    mkP("Confirmación Olivo y Champán", "#f4f6f0", "#ffffff", "#68784e", "#465432", "#242b1d", "#5c6652", "#d8dfd0"),
    mkP("Confirmación Borgoña y Beige", "#f8f2f2", "#ffffff", "#752c36", "#4d171f", "#2d1b1d", "#6b5154", "#e3d1d3"),
    mkP("Confirmación Café y Dorado", "#f7f3ee", "#ffffff", "#7d5a3b", "#573c24", "#2b2017", "#6b5a4d", "#e0d5c9"),
    mkP("Confirmación Petróleo y Plata", "#f1f6f7", "#ffffff", "#2d6473", "#1b434f", "#17262b", "#4d646b", "#cee0e5"),
    mkP("Confirmación Mostaza y Crema", "#fbf8f0", "#ffffff", "#b88e2e", "#8c6818", "#302818", "#70644a", "#e8e0cc"),
    mkP("Confirmación Ciruela y Perla", "#f7f2f7", "#ffffff", "#6e3d6e", "#4a244a", "#2b1c2b", "#685268", "#e2d3e2"),
    mkP("Confirmación Blanco y Oro Sagrado", "#faf8f2", "#ffffff", "#b8953f", "#8c6d24", "#2e271a", "#6e644e", "#e6dec8")
  ]},
  { key: "infantiles_nina", label: "Fiestas Infantiles (Niña)", items: [
    mkP("Unicornio Pastel (Lila, Rosa y Menta)", "#fbf6fc", "#ffffff", "#c96dd8", "#65b5a8", "#2d2133", "#6d5b75", "#e8d8ed"),
    mkP("Arcoíris Boho (Terracota, Mostaza y Salvia)", "#fbf7f3", "#ffffff", "#d47a5a", "#c99a32", "#30251f", "#706057", "#e8dbd0"),
    mkP("Sirena Pastel (Lila y Aqua)", "#f3f9fa", "#ffffff", "#58b8bd", "#a474c9", "#1f3233", "#566e70", "#cfe6e8"),
    mkP("Hello Kitty (Rosa, Rojo y Blanco)", "#fcf4f6", "#ffffff", "#e0486b", "#b82d4d", "#331e23", "#75555d", "#edd4db"),
    mkP("Kuromi (Morado Oscuro y Rosa)", "#f6f3f8", "#ffffff", "#6f3c8c", "#d94f94", "#24192b", "#61516b", "#dfd4e6"),
    mkP("My Melody (Rosa Pastel y Crema)", "#fdf5f8", "#ffffff", "#e889a8", "#c26181", "#332228", "#755c65", "#f0dbe3"),
    mkP("Minnie Mouse (Rojo, Rosa y Negro)", "#fcf4f6", "#ffffff", "#d92b4c", "#262324", "#2e1d20", "#6e565a", "#ebd5d9"),
    mkP("Bluey (Azul Cielo y Naranja)", "#f2f8fc", "#ffffff", "#4a9ed4", "#d98236", "#1d2e3a", "#536978", "#d0e3f0"),
    mkP("Peppa Pig (Rosa Chicle y Celeste)", "#fcf5f8", "#ffffff", "#e36ca0", "#5aa8d9", "#302129", "#705965", "#ecd8e1")
  ]},
  { key: "infantiles_nino", label: "Fiestas Infantiles (Niño)", items: [
    mkP("Mickey Mouse (Rojo, Amarillo y Negro)", "#fbf8f5", "#ffffff", "#cf2929", "#242222", "#262020", "#665a5a", "#e6dad8"),
    mkP("Stitch (Azul Eléctrico y Turquesa)", "#f1f6fc", "#ffffff", "#2f6ec4", "#24a1b5", "#1a283d", "#51647d", "#cddced"),
    mkP("Mario Bros (Rojo, Azul y Amarillo)", "#faf6f5", "#ffffff", "#d92b2b", "#2255a4", "#262021", "#66585a", "#e6d6d6"),
    mkP("Sonic (Azul Rey y Dorado)", "#f1f5fc", "#ffffff", "#1f5bd1", "#d9a223", "#19243b", "#505d78", "#ccd7eb"),
    mkP("Spider-Man (Rojo y Azul Marino)", "#f7f5f8", "#ffffff", "#c9242d", "#1c3c73", "#21232e", "#5b5d6e", "#dad6e0"),
    mkP("Batman (Negro y Amarillo)", "#f5f5f2", "#ffffff", "#2b2b2b", "#d4a619", "#1c1c1a", "#5e5d56", "#dad8ce"),
    mkP("Iron Man / Avengers (Rojo y Oro)", "#faf5f2", "#ffffff", "#a82424", "#c9972c", "#2b1d1b", "#6b5652", "#e6d6d1"),
    mkP("Toy Story - Woody y Buzz (Azul, Verde y Amarillo)", "#f4f9f5", "#ffffff", "#4a9e45", "#6a3c9c", "#1f2e20", "#556b56", "#d2e3d4"),
    mkP("Cars - Rayo McQueen (Rojo y Negro)", "#faf4f4", "#ffffff", "#cf2727", "#2b2929", "#2b1c1c", "#6b5454", "#e6d3d3"),
    mkP("Dinosaurios / Jurassic (Verde y Terracota)", "#f4f7f2", "#ffffff", "#3e7a47", "#b85c35", "#1f2b20", "#576959", "#d4e0d3"),
    mkP("Safari / Selva (Verde Hoja y Arena)", "#f7f6f0", "#ffffff", "#5a7d43", "#b88a4a", "#262b1f", "#616655", "#dde0d0"),
    mkP("Paw Patrol (Azul, Rojo y Amarillo)", "#f3f7fc", "#ffffff", "#2a6cc4", "#d93636", "#1d2a3b", "#54657a", "#d2dfed"),
    mkP("Pokémon / Pikachu (Amarillo y Rojo)", "#fcfaf0", "#ffffff", "#d9a61e", "#c92b2b", "#2e2817", "#70664c", "#eae0c3"),
    mkP("Bob Esponja (Amarillo y Azul)", "#fcfbf0", "#ffffff", "#d4ab17", "#2b8ec9", "#2e2b18", "#6e694f", "#e8e3c5"),
    mkP("Dragon Ball Z (Naranja y Azul)", "#fcf6f0", "#ffffff", "#e06d1f", "#1f4788", "#30231a", "#705b4d", "#ebd7c8"),
    mkP("Minecraft (Verde Creeper y Tierra)", "#f3f7f2", "#ffffff", "#4a9e3c", "#6e4e35", "#1f2b1e", "#566654", "#d2e0d0"),
    mkP("Roblox (Rojo y Gris Oscuro)", "#f6f5f5", "#ffffff", "#c92a2a", "#2e3136", "#1f1f21", "#5e5f63", "#dcdcdc"),
    mkP("Merlina / Wednesday (Negro y Morado)", "#f4f2f7", "#ffffff", "#3b2c4a", "#17141a", "#1d1921", "#5a5263", "#d7d0de")
  ]},
  { key: "dorados", label: "Dorados y Clásicos", items: [
    mkP("Champagne Clásico", "#faf7f2", "#ffffff", "#b08d57", "#8e6e3e", "#2f2a24", "#6e655b", "#e6dfd3"),
    mkP("Oro Imperial", "#f9f5eb", "#ffffff", "#c5a059", "#9a7632", "#2b2418", "#6f634f", "#e4d8be"),
    mkP("Arena y Bronce", "#f6f1ea", "#fffdf9", "#a67c52", "#7d5a38", "#30261e", "#736355", "#dfd4c6"),
    mkP("Marfil y Oro Viejo", "#fcfaf5", "#ffffff", "#9c824c", "#725c31", "#2c2820", "#6c6659", "#e3dccb")
  ]},
  { key: "verdes", label: "Verdes", items: [
    mkP("Salvia Romántico", "#f4f7f4", "#ffffff", "#6f8f72", "#4f6d52", "#263128", "#5e6e60", "#d8e2d8"),
    mkP("Esmeralda de Gala", "#f2f6f4", "#ffffff", "#1f6f5b", "#145041", "#1c2b27", "#526660", "#d2e0da"),
    mkP("Olivo Botánico", "#f6f6ef", "#ffffff", "#7a8450", "#596137", "#2b2e22", "#666b56", "#dcdfcc"),
    mkP("Menta y Eucalipto", "#f2f8f6", "#ffffff", "#4f9a83", "#367360", "#1f302b", "#566e67", "#d1e3dc"),
    mkP("Verde Bosque Oscuro", "#f0f5f1", "#ffffff", "#265436", "#173822", "#16241b", "#4a6152", "#cadbc9"),
    mkP("Verde Jade Elegante", "#f1f8f5", "#ffffff", "#2f8f70", "#1d634d", "#162b24", "#4b6b61", "#cde5dd"),
    mkP("Verde Pistache", "#f5f9f0", "#ffffff", "#84a85d", "#5e7d3c", "#252e1c", "#5e6e4f", "#dce8cf"),
    mkP("Verde Manzana Fresco", "#f3faf0", "#ffffff", "#60a84c", "#3f7a2f", "#1d2e18", "#536e4c", "#d4e8ce")
  ]},
  { key: "verde_acua", label: "Verde Acua, Turquesa y Menta", items: [
    mkP("Verde Acua Clásico", "#f0fbfa", "#ffffff", "#2db3a9", "#1b8078", "#142e2c", "#496e6b", "#c8e8e5"),
    mkP("Turquesa Caribe", "#eefafa", "#ffffff", "#1aa3b0", "#10727c", "#122b2e", "#466b6e", "#c4e5e8"),
    mkP("Verde Menta Pastel", "#f2fbf8", "#ffffff", "#5ec4a7", "#399178", "#1a3029", "#4f7066", "#d1ede5"),
    mkP("Aqua Marina y Plata", "#f1fafb", "#ffffff", "#3daeb8", "#257d85", "#162d30", "#4d6b6e", "#cce6e8"),
    mkP("Tiffany Azul Acua", "#f0fbfa", "#ffffff", "#0abab5", "#078581", "#112b2a", "#446b6a", "#c2eae8"),
    mkP("Agua Marina Suave", "#f3fbfb", "#ffffff", "#69c2c2", "#419191", "#1b3030", "#527070", "#d4ecec"),
    mkP("Teal Profundo Elegante", "#eef5f6", "#ffffff", "#1c757d", "#114e54", "#122628", "#456063", "#c6dde0"),
    mkP("Turquesa Noche y Oro", "#0d1f21", "#152e31", "#3cc9c4", "#7de8e4", "#eefafa", "#9ac2c0", "#24474a")
  ]},
  { key: "rojos", label: "Rojos y Vino", items: [
    mkP("Vino Borgoña", "#faf4f5", "#ffffff", "#8c2d3e", "#691e2c", "#2f2023", "#70585d", "#e8d6d9"),
    mkP("Rojo Pasión Clásico", "#fcf5f5", "#ffffff", "#b8333a", "#8c2228", "#302021", "#725b5c", "#ebd7d8"),
    mkP("Marsala y Marfil", "#f8f3f2", "#fffefe", "#964f4c", "#703633", "#2e2221", "#6d5b59", "#e4d5d3"),
    mkP("Cereza Oscuro", "#f9f3f5", "#ffffff", "#a1244f", "#751738", "#2c1d22", "#6e555d", "#e6d3d9"),
    mkP("Rojo Rubí y Oro", "#faf2f2", "#ffffff", "#9e1b32", "#6e0f20", "#2c1418", "#6b484e", "#e6cdd1"),
    mkP("Rojo Carmesí Elegante", "#fdf3f4", "#ffffff", "#b81d3d", "#821129", "#30151b", "#704b53", "#ecd1d7"),
    mkP("Rojo Terracota", "#fbf4f1", "#ffffff", "#b8503c", "#873323", "#331d19", "#70534d", "#ebd5cf"),
    mkP("Rojo Coral Intenso", "#fff4f2", "#ffffff", "#d94f45", "#a63129", "#361b19", "#75524f", "#f0d5d3"),
    mkP("Rojo Oscuro Noche", "#1c1012", "#29171a", "#d94b5b", "#f28592", "#f7ecee", "#bf9ea3", "#45292e")
  ]},
  { key: "azules", label: "Azules", items: [
    mkP("Azul Marino Real", "#f3f6fa", "#ffffff", "#2c4c7c", "#1d3557", "#1e2938", "#556478", "#d3dce8"),
    mkP("Azul Polvo (Dusty)", "#f4f7fa", "#ffffff", "#5d8aa8", "#3e6682", "#23303a", "#5c6d7a", "#d6e0e8"),
    mkP("Zafiro y Plata", "#f2f5fb", "#ffffff", "#335c9c", "#214070", "#1e2736", "#576478", "#d4dceb"),
    mkP("Celeste Cielo", "#f3f9fc", "#ffffff", "#4c96b8", "#33708d", "#1f3038", "#566e78", "#d2e3eb"),
    mkP("Azul Rey Brillante", "#f1f5fc", "#ffffff", "#2255a4", "#143870", "#142136", "#4b5e7a", "#cfddf0"),
    mkP("Azul Bebé Suave", "#f5fafe", "#ffffff", "#84bce3", "#538db5", "#1e2e3b", "#586f80", "#d9eaf5"),
    mkP("Azul Petróleo Elegante", "#f1f6f7", "#ffffff", "#265c6b", "#163b45", "#152529", "#4a6169", "#cce0e5"),
    mkP("Azul Eléctrico Moderno", "#f0f5ff", "#ffffff", "#2563eb", "#1d4ed8", "#14213d", "#4c5c80", "#cedcff"),
    mkP("Azul Noche Oscuro", "#0d1626", "#152238", "#6ca0e6", "#a0c4f5", "#f0f5fc", "#9db0cc", "#263959")
  ]},
  { key: "morados", label: "Morados y Lila", items: [
    mkP("Lavanda Suave", "#f7f5fa", "#ffffff", "#8c72b0", "#69508c", "#2a2433", "#665c73", "#dfd8e8"),
    mkP("Ciruela Imperial", "#f8f4f9", "#ffffff", "#6f3c7c", "#4f2759", "#2b202e", "#68586b", "#e3d6e6"),
    mkP("Lila Pastel", "#f9f6fb", "#ffffff", "#a685c4", "#7f5f9e", "#2e2636", "#6d6178", "#e5dceb"),
    mkP("Uva y Oro", "#f7f4f8", "#ffffff", "#7b4372", "#582b51", "#2c202a", "#6c5968", "#e3d5e1"),
    mkP("Morado Real y Oro", "#f6f2fa", "#ffffff", "#5e2d8a", "#3e1a5e", "#241630", "#5f4c70", "#dfd2eb"),
    mkP("Amatista Profundo", "#f5f0f9", "#ffffff", "#7c3fa1", "#532370", "#261630", "#614b70", "#dfcee8"),
    mkP("Berenjena de Gala", "#f4f0f5", "#ffffff", "#542a52", "#361835", "#241524", "#5e4a5e", "#dbcedb"),
    mkP("Orquídea Vibrante", "#fbf2fa", "#ffffff", "#b04ca6", "#802f78", "#30172e", "#704d6d", "#ecd1e9"),
    mkP("Uva Oscuro Noche", "#17101f", "#231930", "#b482e0", "#d4b0f5", "#f6f0fa", "#b6a2c7", "#3d2c52")
  ]},
  { key: "rosas", label: "Rosas", items: [
    mkP("Rosa Palo (Blush)", "#fcf6f7", "#ffffff", "#d48c98", "#b06572", "#332528", "#756165", "#eddce0"),
    mkP("Rose Gold", "#fbf5f4", "#ffffff", "#c68b86", "#9e635e", "#322524", "#73605e", "#ebd9d7"),
    mkP("Rosa Viejo Romántico", "#faf4f5", "#ffffff", "#b87482", "#8f515e", "#302326", "#705c60", "#e8d8db"),
    mkP("Rosa Algodón", "#fdf7f9", "#ffffff", "#e09eb5", "#b8728a", "#33262b", "#78626b", "#f0dee5"),
    mkP("Rosa Pastel Clásico", "#fff5f8", "#ffffff", "#e38da6", "#b85c77", "#382128", "#7a5862", "#f2d6df"),
    mkP("Rosa Bebé Tierno", "#fff7fa", "#ffffff", "#eda8be", "#c2748e", "#3b242c", "#7d5c67", "#f5dce4"),
    mkP("Rosa Chicle Divertido", "#fff3f8", "#ffffff", "#e85d99", "#b8356f", "#361725", "#784c60", "#f2d1e0"),
    mkP("Rosa Flamingo", "#fff4f5", "#ffffff", "#e86f7c", "#b84652", "#381a1d", "#785155", "#f2d4d7"),
    mkP("Rosa Peonía", "#fcf2f5", "#ffffff", "#d65e84", "#a3395a", "#331820", "#734d59", "#eed2db")
  ]},
  { key: "palo_de_rosa", label: "Palo de Rosa", items: [
    mkP("Palo de Rosa Clásico", "#faf3f4", "#ffffff", "#c48b91", "#995e65", "#332224", "#705659", "#e8d5d7"),
    mkP("Palo de Rosa y Oro", "#fbf4f5", "#ffffff", "#bd8388", "#8f565b", "#362325", "#73585a", "#ebd7d9"),
    mkP("Palo de Rosa y Gris", "#f7f4f5", "#ffffff", "#b5848c", "#8a5a62", "#302325", "#6b5a5d", "#e3d6d8"),
    mkP("Palo de Rosa Oscuro (Mauve)", "#f7f1f2", "#ffffff", "#9e6870", "#73434a", "#2e1f21", "#695155", "#e0cfd2"),
    mkP("Palo de Rosa y Marfil", "#fcf6f5", "#ffffff", "#cc9698", "#9e686a", "#362525", "#755c5c", "#ebd9d9"),
    mkP("Palo de Rosa y Eucalipto", "#f7f5f4", "#ffffff", "#b88288", "#8c575d", "#302324", "#6b595b", "#e3d7d8"),
    mkP("Palo de Rosa Vintage", "#f8f2f1", "#ffffff", "#b37c7e", "#875254", "#332222", "#6e5657", "#e3d3d3"),
    mkP("Palo de Rosa Champán", "#fbf5f4", "#ffffff", "#c9958e", "#9c6760", "#362422", "#755b58", "#ecd9d6")
  ]},
  { key: "fucsias", label: "Fucsias y Magenta", items: [
    mkP("Fucsia Vibrante", "#fcf4f8", "#ffffff", "#c83278", "#9b1f59", "#301f28", "#705663", "#ecd5e1"),
    mkP("Magenta de Fiesta", "#fbf3f7", "#ffffff", "#b52b73", "#881b54", "#2f1e27", "#6e5462", "#e8d3de"),
    mkP("Bugambilia Mexicana", "#fcf3f6", "#ffffff", "#d43b6f", "#a62451", "#321f26", "#73555f", "#edd4dd"),
    mkP("Frambuesa Elegante", "#faf3f6", "#ffffff", "#a82d62", "#7e1d47", "#2e1e25", "#6d5560", "#e6d4dc"),
    mkP("Rosa Mexicano Vibrante", "#fef2f7", "#ffffff", "#e01a74", "#a60d53", "#361122", "#75465b", "#f2cbe0")
  ]},
  { key: "amarillos", label: "Amarillos y Mostaza", items: [
    mkP("Mostaza y Crema", "#fbf8f1", "#ffffff", "#c9972c", "#9e7217", "#302819", "#73674f", "#e8dfc9"),
    mkP("Girasol y Tierra", "#fcfaf0", "#ffffff", "#d4a62a", "#a87e14", "#2e2817", "#70674c", "#eae2c6"),
    mkP("Miel Cálida", "#faf6ee", "#ffffff", "#c28f38", "#946920", "#2e2618", "#70644d", "#e6dbc5"),
    mkP("Amarillo Mantequilla", "#fdfbf2", "#ffffff", "#b89b44", "#8f7529", "#2e2a1b", "#706953", "#e8e1c8"),
    mkP("Amarillo Dorado Imperial", "#fcf9f0", "#ffffff", "#c99a1e", "#946e0e", "#302612", "#706040", "#ebe0c0"),
    mkP("Amarillo Pastel Suave", "#fffdf4", "#ffffff", "#d9bd57", "#a88d2c", "#302a16", "#706748", "#ede6c9"),
    mkP("Amarillo Ámbar Cálido", "#fcf7ee", "#ffffff", "#cc831b", "#995c0a", "#332210", "#735d42", "#eddac0"),
    mkP("Amarillo Limón Fresco", "#fcfdf2", "#ffffff", "#bfa81d", "#8f7c0c", "#2c2912", "#6b6642", "#eae6c3"),
    mkP("Amarillo y Negro de Gala", "#171612", "#24221a", "#e6b830", "#f5d773", "#faf6eb", "#bdb59c", "#3d3828")
  ]},
  { key: "terracota", label: "Terracota y Cobre", items: [
    mkP("Terracota Boho", "#faf4f0", "#ffffff", "#c06c4d", "#964d32", "#30231d", "#735f56", "#e8d7ce"),
    mkP("Cobre y Marfil", "#f9f4ef", "#ffffff", "#b36b43", "#874c2b", "#2e221b", "#705d52", "#e5d6cb"),
    mkP("Durazno Quemado", "#fbf5f1", "#ffffff", "#cc7d5c", "#a35b3d", "#32241e", "#756158", "#ead8cf"),
    mkP("Óxido Elegante", "#f8f2ef", "#ffffff", "#9e4f36", "#753622", "#2d1f1b", "#6c5852", "#e3d2cb")
  ]},
  { key: "negros", label: "Negros y Elegantes", items: [
    mkP("Negro y Oro", "#f5f4f2", "#ffffff", "#2b2927", "#141312", "#1c1b1a", "#5e5a55", "#dbd8d2"),
    mkP("Gris Oxford y Plata", "#f4f5f7", "#ffffff", "#434c59", "#2a3038", "#1e2228", "#5b626e", "#d6dbe2"),
    mkP("Carbón Minimalista", "#f6f6f6", "#ffffff", "#3a3a3a", "#1a1a1a", "#1a1a1a", "#616161", "#dcdcdc"),
    mkP("Negro y Oro de Lujo (Oscuro)", "#121214", "#1c1c20", "#d4af37", "#f0d475", "#f7f4ed", "#b5aea0", "#33312b"),
    mkP("Negro y Plata Moderno (Oscuro)", "#121316", "#1c1e22", "#b8c0cc", "#e1e6ed", "#f5f7fa", "#a4abb5", "#30343b"),
    mkP("Negro y Rose Gold (Oscuro)", "#171314", "#231d1e", "#d49b94", "#edc4be", "#faf2f0", "#bfa8a4", "#3d3130"),
    mkP("Negro y Rojo Gala (Oscuro)", "#141011", "#1f181a", "#c93847", "#eb6e7b", "#f7eff0", "#b8a0a3", "#3d282b"),
    mkP("Negro y Esmeralda (Oscuro)", "#0f1714", "#182420", "#39a882", "#6fd4b2", "#eff7f4", "#9eb8af", "#283d35"),
    mkP("Negro y Azul Zafiro (Oscuro)", "#0f141e", "#182030", "#4f83cc", "#8ab3ed", "#f0f4fa", "#a0aec4", "#28354f"),
    mkP("Negro y Morado Velvet (Oscuro)", "#16111c", "#221a2b", "#9f6cd4", "#c79ff0", "#f5f0fa", "#b1a0c2", "#3a2c4a")
  ]}
];

const COLOR_PALETTES = Object.fromEntries(PALETTE_GROUPS.map(g => [g.key, g.items]));
