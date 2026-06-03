/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type LanguageType = 'en' | 'he' | 'ru';

export type CyberThemeType = 'neon' | 'matrix' | 'void';

export interface TranslationSchema {
  title: string;
  subtitle: string;
  bio: string;
  badgesTitle: string;
  soundboardTitle: string;
  soundboardToggle: string;
  soundboardOn: string;
  soundboardOff: string;
  diceTitle: string;
  diceRoll: string;
  diceRolling: string;
  cardTitle: string;
  cardBack: string;
  cardFront: string;
  cardResultUno: string;
  cardResultDemon: string;
  neonTheme: string;
  matrixTheme: string;
  voidTheme: string;
  hapticFeedbackActive: string;
  nekoStatusChase: string;
  nekoStatusSleep: string;
}

export const Translations: Record<LanguageType, TranslationSchema> = {
  en: {
    title: "mrJustMax",
    subtitle: "Cyberpunk Specialist & Systems Engineer",
    bio: "Hey! I'm Max — a Linux enthusiast running CachyOS with Hyprland. I love tinkering with my setup, gaming, streaming, and hanging out with the community. Welcome to my corner of the internet! 🐧✨",
    badgesTitle: "Grid Badges",
    soundboardTitle: "Synth Sound Pad",
    soundboardToggle: "Power",
    soundboardOn: "ONLINE",
    soundboardOff: "MUTED",
    diceTitle: "Cyber Dice Roller",
    diceRoll: "Roll Cube",
    diceRolling: "Rolling...",
    cardTitle: "Flipping Card Matrix",
    cardBack: "Quantum Backside",
    cardFront: "Card Revealed",
    cardResultUno: "UNO Reverse! No U.",
    cardResultDemon: "Demon Code: sudo rm -f -m no",
    neonTheme: "Neon Glow",
    matrixTheme: "Matrix Green",
    voidTheme: "Void Red",
    hapticFeedbackActive: "Haptics Enabled",
    nekoStatusChase: "Neko-chase Active",
    nekoStatusSleep: "Sleeping Cat Mode"
  },
  he: {
    title: "mrJustMax",
    subtitle: "מומחה סייברפאנק ומהנדס מערכות",
    bio: "היי! אני מקס — חובב לינוקס המריץ CachyOS עם Hyprland. אני אוהב להתעסק עם ההגדרות שלי, לשחק, לשדר, ולבלות עם הקהילה. ברוכים הבאים לפינה שלי באינטרנט! 🐧✨",
    badgesTitle: "תגי מערכת",
    soundboardTitle: "לוח סאונד סינתטי",
    soundboardToggle: "מצב שמע",
    soundboardOn: "פעיל",
    soundboardOff: "מושתק",
    diceTitle: "מטיל קוביות סייבר",
    diceRoll: "הטל קובייה",
    diceRolling: "מטיל...",
    cardTitle: "מטריצת קלפים מתהפכים",
    cardBack: "צד קוונטי אחורי",
    cardFront: "הקלף נחשף",
    cardResultUno: "קלף הפוך! חזרה אליך.",
    cardResultDemon: "שורת השטן: sudo rm -f -m no",
    neonTheme: "זוהר ניאון",
    matrixTheme: "מטריקס ירוק",
    voidTheme: "ריק אדום",
    hapticFeedbackActive: "רטט פעיל",
    nekoStatusChase: "חתול במרדף",
    nekoStatusSleep: "חתול ישן"
  },
  ru: {
    title: "mrJustMax",
    subtitle: "Гиперсетевой Инженер и Киберпанк-Специалист",
    bio: "Привет! Я Макс — энтузиаст Linux, который использует CachyOS с Hyprland. Обожаю возиться со своей системой, играть, стримить и проводить время с сообществом. Добро пожаловать в мой уголок интернета! 🐧✨",
    badgesTitle: "Системные Бейджи",
    soundboardTitle: "Синтезаторный Звуковой Пад",
    soundboardToggle: "Звук",
    soundboardOn: "В СЕТИ",
    soundboardOff: "ВЫКЛ",
    diceTitle: "Кибер-Кости",
    diceRoll: "Бросить Куб",
    diceRolling: "Крутим...",
    cardTitle: "Переворот Карты Судьбы",
    cardBack: "Квантовая Сторона",
    cardFront: "Карта Открыта",
    cardResultUno: "UNO Reverse! Обратка.",
    cardResultDemon: "Код Демона: sudo rm -f -m no",
    neonTheme: "Неон",
    matrixTheme: "Матрица",
    voidTheme: "Пустота",
    hapticFeedbackActive: "Отдача Активна",
    nekoStatusChase: "Кот Охотится",
    nekoStatusSleep: "Кот Спит"
  }
};
