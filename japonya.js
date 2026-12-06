"use strict";
// Japonya Pusulası: Türkiye ruhsatlı ürünün ATC kodu -> Japon eczanesindeki (OTC) karşılığı.
// Japon ürün içerikleri PMDA OTC prospektüslerinden kontrol edildi (Aralık 2026).
// g: gebelik notu türü -> ok (ilk seçenek) | cau (dikkat/danış) | no (kaçın)
const JP = {
  tylenol: { ad: "タイレノールA", okunus: "Tylenol A", etken: "アセトアミノフェン 300mg", etkenTr: "asetaminofen (parasetamol)",
    doz: "Tablet 300 mg (Türkiye'de genelde 500 mg). Etiket: 15 yaş üstü 1 tablet, günde en fazla 3 kez, en az 4 saat arayla.",
    g: "ok", not: "Tek etken maddeli; gebelikte ağrı ve ateş için en temiz seçenek. Bufferin Luna J da yalnız asetaminofen içerir ama 100 mg'lık çiğneme tableti (çocuk/genç dozu).",
    ara: "タイレノールA" },
  kombi: { ad: "総合かぜ薬（パブロン・ルル・ベンザ）", okunus: "Pabron, Lulu, Benza", etken: "ジヒドロコデイン・dl-メチルエフェドリン・クロルフェニラミン 他", etkenTr: "dihidrokodein, metilefedrin, klorfeniramin ve 5–8 etken madde",
    doz: "Japon 'genel soğuk algınlığı ilaçları' çok bileşenlidir; Türkiye'deki sıcak içecek tozlarıyla birebir karşılığı yok.",
    g: "no", not: "Gebelikte kombine soğuk algınlığı ilacı almayın. Semptoma göre tek etkenli ürün seçin: ateş/ağrı için Tylenol A, burun için tuzlu su.",
    ara: "パブロン ゴールドA" },
  eve: { ad: "イブA錠", okunus: "EVE A", etken: "イブプロフェン + アリルイソプロピルアセチル尿素 + 無水カフェイン", etkenTr: "ibuprofen + sedatif üre türevi + kafein",
    doz: "Japon ibuprofen ürünlerinin çoğu kombinedir. 1 dozda genelde 150 mg ibuprofen (EX serisinde 200 mg).",
    g: "no", not: "NSAİİ + sedatif + kafein. Japon NSAİİ prospektüsleri doğuma 12 hafta kala kullanımı yasaklar. Gebelikte rafta bırakın, asetaminofene yönelin.",
    ara: "イブA錠" },
  loxonin: { ad: "ロキソニンS", okunus: "Loxonin S", etken: "ロキソプロフェンナトリウム水和物 60mg", etkenTr: "loksoprofen (Türkiye'de yok, aynı NSAİİ sınıfı)",
    doz: "Japonya'nın en popüler ağrı kesicisi. 第1類 (1. sınıf) olduğu için eczacı yokken satılmaz.",
    g: "no", not: "Flurbiprofen, deksketoprofen, naproksen, diklofenak gibi oral NSAİİ'lerin Japonya'daki en yakın karşılığı. Gebelikte kullanmayın; ağrı için Tylenol A.",
    ara: "ロキソニンS" },
  bufferinA: { ad: "バファリンA", okunus: "Bufferin A", etken: "アスピリン（アセチルサリチル酸）", etkenTr: "aspirin",
    doz: "Aynı 'Bufferin' markasının asetaminofenli (Luna J) ve aspirinli (A) versiyonları var. Kutudaki 成分 satırına bakın.",
    g: "no", not: "Hekim önermediyse gebelikte ağrı kesici olarak aspirin yok. Marka karışıklığı en büyük tuzak.",
    ara: "バファリンA" },
  aspirinDusuk: { ad: "Reçetesiz karşılığı yok", okunus: "Düşük doz aspirin", etken: "低用量アスピリン（処方薬）", etkenTr: "düşük doz aspirin (Japonya'da reçeteli)",
    doz: "Kardiyolojik/obstetrik düşük doz aspirin Japonya'da reçeteyle verilir.",
    g: "cau", not: "Hekim önerisiyle kullanılıyorsa kendi ilacını yeterli miktarda yanında götürmeli.",
    ara: "" },
  setirizin: { ad: "コンタック鼻炎Z / ストナリニZ", okunus: "Contac Bien Z, Stonarhini Z", etken: "セチリジン塩酸塩 10mg", etkenTr: "setirizin 10 mg",
    doz: "Aynı doz: 1 tablet/kapsül, günde 1 kez yatmadan önce. Levosetirizinin reçetesiz karşılığı yok, en yakını setirizin.",
    g: "cau", not: "Tek etkenli 2. kuşak antihistaminik; gebelikte gerekiyorsa hekime danışarak.",
    ara: "コンタック鼻炎Z" },
  allegra: { ad: "アレグラFX", okunus: "Allegra FX", etken: "フェキソフェナジン塩酸塩 60mg", etkenTr: "feksofenadin",
    doz: "Japonya'da tablet 60 mg, günde 2 kez (Türkiye'de genelde 120/180 mg tek doz).",
    g: "cau", not: "Tek etkenli, uyku yapmayan antihistaminik. Gebelikte hekime danışarak.",
    ara: "アレグラFX" },
  claritin: { ad: "クラリチンEX", okunus: "Claritin EX", etken: "ロラタジン 10mg", etkenTr: "loratadin",
    doz: "Günde 1 tablet. Desloratadinin Japonya'da reçetesiz karşılığı yok, en yakını loratadin.",
    g: "cau", not: "Gebelikte en çok veri olan antihistaminiklerden; yine de hekim onayıyla.",
    ara: "クラリチンEX" },
  gaster: { ad: "ガスター10", okunus: "Gaster 10", etken: "ファモチジン 10mg", etkenTr: "famotidin",
    doz: "Tablet 10 mg (Türkiye'de 20/40 mg). Etiket: 3 günde düzelmezse bırak, 2 haftadan uzun kullanma.",
    g: "cau", not: "Gebelik reflüsünde sık kullanılan H2 blokeri; hekime danışarak.",
    ara: "ガスター10" },
  ppi: { ad: "Reçetesiz PPI genelde yok → ガスター10", okunus: "PPI yerine Gaster 10", etken: "ファモチジン 10mg（H2ブロッカー）", etkenTr: "famotidin (H2 blokeri)",
    doz: "Japon eczanelerinde omeprazol/esomeprazol gibi PPI'lar reçetesiz pek bulunmaz; en yakın reçetesiz seçenek H2 blokeri.",
    g: "cau", not: "Düzenli PPI kullanıyorsa kendi ilacını götürmeli.",
    ara: "ガスター10" },
  antasit: { ad: "制酸剤（炭酸カルシウム・水酸化マグネシウム）", okunus: "Antiasit", etken: "沈降炭酸カルシウム / 水酸化マグネシウム", etkenTr: "kalsiyum karbonat / magnezyum hidroksit",
    doz: "Japon 'mide ilaçları' (胃腸薬) genelde antiasit + bitkisel karışım + enzimdir. Kutuda 生薬 (bitkisel) satırı varsa çok bileşenlidir. Aljinatlı (Gaviscon tipi) ürün pek yok.",
    g: "cau", not: "Basit antiasitler gebelikte sorun değildir ama Japon ürünleri çoğu kez bitkisel karışım içerir; tek etkenliyi seçin.",
    ara: "制酸剤 炭酸カルシウム 市販" },
  loperamac: { ad: "ロペラマックサット", okunus: "Loperamac Sat", etken: "ロペラミド塩酸塩（2錠中 1mg）", etkenTr: "loperamid",
    doz: "Japonya'da 2 tablette 1 mg (Türkiye kapsülü 2 mg). Etiket: 1 tablet, günde 2 kez.",
    g: "cau", not: "Prospektüs gebelikte 'hekime/eczacıya danış' diyor. Önce sıvı kaybını telafi edin (OS-1).",
    ara: "ロペラマックサット" },
  biofermin: { ad: "新ビオフェルミンS", okunus: "Shin Biofermin S", etken: "ビフィズス菌・フェーカリス菌・アシドフィルス菌", etkenTr: "3 suş laktik asit bakterisi (probiyotik)",
    doz: "İlaç değil 'yarı ilaç' (指定医薬部外品); marketlerde de bulunur. S. boulardii içeren ürün yaygın değil.",
    g: "ok", not: "Gebelikte güvenle kullanılabilecek bir probiyotik.",
    ara: "新ビオフェルミンS錠" },
  kolac: { ad: "コーラック", okunus: "Korakku", etken: "ビサコジル", etkenTr: "bisakodil (uyarıcı laksatif)",
    doz: "Senna, bisakodil ve pikosülfat gibi uyarıcı laksatiflerin Japonya'daki karşılığı. Dozlar küçük, kutuya bakın.",
    g: "no", not: "Uyarıcı laksatifler gebelikte rahim kasılmasını artırabilir; Japon prospektüsleri de gebeleri uyarır.",
    ara: "コーラック" },
  mgoksit: { ad: "酸化マグネシウム 便秘薬", okunus: "Magnezyum oksit laksatif", etken: "酸化マグネシウム", etkenTr: "magnezyum oksit (ozmotik)",
    doz: "Japonya'da en yaygın kabızlık ilacı; kutuda 酸化マグネシウム yazanı arayın. Laktuloz ve makrogol reçetesiz pek bulunmaz.",
    g: "cau", not: "Ozmotik laksatifler gebelikte uyarıcılara göre tercih edilir; kısa süreli ve önerilen dozda.",
    ara: "酸化マグネシウム 便秘薬" },
  medicon: { ad: "メジコンせき止め錠Pro", okunus: "Medicon Pro", etken: "デキストロメトルファン臭化水素酸塩水和物", etkenTr: "dekstrometorfan",
    doz: "Yetişkin: 2 tablet, günde 3 kez (günlük 90 mg). Uyku yapabilir.",
    g: "cau", not: "Tek etkenli, narkotik olmayan antitüsif. Gebelikte kısa süreli ve hekim onayıyla.",
    ara: "メジコンせき止め錠Pro" },
  nazal: { ad: "ナザール「スプレー」", okunus: "Nazal spray", etken: "ナファゾリン塩酸塩 + クロルフェニラミン 他", etkenTr: "nafazolin + antihistaminik",
    doz: "Japon dekonjestan spreylerinin çoğu nafazolin bazlı ve kombine; tek etkenli ksilometazolin/oksimetazolin pek yok.",
    g: "cau", not: "Gebelikte rutin kullanmayın; tuzlu suyla idare edin, gerekirse hekime sorun.",
    ara: "ナザール スプレー" },
  tuzlusu: { ad: "ハナノア / 生理食塩水スプレー", okunus: "Hananoa", etken: "塩化ナトリウム（生理食塩水）", etkenTr: "tuzlu su (serum fizyolojik)",
    doz: "Burun yıkama setleri ve izotonik spreyler eczane raflarında bulunur.",
    g: "ok", not: "İlaçsız; burun tıkanıklığında ilk tercih.",
    ara: "ハナノア" },
  isodine: { ad: "イソジンきず薬", okunus: "Isodine", etken: "ポビドンヨード", etkenTr: "povidon iyot",
    doz: "Yara için 'きず薬', gargara için 'うがい薬' yazar.",
    g: "cau", not: "Küçük yarada kısa süreli olur. İyotlu gargarayı gebelikte uzun süre kullanmayın (tiroit).",
    ara: "イソジンきず薬" },
  voltaren: { ad: "ボルタレンEXゲル", okunus: "Voltaren EX gel", etken: "ジクロフェナクナトリウム", etkenTr: "diklofenak (topikal)",
    doz: "Diklofenak, flurbiprofen, ibuprofen ve naproksenli jellerin Japonya'daki karşılığı; aynı marka ve aynı etken madde.",
    g: "no", not: "Topikal NSAİİ de emilir. Gebelikte, özellikle 2. yarıda kullanmayın.",
    ara: "ボルタレンEXゲル" },
  boragi: { ad: "ボラギノールM（軟膏・坐剤）", okunus: "Borraginol M", etken: "リドカイン・グリチルレチン酸・アラントイン・ビタミンE酢酸エステル", etkenTr: "lidokain + glisiretinik asit + allantoin + E vitamini (steroidsiz)",
    doz: "Dikkat: 'Borraginol A' prednizolon (steroid) içerir; 'M' steroidsizdir.",
    g: "cau", not: "Gebelikte sık görülen bir sorun. Steroidsiz 'M' daha mantıklı; kullanmadan önce hekime danışın.",
    ara: "ボラギノールM" },
  santear: { ad: "ソフトサンティア", okunus: "Soft Santear", etken: "塩化カリウム・塩化ナトリウム（人工涙液）", etkenTr: "suni gözyaşı",
    doz: "Japon göz damlalarının çoğunda dekonjestan ve serinletici mentol var; 人工涙液 (suni gözyaşı) yazanı seçin.",
    g: "ok", not: "Kuru hava ve uçakta göz kuruluğuna; ilaçsız.",
    ara: "ソフトサンティア" },
  travelmin: { ad: "トラベルミン", okunus: "Travelmin", etken: "ジフェンヒドラミンサリチル酸塩・ジプロフィリン", etkenTr: "difenhidramin + diprofilin",
    doz: "Kombine; uyku yapar.",
    g: "cau", not: "Gebelikte hekime danışarak. İlaçsız alternatif: zencefil, P6 bilekliği.",
    ara: "トラベルミン" },
  folik: { ad: "葉酸 サプリ", okunus: "Yōsan (folik asit takviyesi)", etken: "葉酸", etkenTr: "folik asit",
    doz: "Japonya'da takviye olarak satılır, genelde 400 µg. Türkiye'deki 5 mg'lık doz reçetesiz yok.",
    g: "ok", not: "Kendi vitaminini Türkiye'den getirmesi daha iyi; bu sadece unutursa diye.",
    ara: "葉酸 サプリ" },
  kenalog: { ad: "ケナログA口腔用軟膏", okunus: "Kenalog A", etken: "トリアムシノロンアセトニド", etkenTr: "triamsinolon asetonid (ağız içi)",
    doz: "Japonya'da reçetesiz satılır.",
    g: "cau", not: "Lokal ve düşük doz; kısa süreli. Enfeksiyon şüphesinde kullanmayın.",
    ara: "ケナログA口腔用軟膏" },
  os1: { ad: "OS-1（オーエスワン）", okunus: "OS-1", etken: "経口補水液", etkenTr: "oral rehidrasyon sıvısı",
    doz: "Eczane ve konbinilerde hazır şişe veya jöle olarak satılır.",
    g: "ok", not: "Bulantı, ishal veya fazla yürüyüşte sıvı kaybına ilk adım.",
    ara: "OS-1 経口補水液" }
};

// ATC kodu (ön ek) -> JP kayıtları. En uzun eşleşen ön ek kazanır.
const JP_ATC = {
  N02BE01: ["tylenol"], N02BE51: ["kombi", "tylenol"],
  M01AE01: ["eve"], M01AE14: ["eve"], M01AE51: ["eve", "kombi"],
  M01AE: ["loxonin"], M01AB05: ["loxonin"], M01AB: ["loxonin"],
  N02BA01: ["bufferinA"], B01AC06: ["aspirinDusuk"],
  R06AE07: ["setirizin"], R06AE09: ["setirizin"],
  R06AX26: ["allegra"], R06AX13: ["claritin"], R06AX27: ["claritin"],
  A02BA: ["gaster"], A02BC: ["ppi"],
  A02A: ["antasit"], A02BX13: ["antasit"],
  A07DA03: ["loperamac", "os1"], A07FA: ["biofermin"], A07CA: ["os1"],
  A06AB: ["kolac"], A06AD11: ["mgoksit"], A06AD15: ["mgoksit"], A02AA02: ["mgoksit"],
  R05DA09: ["medicon"], R05DA20: ["medicon"],
  R01AA: ["nazal", "tuzlusu"], R01AB06: ["nazal", "tuzlusu"], R01AX10: ["tuzlusu"],
  D08AG02: ["isodine"],
  M02AA: ["voltaren"],
  C05AA: ["boragi"], C05AX: ["boragi"],
  S01XA20: ["santear"],
  R06AA11: ["travelmin"], R06AA52: ["travelmin"],
  B03BB01: ["folik"], A01AC01: ["kenalog"]
};

// ATC'si olmayan ("X:") kombine ürünler için etken madde metninden eşleme
const JP_ETKEN = [
  [/parasetamol/, ["kombi", "tylenol"]],
  [/dekstrometorfan/, ["medicon", "kombi"]],
  [/psödoefedrin|psodoefedrin|fenilefrin|klorfeniramin|cold preparations/, ["kombi"]]
];

function jpBul(u) {
  const k = u.k || "";
  if (k && !k.startsWith("X:")) {
    for (let n = Math.min(k.length, 7); n >= 4; n--) { const v = JP_ATC[k.slice(0, n)]; if (v) return v; }
    return [];
  }
  const e = katla(u.e || "");
  for (const [re, v] of JP_ETKEN) if (re.test(e)) return v;
  return [];
}

// Japonca/okunuş ile arama: eşleşen JP kaydının ATC'lerine ait ilk Türk ürünlerini öne al
let JP_ARAMA = null;
function jpAra(q) {
  if (!q || q.length < 2) return [];
  JP_ARAMA ||= Object.entries(JP).map(([id, j]) => [id, katla([j.ad, j.okunus, j.etken, j.etkenTr].join(" "))]);
  const ids = new Set(JP_ARAMA.filter(([, s]) => s.includes(q)).map(([id]) => id));
  if (!ids.size) return [];
  const atcs = Object.entries(JP_ATC).filter(([, v]) => ids.has(v[0])).map(([a]) => a);
  const r = [];
  for (const [k, list] of idx.gruplar) if (atcs.some(a => k.startsWith(a))) {
    const aktif = list.filter(i => U[i].s !== 1);
    const sec = aktif.filter(i => /TABLET|KAPSUL|KAPSÜL|JEL|SPREY|DAMLA/.test(U[i].a)).slice(0, 3);
    r.push(...(sec.length ? sec : aktif.slice(0, 1)));
  }
  return r.slice(0, 30);
}

const JP_G = { ok: ["Gebelikte ilk seçenek", "#0f7a4a"], cau: ["Dikkat · danışarak", "#b06d00"], no: ["Gebelikte kaçın", "#c8102e"] };

function jpBolumu(u) {
  const ids = jpBul(u);
  if (!ids.length) return `<section class="card jp-none"><div class="eyebrow" style="color:var(--accent)">🇯🇵 Japonya'da</div>
    <div class="note">Bu etken madde için listede reçetesiz bir Japon karşılığı yok. Eczanede etken madde adını İngilizce yazarak sorun ya da aşağıdaki “Eczacıya göster” cümlelerini kullanın.</div></section>`;
  return `<section class="jp-wrap"><div class="eyebrow" style="color:var(--accent)">🇯🇵 Japonya'daki karşılığı</div>${ids.map(id => {
    const j = JP[id], g = JP_G[j.g];
    const gor = j.ara ? `<a class="jp-btn" href="https://www.google.com/search?tbm=isch&q=${encodeURIComponent(j.ara)}" target="_blank" rel="noopener">📷 Kutuyu gör</a>` : "";
    return `<article class="jp-card">
      <div class="jp-top"><div><div class="jp-ad">${esc(j.ad)}</div><div class="jp-ok">${esc(j.okunus)}</div></div>
        <span class="tag" style="color:${g[1]};background:${tint(g[1], 0.13)}">${esc(g[0])}</span></div>
      <div class="jp-row"><span class="lbl">Kutuda yazan</span><div class="jp-et">${esc(j.etken)}<small>${esc(j.etkenTr)}</small></div></div>
      <div class="jp-row"><span class="lbl">Fark</span><div>${esc(j.doz)}</div></div>
      <div class="jp-not" style="border-color:${g[1]}">${esc(j.not)}</div>${gor}</article>`;
  }).join("")}</section>`;
}

const JP_CUMLE = [
  ["アセトアミノフェンだけの薬をください。", "Sadece asetaminofen içeren ilaç istiyorum."],
  ["妊娠中です。妊娠中でも使える薬はありますか？", "Hamileyim. Gebelikte kullanılabilecek ilaç var mı?"],
  ["私は薬剤師です。成分表を見せてください。", "Ben eczacıyım. İçerik listesini görebilir miyim?"],
  ["薬剤師さんはいますか？", "Eczacı var mı? (1. sınıf ilaçlar için gerekli)"],
  ["産婦人科がある病院はどこですか？", "Kadın doğum bölümü olan hastane nerede?"]
];
const JP_TUZAK = [
  ["葛根湯", "Kakkontō: en yaygın bitkisel soğuk algınlığı ilacı. 麻黄 (efedra) içerir."],
  ["総合かぜ薬", "'Genel soğuk algınlığı ilacı': çoğunda dihidrokodein ve metilefedrin var."],
  ["バファリン", "Aynı marka hem aspirinli (A) hem asetaminofenli (Luna J)."],
  ["ボラギノール", "A = steroidli, M = steroidsiz."],
  ["生薬・漢方", "Kutuda bu kelimeler varsa bitkisel karışım; gebelik verisi genelde belirsiz."]
];
const JP_SOZLUK = [
  ["成分 / 有効成分", "İçerik / etken madde"], ["1回量 · 1日○回", "Bir seferlik doz · günde ○ kez"],
  ["食後 · 空腹時", "Yemekten sonra · aç karnına"], ["眠気", "Uyku hali yapar"],
  ["妊婦又は妊娠していると思われる人", "Gebe veya gebe olabilecek kişi"],
  ["出産予定日12週以内の妊婦", "Doğuma 12 haftadan az kalmış gebe"],
  ["第1類医薬品", "Yalnızca eczacı varken satılır"], ["してはいけないこと", "Yapılmaması gerekenler"]
];

function jpKarsilama() {
  const ornek = ["Parol", "Zyrtec", "Nexium", "İmodium", "Otrivine", "Majezik"];
  return `<div class="welcome">
    <h2>Japonya Pusulası</h2><p>Türkiye'deki ilacı yaz, Japon eczanesindeki karşılığını gör.</p>
    <div class="stats"><div class="stat"><b>${U.length.toLocaleString("tr-TR")}</b><span>Türk ürünü</span></div>
      <div class="stat"><b>${Object.keys(JP).length}</b><span>Japon karşılığı</span></div>
      <div class="stat"><b>🇹🇷→🇯🇵</b><span>ATC eşlemesi</span></div></div>
    <div class="try">${ornek.map(o => `<button type="button" data-ornek="${o}">${o}</button>`).join("")}</div>
    <p class="tip">Marka, etken madde, barkod ya da Japon ürün adıyla (ör. “タイレノール”, “loxonin”) arayabilirsiniz.</p></div>
  <div class="jp-extra">
    <section class="card"><div class="eyebrow" style="color:#c8102e">⚠️ Japon raflarındaki tuzaklar</div>
      ${JP_TUZAK.map(([j, t]) => `<div class="jp-tz"><b>${esc(j)}</b><span>${esc(t)}</span></div>`).join("")}</section>
    <section class="card"><div class="eyebrow" style="color:var(--accent)">🗣️ Eczacıya göster</div>
      ${JP_CUMLE.map(([j, t], i) => `<div class="jp-cm"><div class="jp-ad">${esc(j)}</div><div class="note">${esc(t)}</div><button type="button" class="jp-ses" data-ses="${i}">🔊 Sesli oku</button></div>`).join("")}</section>
    <section class="card"><div class="eyebrow" style="color:var(--muted)">📦 Kutu üstünde okunacaklar</div>
      ${JP_SOZLUK.map(([j, t]) => `<div class="jp-tz"><b>${esc(j)}</b><span>${esc(t)}</span></div>`).join("")}</section>
    <p class="tip">Japonya acil: 119. Bu uygulama bir çeviri ve hatırlatma aracıdır; gebelikte son karar hekimin ve eczacının mesleki değerlendirmesidir. Japon ürün içerikleri PMDA prospektüslerinden kontrol edilmiştir.</p>
  </div>`;
}

function jpSes(i) {
  try { const s = new SpeechSynthesisUtterance(JP_CUMLE[i][0]); s.lang = "ja-JP"; s.rate = 0.9; speechSynthesis.cancel(); speechSynthesis.speak(s); } catch {}
}
