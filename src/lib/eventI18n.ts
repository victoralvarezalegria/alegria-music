import type { Language } from "@/lib/translations";

// Translations for the event, project, video and caption data that pages keep in English.
// trEvent() tries the whole string first, then each " · " segment. Proper names
// (orchestras, festivals, universities, people) are not listed and stay as written.
type Tr = Partial<Record<Exclude<Language, "en">, string>>;

const D: Record<string, Tr> = {
  // Event types
  ENGAGEMENT:  { es: "COMPROMISO", fi: "ESIINTYMINEN", ko: "일정", zh: "演出邀约", ja: "出演", th: "งานแสดง", ar: "ارتباط فني" },
  CONGRESS:    { es: "CONGRESO", fi: "KONGRESSI", ko: "콩그레스", zh: "大会", ja: "コングレス", th: "การประชุม", ar: "مؤتمر" },
  CONCERT:     { es: "CONCIERTO", fi: "KONSERTTI", ko: "콘서트", zh: "音乐会", ja: "コンサート", th: "คอนเสิร์ต", ar: "حفل" },
  MASTERCLASS: { es: "CLASE MAGISTRAL", fi: "MESTARIKURSSI", ko: "마스터클래스", zh: "大师班", ja: "マスタークラス", th: "มาสเตอร์คลาส", ar: "درس متقدم" },
  RECORDING:   { es: "GRABACIÓN", fi: "ÄÄNITYS", ko: "녹음", zh: "录音", ja: "レコーディング", th: "บันทึกเสียง", ar: "تسجيل" },
  ORCHESTRA:   { es: "ORQUESTA", fi: "ORKESTERI", ko: "오케스트라", zh: "乐团", ja: "オーケストラ", th: "ออร์เคสตรา", ar: "أوركسترا" },
  FESTIVAL:    { es: "FESTIVAL", fi: "FESTIVAALI", ko: "페스티벌", zh: "音乐节", ja: "フェスティバル", th: "เทศกาล", ar: "مهرجان" },
  TOUR:        { es: "GIRA", fi: "KIERTUE", ko: "투어", zh: "巡演", ja: "ツアー", th: "ทัวร์", ar: "جولة" },
  TBA:         { es: "POR CONFIRMAR", fi: "TARKENTUU", ko: "미정", zh: "待定", ja: "未定", th: "รอประกาศ", ar: "يُعلن لاحقاً" },

  // Generic words in event names and captions
  "Masterclass":               { es: "Clase magistral", fi: "Mestarikurssi", ko: "마스터클래스", zh: "大师班", ja: "マスタークラス", th: "มาสเตอร์คลาส", ar: "درس متقدم" },
  "Soloist":                   { es: "Solista", fi: "Solisti", ko: "솔리스트", zh: "独奏", ja: "ソリスト", th: "ศิลปินเดี่ยว", ar: "عازف منفرد" },
  "Recording":                 { es: "Grabación", fi: "Äänitys", ko: "녹음", zh: "录音", ja: "レコーディング", th: "บันทึกเสียง", ar: "تسجيل" },
  "Recording Sessions":        { es: "Sesiones de grabación", fi: "Äänityssessiot", ko: "녹음 세션", zh: "录音工作", ja: "レコーディング・セッション", th: "เซสชันบันทึกเสียง", ar: "جلسات تسجيل" },
  "Engagement":                { es: "Compromiso profesional", fi: "Esiintyminen", ko: "공연 일정", zh: "演出邀约", ja: "出演", th: "งานแสดง", ar: "ارتباط فني" },
  "End of Season":             { es: "Fin de temporada", fi: "Kauden päätös", ko: "시즌 피날레", zh: "乐季闭幕", ja: "シーズン最終公演", th: "ปิดฤดูกาล", ar: "ختام الموسم" },
  "Last Concert of the Season":{ es: "Último concierto de la temporada", fi: "Kauden viimeinen konsertti", ko: "시즌 마지막 콘서트", zh: "乐季最后一场音乐会", ja: "シーズン最後のコンサート", th: "คอนเสิร์ตสุดท้ายของฤดูกาล", ar: "الحفل الأخير في الموسم" },
  "Season Residency":          { es: "Residencia de temporada", fi: "Kauden residenssi", ko: "시즌 레지던시", zh: "乐季驻团", ja: "シーズン・レジデンシー", th: "ศิลปินประจำฤดูกาล", ar: "إقامة فنية للموسم" },
  "Orchestral Project":        { es: "Proyecto orquestal", fi: "Orkesteriprojekti", ko: "오케스트라 프로젝트", zh: "乐团项目", ja: "オーケストラ・プロジェクト", th: "โปรเจกต์ออร์เคสตรา", ar: "مشروع أوركسترالي" },
  "World Premiere":            { es: "Estreno mundial", fi: "Maailman kantaesitys", ko: "세계 초연", zh: "世界首演", ja: "世界初演", th: "รอบปฐมทัศน์โลก", ar: "عرض عالمي أول" },
  "Vappu Concert":             { es: "Concierto de Vappu", fi: "Vappukonsertti", ko: "바푸 콘서트", zh: "五朔节音乐会", ja: "ヴァップ・コンサート", th: "คอนเสิร์ตวัปปู", ar: "حفل فابّو" },
  "Japan & South Korea Tour":  { es: "Gira por Japón y Corea del Sur", fi: "Japanin ja Etelä-Korean kiertue", ko: "일본·한국 투어", zh: "日本与韩国巡演", ja: "日本・韓国ツアー", th: "ทัวร์ญี่ปุ่นและเกาหลีใต้", ar: "جولة اليابان وكوريا الجنوبية" },
  "More information coming soon": { es: "Más información próximamente", fi: "Lisätietoja tulossa pian", ko: "추가 정보는 곧 공개됩니다", zh: "更多信息即将公布", ja: "詳細は近日公開", th: "ข้อมูลเพิ่มเติมเร็วๆ นี้", ar: "مزيد من المعلومات قريباً" },
  "Cancelled":                 { es: "Cancelado", fi: "Peruttu", ko: "취소됨", zh: "已取消", ja: "中止", th: "ยกเลิก", ar: "أُلغي" },
  "After Concert":             { es: "Tras el concierto", fi: "Konsertin jälkeen", ko: "공연 후", zh: "音乐会后", ja: "終演後", th: "หลังคอนเสิร์ต", ar: "بعد الحفل" },
  "Colombia Tour 2026":        { es: "Gira por Colombia 2026", fi: "Kolumbian kiertue 2026", ko: "콜롬비아 투어 2026", zh: "2026哥伦比亚巡演", ja: "コロンビア・ツアー2026", th: "ทัวร์โคลอมเบีย 2026", ar: "جولة كولومبيا 2026" },
  "Masterclass Italy":         { es: "Clase magistral en Italia", fi: "Mestarikurssi Italiassa", ko: "이탈리아 마스터클래스", zh: "意大利大师班", ja: "イタリア・マスタークラス", th: "มาสเตอร์คลาสที่อิตาลี", ar: "درس متقدم في إيطاليا" },
  "Masterclass for Young Talents in Valencia": { es: "Clase magistral para jóvenes talentos en Valencia", fi: "Mestarikurssi nuorille lahjakkuuksille Valenciassa", ko: "발렌시아 청소년 영재 마스터클래스", zh: "瓦伦西亚青年才俊大师班", ja: "バレンシア 若手奏者のためのマスタークラス", th: "มาสเตอร์คลาสสำหรับเยาวชนผู้มีพรสวรรค์ที่บาเลนเซีย", ar: "درس متقدم للمواهب الشابة في فالنسيا" },
  "Trombonanza Festival, Santa Fe, Argentina": { es: "Festival Trombonanza, Santa Fe, Argentina", fi: "Trombonanza-festivaali, Santa Fe, Argentiina", ko: "트롬보난자 페스티벌, 아르헨티나 산타페", zh: "阿根廷圣菲 Trombonanza 音乐节", ja: "トロンボナンサ・フェスティバル(アルゼンチン、サンタフェ)", th: "เทศกาล Trombonanza ซานตาเฟ อาร์เจนตินา", ar: "مهرجان ترومبونانثا، سانتا في، الأرجنتين" },
  "Żywieckie Suwakowanie Festival, Poland": { es: "Festival Żywieckie Suwakowanie, Polonia", fi: "Żywieckie Suwakowanie -festivaali, Puola", ko: "지비에츠키에 수바코바니에 페스티벌, 폴란드", zh: "波兰 Żywieckie Suwakowanie 音乐节", ja: "ジヴィエツキエ・スヴァコヴァニエ・フェスティバル(ポーランド)", th: "เทศกาล Żywieckie Suwakowanie โปแลนด์", ar: "مهرجان جيفيتسكيه سوفاكوفانيه، بولندا" },
  "Tuba":                      { es: "Tuba", fi: "Tuuba", ko: "튜바", zh: "大号", ja: "チューバ", th: "ทูบา", ar: "توبا" },
  "Trombone":                  { es: "Trombón", fi: "Pasuuna", ko: "트롬본", zh: "长号", ja: "トロンボーン", th: "ทรอมโบน", ar: "ترومبون" },
  "4 conservatories — USA":    { es: "4 conservatorios — EE. UU.", fi: "4 konservatoriota — Yhdysvallat", ko: "미국 음악원 4곳", zh: "美国4所音乐学院", ja: "アメリカの音楽院4校", th: "4 คอนเซอร์วาทอรี — สหรัฐอเมริกา", ar: "4 معاهد موسيقية — الولايات المتحدة" },

  // Places
  "Valencia":          { ko: "발렌시아", zh: "瓦伦西亚", ja: "バレンシア", th: "บาเลนเซีย", ar: "فالنسيا" },
  "UAE National Orchestra": { es: "Orquesta Nacional de los Emiratos Árabes Unidos", fi: "Arabiemiirikuntien kansallisorkesteri", ko: "아랍에미리트 국립 오케스트라", zh: "阿联酋国家管弦乐团", ja: "UAE国立管弦楽団", ar: "الأوركسترا الوطنية لدولة الإمارات" },
  "Geneva":            { es: "Ginebra", fi: "Geneve", ko: "제네바", zh: "日内瓦", ja: "ジュネーヴ", th: "เจนีวา", ar: "جنيف" },
  "Switzerland":       { es: "Suiza", fi: "Sveitsi", ko: "스위스", zh: "瑞士", ja: "スイス", th: "สวิตเซอร์แลนด์", ar: "سويسرا" },
  "Bétera, Valencia":  { es: "Bétera, Valencia", fi: "Bétera, Valencia", ko: "발렌시아 베테라", zh: "瓦伦西亚贝特拉", ja: "バレンシア、ベテラ", th: "เบเตรา บาเลนเซีย", ar: "بيتيرا، فالنسيا" },
  "Spain":             { es: "España", fi: "Espanja", ko: "스페인", zh: "西班牙", ja: "スペイン", th: "สเปน", ar: "إسبانيا" },
  "Helsinki":          { ko: "헬싱키", zh: "赫尔辛基", ja: "ヘルシンキ", th: "เฮลซิงกิ", ar: "هلسنكي" },
  "Finland":           { es: "Finlandia", fi: "Suomi", ko: "핀란드", zh: "芬兰", ja: "フィンランド", th: "ฟินแลนด์", ar: "فنلندا" },
  "Medellín":          { ko: "메데인", zh: "麦德林", ja: "メデジン", th: "เมเดยิน", ar: "ميديلين" },
  "Colombia":          { fi: "Kolumbia", ko: "콜롬비아", zh: "哥伦比亚", ja: "コロンビア", th: "โคลอมเบีย", ar: "كولومبيا" },
  "Cali":              { ko: "칼리", zh: "卡利", ja: "カリ", th: "กาลี", ar: "كالي" },
  "Hong Kong":         { ko: "홍콩", zh: "香港", ja: "香港", th: "ฮ่องกง", ar: "هونغ كونغ" },
  "Povoletto":         { ko: "포볼레토", zh: "波沃莱托", ja: "ポヴォレット", th: "โปโวเลตโต", ar: "بوفوليتو" },
  "Italy":             { es: "Italia", fi: "Italia", ko: "이탈리아", zh: "意大利", ja: "イタリア", th: "อิตาลี", ar: "إيطاليا" },
  "Venice":            { es: "Venecia", fi: "Venetsia", ko: "베네치아", zh: "威尼斯", ja: "ヴェネツィア", th: "เวนิส", ar: "البندقية" },
  "Abu Dhabi":         { ko: "아부다비", zh: "阿布扎比", ja: "アブダビ", th: "อาบูดาบี", ar: "أبوظبي" },
  "UAE":               { es: "EAU", fi: "Arabiemiirikunnat", ko: "아랍에미리트", zh: "阿联酋", ja: "アラブ首長国連邦", th: "สหรัฐอาหรับเอมิเรตส์", ar: "الإمارات" },
  "Abu Dhabi Cultural Foundation": { es: "Fundación Cultural de Abu Dabi", ko: "아부다비 문화재단", zh: "阿布扎比文化基金会", ja: "アブダビ文化財団", th: "มูลนิธิวัฒนธรรมอาบูดาบี", ar: "المجمّع الثقافي في أبوظبي" },
  "Dubai Opera":       { es: "Ópera de Dubái", ko: "두바이 오페라", zh: "迪拜歌剧院", ja: "ドバイ・オペラ", th: "ดูไบโอเปรา", ar: "دبي أوبرا" },
  "NYU Abu Dhabi":     { ko: "뉴욕대 아부다비", zh: "纽约大学阿布扎比分校", ja: "ニューヨーク大学アブダビ校", th: "NYU อาบูดาบี", ar: "جامعة نيويورك أبوظبي" },
  "Santander":         { ko: "산탄데르", zh: "桑坦德", ja: "サンタンデール", th: "ซานตันเดร์", ar: "سانتاندير" },
  "Dubai":             { es: "Dubái", ko: "두바이", zh: "迪拜", ja: "ドバイ", th: "ดูไบ", ar: "دبي" },
  "Poland":            { es: "Polonia", fi: "Puola", ko: "폴란드", zh: "波兰", ja: "ポーランド", th: "โปแลนด์", ar: "بولندا" },
  "Santa Fe":          { ko: "산타페", zh: "圣菲", ja: "サンタフェ", th: "ซานตาเฟ", ar: "سانتا في" },
  "Argentina":         { fi: "Argentiina", ko: "아르헨티나", zh: "阿根廷", ja: "アルゼンチン", th: "อาร์เจนตินา", ar: "الأرجنتين" },
  "Santa Fe, Argentina": { fi: "Santa Fe, Argentiina", ko: "아르헨티나 산타페", zh: "阿根廷圣菲", ja: "アルゼンチン、サンタフェ", th: "ซานตาเฟ อาร์เจนตินา", ar: "سانتا في، الأرجنتين" },
  "Monaco":            { es: "Mónaco", ko: "모나코", zh: "摩纳哥", ja: "モナコ", th: "โมนาโก", ar: "موناكو" },
  "Japan & South Korea": { es: "Japón y Corea del Sur", fi: "Japani ja Etelä-Korea", ko: "일본·한국", zh: "日本与韩国", ja: "日本・韓国", th: "ญี่ปุ่นและเกาหลีใต้", ar: "اليابان وكوريا الجنوبية" },
  "Seoul":             { es: "Seúl", ko: "서울", zh: "首尔", ja: "ソウル", th: "โซล", ar: "سيول" },
  "South Korea":       { es: "Corea del Sur", fi: "Etelä-Korea", ko: "대한민국", zh: "韩国", ja: "韓国", th: "เกาหลีใต้", ar: "كوريا الجنوبية" },
  "Mazatlán, Sinaloa": { ko: "시날로아 마사틀란", zh: "锡那罗亚州马萨特兰", ja: "シナロア州マサトラン", th: "มาซัตลัน ซีนาโลอา", ar: "مازاتلان، سينالوا" },
  "Mexico":            { es: "México", fi: "Meksiko", ko: "멕시코", zh: "墨西哥", ja: "メキシコ", th: "เม็กซิโก", ar: "المكسيك" },
  "Mexico City":       { es: "Ciudad de México", fi: "Mexico City", ko: "멕시코시티", zh: "墨西哥城", ja: "メキシコシティ", th: "เม็กซิโกซิตี", ar: "مكسيكو سيتي" },
  "Campeche":          { ko: "캄페체", zh: "坎佩切", ja: "カンペチェ", th: "กัมเปเช", ar: "كامبيتشي" },
  "Cancún":            { ko: "칸쿤", zh: "坎昆", ja: "カンクン", th: "แคนคูน", ar: "كانكون" },
  "Oaxaca":            { ko: "오악사카", zh: "瓦哈卡", ja: "オアハカ", th: "วาฮากา", ar: "أواكساكا" },
  "Puebla":            { ko: "푸에블라", zh: "普埃布拉", ja: "プエブラ", th: "ปวยบลา", ar: "بويبلا" },
  "Toluca":            { ko: "톨루카", zh: "托卢卡", ja: "トルーカ", th: "โตลูกา", ar: "تولوكا" },
  "Bangkok":           { es: "Bangkok", ko: "방콕", zh: "曼谷", ja: "バンコク", th: "กรุงเทพฯ", ar: "بانكوك" },
  "Thailand":          { es: "Tailandia", fi: "Thaimaa", ko: "태국", zh: "泰国", ja: "タイ", th: "ไทย", ar: "تايلاند" },
  "Koh Lanta":         { ko: "코란타", zh: "兰塔岛", ja: "ランタ島", th: "เกาะลันตา", ar: "كوه لانتا" },
  "Netherlands":       { es: "Países Bajos", fi: "Alankomaat", ko: "네덜란드", zh: "荷兰", ja: "オランダ", th: "เนเธอร์แลนด์", ar: "هولندا" },
  "Lucerne":           { es: "Lucerna", fi: "Luzern", ko: "루체른", zh: "卢塞恩", ja: "ルツェルン", th: "ลูเซิร์น", ar: "لوسيرن" },
  "Sapporo":           { ko: "삿포로", zh: "札幌", ja: "札幌", th: "ซัปโปโร", ar: "سابورو" },
  "Japan":             { es: "Japón", fi: "Japani", ko: "일본", zh: "日本", ja: "日本", th: "ญี่ปุ่น", ar: "اليابان" },
  "Taipei":            { es: "Taipéi", ko: "타이베이", zh: "台北", ja: "台北", th: "ไทเป", ar: "تايبيه" },
  "Taiwan":            { es: "Taiwán", ko: "대만", zh: "台湾", ja: "台湾", th: "ไต้หวัน", ar: "تايوان" },
  "Greater Bay Area":  { es: "Gran Área de la Bahía", fi: "Suuri lahden alue", ko: "광둥·홍콩·마카오 대만구", zh: "粤港澳大湾区", ja: "粤港澳大湾区", th: "เขตอ่าวกวางตุ้ง-ฮ่องกง-มาเก๊า", ar: "منطقة الخليج الكبرى" },
  "China":             { fi: "Kiina", ko: "중국", zh: "中国", ja: "中国", th: "จีน", ar: "الصين" },
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH_NAMES: Record<Exclude<Language, "en">, string[]> = {
  es: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
  fi: ["tammi", "helmi", "maalis", "huhti", "touko", "kesä", "heinä", "elo", "syys", "loka", "marras", "joulu"],
  ko: ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"],
  zh: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
  ja: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
  th: ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."],
  ar: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"],
};

// "7" + month index → "7 abr" / "4월 7일" / "4月7日" / "7 เม.ย." / "7 أبريل"
function day(d: string, m: number, lang: Exclude<Language, "en">): string {
  const name = MONTH_NAMES[lang][m];
  if (lang === "ko") return `${name} ${d}일`;
  if (lang === "zh" || lang === "ja") return `${name}${d}日`;
  if (lang === "fi") return `${d}. ${name}kuuta`;
  return `${d} ${name}`;
}

function trDate(s: string, lang: Exclude<Language, "en">): string | null {
  // "Apr 7–21"
  let m = s.match(/^([A-Z][a-z]{2}) (\d+)–(\d+)$/);
  if (m && MONTHS.includes(m[1])) {
    const i = MONTHS.indexOf(m[1]);
    const name = MONTH_NAMES[lang][i];
    if (lang === "ko") return `${name} ${m[2]}–${m[3]}일`;
    if (lang === "zh" || lang === "ja") return `${name}${m[2]}–${m[3]}日`;
    if (lang === "fi") return `${m[2]}.–${m[3]}. ${name}kuuta`;
    return `${m[2]}–${m[3]} ${name}`;
  }
  // "31 Aug – 3 Sep"
  m = s.match(/^(\d+) ([A-Z][a-z]{2}) – (\d+) ([A-Z][a-z]{2})$/);
  if (m && MONTHS.includes(m[2]) && MONTHS.includes(m[4])) {
    return `${day(m[1], MONTHS.indexOf(m[2]), lang)} – ${day(m[3], MONTHS.indexOf(m[4]), lang)}`;
  }
  // "From 16"
  m = s.match(/^From (\d+)$/);
  if (m) {
    const n = m[1];
    return { es: `Desde el ${n}`, fi: `${n}. päivästä alkaen`, ko: `${n}일부터`, zh: `${n}日起`, ja: `${n}日から`, th: `ตั้งแต่วันที่ ${n}`, ar: `ابتداءً من ${n}` }[lang];
  }
  return null;
}

function trOne(seg: string, lang: Exclude<Language, "en">): string {
  const hit = D[seg]?.[lang];
  if (hit) return hit;
  const date = trDate(seg, lang);
  if (date) return date;
  // "Masterclass in Medellín"
  const mi = seg.match(/^Masterclass in (.+)$/);
  if (mi) {
    const place = D[mi[1]]?.[lang] ?? mi[1];
    return { es: `Clase magistral en ${place}`, fi: `Mestarikurssi: ${place}`, ko: `${place} 마스터클래스`, zh: `${place}大师班`, ja: `${place}でのマスタークラス`, th: `มาสเตอร์คลาสที่${place}`, ar: `درس متقدم في ${place}` }[lang];
  }
  return seg;
}

export function trEvent(text: string, lang: Language): string {
  if (lang === "en" || !text) return text;
  const whole = D[text]?.[lang];
  if (whole) return whole;
  return text.split(" · ").map((s) => trOne(s, lang)).join(" · ");
}
