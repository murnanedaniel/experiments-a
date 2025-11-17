// Empire data extracted from the World GeoHistogram
// Copyright 2010, Michigan Geographic Alliance / Central Michigan University

const empiresData = [
  // Americas
  { name: "Olmec", region: "Americas", startYear: -1200, endYear: -400, color: "#8B7D6B" },
  { name: "Maya", region: "Americas", startYear: -400, endYear: 250, color: "#90EE90" },
  { name: "Classic Maya", region: "Americas", startYear: 250, endYear: 900, color: "#7CFC00" },
  { name: "Toltec", region: "Americas", startYear: 900, endYear: 1150, color: "#9ACD32" },
  { name: "Aztec", region: "Americas", startYear: 1300, endYear: 1521, color: "#6B8E23" },
  { name: "Inca", region: "Americas", startYear: 1400, endYear: 1533, color: "#9370DB" },

  // Europe
  { name: "Celts", region: "Europe", startYear: -800, endYear: 100, color: "#4682B4" },
  { name: "Greece", region: "Europe", startYear: -800, endYear: -146, color: "#87CEEB", regionSpan: ["Europe", "Africa"] },
  { name: "Rome", region: "Europe", startYear: -500, endYear: 476, color: "#9370DB", regionSpan: ["Europe", "Africa", "Middle"] },
  { name: "Angles", region: "Europe", startYear: 400, endYear: 800, color: "#B0C4DE" },
  { name: "Franks", region: "Europe", startYear: 400, endYear: 800, color: "#6495ED" },
  { name: "Huns", region: "Europe", startYear: 370, endYear: 469, color: "#DDA0DD" },
  { name: "Vikings", region: "Europe", startYear: 800, endYear: 1066, color: "#4169E1" },
  { name: "Holy Roman", region: "Europe", startYear: 800, endYear: 1806, color: "#FF8C00" },
  { name: "Byzantium", region: "Europe", startYear: 330, endYear: 1453, color: "#FFD700", regionSpan: ["Europe", "Africa", "Middle"] },
  { name: "Hapsburg", region: "Europe", startYear: 1273, endYear: 1918, color: "#FFA500" },
  { name: "Russ", region: "Europe", startYear: 862, endYear: 1917, color: "#CD853F" },
  { name: "Germany", region: "Europe", startYear: 1871, endYear: 1945, color: "#A0522D" },
  { name: "USSR", region: "Europe", startYear: 1922, endYear: 1991, color: "#DC143C", regionSpan: ["Europe", "C S Asia"] },
  { name: "European Imperialism", region: "Europe", startYear: 1492, endYear: 1960, color: "#4682B4", regionSpan: ["Americas", "Europe", "Africa", "Middle", "C S Asia", "E Asia", "Oceania"] },

  // Africa
  { name: "Old Egypt", region: "Africa", startYear: -3100, endYear: -2181, color: "#FF6347" },
  { name: "Mid Egypt", region: "Africa", startYear: -2055, endYear: -1650, color: "#FF4500" },
  { name: "New Egypt", region: "Africa", startYear: -1550, endYear: -1077, color: "#FF8C00" },
  { name: "Ethiopia", region: "Africa", startYear: -100, endYear: 940, color: "#98FB98" },
  { name: "Ghana", region: "Africa", startYear: 700, endYear: 1240, color: "#90EE90" },
  { name: "Mali", region: "Africa", startYear: 1230, endYear: 1600, color: "#8FBC8F" },
  { name: "Zimbabwe", region: "Africa", startYear: 1220, endYear: 1450, color: "#20B2AA" },
  { name: "Songhai", region: "Africa", startYear: 1464, endYear: 1591, color: "#66CDAA" },

  // Middle East
  { name: "Sumer", region: "Middle", startYear: -4500, endYear: -1900, color: "#F0E68C" },
  { name: "Babylon", region: "Middle", startYear: -1894, endYear: -539, color: "#EEE8AA" },
  { name: "Hittite", region: "Middle", startYear: -1600, endYear: -1178, color: "#F5DEB3" },
  { name: "Assyria", region: "Middle", startYear: -2500, endYear: -609, color: "#DEB887" },
  { name: "Hebrew", region: "Middle", startYear: -1200, endYear: -586, color: "#D2B48C" },
  { name: "Persia", region: "Middle", startYear: -550, endYear: -330, color: "#DAA520", regionSpan: ["Middle", "C S Asia"] },
  { name: "Parthia", region: "Middle", startYear: -247, endYear: 224, color: "#B8860B" },
  { name: "Sasania", region: "Middle", startYear: 224, endYear: 651, color: "#CD853F" },
  { name: "Caliphates", region: "Middle", startYear: 632, endYear: 1258, color: "#9ACD32", regionSpan: ["Africa", "Middle", "C S Asia"] },
  { name: "Emirates", region: "Middle", startYear: 750, endYear: 1258, color: "#ADFF2F" },
  { name: "Khanates", region: "Middle", startYear: 1240, endYear: 1502, color: "#BDB76B" },
  { name: "Ottoman", region: "Middle", startYear: 1299, endYear: 1922, color: "#F0E68C", regionSpan: ["Europe", "Africa", "Middle"] },
  { name: "Safavid", region: "Middle", startYear: 1501, endYear: 1736, color: "#ADFF2F" },
  { name: "Iran", region: "Middle", startYear: 1925, endYear: 2000, color: "#808000" },

  // Central & South Asia
  { name: "Indus Valley", region: "C S Asia", startYear: -3300, endYear: -1300, color: "#DDA0DD" },
  { name: "Maurya", region: "C S Asia", startYear: -322, endYear: -185, color: "#DA70D6" },
  { name: "Kushan", region: "C S Asia", startYear: 30, endYear: 375, color: "#BA55D3" },
  { name: "Gupta", region: "C S Asia", startYear: 320, endYear: 550, color: "#9370DB" },
  { name: "Delhi", region: "C S Asia", startYear: 1206, endYear: 1526, color: "#8B008B" },
  { name: "Mughal", region: "C S Asia", startYear: 1526, endYear: 1857, color: "#FF69B4" },
  { name: "India", region: "C S Asia", startYear: 1947, endYear: 2000, color: "#FF1493" },

  // East Asia
  { name: "Yao", region: "E Asia", startYear: -2357, endYear: -2257, color: "#FFE4B5" },
  { name: "Xia", region: "E Asia", startYear: -2070, endYear: -1600, color: "#FFDAB9" },
  { name: "Shang", region: "E Asia", startYear: -1600, endYear: -1046, color: "#FFB6C1" },
  { name: "Zhou", region: "E Asia", startYear: -1046, endYear: -256, color: "#FFA07A" },
  { name: "Qin", region: "E Asia", startYear: -221, endYear: -206, color: "#FA8072" },
  { name: "Han", region: "E Asia", startYear: -206, endYear: 220, color: "#FF6B9D" },
  { name: "Three Kingdoms", region: "E Asia", startYear: 220, endYear: 280, color: "#DB7093" },
  { name: "Sui", region: "E Asia", startYear: 581, endYear: 618, color: "#C71585" },
  { name: "Tang", region: "E Asia", startYear: 618, endYear: 907, color: "#FF7F50" },
  { name: "Song", region: "E Asia", startYear: 960, endYear: 1279, color: "#FF6347" },
  { name: "Yuan", region: "E Asia", startYear: 1271, endYear: 1368, color: "#4682B4" },
  { name: "Ming", region: "E Asia", startYear: 1368, endYear: 1644, color: "#FF6B6B" },
  { name: "Qing", region: "E Asia", startYear: 1644, endYear: 1912, color: "#FFB6C1" },
  { name: "Yamato", region: "E Asia", startYear: 300, endYear: 710, color: "#FFC0CB" },
  { name: "Silla", region: "E Asia", startYear: 57, endYear: 935, color: "#FFB3BA" },
  { name: "Koryu", region: "E Asia", startYear: 918, endYear: 1392, color: "#FFDFBA" },
  { name: "Tokugawa", region: "E Asia", startYear: 1603, endYear: 1868, color: "#FFFFBA" },
  { name: "Meiji", region: "E Asia", startYear: 1868, endYear: 1912, color: "#BAE1FF" },
  { name: "Japan", region: "E Asia", startYear: 1912, endYear: 1945, color: "#BAFFC9" },
  { name: "China", region: "E Asia", startYear: 1949, endYear: 2000, color: "#DC143C" },

  // Oceania
  { name: "Srivijaya", region: "Oceania", startYear: 650, endYear: 1377, color: "#FFB6C1" },
  { name: "Burma", region: "Oceania", startYear: 1044, endYear: 1287, color: "#DDA0DD" },
  { name: "Indonesia", region: "Oceania", startYear: 1945, endYear: 2000, color: "#FF69B4" },
  { name: "Australia", region: "Oceania", startYear: 1901, endYear: 2000, color: "#87CEEB" },

  // Mongol Empire (spans multiple regions)
  { name: "Mongol", region: "Middle", startYear: 1206, endYear: 1368, color: "#4682B4", regionSpan: ["Middle", "C S Asia", "E Asia", "Europe"] },

  // United States
  { name: "US", region: "Americas", startYear: 1776, endYear: 2000, color: "#191970" },
];

// Regional columns configuration
const regions = [
  { id: "Americas", label: "Americas", x: 0 },
  { id: "Europe", label: "Europe", x: 1 },
  { id: "Africa", label: "Africa", x: 2 },
  { id: "Middle", label: "Middle", x: 3 },
  { id: "C S Asia", label: "C·S Asia", x: 4 },
  { id: "E Asia", label: "E Asia", x: 5 },
  { id: "Oceania", label: "Oceania", x: 6 }
];

// Time scale configuration (non-linear)
// We'll use a function to map years to y-coordinates
function yearToY(year) {
  // Create a non-linear scale that's compressed for ancient times
  // and stretched for recent history
  if (year < -3000) {
    return ((year + 7000) / 4000) * 0.15; // Very compressed for 7000-3000 BCE
  } else if (year < 0) {
    return 0.15 + ((year + 3000) / 3000) * 0.25; // Compressed for 3000-0 BCE
  } else if (year < 1000) {
    return 0.40 + (year / 1000) * 0.25; // Moderately compressed for 0-1000 CE
  } else {
    return 0.65 + ((year - 1000) / 1000) * 0.35; // Stretched for 1000-2000 CE
  }
}
