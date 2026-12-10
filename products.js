// ═══════════════════════════════════════════════════════
//  የ ODENAN እቃዎች ዝርዝር (PRODUCTS)
//  አዲስ እቃ ለመጨመር: "እቃ-ጨምር.html" ን ይክፈቱ፣ የሚሰጥዎትን መስመር
//  ከታች ባለው "አዲስ እቃ እዚህ ይለጥፉ" መስመር በላይ ይለጥፉ።
//  እቃ ለማጥፋት: የእቃውን መስመር ሙሉ ይሰርዙ።
// ═══════════════════════════════════════════════════════
const PRODUCTS=[
  {"cat": "light", "img": "chandelier-9005.jpg", "am": "ቻንደሊየር 9005", "en": "Chandelier 9005", "da": "ለሳሎንና ለእንግዳ ክፍል ልዩ ውበት።", "de": "Elegant light for living rooms."},
  {"cat": "light", "img": "chandelier-758.jpg", "am": "ቻንደሊየር 758", "en": "Chandelier 758", "da": "ዘመናዊ ዲዛይን፣ ብሩህ ብርሃን።", "de": "Modern design, bright light."},
  {"cat": "light", "img": "led-lights.jpg", "am": "LED መብራቶች", "en": "LED Lights", "da": "ኃይል ቆጣቢ፣ ረጅም ጊዜ የሚቆዩ።", "de": "Energy-saving and long-lasting."},
  {"cat": "light", "img": "led-panel-light.jpg", "am": "LED ፓነል መብራት", "en": "LED Panel Light", "da": "ክብና ካሬ፣ በተለያየ መጠን።", "de": "Round and square, many sizes."},
  {"cat": "light", "img": "ceiling-panel-lights.jpg", "am": "ጣሪያ ፓነል መብራቶች", "en": "Ceiling Panel Lights", "da": "ለቤት፣ ለቢሮና ለሱቅ ጣሪያ።", "de": "For homes, offices and shops."},
  {"cat": "light", "img": "high-power-led-bulb.jpg", "am": "ከፍተኛ ኃይል LED አምፑል", "en": "High-Power LED Bulb", "da": "ለሰፊ ክፍልና ለሱቅ ደማቅ ብርሃን።", "de": "Bright light for big rooms and shops."},
  {"cat": "light", "img": "led-strip-light.jpg", "am": "LED ስትሪፕ መብራት", "en": "LED Strip Light", "da": "ለጌጥና ለጣሪያ ውበት።", "de": "For decoration and ceiling glow."},
  {"cat": "light", "img": "spot-downlight.jpg", "am": "ስፖት መብራት", "en": "Spot Downlight", "da": "የሚዞር ስፖት፣ ለትኩረት ብርሃን።", "de": "Adjustable spotlight for focus."},
  {"cat": "sw", "img": "usb-socket.jpg", "am": "USB ሶኬት", "en": "USB Socket", "da": "ስልክዎን በቀጥታ ከግድግዳ ይሙሉ።", "de": "Charge your phone straight from the wall."},
  {"cat": "sw", "img": "intermediate-switch.jpg", "am": "ኢንተርሚዲየት ስዊች", "en": "Intermediate Switch", "da": "ከብዙ ቦታ የሚበራ እና የሚጠፋ።", "de": "Control one light from many places."},
  {"cat": "sw", "img": "switches-sockets.jpg", "am": "ስዊች እና ሶኬቶች", "en": "Switches & Sockets", "da": "በብዙ አይነትና ቀለም።", "de": "Many types and colours."},
  {"cat": "sw", "img": "gold-socket-with-usb.jpg", "am": "ወርቃማ ሶኬት ከ USB ጋር", "en": "Gold Socket with USB", "da": "ዘመናዊ ውበት፣ ባለ USB።", "de": "Modern look with USB ports."},
  {"cat": "cable", "img": "wires-cables.jpg", "am": "ሽቦዎች", "en": "Wires & Cables", "da": "ደህንነቱ የተጠበቀ ጥራት ያለው ሽቦ።", "de": "Safe, quality wiring."},
  {"cat": "cable", "img": "hes-coloured-cable.jpg", "am": "HES ባለ ቀለም ሽቦ", "en": "HES Coloured Cable", "da": "መዳብ ሽቦ፣ በተለያዩ ቀለማት።", "de": "Copper wire in many colours."},
  {"cat": "cable", "img": "twin-twisted-wire.jpg", "am": "ባለ ሁለት ሽቦ", "en": "Twin Twisted Wire", "da": "በብዙ ቀለማት ይገኛል።", "de": "Available in many colours."},
  {"cat": "cable", "img": "coloured-tape.jpg", "am": "ባለ ቀለም ቴፕ", "en": "Coloured Tape", "da": "በተለያዩ ቀለማት።", "de": "In many colours."},
  {"cat": "cable", "img": "electrical-tape.jpg", "am": "የኤሌክትሪክ ቴፕ", "en": "Electrical Tape", "da": "ለሽቦ መጠቅለያ፣ ጥቁር ቴፕ።", "de": "Black insulating tape for wiring."},
  {"cat": "cable", "img": "conduit-pipes.jpg", "am": "የሽቦ ማለፊያ ቱቦ", "en": "Conduit Pipes", "da": "ሽቦ ለመከላከልና ለማሳለፍ።", "de": "Protects and routes wiring."},
  {"cat": "out", "img": "street-light.jpg", "am": "የመንገድ መብራት", "en": "Street Light", "da": "ለመንገድ፣ ለግቢና ለሰፈር።", "de": "For roads, compounds and streets."},
  {"cat": "out", "img": "flood-light-100w.jpg", "am": "ፍሎድ መብራት 100W", "en": "Flood Light 100W", "da": "ለግቢና ለውጭ ግድግዳ፣ ውሃ የማያስገባ።", "de": "Waterproof, for yards and outdoor walls."},
  // ⬇⬇⬇ አዲስ እቃ እዚህ በላይ ይለጥፉ (ይህን መስመር አይሰርዙ) ⬆⬆⬆
];
