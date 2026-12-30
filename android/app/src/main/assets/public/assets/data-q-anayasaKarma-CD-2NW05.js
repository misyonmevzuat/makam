// src/data/questions/anayasaKarma/helpers.ts
var HAS_LETTER_REF_RE = /\b([A-E]\s*(seçeneğ|şıkk|ve\s+[A-E]|,\s*[A-E])|Diğer\s+[A-E]|A–[B-E]|A\s*,\s*B)/i;
var HAS_ORDERED_ROMAN_RE = /^(Yalnız|I\s+ve|II\s+ve|I,\s*II)/i;
function qKarma(testNo, num, difficulty, stem, options, correctIndex, explanation, legalBasis) {
	const t = String(testNo).padStart(2, "0");
	const n = String(num).padStart(2, "0");
	let finalOptions = [...options];
	let finalCorrect = correctIndex;
	if (correctIndex === 0 && !HAS_LETTER_REF_RE.test(explanation) && !options.some((o) => HAS_ORDERED_ROMAN_RE.test(o.trim()))) {
		const targetIdx = (testNo * 3 + num * 7) % 5;
		if (targetIdx !== 0) {
			const tmp = finalOptions[0];
			finalOptions[0] = finalOptions[targetIdx];
			finalOptions[targetIdx] = tmp;
			finalCorrect = targetIdx;
		}
	}
	return {
		id: `akarma-t${t}-q${n}`,
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: num,
		difficulty,
		stem,
		options: finalOptions,
		correctIndex: finalCorrect,
		explanation,
		legalBasis
	};
}
// src/data/questions/anayasaKarma/index.ts
var ANAYASA_KARMA_TEST_PACKS = [
	{
		id: "anayasa-karma-01",
		testNumber: 1,
		title: "Karma Test 1 · Anayasal İlkeler, Normlar Hiyerarşisi ve Milletlerarası Antlaşmalar",
		articleRange: "2709 m.1–11, 90 · 2893 · 244 · 6216 · 1/9 CBK",
		focusSummary: "Değiştirilemez hükümler, hukuk devleti, normlar hiyerarşisi, uluslararası antlaşmaların iç hukuktaki konumu ve devlet sembollerine ilişkin çapraz mevzuat analizi.",
		durationMinutes: 25,
		questions: [
			qKarma(1, 1, "İleri", "2709 sayılı Türkiye Cumhuriyeti Anayasası ile 6216 sayılı Anayasa Mahkemesinin Kuruluşu ve Yargılama Usulleri Hakkında Kanun hükümleri birlikte değerlendirildiğinde, Anayasanın ilk üç maddesine doğrudan veya dolaylı biçimde müdahale eden bir Anayasa değişikliği kanununa ilişkin aşağıdaki tespitlerden hangisi doğrudur?", [
				"Anayasa Mahkemesi, ilk üç maddenin ihlali iddiasını ancak şekil denetimi kapsamında inceler; fakat teklif yasağına aykırılığı şekil yönünden denetlerken maddi içerikle temas edebilir.",
				"Anayasa Mahkemesi, Anayasa değişikliklerini hem şekil hem de esas bakımından denetleyebilir ve iptal kararı için toplantıya katılanların salt çoğunluğu yeterlidir.",
				"İlk üç maddeyi değiştirmeyi öngören bir kanun teklifi Meclis Genel Kurulunda 400 milletvekilinin oyu ile kabul edilirse, değiştirilemezlik yasağı aşılmış sayılır.",
				"Anayasa değişikliklerinde şekil bozukluğu iddiası Cumhurbaşkanı tarafından Resmî Gazete yayımından itibaren 60 gün içinde iptal davasına konu edilebilir.",
				"İlk üç maddenin ihlali gerekçesiyle açılacak şekil denetimi davasında iptal kararı verilebilmesi için üye tamsayısının üçte iki çoğunluğu aranır."
			], 0, "2709 m.148 uyarınca Anayasa Mahkemesi Anayasa değişikliklerini yalnızca şekil bakımından inceler; şekil denetimi teklif ve oylama çoğunluğu ile ivedilikle görüşülemeyeceği şartına uyulup uyulmadığıyla sınırlıdır. m.4 uyarınca ilk üç maddenin değiştirilmesi teklif dahi edilemeyeceğinden, AYM içtihatlarında teklif yasağına aykırılık şekil denetimi kapsamında değerlendirilmektedir. İptal kararı için toplantıya katılanların 2/3 çoğunluğu (m.149), dava süresi ise yayımından itibaren 10 gündür (m.148/2, 6216 m.37).", "2709 m.4, 148, 149 · 6216 m.37"),
			qKarma(1, 2, "İleri", "TBMM tarafından onaylanması uygun bulunan bir insan hakları sözleşmesi ile daha sonra yürürlüğe giren bir kanunun aynı konuda çelişen hükümler içermesi hâlinde uygulanacak hukuk normunun belirlenmesine ilişkin olarak;\nI. Uyuşmazlık temel hak ve özgürlüklere ilişkin olduğundan milletlerarası antlaşma hükmü esas alınır.\nII. Antlaşmanın anayasaya aykırılığı iddiasıyla AYM’ye somut norm denetimi yoluyla başvurulabilir.\nIII. Antlaşma hükmü, Anayasa kurallarının üzerinde bir normatif değere sahip olduğu için Anayasa hükmünü de ilga eder.\nyargılarından hangileri doğrudur?", [
				"Yalnız I",
				"I ve II",
				"I ve III",
				"II ve III",
				"I, II ve III"
			], 0, "2709 m.90/5 gereğince usulüne göre yürürlüğe konulmuş temel hak ve özgürlüklere ilişkin milletlerarası antlaşmalarla kanunların aynı konuda farklı hükümler içermesi nedeniyle çıkabilecek uyuşmazlıklarda milletlerarası antlaşma hükümleri esas alınır (I doğru). Ancak milletlerarası antlaşmalar hakkında Anayasaya aykırılık iddiasıyla Anayasa Mahkemesine başvurulamaz (II yanlış). Antlaşmalar kanun üstü/kanun değerinde olsa da Anayasa üstü değildir ve Anayasayı ilga etmez (III yanlış).", "2709 m.11, 90/5"),
			qKarma(1, 3, "İleri", "2709 sayılı Anayasanın 90. maddesi ile 244 sayılı Kanun ve 9 sayılı Cumhurbaşkanlığı Kararnamesi hükümleri birlikte dikkate alındığında, aşağıdakilerden hangisi TBMM tarafından bir kanunla onaylanması uygun bulunmaksızın yayımlanması ile yürürlüğe konulabilecek milletlerarası antlaşmalardan biri değildir?", [
				"Türkiye Cumhuriyetinin mevcut bir tarım kredi kanununun vergi istisnası hükümlerinde değişiklik gerektiren 8 ay süreli ticari antlaşma",
				"Süresi 1 yılı aşmayan, Devlet maliyesi bakımından yüklenme getirmeyen ve kişi hallerine dokunmayan teknik iş birliği antlaşması",
				"Daha önce TBMM’ce uygun bulunmuş bir çerçeve antlaşmaya dayanılarak yapılan teknik uygulama antlaşması",
				"Bir kanunun açıkça verdiği yetkiye dayanılarak imzalanan ve kanunlarda değişiklik doğurmayan idari antlaşma",
				"Süresi 9 ay olan, yurt dışındaki Türk vatandaşlarının mülkiyet haklarına dokunmayan ve hazineye yük getirmeyen ekonomik antlaşma"
			], 0, "2709 m.90/2-3 uyarınca; süresi 1 yılı aşmayan, Devlet maliyesi bakımından yüklenme getirmeyen, kişi hallerine ve yabancı memleketlerdeki Türklerin mülkiyet haklarına dokunmayan ekonomik, ticari veya teknik antlaşmalar uygun bulma kanunu olmadan yayımlanarak yürürlüğe konulabilir (ve 2 ay içinde TBMM bilgisine sunulur). Ancak Türk kanunlarına değişiklik getiren her türlü antlaşma, süresi ne olursa olsun mutlaka TBMM uygun bulma kanununu gerektirir.", "2709 m.90 · 244 sy. Kanun · 9 CBK"),
			qKarma(1, 4, "İleri", "2709 sayılı Anayasanın 3. maddesi ve 2893 sayılı Türk Bayrağı Kanunu hükümleri çerçevesinde bayrağın korunması ve kullanımına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Türk Bayrağı, yalnızca Türkiye Büyük Millet Meclisinin olağanüstü oturumla alacağı karar üzerine yarıya çekilebilir.",
				"Türk Bayrağının şekli, yapımı ve korunması kanunla düzenlenirken; kumaş ve standart nitelikleri Cumhurbaşkanınca çıkarılan yönetmelikle belirlenir.",
				"2893 sayılı Kanuna aykırı fiiller suç oluşturmadığı takdirde mülki amir tarafından Kabahatler Kanununun 32. maddesi uyarınca idari para cezası ile cezalandırılır.",
				"Kamu kurum ve kuruluşları ile yurt dışı temsilciliklerde Türk Bayrağı sürekli çekili bulunur.",
				"Türk Bayrağı, her yıl 10 Kasım tarihinde ve Cumhurbaşkanlığınca ilan edilen diğer yas veya özel hallerde yarıya çekilir."
			], 0, "2893 sayılı Türk Bayrağı Kanunu m.4’e göre Türk Bayrağı, yas alameti olarak 10 Kasım’da yarıya çekilir; diğer hallerde ise yas alameti olarak bayrağın yarıya çekilmesi Cumhurbaşkanlığınca ilan edilir (TBMM olağanüstü oturum kararı şartı yoktur). Kanunun 8. maddesi uyarınca kabahat fiillerinde mahallin en büyük mülki amiri tarafından 5326 sayılı Kabahatler Kanunu m.32 çerçevesinde idari para cezası uygulanır.", "2709 m.3 · 2893 m.2, 3, 4, 8 · 5326 m.32"),
			qKarma(1, 5, "İleri", "2709 sayılı Anayasa ve 1 sayılı Cumhurbaşkanlığı Teşkilatı Hakkında Cumhurbaşkanlığı Kararnamesi ışığında, normlar hiyerarşisi içinde Cumhurbaşkanlığı Kararnameleri (CBK) ile kanunlar arasındaki ilişkiye dair aşağıdaki yargılardan hangisi yanlıştır?", [
				"Kanunların açıkça düzenlemediği bir konuda çıkarılan olağan CBK, sonradan aynı konuda bir kanun çıkarılsa dahi yürürlüğünü korur ve çatışan kanun hükmünü durdurur.",
				"Cumhurbaşkanlığı Kararnamesi ile kanunlarda farklı hükümler bulunması hâlinde kanun hükümleri uygulanır.",
				"Anayasanın münhasıran kanunla düzenlenmesini öngördüğü konularda olağan dönem CBK’sı çıkarılamaz.",
				"Bakanlıkların kurulması, kaldırılması, görev ve yetkileri ile merkez ve taşra teşkilatlarının kurulması CBK ile düzenlenir.",
				"Millî Güvenlik Kurulu Genel Sekreterliğinin teşkilatı ve görevleri Cumhurbaşkanlığı Kararnamesi ile düzenlenir."
			], 0, "2709 m.104/17 uyarınca TBMM’nin aynı konuda kanun çıkarması durumunda Cumhurbaşkanlığı Kararnamesi hükümsüz hale gelir (zımni ilga). CBK ile kanunlarda farklı hükümler bulunması hâlinde kanun hükümleri uygulanır. Bakanlıklar (m.106/son) ve MGK Genel Sekreterliği (m.118/son) ise münhasıran CBK ile düzenlenen alanlardır.", "2709 m.104/17, 106, 118 · 1 CBK"),
			qKarma(1, 6, "İleri", "2709 sayılı Anayasanın 7, 8 ve 9. maddeleri ile 2017 Anayasa değişiklikleri sonrasında ortaya çıkan kuvvetler ayrılığı kurgusu incelendiğinde aşağıdakilerden hangisi yanlıştır?", [
				"Yargı yetkisi, Türk Milleti adına bağımsız ve tarafsız mahkemelerce kullanılır; \"tarafsız\" ibaresi 2017 Anayasa değişikliği ile madde metnine eklenmiştir.",
				"Yürütme yetkisi ve görevi, Cumhurbaşkanı tarafından Anayasaya ve kanunlara uygun olarak kullanılır ve yerine getirilir.",
				"Yasama yetkisi Türk Milleti adına Türkiye Büyük Millet Meclisinindir ve bu yetki devredilemez.",
				"Yürütme organı artık münhasır alanlarda ilk elden (aslî) düzenleme yapma yetkisini Cumhurbaşkanlığı Kararnamesi yoluyla kullanabilmektedir.",
				"Cumhurbaşkanına belirli sınırlar içinde vergi oranlarında değişiklik yapma yetkisi verilmesi yasama yetkisinin devredilemezliği ilkesine mutlak olarak aykırıdır."
			], 4, "2709 m.73/4’e göre vergi, resim, harç ve benzeri mali yükümlülüklerin muaflık, istisnalar ve indirimleriyle oranlarına ilişkin hükümlerinde kanunun belirttiği yukarı ve aşağı sınırlar içinde değişiklik yapma yetkisi Cumhurbaşkanına verilebilir. Bu anayasal istisna yasama yetkisinin devredilemezliği ilkesinin ihlali sayılmaz.", "2709 m.7, 8, 9, 73/4"),
			qKarma(1, 7, "Orta", "2709 sayılı Anayasanın 2. maddesinde yer alan \"demokratik, laik ve sosyal hukuk Devleti\" ilkelerinin mevzuata yansımaları bakımından aşağıdaki eşleştirmelerden hangisi isabetli değildir?", [
				"Sosyal devlet ilkesi — Vergi yükünün mali güce göre ve adaletli dağılımı ile 2942 sayılı Kanun kapsamında küçük çiftçinin kamulaştırma bedelinin her halde peşin ödenmesi",
				"Hukuk devleti ilkesi — İdarenin her türlü eylem ve işlemlerine karşı yargı yolunun açık olması ve 2577 sayılı İYUK kapsamında idari işlemlerde hukuki güvenlik",
				"Laik devlet ilkesi — Din ve vicdan hürriyeti yanında Diyanet İşleri Başkanlığının genel idare içinde yer alması ve resmi bir devlet dininin bulunmaması",
				"Demokratik devlet ilkesi — Çok partili siyasal yaşam, serbest seçimler ve 2820 sayılı Kanuna göre siyasi partilerin baraj şartı olmaksızın Hazine yardımı alması",
				"Atatürk milliyetçiliğine bağlı devlet ilkesi — 5901 sayılı Kanunda etnik köken ayrımı gözetmeksizin vatandaşlık bağıyla Türk Devletine bağlılık esası"
			], 3, "Demokratik devlet ilkesi siyasal partilerin serbestçe kurulup faaliyet göstermesini güvence altına alır; ancak 2820 sayılı Siyasi Partiler Kanunu Ek m.1’e göre Devlet (Hazine) yardımı tüm partilere değil, yalnızca milletvekili genel seçimlerinde %7 ülke barajını aşan veya %3’ten fazla oy alan partilere belirli oranlarda yapılır.", "2709 m.2, 66, 68, 73, 125, 136 · 2820 Ek m.1 · 2942 m.3"),
			qKarma(1, 8, "İleri", "Aşağıdaki normlardan hangisi hakkında, 2709 sayılı Anayasa ve 6216 sayılı Kanun hükümleri uyarınca Anayasa Mahkemesinde doğrudan soyut veya somut norm denetimi yoluyla iptal veya itiraz davası açılması mümkün değildir?", [
				"Olağanüstü hal sırasında Cumhurbaşkanınca çıkarılan bir Cumhurbaşkanlığı Kararnamesi",
				"Türkiye Büyük Millet Meclisinin çıkardığı bir İdari Yargılama Usulü Kanunu değişikliği",
				"Olağan dönemde çıkarılan ve yürütme teşkilatını düzenleyen Cumhurbaşkanlığı Kararnamesi",
				"Türkiye Büyük Millet Meclisi İçtüzüğünde çalışma esaslarını değiştiren bir madde",
				"Olağanüstü halin ilanına ilişkin TBMM onay kararının ardından Resmî Gazetede yayımlanan şekil bakımından denetime konu Anayasa değişikliği"
			], 0, "2709 m.148/1 son cümleye göre olağanüstü hallerde ve savaş hallerinde çıkarılan Cumhurbaşkanlığı Kararnamelerinin şekil ve esas bakımından Anayasaya aykırılığı iddiasıyla Anayasa Mahkemesinde dava açılamaz. Ancak diğer seçeneklerdeki olağan CBK, kanun, TBMM İçtüzüğü ve Anayasa değişikliği (şekil yönünden) AYM denetimine tabidir.", "2709 m.148/1 · 6216 m.35"),
			qKarma(1, 9, "İleri", "2709 sayılı Anayasanın 10. maddesinde düzenlenen \"kanun önünde eşitlik\" ilkesi ile ilgili olarak aşağıdakilerden hangisi yanlıştır?", [
				"Devlet organları ve idare makamları bütün işlemlerinde kanun önünde eşitlik ilkesine uygun olarak hareket etmek zorundadır.",
				"Kadınlar ve erkekler eşit haklara sahiptir ve Devlet bu eşitliğin yaşama geçmesini sağlamakla yükümlüdür.",
				"Çocuklar, yaşlılar, özürlüler, harp ve vazife şehitlerinin dul ve yetimleri ile malul ve gaziler için alınacak tedbirler eşitlik ilkesine aykırı sayılmaz.",
				"Kamu hizmetine girmede yalnızca görevin gerektirdiği nitelikler aranır; ayrım gözetilmez.",
				"Pozitif ayrımcılık niteliğindeki tedbirler Anayasanın 10. maddesi uyarınca yalnızca kadınlar için öngörülmüş olup diğer dezavantajlı grupları kapsamaz."
			], 4, "2709 m.10/2-3 (2004 ve 2010 değişiklikleri) uyarınca kadınlar için alınan tedbirlerin yanı sıra çocuklar, yaşlılar, özürlüler, harp ve vazife şehitlerinin dul ve yetimleri ile malul ve gaziler için alınacak tedbirler de eşitlik ilkesine aykırı sayılmaz.", "2709 m.10 · 6701 m.3"),
			qKarma(1, 10, "İleri", "6216 sayılı Kanun ve 2709 sayılı Anayasa birlikte incelendiğinde, Anayasa Mahkemesi tarafından \"iptal davası\" (soyut norm denetimi) açılabilecek normlar ve dava açma süreleri bakımından aşağıdaki eşleştirmelerden hangisi doğrudur?", [
				"Olağan Cumhurbaşkanlığı Kararnamesi (şekil ve esas) — 60 gün; TBMM İçtüzüğü (şekil ve esas) — 60 gün; Anayasa değişikliği (yalnız şekil) — 10 gün",
				"Kanunlar (şekil) — 60 gün; Kanunlar (esas) — 10 gün; Olağan CBK (esas) — 60 gün",
				"Anayasa değişikliği (esas) — 10 gün; Olağan CBK (esas) — 60 gün; Yönetmelik (esas) — 60 gün",
				"Kanunlar (şekil) — 10 gün; TBMM İçtüzüğü (yalnız şekil) — 60 gün; Milletlerarası antlaşma — 60 gün",
				"Olağan CBK (şekil) — 10 gün; Kanunlar (esas) — 60 gün; OHAL CBK (esas) — 10 gün"
			], 0, "2709 m.148 ve m.151 ile 6216 m.37’ye göre: Kanunların şekil bozukluğuna dayalı iptal davası 10 gün (esas için 60 gün); Anayasa değişikliklerinin yalnız şekil bakımından iptal davası 10 gün; olağan CBK’lar ve TBMM İçtüzüğünün hem şekil hem esas bakımından iptal davası ise yayımından itibaren 60 gün içinde açılır. Yönetmelikler Danıştay/idari yargıda denetlenir; antlaşmalar ve OHAL CBK’ları AYM norm denetimine tabi değildir.", "2709 m.148, 150, 151 · 6216 m.35, 37"),
			qKarma(1, 11, "İleri", "10 sayılı Resmî Gazete Hakkında Cumhurbaşkanlığı Kararnamesi ve 2709 sayılı Anayasa hükümleri uyarınca, bir kanunun yürürlüğe girmesine ilişkin aşağıdaki ifadelerden hangisi doğrudur?", [
				"Kanun metninde yürürlük tarihi ayrıca gösterilmemişse, kanun Resmî Gazetede yayımlandığı gün yürürlüğe girer.",
				"Yürürlük tarihi belirtilmeyen kanunlar Resmî Gazetede yayımlandıkları günü izleyen 45. günün sonunda yürürlüğe girer.",
				"Cumhurbaşkanı tarafından Resmî Gazetede yayımlanmasına karar verilen bir kanun mutlaka yayımından 15 gün sonra yürürlüğe girer.",
				"Cumhurbaşkanlığı Kararnameleri yürürlük tarihi içermese dahi ancak TBMM’de onaylandıktan sonraki gün yürürlüğe girer.",
				"TBMM İçtüzüğü değişiklikleri Resmî Gazetede yayımlanmaz; Genel Kurulda kabul edildiği anda hüküm doğurur."
			], 0, "2018 tarihli 10 sayılı Resmî Gazete Hakkında CBK m.7 uyarınca kanunlar, CBK’lar ve yönetmelikler ile diğer düzenleyici işlemler, metinlerinde ayrı bir yürürlük tarihi belirtilmemişse Resmî Gazetede yayımlandıkları gün yürürlüğe girer (eski 1322 sayılı Kanundaki 45 gün kuralı yürürlükten kaldırılmıştır). TBMM İçtüzüğü değişiklikleri de Resmî Gazetede yayımlanır ve yayımlandığı gün yürürlüğe girer.", "2709 m.89, 104 · 10 CBK m.7"),
			qKarma(1, 12, "Orta", "2709 sayılı Anayasanın Başlangıç hükümlerinin hukuki niteliği ile ilgili aşağıdaki ifadelerden hangisi doğrudur?", [
				"Anayasanın dayandığı temel görüş ve ilkeleri belirten Başlangıç kısmı Anayasa metnine dâhildir ve normatif bağlayıcılığa sahiptir.",
				"Başlangıç kısmı yalnızca tarihsel bir önsöz niteliğinde olup Anayasa Mahkemesi denetiminde ölçü norm olarak kullanılamaz.",
				"Anayasanın 176. maddesi uyarınca yalnızca madde kenar başlıkları Anayasa metnine dâhildir; Başlangıç kısmı metin dışındadır.",
				"Başlangıç metni Türkiye Büyük Millet Meclisinin üye tamsayısının salt çoğunluğuyla her zaman değiştirilebilir.",
				"Başlangıç metnine atıf yalnızca Cumhurbaşkanlığı Kararnamelerinin yorumunda yapılabilir; kanunların yorumunda uygulanmaz."
			], 0, "2709 m.176/1’e göre \"Anayasanın dayandığı temel görüş ve ilkeleri belirten başlangıç kısmı, Anayasa metnine dahildir.\" Buna karşın m.176/2 uyarınca madde kenar başlıkları, sadece ilgili oldukları maddelerin konusunu ve maddeler arasındaki sıralama ve bağlantıyı gösterir, Anayasa metninden sayılmaz. Ayrıca m.2, Başlangıçta belirtilen temel ilkelere atıf yaptığı için Başlangıç m.4 dolayımıyla değiştirilemezlik koruması altındadır.", "2709 m.2, 4, 176"),
			qKarma(1, 13, "İleri", "Bir idari işlem tesis edilirken uygulanan kanun hükmünün, daha sonra Anayasa Mahkemesi tarafından iptal edilip iptal kararının Resmî Gazetede yayımlandığı tarihten itibaren 6 ay sonra yürürlüğe girmesine karar verilmiştir. 2709 sayılı Anayasa m.153 ve 6216 sayılı Kanun hükümleri uyarınca aşağıdakilerden hangisi doğrudur?", [
				"AYM, iptal hükmünün yürürlüğe gireceği tarihi kararın Resmî Gazetede yayımlandığı günden başlayarak bir yılı geçmemek üzere ayrıca kararlaştırabilir; iptal kararları geriye yürümez.",
				"İptal kararının yürürlüğü 6 ay ertelenmiş olsa bile iptal edilen kanun hükmü iptal kararının verildiği gün kendiliğinden uygulanamaz hâle gelir.",
				"Anayasa Mahkemesi iptal kararı verirken yürürlük tarihini erteleyemez; yürürlük ertelemesi sadece CBK’lar için geçerlidir.",
				"İptal kararı yürürlüğe girdiğinde, daha önce kesinleşmiş olan tüm mahkeme kararları kendiliğinden hükümsüz hale gelir.",
				"Anayasa Mahkemesi iptal kararını verirken yürürlük tarihini en fazla 2 yıl süreyle erteleyebilir ve bu süre içinde boşluğu bizzat doldurur."
			], 0, "2709 m.153/3-5 ve 6216 m.66 uyarınca kanun, CBK veya TBMM İçtüzüğü ya da bunların hükümleri, iptal kararlarının Resmî Gazetede yayımlandığı tarihte yürürlükten kalkar. Gereken hallerde AYM iptal hükmünün yürürlüğe gireceği tarihi kararın Resmî Gazetede yayımlandığı günden başlayarak bir yılı geçmemek üzere ayrıca kararlaştırabilir. İptal kararları geriye yürümez ve AYM kanun koyucu gibi hareketle yeni bir uygulamaya yol açacak biçimde hüküm tesis edemez.", "2709 m.153 · 6216 m.66"),
			qKarma(1, 14, "İleri", "Somut norm denetimi (itiraz yolu) kapsamında bir davaya bakmakta olan idare mahkemesi, uygulayacağı kanun hükmünü Anayasaya aykırı görerek Anayasa Mahkemesine başvurmuştur. 2709 m.152 ve 6216 m.40–41 çerçevesinde bu süreçle ilgili aşağıdakilerden hangisi yanlıştır?", [
				"AYM işin kendisine gelişinden başlamak üzere 5 ay içinde kararını verir ve açıklar; bu sürede karar verilmezse mahkeme davayı yürürlükteki kanuna göre sonuçlandırır, ancak AYM kararı kesin hüküm öncesi gelirse mahkeme buna uymak zorundadır.",
				"AYM’nin işin esasına girerek verdiği ret kararının Resmî Gazetede yayımlanmasından sonra 10 yıl geçmedikçe aynı kanun hükmünün Anayasaya aykırılığı iddiasıyla tekrar itiraz başvurusu yapılamaz.",
				"Anayasa Mahkemesine itiraz yoluna yalnızca adli yargı mahkemeleri değil, idare ve vergi mahkemeleri ile yüksek mahkemeler de bakmakta oldukları davalar nedeniyle başvurabilir.",
				"Mahkeme, taraflardan birinin ileri sürdüğü aykırılık iddiasının ciddi olduğu kanısına varırsa başvurur; ciddi bulmazsa bu iddia ancak esas hükümle birlikte temyiz merciince karara bağlanır.",
				"Anayasa Mahkemesine itiraz başvurusu üzerine ilk inceleme aşamasında eksiklik görülse dahi mahkemenin davayı geri bırakma süresi hiçbir durumda sınırlanamaz."
			], 4, "2709 m.152 ve 6216 m.40–41’e göre AYM işin gelişinden itibaren 5 ay içinde karar verir; 5 ay içinde karar verilmezse mahkeme yürürlükteki kanuna göre davayı sonuçlandırır (yani bekletici mesele süresiz değildir!). Ayrıca AYM kararını esas hüküm kesinleşinceye kadar verirse mahkeme AYM kararına uymak zorundadır.", "2709 m.152 · 6216 m.40, 41"),
			qKarma(1, 15, "İleri", "2709 sayılı Anayasa, 1 sayılı CBK ve 2575 sayılı Danıştay Kanunu çerçevesinde yürütmenin düzenleyici işlemlerine ilişkin aşağıdaki yargılardan hangisi doğrudur?", [
				"Cumhurbaşkanı, kanunların uygulanmasını sağlamak üzere ve bunlara aykırı olmamak şartıyla yönetmelikler çıkarabilir; bu yönetmeliklere karşı iptal davası ilk derece mahkemesi olarak Danıştayda açılır.",
				"Bakanlıklar ve kamu tüzel kişileri yalnızca kendi teşkilat kanunlarında açık hüküm bulunmasa dahi ülke çapında vergi oranlarını belirleyen yönetmelikler çıkarabilir.",
				"Cumhurbaşkanlığı Kararnameleri ile yönetmelikler normlar hiyerarşisinde aynı basamakta yer alır ve sonradan çıkan yönetmelik önceki CBK’yı ilga eder.",
				"Hangi yönetmeliklerin Resmî Gazetede yayımlanacağı Cumhurbaşkanlığı Kararnamesi ile değil, münhasıran TBMM İçtüzüğü ile belirlenir.",
				"Olağan dönemde çıkarılan tüm yönetmeliklerin Anayasaya uygunluk denetimi ilk derece mahkemesi sıfatıyla Anayasa Mahkemesi tarafından yapılır."
			], 0, "2709 m.124 uyarınca Cumhurbaşkanı, bakanlıklar ve kamu tüzelkişileri, kendi görev alanlarını ilgilendiren kanunların ve CBK’ların uygulanmasını sağlamak üzere ve bunlara aykırı olmamak şartıyla yönetmelikler çıkarabilirler. Hangi yönetmeliklerin RG’de yayımlanacağı kanunla belirtilir (3011 sy. Kanun). 2575 m.24 uyarınca Cumhurbaşkanınca çıkarılan yönetmelikler ve ülke çapında uygulanacak yönetmeliklerin iptal davası ilk derece mahkemesi olarak Danıştayda görülür.", "2709 m.124 · 2575 m.24 · 3011 m.1"),
			qKarma(1, 16, "İleri", "Bir milletlerarası antlaşmanın TBMM tarafından uygun bulunması ve onaylanması süreciyle ilgili aşağıdaki işlemlerden hangisi yürütme organına (Cumhurbaşkanına) aittir?", [
				"Antlaşmayı Türkiye Cumhuriyeti adına onaylamak ve Resmî Gazetede yayımlamak",
				"Türk kanunlarına değişiklik getiren antlaşmanın onaylanmasını uygun bulma kanununu kabul etmek",
				"Antlaşmanın Anayasaya uygunluğunu Resmî Gazetede yayımlanmasından önce soyut norm denetimiyle karara bağlamak",
				"Süresi 1 yılı aşmayan ticari antlaşmaların bilgisine sunulduğu TBMM Genel Kurulunda antlaşma metnini madde madde oylayarak değiştirmek",
				"Temel haklara ilişkin bir antlaşma ile çelişen kanunun TBMM tarafından re’sen ilga edildiğini ilan etmek"
			], 0, "2709 m.90 ve m.104/11 ile 9 sayılı CBK uyarınca milletlerarası antlaşmaları onaylamak ve yayımlamak Cumhurbaşkanının görev ve yetkisidir. TBMM ise uygun bulma kanununu kabul eder; antlaşmalar AYM norm denetimine tabi değildir.", "2709 m.90, 104/11 · 9 CBK"),
			qKarma(1, 17, "İleri", "Anayasa Mahkemesinin 2709 sayılı Anayasa m.4 ve m.148 kapsamında yaptığı şekil denetimine ilişkin olarak aşağıdakilerden hangisi doğrudur?", [
				"Kanunların şekil bakımından Anayasaya aykırılığı yalnızca son oylamanın öngörülen çoğunlukla yapılıp yapılmadığı hususu ile sınırlıdır ve sadece Cumhurbaşkanı veya TBMM üyelerinin beşte biri tarafından dava açılabilir.",
				"Kanunların şekil bakımından aykırılığı hem Cumhurbaşkanı hem de TBMM’de en fazla üyeye sahip iki siyasi parti grubunca yayımından itibaren 60 gün içinde dava edilebilir.",
				"Anayasa Mahkemesi, itiraz yoluyla (somut norm denetimi) önüne gelen bir kanunu şekil bakımından da iptal edebilir.",
				"Anayasa değişikliklerinin şekil bakımından iptal davası TBMM’de en az 100 milletvekilinin imzası ile yayımından itibaren 30 gün içinde açılabilir.",
				"Şekil bozukluğu nedeniyle iptal davasında siyasi parti gruplarının dava açma yetkisi vardır."
			], 0, "2709 m.148/2 ve m.150’ye göre kanunların şekil bakımından denetlenmesi yalnız Cumhurbaşkanı veya TBMM üyelerinin 1/5’i (120 MV) tarafından 10 gün içinde istenebilir (parti gruplarının şekil davası açma yetkisi yoktur!). Şekil bozukluğu itiraz yoluyla ileri sürülemez ve kanunlarda sadece son oylamanın öngörülen çoğunlukla yapılıp yapılmadığıyla sınırlıdır.", "2709 m.148/2, 150 · 6216 m.36"),
			qKarma(1, 18, "İleri", "2709 sayılı Anayasada yer alan egemenlik, yasama, yürütme ve hukuk devleti ilkeleri kapsamında aşağıdakilerden hangisi yanlıştır?", [
				"Egemenliğin kullanılması hiçbir surette hiçbir kişiye, zümreye veya sınıfa bırakılamaz.",
				"Hiçbir kimse veya organ kaynağını Anayasadan almayan bir Devlet yetkisi kullanamaz.",
				"Devletin temel amaç ve görevlerinden biri, kişinin temel hak ve hürriyetlerini sosyal hukuk devleti ve adalet ilkeleriyle bağdaşmayacak surette sınırlayan siyasal, ekonomik ve sosyal engelleri kaldırmaktır.",
				"Anayasa hükümleri, yasama, yürütme ve yargı organlarını, idare makamlarını ve diğer kuruluş ve kişileri bağlayan temel hukuk kurallarıdır.",
				"Kamu tüzel kişiliği yalnızca Anayasada sayılan mahalli idareler için öngörülmüş olup başka bir kanunla veya Cumhurbaşkanlığı Kararnamesi ile kurulamaz."
			], 4, "2709 m.123/3 uyarınca kamu tüzel kişiliği, kanunla veya Cumhurbaşkanlığı Kararnamesiyle kurulur. Anayasada sayılanların dışında da kanun veya CBK ile yeni kamu tüzel kişileri ihdas edilebilir.", "2709 m.5, 6, 11, 123/3"),
			qKarma(1, 19, "Orta", "2709 sayılı Anayasa m.104 ile 1 sayılı Cumhurbaşkanlığı Kararnamesi birlikte değerlendirildiğinde, olağan dönem Cumhurbaşkanlığı Kararnameleri ile ilgili aşağıdakilerden hangisi düzenlenebilir?", [
				"Cumhurbaşkanlığı merkez teşkilatı ile bakanlıkların kurulması, görev ve yetkileri",
				"Türk vatandaşlığının kazanılması ve kaybedilmesi şartları",
				"Suç ve cezalar ile bunların zamanaşımı süreleri",
				"Seçim çevrelerinin belirlenmesi ve milletvekili seçim barajı oranı",
				"Vergi oranları dışında yeni bir genel gelir vergisi ihdası"
			], 0, "2709 m.104/17’ye göre Anayasanın İkinci Kısmının Birinci ve İkinci Bölümlerinde yer alan temel haklar, kişi hakları ve ödevleri (vatandaşlık m.66, suç ve cezalar m.38 vb.) ile Dördüncü Bölümde yer alan siyasi haklar ve ödevler (seçme seçilme m.67, vergi m.73 vb.) CBK ile düzenlenemez. Bakanlıklar ve merkez/taşra teşkilatları ise m.106/son gereğince CBK ile düzenlenir.", "2709 m.104/17, 106 · 1 CBK"),
			qKarma(1, 20, "İleri", "Bir ilçede görev yapan Kaymakam, ilçe merkezindeki bir resmi dairede Türk Bayrağının yırtık ve kirli biçimde çekili olduğunu tespit etmiş; ayrıca aynı gün uluslararası bir anlaşmaya dayanılarak yürürlüğe giren ve temel haklara ilişkin hükümler içeren bir düzenlemenin uygulanmasıyla ilgili bir belediye zabıta işlemine karşı itirazla karşılaşmıştır. 2893 sayılı Kanun ve 2709 sayılı Anayasa m.90 ışığında Kaymakamın hukuki değerlendirmelerinden hangisi doğrudur?", [
				"Yırtık veya kirli Türk Bayrağının çekilmesine ilişkin kabahat fiilinde 2893 sayılı Kanun m.8 yollamasıyla Kabahatler Kanunu m.32 uyarınca idari para cezası uygulama yetkisi mahallin en büyük mülki amiri olarak kendisine aittir; temel haklara dair milletlerarası antlaşma ile kanun çatışırsa antlaşma hükmü esas alınır.",
				"Bayrak ihlallerinde idari para cezası verme yetkisi münhasıran ilçe belediye encümenine aittir; antlaşma ile kanun çatıştığında ise sonraki tarihli kanun uygulanır.",
				"2893 sayılı Kanuna göre bayrak standartları TBMM İçtüzüğü ekinde yer alır; antlaşmaların uygulanıp uygulanmayacağına ilçe idare kurulu karar verir.",
				"Kaymakam, Türk Bayrağının yarıya çekilmesine her türlü yerel olayda tek başına ve sürekli karar verebilir; temel haklara ilişkin antlaşmalar yalnızca yönetmelikten üstündür.",
				"Yabancı devletlerce onaylanıp TBMM’nin bilgisine sunulan 1 yıllık ticari antlaşmalar da temel haklara ilişkin tüm kanunları kendiliğinden yürürlükten kaldırır."
			], 0, "2893 m.8’e göre bu Kanuna aykırı fiiller suç oluşturmadığı takdirde mahallin en büyük mülki amiri (ilçede kaymakam, ilde vali) tarafından 5326 sayılı Kabahatler Kanunu m.32 uyarınca idari para cezası uygulanır. Ayrıca 2709 m.90/5 gereği usulüne göre yürürlüğe girmiş temel hak ve özgürlüklere ilişkin milletlerarası antlaşmalarla kanunların çatışması hâlinde antlaşma hükümleri esas alınır.", "2709 m.3, 90/5 · 2893 m.4, 7, 8 · 5326 m.32")
		]
	},
	{
		id: "anayasa-karma-02",
		testNumber: 2,
		title: "Karma Test 2 · Temel Haklar Rejimi, Sınırlama, Kişi Güvenliği ve Toplantı/Örgütlenme",
		articleRange: "2709 m.12–34 · 2911 · 2559 · 5253 · 2935",
		focusSummary: "Temel hakların sınırlanması ve OHAL’de durdurulması, çekirdek haklar, yakalama-arama süreleri, basın güvenceleri, dernekler ve toplantı-gösteri yürüyüşleri.",
		durationMinutes: 25,
		questions: [
			qKarma(2, 1, "İleri", "2709 sayılı Anayasanın 13. ve 15. maddeleri ile 2935 sayılı Olağanüstü Hal Kanunu hükümleri karşılaştırıldığında, temel hak ve hürriyetlerin sınırlanması ve durdurulması rejimine ilişkin aşağıdaki yargılardan hangisi doğrudur?", [
				"Olağan dönemde temel haklar yalnızca kanunla, özlerine dokunulmaksızın ve özel sınırlama sebeplerine bağlı olarak sınırlandırılabilirken; olağanüstü hal dönemlerinde Anayasa m.15’teki çekirdek haklara ve milletlerarası hukuk yükümlülüklerine aykırı olmamak kaydıyla durumun gerektirdiği ölçüde hakların kullanılması kısmen veya tamamen durdurulabilir.",
				"2001 Anayasa değişikliğinden sonra dahi Anayasanın 13. maddesinde tüm temel haklar için geçerli genel sınırlama sebepleri korunmuştur.",
				"Olağanüstü halde çıkarılan Cumhurbaşkanlığı Kararnameleri ile kişinin düşünce ve kanaatlerini açıklamaya zorlanabilmesi geçici olarak mümkündür.",
				"Olağan dönemde Anayasanın 13. maddesi gereğince temel hak ve hürriyetlerin sınırlandırılması, ölçülülük ilkesine uymak koşuluyla Cumhurbaşkanlığı Kararnamesiyle de yapılabilir.",
				"Suç ve cezaların geçmişe yürütülememesi ilkesi olağanüstü hal ilanıyla birlikte 6 ay süreyle askıya alınabilir."
			], 0, "2709 m.13 (2001 değişikliği) ile genel sınırlama sebepleri kaldırılmış; olağan dönemde temel hak ve hürriyetlerin özlerine dokunulmaksızın yalnızca Anayasanın ilgili maddelerinde belirtilen sebeplere bağlı olarak ve ancak kanunla (m.104/17 gereği kişi hakları ve siyasi haklarda CBK yasağıyla) sınırlanabileceği öngörülmüştür. m.15 ise savaş, seferberlik ve olağanüstü hallerde çekirdek haklar saklı kalmak üzere durumun gerektirdiği ölçüde durdurmaya cevaz verir.", "2709 m.13, 15, 104/17 · 2935 m.4"),
			qKarma(2, 2, "İleri", "Aşağıdakilerden hangisi 2709 sayılı Anayasanın 15. maddesinin ikinci fıkrasında sayılan ve savaş, seferberlik veya olağanüstü hallerde dahi dokunulamayan \"çekirdek haklar\" arasında yer almaz?", [
				"Düşünce ve kanaatleri açıklama ve yayma hürriyeti",
				"Savaş hukukuna uygun fiiller sonucu meydana gelen ölümler dışında yaşama hakkı",
				"Suç ve cezaların geçmişe yürütülememesi ilkesi",
				"Suçluluğu mahkeme kararı ile saptanıncaya kadar kimsenin suçlu sayılamaması",
				"Kimsenin din, vicdan, düşünce ve kanaatlerini açıklamaya zorlanamaması ve bunlardan dolayı suçlanamaması"
			], 0, "2709 m.15/2’deki çekirdek alan içinde \"düşünce ve kanaatlerini açıklamaya zorlanamama\" (m.25) yer alır; ancak \"düşünceyi açıklama ve yayma hürriyeti\" (m.26) çekirdek haklar listesinde değildir ve OHAL’de ölçülülük ilkesi sınırları içinde durdurulabilir.", "2709 m.15/2, 25, 26"),
			qKarma(2, 3, "İleri", "Bir ilçe emniyet müdürlüğü, gecikmesinde sakınca bulunan bir hâl kapsamında Cumhuriyet savcısının yazılı emriyle bir şüphelinin konutunda arama yapmış ve bazı dijital materyallere el koymuştur. 2709 sayılı Anayasa m.20, m.21 ve 5271 sayılı CMK hükümleri birlikte değerlendirildiğinde bu işleme ilişkin hukuki süreç nasıl işlemelidir?", [
				"Yetkili merciin el koyma kararı 24 saat içinde görevli hâkimin onayına sunulur; hâkim, kararını el koymadan itibaren 48 saat içinde açıklar, aksi hâlde el koyma kendiliğinden kalkar.",
				"Yetkili merciin kararı 48 saat içinde görevli hâkimin onayına sunulur; hâkim ise 24 saat içinde kararını açıklar.",
				"Cumhuriyet savcısının yazılı emriyle yapılan konut araması ve el koymada sonradan hâkim onayına gerek bulunmamaktadır.",
				"Hâkim onay süresi yalnızca toplu suçlarda 72 saat olup bireysel suçlarda savcı kararı kesindir.",
				"El koyma kararının onaylanması için dosya doğrudan Anayasa Mahkemesi Başkanlık Divanına gönderilir."
			], 0, "2709 m.20/2 ve m.21/1 uyarınca gecikmesinde sakınca bulunan hallerde kanunla yetkili kılınan merciin yazılı emriyle yapılan konut araması ve el koyma işlemlerinde, yetkili merciin kararı 24 saat içinde görevli hâkimin onayına sunulur. Hâkim kararını el koymadan itibaren 48 saat içinde açıklar; aksi hâlde karar kendiliğinden kalkar.", "2709 m.20, 21 · 5271 m.119, 127"),
			qKarma(2, 4, "İleri", "2709 sayılı Anayasanın 34. maddesi, 2911 sayılı Toplantı ve Gösteri Yürüyüşleri Kanunu ve 5442 sayılı İl İdaresi Kanunu birlikte incelendiğinde, toplantı ve gösteri yürüyüşü hakkına ilişkin aşağıdakilerden hangisi yanlıştır?", [
				"Herkes, önceden izin almadan silahsız ve saldırısız toplantı ve gösteri yürüyüşü düzenleme hakkına sahiptir; ancak 2911 sayılı Kanun uyarınca toplantıdan en az 48 saat önce mülki amire bildirimde bulunulması gerekir.",
				"İlçede düzenlenecek bir toplantıyı erteleme veya yasaklama yetkisi 2911 sayılı Kanunda öngörülen hâllerde ilçe sınırları içinde kaymakama aittir.",
				"Açık yerlerdeki toplantılar, güneş doğmadan önce başlayabilir ve gece boyunca devam etmek üzere kaymakamlık iznine bağlanabilir.",
				"Vali, kamu düzeni veya güvenliğinin olağan hayatı durduracak veya kesintiye uğratacak şekilde bozulması ya da bozulacağına ilişkin ciddi belirtilerin bulunması hâlinde 5442 sayılı Kanun m.11/C kapsamında ildeki giriş çıkışları ve toplantıları en fazla 15 gün süreyle sınırlayabilir.",
				"Toplantı ve gösteri yürüyüşü düzenleme hakkı, Anayasaya göre ancak millî güvenlik, kamu düzeni, suç işlenmesinin önlenmesi, genel sağlığın ve genel ahlâkın veya başkalarının hak ve özgürlüklerinin korunması amacıyla ve kanunla sınırlanabilir."
			], 2, "2911 sayılı Toplantı ve Gösteri Yürüyüşleri Kanunu m.7 uyarınca açık yerlerdeki toplantılar ile yürüyüşler güneş doğmadan önce başlayamaz; güneş batmadan önce dağılacak şekilde yapılır (kapalı yerlerde saat 24.00’e kadar devam edebilir). Diğer şıklardaki 48 saat bildirim, kaymakamlık/valilik erteleme-yasaklama yetkileri ve 5442 m.11/C çerçevesindeki 15 günlük tedbir doğrudur.", "2709 m.34 · 2911 m.7, 10, 17, 19 · 5442 m.11/C"),
			qKarma(2, 5, "İleri", "2709 sayılı Anayasanın 19. maddesi ve 5271 sayılı CMK hükümleri çerçevesinde kişi hürriyeti ve güvenliği ile yakalama-gözaltı sürelerine ilişkin aşağıdakilerden hangisi doğrudur?", [
				"Yakalanan veya tutuklanan kişi, tutulma yerine en yakın mahkemeye gönderilmesi için gerekli süre hariç en geç 48 saat ve toplu olarak işlenen suçlarda en çok 4 gün içinde hâkim önüne çıkarılır.",
				"Yakalanan kişinin yakınlarına haber verilmesi yalnızca kişinin yazılı talepte bulunması ve Cumhuriyet savcısının uygun görmesi halinde 48 saat sonra yapılır.",
				"Kimse, hâkim kararı olmaksızın bir suç şüphesiyle 7 gün süreyle Cumhuriyet savcılığı kararıyla tutuklanabilir.",
				"Haksız yakalama veya tutuklama nedeniyle tazminat istemleri ilk derece mercii olarak yalnızca Anayasa Mahkemesine bireysel başvuruyla ileri sürülebilir.",
				"Yakalanan kişinin yakalanma sebepleri ve hakkındaki iddialar ilk sorgudan sonra yazılı olarak bildirilir."
			], 0, "2709 m.19/5-7 uyarınca yakalanan kişi, tutulma yerine en yakın mahkemeye gönderilmesi için gerekli süre hariç en geç 48 saat ve toplu suçlarda en çok 4 gün içinde hâkim önüne çıkarılır; yakalanana yakalanma sebebi ve iddialar hemen bildirilir ve kişinin yakalandığı yakınlarına derhal bildirilir. Tutuklama yalnızca hâkim kararıyla mümkündür.", "2709 m.19 · 5271 m.91, 141"),
			qKarma(2, 6, "İleri", "2709 sayılı Anayasanın 33. maddesi ile 5253 sayılı Dernekler Kanunu hükümleri birlikte değerlendirildiğinde dernek kurma hürriyeti hakkında aşağıdakilerden hangisi yanlıştır?", [
				"Dernek kurmak için önceden mülki idare amirliğinden izin alınması gerekmez; kuruluş bildirimi ve eklerinin mülki idare amirliğine verilmesiyle tüzel kişilik kazanılır.",
				"Derneklerin genel kurullarında kararlar aksine hüküm yoksa katılanların salt çoğunluğu ile alınır; ancak tüzük değişikliği ve derneğin feshi kararları toplantıya katılan üyelerin üçte iki çoğunluğuyla alınabilir.",
				"Gecikmesinde sakınca bulunan hâllerde dernek, kanunla açıkça yetkili kılınan merciin kararıyla faaliyetten alıkonulabilir; ancak bu karar 24 saat içinde görevli hâkimin onayına sunulur ve hâkim 48 saat içinde kararını açıklamazsa idari karar kendiliğinden yürürlükten kalkar.",
				"Türk Silahlı Kuvvetleri ve kolluk kuvvetleri mensupları ile kamu hizmeti görevlilerinin dernek kurma hürriyetine mesleklerinin gerektirdiği ölçüde kanunla sınırlamalar getirilebilir.",
				"Bir derneğin tüzüğünde kanuna aykırılık tespit edilmesi hâlinde mülki idare amiri 60 gün içinde doğrudan derneğin feshine karar verebilir."
			], 4, "2709 m.33/5 ve 5253 sayılı Kanun uyarınca dernekler ancak kanunun öngördüğü hâllerde hâkim kararıyla kapatılabilir veya faaliyetten alıkonulabilir. Mülki idare amiri tüzükte aykırılık gördüğünde 30 gün içinde giderilmesini ister; giderilmezse derneğin feshi için Cumhuriyet başsavcılığına ihbarda bulunur, doğrudan feshedemez.", "2709 m.33 · 5253 m.3, 6, 32"),
			qKarma(2, 7, "İleri", "2709 sayılı Anayasanın 28–32. maddeleri ile 5187 sayılı Basın Kanunu kapsamında basın ve yayın hürriyetine ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Basın hürdür, sansür edilemez ve Devlet basın ile haber alma hürriyetlerini sağlayacak tedbirleri alır.",
				"Süreli yayın çıkarabilmek için önceden izin alınması ve mali teminat yatırılması şartı konulamaz; kanunun gösterdiği bilgi ve belgelerin yetkili mercie verilmesi yeterlidir.",
				"Kanuna uygun şekilde basın işletmesi olarak kurulan basımevi ve eklentileri, suç aleti olduğu gerekçesiyle dahi zapt ve müsadere edilemez veya işletilmekten alıkonulamaz.",
				"Süreli yayınların çıkarılmasında basım ve dağıtımı güvenceye bağlamak üzere kanunla yalnızca yüksek tirajlı gazeteler için mali teminat zorunluluğu getirilebilir.",
				"Düzeltme ve cevap hakkı, ancak kişilerin haysiyet ve şereflerine dokunulması veya kendileriyle ilgili gerçeğe aykırı yayınlar yapılması hâllerinde tanınır ve kanunla düzenlenir."
			], 3, "2709 m.29 ve m.30 uyarınca süreli ve süresiz yayınlar önceden izin alma ve mali teminat yatırma şartına bağlanamaz. Tiraj büyüklüğüne göre dahi mali teminat zorunluluğu getirilemez. Ayrıca 2004 Anayasa değişikliği ile m.30’daki basımevinin suç aleti olduğu gerekçesiyle zapt/müsadere edilebileceği istisnası kaldırılmıştır.", "2709 m.28, 29, 30, 32 · 5187 m.7, 14"),
			qKarma(2, 8, "İleri", "2709 sayılı Anayasanın 16. maddesi, 6458 sayılı Yabancılar ve Uluslararası Koruma Kanunu ile ilgili diğer temel hak hükümleri birlikte değerlendirildiğinde yabancıların hak ve özgürlüklerine ilişkin aşağıdakilerden hangisi yanlıştır?", [
				"Temel hak ve hürriyetler, yabancılar için milletlerarası hukuka uygun olarak kanunla sınırlanabilir.",
				"Türkiye’de kanuni ikametgahı olan yabancılar da dilekçe hakkından mutlak ve karşılıklılık aranmaksızın yararlanırlar.",
				"Siyasi haklar ve ödevler bakımından seçme, seçilme ve kamu hizmetine girme hakları kural olarak Türk vatandaşlarına özgüdür.",
				"Bir yabancının sınır dışı edilmesi kararına karşı yargı yolu açık olup, 6458 sayılı Kanun kapsamında idare mahkemesine başvurulabilir.",
				"Suçluların geri verilmesi bakımından vatandaşın suç sebebiyle yabancı bir ülkeye verilmemesi esas olmakla birlikte, Uluslararası Ceza Divanına taraf olmanın gerektirdiği yükümlülükler bu kuralın istisnasıdır."
			], 1, "2709 m.74 ve 3071 sayılı Dilekçe Hakkının Kullanılmasına Dair Kanun m.3 uyarınca Türkiye’de ikamet eden yabancılar dilekçe hakkından ancak \"karşılıklılık esası gözetilmek\" ve dilekçelerinin Türkçe yazılması kaydıyla yararlanabilirler.", "2709 m.16, 38/son, 74 · 3071 m.3 · 6458 m.53"),
			qKarma(2, 9, "İleri", "2709 sayılı Anayasanın 38. maddesinde güvence altına alınan suç ve cezalara ilişkin esaslar bakımından aşağıdaki yargılardan hangisi yanlıştır?", [
				"Hiçbir sözleşmeden doğan yükümlülüğü yerine getirememesinden dolayı kimse özgürlüğünden alıkonulamaz.",
				"Ölüm cezası ve genel müsadere cezası verilemez.",
				"Ceza sorumluluğu şahsidir; idare, kişi hürriyetinin kısıtlanması sonucunu doğuran bir müeyyide uygulayamaz.",
				"Kanuna aykırı olarak elde edilmiş bulgular, yalnızca terör suçlarında hâkim kararıyla delil olarak kabul edilebilir.",
				"Hiç kimse kendisini ve kanunda gösterilen yakınlarını suçlayan bir beyanda bulunmaya veya bu yolda delil göstermeye zorlanamaz."
			], 3, "2709 m.38/6 uyarınca \"Kanuna aykırı olarak elde edilmiş bulgular, delil olarak kabul edilemez.\" Bu hüküm mutlak bir yasaktır; suç türüne göre herhangi bir istisnası bulunmamaktadır.", "2709 m.38 · 5271 m.206, 217"),
			qKarma(2, 10, "Orta", "2709 sayılı Anayasanın 23. maddesi ve 5682 sayılı Pasaport Kanunu birlikte değerlendirildiğinde yerleşme ve seyahat hürriyetine ilişkin aşağıdaki ifadelerden hangisi doğrudur?", [
				"Vatandaşın yurt dışına çıkma hürriyeti ancak suç soruşturması veya kovuşturması sebebiyle hâkim kararına bağlı olarak sınırlanabilir.",
				"Vatandaş sınır dışı edilebilir ancak ülkeye dönme hakkı her koşulda idari izinle sınırlandırılabilir.",
				"Yerleşme hürriyeti, yalnızca olağanüstü hal dönemlerinde Cumhurbaşkanlığı Kararnamesiyle sınırlandırılabilir.",
				"Seyahat hürriyeti, sosyal ve ekonomik gelişmeyi sağlamak amacıyla yalnızca belediye meclisi kararıyla kısıtlanabilir.",
				"Vergi borcu bulunan her vatandaşın yurt dışına çıkışı idarenin tek yanlı kararıyla süresiz yasaklanır."
			], 0, "2709 m.23/5 (2010 değişikliği) uyarınca vatandaşın yurt dışına çıkma hürriyeti, ancak suç soruşturması veya kovuşturması sebebiyle hâkim kararına bağlı olarak sınırlanabilir. Vergi borcu nedeniyle idarenin doğrudan yurt dışına çıkış yasağı koyması 2010 değişikliği ile ortadan kaldırılmıştır. Ayrıca vatandaş sınır dışı edilemez ve yurda girme hakkından yoksun bırakılamaz.", "2709 m.23 · 5682 m.22"),
			qKarma(2, 11, "İleri", "2709 sayılı Anayasanın 17. ve 18. maddeleri ile 5237 sayılı TCK ve 2559 sayılı Polis Vazife ve Salahiyet Kanunu birlikte değerlendirildiğinde zor kullanma ve zorla çalıştırma yasağı hakkında aşağıdakilerden hangisi yanlıştır?", [
				"Olağanüstü hallerde vatandaşlardan istenecek hizmetler ile şekil ve şartları kanunla düzenlenen ülke ihtiyaçlarının gerektirdiği alanlarda öngörülen beden veya fikir çalışmaları zorla çalıştırma sayılmaz.",
				"Polisin 2559 sayılı Kanun m.16 kapsamındaki silah kullanma yetkisi, Anayasa m.17/4’teki meşru müdafaa, yakalama ve tutuklama kararlarının yerine getirilmesi, isyanın bastırılması gibi kanunun cevaz verdiği zorunlu hallerde geçerlidir.",
				"Hükümlülük veya tutukluluk süreleri içindeki çalıştırmalar, Anayasa m.18 uyarınca zorla çalıştırma yasağının istisnaları arasındadır.",
				"Kolluk görevlilerinin görevleri sırasında işkence ve eziyet yasağını ihlal eden fiilleri hakkında da 2709 m.17/3 mutlak koruma sağlar.",
				"Vatandaşlık ödevi olarak öngörülen hizmetler nedeniyle kişi kendi rızası olmaksızın sürekli olarak kamu hizmetinde memur statüsüne zorlanabilir."
			], 4, "2709 m.18’de hiç kimsenin zorla çalıştırılamayacağı ve angaryanın yasak olduğu hükme bağlanmıştır. İstisnalar; hükümlülük/tutukluluk sürelerindeki çalıştırmalar, OHAL’de istenecek hizmetler ve kanunla şekli düzenlenen ülke ihtiyaçlarının gerektirdiği beden/fikir çalışmalarıdır. Vatandaşın sürekli memurluğa zorlanması kabul edilemez.", "2709 m.17, 18 · 2559 m.16 · 2935 m.8"),
			qKarma(2, 12, "İleri", "Aşağıdaki olayların hangisinde 2709 sayılı Anayasa ve 2911 sayılı Kanun ile 2559 sayılı PVSK uyarınca mülki amirin veya kolluğun işlemi Anayasal güvencelere aykırılık taşır?", [
				"Bir kaymakamın, ilçede düzenlenmek istenen toplantı için 48 saat önceden bildirimde bulunulmuş olmasına karşın sadece muhalif görüşlerin dile getirileceği gerekçesiyle toplantıyı 1 ay ertelemesi",
				"Bir valinin, kamu düzenini ağır biçimde bozacak silahlı çatışma ihbarı üzerine ildeki tüm açık alan toplantılarını 5442 sayılı Kanun m.11/C uyarınca 10 gün süreyle yasaklaması",
				"Polisin, ruhsatsız silah taşındığı yönünde makul ve somut şüphe üzerine hâkim kararı veya gecikmesinde sakınca bulunan halde mülki amirin yazılı emriyle önleme araması yapması",
				"Kanuna aykırı şekilde dağılmamakta direnen ve taşlı saldırıda bulunan topluluğa uyarı yapıldıktan sonra orantılı biçimde zor kullanılarak müdahale edilmesi",
				"İlçedeki bir kapalı salon toplantısının saat 24.00’te sona erdirilmesinin 2911 sayılı Kanun kapsamında istenmesi"
			], 0, "2911 sayılı Kanun m.17’ye göre erteleme veya yasaklama ancak millî güvenlik, kamu düzeni, suç işlenmesinin önlenmesi, genel sağlık/ahlak veya başkalarının hak ve özgürlüklerinin korunması amacıyla ve açık, yakın tehlike halinde yapılabilir. Yalnızca muhalif görüşlerin dile getirilecek olması Anayasa m.26 ve m.34 bakımından meşru sınırlama sebebi değildir.", "2709 m.26, 34 · 2911 m.17, 19 · 2559 m.9 · 5442 m.11/C"),
			qKarma(2, 13, "İleri", "2709 sayılı Anayasanın 20. maddesinin son fıkrasıyla güvenceye alınan kişisel verilerin korunması hakkı ile 6698 sayılı Kişisel Verilerin Korunması Kanunu birlikte incelendiğinde aşağıdakilerden hangisi yanlıştır?", [
				"Herkes, kendisiyle ilgili kişisel verilerin korunmasını isteme hakkına sahiptir.",
				"Kişisel veriler ancak kanunda öngörülen hallerde veya kişinin açık rızasıyla işlenebilir.",
				"Kişinin kendisiyle ilgili kişisel veriler hakkında bilgilendirilme, bunlara erişme, bunların düzeltilmesini veya silinmesini talep etme hakkı anayasal güvence altındadır.",
				"Özel nitelikli kişisel verilerin işlenmesi şartları Cumhurbaşkanlığı Kararnamesiyle doğrudan yeni istisnalar eklenerek genişletilebilir.",
				"Kişisel verilerin korunmasına ilişkin esas ve usuller kanunla düzenlenir."
			], 3, "2709 m.20/3 (2010 değişikliği) uyarınca kişisel verilerin korunmasına ilişkin esas ve usuller kanunla düzenlenir. Ayrıca kişisel verilerin korunması Anayasanın İkinci Kısmının İkinci Bölümünde (Kişinin Hakları ve Ödevleri) yer aldığından m.104/17 gereği Cumhurbaşkanlığı Kararnamesiyle düzenlenemez.", "2709 m.20/3, 104/17 · 6698 m.4, 5, 6, 11"),
			qKarma(2, 14, "İleri", "2709 sayılı Anayasanın 24. maddesi ve 1739 sayılı Millî Eğitim Temel Kanunu birlikte değerlendirildiğinde din ve vicdan hürriyeti hakkında aşağıdakilerden hangisi doğrudur?", [
				"Din ve ahlak eğitim ve öğretimi Devletin gözetim ve denetimi altında yapılır; din kültürü ve ahlak öğretimi ilk ve ortaöğretim kurumlarında okutulan zorunlu dersler arasında yer alır.",
				"Ortaöğretim kurumlarındaki zorunlu din kültürü ve ahlak öğretimi dersinin müfredatı yalnızca Diyanet İşleri Başkanlığınca hazırlanıp onaylanır.",
				"İbadet, dini ayin ve törenler hiçbir sınırlamaya tabi olmaksızın kamu düzenini ve genel ahlakı bozacak şekilde dahi serbestçe yapılabilir.",
				"Kimse dini inanç ve kanaatlerinden dolayı kınanamaz; ancak olağanüstü hal ilanında kişilerin dini kanaatlerini açıklamaları istenebilir.",
				"Diyanet İşleri Başkanlığı siyasi partilerin programlarını laiklik ilkesi bakımından incelemekle görevlidir."
			], 0, "2709 m.24/4 uyarınca din ve ahlak eğitim ve öğretimi Devletin gözetim ve denetimi altında yapılır; din kültürü ve ahlak öğretimi ilk ve ortaöğretim kurumlarında okutulan zorunlu dersler arasındadır. İbadet ve ayinler m.14 hükümlerine aykırı olmamak şartıyla serbesttir; m.15/2 gereğince OHAL’de dahi kimse din ve vicdan kanaatini açıklamaya zorlanamaz.", "2709 m.15/2, 24, 136 · 1739 m.12"),
			qKarma(2, 15, "Orta", "2709 sayılı Anayasanın 22. maddesi ile 5651 sayılı İnternet Ortamında Yapılan Yayınların Düzenlenmesi Hakkında Kanun ve CMK hükümleri birlikte düşünüldüğünde haberleşme hürriyeti konusunda aşağıdakilerden hangisi yanlıştır?", [
				"Haberleşmenin gizliliği esastır ve bu gizlilik kural olarak hâkim kararıyla sınırlandırılabilir.",
				"Gecikmesinde sakınca bulunan hallerde kanunla yetkili kılınan merciin yazılı emriyle de haberleşme engellenebilir veya gizliliğine dokunulabilir.",
				"Yetkili merciin gecikmesinde sakınca bulunan halde verdiği karar 24 saat içinde görevli hâkimin onayına sunulur.",
				"Hâkim, onayına sunulan kararı en geç 48 saat içinde açıklamazsa karar kendiliğinden kalkar.",
				"Haberleşme hürriyetinin istisnalarının uygulanacağı kamu kurum ve kuruluşları Anayasada tek tek sayılmıştır ve kanunla yenileri eklenemez."
			], 4, "2709 m.22/3’e göre istisnaların uygulanacağı kamu kurum ve kuruluşları kanunla belirtilir; Anayasada tek tek sayılmamıştır.", "2709 m.22 · 5271 m.135"),
			qKarma(2, 16, "İleri", "5237 sayılı Türk Ceza Kanunu ve 2709 sayılı Anayasa m.14 ile m.38 hükümleri birlikte incelendiğinde, temel hak ve hürriyetlerin kötüye kullanılmaması ilkesi hakkında aşağıdaki tespitlerden hangisi doğrudur?", [
				"Anayasada yer alan hak ve hürriyetlerden hiçbiri, Devletin ülkesi ve milletiyle bölünmez bütünlüğünü bozmayı ve insan haklarına dayanan demokratik ve laik Cumhuriyeti ortadan kaldırmayı amaçlayan faaliyetler biçiminde kullanılamaz.",
				"Anayasa m.14’ün ihlali halinde uygulanacak yaptırımlar doğrudan Cumhurbaşkanlığı Kararnamesi ile ihdas edilir.",
				"Anayasanın 14. maddesine aykırı eylemler nedeniyle milletvekili dokunulmazlığı hiçbir şart aranmaksızın kendiliğinden ortadan kalkar.",
				"Anayasa hükümlerinin hiçbiri Anayasada yer alan bir hakkı mutlak olarak ortadan kaldıracak şekilde yorumlanamazsa da m.14 yasağı kapsamındaki suçlarda masumiyet karinesi uygulanmaz.",
				"Temel hakların kötüye kullanılmasına ilişkin ceza yaptırımları Anayasa Mahkemesinin Genel Kurulu tarafından ilk derece ceza mahkemesi sıfatıyla karara bağlanır."
			], 0, "2709 m.14/1 ve m.14/3 uyarınca temel hak ve hürriyetler Devletin ülkesi ve milletiyle bölünmez bütünlüğünü bozmak ve insan haklarına dayanan demokratik ve laik Cumhuriyeti ortadan kaldırmak amacıyla kullanılamaz ve buna aykırı hareket edenler hakkında uygulanacak müeyyideler kanunla düzenlenir. Masumiyet karinesi m.15/2’de çekirdek haktır; m.83/2’deki dokunulmazlık istisnası için ise \"seçimden önce soruşturmasına başlanılmış olmak\" şartı aranır.", "2709 m.14, 15/2, 38, 83/2"),
			qKarma(2, 17, "İleri", "2709 sayılı Anayasanın 31. maddesi ile 6112 sayılı Radyo ve Televizyonların Kuruluş ve Yayın Hizmetleri Hakkında Kanun ve 298 sayılı Seçimlerin Temel Hükümleri Hakkında Kanun birlikte değerlendirildiğinde kamu tüzelkişilerinin elindeki kitle haberleşme araçlarından yararlanma hakkına ilişkin aşağıdakilerden hangisi doğrudur?", [
				"Kişiler ve siyasi partiler, kamu tüzelkişilerinin elindeki basın dışı kitle haberleşme ve yayın araçlarından yararlanma hakkına sahiptir; bu yararlanmanın şartları ve usulleri kanunla düzenlenir.",
				"Seçim dönemlerinde TRT televizyon ve radyolarından yalnızca iktidar partisi ile TBMM’de grubu bulunan en büyük muhalefet partisi yararlanabilir.",
				"Kamu tüzelkişilerinin elindeki basın dışı kitle haberleşme araçları bakımından düzeltme ve cevap hakkı tanınmaz.",
				"Kitle haberleşme araçlarından yararlanmaya ilişkin kanuni sınırlandırmalarda ölçülülük ilkesi uygulanmaz.",
				"Yayınların durdurulmasına seçim dönemlerinde yalnızca RTÜK değil ilçe seçim kurulları da süresiz olarak karar verebilir."
			], 0, "2709 m.31/1 uyarınca kişiler ve siyasi partiler, kamu tüzelkişilerinin elindeki basın dışı kitle haberleşme ve yayın araçlarından yararlanma hakkına sahiptir ve bu yararlanmanın şartları ve usulleri kanunla düzenlenir (298 sy. Kanun m.52 vd. seçim propagandası esaslarını belirler). Ayrıca m.31/son uyarınca düzeltme ve cevap hakkı da saklıdır.", "2709 m.31 · 298 m.52 · 6112 m.8"),
			qKarma(2, 18, "İleri", "2709 sayılı Anayasa m.20 ve 2559 sayılı PVSK m.9 birlikte değerlendirildiğinde kolluğun \"önleme araması\" yapabilmesi için aranan usul ve esaslarla ilgili aşağıdakilerden hangisi yanlıştır?", [
				"Önleme araması için kural olarak usulüne göre verilmiş hâkim kararı gerekir.",
				"Gecikmesinde sakınca bulunan hallerde kanunla yetkili kılınan merciin (örneğin mülki amirin) yazılı emri ile de önleme araması yapılabilir.",
				"Önleme araması kişinin üstünde, aracında veya özel kâğıtlarında yalnızca suç işlendikten sonra delil toplamak amacıyla yapılır.",
				"Konutta, yerleşim yerinde ve kamuya açık olmayan özel işyerlerinde önleme araması yapılamaz.",
				"Önleme aramasına dair yazılı emir yetkili hâkimin onayına sunulur."
			], 2, "2559 m.9 uyarınca önleme araması, suç işlenmesinin veya tehlikenin önlenmesi (idari/önleyici kolluk) amacıyla yapılır; suç işlendikten sonra delil toplamak amacıyla yapılan arama ise CMK kapsamındaki adli aramadır. Ayrıca konutta, yerleşim yerinde ve kamuya açık olmayan özel işyerlerinde önleme araması yapılamaz (2559 m.9/son).", "2709 m.20 · 2559 m.9"),
			qKarma(2, 19, "İleri", "Bir ilçede bulunan üç sivil toplum kuruluşu, çevre koruma amacıyla ortak bir yürüyüş ve açık hava basın açıklaması yapmak için mülki amirliğe bildirim vermiştir. Kaymakam, güzergâhtaki devlet hastanesi acil servis girişini tamamen kapatacak bir noktada toplanılmasının kamu düzeni ve genel sağlık bakımından tehlike oluşturacağını tespit etmiştir. 2911 sayılı Kanun ve 2709 m.34 ışığında en hukuka uygun idari tutum hangisidir?", [
				"Bildirim üzerine güzergâh veya toplantı yerinin değiştirilmesini düzenleme kurulundan istemek ve toplantı hakkının özüne dokunmadan kamu düzeni ile genel sağlığı koruyacak şekilde alternatif yer belirlenmesini sağlamak",
				"Yürüyüş hakkı tamamen mutlak olduğu için hastane girişini kapatsa dahi müdahale etmemek",
				"Düzenleyicilerin kurduğu dernekleri 5253 sayılı Kanun kapsamında tek taraflı kararla kapatmak",
				"İlçede gelecek 6 ay boyunca yapılacak tüm basın açıklamalarını ve yürüyüşleri kalıcı olarak yasaklamak",
				"Toplantı günü beklenmeksizin katılacak tüm üyeler hakkında 4 gün gözaltı kararı vermek"
			], 0, "2709 m.13 ve m.34 ile 2911 sayılı Kanun m.10 ve m.22 birlikte değerlendirildiğinde mülki amirlik temel hakkın özüne dokunmadan ölçülülük ilkesi gereğince hastane önü gibi kritik noktalar yerine belirlenmiş toplantı ve gösteri alanlarında yapılmasını sağlayabilir; dernek kapatma veya 6 ay genel yasak ölçüsüz ve yetkisizdir.", "2709 m.13, 34 · 2911 m.6, 10, 22"),
			qKarma(2, 20, "İleri", "2709 sayılı Anayasada güvence altına alınan \"suç ve ceza hükümleri\" ile \"kişi dokunulmazlığı\" ilkeleri çerçevesinde Anayasa Mahkemesi veya ceza mahkemesi önündeki bir olayda aşağıdakilerden hangisi Anayasaya aykırıdır?", [
				"İdare tarafından ruhsatsız işyeri hakkında uygulanan idari para cezasının tahsili amacıyla işyeri sahibine 15 gün hapis yaptırımı öngörülmesi",
				"Tutukluluğu devam eden bir sanığın kendi isteğiyle yargılama sürecinde susma hakkını kullanması",
				"İşlendiği tarihte suç olmayan bir fiilden dolayı sonradan çıkarılan kanunla sanığın cezalandırılmaması",
				"Gözaltı süresinin toplu suçlarda hâkim kararı veya yasal süre sınırları içinde 4 gün olarak uygulanması",
				"Konut aramasına ilişkin gecikmesinde sakınca bulunan hal yazılı emrinin 24 saatte hâkim onayına sunulması"
			], 0, "2709 m.38/11 uyarınca \"İdare, kişi hürriyetinin kısıtlanması sonucunu doğuran bir müeyyide uygulayamaz.\" Silahlı Kuvvetlerin iç düzeni bakımından kanunla getirilen istisnalar dışında idari makamların doğrudan hürriyeti bağlayıcı ceza (hapis/disiplin hapsi) vermesi Anayasaya aykırıdır.", "2709 m.19, 21, 38/11")
		]
	},
	{
		id: "anayasa-karma-03",
		testNumber: 3,
		title: "Karma Test 3 · Mülkiyet, Kamulaştırma, Sosyal-Ekonomik Haklar ve Mali Ödevler",
		articleRange: "2709 m.35–65, 73 · 2942 · 4688 · 5018",
		focusSummary: "Mülkiyet hakkı, kamulaştırma bedeli ve taksit istisnaları, AYM’nin 2025–2026 kamulaştırma iptalleri, kamu görevlileri toplu sözleşme/hakem kurulu, devletleştirme ve verginin kanuniliği.",
		durationMinutes: 25,
		questions: [
			qKarma(3, 1, "İleri", "2709 sayılı Anayasanın 46. maddesi ile 2942 sayılı Kamulaştırma Kanunu hükümleri birlikte incelendiğinde, kamulaştırma bedelinin taksitle ödenebileceği hâller ve ödeme esaslarına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Kamulaştırma bedeli ile kesin hükme bağlanan artırım bedeli kural olarak nakden ve peşin olarak ödenir.",
				"Tarım reformunun uygulanması, büyük enerji ve sulama projeleri ile iskân projelerinin gerçekleştirilmesi, yeni ormanların yetiştirilmesi, kıyıların korunması ve turizm amacıyla yapılan kamulaştırmalarda bedel eşit taksitlerle ödenebilir ve taksitlendirme süresi 5 yılı aşamaz.",
				"Taksitlendirmede peşinat miktarı genel bütçe kanununda gösterilen miktardan (altıda birden) az olamaz ve taksitlere Devlet borçları için öngörülen en yüksek faiz haddi uygulanır.",
				"Kamulaştırılan topraktan o toprağı doğrudan doğruya işleten küçük çiftçiye ait olanların bedeli, projenin niteliğine bakılmaksızın her halde peşin ödenir.",
				"Belediyelerin ilçe içi imar yolu genişletmek için yaptığı kamulaştırmalarda bedel, belediye meclisi kararıyla doğrudan 5 yıllık eşit taksite bağlanabilir."
			], 4, "2709 m.46/2–4 ve 2942 m.3/2 uyarınca kamulaştırma bedelinin taksitle ödenebilmesi yalnızca Anayasada sayılan özel amaçlı büyük projeler (tarım reformu, büyük enerji/sulama, iskân, yeni orman, kıyıların korunması, turizm) için ve kanunla öngörülmesi şartıyla mümkündür; belediye meclisinin imar yolu kamulaştırmasını doğrudan taksitlendirmesi mümkün değildir.", "2709 m.46 · 2942 m.3/2"),
			qKarma(3, 2, "İleri", "2942 sayılı Kamulaştırma Kanununun 22, 23 ve 30. maddeleri ile 2709 sayılı Anayasanın 35. ve 46. maddeleri çerçevesinde idareler arası mal devri ve mal sahibinin geri alma hakkına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Bir kamu tüzelkişisinin veya kurumunun sahip olduğu taşınmaz mal, kaynak veya irtifak hakkı diğer bir kamu tüzelkişisi veya kurumu tarafından kamulaştırılamaz.",
				"Kamu tüzelkişilerinin devir talebine 60 gün içinde cevap verilmezse veya ret cevabı verilirse uyuşmazlık Danıştayın ilgili idari dairesince incelenerek kesin karara bağlanır.",
				"Kamulaştırılan taşınmaza artık ihtiyaç kalmaması hâlinde bu durum mal sahibine tebliğ edilir ve mal sahibi tebliğden itibaren 3 ay içinde bedeli ödeyerek taşınmazı geri alabilir.",
				"Kamulaştırma bedelinin kesinleşmesinden itibaren 5 yıl içinde kamulaştırma amacına uygun tesisat/işlem yapılmazsa mal sahibi 1 yıl içinde geri alma hakkını kullanabilir.",
				"Büyük enerji ve sulama projeleri kapsamında taksitle yapılan kamulaştırmalarda dahi 5 yıl içinde işlem yapılmazsa mal sahibi 2942 sayılı Kanunun 23. maddesindeki geri alma hakkını eksiksiz kullanabilir."
			], 4, "2942 sayılı Kanun m.23/4’e göre m.3/2’de belirtilen (taksitle ödeme yapılan büyük enerji, sulama, iskân vb.) projelerin gerçekleştirilmesi amacıyla yapılan kamulaştırmalarda 23. maddedeki geri alma hakkı uygulanmaz. Diğer seçeneklerdeki 60 gün / Danıştay ilgili idari dairesi kesin kararı (m.30), 3 ay geri alma (m.22) ve 5 yıl + 1 yıl geri alma (m.23) kuralları doğrudur.", "2709 m.35, 46 · 2942 m.3/2, 22, 23, 30"),
			qKarma(3, 3, "İleri", "2942 sayılı Kamulaştırma Kanununun 27. maddesi ile 2709 sayılı Anayasa m.46 birlikte değerlendirildiğinde \"acele kamulaştırma\" uygulamasına ilişkin olarak aşağıdakilerden hangisi doğrudur?", [
				"3634 sayılı Milli Müdafaa Mükellefiyeti Kanununun uygulanmasında yurt savunması ihtiyacına veya aceleliğine Cumhurbaşkanınca karar alınacak hallerde ya da özel kanunlarla öngörülen olağanüstü durumlarda kıymet takdiri dışındaki işlemler sonradan tamamlanmak üzere idarenin istemiyle mahkemece 7 gün içinde taşınmaz değer tespiti yapılarak el konulabilir.",
				"Acele kamulaştırma kararı il sınırları içinde valinin, ilçe sınırları içinde ise kaymakamın onayıyla tek başına alınabilir.",
				"Acele kamulaştırmada taşınmazın bedeli ilk olarak 5 yıllık eşit taksitlerle malike ödenir.",
				"Acele kamulaştırma kararlarına karşı yargı yolu Anayasa m.46 gereğince tamamen kapalıdır.",
				"Acele kamulaştırmada mahkeme kararı olmaksızın sadece idarenin el koyma tutanağı ile 24 saat içinde mülkiyet doğrudan Hazine adına tescil edilir."
			], 0, "2942 m.27 (700 sayılı KHK değişikliği sonrası) uyarınca acele kamulaştırma kararları; yurt savunması ihtiyacına veya aceleliğine Cumhurbaşkanınca karar alınacak hallerde ya da özel kanunlarda öngörülen olağanüstü durumlarda uygulanır; idarenin istemi üzerine mahkemece 7 gün içinde belirlenen değer yatırılarak taşınmaza el konulabilir (diğer işlemler sonradan tamamlanır).", "2709 m.46 · 2942 m.27"),
			qKarma(3, 4, "İleri", "2709 sayılı Anayasanın 35. ve 36. maddeleri çerçevesinde Anayasa Mahkemesinin 2025–2026 döneminde 2942 sayılı Kamulaştırma Kanununa ilişkin verdiği güncel iptal kararları göz önüne alındığında, aşağıdakilerden hangisi AYM tarafından mülkiyet hakkı veya hak arama hürriyeti açısından Anayasaya aykırı bulunarak iptal edilmiş hükümlerden biridir?", [
				"İdarece açılan bedel tespiti ve tescil davasında asliye hukuk mahkemesince verilen tescil hükmünün \"kesin olup\" temyiz edilemeyeceğine dair ibare (m.10) ile malikin idari yargıda açtığı iptal davasında \"yürütmenin durdurulması kararı alındığını belgelendirme\" şartı (m.14)",
				"Kamulaştırmada öncelikle satın alma usulünün denenmesini zorunlu kılan m.8 hükmü",
				"Küçük çiftçiye ait toprağın bedelinin her halde peşin ödenmesine ilişkin Anayasa m.46/4 hükmü",
				"Kamu tüzelkişileri arasındaki devir anlaşmazlıklarının Danıştayca çözülmesini düzenleyen m.30 hükmü",
				"Kamulaştırma bedelinin belirlenmesinde taşınmazın objektif emsal ve gelir değerlerinin esas alınmasına ilişkin m.11 kriterleri"
			], 0, "Anayasa Mahkemesi E.2025/190 K.2026/38 sayılı kararıyla 2942 m.10’daki \"tescil hükmü kesin olup\" ibaresini mülkiyet ve adil yargılanma hakkı bakımından iptal etmiş (yürürlük 21/2/2027); ayrıca E.2024/139 K.2025/141 kararıyla m.14’teki \"yürütmenin durdurulması kararı alındığını belgelendirmedikleri\" yönündeki katı şartı iptal etmiştir.", "2709 m.35, 36, 46 · 2942 m.10, 14 (AYM 2025/141 & 2026/38)"),
			qKarma(3, 5, "İleri", "2709 sayılı Anayasanın 51, 53 ve 54. maddeleri ile 4688 sayılı Kamu Görevlileri Sendikaları ve Toplu Sözleşme Kanunu birlikte değerlendirildiğinde kamu görevlilerinin sendika ve toplu sözleşme haklarına ilişkin aşağıdakilerden hangisi yanlıştır?", [
				"Memurlar ve diğer kamu görevlileri, toplu sözleşme yapma hakkına sahiptir.",
				"Toplu sözleşme görüşmelerinde uyuşmazlık çıkması halinde taraflar Kamu Görevlileri Hakem Kuruluna başvurabilir.",
				"Kamu Görevlileri Hakem Kurulunun kararları kesin olup toplu sözleşme hükmündedir.",
				"Toplu sözleşmeden yararlanacak olan memurlar ve diğer kamu görevlileri, hakem kurulu aşamasında uzlaşma sağlanamazsa Anayasa m.54 uyarınca greve çıkabilirler.",
				"İşçi ve memurların sendika kurma ve üye olma hakları önceden izin almaksızın serbesttir; kimse bir sendikaya üye olmaya ya da üyelikten ayrılmaya zorlanamaz."
			], 3, "2709 m.53 ve m.54 uyarınca toplu iş sözleşmesi ve grev/lokavt işçiler için tanınmıştır. Memurlar ve diğer kamu görevlileri 2010 değişikliği ile toplu sözleşme hakkına kavuşmuş olsa da (uyuşmazlıkta Kamu Görevlileri Hakem Kurulu kararı kesin ve toplu sözleşme hükmündedir), grev hakları yoktur.", "2709 m.51, 53, 54 · 4688 m.28, 34"),
			qKarma(3, 6, "İleri", "2709 sayılı Anayasanın 54. maddesinde 2010 Anayasa değişikliği ile yapılan düzenleme dikkate alındığında grev ve lokavt hakkına ilişkin aşağıdakilerden hangisi artık Anayasa metninde yasaklanan bir grev türü değildir?", [
				"Siyasi amaçlı grev, genel grev ve dayanışma grevi",
				"Kanuni grev sırasındaki grev gözcülerinin işyeri önünde bulundurulması",
				"Toplu iş sözleşmesi sırasında uyuşmazlık çıkması hâlinde işçilerin kanuni grev yapması",
				"İşverenin kanuni grev karşısında lokavta başvurması",
				"Grev hakkının iyiniyet kurallarına aykırı şekilde milli serveti tahrip edici tarzda kullanılmaması"
			], 0, "2010 tarihli 5982 sayılı Kanunla 2709 m.54’te yer alan \"Siyasi amaçlı grev ve lokavt, dayanışma grev ve lokavtı, genel grev ve lokavt, işyeri işgali, işi yavaşlatma, verim düşürme ve diğer direnişler yapılamaz\" fıkrası yürürlükten kaldırılmıştır. Ayrıca grev esnasında işçilerin kasıtlı zararlarından sendikanın sorumluluğunu öngören hüküm de çıkarılmıştır.", "2709 m.54 (2010 değişikliği) · 6356 m.58"),
			qKarma(3, 7, "İleri", "2709 sayılı Anayasanın 73. maddesi ve 5018 sayılı Kamu Malî Yönetimi ve Kontrol Kanunu birlikte incelendiğinde vergi ödevi ve mali yükümlülüklere ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Vergi, resim, harç ve benzeri mali yükümlülükler kanunla konulur, değiştirilir veya kaldırılır.",
				"Vergi, resim, harç ve benzeri mali yükümlülüklerin muaflık, istisnalar ve indirimleriyle oranlarına ilişkin hükümlerinde kanunun belirttiği yukarı ve aşağı sınırlar içinde değişiklik yapmak yetkisi Cumhurbaşkanına verilebilir.",
				"Cumhurbaşkanı, kanunda hiçbir düzenleme ve alt-üst sınır bulunmayan bir alanda olağan Cumhurbaşkanlığı Kararnamesiyle doğrudan yeni bir çevre katkı vergisi ihdas edebilir.",
				"Herkes, kamu giderlerini karşılamak üzere mali gücüne göre vergi ödemekle yükümlüdür; vergi yükünün adaletli ve dengeli dağılımı maliye politikasının sosyal amacıdır.",
				"5018 sayılı Kanun kapsamında belirli bir mal veya hizmet bedeli olmaksızın tahsil edilen vergi ve benzeri gelirlerin bütçede gösterilmesi ve kanuni dayanağa bağlanması gerekir."
			], 2, "2709 m.73/3 ve m.104/17 uyarınca vergi ödevi Dördüncü Bölümde (Siyasi Haklar ve Ödevler) yer aldığından CBK ile düzenlenemez ve hiçbir şekilde yeni vergi ihdas edilemez. Yalnızca kanunun belirttiği yukarı ve aşağı sınırlar içinde oran, muaflık, istisna ve indirim değişiklikleri yapma yetkisi Cumhurbaşkanına verilebilir.", "2709 m.73, 104/17 · 5018 m.13"),
			qKarma(3, 8, "İleri", "2709 sayılı Anayasanın 47. maddesi ile 4046 sayılı Özelleştirme Uygulamaları Hakkında Kanun ve 2942 sayılı Kamulaştırma Kanunu birlikte değerlendirildiğinde \"Devletleştirme\" ve \"Özelleştirme\" kavramları hakkında aşağıdakilerden hangisi doğrudur?", [
				"Kamu hizmeti niteliği taşıyan özel teşebbüsler, kamu yararının zorunlu kıldığı hallerde kanunla ve gerçek karşılığı üzerinden devletleştirilebilir; Devletin mülkiyetindeki işletme ve varlıkların özelleştirilmesine ilişkin esas ve usuller de kanunla gösterilir.",
				"Devletleştirme, Cumhurbaşkanlığı Kararnamesiyle ve taşınmazların yalnızca vergi beyan değeri esas alınarak gerçekleştirilir.",
				"Özelleştirme yoluyla kamu hizmeti niteliğindeki tüm tekel işletmelerinin devri 5 yıllık taksitli kamulaştırma kurallarına tabidir.",
				"Devletleştirme bedeli her halde yalnızca 10 yıllık tahvillerle ödenir ve faiz yürütülmez.",
				"Kamulaştırma ile devletleştirme hukuken tamamen aynı işlem olup her ikisi de sadece idari kurul kararıyla yapılır."
			], 0, "2709 m.47/1-2’ye göre kamu hizmeti niteliği taşıyan özel teşebbüsler kamu yararının zorunlu kıldığı hallerde devletleştirilebilir; devletleştirme kanunla ve gerçek karşılığı üzerinden yapılır. Devletin ve KİT’lerin mülkiyetindeki işletme ve varlıkların özelleştirilmesine ilişkin esas ve usuller de kanunla gösterilir (m.47/3). Kamulaştırma taşınmaz mala yönelirken devletleştirme işletmeye yönelir.", "2709 m.46, 47 · 4046 m.1"),
			qKarma(3, 9, "Orta", "2709 sayılı Anayasanın 65. maddesi kapsamında Devletin sosyal ve ekonomik alanlardaki görevlerinin sınırına ilişkin aşağıdakilerden hangisi doğrudur?", [
				"Devlet, sosyal ve ekonomik alanlarda Anayasa ile belirlenen görevlerini, bu görevlerin amaçlarına uygun öncelikleri gözeterek mali kaynaklarının yeterliliği ölçüsünde yerine getirir.",
				"Devlet, sosyal hakları yerine getirirken bütçe ve mali kaynak yeterliliğine bakılmaksızın tüm talepleri 15 gün içinde karşılamak zorundadır.",
				"65. maddedeki mali kaynak yeterliliği ölçütü, kişinin yaşama hakkı ve mülkiyet hakkının ihlal edilmesinde de doğrudan mazeret olarak uygulanır.",
				"Sosyal ve ekonomik haklar olağanüstü hal dışında hiçbir kanunla düzenlenemez; sadece bütçe kanununda yer alır.",
				"65. madde uyarınca sosyal hakların tamamı Anayasa Mahkemesine bireysel başvuruya doğrudan konu edilebilir."
			], 0, "2709 m.65’e göre Devlet, sosyal ve ekonomik alanlarda Anayasa ile belirlenen görevlerini, bu görevlerin amaçlarına uygun öncelikleri gözeterek mali kaynaklarının yeterliliği ölçüsünde yerine getirir. Bu ölçü yalnızca sosyal/ekonomik ödevler için geçerlidir; klasik kişi haklarının yerine getirilmesinde mazeret olamaz.", "2709 m.65"),
			qKarma(3, 10, "İleri", "2709 sayılı Anayasanın 43, 44 ve 45. maddeleri ile 3621 sayılı Kıyı Kanunu ve 5403 sayılı Toprak Koruma ve Arazi Kullanımı Kanunu birlikte değerlendirildiğinde aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Kıyılar, Devletin hüküm ve tasarrufu altındadır ve deniz, göl ve akarsu kıyılarından yararlanmada öncelikle kamu yararı gözetilir.",
				"Devlet, toprağın verimli olarak işletilmesini korumak, geliştirmek ve erozyonla kaybedilmesini önlemek ile topraksız olan veya yeter toprağı bulunmayan çiftçiye toprak sağlamak amacıyla gerekli tedbirleri alır.",
				"Topraksız çiftçiye Devlet tarafından toprak sağlanması, tarım ormanlarının ve diğer toprak kaynaklarının küçülmesi sonucunu doğuramaz.",
				"Tarım arazileri ile çayır ve meraların amaç dışı kullanılmasını ve tahribini önlemek Devletin anayasal görevidir.",
				"Kıyılardan özel mülkiyet tesisi yoluyla yararlanma hakkı, belediye encümeni kararıyla 99 yıllığına tapuya tescil edilebilir."
			], 4, "2709 m.43 ve 3621 sayılı Kıyı Kanunu uyarınca kıyılar Devletin hüküm ve tasarrufu altındadır, özel mülkiyete konu olamaz ve tapuya tescil edilemez; yararlanmada öncelikle kamu yararı gözetilir.", "2709 m.43, 44, 45 · 3621 m.5, 6 · 5403 m.1"),
			qKarma(3, 11, "İleri", "2709 sayılı Anayasanın 169. ve 170. maddeleri ile 6831 sayılı Orman Kanunu birlikte değerlendirildiğinde ormanların korunması ve geliştirilmesi rejimine ilişkin aşağıdakilerden hangisi yanlıştır?", [
				"Bütün ormanların gözetimi Devlete aittir; Devlet ormanlarının mülkiyeti devrolunamaz ve bu ormanlar kanuna göre Devletçe yönetilir ve işletilir.",
				"Ormanlar zamanaşımı ile mülk edinilemez ve kamu yararı dışında irtifak hakkına konu olamaz.",
				"Yanan ormanların yerinde yeni orman yetiştirilir ve bu yerlerde başka çeşit tarım ve hayvancılık yapılamaz.",
				"Ormanlara zarar verebilecek hiçbir faaliyet ve eyleme müsaade edilemez; ormanların tahrip edilmesine yol açan siyasi propaganda yapılamaz.",
				"Münhasıran orman suçları için, TBMM üyelerinin üye tamsayısının salt çoğunluğu (301) ile genel ve özel af çıkarılabilir."
			], 4, "2709 m.169/3 son cümle uyarınca \"Münhasıran orman suçları için genel ve özel af çıkarılamaz.\" Zaten normal genel ve özel af da 3/5 (360) gerektirir; ancak orman suçları için münhasıran af çıkarılması Anayasal olarak tamamen yasaktır.", "2709 m.87, 169, 170 · 6831 m.1"),
			qKarma(3, 12, "İleri", "2709 sayılı Anayasanın 63. maddesi ve 2863 sayılı Kültür ve Tabiat Varlıklarını Koruma Kanunu birlikte değerlendirildiğinde tarih, kültür ve tabiat varlıklarının korunmasıyla ilgili aşağıdakilerden hangisi doğrudur?", [
				"Devlet, tarih, kültür ve tabiat varlıklarının ve değerlerinin korunmasını sağlar, bu amaçla destekleyici ve teşvik edici tedbirleri alır; bu varlık ve değerlerden özel mülkiyet konusu olanlara getirilecek sınırlamalar ve bu nedenle hak sahiplerine yapılacak yardımlar ve tanınacak muafiyetler kanunla düzenlenir.",
				"Özel mülkiyetteki kültür varlıklarına getirilen koruma sınırlamaları nedeniyle malike hiçbir şekilde muafiyet veya yardım tanınmaz.",
				"2863 sayılı Kanuna göre tescilli kültür varlıklarının korunması yalnızca belediye meclislerinin takdirine bırakılmıştır.",
				"Taşınır ve taşınmaz kültür varlıklarının devlet malı niteliği Anayasada değil yalnız yönetmeliklerde düzenlenmiştir.",
				"Tarih ve kültür varlıkları üzerinde özel mülkiyet hakkı tümüyle yasaklanmıştır."
			], 0, "2709 m.63 uyarınca Devlet, tarih, kültür ve tabiat varlıklarının ve değerlerinin korunmasını sağlar, destekleyici ve teşvik edici tedbirler alır. Bu varlıklardan özel mülkiyet konusu olanlara getirilecek sınırlamalar ve hak sahiplerine yapılacak yardımlar ve tanınacak muafiyetler kanunla düzenlenir.", "2709 m.63 · 2863 m.5, 12"),
			qKarma(3, 13, "İleri", "2709 sayılı Anayasanın 35. maddesi ve 2942 sayılı Kanunun 8. maddesi kapsamında kamulaştırmada \"satın alma usulü\" ile ilgili aşağıdakilerden hangisi doğrudur?", [
				"İdarelerin bu Kanuna göre yapacakları kamulaştırmalarda öncelikle satın alma usulünü uygulamaları esastır; satın alma usulü denenmeden doğrudan mahkemede bedel tespiti ve tescil davası açılamaz.",
				"İdare satın alma usulünü denemek zorunda değildir; doğrudan bedel tespiti davası açarak takdir ettiği bedeli yatırabilir.",
				"Satın alma usulünde uzlaşma sağlansa dahi idare malike pazarlık yapmaksızın bedelin yalnızca %50’sini öder.",
				"Kıymet takdir komisyonu üyeleri münhasıran ilçe belediye meclisi üyeleri arasından noter kurasıyla belirlenir.",
				"Satın alma usulü yalnızca belediyeler için geçerli olup merkezi idare kurumları bakımından zorunlu değildir."
			], 0, "2942 sayılı Kamulaştırma Kanunu m.8 uyarınca kamulaştırmada öncelikle satın alma usulünün denenmesi zorunludur (dava şartı niteliğindedir). Malik anlaşmaya yanaşmazsa idare m.10 uyarınca asliye hukuk mahkemesinde bedel tespiti ve tescil davası açar.", "2709 m.35, 46 · 2942 m.8, 10"),
			qKarma(3, 14, "İleri", "2709 sayılı Anayasanın 42. maddesi ve 222 sayılı İlköğretim ve Eğitim Kanunu ile 1739 sayılı Millî Eğitim Temel Kanunu birlikte değerlendirildiğinde eğitim ve öğrenim hakkı hakkında aşağıdakilerden hangisi yanlıştır?", [
				"Kimse, eğitim ve öğrenim hakkından yoksun bırakılamaz; öğrenim hakkının kapsamı kanunla tespit edilir ve düzenlenir.",
				"İlköğretim kız ve erkek bütün vatandaşlar için zorunludur ve Devlet okullarında parasızdır.",
				"Eğitim ve öğretim, Atatürk ilkeleri ve inkılâpları doğrultusunda, çağdaş bilim ve eğitim esaslarına göre, Devletin gözetim ve denetimi altında yapılır.",
				"Türkçeden başka hiçbir dil, eğitim ve öğretim kurumlarında Türk vatandaşlarına ana dilleri olarak okutulamaz ve öğretilemez; uluslararası anlaşma hükümleri saklıdır.",
				"Eğitim ve öğrenim kurumlarında yalnızca din dersleri dışında kalan derslerin denetimi Milli Eğitim Bakanlığına aittir."
			], 4, "2709 m.42/3 uyarınca eğitim ve öğretimin tamamı Devletin gözetim ve denetimi altında yapılır; m.42/4’e göre bu esaslara aykırı eğitim ve öğretim yerleri açılamaz. Din ve ahlak eğitim ve öğretimi de m.24 gereği Devletin gözetim ve denetimi altındadır.", "2709 m.24, 42 · 222 m.2 · 1739 m.17"),
			qKarma(3, 15, "Orta", "2709 sayılı Anayasanın 60. ve 61. maddeleri ile 5510 sayılı Sosyal Sigortalar ve Genel Sağlık Sigortası Kanunu birlikte incelendiğinde sosyal güvenlik hakkına ilişkin aşağıdaki ifadelerden hangisi doğrudur?", [
				"Herkes sosyal güvenlik hakkına sahiptir; Devlet bu güvenliği sağlayacak gerekli tedbirleri alır ve teşkilatı kurar.",
				"Sosyal güvenlik hakkı yalnızca kamu görevlileri için Anayasa güvencesine bağlanmıştır.",
				"Harp ve vazife şehitlerinin dul ve yetimleriyle malul ve gazilerin korunması Anayasada yer almayıp yalnızca yönetmelikle düzenlenmiştir.",
				"Sosyal güvenlik hakkının korunmasına yönelik tedbirler Anayasanın 10. maddesindeki eşitlik ilkesine aykırılık oluşturduğu için uygulanamaz.",
				"Devlet, yurt dışında çalışan Türk vatandaşlarının sosyal güvenlik hakları konusunda hiçbir tedbir almakla yükümlü değildir."
			], 0, "2709 m.60 herkesin sosyal güvenlik hakkına sahip olduğunu; m.61 harp ve vazife şehitlerinin dul ve yetimleriyle malul ve gazilerin, sakatların, yaşlıların ve korunmaya muhtaç çocukların özel olarak korunacağını; m.62 ise yabancı ülkelerde çalışan Türk vatandaşlarının sosyal güvenliklerinin korunmasını düzenler.", "2709 m.10, 60, 61, 62 · 5510 m.1"),
			qKarma(3, 16, "İleri", "2709 sayılı Anayasanın 48. ve 49. maddeleri ile 657 sayılı DMK ve 4857 sayılı İş Kanunu birlikte değerlendirildiğinde çalışma ve sözleşme hürriyeti hakkında aşağıdakilerden hangisi yanlıştır?", [
				"Herkes, dilediği alanda çalışma ve sözleşme hürriyetlerine sahiptir; özel teşebbüsler kurmak serbesttir.",
				"Devlet, özel teşebbüslerin milli ekonominin gereklerine ve sosyal amaçlara uygun yürümesini, güvenlik ve kararlılık içinde çalışmasını sağlayacak tedbirleri alır.",
				"Çalışma, herkesin hakkı ve ödevidir; Devlet çalışanların hayat seviyesini yükseltmek ve işsizliği önlemeye elverişli ekonomik bir ortam yaratmak için gerekli tedbirleri alır.",
				"Anayasaya göre dinlenmek çalışanların hakkıdır; ücretli hafta ve bayram tatili ile ücretli yıllık izin hakları ve şartları kanunla düzenlenir.",
				"Asgari ücretin tespitinde çalışanların geçim şartları göz önünde bulundurulmaz; yalnızca işveren temsilcilerinin tek yanlı beyanı esas alınır."
			], 4, "2709 m.55/2 uyarınca asgari ücretin tespitinde çalışanların geçim şartları ile ülkenin ekonomik durumu da göz önünde bulundurulur. Ayrıca Devlet çalışanların yaptığı işe uygun adaletli bir ücret elde etmeleri için gerekli tedbirleri alır.", "2709 m.48, 49, 50, 55 · 4857 m.39"),
			qKarma(3, 17, "İleri", "2709 sayılı Anayasanın 167. maddesi ile 4054 sayılı Rekabetin Korunması Hakkında Kanun ve 4734 sayılı Kamu İhale Kanunu birlikte düşünüldüğünde piyasa ve rekabet düzeni hakkında aşağıdakilerden hangisi doğrudur?", [
				"Devlet, para, kredi, sermaye, mal ve hizmet piyasalarının sağlıklı ve düzenli işlemelerini sağlayıcı ve geliştirici tedbirleri alır; piyasalarda fiilî veya anlaşma sonucu doğacak tekelleşme ve kartelleşmeyi önler.",
				"Tekelleşme ve kartelleşmenin önlenmesi yalnızca özel hukuk tüzel kişilerinin gönüllü etik kurallarına bırakılmıştır.",
				"Dış ticaretin ülke ekonomisinin yararına olmak üzere düzenlenmesi amacıyla ithalat, ihracat ve diğer dış ticaret işlemlerine vergi ve benzeri yükümlülükler dışında ek mali yükümlülük koymaya ve bunları kaldırmaya kanunla yalnızca İl Genel Meclisine yetki verilebilir.",
				"Rekabet kurumunun idari yaptırım kararlarına karşı Anayasa m.125 gereğince yargı yolu kapalıdır.",
				"4734 sayılı Kanuna göre kamu ihalelerinde saydamlık ve rekabet ilkeleri yalnızca özel teşebbüslerin kendi arasındaki sözleşmelerde uygulanır."
			], 0, "2709 m.167/1 uyarınca Devlet, para, kredi, sermaye, mal ve hizmet piyasalarının sağlıklı ve düzenli işlemelerini sağlayıcı ve geliştirici tedbirleri alır; piyasalarda fiilî veya anlaşma sonucu doğacak tekelleşme ve kartelleşmeyi önler. m.167/2 uyarınca dış ticaretin düzenlenmesi amacıyla vergi dışındaki ek mali yükümlülükleri koyma ve kaldırma yetkisi kanunla Cumhurbaşkanına verilebilir (eskiden Bakanlar Kurulu).", "2709 m.125, 167 · 4054 m.4 · 4734 m.5"),
			qKarma(3, 18, "İleri", "2709 sayılı Anayasanın 35. maddesi ile 56. maddesi (sağlık hizmetleri ve çevrenin korunması) ve 2872 sayılı Çevre Kanunu birlikte değerlendirildiğinde bir sanayi tesisinin ruhsatlandırılması sürecinde idarenin sorumluluğuna ilişkin aşağıdakilerden hangisi doğrudur?", [
				"Herkes sağlıklı ve dengeli bir çevrede yaşama hakkına sahip olduğundan ve çevreyi geliştirmek, çevre sağlığını korumak, çevre kirlenmesini önlemek Devletin ve vatandaşların ödevidir; idare, ruhsat ve ÇED süreçlerinde mülkiyet ve teşebbüs hürriyeti ile çevre hakkı arasında ölçülü denge gözetmekle yükümlüdür.",
				"Mülkiyet hakkı mutlak olduğundan özel sanayi tesisinin çevre kirliliğine yol açması halinde dahi ÇED olumsuz kararı verilemez.",
				"Çevrenin korunması yalnızca vatandaşların ahlaki bir ödevi olup Devlete anayasal bir görev yüklemez.",
				"2872 sayılı Çevre Kanunu kapsamında idari para cezası verilmesine Anayasa m.56 engeldir.",
				"Sağlıklı çevrede yaşama hakkı sadece köylerde yaşayan vatandaşlar bakımından geçerlidir."
			], 0, "2709 m.56/1-2 herkesin sağlıklı ve dengeli bir çevrede yaşama hakkına sahip olduğunu, çevreyi geliştirmenin, çevre sağlığını korumanın ve kirlenmeyi önlemenin Devletin ve vatandaşların ödevi olduğunu öngörür. İdare teşebbüs/mülkiyet hakkı ile çevre hakkı arasında m.13 ölçülülük ilkesi çerçevesinde denge kurar.", "2709 m.13, 35, 48, 56 · 2872 m.3, 10"),
			qKarma(3, 19, "İleri", "2709 sayılı Anayasanın 46. maddesi ile 2942 sayılı Kanunun 11. ve Geçici 6. maddeleri çerçevesinde Anayasa Mahkemesinin mülkiyet hakkı eksenindeki 2026 yılı güncel içtihadı da gözetildiğinde kamulaştırmasız el atma davaları ve kamu idarelerinin borçlarının icrası hakkında aşağıdakilerden hangisi doğrudur?", [
				"Kamulaştırmasız el atma nedeniyle hükmedilen tazminat alacaklarının tahsili sürecinde belediye ve kamu idarelerinin haczedilemezlik kalkanını ölçüsüz şekilde genişleten ve alacağın tahsilini imkânsızlaştıran düzenlemeler Anayasa m.35 ve m.36’ya aykırılık nedeniyle AYM iptaline konu olmaktadır.",
				"Kamulaştırmasız el atma durumunda vatandaş hiçbir zaman tazminat davası açamaz; yalnız 30 yıl sonra iade isteyebilir.",
				"İdarenin kamulaştırmasız el attığı taşınmaz için ödeyeceği tazminata hiçbir şekilde faiz yürütülemez.",
				"Kamulaştırma yapılmadan fiilen el atılan taşınmazın maliki, 5 yıl geçtikten sonra mülkiyet hakkını bedelsiz olarak idareye kaybetmiş sayılır.",
				"Kamulaştırmasız el atma davalarında görevli yargı yeri her halükârda Sayıştaydır."
			], 0, "AYM’nin 2942 Geçici m.6 ve İİK/5393 kapsamındaki güncel iptal kararlarında (örneğin E.2025/215 K.2026/105) kamu mal ve alacaklarının haczedilemeyeceğine ilişkin süresiz ve koşulsuz engellerin kamulaştırmasız el atmadan doğan yargı kararlarının icrasını belirsizleştirdiği ve mülkiyet ile mahkeme kararlarının icrası hakkını ihlal ettiği vurgulanmıştır.", "2709 m.35, 36, 46 · 2942 Geçici m.6 (AYM 2026/105)"),
			qKarma(3, 20, "İleri", "2709 sayılı Anayasa m.73’teki vergi ödevinin \"kanunilik\" ve \"mali güç\" ilkeleri ile 5393 sayılı Belediye Kanunu ve 2464 sayılı Belediye Gelirleri Kanunu birlikte değerlendirildiğinde aşağıdakilerden hangisi Anayasa ile bağdaşır?", [
				"Belediye meclisinin, 2464 sayılı Kanunda öngörülen alt ve üst sınırlar dâhilinde kalmak şartıyla kendi beldesinde uygulanacak harç veya tarife miktarını belirlemesi",
				"Belediye encümeninin kanuni dayanağı bulunmayan yeni bir \"şehir giriş vergisi\" koyması",
				"Valilik genel emri ile il genelindeki tüm taşınmaz sahiplerine %10 ek emlak vergisi getirilmesi",
				"Büyükşehir belediye başkanının tek başına vergi muaflığı ve istisnası yaratması",
				"Cumhurbaşkanlığı Kararnamesiyle kanunda hiç yer almayan yeni bir özel tüketim vergisi kalemi ihdas edilmesi"
			], 0, "2709 m.73/3’e göre vergi, resim, harç ve benzeri mali yükümlülükler kanunla konulur, değiştirilir veya kaldırılır. Kanunun çizdiği alt ve üst sınırlar çerçevesinde harç/ücret tarifelerinin yerel meclislerce belirlenmesi (2464 sy. Kanun uyarınca) kanunilik ilkesine uygundur; buna karşın idari organların kanuni dayanak olmadan yeni vergi/istisna ihdas etmesi Anayasaya aykırıdır.", "2709 m.73, 127 · 2464 m.96, 97 · 5393 m.18")
		]
	},
	{
		id: "anayasa-karma-04",
		testNumber: 4,
		title: "Karma Test 4 · Hak Arama Hürriyeti, Dilekçe, Bilgi Edinme, KDK ve TİHEK",
		articleRange: "2709 m.36, 40, 74 · 3071 · 4982 · 6328 · 6701",
		focusSummary: "Hak arama hürriyeti, kanuni hâkim güvencesi, başvuru yollarının gösterilmesi zorunluluğu, 3071/4982 süreleri, KDK (6328) ve 7547 sayılı Kanun ile güncellenen TİHEK (6701) hükümleri.",
		durationMinutes: 25,
		questions: [
			qKarma(4, 1, "İleri", "2709 sayılı Anayasanın 74. maddesi ve 6328 sayılı Kamu Denetçiliği Kurumu Kanunu (703 sayılı KHK uyumu dahil) birlikte değerlendirildiğinde Kamu Denetçiliği Kurumunun (KDK) yapısı ve görev alanına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Kamu Denetçiliği Kurumu, Türkiye Büyük Millet Meclisi Başkanlığına bağlı, kamu tüzel kişiliğini haiz, özel bütçeli bir kurumdur.",
				"Kurum; bir Kamu Başdenetçisi ve beş kamu denetçisinden oluşur; Başdenetçi ve denetçiler 4 yıl için seçilir ve bir kimse en fazla iki dönem bu görevlere seçilebilir.",
				"Kamu Başdenetçisi TBMM Genel Kurulunca gizli oyla seçilir; denetçiler ise Dilekçe Komisyonu ile İnsan Haklarını İnceleme Komisyonu üyelerinden oluşan Karma Komisyon tarafından seçilir.",
				"Cumhurbaşkanının tek başına yaptığı işlemler ile re’sen imzaladığı kararlar ve emirler KDK’nın inceleme görevi alanı dışındadır.",
				"Kamu Denetçiliği Kurumu, yaptığı inceleme sonucunda idarenin hatalı bulduğu bireysel idari işlemini doğrudan iptal ederek yürürlükten kaldırma yetkisine sahiptir."
			], 4, "6328 sayılı Kanun m.20 uyarınca KDK, inceleme ve araştırma sonucunda ilgili mercie yalnızca \"öneride\" bulunur (tavsiye kararı). İdarenin işlemini doğrudan iptal etme veya yerine geçerek işlem tesis etme yetkisi yoktur. Seçeneklerdeki diğer tüm yapısal kurallar (TBMM’ye bağlılık, 1 Başdenetçi + 5 denetçi, 4 yıl, en fazla 2 dönem, Cumhurbaşkanının tek başına yaptığı işlemlerin kapsam dışı oluşu) doğrudur.", "2709 m.74 · 6328 m.4, 5, 11, 14, 20"),
			qKarma(4, 2, "İleri", "6328 sayılı Kamu Denetçiliği Kurumu Kanunu uyarınca Başdenetçi ve denetçilerin yaş şartı, başvuru koşulları ve inceleme süreleri hakkında aşağıdakilerden hangisi doğrudur?", [
				"Başdenetçi için 50, denetçi için 40 yaşını doldurmuş olmak gerekir; KDK’ya başvuru yapıldığı tarihten itibaren işlemeye başlamış olan dava açma süresi durur ve KDK incelemeyi en geç 6 ay içinde sonuçlandırır.",
				"Başdenetçi için 40, denetçi için 35 yaşını doldurmuş olmak gerekir; başvuru dava açma süresini durdurmaz.",
				"KDK’ya yalnızca Türkiye Cumhuriyeti vatandaşları başvurabilir; ikametgâhı Türkiye’de olan yabancılar hiçbir konuda başvuramaz.",
				"KDK’ya başvuru için öğrenme tarihinden itibaren 60 gün içinde müracaat edilmeli ve tüm başvurulara 1.000 TL başvuru harcı yatırılmalıdır.",
				"TSK’nın sırf askeri nitelikteki faaliyetleri ve yargı yetkisinin kullanılmasına ilişkin kararlar da KDK tarafından esastan denetlenir."
			], 0, "6328 m.10’a göre Başdenetçi seçilebilmek için 50, denetçi seçilebilmek için 40 yaşını doldurmuş olmak şarttır. m.17 uyarınca başvurular ücretsizdir, işlemeye başlamış dava açma süresini durdurur (kararın tebliğinden veya 6 aylık sürenin bitiminden itibaren kaldığı yerden devam eder) ve tebliğden/öğrenmeden itibaren 6 ay içinde yapılmalıdır. Yargı yetkisi, yasama yetkisi, TSK’nın sırf askeri faaliyetleri kapsam dışıdır (m.5).", "2709 m.74 · 6328 m.5, 10, 17, 20"),
			qKarma(4, 3, "İleri", "2709 sayılı Anayasa ve 6701 sayılı Türkiye İnsan Hakları ve Eşitlik Kurumu Kanunu (16/5/2025 tarihli 7547 sayılı Kanun değişiklikleri dahil) hükümlerine göre TİHEK’in oluşumu ve karar alma yeter sayılarına ilişkin aşağıdaki ifadelerden hangisi doğrudur?", [
				"Kurul, Cumhurbaşkanı tarafından seçilen 11 üyeden oluşur; görev süresi 4 yıldır, en az 7 üye ile toplanır ve en az 6 üyenin aynı yöndeki oyuyla karar alır.",
				"Kurul, 15 üyeden oluşur; bunların 8’ini TBMM, 7’sini Cumhurbaşkanı seçer ve salt çoğunlukla karar alır.",
				"Kurulun yalnızca danışma ve tavsiye yetkisi bulunmakta olup ayrımcılık yasağı ihlallerinde hiçbir idari para cezası verme yetkisi yoktur.",
				"TİHEK üyeleri 6 yıl için seçilir ve bir üye en fazla bir kez görev yapabilir.",
				"TİHEK, TBMM Başkanlığına bağlıdır ve kararlarını Meclis Genel Kurulunun onayına sunar."
			], 0, "6701 sayılı Kanun m.10 (7547 sayılı Kanunun 2025 yılı değişikliği dahil) uyarınca Türkiye İnsan Hakları ve Eşitlik Kurulu biri Başkan, biri İkinci Başkan olmak üzere 11 üyeden oluşur ve üyelerin tamamı Cumhurbaşkanı tarafından seçilir; görev süresi 4 yıldır. Kurul en az 7 üye ile toplanır ve en az 6 üyenin aynı yöndeki oyuyla karar alır (m.14). TİHEK ayrımcılık yasağı ihlallerinde idari para cezası uygulayabilir (m.25).", "6701 m.8, 10, 14, 25 (7547 sy. Kanun)"),
			qKarma(4, 4, "İleri", "2709 sayılı Anayasanın 74. maddesi ve 3071 sayılı Dilekçe Hakkının Kullanılmasına Dair Kanun hükümleri birlikte değerlendirildiğinde aşağıdakilerden hangisi yanlıştır?", [
				"Vatandaşlar ve karşılıklılık esası gözetilmek kaydıyla Türkiye’de ikamet eden yabancılar, kendileriyle veya kamu ile ilgili dilek ve şikâyetleri hakkında yetkili makamlara ve TBMM’ye yazı ile başvurma hakkına sahiptir.",
				"Yetkili idari makamlara yapılan başvuruların sonucu, dilekçe sahiplerine en geç 30 gün içinde gerekçeli olarak bildirilir.",
				"TBMM’ye gönderilen dilekçelerin Dilekçe Komisyonunda incelenmesi ve karara bağlanması 60 gün içinde sonuçlandırılır.",
				"Belli bir konuyu ihtiva etmeyen, yargı mercilerinin görevine giren konularla ilgili olan veya dilekçe sahibinin adı-soyadı, imzası ve iş/ikametgâh adresi bulunmayan dilekçeler incelenemez.",
				"TBMM Dilekçe Komisyonunun verdiği kararlar, ilgili idari yargı mercilerince verilen kesinleşmiş mahkeme kararlarını kendiliğinden bozma gücüne sahiptir."
			], 4, "3071 sayılı Kanun ve Anayasa m.138 gereğince yargı mercilerinin görevine giren konularla ilgili dilekçeler zaten incelenemez (3071 m.6); Dilekçe Komisyonu kararlarının kesinleşmiş mahkeme kararlarını bozma yetkisi kesinlikle yoktur. Yetkili idari makamların 30 gün (gerekçeli) ve TBMM Dilekçe Komisyonunun 60 gün süreleri doğrudur.", "2709 m.74, 138 · 3071 m.3, 4, 6, 7, 8"),
			qKarma(4, 5, "İleri", "4982 sayılı Bilgi Edinme Hakkı Kanunu hükümleri uyarınca bir kaymakamlığa yapılan bilgi edinme başvurusuna ilişkin aşağıdaki süre ve itiraz kurallarından hangisi doğrudur?", [
				"Kurum ve kuruluşlar başvuru üzerine istenen bilgi veya belgeye erişimi 15 iş günü içinde sağlar; istenen bilgi/belge başka birimden sağlanacaksa veya birden fazla kurumu ilgilendiriyorsa erişim 30 iş günü içinde sağlanır ve durum ilk 15 iş günü içinde yazılı bildirilir.",
				"Bilgi edinme başvuruları kural olarak 30 takvim günü içinde sonuçlandırılır; ek süre hakkı tanınmamıştır.",
				"Bilgi edinme istemi reddedilen başvuru sahibi yalnızca idari yargıya başvurabilir; Bilgi Edinme Değerlendirme Kuruluna (BEDK) itiraz yolu bulunmamaktadır.",
				"BEDK’ya itiraz süresi ret kararının tebliğinden itibaren 30 gün olup Kurul kararını 60 gün içinde verir.",
				"Cumhurbaşkanı veya TBMM’nin görev alanına giren tüm belgeler istisnasız olarak 4982 sayılı Kanun kapsamında hiçbir sınırlama olmadan verilmek zorundadır."
			], 0, "4982 sayılı Kanun m.11’e göre başvuru üzerine erişim 15 iş günü içinde sağlanır; başka birim/kurum görüşü gereken hâllerde bu süre 30 iş gününe çıkar ve sürenin uzadığı ilk 15 iş günü içinde bildirilir. Ret üzerine m.13 gereğince tebliğden itibaren 15 gün içinde BEDK’ya itiraz edilebilir; BEDK kararını 30 iş günü içinde verir.", "2709 m.40, 74 · 4982 m.11, 13, 14"),
			qKarma(4, 6, "İleri", "2709 sayılı Anayasanın 40. maddesinin ikinci fıkrası (2001 değişikliği) ve 2577 sayılı İdari Yargılama Usulü Kanunu birlikte değerlendirildiğinde idarenin tesis ettiği bireysel bir idari işlemde \"başvuru yollarının ve sürelerinin gösterilmesi\" yükümlülüğüne aykırılık hâlinde aşağıdakilerden hangisi gündeme gelir?", [
				"Devlet, işlemlerinde ilgili kişilerin hangi kanun yolları ve mercilere başvuracağını ve sürelerini belirtmek zorundadır; Danıştay içtihatlarına göre bu zorunluluğa uyulmaması hak arama hürriyeti gereğince özel kanunda öngörülen kısa dava açma süresinin işlememesine veya genel sürenin uygulanmasına yol açabilmektedir.",
				"Başvuru yolu ve süresi yazılmamış bir idari işlem kendiliğinden yok hükmünde sayılır ve hiçbir sonuç doğurmaz.",
				"Anayasa m.40 yalnızca ceza mahkemelerinin gerekçeli kararları için öngörülmüştür; idari işlemleri kapsamaz.",
				"Başvuru yolu belirtilmeyen işlemlerde kişi yalnızca Kamu Denetçiliği Kurumuna başvurabilir, idare mahkemesinde dava açamaz.",
				"İdare 40. maddeye uymazsa işlem iptal edilmese bile ilgili memurun milletvekili seçilme yeterliliği sona erer."
			], 0, "2709 m.40/2’ye göre Devlet, işlemlerinde ilgili kişilerin hangi kanun yolları ve mercilere başvuracağını ve sürelerini belirtmek zorundadır. İdari işlemlerde bu bilgiye yer verilmemesi işlemi tek başına yok hükmünde kılmasa da özellikle özel ve kısa dava açma sürelerinin işletilmemesi bakımından Danıştay içtihatlarında hak arama hürriyetinin güvencesi olarak yorumlanmaktadır.", "2709 m.36, 40/2 · 2577 m.7"),
			qKarma(4, 7, "İleri", "2709 sayılı Anayasanın 37. maddesinde düzenlenen \"Kanunî hâkim güvencesi\" ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Hiç kimse kanunen tabi olduğu mahkemeden başka bir merci önüne çıkarılamaz.",
				"Bir kimseyi kanunen tabi olduğu mahkemeden başka bir merci önüne çıkarma sonucunu doğuran yargı yetkisine sahip olağanüstü merciler kurulamaz.",
				"Suçun işlenmesinden önce kanunla kurulmuş mahkemelerin yetki ve görev alanlarının objektif ve genel nitelikte yeni bir kanunla düzenlenmesi her halde kanuni hâkim güvencesini ihlal eder.",
				"İdari ve adli yargı mercilerinin görev sınırlarının suç veya uyuşmazlık doğmadan önce genel nitelikte kanunla belirlenmiş olması bu güvencenin gereğidir.",
				"Olay gerçekleştikten sonra belirli bir kişiye veya olaya özgü olarak kurulan mahkemeler kanuni hâkim güvencesine açıkça aykırıdır."
			], 2, "Kanuni hâkim (doğal hâkim) güvencesi, uyuşmazlık veya suçun işlenmesinden sonra kişiye/olaya özgü olağanüstü mahkemeler kurulmasını yasaklar (2709 m.37). Buna karşılık belirli bir kişi veya olayı hedef almayan, genel ve soyut nitelikteki yargı reformu/görev değişikliği kanunlarının mevcut mahkemeler arasında genel düzenleme yapması AYM içtihadına göre mutlak olarak m.37’yi ihlal etmez.", "2709 m.37, 142"),
			qKarma(4, 8, "İleri", "2709 sayılı Anayasanın 36. maddesi (adil yargılanma ve hak arama hürriyeti) ile 6216 sayılı Kanunun 45. maddesi birlikte değerlendirildiğinde aşağıdaki yargılardan hangisi doğrudur?", [
				"Hiçbir mahkeme, görev ve yetkisi içindeki davaya bakmaktan kaçınamaz; hak arama hürriyeti yalnızca maddi ceza ve özel hukuk davalarını değil idari davaları ve makul sürede yargılanma hakkını da kapsar.",
				"Adil yargılanma hakkı yalnızca suç isnadı altındaki sanıklar bakımından geçerlidir; idari yargıda uygulanmaz.",
				"Mahkemelerin ağır iş yükü olması hâlinde hâkim, görevli olduğu davaya bakmaktan geçici olarak kaçınabilir.",
				"Anayasanın 36. maddesi uyarınca yargılama giderleri herkes için her durumda tamamen ücretsizdir.",
				"Yargı harçlarının yüksekliği nedeniyle mahkemeye erişimin engellenmesi iddiası bireysel başvuruya konu edilemez."
			], 0, "2709 m.36/1-2 ve m.141/son uyarınca herkes meşru vasıta ve yollardan faydalanarak yargı mercileri önünde davacı veya davalı olarak iddia ve savunma ile adil yargılanma hakkına sahiptir; hiçbir mahkeme görev ve yetkisi içindeki davaya bakmaktan kaçınamaz. Mahkemeye erişim hakkı ve makul sürede yargılanma hakkı AYM bireysel başvurusunun temel konularıdır.", "2709 m.36, 141 · 6216 m.45"),
			qKarma(4, 9, "İleri", "Bir vatandaş, kaymakamlık bünyesindeki ilçe yazı işleri müdürlüğünden bir ruhsat başvurusuyla ilgili belgelerin verilmesini 4982 sayılı Kanun uyarınca istemiş; talebi 10. iş gününde reddedilmiştir. Aynı vatandaş hem Bilgi Edinme Değerlendirme Kuruluna (BEDK) itiraz etmek hem de gerektiğinde idare mahkemesinde iptal davası açmak istemektedir. 4982 sayılı Kanun m.13 ve 2577 sayılı İYUK hükümlerine göre aşağıdakilerden hangisi doğrudur?", [
				"Vatandaş ret kararının tebliğinden itibaren 15 gün içinde BEDK’ya itiraz edebilir; BEDK’ya yapılan itiraz, idari yargıya başvurma süresini durdurur.",
				"Vatandaş BEDK’ya itiraz ederse idare mahkemesinde dava açma hakkını tamamen kaybeder.",
				"BEDK’ya itiraz süresi 60 gün olup bu başvuru 2577 sayılı Kanundaki dava süresini keser.",
				"Vatandaş BEDK’ya ancak Başdenetçilik onayıyla başvurabilir.",
				"Bilgi edinme talebinin reddine karşı idare mahkemesi yerine doğrudan Sulh Ceza Hâkimliğine itiraz edilir."
			], 0, "4982 sayılı Kanun m.13/1 uyarınca bilgi edinme istemi reddedilen başvuru sahibi, yargı yoluna başvurmadan önce kararın tebliğinden itibaren 15 gün içinde Kurula (BEDK) itiraz edebilir; Kurula itiraz, başvuru sahibinin idari yargıya başvurma süresini durdurur.", "4982 m.13 · 2577 m.7, 11"),
			qKarma(4, 10, "Orta", "Aşağıdaki kurumlardan hangisi kuruluş kanunu ve anayasal dayanağı itibarıyla doğrudan Türkiye Büyük Millet Meclisi Başkanlığına bağlı olarak faaliyet gösterir?", [
				"Kamu Denetçiliği Kurumu",
				"Türkiye İnsan Hakları ve Eşitlik Kurumu",
				"Bilgi Edinme Değerlendirme Kurulu",
				"Devlet Denetleme Kurulu",
				"Kişisel Verileri Koruma Kurumu"
			], 0, "2709 m.74/4 ve 6328 sayılı Kanun m.4 uyarınca Kamu Denetçiliği Kurumu TBMM Başkanlığına bağlıdır. Devlet Denetleme Kurulu Cumhurbaşkanlığına (m.108), TİHEK Cumhurbaşkanının görevlendirdiği bakanlık ile ilişkili idareye (6701 m.8), KVKK ve BEDK ise yürütme organı kapsamındaki ilişkili/bağlı yapılara dâhildir.", "2709 m.74, 108 · 6328 m.4 · 6701 m.8"),
			qKarma(4, 11, "İleri", "6328 sayılı Kanun kapsamında Kamu Denetçiliği Kurumunun (KDK) çalışma usulü ve kabul edilebilirlik şartları ile ilgili aşağıdakilerden hangisi yanlıştır?", [
				"Kuruma başvuruda bulunulabilmesi için 2577 sayılı Kanun kapsamındaki zorunlu idari başvuru yolları ile özel kanunlarda yer alan zorunlu idari başvuru yollarının tüketilmesi esastır.",
				"Telafisi güç veya imkânsız zararların doğması ihtimali bulunan hâllerde idari başvuru yolları tüketilmese dahi KDK başvuruyu kabul edebilir.",
				"Gerçek kişiler bakımından başvuruda kural olarak menfaat ihlali şartı aranır; ancak insan hakları, temel hak ve özgürlükler, kadın hakları, çocuk hakları ve kamuyu ilgilendiren genel konularda menfaat ihlali aranmaz.",
				"Kurum yalnızca gerçek kişiler tarafından yapılan başvuruları inceleyebilir; özel hukuk tüzel kişileri hiçbir hâlde KDK’ya başvuramaz.",
				"Yargı organlarında görülmekte olan veya yargı organlarınca karara bağlanmış uyuşmazlıklar KDK tarafından incelenmez."
			], 3, "6328 sayılı Kanun m.17/1 uyarınca gerçek ve tüzel kişiler Kuruma başvurabilirler. Yani dernekler, şirketler veya vakıflar gibi özel hukuk tüzel kişileri de menfaat ihlali şartıyla KDK’ya başvuruda bulunabilirler.", "6328 m.5, 17"),
			qKarma(4, 12, "İleri", "6701 sayılı Türkiye İnsan Hakları ve Eşitlik Kurumu Kanunu uyarınca aşağıdakilerden hangisi ayrımcılık yasağı kapsamında Kanunda açıkça sayılan temellerden ve Kurumun görev alanından biri değildir?", [
				"Yalnızca yabancı devletlerin kendi ülkelerindeki iç siyasi seçimlerine ilişkin uyuşmazlıkların idari para cezasıyla sonuçlandırılması",
				"Cinsiyet, ırk, renk, dil, din, inanç, mezhep, felsefi ve siyasi görüş temelli ayrımcılık iddialarının incelenmesi",
				"Engellilik, yaş, servet, doğum, medeni hal ve sağlık durumu temelli ayrımcılığa karşı başvuruların incelenmesi",
				"Özgürlüğünden mahrum bırakılan ya da koruma altına alınan kişilerin bulunduğu yerlere düzenli habersiz ziyaretler gerçekleştirerek ulusal önleme mekanizması görevini yürütmesi",
				"Eşit muamele ilkesi ihlalinde ihlalin ağırlığına göre idari para cezası verilmesi"
			], 0, "6701 sayılı Kanun m.3 ayrımcılık temellerini (cinsiyet, ırk, renk, dil, din, inanç, mezhep, felsefi ve siyasi görüş, etnik köken, servet, doğum, medeni hal, sağlık durumu, engellilik ve yaş) sayar; m.9 ise işkence ve kötü muameleyle mücadelede ulusal önleme mekanizması görevini TİHEK’e verir. Yabancı devletlerin iç siyasi seçimleri TİHEK’in görev alanı dışındadır.", "6701 m.3, 9, 25"),
			qKarma(4, 13, "İleri", "4982 sayılı Bilgi Edinme Hakkı Kanununda öngörülen \"bilgi edinme hakkının sınırları\" çerçevesinde aşağıdakilerden hangisi hakkında başvuru sahibinin talebi kural olarak kabul edilmeyebilir?", [
				"Yargı denetimi dışında kalan idari işlemlerden kişinin çalışma hayatını ve mesleki onurunu etkilemeyen konular",
				"İdarenin kesinleşmiş ve kamuya açıklanmış güncel ihale şartnameleri",
				"Kişinin kendisi hakkında idarece tutulup özel hayatın gizliliği dışında kalan genel sicil durumu bilgileri",
				"Yürürlükte bulunan yönetmelik ve genelge metinleri",
				"Belediyenin ilan edilmiş imar planı notları"
			], 0, "4982 sayılı Kanun m.15’e göre yargı denetimi dışında kalan idari işlemlerden kişinin çalışma hayatını ve mesleki onurunu etkileyecek nitelikte olanlar bu Kanun kapsamına dahildir (yani çalışma hayatını/mesleki onuru etkilemeyen yargı denetimi dışı işlemler kapsam dışındadır). Ayrıca Devlet sırrı, ülke ekonomik çıkarları, istihbarat, idari/adli soruşturma gizliliği, özel hayatın gizliliği ve ticari sırlar istisna kapsamındadır (m.16–24).", "4982 m.15, 16–24"),
			qKarma(4, 14, "İleri", "2709 sayılı Anayasanın 40. maddesinin üçüncü fıkrası ile 125. maddesinin son fıkrası birlikte değerlendirildiğinde Devletin tazminat sorumluluğuna ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Kişinin, resmi görevliler tarafından vaki haksız işlemler sonucu uğradığı zarar da, kanuna göre Devletçe tazmin edilir ve Devletin sorumlu olan ilgili görevliye rücu hakkı saklıdır.",
				"İdare, kendi eylem ve işlemlerinden doğan zararı ödemekle yükümlüdür.",
				"Resmi görevlinin haksız işleminden doğan zarar nedeniyle açılan tazminat davası kural olarak doğrudan ilgili memurun şahsına değil, idareye karşı açılır.",
				"Devlet tarafından tazmin edilen zararlarda, kasıt veya ağır ihmal gibi kusuru bulunan görevliye rücu edilmesi ancak ceza mahkemesinin mahkumiyet kararıyla mümkündür.",
				"Anayasa m.129/5 uyarınca memurlar ve diğer kamu görevlilerinin yetkilerini kullanırken işledikleri kusurlardan doğan tazminat davaları, kendilerine rücu edilmek kaydıyla ve kanunun gösterdiği şekil ve şartlara uygun olarak yalnız idare aleyhine açılabilir."
			], 3, "2709 m.40/3 ve m.129/5 gereğince görevlinin kusurundan doğan tazminat davası yalnız idare aleyhine açılır ve Devletin ilgili görevliye rücu hakkı vardır. Rücu mekanizması için ceza mahkemesinin mahkûmiyet kararı şart değildir; idare ödediği tazminatı adli veya idari usullere göre kusurlu görevliden rücu davası ile talep eder.", "2709 m.40/3, 125/son, 129/5"),
			qKarma(4, 15, "İleri", "TBMM’de dilekçe ve insan hakları başvurularını inceleyen ihtisas komisyonlarının işleyişi bakımından 3071 sayılı Kanun, 3686 sayılı İnsan Haklarını İnceleme Komisyonu Kanunu ve 584 sayılı TBMM İçtüzüğü birlikte incelendiğinde aşağıdakilerden hangisi doğrudur?", [
				"TBMM Dilekçe Komisyonu ile İnsan Haklarını İnceleme Komisyonu üyelerinden oluşan Karma Komisyon, Kamu Denetçiliği Kurumu başdenetçisi adaylarını belirleme ve denetçilerini seçme görevini yürütür.",
				"TBMM Dilekçe Komisyonu kendisine verilen tüm dilekçeleri en geç 15 gün içinde sonuçlandırıp Cumhurbaşkanlığına sunar.",
				"İnsan Haklarını İnceleme Komisyonu yalnızca Anayasa Mahkemesi üyelerinden oluşur.",
				"Dilekçe Komisyonu yalnızca TBMM Başkanının imzaladığı dilekçeleri inceleyebilir.",
				"TBMM’ye sunulan dilekçelerin içeriği yargı yetkisine girse dahi Dilekçe Komisyonu mahkeme yerine geçerek karar verir."
			], 0, "6328 sayılı Kanun m.11’e göre Kamu Denetçiliği Kurumu Başdenetçisi adaylarını belirlemek ve beş kamu denetçisini seçmek üzere Dilekçe Komisyonu ile İnsan Haklarını İnceleme Komisyonu üyelerinden oluşan Karma Komisyon yetkilidir.", "3071 m.8 · 3686 m.2 · 6328 m.11 · 584 m.115"),
			qKarma(4, 16, "Orta", "3071 sayılı Dilekçe Hakkının Kullanılmasına Dair Kanuna göre bir dilekçenin yetkili makamlarca işleme konulup incelenebilmesi için aşağıdakilerden hangisinin bulunması zorunlu değildir?", [
				"Dilekçenin noter tarafından onaylanmış olması",
				"Dilekçe sahibinin adı ve soyadı",
				"Dilekçe sahibinin imzası",
				"Dilekçe sahibinin iş veya ikametgâh adresi",
				"Dilekçenin belli bir konuyu ihtiva etmesi"
			], 0, "3071 sayılı Kanun m.4 ve m.6’ya göre dilekçede ad-soyad, imza ve iş veya ikametgâh adresi bulunması ve belli bir konuyu ihtiva etmesi zorunludur; noter onayı şartı yoktur.", "3071 m.4, 6"),
			qKarma(4, 17, "İleri", "2709 sayılı Anayasanın 36. maddesi ve 6328 sayılı Kanun kapsamında bir vatandaşın hem idareye karşı dava açma hakkı hem de KDK’ya başvurma süreciyle ilgili olarak aşağıdakilerden hangisi yanlıştır?", [
				"KDK’ya başvurmuş olmak, vatandaşın idari yargıda dava açma hakkını ortadan kaldırmaz.",
				"KDK’nın verdiği tavsiye kararı üzerine idare işlem tesis etmez veya öneriyi yerine getirmezse vatandaş durmuş olan dava açma süresinin kalan kısmında yargı yoluna gidebilir.",
				"Dava açma süresi içinde yapılan KDK başvurusu üzerine duran süre, KDK’nın incelemesini tamamlayıp kararını tebliğ etmesinden itibaren kaldığı yerden işlemeye devam eder.",
				"KDK’nın 6 ay içinde karar vermemesi hâlinde de dava açma süresi kaldığı yerden işlemeye başlar.",
				"KDK, kendisine yapılan bir başvuru sonuçlandığında vatandaşın aynı konuda Anayasa Mahkemesine bireysel başvuru hakkını kanun gereği kesin olarak düşürür."
			], 4, "6328 sayılı Kanun m.17 ve m.20 uyarınca KDK başvurusu yargısal hak arama yollarını ortadan kaldırmaz; aksine dava açma süresini durdurur. Başvuru sahibinin idari yargı yollarını tükettikten sonra şartları oluştuğunda Anayasa Mahkemesine bireysel başvuru yapmasına engel bir hüküm bulunmamaktadır.", "2709 m.36, 74, 148 · 6328 m.17, 20"),
			qKarma(4, 18, "İleri", "6701 sayılı TİHEK Kanunu kapsamında bir özel hukuk işletmesinin müşterilerine din, ırk veya engellilik nedeniyle hizmet vermeyi reddetmesi durumunda yapılacak başvuru ve yaptırıma ilişkin aşağıdakilerden hangisi doğrudur?", [
				"Özel hukuk kişilerinin kamuya açık hizmet sunumunda ayrımcılık yasağını ihlal etmesi de 6701 sayılı Kanun kapsamındadır; ilgilinin Kuruma başvurmadan önce kural olarak karşı taraftan aykırılığın düzeltilmesini talep etmesi gerekir ve ihlal tespitinde Kurul idari para cezası uygular.",
				"6701 sayılı Kanun yalnız kamu idarelerine uygulanır; özel sektör işletmeleri hiçbir şekilde Kurum denetimine tabi değildir.",
				"Kuruma başvuru yapabilmek için önce Sulh Hukuk Mahkemesinde ceza davası açılması şarttır.",
				"TİHEK yalnızca kınama kararı verebilir; para cezası verme yetkisi yalnız kaymakamlara aittir.",
				"Kurul, ayrımcılık incelemesini hiçbir zaman 3 aydan kısa sürede sonuçlandıramaz."
			], 0, "6701 sayılı Kanun m.3 ve m.5 uyarınca kamu kurumlarının yanı sıra kamuya açık mal ve hizmet sunan gerçek ve özel hukuk tüzel kişileri de ayrımcılık yasağına uymak zorundadır. m.17 uyarınca kural olarak başvurudan önce ilgili tarafa aykırılığın düzeltilmesi için başvurulur; ret veya 30 günde cevap verilmemesi üzerine TİHEK’e başvurulur (istisnalar saklıdır). Kurul m.25 uyarınca idari para cezası verebilir.", "6701 m.3, 5, 17, 25"),
			qKarma(4, 19, "İleri", "2709 sayılı Anayasa m.40, 3071 sayılı Kanun ve 4982 sayılı Kanun birlikte incelendiğinde idareye yapılan başvuruların cevaplanma süreleri bakımından aşağıdaki eşleştirmelerden hangisi doğrudur?", [
				"3071 Dilekçe: en geç 30 gün · 4982 Bilgi Edinme: 15 iş günü (gerektiğinde 30 iş günü) · 2577 İYUK m.10/11 Zımni Ret: 30 gün",
				"3071 Dilekçe: 15 iş günü · 4982 Bilgi Edinme: 60 gün · 2577 İYUK Zımni Ret: 45 gün",
				"3071 Dilekçe: 60 gün · 4982 Bilgi Edinme: 30 gün · 2577 İYUK Zımni Ret: 15 gün",
				"3071 Dilekçe: 7 gün · 4982 Bilgi Edinme: 15 gün · 2577 İYUK Zımni Ret: 60 gün",
				"3071 Dilekçe: 45 gün · 4982 Bilgi Edinme: 30 iş günü · 2577 İYUK Zımni Ret: 90 gün"
			], 0, "Güncel mevzuata göre: 3071 sayılı Kanun m.7’de idari makamların cevap süresi en geç 30 gün; 4982 sayılı Kanun m.11’de bilgi edinme süresi 15 iş günü (kurum dışı/birimler arası görüş gereğinde 30 iş günü); 2577 sayılı İYUK m.10 ve m.11’de ise 7331 sayılı Kanunla (2021) güncellenen zımni ret süresi 30 gündür (60 günden 30 güne indirilmiştir!).", "2709 m.40, 74 · 3071 m.7 · 4982 m.11 · 2577 m.10, 11"),
			qKarma(4, 20, "İleri", "Bir Kaymakamlık Sosyal Yardımlaşma ve Dayanışma Vakfı mütevelli heyeti kararından zarar gördüğünü düşünen ve aynı zamanda söz konusu kararın dayanağı olan yönetmeliğin Anayasaya aykırı olduğunu ileri süren bir vatandaş için izlenebilecek anayasal ve yasal başvuru zinciriyle ilgili aşağıdakilerden hangisi doğrudur?", [
				"Vatandaş 2577 sayılı İYUK kapsamında idari yargıda dava açarken normun Anayasaya aykırılığını ileri sürebilir (somut norm denetimi talebiyle idare mahkemesi AYM’ye yalnız kanun/CBK’yı götürebilir, yönetmeliği ise Danıştay/idare yargısı denetler); ayrıca KDK veya şartları varsa yargı yollarını tükettikten sonra AYM bireysel başvurusu yapabilir.",
				"Vatandaş yönetmeliğin iptali için doğrudan Anayasa Mahkemesinde iptal davası açabilir.",
				"Vatandaş KDK’ya başvurursa idare mahkemesi o dosyada hiçbir şekilde somut norm denetimi kararı alamaz.",
				"Bilgi edinme talebiyle vakıf kararının gerekçesini isteyen vatandaşa 4982 sayılı Kanun kapsamında hiçbir gerekçe gösterilmeksizin 60 gün beklenir.",
				"Vatandaş 3071 sayılı Kanuna göre TBMM Dilekçe Komisyonuna başvurarak Kaymakamlık işleminin doğrudan yürütmesini durdurabilir."
			], 0, "2709 m.125 ve m.152 ile 2577 ve 6216 sayılı Kanunlar birlikte değerlendirildiğinde: Yönetmeliklerin hukuka/Anayasaya aykırılığını AYM değil idari yargı (genel yönetmelikse ilk derece Danıştay) denetler; kanun veya CBK hükmüne karşıysa bakmakta olan mahkeme itiraz yoluyla (somut norm) AYM’ye başvurabilir. Bireysel hak ihlallerinde olağan yollar tüketildikten sonra AYM bireysel başvuru yolu açıktır.", "2709 m.36, 74, 125, 148, 152 · 2577 m.7 · 6216 m.45 · 6328 m.17")
		]
	},
	{
		id: "anayasa-karma-05",
		testNumber: 5,
		title: "Karma Test 5 · Türk Vatandaşlığı ve Anayasal Statü Çıkarımları",
		articleRange: "2709 m.66 · 5901 · 6458",
		focusSummary: "Soy bağı ve doğum yeriyle kazanım, genel/istisnai/evlenme ve seçme hakkıyla vatandaşlık, çıkma, kaybettirme ve vatandaşlıktan çıkarma işlemlerinde yetkili makamlar ile yargı yolu.",
		durationMinutes: 25,
		questions: [
			qKarma(5, 1, "İleri", "2709 sayılı Anayasanın 66. maddesi ile 5901 sayılı Türk Vatandaşlığı Kanunu birlikte incelendiğinde, doğumla Türk vatandaşlığının kazanılmasına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Türkiye içinde veya dışında Türk vatandaşı ana veya babadan evlilik birliği içinde doğan çocuk Türk vatandaşıdır.",
				"Türk vatandaşı ana ve yabancı babadan evlilik birliği dışında doğan çocuk doğrudan Türk vatandaşı olur.",
				"Türk vatandaşı baba ve yabancı anadan evlilik birliği dışında doğan çocuk, soy bağı kurulmasını sağlayan usul ve esasların yerine getirilmesi hâlinde Türk vatandaşlığını kazanır.",
				"Türkiye’de doğan ve yabancı ana ve babasından dolayı doğumla herhangi bir ülkenin vatandaşlığını kazanamayan çocuk, doğumundan itibaren Türk vatandaşıdır.",
				"Türkiye’de bulunmuş çocuk, aksine bir delil varsa dahi mutlak karine gereği hiçbir durumda yabancı ülke vatandaşı sayılamaz."
			], 4, "5901 sayılı Kanun m.8/2 uyarınca \"Türkiye’de bulunmuş çocuk, aksi sabit olmadıkça Türkiye’de doğmuş sayılır.\" Bu durum adi bir karinedir; aksi ispatlanırsa yabancı ülke vatandaşlığı gündeme gelebilir. Diğer tüm seçenekler 2709 m.66 ve 5901 m.7–8’e uygundur.", "2709 m.66 · 5901 m.7, 8"),
			qKarma(5, 2, "İleri", "5901 sayılı Türk Vatandaşlığı Kanunu ve 2709 sayılı Anayasa m.66 çerçevesinde Türk vatandaşlığının \"yetkili makam kararı\" ile sonradan kazanılması usulüne göre aşağıdaki makam eşleştirmelerinden hangisi doğrudur?", [
				"Genel yolla kazanmada Cumhurbaşkanı; istisnai yolla kazanmada İçişleri Bakanlığı",
				"Genel yolla kazanmada İçişleri Bakanlığı; istisnai yolla (m.12) kazanmada İçişleri Bakanlığının teklifi üzerine Cumhurbaşkanı",
				"Evlenme yoluyla kazanmada Valilik İl Nüfus Kurulu; genel yolla kazanmada Adalet Bakanlığı",
				"Tüm sonradan kazanma yollarında münhasıran TBMM İçişleri Komisyonu",
				"İstisnai yolla kazanmada Anayasa Mahkemesi; evlat edinilme yoluyla kazanmada Danıştay"
			], 1, "5901 sayılı Kanun m.11, m.12, m.16 ve m.19’a göre genel yolla, yeniden kazanma (ikamet şartsız) ve evlenme yoluyla kazanmada yetkili makam İçişleri Bakanlığıdır; m.12’deki istisnai hallerde ise İçişleri Bakanlığının teklifi üzerine Cumhurbaşkanı kararıyla Türk vatandaşlığı kazanılır.", "2709 m.66 · 5901 m.11, 12, 16, 19"),
			qKarma(5, 3, "İleri", "Türkiye’de kesintisiz ikamet eden bir yabancı genel yolla Türk vatandaşlığını kazanmak için başvuruda bulunmuştur. 5901 sayılı Kanunun 11. maddesi uyarınca aranan şartlardan hangisi yanlıştır?", [
				"Başvuru tarihinden geriye doğru Türkiye’de kesintisiz 5 yıl ikamet etmiş olmak",
				"Türkiye’de yerleşmeye karar verdiğini davranışları ile teyit etmek",
				"Yeteri kadar Türkçe konuşabilmek",
				"Millî güvenlik ve kamu düzeni bakımından engel teşkil edecek bir hâli bulunmamak",
				"Sonradan Türk vatandaşlığını kazanabilmek için en az 5 yıl bir Türk vatandaşıyla evli kalmış olmak"
			], 4, "Genel yolla Türk vatandaşlığının kazanılmasında (5901 m.11) evlilik şartı aranmaz; bu yol erginlik, 5 yıl kesintisiz ikamet, yerleşme iradesi, genel sağlık, iyi ahlak, yeteri kadar Türkçe konuşabilme, gelir/meslek sahibi olma ve millî güvenlik/kamu düzeni engeli bulunmama şartlarına bağlıdır.", "5901 m.11"),
			qKarma(5, 4, "İleri", "Bir Türk vatandaşı ile evlenen yabancı uyruklu bir kişi evlenme yoluyla Türk vatandaşlığını kazanmak istemektedir. 5901 sayılı Kanunun 16. maddesi uyarınca bu başvuruya ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Evlilik, doğrudan ve kendiliğinden Türk vatandaşlığını kazandırmaz.",
				"Başvuru için bir Türk vatandaşı ile en az 3 yıldan beri evli olmak ve evliliğin devam ediyor olması gerekir.",
				"Eşlerin aile birliği içinde yaşaması ile millî güvenlik ve kamu düzeni bakımından engel teşkil edecek bir hâlin bulunmaması şarttır.",
				"Başvurudan sonra Türk vatandaşı eşin ölümü nedeniyle evliliğin sona ermesi hâlinde dahi aile birliği içinde yaşama şartı aranmaya devam eder ve başvuru mutlaka reddedilir.",
				"Evlenme ile Türk vatandaşlığını kazanan kişinin, evliliğin butlanına karar verilmesi hâlinde evlenmede iyiniyetli olması şartıyla Türk vatandaşlığı muhafaza edilir."
			], 3, "5901 sayılı Kanun m.16/2 uyarınca başvurudan sonra Türk vatandaşı eşin ölümü nedeniyle evliliğin sona ermesi hâlinde aile birliği içinde yaşama şartı aranmaz. Butlan halinde iyiniyetli eş vatandaşlığını muhafaza eder (m.16/3).", "5901 m.16"),
			qKarma(5, 5, "İleri", "2709 sayılı Anayasa m.66/3-4 ile 5901 sayılı Türk Vatandaşlığı Kanunu birlikte incelendiğinde Türk vatandaşlığının kaybına ilişkin aşağıdaki ifadelerden hangisi doğrudur?", [
				"Hiçbir Türk, vatana bağlılıkla bağdaşmayan bir eylemde bulunmadıkça vatandaşlıktan çıkarılamaz ve vatandaşlıktan çıkarma ile ilgili karar ve işlemlere karşı yargı yolu kapatılamaz.",
				"Vatandaşlıktan çıkarılma kararı Cumhurbaşkanınca verildiği için bu karara karşı idari yargı yolu Anayasa m.125 gereği kapalıdır.",
				"Kendi isteğiyle vatandaşlıktan çıkmak isteyen kişi, çıkma izin belgesini imzaladığı anda değil valiliğe başvurduğu gün vatandaşlığını kaybeder.",
				"Yalan beyanla vatandaşlık kazanan kişinin vatandaşlık kararının iptali yalnızca asliye hukuk mahkemesi kararıyla yapılır.",
				"Ana ve babasına bağlı olarak iradesi dışında Türk vatandaşlığını kaybeden çocuk ergin olmasından itibaren 10 yıl içinde seçme hakkıyla vatandaşlığı yeniden kazanabilir."
			], 0, "2709 m.66/3-4: Hiçbir Türk, vatana bağlılıkla bağdaşmayan bir eylemde bulunmadıkça vatandaşlıktan çıkarılamaz; çıkarma karar ve işlemlerine karşı yargı yolu kapatılamaz. Çıkma belgesinin teslim alındığı anda vatandaşlık kaybedilir (5901 m.27); iptal kararı kararı veren makamca alınır (m.31); seçme hakkı ergin olmasından itibaren 3 yıl içindedir (m.21).", "2709 m.66 · 5901 m.21, 27, 29, 31"),
			qKarma(5, 6, "İleri", "5901 sayılı Kanunun 29. maddesinin ikinci fıkrasında düzenlenen, terör veya devletin güvenliğine karşı suçlar nedeniyle hakkında soruşturma veya kovuşturma yürütülüp yurt dışında bulunan kişinin \"yurda dön\" ilanına uymaması nedeniyle vatandaşlıktan çıkarılması (kaybettirme) süreciyle ilgili aşağıdakilerden hangisi doğrudur?", [
				"İlan tarihinden itibaren 6 ay içinde yurda dönmeyenler TBMM kararıyla vatandaşlıktan çıkarılır.",
				"Resmî Gazetede yapılan \"yurda dön\" ilanına rağmen 3 ay içinde yurda dönmemeleri halinde, bu kişilerin Türk vatandaşlığı Adalet Bakanlığının bildirimi, İçişleri Bakanlığının teklifi üzerine Cumhurbaşkanı kararı ile kaybettirilebilir.",
				"Bu kararın muhatabı olan kişi, karar verildikten sonra Anayasanın 66. maddesi uyarınca hiçbir mahkemeye başvuramaz.",
				"Yalnızca Cumhuriyet başsavcılığının doğrudan kararıyla vatandaşlıktan çıkarma gerçekleşir.",
				"Vatandaşlıktan çıkarma kararı ilgilinin çocuklarının ve eşinin vatandaşlığını da otomatik olarak kaybettirir."
			], 1, "5901 m.29/2 gereğince TCK m.302, 309–315 ve TMK kapsamındaki suçlardan soruşturma/kovuşturma yürütülen ve yurt dışında bulunup ulaşılamayan kişiler hakkında Resmî Gazetede yayımlanan \"yurda dön\" ilanına rağmen 3 ay içinde yurda dönmezlerse Adalet Bakanlığının bildirimi, İçişleri Bakanlığının teklifi üzerine Cumhurbaşkanı kararıyla vatandaşlık kaybettirilebilir. Yargı yolu 2709 m.66 gereği açıktır ve kaybettirme şahsidir (m.30).", "2709 m.66 · 5901 m.29/2, 30"),
			qKarma(5, 7, "Orta", "5901 sayılı Kanun m.25 ve m.27 uyarınca Türk vatandaşlığından \"çıkma\" izni alabilme şartları ve hukuki sonuçları bakımından aşağıdakilerden hangisi yanlıştır?", [
				"Ergin ve ayırt etme gücüne sahip olmak gerekir.",
				"Yabancı bir devlet vatandaşlığını kazanmış olmak veya kazanacağına ilişkin inandırıcı belirtiler bulunmak gerekir.",
				"Herhangi bir suç veya askerlik hizmeti nedeniyle aranan kişilerden olmamak ve hakkında herhangi bir mali ve cezai tahdit bulunmamak gerekir.",
				"Çıkma izni vermekle yetkili makam İçişleri Bakanlığıdır.",
				"Çıkma belgesini teslim alarak Türk vatandaşlığını kaybeden kişi, Mavi Kart haklarından hiçbir koşulda yararlanamaz."
			], 4, "5901 sayılı Kanun m.28 uyarınca doğumla Türk vatandaşı olup da çıkma izni almak suretiyle Türk vatandaşlığını kaybedenler ve üçüncü dereceye kadar altsoyları (Mavi Kart hamilleri), istisnai kamu hakları dışında Türk vatandaşlarına tanınan haklardan yararlanmaya devam ederler.", "5901 m.25, 27, 28"),
			qKarma(5, 8, "İleri", "Doğumla Türk vatandaşı olup çıkma izni alarak Türk vatandaşlığını kaybeden ve \"Mavi Kart\" sahibi olan bir kişi, Türkiye’de aşağıdaki haklardan hangisinden yararlanamaz?", [
				"Türkiye’de taşınmaz edinme ve miras hakkı",
				"Süresiz ikamet ve çalışma hakkı",
				"Belediye veya milletvekili seçimlerinde oy kullanma ve aday olma hakkı",
				"Sosyal güvenlik bakımından kazanılmış hakların korunması",
				"Seyahat özgürlüğü çerçevesinde Türkiye’ye giriş ve ikamet"
			], 2, "5901 sayılı Kanun m.28/2’ye göre Mavi Kartlıların seçme ve seçilme, muafen araç veya ev eşyası ithal etme ve askerlik hizmeti yapma hak/yükümlülüğü yoktur; ayrıca bir kadroya dayalı ve kamu hukuku rejimine tabi olarak asli ve sürekli kamu hizmeti görevlerinde bulunamazlar.", "2709 m.67, 70 · 5901 m.28"),
			qKarma(5, 9, "İleri", "Bir Türk vatandaşı tarafından evlat edinilen yabancı uyruklu çocuk hakkında 5901 sayılı Kanun m.17 ve 2709 sayılı Anayasa m.66 birlikte değerlendirildiğinde aşağıdaki ifadelerden hangisi doğrudur?", [
				"Evlat edinilen kişi 25 yaşında dahi olsa evlat edinme kararıyla doğrudan Türk vatandaşlığını kazanır.",
				"Evlat edinilen ergin olmayan çocuğun Türk vatandaşlığını kazanabilmesi için Türkiye’de en az 5 yıl ikamet etmiş olması şarttır.",
				"Bir Türk vatandaşı tarafından evlat edinilen ergin olmayan kişi, millî güvenlik ve kamu düzeni bakımından engel teşkil edecek bir hâli bulunmamak şartıyla, karar tarihinden itibaren Türk vatandaşlığını kazanabilir.",
				"Evlat edinmeyle vatandaşlık kazanma kararı yalnızca İl Özel İdaresi Encümeni kararıyla verilir.",
				"Evlatlık bağı kurulduğu anda yabancı çocuğun kendi ülke vatandaşlığını kaybetmesi Anayasanın 66. maddesi gereği mutlak zorunluluktur."
			], 2, "5901 sayılı Kanun m.17 uyarınca bir Türk vatandaşı tarafından evlat edinilen \"ergin olmayan\" kişi, millî güvenlik ve kamu düzeni bakımından engel teşkil edecek bir hali bulunmamak şartıyla, karar tarihinden itibaren Türk vatandaşlığını kazanabilir. 5 yıl ikamet şartı aranmaz; ergin kişiler evlat edinmeyle vatandaşlık kazanamaz.", "2709 m.66 · 5901 m.17"),
			qKarma(5, 10, "İleri", "2709 sayılı Anayasa m.66 ve 5901 sayılı Kanun m.10 ile m.20 hükümleri birlikte değerlendirildiğinde, Türk vatandaşlığının yetkili makam kararıyla kazanılmasında idarenin takdir yetkisi hakkında aşağıdakilerden hangisi doğrudur?", [
				"Kanunda aranan şartların tamamını taşımak, başvuru sahibine vatandaşlığın kazanılmasında idareye karşı mutlaka kabul edilme zorunluluğu doğuran mutlak bir hak sağlar; idare hiçbir şekilde ret kararı veremez.",
				"5901 sayılı Kanunun 10. maddesi uyarınca Türk vatandaşlığını kazanmak isteyen bir yabancı, bu Kanunda belirtilen şartları taşısa dahi vatandaşlığın kazanılmasında idarenin takdir yetkisi vardır; ancak bu takdir yetkisi Anayasa m.125 gereği yargı denetimine tabidir.",
				"İdare, yetkili makam kararıyla vatandaşlık kazanma başvurusunu reddederse bu işleme karşı Anayasa m.125 gereğince idari yargıda dava açılamaz.",
				"İdare 60 gün içinde cevap vermezse yabancı otomatik olarak Türk vatandaşı sayılır.",
				"Yetkili makam kararıyla vatandaşlık başvurularında yalnızca ilçe nüfus müdürü tek başına ret kararı verir ve karar kesindir."
			], 1, "5901 sayılı Kanun m.10 uyarınca Türk vatandaşlığını kazanmak isteyen bir yabancı, Kanunda belirtilen şartları taşısa dahi yetkili makam kararıyla kazanmada idare mutlak olarak bağlı yetkili değildir (takdir yetkisi vardır). Ancak 2709 m.125 uyarınca idarenin her türlü işlemine karşı yargı yolu açık olduğundan, ret kararına karşı idari yargıda iptal davası açılabilir ve takdir yetkisinin hukuka/kamu yararına uygun kullanılıp kullanılmadığı denetlenir.", "2709 m.66, 125 · 5901 m.10 · 2577 m.2"),
			qKarma(5, 11, "İleri", "5901 sayılı Kanunun 31. maddesi kapsamında Türk vatandaşlığının kazanılmasına ilişkin bir kararın \"iptali\" ile 29. maddesi kapsamında Türk vatandaşlığının \"kaybettirilmesi\" arasındaki hukuki farka ilişkin aşağıdakilerden hangisi doğrudur?", [
				"Vatandaşlığı kazanma kararı ilgilinin yalan beyanı veya önemli hususları gizlemesi sonucu verildiyse kararı veren makam tarafından iptal edilir ve iptal kararı kişiye bağlı olarak vatandaşlığı kazanan eş ve çocuklar hakkında da uygulanır; kaybettirme ise şahsidir, eş ve çocuklara etki etmez.",
				"İptal kararı yalnız kişiye etki ederken kaybettirme kararı kişinin tüm altsoyunu otomatik olarak vatansız bırakır.",
				"Her iki işlemde de karar mutlaka İl Vatandaşlık İnceleme Komisyonunca kesin olarak verilir.",
				"Vatandaşlıktan kaybettirme kararı Resmî Gazetede yayımlanmazken iptal kararı yalnız muhtarlıkta ilan edilir.",
				"Hem iptal hem de kaybettirme kararlarına karşı Anayasa m.66 gereği Danıştayda dava açılamaz."
			], 0, "5901 m.30–33 uyarınca: İptal (m.31), vatandaşlığı kazanma kararının yalan beyan veya önemli hususların gizlenmesi üzerine verilmesi halinde kararı veren makamca geri alınmasıdır ve m.32 gereği kişiye bağlı olarak vatandaşlığı kazanan eş ve çocuklar hakkında da uygulanır. Kaybettirme ise (m.29) m.30 gereği şahsidir, ilgilinin eş ve çocuklarına etki etmez.", "2709 m.66 · 5901 m.29, 30, 31, 32"),
			qKarma(5, 12, "İleri", "5901 sayılı Türk Vatandaşlığı Kanunu uyarınca \"genel olarak Türk vatandaşlığının kazanılması\" kapsamında ikamet süresinin hesaplanmasına ilişkin olarak;\nI. Kesintisiz 5 yıl ikamet süresi içinde toplam 12 ayı geçmemek üzere Türkiye dışında bulunulan süreler kesinti sayılmaz.\nII. Yalnızca turistik amaçlı ikamet izinleriyle Türkiye’de geçirilen süreler ikamet süresinin hesabında geçerli sayılır.\nIII. Yabancı, ikamet süresi içinde Türkiye dışında toplam 15 ay kalmış olsa dahi hiçbir durumda ikameti kesilmiş sayılmaz.\nyargılarından hangileri doğrudur?", [
				"Yalnız I",
				"I ve II",
				"I ve III",
				"II ve III",
				"I, II ve III"
			], 0, "5901 sayılı Kanun m.15 uyarınca bir yabancı için aranan ikamet süresi içinde toplam 12 ayı geçmemek üzere Türkiye dışında bulunulan süreler ikamet süresini kesmez (I doğru). 12 ayı aşan dışarıda bulunma süreyi keser (III yanlış). Öğrenim, tedavi, turistik gibi yerleşme niyeti taşımayan ikamet izinleri kanuni ikamet süresinin hesabında dikkate alınmaz (II yanlış).", "5901 m.11, 15"),
			qKarma(5, 13, "Orta", "2709 sayılı Anayasa m.66 ve 5901 sayılı Kanun m.43–44 uyarınca \"çok vatandaşlık\" (çifte vatandaşlık) kurumuna ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Herhangi bir nedenle yabancı bir devlet vatandaşlığını kazanan Türk vatandaşlarının bu durumlarına ilişkin belgeleri ibraz etmeleri üzerine nüfus aile kütüklerine çok vatandaşlık şerhi işlenir.",
				"5901 sayılı Kanun çok vatandaşlığı yasaklamamış, bildirim ve kütüğe tescil esasını benimsemiştir.",
				"Türk vatandaşlığının yanında yabancı bir devlet vatandaşlığına da sahip olan kişi Türkiye’deki kamu yükümlülüklerinden kendiliğinden muaf sayılır.",
				"Türk vatandaşı olup yabancı bir devlet hizmetinde izinsiz veya gönüllü askerlik hizmetinde bulunanlar hakkında 29. madde kapsamında kaybettirme gündeme gelebilir.",
				"Nüfus kayıtlarında çok vatandaşlığa sahip olduğu tespit edilen kişilerin Türkiye’deki hukuki statüleri bakımından Türk vatandaşlığı esastır."
			], 2, "5901 m.44 ve 5718 sayılı MÖHUK m.4 uyarınca birden fazla devlet vatandaşlığına sahip bulunan Türk vatandaşları bakımından Türkiye’de Türk hukuku ve Türk vatandaşlığı esas alınır; kişi çifte vatandaş olduğu için kamu yükümlülüklerinden muaf olmaz.", "2709 m.66 · 5901 m.29, 44 · 5718 m.4"),
			qKarma(5, 14, "İleri", "5901 sayılı Türk Vatandaşlığı Kanunu ile 6458 sayılı Yabancılar ve Uluslararası Koruma Kanunu birlikte değerlendirildiğinde \"sınır dışı etme\" işlemine ilişkin aşağıdaki yargılardan hangisi doğrudur?", [
				"Sonradan Türk vatandaşlığını kazanan kişi, valilik kararıyla her zaman sınır dışı edilebilir.",
				"2709 sayılı Anayasanın 23. maddesi gereği Türk vatandaşı sınır dışı edilemez; yabancıların sınır dışı edilmesi ise 6458 sayılı Kanun kapsamında valiliklerce karar altına alınır ve karara karşı 7 gün içinde idare mahkemesine başvurulabilir.",
				"Yabancıların sınır dışı edilme kararlarına karşı idare mahkemesine başvuru yürütmeyi kendiliğinden durdurmaz.",
				"Sınır dışı edilen yabancı yalnızca Anayasa Mahkemesine bireysel başvuruda bulunabilir; idare mahkemesi görevli değildir.",
				"Vatansız kişi statüsü belgesine sahip hiç kimse Türkiye’de ikamet izni alamaz."
			], 1, "2709 m.23/son uyarınca vatandaş sınır dışı edilemez ve yurda girme hakkından yoksun bırakılamaz. Yabancılar bakımından 6458 m.53 gereğince valilikçe verilen sınır dışı etme kararına karşı tebliğden itibaren 7 gün içinde idare mahkemesine başvurulabilir; dava açılması hâlinde sınır dışı etme işlemi yargılama sonuçlanıncaya kadar uygulanmaz.", "2709 m.23 · 6458 m.53, 54"),
			qKarma(5, 15, "İleri", "5901 sayılı Kanunun 12. maddesinde düzenlenen \"istisnai olarak Türk vatandaşlığının kazanılması\" yolunun kullanılabilmesi için ilgili yabancıda aşağıdaki şartlardan hangisinin bulunması mutlaka aranır?", [
				"Türkiye’de kesintisiz 5 yıl ikamet etmiş olması",
				"Türkçeyi akıcı şekilde okuyup yazabilmesi",
				"Millî güvenlik ve kamu düzeni bakımından engel teşkil edecek bir hâlinin bulunmaması",
				"En az 3 yıldan beri bir Türk vatandaşıyla evli olması",
				"Türkiye’deki herhangi bir üniversiteden lisans diploması almış olması"
			], 2, "5901 m.12 gereğince istisnai hallerde genel ikamet veya Türkçe bilme şartı aranmaz; ancak \"millî güvenlik ve kamu düzeni bakımından engel teşkil edecek bir hali bulunmamak\" şartı zorunludur.", "5901 m.12"),
			qKarma(5, 16, "İleri", "5901 sayılı Kanun m.13 ve m.14 kapsamında \"Türk vatandaşlığının yeniden kazanılması\"na ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Çıkma izni almak suretiyle Türk vatandaşlığını kaybedenler, millî güvenlik bakımından engel teşkil edecek bir hali bulunmamak şartıyla ikamet şartı aranmaksızın İçişleri Bakanlığı kararıyla Türk vatandaşlığını yeniden kazanabilirler.",
				"29. madde uyarınca vatandaşlığı kaybettirilenler ikamet şartı aranmaksızın kaymakamlık kararıyla yeniden Türk vatandaşlığına alınır.",
				"Ana veya babalarına bağlı olarak 21. madde kapsamında seçme hakkını kullanma süresini kaçıranlar da belirli şartlarla ikamet şartına tabi olarak yeniden kazanma başvurusunda bulunabilir.",
				"İkamet şartına bağlı olmaksızın yeniden kazanma talebinde İçişleri Bakanlığı, ikamet şartına bağlı yeniden kazanmada da millî güvenlik yönünden engel olmama şartı değerlendirilir.",
				"Yeniden kazanma başvurusu işlemleri yurt içinde yerleşim yerinin bulunduğu valiliğe, yurt dışında dış temsilciliklere yapılır."
			], 1, "5901 m.13 uyarınca çıkma izni alarak kaybedenler ikamet şartı aranmaksızın İçişleri Bakanlığı kararıyla yeniden kazanabilirler. Buna karşın m.14 uyarınca m.29 kapsamında vatandaşlığı kaybettirilenlerin yeniden Türk vatandaşlığını kazanabilmesi için Türkiye’de en az 3 yıl ikamet etmeleri ve millî güvenlik bakımından engel teşkil edecek hallerinin bulunmaması üzerine Cumhurbaşkanı kararı gerekir.", "5901 m.13, 14, 29"),
			qKarma(5, 17, "İleri", "2709 sayılı Anayasanın 66. maddesi ile 70. maddesi (kamu hizmetlerine girme hakkı) birlikte değerlendirildiğinde aşağıdakilerden hangisi doğrudur?", [
				"Her Türk, kamu hizmetlerine girme hakkına sahiptir; hizmete alınmada görevin gerektirdiği niteliklerden başka hiçbir ayırım gözetilemez.",
				"Türk vatandaşlığına sonradan geçen hiç kimse Türkiye’de herhangi bir kamu kurumunda çalışamaz.",
				"Mavi Kart sahibi kişiler memurluğa ilişkin tüm kadrolara asli ve sürekli devlet memuru olarak atanabilirler.",
				"Kamu hizmetine girmede yalnızca doğum yeri esasına göre vatandaş olanlara öncelik tanınması Anayasanın 10. maddesine uygundur.",
				"Yabancı uyrukluların Türkiye’de devlet üniversitelerinde sözleşmeli öğretim elemanı olarak dahi çalıştırılması Anayasa m.70 tarafından yasaklanmıştır."
			], 0, "2709 m.70/1-2 uyarınca her Türk kamu hizmetlerine girme hakkına sahiptir ve hizmete alınmada görevin gerektirdiği niteliklerden başka hiçbir ayırım gözetilemez. 5901 m.28 gereğince Mavi Kartlılar asli ve sürekli kamu hizmeti kadrolarına atanamazlar.", "2709 m.10, 66, 70 · 5901 m.28 · 657 m.48"),
			qKarma(5, 18, "İleri", "5901 sayılı Kanunun 21. maddesinde düzenlenen \"seçme hakkı ile Türk vatandaşlığının kazanılması\" ve m.34’te düzenlenen \"seçme hakkı ile kaybı\" hükümleri birlikte incelendiğinde aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Ana veya babalarına bağlı olarak Türk vatandaşlığını kaybeden çocuklar, ergin olmalarından itibaren 3 yıl içinde seçme hakkını kullanmak suretiyle Türk vatandaşlığını kazanabilirler.",
				"Ana ya da babadan dolayı soy bağıyla doğumla Türk vatandaşı olup aynı zamanda yabancı bir devlet vatandaşlığını da kazanmış olan ergin olmayan kişiler belirli hâllerde ergin olduktan itibaren 3 yıl içinde Türk vatandaşlığından ayrılma (seçme) hakkını kullanabilir.",
				"Seçme hakkı ile Türk vatandaşlığının kazanılması, başvurudan önceki 5 yıllık kesintisiz ikamet şartına bağlanmıştır.",
				"Seçme hakkıyla vatandaşlığın kazanılması veya kaybı ilgilinin yazılı beyanıyla İçişleri Bakanlığınca sonuçlandırılır.",
				"Seçme hakkıyla kazanma durumunda karar tarihinden itibaren sonuç doğar."
			], 2, "5901 m.21 uyarınca ana/babaya bağlı olarak iradesi dışında vatandaşlığını kaybeden çocuklar ergin olmalarından itibaren 3 yıl içinde seçme hakkını kullanarak vatandaşlığı kazanabilirler; bu yolda 5 yıl ikamet şartı aranmaz.", "5901 m.21, 22, 34"),
			qKarma(5, 19, "Orta", "5901 sayılı Kanunun 18. maddesinde kurulan \"Vatandaşlık Başvuru İnceleme Komisyonu\" illerde kimin başkanlığında veya hangi idari birimde oluşturulur?", [
				"İl valisinin veya görevlendireceği vali yardımcısının başkanlığında ilgili il müdürlükleri ve kolluk temsilcilerinden",
				"İlçe belediye başkanının başkanlığında belediye encümeninden",
				"Bölge idare mahkemesi başkanının başkanlığında üç hâkimden",
				"Anayasa Mahkemesi Genel Sekreterinin başkanlığında raportörlerden",
				"İl genel meclisinin seçtiği beş üyeden"
			], 0, "5901 sayılı Kanun m.18 uyarınca Vatandaşlık Başvuru İnceleme Komisyonu illerde valinin veya görevlendireceği vali yardımcısının başkanlığında ilgili il birimleri ve kolluk temsilcilerinden oluşur.", "5901 m.18 · 5442 m.9"),
			qKarma(5, 20, "İleri", "5901 sayılı Kanun ile 2709 sayılı Anayasanın 66 ve 76. maddeleri birlikte değerlendirildiğinde aşağıdaki statülerden hangisi milletvekili seçilme yeterliliği ve Türk vatandaşlığı bakımından doğrudur?", [
				"2709 sayılı Anayasada milletvekili seçilmek için doğuştan Türk vatandaşı olma şartı değil \"Türk vatandaşı olmak\" şartı öngörülmüştür; ancak başka bir devlet vatandaşlığına geçip çıkma izniyle Türk vatandaşlığını kaybeden kişi milletvekili seçilemez.",
				"Sonradan Türk vatandaşlığını kazanan hiç kimse ömür boyu milletvekili adayı olamaz.",
				"Çifte vatandaş olan Türk vatandaşlarının TBMM milletvekili seçilmesi 2709 sayılı Anayasada açıkça yasaklanmıştır.",
				"Cumhurbaşkanı kararıyla vatandaşlıktan çıkarılan kişi, çıkarılma kararına karşı yargı yoluna başvuramaz ve milletvekili adayı olabilir.",
				"Genel yolla vatandaşlık alanlar 10 yıl beklemeden belediye başkanlığı dahil hiçbir seçime katılamaz."
			], 0, "2709 m.76/1 \"Onsekiz yaşını dolduran her Türk milletvekili seçilebilir\" hükmünü içerir; milletvekili seçilmek için \"doğuştan\" vatandaşlık şartı yoktur. Ancak çıkma izniyle vatandaşlığını kaybeden Mavi Kartlılar Türk vatandaşı statüsünde olmadıkları için m.67 ve 5901 m.28 gereği seçilemezler.", "2709 m.66, 67, 76 · 5901 m.28 · 2839 m.10")
		]
	},
	{
		id: "anayasa-karma-06",
		testNumber: 6,
		title: "Karma Test 6 · Seçim İlkeleri, Siyasi Haklar ve Milletvekili Seçim Rejimi",
		articleRange: "2709 m.67, 75–78 · 2839 · 298 · 7062",
		focusSummary: "7393 sayılı Kanun sonrası %7 ülke barajı ve ittifaklarda D’Hondt hesabı, seçim çevresi bölünmesi, seçme/seçilme yasakları, 1 yıl kuralı ve ara seçim zorunluluğu.",
		durationMinutes: 25,
		questions: [
			qKarma(6, 1, "İleri", "2709 sayılı Anayasanın 67. maddesi ile 2839 sayılı Milletvekili Seçimi Kanunu (7393 sayılı Kanun değişiklikleri dahil) birlikte değerlendirildiğinde milletvekili genel seçimlerinde uygulanan ülke barajı ve ittifak sistemine ilişkin aşağıdakilerden hangisi doğrudur?", [
				"Ülke genelinde geçerli oyların %7’sini aşamayan siyasi partiler milletvekili çıkaramaz; ittifak yapılması hâlinde ittifakın toplam oyu %7’yi geçerse ittifak içindeki her parti barajı aşmış sayılır, ancak milletvekili dağılımında ittifakın toplam oyu değil her partinin kendi aldığı oy esas alınarak D’Hondt hesabı yapılır.",
				"7393 sayılı Kanun sonrasında dahi ülke seçim barajı %10 olarak uygulanmaya devam etmektedir.",
				"İttifak yapan partilerin barajı aşabilmesi için her bir ittifak ortağının tek başına %7 oyu geçmesi zorunludur.",
				"İttifak toplam oyuyla kazanılan artık oylar her zaman ittifakın en büyük partisine eklenir.",
				"Bağımsız adayların milletvekili seçilebilmeleri için ülke genelinde en az %3 oy almaları gerekir."
			], 0, "2022 tarihli 7393 sayılı Kanun ile 2839 m.33 ve m.34’te ülke barajı %10’dan %7’ye düşürülmüş ve ittifak toplam oyunun baraj aşımında dikkate alınmasına devam edilmekle birlikte milletvekili dağılımında (D’Hondt) her partinin kendi oyu esas alınmıştır. Bağımsız adaylar baraja tabi değildir.", "2709 m.67 · 2839 m.33, 34 (7393 sy. Kanun)"),
			qKarma(6, 2, "İleri", "2839 sayılı Milletvekili Seçimi Kanununun 4. ve 5. maddeleri uyarınca illerin çıkaracağı milletvekili sayısı ve seçim çevrelerinin bölünmesine ilişkin aşağıdaki kurallardan hangisi yanlıştır?", [
				"TBMM üye tamsayısı 600 olup, her il en az bir milletvekili çıkarır.",
				"Çıkaracağı milletvekili sayısı 18’e kadar olan iller bir seçim çevresi sayılır.",
				"Çıkaracağı milletvekili sayısı 19’dan 35’e kadar olan iller iki seçim çevresine bölünür.",
				"Çıkaracağı milletvekili sayısı 36 ve daha fazla olan iller üç seçim çevresine bölünür.",
				"Seçim çevrelerinin belirlenmesinde nüfus sonuçlarının açıklanmasından itibaren en geç 12 ay içinde YSK yerine TBMM Başkanlığı karar verir."
			], 4, "2839 m.4–5 uyarınca genel nüfus sayımı sonuçlarının açıklanmasından itibaren en geç 6 ay içinde illerin çıkaracağı milletvekili sayısı ile seçim çevreleri Yüksek Seçim Kurulu (YSK) tarafından belirlenip Resmî Gazetede yayımlanır.", "2709 m.75 · 2839 m.4, 5"),
			qKarma(6, 3, "İleri", "2709 sayılı Anayasanın 67. maddesi ile 298 sayılı Seçimlerin Temel Hükümleri ve Seçmen Kütükleri Hakkında Kanun birlikte incelendiğinde, aşağıdaki kişilerden hangisi milletvekili genel seçimlerinde oy kullanabilir?", [
				"Kasıtlı suçtan dolayı kesinleşmiş hapis cezası nedeniyle ceza infaz kurumunda bulunan hükümlü",
				"Taksirli suçtan dolayı 2 yıl hapis cezasına mahkûm olup ceza infaz kurumunda bulunan hükümlü",
				"Askerî okulda öğrenim gören askerî öğrenci",
				"Silah altında bulunan er",
				"Kısıtlı olduğuna dair kesinleşmiş sulh hukuk mahkemesi kararı bulunan kişi"
			], 1, "2709 m.67/5 uyarınca silah altında bulunan er ve erbaşlar ile askerî öğrenciler ve taksirli suçlardan hüküm giyenler hariç ceza infaz kurumlarında bulunan hükümlüler oy kullanamazlar. Dolayısıyla taksirli suçtan hüküm giyen hükümlüler (ve tutuklular) ceza infaz kurumunda da olsalar oy kullanabilirler.", "2709 m.67/5 · 298 m.7, 8"),
			qKarma(6, 4, "İleri", "2709 sayılı Anayasanın 67. maddesinin son fıkrasına 2001 yılında eklenen hüküm ve 2839/298 sayılı Kanunlar birlikte değerlendirildiğinde seçim kanunlarında yapılan değişikliklerin yürürlüğe uygulanmasına ilişkin aşağıdakilerden hangisi doğrudur?", [
				"Seçim kanunu değişiklikleri Anayasa Mahkemesince acil karar alınması halinde yayımından 30 gün sonraki seçimde uygulanır.",
				"Bir yıl içinde uygulanmama kuralı yalnızca mahalli idare seçimlerini kapsar; milletvekili seçimlerinde uygulanmaz.",
				"Seçim kanunlarında yapılan değişiklikler, yürürlüğe girdiği tarihten itibaren bir yıl içinde yapılacak seçimlerde uygulanmaz.",
				"Cumhurbaşkanlığı seçimlerinde seçim kanunu değişiklikleri yayımlandığı gün yapılacak seçimde dahi hemen uygulanır.",
				"Seçim kanunlarının yürürlüğe girmesinden sonraki 6 ay geçince bütün seçimlerde uygulanması anayasal zorunluluktur."
			], 2, "2709 m.67/son: \"Seçim kanunlarında yapılan değişiklikler, yürürlüğe girdiği tarihten itibaren bir yıl içinde yapılacak seçimlerde uygulanmaz.\"", "2709 m.67/son"),
			qKarma(6, 5, "İleri", "2709 sayılı Anayasanın 76. maddesi ile 2839 sayılı Kanunun 10 ve 11. maddeleri birlikte incelendiğinde, aşağıdaki kişilerden hangisi milletvekili seçilme yeterliliğine sahip değildir?", [
				"Taksirli suçtan 2 yıl hapis cezası almış, ilkokul mezunu, 19 yaşında Türk vatandaşı",
				"Kasıtlı bir suçtan 1 yıl 3 ay hapis cezasına mahkûm olmuş yükseköğrenim mezunu kişi",
				"Kamu hizmetinden yasaklı olmayan ve askerlikle ilişiği bulunmayan 18 yaşında kadın vatandaş",
				"Yüz kızartıcı suçlardan mahkûmiyeti bulunmayan ve kısıtlı olmayan emekli kaymakam",
				"İlkokul mezunu olup seçilme yaşı olan 18 yaşını doldurmuş ve kısıtlı olmayan yurttaş"
			], 1, "2709 m.76/2’ye göre taksirli suçlar hariç toplam bir yıl veya daha fazla hapis ile ağır hapis cezasına hüküm giymiş olanlar milletvekili seçilemezler. Kasıtlı suçtan 1 yıl 3 ay hapis cezası seçilme engelidir.", "2709 m.76 · 2839 m.10, 11"),
			qKarma(6, 6, "İleri", "2709 sayılı Anayasanın 78. maddesi ile 2839 sayılı Kanunun 7. maddesi uyarınca \"ara seçim\" yapılmasının anayasal kurallarına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Her seçim döneminde ara seçim bir defa yapılır; genel seçimden 30 ay geçmedikçe ara seçime gidilemez.",
				"Boşalan üyeliklerin sayısı, üye tamsayısının %5’ini (30 milletvekilliği) bulduğu hâllerde, ara seçimlerin 3 ay içinde yapılmasına karar verilir.",
				"Genel seçimlere bir yıl kala ara seçim yapılamaz.",
				"Bir ilin veya seçim çevresinin TBMM’de üyesinin kalmaması hâlinde, boşalmayı takip eden 90 günden sonraki ilk Pazar günü ara seçim yapılır ve bu hâlde 30 ay veya 1 yıl kısıtlamaları uygulanmaz.",
				"Bir seçim çevresinin TBMM’de hiç üyesinin kalmaması durumunda dahi genel seçime 10 ay kalmışsa ara seçim yapılamaz."
			], 4, "2709 m.78/son uyarınca bir ilin veya seçim çevresinin TBMM’de üyesinin kalmaması hâlinde, boşalmayı takip eden 90 günden sonraki ilk Pazar günü ara seçim yapılır ve bu durumda 3. fıkradaki (\"30 ay geçmedikçe\" ve \"genel seçime 1 yıl kala yapılamaz\") süre sınırları uygulanmaz!", "2709 m.78 · 2839 m.7"),
			qKarma(6, 7, "İleri", "2709 sayılı Anayasanın 77. maddesi ve 2839 sayılı Kanun kapsamında seçimlerin yenilenmesi ve geriye bırakılmasına ilişkin olarak aşağıdaki ifadelerden hangisi doğrudur?", [
				"Ekonomik kriz veya doğal afet sebebiyle TBMM seçimlerin 2 yıl geriye bırakılmasına salt çoğunlukla karar verebilir.",
				"Cumhurbaşkanı seçimleri yenileme kararı aldığında yalnızca TBMM seçimleri yenilenir; Cumhurbaşkanlığı görevi süresinin sonuna kadar devam eder.",
				"TBMM kendi seçimlerinin yenilenmesine üye tamsayısının salt çoğunluğu (301) ile karar verir.",
				"TBMM seçimleri 5 yılda bir Cumhurbaşkanı seçimi ile birlikte aynı günde yapılır; ancak yalnızca savaş sebebiyle yeni seçimlerin yapılmasına imkân görülmezse TBMM, seçimlerin bir yıl geriye bırakılmasına karar verebilir.",
				"Seçimlerin geriye bırakılması hâli ortadan kalkmadıkça bir yıllık sürenin ardından Cumhurbaşkanı kararnamesiyle sınırsız erteleme yapılabilir."
			], 3, "2709 m.77, m.78 ve m.116 uyarınca TBMM ve CB seçimleri 5 yılda bir aynı günde yapılır. Savaş sebebiyle seçimlerin yapılmasına imkân görülmezse TBMM (CBK ile değil!) seçimlerin 1 yıl geriye bırakılmasına karar verebilir.", "2709 m.77, 78, 116 · 2839 m.6, 8"),
			qKarma(6, 8, "İleri", "2839 sayılı Kanun m.18 ile 2709 sayılı Anayasa m.76 birlikte değerlendirildiğinde aday olmak için görevinden çekilmesi gereken kamu görevlilerine ilişkin olarak aşağıdakilerden hangisi yanlıştır?", [
				"Hâkimler ve savcılar, yüksek yargı organları mensupları, yükseköğretim kurumlarındaki öğretim elemanları ve Yükseköğretim Kurulu üyeleri aday olabilmek için seçimlerden önce kanunun öngördüğü sürede görevlerinden ayrılmalıdır.",
				"Devlet memurları ile diğer kamu görevlileri ve Silahlı Kuvvetler mensupları milletvekili adayı olabilmek için görevlerinden çekilmedikçe aday olamazlar.",
				"Hâkimler ve savcılar ile subay ve astsubaylar, aday olup seçilemedikleri takdirde görevlerine geri dönebilirler.",
				"Genel ve ara seçimlerin başlangıcından bir ay önce (seçimin yenilenmesi hâlinde kararın ilanından itibaren 7 gün içinde) ilgili görevlilerin çekilme isteğinde bulunmaları gerekir.",
				"İşçi niteliği taşımayan diğer kamu görevlileri de adaylık için çekilme yükümlülüğüne tabidir."
			], 2, "2839 sayılı Kanun m.18 ve 298 sayılı Kanun Ek m.7 uyarınca yüksek mahkeme üyeleri, hâkimler, savcılar ve bu meslekten sayılanlar ile subay ve astsubaylar seçilemeseler dahi mesleklerine geri dönemezler!", "2709 m.76 · 2839 m.18 · 298 Ek m.7"),
			qKarma(6, 9, "Orta", "2709 sayılı Anayasanın 67. maddesinde sıralanan seçim ilkeleri ile ilgili olarak aşağıdaki eşleştirmelerden hangisi yanlıştır?", [
				"Genel oy — Servet, vergi, öğrenim veya cinsiyet farkı gözetilmeksizin tüm vatandaşların oy hakkına sahip olması",
				"Eşit oy — Her seçmenin yalnız bir oy hakkına sahip olması",
				"Gizli oy — Seçmenin oyunu hiç kimsenin görmeyeceği kapalı yerde serbest iradesiyle kullanması",
				"Açık sayım ve döküm — Oyların sandık kurulu önünde ilgililerin ve müşahitlerin huzurunda açık biçimde sayılıp tutanağa bağlanması",
				"Tek dereceli seçim — Seçmenlerin doğrudan temsilcileri seçmesi yerine önce ikinci seçmenleri belirlemesi"
			], 4, "Tek dereceli seçim ilkesi, seçmenlerin arada hiçbir ikinci seçmen olmaksızın temsilcilerini doğrudan kendilerinin seçmesi anlamına gelir; şıktaki tanım iki dereceli seçimi ifade etmektedir.", "2709 m.67/2 · 298 m.2"),
			qKarma(6, 10, "İleri", "2709 sayılı Anayasanın 67. maddesi, 298 sayılı Kanun ve 2839 sayılı Kanun kapsamında yurt dışında bulunan Türk vatandaşlarının oy kullanma haklarıyla ilgili aşağıdakilerden hangisi yanlıştır?", [
				"Yurt dışında bulunan Türk vatandaşlarının oy hakkını kullanabilmeleri amacıyla kanunla uygulanabilir tedbirler alınır.",
				"Yurt dışı seçmen kütüğüne kayıtlı seçmenler dış temsilciliklerde kurulan sandıklarda ve gümrük kapılarında oy kullanabilirler.",
				"Yurt dışında verilen oyların sayımı, gümrük kapılarındaki oylarla birlikte Ankara’da Yurt Dışı İlçe Seçim Kurulu denetiminde gerçekleştirilir.",
				"Yurt dışında kullanılan oylar, milletvekili genel seçimlerinde partilerin ülke genelindeki toplam oylarına eklenmez; yalnızca bağımsız adayların hesabına dahil edilir.",
				"Yurt dışında yaşayan seçmenler Cumhurbaşkanı seçimi ve halkoylamalarında da oy kullanabilirler."
			], 3, "298 sayılı Kanun m.94/A ve m.94/E uyarınca yurt dışı seçmen kütüğüne kayıtlı seçmenlerin kullandığı oylar siyasi partilerin ülke genelindeki ve illerdeki oy oranlarına eklenir; yurt dışı seçmenler bağımsız adaylara oy veremezler.", "2709 m.67/2 · 298 m.94/A–94/E · 2839 m.34"),
			qKarma(6, 11, "İleri", "7393 sayılı Kanun ile 298 sayılı Kanunda yapılan değişiklikler de gözetildiğinde ilçe seçim kurulu ve il seçim kurulu başkanlarının belirlenme usulüne ilişkin aşağıdaki ifadelerden hangisi doğrudur?", [
				"İl ve ilçe seçim kurulu başkanlıkları, kıdem esası yerine kural olarak birinci sınıfa ayrılmış hâkimler arasından ad çekme yoluyla belirlenir.",
				"İlçe seçim kurulu başkanlığını mutlaka o ilçenin kaymakamı yürütür.",
				"İl seçim kurulu üyelerinin tamamı siyasi parti il başkanlarından seçilir.",
				"İlçe seçim kurulu kararlarına karşı doğrudan Anayasa Mahkemesine itiraz edilir.",
				"Seçim kurullarının oluşumu Cumhurbaşkanınca çıkarılan bir yönetmelikle seçimden bir gün önce belirlenir."
			], 0, "2022 tarihli 7393 sayılı Kanun ile 298 sayılı Kanunun 15 ve 18. maddelerinde il seçim kurulu ve ilçe seçim kurulu başkanlarının en kıdemli hâkim yerine birinci sınıfa ayrılmış hâkimler arasından ad çekme yoluyla belirlenmesi usulü getirilmiştir.", "2709 m.79 · 298 m.15, 18 (7393 sy. Kanun)"),
			qKarma(6, 12, "İleri", "2839 sayılı Milletvekili Seçimi Kanunu uyarınca bir seçim çevresinde 6 milletvekilliği için yarışan A, B ve C partilerinin aldığı oylar sırasıyla 180.000, 100.000 ve 55.000’dir (tüm partilerin %7 ülke barajını aştığı ve ittifak olmadığı varsayılmaktadır). D’Hondt sistemine göre bu üç partinin çıkaracağı milletvekili sayıları sırasıyla nedir?", [
				"A: 4, B: 2, C: 0",
				"A: 3, B: 2, C: 1",
				"A: 3, B: 3, C: 0",
				"A: 4, B: 1, C: 1",
				"A: 2, B: 2, C: 2"
			], 1, "D’Hondt bölenleri: A: 180.000 (1.), 90.000 (3.), 60.000 (4.); B: 100.000 (2.), 50.000 (6.); C: 55.000 (5.). Böylece A: 3, B: 2, C: 1 milletvekili çıkarır.", "2839 m.34"),
			qKarma(6, 13, "İleri", "2839 sayılı Milletvekili Seçimi Kanunu m.20 ve 298 sayılı Kanun kapsamında milletvekili aday listelerinin verilmesi ve incelenmesine ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Siyasi partiler, aday listelerini belirlenen süre içinde Yüksek Seçim Kuruluna verirler.",
				"Bağımsız adaylık için başvurular ilgili il seçim kuruluna yapılır.",
				"Bağımsız milletvekili adaylığı için yükseköğrenim mezunu olma şartı aranır.",
				"YSK tarafından kesin listeler ilan edildikten sonra adaylıktan istifa veya ölüm halleri dışında listenin değiştirilmesi mümkün değildir.",
				"Siyasi parti aday listelerinde yer alıp kesinleşmeden önce istifa nedeniyle boşalan yerlerin tamamlanması kanuni prosedüre tabidir."
			], 2, "2709 m.76 ve 2839 m.10 uyarınca milletvekili seçilebilmek için (parti adayı veya bağımsız aday ayrımı olmaksızın) en az \"ilkokul mezunu\" olmak yeterlidir; yükseköğrenim şartı Cumhurbaşkanı adayları (m.101) içindir.", "2709 m.76, 101 · 2839 m.10, 20, 21"),
			qKarma(6, 14, "İleri", "2709 sayılı Anayasanın 79. maddesi ve 7062 sayılı Yüksek Seçim Kurulunun Teşkilat ve Görevleri Hakkında Kanun kapsamında YSK’nın görev ve yetkileriyle ilgili aşağıdakilerden hangisi yanlıştır?", [
				"Seçimlerin başlamasından bitimine kadar seçimin düzen içinde yönetimi ve dürüstlüğü ile ilgili bütün işlemleri yapma ve yaptırma yetkisi YSK’ya aittir.",
				"Seçim süresince ve seçimden sonra seçim konularıyla ilgili bütün yolsuzlukları, şikâyet ve itirazları inceleme ve kesin karara bağlama yetkisi YSK’nındır.",
				"TBMM üyelerinin seçim tutanaklarını ve Cumhurbaşkanı seçim tutanağını kabul etme görevi YSK’ya aittir.",
				"YSK kararları aleyhine idari yargı yoluna gidilemese de temel hakların ihlali iddiasıyla Anayasa Mahkemesine bireysel başvuru yapılabilir.",
				"Seçim kurullarının ve YSK’nın idari personeline ilişkin atama ve teşkilat esasları 7062 sayılı Kanunla düzenlenmiştir."
			], 3, "2709 m.79/2 son cümle ve 7062 sayılı Kanun uyarınca YSK kararları aleyhine başka bir mercie başvurulamaz ve AYM’ye bireysel başvuru yapılamaz.", "2709 m.79 · 7062 m.6"),
			qKarma(6, 15, "İleri", "298 sayılı Seçimlerin Temel Hükümleri Hakkında Kanun kapsamında \"seçim propagandası ve yasaklar\" ile ilgili olarak aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Propaganda serbestliği oy verme gününden önceki günün saat 18.00’inde sona erer.",
				"Seçim propaganda süresi içinde açık ve kapalı yerlerde toplantılar düzenlenebilir ve kanuni sınırlar içinde yayın yapılabilir.",
				"2018 yılında yapılan 700 sayılı KHK ve 7140 sayılı Kanun değişikliklerinden sonra dahi 298 sayılı Kanunun 64–66. maddelerindeki eski Başbakan ve bakanlara dair yasak metinleri hiçbir değişiklik yapılmaksızın aynı şekilde korunmuştur.",
				"Yüksek Seçim Kurulu, seçim takvimi süresince propaganda esaslarını belirleme yetkisine sahiptir.",
				"Oy verme günü saat 06.00’dan saat 24.00’e kadar alkollü içki satışı ve umumi yerlerde içilmesi yasaktır."
			], 2, "298 sayılı Kanunun 62–66. maddelerinde 2018 yılında 700 sayılı KHK ve 7140 sayılı Kanun ile önemli uyum değişiklikleri yapılmış; Başbakan ibareleri ve m.64–66’daki belirli hükümler yürürlükten kaldırılmıştır. Propaganda bitim saati (önceki gün 18.00) ve alkol yasağı (06.00–24.00) ise yürürlüktedir.", "2709 m.67, 79 · 298 m.49, 62–66, 79"),
			qKarma(6, 16, "Orta", "2839 sayılı Kanun uyarınca milletvekili seçimlerinin normal dönem seçimine gidilmesi hâlinde, seçim günü ile ilgili yasal düzenleme aşağıdakilerden hangisidir?", [
				"Seçimler beş yılda bir, önceki milletvekili ve Cumhurbaşkanı seçiminin yapıldığı tarihten itibaren beş yılın dolmasından önceki son Pazar günü oy verilir.",
				"Seçimler dört yılda bir Haziran ayının ilk Pazar günü yapılır.",
				"Oy verme işlemi her zaman Cumartesi ve Pazar günleri olmak üzere iki gün sürer.",
				"Seçim yenilenmesine TBMM karar verirse yeni seçim kararın alındığı günden itibaren 15. gün yapılır.",
				"Cumhurbaşkanı seçim yenileme kararı verdiğinde 90 gün sonraki ilk Çarşamba günü oy verilir."
			], 0, "2839 sayılı Kanun m.6 uyarınca milletvekili genel seçimleri beş yılda bir Cumhurbaşkanı seçimi ile birlikte, bir önceki seçimin yapıldığı tarihten itibaren beş yılın dolmasından önceki son Pazar günü yapılır.", "2709 m.77, 116 · 2839 m.6, 8"),
			qKarma(6, 17, "İleri", "2709 sayılı Anayasanın 76. maddesi ve 5352 sayılı Adli Sicil Kanunu birlikte değerlendirildiğinde, m.76/2’de \"affa uğramış olsalar bile\" kaydıyla milletvekili seçilmesine engel sayılan katalog suçlardan (örneğin zimmet, rüşvet, terör) birinden kesinleşmiş mahkûmiyeti bulunan bir kişi hakkında 5352 sayılı Kanuna göre \"yasaklanmış hakların geri verilmesi\" kararı alınsa dahi seçilme yeterliliği bakımından YSK uygulaması nedir?", [
				"Yalnızca ilçe seçim kurulu kararıyla adaylığı kesinleşir.",
				"Anayasanın 76/2 maddesinde \"affa uğramış olsalar bile\" kaydıyla sayılan katalog suçlardan mahkûm olanlar bakımından yasaklanmış hakların geri verilmesi kararı dahi milletvekili seçilme engelini ortadan kaldırmaz.",
				"Yasaklanmış hakların geri verilmesi kararı Anayasa m.76’daki bütün suçları otomatik olarak siler.",
				"5352 sayılı Kanuna göre memnu hakların iadesi kararını Yüksek Seçim Kurulu verir.",
				"Kasıtlı suçtan ceza alan kişi cezasını infaz ettiği gün otomatik olarak seçilme yeterliliğini geri kazanır."
			], 1, "2709 m.76/2’de zimmet, ihtilas, irtikap, rüşvet, hırsızlık, dolandırıcılık, sahtecilik, inancı kötüye kullanma, dolanlı iflas, kaçakçılık, resmi ihale/alım satımlara fesat karıştırma, Devlet sırlarını açığa vurma ve terör suçları \"affa uğramış olsalar bile\" engel sayılmıştır; YSK’nın yerleşik içtihadına göre bu katalog suçlarda memnu hakların iadesi seçilme engelini kaldırmaz.", "2709 m.76/2 · 2839 m.11 · 5352 m.13/A"),
			qKarma(6, 18, "İleri", "2709 sayılı Anayasanın 67. maddesi, 2839 sayılı Kanun m.33–34 kapsamında bir il seçim çevresinde \"bağımsız aday\" olarak seçime katılan bir adayın milletvekili seçilebilmesi için gereken koşul aşağıdakilerden hangisidir?", [
				"Ülke genelindeki toplam oyların en az %7’sini alması şarttır.",
				"Aday olduğu ildeki kayıtlı seçmenlerin en az %50’sinin oyunu alması gerekir.",
				"YSK’ya 100.000 seçmen imzası sunması zorunludur.",
				"Aday olduğu il seçim çevresindeki toplam oyların %7 ülke barajına tabi olmaksızın, D’Hondt tablosunda o seçim çevresinden çıkarılacak milletvekili sıralamasına girmesi yeterlidir.",
				"En az bir siyasi parti grubunun yazılı onayını almalıdır."
			], 3, "2839 sayılı Kanun m.33 uyarınca %7 ülke barajı yalnız siyasi partiler (ve ittifaklar) için geçerlidir; bağımsız adaylar ülke barajına tabi değildir.", "2839 m.33, 34"),
			qKarma(6, 19, "İleri", "Aşağıdaki hallerden hangisinde 2709 sayılı Anayasa ve 2839 sayılı Kanun uyarınca TBMM’de ortaya çıkan üyelik boşalması \"ara seçim\" yapılmasını 90 günden sonraki ilk Pazar günü zorunlu kılar?", [
				"Seçim döneminin 4. yılında iki büyükşehirden toplam 12 milletvekilliğinin boşalması",
				"Yalnızca 1 seçim çevresi olan bir ilin çıkarmış olduğu 2 milletvekilliğinin tamamının boşalarak o ilin TBMM’de hiç üyesinin kalmaması",
				"Genel seçimden 18 ay sonra TBMM üye tamsayısının %3’ü oranında (18 milletvekilliği) boşalma olması",
				"Genel seçimlere 6 ay kala toplam 35 milletvekilliğinin boşalması",
				"Cumhurbaşkanı yardımcılığına atanan 1 milletvekilinin koltuğunun boşalması"
			], 1, "2709 m.78/son uyarınca bir ilin veya seçim çevresinin TBMM’de üyesinin kalmaması hâlinde, boşalmayı takip eden 90 günden sonraki ilk Pazar günü ara seçim yapılır ve bu durumda genel seçime 1 yıl kala yapılamama veya 30 ay geçme şartları uygulanmaz.", "2709 m.78 · 2839 m.7"),
			qKarma(6, 20, "İleri", "Bir ilçede yürütülen milletvekili genel seçimi sırasında sandık kurulu başkanı, oy kullanma kabinine cep telefonu ile giren bir seçmenin oy pusulasının fotoğrafını çektiğini tespit etmiştir. 298 sayılı Kanun ve 2709 m.67 uyarınca sandık ve ilçe seçim kurulu düzeyindeki hukuki yaklaşım nasıl olmalıdır?", [
				"Gizli oy ilkesini ve 298 sayılı Kanundaki görüntü kaydedici cihaz yasağını ihlal eden bu durum tutanağa bağlanır; 298 sayılı Kanunun ilgili idari/adli yaptırım ve suç duyurusu hükümleri uygulanır.",
				"Gizli oy sadece devlet memurları için geçerli olduğundan seçmene müdahale edilmez.",
				"Fotoğraf çeken seçmenin nüfus cüzdanı sandık kurulunca imha edilerek oy kullanma hakkı ömür boyu kaldırılır.",
				"Sandık kurulu o ildeki tüm seçimleri iptal ettiğini hemen ilan eder.",
				"İlçe seçim kurulu başkanı, seçmen hakkında doğrudan 2 yıl hapis cezası kararı verip infaz eder."
			], 0, "2709 m.67’deki gizli oy ilkesi uyarınca 298 m.92 oy verme yerine cep telefonu, fotoğraf veya film makinesi gibi cihazlarla girilmesini yasaklamıştır; ihlal tutanağa geçirilip 298 sayılı Kanun çerçevesinde adli/idari süreç işletilir.", "2709 m.67 · 298 m.92, 93, 154")
		]
	},
	{
		id: "anayasa-karma-07",
		testNumber: 7,
		title: "Karma Test 7 · Siyasi Partiler Hukuku, Yasaklar, Mali Denetim ve Kapatma",
		articleRange: "2709 m.68–69 · 2820 · 6216",
		focusSummary: "Parti kuruluşu ve üyelik yasakları, 7393 sayılı Kanunla değişen seçime katılma yeterliği, Hazine yardımı, AYM’nin mali denetimi, ihtar ve kapatma nisapları.",
		durationMinutes: 25,
		questions: [
			qKarma(7, 1, "İleri", "2709 sayılı Anayasanın 68. maddesi ile 2820 sayılı Siyasi Partiler Kanununun 8. ve 10. maddeleri birlikte değerlendirildiğinde bir siyasi partinin kuruluşu ve tüzel kişilik kazanması sürecine ilişkin aşağıdakilerden hangisi yanlıştır?", [
				"Siyasi partiler önceden izin almaksızın kurulurlar ve genel merkezleri Ankara’da bulunur.",
				"Bir siyasi parti, parti üyesi olma yeterliğine sahip en az 30 Türk vatandaşı tarafından kurulabilir.",
				"Kuruluş bildirisi ve eklerinin İçişleri Bakanlığına verilmesiyle parti tüzel kişilik kazanır.",
				"İçişleri Bakanlığı, kuruluş bildirisi ve belgelerin birer örneğini 3 gün içinde Anayasa Mahkemesi ile Yargıtay Cumhuriyet Başsavcılığına gönderir.",
				"Siyasi parti tüzük ve programında yapılan değişiklikler altı ay içinde Anayasa Mahkemesi siciline işlenmedikçe geçerlilik kazanmaz."
			], 4, "2820 m.10 uyarınca siyasi partilerin sicili Yargıtay Cumhuriyet Başsavcılığı tarafından tutulur (AYM değil). Parti tüzük, program ve kurucularında/teşkilatında yapılan değişiklikler 15 gün içinde Yargıtay Cumhuriyet Başsavcılığına bildirilir; üye listeleri ise altı ayda bir gönderilir.", "2709 m.68 · 2820 m.8, 10"),
			qKarma(7, 2, "İleri", "2709 sayılı Anayasanın 68. maddesinin beşinci fıkrası ile 2820 sayılı Kanunun 11. maddesi uyarınca aşağıdaki kişilerden hangisi siyasi partilere üye olabilir?", [
				"Danıştay tetkik hâkimi olarak görev yapan yargı mensubu",
				"Yükseköğretim kurumlarındaki öğretim elemanları (profesör, doçent, doktor öğretim üyesi)",
				"Sayıştay denetçisi",
				"İşçi niteliği taşımayan 657 sayılı Kanuna tabi devlet memuru",
				"Türk Silahlı Kuvvetleri mensubu muvazzaf subay"
			], 1, "2709 m.68/5 ve 2820 m.11’e göre; hâkimler ve savcılar, Sayıştay dahil yüksek yargı organları mensupları, kamu kurum ve kuruluşlarının memur statüsündeki görevlileri, işçi niteliği taşımayan diğer kamu görevlileri, TSK mensupları ile yükseköğretim öncesi öğrencileri siyasi partilere üye olamazlar. Yükseköğretim elemanları ise yasak dışında olup 2547 m.59’daki esaslara göre parti üyesi olabilirler.", "2709 m.68/5–6 · 2820 m.11 · 2547 m.59"),
			qKarma(7, 3, "İleri", "7393 sayılı Kanunla 2820 sayılı Siyasi Partiler Kanununun 36. maddesinde yapılan değişiklik dikkate alındığında, bir siyasi partinin seçimlere katılabilme yeterliliğine ilişkin aşağıdakilerden hangisi doğrudur?", [
				"TBMM’de en az 20 milletvekili ile grup kurmuş olan bir siyasi parti hiçbir ilde teşkilatlanmasa dahi genel seçimlere katılabilir.",
				"Bir ilde teşkilatlanmış sayılmak için o ildeki bütün ilçelerde kongre yapmış olmak zorunludur.",
				"Siyasi partinin seçimlere katılabilmesi için illerin en az yarısında oy verme gününden en az altı ay evvel teşkilat kurmuş ve büyük kongresini yapmış olması şarttır; TBMM’de grubu bulunmak artık tek başına seçime katılma yeterliği sağlamaz.",
				"Üst üste iki defa olağan büyük kongresini yapmayan parti kendiliğinden kapanır.",
				"Seçime katılma yeterliliğine sahip partilerin listesini İçişleri Bakanlığı seçimden 3 gün önce belirler."
			], 2, "2022 tarihli 7393 sayılı Kanunla 2820 m.36/1’deki \"veya TBMM’de grubu bulunması\" şartı yürürlükten kaldırılmıştır. Güncel kurala göre seçime katılabilmek için illerin en az yarısında (41 il) oy verme gününden en az 6 ay evvel teşkilat kurmuş (merkez ilçe dahil ilçelerin en az 1/3’ünde teşkilat) ve büyük kongresini yapmış olmak gerekir. Üst üste iki defa büyük kongre yapmayan parti kendiliğinden kapanmaz, seçime katılma yeterliğini kaybeder.", "2820 m.36 (7393 sy. Kanun)"),
			qKarma(7, 4, "İleri", "2820 sayılı Siyasi Partiler Kanununun Ek 1. maddesi uyarınca siyasi partilere yapılacak Devlet (Hazine) yardımıyla ilgili aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Son milletvekili genel seçimlerinde toplam geçerli oyların %7’lik genel barajını aşan siyasi partilere her yıl Devlet yardımı yapılır.",
				"Milletvekili genel seçimlerinde %7 barajını aşamamakla birlikte toplam geçerli oyların %3’ünden fazlasını alan siyasi partilere de orantılı olarak Devlet yardımı yapılır.",
				"Genel bütçe gelirleri \"(B) Cetveli\" toplamının beşbinde ikisi oranında ödenek her yıl ilgili bakanlık bütçesine konulur.",
				"Milletvekili genel seçiminin yapılacağı yıl bu yardım üç katı, mahalli idareler genel seçiminin yapılacağı yıl ise iki katı ödenir; her iki seçim aynı yıl yapılırsa ödeme tutarı üç katını geçemez.",
				"Seçim yılındaki katlı Devlet yardımı, yalnızca seçimlerden sonra en geç 90 gün içinde ödenir."
			], 4, "2820 sayılı Kanun Ek m.1 uyarınca seçim yılındaki katlı yardım (3 kat veya 2 kat), Yüksek Seçim Kurulunun seçim takvimine dair kararının ilanını izleyen 10 gün içinde ödenir.", "2709 m.68/son · 2820 Ek m.1"),
			qKarma(7, 5, "İleri", "2709 sayılı Anayasanın 69. maddesi ve 2820 sayılı Siyasi Partiler Kanunu m.74 birlikte değerlendirildiğinde siyasi partilerin mali denetimine ilişkin aşağıdakilerden hangisi yanlıştır?", [
				"Siyasi partilerin mali denetimi Anayasa Mahkemesi tarafından yerine getirilir ve Anayasa Mahkemesi bu denetimi yerine getirirken Sayıştaydan yardım sağlar.",
				"Parti genel merkezi ve bağlı teşkilatların kesinhesapları Nisan ayı sonuna kadar MKYK’ca incelenip karara bağlandıktan sonra Haziran ayı sonuna kadar Anayasa Mahkemesine ve bilgi için Yargıtay Cumhuriyet Başsavcılığına verilir.",
				"Anayasa Mahkemesinin mali denetim sonucunda verdiği kararlar kesindir.",
				"Kamu kurum ve kuruluşları, belediyeler ve KİT’ler siyasi partilere hiçbir şekilde bağış yapamaz.",
				"Sendikalar, kamu kurumu niteliğindeki meslek kuruluşları ve derneklerin dahi özel kanunlarına uyarak siyasi partilere ayni veya nakdi yardım yapması Anayasa tarafından tamamen yasaklanmıştır."
			], 4, "2820 sayılı Kanun m.66 uyarınca kamu kurumları, belediyeler ve KİT’ler bağış yapamaz; ancak işçi ve işveren sendikaları, kamu kurumu niteliğindeki meslek kuruluşları, dernekler, vakıflar ve kooperatifler kendi özel kanunlarına uymak şartıyla siyasi partilere maddi yardım ve bağışta bulunabilirler.", "2709 m.69 · 2820 m.66, 74, 75"),
			qKarma(7, 6, "İleri", "2709 sayılı Anayasanın 69. ve 149. maddeleri ile 6216 sayılı Kanun ve 2820 sayılı Kanun birlikte incelendiğinde bir siyasi partinin kapatılmasına veya Devlet yardımından yoksun bırakılmasına karar verilebilmesi için gereken usul ve oylama yeter sayısı aşağıdakilerden hangisidir?", [
				"Kapatma davasını Yargıtay Cumhuriyet Başsavcısı açar; Anayasa Mahkemesi Genel Kurulunca karar verilebilmesi için toplantıya katılan üyelerin üçte iki (2/3) oy çokluğu şarttır.",
				"Kapatma davasını Adalet Bakanı doğrudan AYM’ye açar; karar için üye tamsayısının salt çoğunluğu yeterlidir.",
				"Kapatma kararı için Anayasa Mahkemesinin toplantıya katılan üyelerinin beşte üç (3/5) oy çokluğu aranır.",
				"Anayasa Mahkemesi kapatma davasında sözlü savunma olmaksızın yalnızca dosya üzerinden 15 gün içinde karar vermek zorundadır.",
				"Parti kapatma kararına karşı 30 gün içinde Yargıtay Ceza Genel Kuruluna temyiz başvurusu yapılabilir."
			], 0, "2709 m.69/4 ve 2010 değişikliği sonrası m.149/3 uyarınca kapatma davasını Yargıtay Cumhuriyet Başsavcısı açar ve AYM Genel Kurulunun toplantıya katılan üyelerinin 2/3 oy çokluğuyla (6216 m.65) karar verilir.", "2709 m.69, 149 · 6216 m.52, 65 · 2820 m.95"),
			qKarma(7, 7, "İleri", "2709 sayılı Anayasanın 69. maddesi ve 84. maddesinde 2010 Anayasa değişikliği ile yapılan düzenleme dikkate alındığında, bir siyasi partinin temelli kapatılmasına beyan ve eylemleriyle sebep olan milletvekilleri bakımından aşağıdaki sonuçlardan hangisi doğrudur?", [
				"Kapatmaya sebep olan milletvekillerinin milletvekilliği kararın Resmî Gazetede yayımlandığı gün kendiliğinden düşer.",
				"Kapatılan partinin tüm üyeleri, kapatma kararından sonra 10 yıl boyunca hiçbir seçimde bağımsız aday dahi olamaz.",
				"Siyasi partinin kapatılmasına beyan ve eylemleriyle sebep olduğu Anayasa Mahkemesinin kesin kararında belirtilen kişiler, bu kararın Resmî Gazetede gerekçeli olarak yayımlanmasından başlayarak 5 yıl süreyle bir başka partinin kurucusu, üyesi, yöneticisi ve deneticisi olamazlar; ancak 2010 değişikliğiyle milletvekilliklerinin düşmesi yaptırımı kaldırılmıştır.",
				"Bir siyasi partinin kapatılması, kapatılan partinin tüm milletvekillerinin yasama dokunulmazlığını ortadan kaldırır.",
				"Kapatmaya sebep olan kişiler ömür boyu siyasi yasaklı hâle gelir ve bir daha oy kullanamazlar."
			], 2, "2709 m.69/9 gereğince temelli kapatmaya beyan veya eylemleriyle sebep olan kişiler, kararın RG’de gerekçeli yayımlanmasından başlayarak 5 yıl süreyle başka bir partinin kurucusu, üyesi, yöneticisi ve deneticisi olamazlar. 2010 değişikliğiyle m.84/son kaldırıldığı için milletvekillikleri artık düşmez.", "2709 m.69/9, 84 (2010 değişikliği)"),
			qKarma(7, 8, "İleri", "2820 sayılı Siyasi Partiler Kanununun 53–59. maddeleri uyarınca parti içi disiplin cezalarına karşı üyelerin başvurabilecekleri yargı yoluyla ilgili aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Hakkında kesin çıkarma veya geçici çıkarma cezası verilen parti üyesi, parti içi itiraz yollarını tükettikten sonra nihai kararın kendisine tebliğinden itibaren 30 gün içinde itiraz edebilir.",
				"Partiden çıkarma cezasına karşı açılacak itiraz davasında görevli mahkeme, kararı veren parti organının bulunduğu yer Asliye Hukuk Mahkemesidir.",
				"Mahkeme bu itirazı dosya üzerinde inceleyerek en geç 30 gün içinde kesin karara bağlar.",
				"Parti içi disiplin cezası sürecinde savunma süresi kural olarak 15 gün olup, alenen veya basın/yayın yoluyla yahut seçimlerde işlenen disiplin suçlarında bu süre 7 gündür.",
				"Parti içi disiplin cezalarında parti içi yollar tüketilmeden doğrudan Anayasa Mahkemesine bireysel başvuru yapılır."
			], 4, "2820 m.57 uyarınca geçici veya kesin çıkarma cezasına karşı üye, parti içi yolları tükettikten sonra nihai kararın tebliğinden itibaren 30 gün içinde kararı veren parti organının bulunduğu yer Asliye Hukuk Mahkemesine itiraz edebilir; mahkeme 30 günde kesin karar verir.", "2820 m.56, 57, 59"),
			qKarma(7, 9, "İleri", "2820 sayılı Kanunun 102 ve 104. maddeleri ile 2709 sayılı Anayasa m.69 birlikte değerlendirildiğinde; Anayasa Mahkemesinin parti hakkında verdiği \"ihtar kararı\"na uyulmaması hâlinde uygulanabilecek yaptırım aşağıdakilerden hangisidir?", [
				"İhtar kararına uyulmaması hâlinde parti otomatik olarak ve doğrudan kapatılır.",
				"İhtar kararının gereklerini yerine getirmeyen siyasi parti hakkında Yargıtay Cumhuriyet Başsavcısının başvurusu üzerine Anayasa Mahkemesi, partinin Devlet yardımından kısmen veya tamamen yoksun bırakılmasına karar verir.",
				"İhtar kararına uyulmazsa partinin bütün malvarlığı il valiliği tarafından müsadere edilir.",
				"İhtar kararının gereklerini yerine getirmeyen parti genel başkanına 5 yıl hapis cezası verilir.",
				"AYM ihtar kararı veremez; ihtar yetkisi yalnız Yüksek Seçim Kuruluna aittir."
			], 1, "2820 m.102 ve m.104 uyarınca; mali denetim veya 68/4 dışındaki emredici hükümlere aykırılık nedeniyle AYM’nin verdiği ihtara uymayan siyasi parti hakkında Başsavcılığın başvurusu üzerine Devlet yardımından kısmen veya tamamen yoksun bırakma kararı verilir.", "2709 m.69 · 2820 m.102, 104"),
			qKarma(7, 10, "Orta", "2820 sayılı Siyasi Partiler Kanununa göre bir siyasi partide; büyük kongre, merkez karar ve yönetim kurulu, il yönetim kurulu ve ilçe yönetim kurulu organlarının üye sayıları ve kongre sürelerine ilişkin aşağıdaki bilgilerden hangisi yanlıştır?", [
				"Siyasi partilerin ilk büyük kongrelerini tüzel kişilik kazanmalarından itibaren en geç 2 yıl içinde yapmaları zorunludur.",
				"Büyük kongrelerin toplanma süresi parti tüzüğünde 2 yıldan az ve 3 yıldan fazla olmamak üzere gösterilir.",
				"Büyük kongre üyelerinin en az beşte birinin (1/5) yazılı istemi üzerine büyük kongre olağanüstü toplantıya çağrılır.",
				"Partinin seçilecek merkez karar ve yönetim organlarının üye sayısı 15’ten, merkez disiplin kurulu ile il yönetim kurulu üye sayısı 7’den, ilçe yönetim kurulu üye sayısı 5’ten az olamaz.",
				"Bir siyasi partinin ilçe yönetim kurulu üye sayısı en az 15, büyük kongresinin olağan toplantı aralığı ise 5 yıldır."
			], 4, "2820 m.14–20 uyarınca: ilk büyük kongre 2 yıl içinde, olağan büyük kongre 2–3 yıl arayla toplanır. Merkez karar organı en az 15, MDK ve il yönetim en az 7, ilçe yönetim en az 5 (belde en az 3) üyeden oluşur.", "2820 m.14, 15, 16, 19, 20"),
			qKarma(7, 11, "İleri", "2820 sayılı Kanunun 95. maddesi uyarınca Yargıtay Cumhuriyet Başsavcısının siyasi parti kapatma davası açma istemini reddetmesi hâlinde izlenecek kanun yolu aşağıdakilerden hangisidir?", [
				"Başsavcılığın ret kararına karşı, istemde bulunan siyasi parti veya Adalet Bakanlığı tebliğden itibaren 30 gün içinde Siyasi Partilerle İlgili Yasakları İnceleme Kuruluna yazılı olarak itiraz edebilir; Kurul itirazı 30 gün içinde kesin olarak karara bağlar.",
				"Ret kararına karşı 10 gün içinde TBMM Anayasa Komisyonuna itiraz edilir.",
				"Başsavcının ret kararı kesindir; hiçbir kurula veya mahkemeye itiraz edilemez.",
				"İtiraz, ret kararının tebliğinden itibaren 7 gün içinde Danıştay İdari Dava Daireleri Kuruluna yapılır.",
				"Başsavcılığın ret kararına karşı yalnızca Cumhurbaşkanı bizzat Anayasa Mahkemesinde itiraz davası açar."
			], 0, "2820 m.95/2-3 uyarınca Başsavcı istemi yeterli delil yokluğu gerekçesiyle reddederse, istemde bulunan parti veya Adalet Bakanlığı 30 gün içinde Yargıtay Ceza Daireleri Başkanlarından oluşan Siyasi Partilerle İlgili Yasakları İnceleme Kuruluna itiraz edebilir; Kurul 30 gün içinde kesin karara bağlar.", "2820 m.95"),
			qKarma(7, 12, "İleri", "2709 sayılı Anayasa m.69/6 ve m.68/4 birlikte incelendiğinde, bir siyasi partinin eylemleri sebebiyle kapatılmasına dayanak teşkil eden \"odak olma\" kavramı Anayasada nasıl tanımlanmıştır?", [
				"Partinin herhangi bir ilçe üyesinin tek başına suç işlemesi, parti organları derhal kınasa dahi partiyi kendiliğinden odak haline getirir.",
				"Odak olma hâli yalnızca parti tüzüğünün Resmî Gazetede ilanıyla oluşur; fiilî eylemlere bakılmaz.",
				"Bir siyasi partinin odak hâline geldiğine karar vermek için TBMM’deki milletvekillerinin en az yarısının hüküm giymesi gerekir.",
				"Bir siyasi partinin 68/4’teki yasaklara aykırı fiillerin işlendiği bir odak hâline geldiğinin kabulü için, bu nitelikteki fiillerin o parti üyelerince yoğun bir şekilde işlenmesi ve bu durumun o partinin büyük kongre, genel başkan veya merkez karar ve yönetim organları ya da TBMM grubu veya grup yönetim kurulunca zımnen veya açıkça benimsenmesi yahut bu fiillerin doğrudan doğruya anılan parti organlarınca kararlılık içinde işlenmesi gerekir.",
				"Odak olma koşulunda yalnızca Devlet yardımından yoksun bırakma uygulanabilir; kapatma kararı verilemez."
			], 3, "2709 m.69/6 (2001 Anayasa değişikliği) \"odak olma\" kavramını bu iki unsurla açıkça sınırlandırmıştır. AYM fiillerin ağırlığına göre kapatma yerine Devlet yardımından yoksun bırakma kararı da verebilir (m.69/7).", "2709 m.68/4, 69/6–7 · 2820 m.101, 103"),
			qKarma(7, 13, "İleri", "2820 sayılı Siyasi Partiler Kanununun 22, 23 ve 27. maddeleri ile 584 sayılı TBMM İçtüzüğü birlikte değerlendirildiğinde TBMM’deki siyasi parti gruplarına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"TBMM’de en az 20 milletvekiline sahip siyasi partiler Meclis grubu kurabilir.",
				"Parti grubu kurulduktan sonra, grubun içyönetmeliği 15 gün içinde grup üye tamsayısının salt çoğunluğu ile kabul edilir ve Meclis Başkanlığına verilir.",
				"TBMM Başkanı ve Başkanvekilleri, üyesi bulundukları siyasi partinin veya parti grubunun Meclis içinde veya dışındaki faaliyetlerine görevlerinin gereği olan haller dışında katılamazlar.",
				"Siyasi parti grupları, Meclis soruşturmasıyla ilgili olarak kendi içlerinde görüşme yapabilir ve milletvekillerine oy verme yönünde bağlayıcı grup kararı alabilirler.",
				"Parti grupları Genel Kurulda kendi parti görüşlerini ve tekliflerini belirleme yetkisine sahiptir."
			], 3, "2709 m.100 ve 584 sayılı İçtüzük m.113 ile 2820 m.27/2 uyarınca siyasi parti gruplarında, yasama dokunulmazlığının kaldırılması veya Meclis soruşturmasıyla ilgili görüşme yapılamaz ve karar alınamaz.", "2709 m.80, 95, 100 · 2820 m.22, 23, 27 · 584 m.18, 113"),
			qKarma(7, 14, "İleri", "2820 sayılı Kanun m.19 ve m.20 kapsamında siyasi partilerin il veya ilçe yönetim kurullarının merkez organlarınca işten el çektirilmesi usulü hakkında aşağıdakilerden hangisi doğrudur?", [
				"Kanunda gösterilen istisnai hâller dışında yetkili merkez organının (MKYK) üye tamsayısının en az üçte ikisinin (2/3) gizli oyu ile işten el çektirilebilir; el çektirilen il yönetiminde 45 gün, ilçe yönetiminde 30 gün içinde kongre toplanarak yeni yönetim kurulu seçilir.",
				"İşten el çektirme kararı genel başkanın tek başına sözlü talimatıyla verilir ve 6 ay içinde kongre yapılmaz.",
				"El çektirilen il veya ilçe teşkilatının yeni yönetimi mutlaka YSK tarafından atanır.",
				"İl ve ilçe yönetim kurullarının her ikisi için de olağanüstü kongre toplama süresi 90 gündür.",
				"İşten el çektirme kararına karşı yalnızca Cumhuriyet savcılığı 7 gün içinde itiraz edebilir."
			], 0, "2820 sayılı Kanun m.19–21 uyarınca istisna haller dışında MKYK üye tamsayısının 2/3 gizli oyu ile il veya ilçe başkan ve yönetim kuruluna işten el çektirebilir; tebliğden itibaren ilde 45 gün, ilçede 30 gün içinde kongre toplanır.", "2820 m.19, 20, 21"),
			qKarma(7, 15, "İleri", "2820 sayılı Siyasi Partiler Kanunu m.37 ve 2839 sayılı Kanun birlikte incelendiğinde, siyasi partilerin \"merkez adaylığı\" göstermesine ilişkin aşağıdaki ifadelerden hangisi doğrudur?", [
				"Merkez adaylığı sınırı TBMM üye tamsayısının %25’i olup hiçbir şekilde YSK’ya bildirilmez.",
				"Siyasi partiler, önseçim veya aday yoklaması yaptıkları seçim çevrelerinde toplam TBMM üye tamsayısının %5’ini (30 milletvekilliği) aşmamak üzere, ilçe/il ve sıra belirterek merkez adayı gösterebilirler ve bunu önseçimden en az 10 gün önce YSK’ya bildirirler.",
				"Merkez adayları yalnızca seçimlerden bir gün önce belirlenir.",
				"2839 sayılı Kanun uyarınca merkez adaylığı sadece bağımsız adaylar tarafından kullanılabilir.",
				"Siyasi partiler merkez adayı belirlediklerinde %7 ülke barajından muaf tutulurlar."
			], 1, "2820 sayılı Kanun m.37/3 uyarınca siyasi partiler önseçim veya aday yoklaması yaptıkları seçim çevrelerinde toplam TBMM üye tamsayısının %5’ini (30 MV) aşmamak üzere merkez adayı gösterebilir ve bunu en az 10 gün önce YSK’ya bildirirler.", "2820 m.37"),
			qKarma(7, 16, "Orta", "2820 sayılı Kanun m.107, m.109 ve m.110 uyarınca bir siyasi partinin kendi büyük kongre kararıyla kapanması hâli ile Anayasa Mahkemesi kararıyla kapatılması hâlinde partinin mallarının akıbetine ilişkin aşağıdaki eşleştirmelerden hangisi doğrudur?", [
				"Her iki kapanma türünde de mallar parti kurucularına eşit paylarla dağıtılır.",
				"Büyük kongre kararıyla kapanmada mallar mutlaka belediyeye geçer; AYM kapatmasında Vakıflar Genel Müdürlüğüne geçer.",
				"Büyük kongre kararıyla (gizli oyla) kapanmada mallar Hazineye veya başka bir partiye devredilebilir; Anayasa Mahkemesi kararıyla kapatmada malların tamamı Hazineye geçer.",
				"Her iki halde de mallar Yargıtay Cumhuriyet Başsavcılığına devredilir.",
				"AYM kararıyla kapatmada parti malları milletvekillerinin şahsi mülkiyetine geçer."
			], 2, "2820 m.107 uyarınca AYM tarafından kapatılan partinin tüm malları doğrudan Hazineye geçer. m.109–110 uyarınca büyük kongrenin gizli oyla aldığı kapanma kararında mallar Hazineye veya kabul etmesi şartıyla başka bir siyasi partiye devredilebilir.", "2820 m.107, 109, 110"),
			qKarma(7, 17, "İleri", "2820 sayılı Siyasi Partiler Kanunu m.67 ve m.72 uyarınca siyasi partilerin borçlanma ve mali işlemlerine ilişkin aşağıdaki sınırlamalardan hangisi doğrudur?", [
				"Siyasi partiler hiçbir yerden kredi veya borç alamazlar (kredili veya ipotek karşılığı mal satın alımı hariç) ve üyelerine ya da üçüncü kişilere hiçbir suretle borç para veremezler.",
				"Siyasi partiler bankalardan sınırsız ticari kredi kullanıp ticari işletme kurabilirler.",
				"Siyasi partiler seçim kampanyalarında yabancı vakıflardan düşük faizli kredi alabilirler.",
				"Partiler amaçlarına uygun gelir sağlamak için anonim şirket kurarak ticaret yapabilirler.",
				"Partilerin gelir kaynakları içinde yalnızca üyelik aidatı bulunur; yayın gelirleri ve bağışlar yasaktır."
			], 0, "2709 m.69/2 ve 2820 m.67 ile m.72 uyarınca siyasi partiler ticari faaliyette bulunamaz, kredili/ipotekli mal alımı dışında kredi veya borç alamaz ve kimseye borç para veremezler.", "2709 m.69/2 · 2820 m.61, 67, 72"),
			qKarma(7, 18, "İleri", "2820 sayılı Kanunun 12. maddesine göre bir vatandaşın siyasi partiye üyelik başvurusunun yetkili parti organı tarafından reddedilmesi hâlinde izleyebileceği hukuki prosedür nasıldır?", [
				"Üyelik başvurusunun reddine karşı 15 gün içinde Anayasa Mahkemesinde iptal davası açılır.",
				"Reddedilen kişi, ilçe seçim kuruluna başvurarak kendisini zorla parti üyesi yaptırabilir.",
				"Partiler üyelik başvurusunu ret kararı verse dahi 30 gün sonra kişi kendiliğinden üye sayılır.",
				"Reddedilen başvuru sahibi parti tüzüğünde gösterilen bir üst organa itiraz edebilir; üst kademe organının vereceği karar kesindir.",
				"Üyelik başvurusunun reddine karşı kaymakamlığa yapılan itiraz üzerine kaymakam partiyi üye almaya zorlar."
			], 3, "2820 m.12 uyarınca üyelik istemi reddedilen kimse parti tüzüğünde gösterilen üst kademeye itiraz edebilir; bu organın kararı kesindir.", "2820 m.12"),
			qKarma(7, 19, "İleri", "2709 sayılı Anayasa m.68/2 ve 2820 sayılı Kanun m.96 ile m.108 birlikte değerlendirildiğinde bir siyasi partinin isim, amblem ve rumuzlarının korunmasına ilişkin olarak aşağıdakilerden hangisi doğrudur?", [
				"Temelli kapatılan bir siyasi partinin adı, amblemi, rumuzu, rozeti ve benzeri işaretleri başka bir siyasi parti tarafından kullanılamaz; keza kapatılan parti başka bir ad altında kurulamaz.",
				"Kapatılan bir partinin adı ve amblemi, aradan 5 yıl geçtikten sonra yeni kurulan herhangi bir parti tarafından serbestçe kullanılabilir.",
				"Yeni kurulan partiler, hâlen TBMM’de grubu bulunan mevcut bir partinin amblemini YSK izniyle kullanabilir.",
				"Kapatılan bir partinin adı, yalnızca İçişleri Bakanlığının yazılı izniyle başka bir partiye devredilir.",
				"Parti isim ve amblem uyuşmazlıkları yalnızca ilçe belediye encümenince çözülür."
			], 0, "2820 m.96 uyarınca AYM tarafından temelli kapatılan siyasi partiler başka bir ad altında kurulamaz ve bunların adı, amblemleri, rumuzları, rozetleri ve benzeri işaretleri başka bir siyasi parti tarafından kullanılamaz.", "2709 m.68, 69 · 2820 m.96, 108"),
			qKarma(7, 20, "İleri", "Bir siyasi partinin ilçe teşkilatının yaptığı harcamalara ilişkin belgeler, ilçe kongresi ve genel merkeze hesap verilmesi süreçleri 2820 sayılı Kanun ile 2709 sayılı Anayasa m.69 ışığında incelendiğinde aşağıdakilerden hangisi doğrudur?", [
				"Bağlı ilçeler de dâhil olmak üzere parti teşkilatlarının gelir ve giderleri birleştirilerek partinin kesinhesabı Nisan sonuna kadar MKYK tarafından karara bağlanır ve Haziran ayı sonuna kadar Anayasa Mahkemesine sunulur; AYM mali denetimi Sayıştay yardımıyla kesin olarak yapar.",
				"Her ilçe teşkilatı kendi kesinhesabını ayrı ayrı doğrudan kaymakamlığa ve ilçe seçim kuruluna teslim eder.",
				"Partilerin gelir-gider denetimini TBMM adına Kamu Denetçiliği Kurumu yapar.",
				"Kesinhesaplarını süresinde AYM’ye vermeyen parti hakkında doğrudan 2/3 oyla kapatma kararı verilir.",
				"Partilerin harcamaları yalnızca 3 yılda bir büyük kongre sonrasında Maliye müfettişlerince denetlenir."
			], 0, "2709 m.69/3 ve 2820 m.74 uyarınca parti genel merkezi ve bağlı il/ilçe teşkilatlarının kesinhesapları Nisan sonuna kadar MKYK’ca karara bağlandıktan sonra Haziran ayı sonuna kadar Anayasa Mahkemesine (ve bilgi için Yargıtay Cumhuriyet Başsavcılığına) verilir. AYM Sayıştay yardımıyla kesin denetim yapar.", "2709 m.69/3 · 2820 m.74, 75, 104")
		]
	},
	{
		id: "anayasa-karma-08",
		testNumber: 8,
		title: "Karma Test 8 · Cumhurbaşkanı Seçimi, YSK Teşkilatı ve Anayasa Halkoylaması",
		articleRange: "2709 m.79, 101, 175 · 6271 · 7062 · 3376",
		focusSummary: "Cumhurbaşkanı aday gösterme şartları ve iki turlu seçim, 116/3 üçüncü dönem istisnası, YSK (7062) oluşumu ve görev süresi, 3376 sayılı Halkoylaması Kanununun 60 günlük süresi.",
		durationMinutes: 25,
		questions: [
			qKarma(8, 1, "İleri", "2709 sayılı Anayasanın 101. maddesi ve 6271 sayılı Cumhurbaşkanı Seçimi Kanunu (700/703 sayılı KHK uyumu dahil) birlikte değerlendirildiğinde Cumhurbaşkanı adayı olabilme şartları ve aday gösterme usulüne ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Cumhurbaşkanı, kırk yaşını doldurmuş, yükseköğrenim yapmış, milletvekili seçilme yeterliğine sahip Türk vatandaşları arasından doğrudan halk tarafından seçilir.",
				"Siyasi parti grupları Cumhurbaşkanı adayı gösterebilir.",
				"En son yapılan genel seçimlerde toplam geçerli oyların tek başına veya birlikte en az %5’ini almış olan siyasi partiler Cumhurbaşkanı adayı gösterebilir.",
				"En az yüz bin seçmen tarafından Cumhurbaşkanı adayı gösterilebilir.",
				"Siyasi parti grupları ortak Cumhurbaşkanı adayı göstermek isterlerse ayrıca her bir grup için yüz bin seçmen imzası toplamaları şarttır."
			], 4, "2709 m.101/3 ve 6271 m.7 uyarınca parti grupları, %5 oy alan partiler ve 100.000 seçmen birbirinden bağımsız üç ayrı aday gösterme yoludur; parti grupları için ayrıca seçmen imzası şartı yoktur.", "2709 m.101 · 6271 m.6, 7"),
			qKarma(8, 2, "İleri", "2709 sayılı Anayasanın 101. ve 116. maddeleri ile 6271 sayılı Kanunun 3. maddesi birlikte incelendiğinde Cumhurbaşkanının görev süresi ve yeniden aday olabilmesiyle ilgili aşağıdaki yargılardan hangisi doğrudur?", [
				"Bir kimse üst üste olmamak kaydıyla hayatı boyunca sınırsız sayıda Cumhurbaşkanı seçilebilir.",
				"Cumhurbaşkanının görev süresi beş yıldır ve bir kimse en fazla iki defa Cumhurbaşkanı seçilebilir; ancak Cumhurbaşkanının ikinci döneminde TBMM tarafından seçimlerin yenilenmesine karar verilmesi hâlinde Cumhurbaşkanı bir defa daha aday olabilir.",
				"İkinci döneminde Cumhurbaşkanının kendi iradesiyle seçimlerin yenilenmesine karar vermesi hâlinde de üçüncü defa aday olma hakkı doğar.",
				"Cumhurbaşkanının görev süresi dört yıldır ve her dönemde üç kez seçilebilir.",
				"TBMM seçimleri yenilediğinde görevdeki Cumhurbaşkanının görevi yeni seçimden 1 gün önce derhal sona erer."
			], 1, "2709 m.101/2 ve m.116/3 uyarınca görev süresi 5 yıldır ve en fazla iki defa seçilebilir; yalnız ikinci döneminde TBMM tarafından seçimlerin yenilenmesine karar verilmesi halinde Cumhurbaşkanı bir defa daha aday olabilir.", "2709 m.101/2, 116/3–4 · 6271 m.3"),
			qKarma(8, 3, "İleri", "2709 sayılı Anayasanın 101. maddesinin dördüncü fıkrası ve 6271 sayılı Kanunun 4. maddesi uyarınca Cumhurbaşkanı seçiminin iki turlu oylama usulüne ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Genel oyla yapılacak seçimde, geçerli oyların salt çoğunluğunu alan aday Cumhurbaşkanı seçilir.",
				"İlk oylamada bu çoğunluk sağlanamazsa, bu oylamayı izleyen ikinci Pazar günü ikinci oylama yapılır.",
				"İkinci oylamaya, ilk oylamada en çok oy almış bulunan iki aday katılır ve geçerli oyların çoğunluğunu alan aday Cumhurbaşkanı seçilir.",
				"İkinci oylamaya katılmaya hak kazanan adaylardan birinin herhangi bir nedenle seçime katılmaması hâlinde ikinci oylama, boşalan adaylığın birinci oylamadaki sıraya göre ikame edilmesi suretiyle yapılır.",
				"İkinci oylamaya tek adayın kalması durumunda bu oylama iptal edilerek baştan yeni adaylık başvurusu alınır."
			], 4, "2709 m.101/4 son cümle ve 6271 m.4/4 uyarınca ikinci oylamaya tek adayın kalması hâlinde bu oylama \"referandum şeklinde\" yapılır; aday geçerli oyların salt çoğunluğunu alırsa Cumhurbaşkanı seçilir.", "2709 m.101/4 · 6271 m.4"),
			qKarma(8, 4, "İleri", "2709 sayılı Anayasanın 79. maddesi ile 7062 sayılı Yüksek Seçim Kurulunun Teşkilat ve Görevleri Hakkında Kanun birlikte değerlendirildiğinde Yüksek Seçim Kurulunun kuruluşu ve üye yapısına ilişkin aşağıdakilerden hangisi yanlıştır?", [
				"Yüksek Seçim Kurulu yedi asıl ve dört yedek üyeden oluşur.",
				"Üyelerin altısı Yargıtay, beşi Danıştay Genel Kurullarınca kendi üyeleri arasından üye tamsayılarının salt çoğunluğu ve gizli oyla seçilir.",
				"Bu üyeler salt çoğunluk ve gizli oyla aralarından bir Başkan ve bir Başkanvekili seçerler; kalan üyelerden Yargıtay ve Danıştaydan seçilenler arasından ad çekme ile ikişer yedek üye ayrılır.",
				"YSK üyelerinin görev süresi 4 yıl olup aynı üye en fazla bir defa görev yapabilir.",
				"Yüksek Seçim Kurulu Başkan ve Başkanvekili ad çekmeye girmezler."
			], 3, "7062 sayılı Kanun m.4 uyarınca YSK üyelerinin görev süresi 6 yıldır ve süresi biten üyeler yeniden seçilebilirler.", "2709 m.79 · 7062 m.4, 5"),
			qKarma(8, 5, "İleri", "2709 sayılı Anayasanın 175. maddesi ile 3376 sayılı Anayasa Değişikliklerinin Halkoyuna Sunulması Hakkında Kanun birlikte incelendiğinde Anayasa değişikliklerinin halkoyuna sunulmasına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"TBMM üye tamsayısının 3/5’i ile (360) veya daha fazla oyla ancak 2/3’ünden (400) az oyla kabul edilen Anayasa değişikliği kanunu Cumhurbaşkanı tarafından Meclise iade edilmezse halkoyuna sunulması zorunludur.",
				"Üye tamsayısının 2/3 (400) veya daha fazla oyuyla kabul edilen Anayasa değişikliği kanunu Cumhurbaşkanınca doğrudan onaylanabileceği gibi ihtiyari olarak halkoyuna da sunulabilir.",
				"3376 sayılı Kanunun 2. maddesi uyarınca Anayasa değişikliğinin halkoyuna sunulması, ilgili kanunun Resmî Gazetede yayımını takip eden 60. günden sonraki ilk Pazar günü yapılır.",
				"Halkoylamasında Anayasa değişikliğinin kabul edilmiş sayılması için geçerli oyların yarısından fazlasının \"Evet\" yönünde olması gerekir.",
				"Cumhurbaşkanı tarafından bir daha görüşülmek üzere TBMM’ye geri gönderilen Anayasa değişikliği kanununu Meclis tekrar görüşüp salt çoğunlukla (301) aynen kabul ederse Cumhurbaşkanı kanunu onaylamak zorundadır."
			], 4, "2709 m.175/4–5 uyarınca Cumhurbaşkanının geri gönderdiği Anayasa değişikliği kanununun Meclis tarafından tekrar kabul edilebilmesi için mutlaka üye tamsayısının en az 2/3 (400) çoğunluğu gerekir ve bu halde dahi Cumhurbaşkanı halkoyuna sunabilir.", "2709 m.175 · 3376 m.2, 6"),
			qKarma(8, 6, "İleri", "2709 sayılı Anayasanın 175. maddesi uyarınca Anayasa değişikliklerinin oylanma usulüne ve TBMM Genel Kurulunun oylama yöntemine ilişkin aşağıdaki yargılardan hangisi doğrudur?", [
				"Anayasa değişikliklerinin birinci görüşmesinde açık oylama, ikinci görüşmesinde işaret oyuyla oylama yapılır.",
				"Anayasanın değiştirilmesini teklif etmek için TBMM üye tamsayısının en az beşte biri (120 milletvekili) yeterlidir.",
				"TBMM’de Anayasa değişikliği teklifi iki defa görüşülür; değiştirme teklifinin kabulü Meclisin üye tamsayısının beşte üç (360) çoğunluğunun gizli oyuyla mümkündür.",
				"Cumhurbaşkanı da doğrudan Anayasa değişikliği teklifi hazırlayıp TBMM Genel Kuruluna sunabilir.",
				"Anayasa değişikliğine ilişkin teklifler komisyonlarda görüşüldükten sonra ivedilikle tek görüşmede sonuçlandırılır."
			], 2, "2709 m.175/1-2’ye göre teklif TBMM üye tamsayısının en az 1/3’ü (200 MV) tarafından yazıyla yapılır; iki defa görüşülür ve her iki görüşme dahil değiştirme teklifinin kabulü üye tamsayısının 3/5 çoğunluğunun (360) gizli oyuyla mümkündür.", "2709 m.175 · 584 m.93, 94"),
			qKarma(8, 7, "İleri", "6271 sayılı Cumhurbaşkanı Seçimi Kanunu uyarınca \"yüz bin seçmen tarafından Cumhurbaşkanı adayı gösterilmesi\" sürecinde seçmenlerin aday tekliflerini verme usulüyle ilgili aşağıdakilerden hangisi doğrudur?", [
				"Seçmenler bizzat bağlı bulundukları ilçe seçim kurullarına başvurarak aday teklifinde bulunabilirler ve imzalanan teklifler belirlenen süre içinde 100.000’e ulaştığında adaylık süreci YSK tarafından kesinleştirilir.",
				"Yüz bin seçmen imzası noterlikler dışında yalnızca belediye meclisi üyelerince toplanır.",
				"Bir seçmen aynı seçim döneminde birden fazla Cumhurbaşkanı adayı için teklifte bulunabilir.",
				"Yüz bin seçmenin gösterdiği aday için hiçbir mali emanet yatırılmaz.",
				"Yüz bin seçmen tarafından gösterilen adayın kesin listesi TBMM Başkanlığınca onaylanır."
			], 0, "6271 sayılı Kanun m.8/A uyarınca seçmenler bizzat bağlı bulundukları ilçe seçim kurullarına başvurarak yalnızca bir aday için teklifte bulunabilirler; emanet yatırılır ve kesinleştirme YSK tarafından yapılır.", "2709 m.101 · 6271 m.8/A"),
			qKarma(8, 8, "İleri", "2709 sayılı Anayasanın 106. maddesi ile 6271 sayılı Kanunun 5. maddesi birlikte değerlendirildiğinde Cumhurbaşkanlığı makamının herhangi bir nedenle boşalması hâlinde yapılacak seçim ve zamanlamaya ilişkin aşağıdaki kurallardan hangisi yanlıştır?", [
				"Cumhurbaşkanlığı makamının herhangi bir nedenle boşalması hâlinde, 45 gün içinde Cumhurbaşkanı seçimi yapılır.",
				"Genel seçime bir yıl veya daha az kalmışsa Türkiye Büyük Millet Meclisi seçimi de Cumhurbaşkanı seçimi ile birlikte yenilenir.",
				"Genel seçime bir yıldan fazla kalmışsa seçilen Cumhurbaşkanı Türkiye Büyük Millet Meclisi seçim tarihine kadar görevine devam eder.",
				"TBMM genel seçimine 1 yıldan fazla süre varken boşalma üzerine seçilip kalan süreyi tamamlayan Cumhurbaşkanı açısından bu süre görev döneminden sayılır.",
				"Yeni Cumhurbaşkanı seçilinceye kadar Cumhurbaşkanı yardımcısı Cumhurbaşkanlığına vekâlet eder ve Cumhurbaşkanına ait yetkileri kullanır."
			], 3, "2709 m.106/3 son cümle uyarınca genel seçime bir yıldan fazla kalmışsa seçilen Cumhurbaşkanı TBMM seçim tarihine kadar görevine devam eder ve kalan süreyi tamamlayan Cumhurbaşkanı açısından bu süre dönemden sayılmaz.", "2709 m.106/2–4 · 6271 m.5"),
			qKarma(8, 9, "Orta", "3376 sayılı Anayasa Değişikliklerinin Halkoyuna Sunulması Hakkında Kanun kapsamında halkoylamasında kullanılan oyların rengi ve anlamı ile geçerlilik esaslarına ilişkin aşağıdakilerden hangisi doğrudur?", [
				"Oy pusulasında beyaz renk üzerinde \"Evet\" ve kahverengi renk üzerinde \"Hayır\" ibareleri yer alır; Yüksek Seçim Kurulu halkoylaması sürecini yönetir.",
				"Halkoylamasında yalnızca TBMM’de grubu bulunan partiler propaganda yapabilir; radyo ve televizyonda konuşma hakkı yoktur.",
				"Halkoylaması günü seçmenler sadece kapalı muhtarlık binalarında açık oy kullanır.",
				"Halkoylamasına katılım oranı %75’in altında kalırsa sonuç geçersiz sayılır.",
				"Halkoylaması sonucunun kesin ilanından itibaren 30 gün içinde Danıştaya iptal davası açılabilir."
			], 0, "3376 sayılı Kanun m.5 ve m.6 uyarınca oy pusulasında beyaz zemin üzerinde \"Evet\", kahverengi zemin üzerinde \"Hayır\" ibaresi bulunur; geçerli oyların yarısından fazlası \"Evet\" ise kabul edilmiş sayılır ve katılım barajı yoktur.", "2709 m.79, 175 · 3376 m.5, 6, 9"),
			qKarma(8, 10, "İleri", "6271 sayılı Cumhurbaşkanı Seçimi Kanunu uyarınca seçimlerin normal zamanında yapılması hâlinde seçim sürecinin başlangıcı ve oy verme günüyle ilgili aşağıdakilerden hangisi doğrudur?", [
				"Cumhurbaşkanı seçimi, milletvekili seçiminden mutlaka 6 ay önce ayrı bir Pazar günü yapılır.",
				"Seçimin başlangıç tarihini Cumhurbaşkanlığı İletişim Başkanlığı ilan eder.",
				"Bir önceki seçimin yapıldığı tarihten itibaren beş yılın dolmasından önceki son Pazar günü oy verilir ve bu günden geriye doğru hesaplanacak altmış günlük sürenin ilk günü seçimin başlangıç tarihidir.",
				"Oy verme işlemi her zaman Ekim ayının ilk Pazar günü yapılır.",
				"Seçim sürecinde aday listeleri kesinleştikten sonra il seçim kurullarınca yeni aday eklenebilir."
			], 2, "6271 m.3/1-2 ve 2839 m.6 uyarınca Cumhurbaşkanı seçimi ile TBMM genel seçimi 5 yılda bir aynı günde, önceki seçimin yapıldığı tarihten itibaren beş yılın dolmasından önceki son Pazar günü yapılır ve oy verme gününden geriye doğru 60 günlük sürenin ilk günü seçimin başlangıç tarihidir.", "2709 m.77, 101 · 6271 m.3 · 2839 m.6"),
			qKarma(8, 11, "İleri", "2709 sayılı Anayasanın 102. ve 103. maddeleri ile 6271 sayılı Kanunun 20. maddesi birlikte değerlendirildiğinde seçilen Cumhurbaşkanının göreve başlaması ve andiçme törenine ilişkin aşağıdakilerden hangisi doğrudur?", [
				"Cumhurbaşkanı seçilen kişinin kesinleşen seçim sonucu YSK Başkanı tarafından TBMM Genel Kuruluna sunulur ve yeni Cumhurbaşkanı TBMM önünde ant içerek görevine başlar.",
				"Cumhurbaşkanı yeminini Anayasa Mahkemesi Genel Kurulu önünde yapar ve görevine o an başlar.",
				"YSK tutanağı ilan ettikten sonra ant içme töreni yapılmasa dahi yeni Cumhurbaşkanı tüm kararnameleri imzalayabilir.",
				"Ant içme metni Cumhurbaşkanının kendi seçeceği ifadelerle her seçimde serbestçe belirlenir.",
				"Seçilen kişi TBMM üyesi ise, Cumhurbaşkanı seçilmesiyle birlikte milletvekilliği sıfatı görev süresi boyunca askıda kalmaya devam eder."
			], 0, "2709 m.101/son ve m.103 ile 6271 m.20 uyarınca Cumhurbaşkanı seçilen kişinin TBMM üyeliği sona erer; YSK’nın kesinleşen tutanağı TBMM Genel Kuruluna sunmasıyla yeni Cumhurbaşkanı TBMM önünde ant içer ve göreve başlar.", "2709 m.101/son, 103 · 6271 m.20"),
			qKarma(8, 12, "İleri", "7062 sayılı Yüksek Seçim Kurulunun Teşkilat ve Görevleri Hakkında Kanun uyarınca YSK’nın çalışma düzeni, toplanma ve karar yeter sayılarıyla ilgili aşağıdakilerden hangisi doğrudur?", [
				"Kurul yalnızca 3 üyeyle toplanabilir ve eşitlik halinde karar reddedilmiş sayılır.",
				"Kurul, 7 asıl üyenin tamamıyla (eksiklik varsa yedeklerin katılımıyla) toplanır ve katılanların salt çoğunluğuyla karar verir; oyların eşitliği hâlinde Başkanın bulunduğu taraf üstün tutulur.",
				"YSK toplantılarına TBMM Başkanı da oy hakkıyla katılır.",
				"YSK’nın siyasi parti seçim itirazlarına dair kararlarına karşı Yargıtay Ceza Genel Kuruluna başvurulabilir.",
				"YSK üyelerinin görev süresi dolmadan Cumhurbaşkanı kararnamesiyle görevden alınmaları mümkündür."
			], 1, "7062 sayılı Kanun m.9 uyarınca YSK, Başkan dahil 7 üye ile toplanır ve salt çoğunlukla karar verir; oyların eşitliği halinde Başkanın bulunduğu taraf üstün tutulur.", "2709 m.79 · 7062 m.4, 9"),
			qKarma(8, 13, "İleri", "2709 sayılı Anayasanın 175. maddesine göre TBMM’de kabul edilen bir Anayasa değişikliği kanununun Cumhurbaşkanı tarafından farklı tutumlarla karşılanması hâli düşünüldüğünde aşağıdakilerden hangisi mümkündür?", [
				"TBMM üye tamsayısının 3/5’i ile 2/3’ü arasında (360–399 oy) kabul edilen bir Anayasa değişikliği kanununu Cumhurbaşkanı TBMM’ye iade edebilir veya Resmî Gazetede yayımlayarak zorunlu halkoyuna sunabilir; ancak doğrudan onaylayıp yürürlüğe koyamaz.",
				"365 oyla kabul edilen bir Anayasa değişikliği kanununu Cumhurbaşkanı isterse halkoyuna sunmadan doğrudan onaylayıp yürürlüğe koyabilir.",
				"410 oyla kabul edilen bir Anayasa değişikliği kanunu mutlaka zorunlu halkoyuna sunulur; Cumhurbaşkanı doğrudan onaylayamaz.",
				"Cumhurbaşkanı Anayasa değişikliklerini TBMM’ye geri gönderme yetkisine sahip değildir.",
				"Cumhurbaşkanı geri gönderilen Anayasa değişikliği kanunu TBMM’de yeniden 360 oyla kabul edilirse doğrudan yürürlüğe girmek zorundadır."
			], 0, "2709 m.175/3-5’e göre 360–399 oy aralığındaki kabulde Cumhurbaşkanı ya geri gönderir ya da zorunlu halkoyuna sunar (doğrudan onaylayamaz). 400+ oy kabulünde ise dilerse onaylar, dilerse halkoyuna sunar (veya geri gönderir).", "2709 m.175 · 3376 m.2"),
			qKarma(8, 14, "İleri", "6271 sayılı Cumhurbaşkanı Seçimi Kanunu uyarınca Cumhurbaşkanı seçiminin \"finansmanı ve adaylara yapılabilecek bağışlar\" ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Adaylara yalnızca Türk vatandaşları tarafından nakdi yardım ve bağışta bulunulabilir.",
				"Yabancı devletlerden, uluslararası kuruluşlardan, tüzel kişilerden ve Türk uyrukluğunda olmayan gerçek kişilerden bağış ve yardım alınamaz.",
				"Adayların kabul edecekleri nakdi yardımların her bir kişi için üst sınırı kanunda gösterilen en yüksek Devlet memuru brüt aylığı esas alınarak belirlenir.",
				"Adayların seçim hesaplarının denetimi Yüksek Seçim Kurulu tarafından yapılır ve usulsüz/aşırı bağışlar Hazineye irat kaydedilir.",
				"Adaylara özel şirketlerin (anonim ve limited şirketlerin) sınırsız sponsorluk ve nakdi bağış yapması 6271 sayılı Kanunla serbest bırakılmıştır."
			], 4, "6271 sayılı Kanun m.14 uyarınca adaylar yabancı devletlerden, uluslararası kuruluşlardan, tüzel kişilerden ve Türk uyrukluğunda olmayan gerçek kişilerden bağış ve yardım alamazlar.", "6271 m.14"),
			qKarma(8, 15, "İleri", "2709 sayılı Anayasanın 175. maddesinin son fıkrası gereğince, TBMM tarafından halkoyuna sunulması öngörülen bir Anayasa değişikliği kanununda halkoylamasına sunulacak maddelerin oylanmasına ilişkin özel yöntem hangisidir?", [
				"Halkoylamasına sunulan her bir Anayasa maddesi mutlaka birbirinden bağımsız ayrı zarflarda oylanır; birlikte oylama yapılamaz.",
				"Hangi maddelerin birlikte veya ayrı oylanacağına YSK değil yalnızca Cumhurbaşkanı karar verir.",
				"Meclis, Anayasa değişikliği hakkındaki kanunların kabulü sırasında, bu kanunun halkoylamasına sunulması halinde Anayasanın değiştirilen hükümlerinden hangilerinin birlikte, hangilerinin ayrı ayrı oylanacağını da karara bağlayabilir.",
				"Anayasa değişiklikleri paket halinde dahi oylanamaz; en fazla 3 madde bir arada sorulabilir.",
				"Halkoylaması pusulalarının şeklini TBMM Dilekçe Komisyonu belirler."
			], 2, "2709 m.175/son uyarınca hangi hükümlerin birlikte, hangilerinin ayrı ayrı oylanacağını Meclis karara bağlar.", "2709 m.175/son · 3376 m.5"),
			qKarma(8, 16, "Orta", "2709 sayılı Anayasa ve 7062 sayılı Kanun kapsamında ilçe ve il seçim kurullarının düzenlediği seçim tutanaklarına karşı yapılan itirazlarda en son ve kesin karar mercii aşağıdakilerden hangisidir?", [
				"Yüksek Seçim Kurulu",
				"Danıştay İdari Dava Daireleri Kurulu",
				"Anayasa Mahkemesi İkinci Bölümü",
				"Yargıtay Hukuk Genel Kurulu",
				"TBMM Anayasa Komisyonu"
			], 0, "2709 m.79 ve 7062 m.6 uyarınca ilçe seçim kurulunun işlemlerine karşı il seçim kuruluna, il seçim kurulu kararlarına ve tutanaklara karşı kesin karar mercii Yüksek Seçim Kuruludur.", "2709 m.79 · 298 m.110–130 · 7062 m.6"),
			qKarma(8, 17, "İleri", "6271 sayılı Kanun m.13 ve 298 sayılı Kanun birlikte değerlendirildiğinde Cumhurbaşkanı seçiminin propaganda döneminde adayların radyo ve televizyondan yararlanma hakkına ilişkin aşağıdakilerden hangisi doğrudur?", [
				"TRT’de propaganda konuşması yalnızca ilk turdan önce yapılır, ikinci oylamada yayın hakkı verilmez.",
				"Yalnızca TBMM’de grubu bulunan partilerin adaylarına TRT’de süre tanınır; 100.000 seçmenle aday olanlara yayın hakkı verilmez.",
				"Yayın sıralaması alfabetik sıraya göre Cumhurbaşkanlığı İletişim Başkanlığınca belirlenir.",
				"Cumhurbaşkanı adayları, YSK tarafından belirlenen esaslar dahilinde Türkiye Radyo ve Televizyon Kurumu (TRT) radyo ve televizyonlarından eşit sürelerde yararlanırlar.",
				"Adaylar yabancı dillerde de TRT propaganda yayını yapabilirler."
			], 3, "6271 m.13 uyarınca Cumhurbaşkanı adayları (aday gösterme usulünden bağımsız olarak) YSK’nın belirlediği esaslar çerçevesinde ad çekmeyle saptanan sırada ve eşit sürelerde TRT üzerinden propaganda konuşması yapma hakkına sahiptirler.", "2709 m.31, 79 · 6271 m.13 · 298 m.52"),
			qKarma(8, 18, "İleri", "2709 sayılı Anayasanın 101. maddesi ile 6271 sayılı Kanun m.4 birlikte incelendiğinde, Cumhurbaşkanlığı seçiminin ikinci turundan önce birinci turda ikinci sırayı alan adayın vefatı hâlinde uygulanacak prosedür nasıl işler?", [
				"İkinci oylama birinci oylamayı takip eden ikinci Pazar günü yapılır; vefat eden adayın yerine birinci oylamada üçüncü en çok oyu almış olan aday ikame edilir ve oylama bu iki aday arasında gerçekleştirilir.",
				"İkinci tur süresiz olarak ertelenir ve 6 ay sonra baştan adaylık başvurusu alınır.",
				"Birinci turda en çok oyu alan aday hiçbir oylama yapılmaksızın doğrudan seçilmiş ilan edilir.",
				"TBMM Genel Kurulu 3/5 çoğunlukla yeni Cumhurbaşkanını kendi içinden seçer.",
				"Ölen adayın mensup olduğu parti genel başkanı doğrudan aday sayılır."
			], 0, "2709 m.101/4 ve 6271 m.4/3 uyarınca ikinci oylamaya katılmaya hak kazanan adaylardan birinin herhangi bir nedenle seçime katılmaması hâlinde boşalan adaylık birinci oylamadaki sıraya göre ikame edilir.", "2709 m.101/4 · 6271 m.4/3"),
			qKarma(8, 19, "İleri", "2709 sayılı Anayasanın 116. maddesi uyarınca Cumhurbaşkanı veya TBMM tarafından seçimlerin yenilenmesine karar verilmesi hâlinde \"seçim tarihi\" ve \"göreve devam\" bakımından aşağıdaki ifadelerden hangisi doğrudur?", [
				"Yenileme kararının alındığı anda mevcut Meclis fesholunur ve Cumhurbaşkanına 60 gün süreyle TBMM Başkanı vekâlet eder.",
				"Yenileme kararının alındığı tarihten sonraki altmışıncı günü takip eden ilk Pazar günü her iki seçim birlikte yapılır; yeni TBMM ve yeni Cumhurbaşkanı göreve başlayıncaya kadar mevcut Meclisin ve Cumhurbaşkanının yetki ve görevleri devam eder.",
				"Yenileme kararının yayımından 30 gün sonra yalnızca TBMM seçimi yapılır.",
				"Cumhurbaşkanı seçim yenileme kararını yalnızca Anayasa Mahkemesinin izniyle alabilir.",
				"TBMM’nin seçim yenileme kararı alabilmesi için üye tamsayısının salt çoğunluğu (301) yeterlidir."
			], 1, "2709 m.116/1-4 ve 6271 m.3/4 uyarınca TBMM (3/5) veya CB tarafından yenileme kararı alınırsa 60. günü takip eden ilk Pazar günü her iki seçim birlikte yapılır; yeniler göreve başlayıncaya kadar mevcut organların yetkileri sürer.", "2709 m.116 · 6271 m.3 · 2839 m.8"),
			qKarma(8, 20, "İleri", "Bir ilçede Anayasa değişikliği halkoylamasının icrası sırasında, 3376 sayılı Kanun ve 298 sayılı Kanunun ilgili hükümleri çerçevesinde oy sayım tutanağında maddi hesap hatası yapıldığı iddia edilmektedir. Bu tutanağa karşı ilçe ve il seçim kurulları nezdindeki itiraz zinciri sonucunda verilecek nihai karara karşı aşağıdaki mercilerden hangisine başvurulabilir?", [
				"YSK kararına karşı 10 gün içinde Danıştay Onuncu Dairesinde iptal davası açılır.",
				"İlçe seçim kurulu kararına karşı doğrudan İl İdare Kuruluna başvurulur.",
				"Halkoylaması itirazları TBMM Dilekçe Komisyonu tarafından kesin karara bağlanır.",
				"YSK’nın sayım tutanağı kararına karşı 30 gün içinde AYM’ye bireysel başvuru yapılır.",
				"İlçe seçim kurulu kararına karşı il seçim kuruluna, il seçim kurulu kararına karşı Yüksek Seçim Kuruluna itiraz edilir; YSK’nın verdiği karar kesin olup Anayasa Mahkemesi dahil başka hiçbir mercie başvurulamaz."
			], 4, "2709 m.79, 3376 m.9 ve 298 sayılı Kanun hükümleri uyarınca halkoylamasındaki itirazlar seçim kurulları hiyerarşisi içinde (ilçe -> il -> YSK) kesin karara bağlanır ve YSK kararlarına karşı başka hiçbir mercie başvurulamaz.", "2709 m.79 · 3376 m.9 · 298 m.110–130 · 7062 m.6")
		]
	},
	{
		id: "anayasa-karma-09",
		testNumber: 9,
		title: "Karma Test 9 · TBMM Kuruluşu, Toplanma/Tatil ve İçtüzük İşleyişi",
		articleRange: "2709 m.75–97 · 584",
		focusSummary: "Yasama yılı ve tatil/ara verme rejimleri, olağanüstü toplantı çağrısı, Başkanlık Divanı oluşumu ve oy hakkı, komisyonların 45/10 günlük inceleme süreleri, kapalı oturumlar ve TBMM İçtüzüğünün AYM denetimi.",
		durationMinutes: 25,
		questions: [
			qKarma(9, 1, "İleri", "2709 sayılı Anayasanın 93. maddesi ve 584 sayılı TBMM İçtüzüğünün 1–7. maddeleri birlikte incelendiğinde Türkiye Büyük Millet Meclisinin toplanma, tatil ve olağanüstü toplantıya çağrılma rejimine ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"TBMM her yıl Ekim ayının ilk günü kendiliğinden toplanır; yasama yılı 1 Ekim’de başlar ve 30 Eylül’de sona erer.",
				"Meclis, bir yasama yılında en çok üç ay tatil yapabilir ve aksi kararlaştırılmadıkça 1 Temmuz’da tatile girer.",
				"Ara verme veya tatil sırasında TBMM doğrudan doğruya veya Cumhurbaşkanının talebi üzerine Meclis Başkanı tarafından ya da üyelerin beşte birinin (120 MV) yazılı istemi üzerine toplantıya çağrılır.",
				"Üyelerin beşte birinin istemi üzerine Meclis Başkanı, en geç 7 gün içinde Meclisi olağanüstü toplantıya çağırmak zorundadır.",
				"Tatil veya ara verme sırasında Meclis Başkanının toplantıya çağırabilmesi için mutlaka Cumhurbaşkanının yazılı onayı şarttır."
			], 4, "2709 m.93 ve 584 m.7 uyarınca Meclis Başkanı, ara verme veya tatil sırasında doğrudan doğruya (re’sen) ya da üyelerin beşte birinin (120 MV) yazılı istemi üzerine (en geç 7 gün içinde) Meclisi toplantıya çağırır; ayrıca Cumhurbaşkanı da doğrudan doğruya Meclisi toplantıya çağırabilir. Meclis Başkanının re’sen çağrısı için Cumhurbaşkanının onayına gerek yoktur.", "2709 m.93 · 584 m.1, 4, 5, 6, 7"),
			qKarma(9, 2, "İleri", "2709 sayılı Anayasanın 94. maddesi ile 584 sayılı TBMM İçtüzüğünün 9–12. maddeleri birlikte değerlendirildiğinde TBMM Başkanlık Divanının kuruluşu, görev süresi ve Meclis Başkanı seçimine ilişkin aşağıdakilerden hangisi doğrudur?", [
				"Başkanlık Divanı 1 Başkan, 4 Başkanvekili, 7 Kâtip Üye ve 3 İdare Amirinden oluşur; bir yasama döneminde iki seçim yapılır, ilk seçilenlerin görev süresi 2 yıl, ikinci devre seçilenlerin görev süresi ise o yasama döneminin sonuna kadardır (3 yıl).",
				"TBMM Başkanı seçiminde tüm turlarda yalnızca üye tamsayısının üçte iki çoğunluğu (400) aranır.",
				"Siyasi parti grupları Meclis Başkanlığı için ortak veya grup adayı gösterebilirler.",
				"Başkanlık Divanı üyeleri komisyonlarda da görev alarak oylamalara katılabilirler.",
				"Meclis Başkanı her oylamada oyunu açıkça kullanarak eşitliği bozar."
			], 0, "2709 m.94 ve 584 m.9–12, 21, 64 uyarınca Başkanlık Divanı toplam 15 kişiden (1 Başkan, 4 Başkanvekili, 7 Kâtip üye, 3 İdare Amiri) oluşur; görev süreleri ilk devre 2 yıl, ikinci devre yasama döneminin sonuna kadardır. Parti grupları Başkanlık için aday gösteremez, Başkanlık Divanı üyeleri komisyonlarda görev alamaz ve TBMM Başkanı oy kullanamaz.", "2709 m.94 · 584 m.9–12, 21, 64"),
			qKarma(9, 3, "İleri", "584 sayılı TBMM İçtüzüğünün 10. maddesi ve 2709 sayılı Anayasanın 94. maddesi uyarınca TBMM Başkanlığı için yapılan gizli oylamanın aşamalarına ilişkin aşağıdakilerden hangisi yanlıştır?", [
				"Aday gösterme, Meclisin toplandığı günden itibaren 5 gün içinde Başkanlık Divanına bildirilir.",
				"Başkan seçimi, aday gösterme süresinin bitiminden itibaren 5 gün içinde tamamlanır.",
				"İlk iki oylamada üye tamsayısının üçte iki (400) çoğunluğu aranır.",
				"Üçüncü oylamada üye tamsayısının salt çoğunluğu (301) aranır; salt çoğunluk sağlanamazsa dördüncü oylamaya geçilir.",
				"Dördüncü oylamada seçilebilmek için yeniden üye tamsayısının üçte iki çoğunluğu aranır; sağlanamazsa TBMM seçimleri yenilenir."
			], 4, "2709 m.94/5 uyarınca üçüncü oylamada üye tamsayısının salt çoğunluğu (301) sağlanamazsa, bu oylamada en çok oy almış bulunan iki aday için dördüncü oylama yapılır ve \"dördüncü oylamada en fazla oy alan üye, Başkan seçilmiş olur.\"", "2709 m.94 · 584 m.10"),
			qKarma(9, 4, "İleri", "2709 sayılı Anayasanın 96. maddesi ve 584 sayılı TBMM İçtüzüğünün 57 ve 139–148. maddeleri birlikte incelendiğinde Genel Kurulun toplanma ve karar yeter sayıları ile gizli oylamadaki oy renklerinin anlamı hakkında aşağıdakilerden hangisi doğrudur?", [
				"TBMM toplantı yeter sayısı üye tamsayısının yarısı olan 300’dür; karar yeter sayısı ise en az 100’dür.",
				"TBMM, üye tamsayısının en az üçte biri (200) ile toplanır ve Anayasada başkaca bir hüküm yoksa toplantıya katılanların salt çoğunluğu ile karar verir; ancak karar yeter sayısı hiçbir şekilde üye tamsayısının dörtte birinin bir fazlasından (151) az olamaz. Gizli oylamada beyaz yuvarlak olumlu, yeşil çekimser, kırmızı olumsuz oy anlamına gelir.",
				"Gizli oylamada kırmızı yuvarlak kabul, beyaz ret, yeşil çekimser anlamına gelir.",
				"Toplantı yeter sayısı Genel Kurul açıldıktan sonra bir daha hiçbir aşamada yoklama konusu yapılamaz.",
				"Açık oylama yalnızca bütçe kanunu görüşmelerinde değil her türlü komisyon seçiminde de mutlak zorunludur."
			], 1, "2709 m.96 ve 584 m.57, 139, 148 uyarınca TBMM üye tamsayısının 1/3’ü (200) ile toplanır; karar yeter sayısı katılanların salt çoğunluğudur ancak hiçbir şekilde 151’den (üye tamsayısının 1/4’ünün 1 fazlası) az olamaz. Gizli oylamada beyaz = kabul, yeşil = çekimser, kırmızı = rettir.", "2709 m.96 · 584 m.57, 139, 148"),
			qKarma(9, 5, "İleri", "584 sayılı TBMM İçtüzüğünün 27, 36, 37 ve 38. maddeleri uyarınca Meclis ihtisas komisyonlarının çalışma usullerine ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Komisyonlarda toplantı yeter sayısı üye tamsayısının üçte biri (1/3), karar yeter sayısı ise toplantıya katılanların salt çoğunluğudur.",
				"Komisyonlar kendilerine havale edilen işleri havale/dağıtım tarihinden itibaren ancak 48 saat geçtikten sonra görüşebilir.",
				"Esas komisyon kendisine havale edilen kanun tekliflerini en geç 45 gün içinde, tali komisyon ise 10 gün (müracaatta en çok 10 gün ek süre) içinde sonuçlandırır.",
				"Komisyonlar kendilerine havale edilen tekliflerin ilk önce Anayasanın metin ve ruhuna aykırı olup olmadığını incelemekle yükümlüdürler.",
				"Bir kanun teklifinin komisyonda 45 gün içinde görüşülmemesi hâlinde teklif kendiliğinden hükümsüz (kadük) hale gelir ve aynı yasama döneminde yeniden verilemez."
			], 4, "584 m.37 uyarınca esas komisyon teklifi 45 gün içinde sonuçlandırmazsa teklif kadük olmaz; bu sürenin bitiminde teklifin doğrudan Genel Kurul gündemine alınmasını teklif sahipleri isteyebilirler (her hafta Salı günü bir tane olmak üzere; bir milletvekili bir yasama yılında birden fazla istemde bulunamaz).", "584 m.27, 36, 37, 38"),
			qKarma(9, 6, "İleri", "584 sayılı TBMM İçtüzüğünün 77. maddesi ile 2709 sayılı Anayasa birlikte değerlendirildiğinde bir yasama döneminin sona ermesi hâlinde Meclis gündemindeki işlerin \"kadük (hükümsüz) olması\"na ilişkin aşağıdakilerden hangisi yanlıştır?", [
				"Bir yasama döneminde sonuçlandırılamamış olan kanun teklifleri hükümsüz sayılır; ancak TBMM üyeleri bu kanun tekliflerini yenileyebilirler.",
				"Yasama dönemi başında, önceki dönemde verilmiş yazılı soru, Meclis araştırması ve genel görüşme önergeleri hükümsüz sayılır.",
				"Cumhurbaşkanınca bir daha görüşülmek üzere geri gönderilen kanunlar da yasama dönemi sonunda sonuçlanmamışsa hükümsüz sayılır.",
				"Bir yasama döneminde sonuçlandırılamamış olan yürürlükteki kanun hükmünde kararnameler hükümsüz sayılmaz ve bunlar hakkında kanun teklifleri hakkındaki hükümler uygulanır.",
				"Cumhurbaşkanınca bir daha görüşülmek üzere geri gönderilen kanunlar yasama dönemi sonunda hiçbir zaman hükümsüz sayılmaz; yeni yasama döneminde eski haliyle otomatik oylanır."
			], 4, "584 m.77/2’nin 9/10/2018 tarihli 1200 sayılı TBMM Kararıyla değişik açık hükmüne göre: \"Yasama dönemi başında, önceki dönemde verilmiş yazılı soru, Meclis araştırması, genel görüşme önergeleri ve Cumhurbaşkanınca bir daha görüşülmek üzere geri gönderilen kanunlar hükümsüz sayılır.\" Öte yandan yürürlükteki eski KHK’ler hükümsüz sayılmaz (m.77/3).", "584 m.77 (1200 S. Karar)"),
			qKarma(9, 7, "İleri", "2709 sayılı Anayasanın 97. maddesi ve 584 sayılı TBMM İçtüzüğünün 70–71. maddeleri birlikte incelendiğinde TBMM Genel Kurulunun kapalı oturumları ve tutanaklarının yayımlanmasına ilişkin aşağıdakilerden hangisi doğrudur?", [
				"Genel Kurul, bir siyasi parti grubunun yahut 20 milletvekilinin yazılı istemi üzerine işaret oyuyla kapalı oturum yapabilir; kapalı oturum tutanakları ve özetleri kapalı oturum tarihinden itibaren 10 yıl geçtikten sonra yayımlanabilir.",
				"Kapalı oturum yalnızca Cumhurbaşkanının yazılı talebiyle yapılabilir ve tutanaklar hiçbir zaman yayımlanamaz.",
				"Kapalı oturum önergesi verildikten sonra da basın mensupları ve dinleyiciler gerekçe konuşmalarını salonda dinlemeye devam ederler.",
				"Kapalı oturum tutanaklarının daha erken veya daha geç yayımlanmasına Anayasa Mahkemesi Genel Kurulu karar verir.",
				"Kapalı oturum yapılması için üye tamsayısının 2/3 (400) çoğunluğunun gizli oyu gereklidir."
			], 0, "584 m.70–71 ve 2709 m.97 uyarınca TBMM Genel Kurulu, bir siyasi parti grubunun yahut 20 milletvekilinin yazılı istemi üzerine salon boşaltılıp gerekçe dinlendikten sonra işaret oyuyla kapalı oturuma geçebilir. Kapalı oturum tutanakları ve özetleri kapalı oturum tarihinden itibaren 10 yıl geçtikten sonra yayımlanabilir (ancak Genel Kurul Danışma Kurulunun teklifi üzerine işaret oyuyla bunların daha önce veya daha sonra yayımlanmasına karar verebilir).", "2709 m.97 · 584 m.70, 71"),
			qKarma(9, 8, "İleri", "2709 sayılı Anayasanın 95. ve 148. maddeleri ile 584 sayılı TBMM İçtüzüğünün 181. maddesi birlikte değerlendirildiğinde TBMM İçtüzüğünün hukuki niteliği ve yargısal denetimi hakkında aşağıdakilerden hangisi doğrudur?", [
				"TBMM İçtüzüğü bir parlamento kararı niteliğinde olmasına karşın Anayasada açıkça sayıldığı için şekil ve esas bakımından 60 gün içinde Anayasa Mahkemesinin iptal davasına konu edilebilir.",
				"TBMM İçtüzüğü bir parlamento kararı olduğundan Anayasa Mahkemesinde iptal davasına konu edilemez.",
				"İçtüzük yalnızca itiraz (somut norm denetimi) yoluyla Anayasa Mahkemesine taşınabilir.",
				"İçtüzük değişikliği teklifleri Cumhurbaşkanı tarafından hazırlanıp Meclise sunulur ve Cumhurbaşkanının onaylamasıyla yürürlüğe girer.",
				"TBMM İçtüzüğünün şekil bakımından iptal davası yalnızca yayımından itibaren 10 gün içinde açılabilir."
			], 0, "2709 m.148 ve m.150–151 uyarınca kural olarak parlamento kararları AYM denetimine tabi değildir; ancak üç istisnadan biri TBMM İçtüzüğüdür (diğerleri dokunulmazlığın kaldırılması ve üyeliğin düşmesi). İçtüzük ve değişiklikleri Resmî Gazetede yayımından itibaren 60 gün içinde şekil ve esas bakımından iptal davasına konu edilebilir (Cumhurbaşkanı, en fazla üyeye sahip iki siyasi parti grubu veya 1/5 MV). İçtüzük değişikliği CB onayına tabi değildir (m.181).", "2709 m.95, 148, 150, 151 · 584 m.181 · 6216 m.35, 37"),
			qKarma(9, 9, "Orta", "584 sayılı TBMM İçtüzüğünün 19. maddesi uyarınca Danışma Kurulunun kuruluşu ve karar alamaması hâlinde uygulanacak usulle ilgili aşağıdakilerden hangisi doğrudur?", [
				"Danışma Kurulu, TBMM Başkanı veya görevlendireceği başkanvekili başkanlığında siyasi parti grup başkanları veya başkanvekillerinden kurulur; ilk çağrıda toplanamaz veya oybirliğiyle öneri yapamazsa Meclis Başkanı veya siyasi parti grupları istemlerini doğrudan Genel Kurula sunabilir.",
				"Danışma Kurulunda kararlar oyçokluğu ile alınır ve siyasi parti grubu bulunmayan bağımsız milletvekilleri mutlaka kurula üyedir.",
				"Danışma Kurulunun toplantıya çağrılması yalnızca Cumhurbaşkanı yardımcısının iznine bağlıdır.",
				"Danışma Kurulunda öneri reddedilirse aynı konuda Genel Kurula grup önerisi sunulamaz.",
				"Danışma Kurulu önerileri Genel Kurulda mutlaka gizli oyla karara bağlanır."
			], 0, "584 m.19 uyarınca Danışma Kurulu TBMM Başkanı (veya görevlendireceği başkanvekili) başkanlığında siyasi parti grup başkanları veya başkanvekillerinden oluşur ve oybirliğiyle karar alır. İlk çağrıda toplanamaz veya oybirliğiyle tespit/teklif yapamazsa Meclis Başkanı veya siyasi parti grupları ayrı ayrı istemlerini doğrudan Genel Kurula sunabilirler; Genel Kurul işaret oyuyla karar verir.", "584 m.19"),
			qKarma(9, 10, "İleri", "584 sayılı TBMM İçtüzüğünün 156–163. maddeleri ile Anayasa Mahkemesinin 17/10/2018 tarihli ve E:2017/162, K:2018/100 sayılı kararı birlikte incelendiğinde milletvekillerine verilen disiplin cezaları ve mali kesintilerle ilgili aşağıdakilerden hangisi yanlıştır?", [
				"Milletvekillerine verilebilecek disiplin cezaları uyarma, kınama ve Meclisten geçici olarak çıkarmadır.",
				"Uyarma cezası verme yetkisi Başkana; kınama ve geçici çıkarma cezaları ise Başkanın teklifi üzerine görüşmesiz işaret oyuyla Genel Kurula aittir.",
				"Meclisten geçici olarak çıkarma cezası en çok 3 birleşim için verilir ve bu süre içinde ilgili milletvekili Genel Kurul, komisyon, Başkanlık Divanı ve Danışma Kurulu çalışmalarına katılamaz.",
				"Kınama cezasına çarptırılan milletvekilinin bir aylık ödenek ve yolluğunun üçte biri kesilir.",
				"Meclisten geçici olarak çıkarma cezası alan milletvekilinin bir aylık ödenek ve yolluğunun tamamı her durumda kesin olarak kesilir ve kürsüden açıkça af dilese dahi izleyen birleşimlere katılamaz."
			], 4, "584 m.162–163 uyarınca geçici olarak Meclisten çıkarma cezasına çarptırılan milletvekilinin bir aylık ödenek ve yolluğunun \"üçte ikisi\" kesilir (tamamı değil! Ayrıca AYM E:2017/162 K:2018/100 kararıyla idari yapıya aykırı tanımlamalar yapma fiili yönünden ödenek kesintisini iptal etmiştir). Üstelik geçici çıkarma cezasına uğrayan milletvekili izin alıp kürsüden açıkça af dilerse izleyen birleşimden itibaren Meclise girme hakkını kazanır (m.163/4).", "584 m.156–163 (AYM 2018/100)"),
			qKarma(9, 11, "İleri", "584 sayılı TBMM İçtüzüğünün 3. maddesi ve 2709 sayılı Anayasa m.81 ile m.106 birlikte değerlendirildiğinde TBMM’nin seçim sonrası ilk toplantısı ve andiçme usulüne ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"TBMM Genel Kurulu, milletvekili genel seçimi kesin sonuçlarının YSK tarafından ilanını takip eden üçüncü gün saat 14.00’te çağrısız olarak toplanır.",
				"Yasama döneminin birinci birleşiminin ilk oturumundan başlayarak Başkan seçilinceye kadar en yaşlı milletvekili Geçici Başkanlık görevini, en genç altı milletvekili de geçici Kâtip Üyelik görevini yapar.",
				"Andiçmekten imtina eden milletvekilleri, milletvekili sıfatından kaynaklanan haklardan yararlanamazlar.",
				"Cumhurbaşkanı yardımcıları ve bakanlar da atandıkları tarihten sonra yapılan ilk birleşimde TBMM önünde ant içerler.",
				"Ara seçimde milletvekili seçilenlerin ant içmelerine gerek olmaksızın doğrudan Genel Kurulda oy kullanma hakları başlar."
			], 4, "584 m.3/4 uyarınca \"Andiçme töreninde bulunmayan milletvekilleri veya ara seçimde milletvekili seçilenler, katıldıkları ilk birleşimin başında andiçerler.\" Andiçmekten imtina eden milletvekilleri milletvekili sıfatından kaynaklanan haklardan yararlanamazlar.", "2709 m.81, 106 · 584 m.3, 8"),
			qKarma(9, 12, "İleri", "584 sayılı TBMM İçtüzüğünün 11. ve 12. maddeleri uyarınca Başkanlık Divanındaki görev dağılımı ve boşalma hâlinde uygulanacak esaslara ilişkin aşağıdakilerden hangisi doğrudur?", [
				"Başkanvekilliklerinden ikisi TBMM üye tamsayısının salt çoğunluğuna sahip siyasi parti grubuna ait olmak üzere parti gruplarının oranına göre dağıtılır; mensup olduğu siyasi parti ile üyelik bağı sona eren veya grup kurma hakkını kaybeden partiye mensup üyenin Başkanlık Divanındaki görevi kendiliğinden sona erer.",
				"TBMM Başkanlığında boşalma hâlinde yeni Başkan seçilinceye kadar Cumhurbaşkanı yardımcısı Geçici Meclis Başkanlığı görevini yürütür.",
				"Bir siyasi parti grubu kurma hakkını kaybeden partiye mensup kâtip üyenin Divan üyeliği yasama döneminin sonuna kadar devam eder.",
				"Meclis Başkanvekilleri yalnızca kendi partilerine mensup milletvekillerinin konuşacağı birleşimleri yönetir.",
				"Başkanlık Divanı toplantılarında üye tamsayısının üçte biri ile karar alınabilir."
			], 0, "584 m.11–13 uyarınca Başkanlıkta boşalma halinde en yaşlı Başkanvekili Geçici Başkanlık yapar; mensup olduğu partiyle üyelik bağı sona eren veya grup kurma hakkını kaybeden parti mensubu üyenin Başkanlık Divanındaki (ve komisyondaki) görevi kendiliğinden sona erer. Başkanlık Divanının toplantı yeter sayısı üye tamsayısının, karar yeter sayısı ise hazır bulunanların salt çoğunluğudur.", "584 m.11, 12, 13, 22"),
			qKarma(9, 13, "İleri", "2709 sayılı Anayasa ve 584 sayılı TBMM İçtüzüğünün 183. maddesi birlikte incelendiğinde İçtüzükte yer alan sürelerin \"tatil ve ara verme sırasında\" işlemesi bakımından aşağıdaki kuraldan hangisi doğrudur?", [
				"İçtüzükte gösterilen süreler, aksi Anayasa, kanun veya İçtüzükte belirtilmedikçe tatil ve ara verme sırasında işlemez.",
				"İçtüzükte öngörülen bütün süreler (yazılı soru, komisyon inceleme vb.) tatil ve ara verme dönemlerinde de kesintisiz işlemeye devam eder.",
				"Cumhurbaşkanının 15 günlük kanunları yayımlama/geri gönderme süresi Meclis tatildeyken durur.",
				"TBMM’de yazılı soru önergesinin 15 günlük cevaplama süresi tatilde de işlemeye devam eder ve sürenin tatilde dolması hâlinde ihlal ilan edilir.",
				"Yüce Divana sevk kararının 7 gün içinde AYM’ye gönderilme süresi tatil nedeniyle otomatik olarak 3 ay uzar."
			], 0, "584 m.183’e göre \"Bu İçtüzükte gösterilen süreler, aksi Anayasa, kanun veya İçtüzükte belirtilmedikçe, tatil ve araverme sırasında işlemez.\" Örneğin m.99’da da yazılı soruların tatil ve ara vermede havale edilse bile 15 günlük cevap süresinin tatil ve ara vermeden sonra başlayacağı açıkça yazılıdır. Buna karşılık Anayasa m.89’daki Cumhurbaşkanının 15 günlük süresi Anayasa süresidir, Meclis tatilinden etkilenmez.", "2709 m.89 · 584 m.99, 183"),
			qKarma(9, 14, "İleri", "584 sayılı TBMM İçtüzüğünün 142. maddesi (1200 sayılı Karar değişikliği dahil) uyarınca aşağıdaki kanun tekliflerinden hangisinin Genel Kurulda oylanmasında \"açık oylama\" yapılması zorunlu değildir?", [
				"Anayasanın 175. maddesi kapsamındaki Anayasa değişikliği tekliflerinin oylanması",
				"Merkezî yönetim bütçe kanun teklifleri ve kesinhesap kanun teklifleri",
				"Vergi, resim ve harçlar konulmasına, kaldırılmasına, eksiltilmesine veya artırılmasına dair kanun tekliflerinin tümü",
				"Milletlerarası antlaşmaların onaylanmasının uygun bulunmasına dair kanun tekliflerinin tümü",
				"Uzun vadeli kalkınma planının tümünün oylanması"
			], 0, "584 m.142 uyarınca bütçe, ek ödenek, ödenek aktarma, geçici bütçe, vergi-resim-harç teklifleri, kesin hesap, milletlerarası antlaşmaların uygun bulunması teklifleri ve uzun vadeli kalkınma planının tümünün oylanması açık oylama ile yapılır. Anayasa değişiklikleri ise 2709 m.175 gereği mutlaka \"gizli oylama\" ile oylanır!", "2709 m.175 · 584 m.94, 142, 147"),
			qKarma(9, 15, "İleri", "584 sayılı TBMM İçtüzüğünün 164–170. maddeleri çerçevesinde TBMM binasında kolluk yetkisi ve Meclis içi düzenin sağlanmasına ilişkin aşağıdakilerden hangisi yanlıştır?", [
				"TBMM Başkanı, Meclise ait bina, bahçe ve arsaların iç ve dış güvenliğiyle ilgili tertip ve tedbirleri almakla yükümlüdür ve güvenlik için tahsis edilen kuvvet ancak Başkanın emri altındadır.",
				"TBMM bina, bahçe, arsa ve eklerine emniyet görevlileri ve Başkanın istemiyle çağrılan güvenlik kuvvetleri dışında silahla girmek yasaktır.",
				"TBMM bina, bahçe ve arsaları içinde milletvekili olmayan bir kimse savcılığın kendiliğinden kovuşturma açabileceği bir suç işlerse sanık hemen savcılığa teslim edilir.",
				"Dinleyiciler görüşmelerde kabul veya ret yönünde alkış veya sözle düşüncelerini ortaya koyarlarsa görevliler tarafından hemen dışarı çıkarılırlar.",
				"TBMM İçtüzüğüne göre milletvekillerinden biri Meclis binası içinde suç işlediğinde doğrudan Meclis İdare Amirinin kararıyla tutuklanarak cezaevine gönderilir."
			], 4, "584 m.170/son uyarınca Türkiye Büyük Millet Meclisi üyelerinin Meclis içinde suç işlemeleri halinde Anayasanın 83. maddesindeki (yasama dokunulmazlığı/sorumsuzluğu) hükümlere göre işlem yapılır; İdare Amirinin tutuklama yetkisi yoktur.", "2709 m.83 · 584 m.164, 165, 169, 170"),
			qKarma(9, 16, "Orta", "584 sayılı TBMM İçtüzüğünün 54. maddesi uyarınca resmî tatile rastlamadığı takdirde Türkiye Büyük Millet Meclisi Genel Kurulunun olağan çalışma gün ve saatleri aşağıdakilerden hangisidir?", [
				"Salı günü saat 15.00’ten 21.00’e, Çarşamba ve Perşembe günleri saat 14.00’ten 21.00’e kadar",
				"Pazartesi, Salı ve Cuma günleri saat 09.00’dan 17.00’ye kadar",
				"Salı ve Cuma günleri saat 10.00’dan 18.00’e kadar",
				"Yalnızca Çarşamba ve Perşembe günleri saat 13.00’ten 20.00’ye kadar",
				"Haftanın yedi günü kesintisiz 14.00’ten 22.00’ye kadar"
			], 0, "584 m.54 uyarınca resmî tatile rastlamadığı takdirde TBMM Genel Kurulu Salı günü saat 15.00’ten 21.00’e, Çarşamba ve Perşembe günleri saat 14.00’ten 21.00’e kadar toplanır (Danışma Kurulunun teklifi üzerine Genel Kurulca değiştirilebilir).", "584 m.54"),
			qKarma(9, 17, "İleri", "584 sayılı TBMM İçtüzüğünün 143. ve 147. maddeleri birlikte incelendiğinde açık ve gizli oylama istemlerinin Genel Kurulda işleme konulma şartlarıyla ilgili aşağıdakilerden hangisi yanlıştır?", [
				"Anayasa, kanunlar ve İçtüzük gereğince işaret oyuna yahut gizli oya başvurulması zorunlu olmayan hallerde açık oylama yapılması en az 20 milletvekilinin yazılı istemine bağlıdır.",
				"Açık oylama isteminde bulunan en az 20 milletvekilinden biri oy kullanmazsa yapılan oylama işaret oyu niteliğinde işlem görür.",
				"Anayasa veya kanun gereğince açık oylamanın zorunlu bulunduğu hâllerde (örneğin bütçe kanunu veya antlaşma onay kanunu) dahi 20 milletvekili önerge verirse gizli oylama yapılır.",
				"Gizli oylama yapılabilmesinin yasak olmadığı diğer hallerde 20 milletvekilinin önergesi üzerine Genel Kurul görüşmesiz işaret oyuyla gizli oylama kararı alabilir.",
				"Açık oylama önergesi oylamaya geçilmeden önce Başkanlığa verilmiş olmalıdır."
			], 2, "584 m.147/1 uyarınca \"Anayasa veya kanun gereğince açık oylamanın zorunlu bulunduğu hallerde veya İçtüzüğün işaret oyuyle hallinin zorunlu olduğunu belirttiği konularda yahut açık oylamanın İçtüzük uyarınca istem üzerine yapıldığı hallerde, gizli oylama yapılmaz.\"", "584 m.142, 143, 147"),
			qKarma(9, 18, "İleri", "584 sayılı TBMM İçtüzüğünün 52. ve 62. maddeleri (1200 sayılı Karar değişikliği dahil) birlikte değerlendirildiğinde komisyon raporlarının Genel Kurulda bekletilme süresi ve yürütmenin Genel Kuruldaki temsili hakkında aşağıdakilerden hangisi doğrudur?", [
				"Genel Kurula sevk edilen bir komisyon raporu aksine karar alınmadıkça dağıtımından itibaren 48 saat geçmeden görüşülemez; Cumhurbaşkanı yardımcıları ve bakanlar bütçe/kesinhesap görüşmelerine ve Anayasa m.119 (OHAL) hâllerinde Meclis Başkanının daveti üzerine bilgilendirme yapmak için Genel Kurula katılabilirler.",
				"Komisyon raporları Genel Kurula dağıtıldığı dakika derhal görüşülür; 48 saat bekleme kuralı yoktur.",
				"2018 İçtüzük değişikliğinden sonra Cumhurbaşkanı yardımcıları ve bakanların bütçe görüşmelerinde dahi Genel Kurul oturumlarına katılması tamamen yasaklanmıştır.",
				"Sayıştay Başkanı hiçbir koşulda Genel Kurulda açıklama yapamaz.",
				"Genel Kurulda komisyon raporunun bekletilme süresinin kısaltılmasına yalnızca Danışma Kurulunun tek taraflı emriyle karar verilir."
			], 0, "584 m.52 uyarınca Genel Kurula sevk edilen komisyon raporu aksine karar alınmadıkça dağıtımından itibaren 48 saat geçmeden görüşülemez. m.62 uyarınca Yürütme adına Cumhurbaşkanı yardımcıları ve bakanlar bütçe sunuşuna, bütçe ve kesinhesap görüşmelerine katılabilir, ayrıca OHAL’de Meclis Başkanının daveti üzerine bilgilendirme amacıyla Genel Kurulda bulunabilirler; Sayıştay Başkanı da gerektiğinde açıklama yapabilir.", "584 m.52, 62"),
			qKarma(9, 19, "İleri", "584 sayılı TBMM İçtüzüğünün 6. maddesi ile 2709 sayılı Anayasa m.93 birlikte değerlendirildiğinde TBMM’nin \"ara verme\" kararıyla ilgili aşağıdakilerden hangisi doğrudur?", [
				"Ara verme, TBMM’nin 15 günü geçmemek üzere çalışmalarını ertelemesidir ve Danışma Kurulunun görüşü alındıktan sonra Genel Kurulca oylanması suretiyle karar verilir.",
				"Ara verme süresi her yasama yılında en fazla 3 aydır.",
				"Ara verme kararı ancak Cumhurbaşkanı kararnamesiyle alınabilir.",
				"Ara verme sırasında TBMM hiçbir nedenle olağanüstü toplantıya çağrılamaz.",
				"Ara verme kararları her zaman 360 (3/5) oyla alınır."
			], 0, "2709 m.93/2 ve 584 m.6 uyarınca ara verme, TBMM’nin 15 günü geçmemek üzere çalışmalarını ertelemesidir; Danışma Kurulunun görüşü alındıktan sonra Genel Kurulun salt çoğunlukla (işaret oyuyla) oylamasıyla karar verilir. Ara verme sırasında da m.93/3 ve İçtüzük m.7 uyarınca olağanüstü toplantı çağrısı yapılabilir.", "2709 m.93 · 584 m.5, 6, 7"),
			qKarma(9, 20, "İleri", "TBMM Başkanlık Divanının kendi inisiyatifiyle bir milletvekilinin yasama dokunulmazlığına dair dosyayı ele alma veya Meclis bünyesindeki malî harcamaları denetleme mekanizmaları 584 sayılı İçtüzük çerçevesinde incelendiğinde aşağıdakilerden hangisi doğrudur?", [
				"TBMM bütçesi İdare Amirleri tarafından hazırlanıp Başkanlığa sunulur, Başkanlık Divanınca son şeklini alır; harcamaların vize ve denetimini ise TBMM Hesaplarını İnceleme Komisyonu yürütür.",
				"TBMM’nin iç harcamalarını vize etme görevi münhasıran Hazine ve Maliye Bakanlığı müfettişlerine aittir.",
				"TBMM Başkanlık Divanı üyeleri, Hesapları İnceleme Komisyonunda da eşzamanlı üye olarak görev yapabilir.",
				"TBMM’nin geçen yıl bütçesinin kesinhesabı Genel Kurulda gizli oyla reddedilirse İçişleri Bakanı görevden düşer.",
				"İdare Amirleri yalnızca yabancı diplomatların ağırlanmasından sorumlu olup bütçe ve kolluk işlerinde yetkileri yoktur."
			], 0, "584 m.17 ve m.176–180 uyarınca TBMM bütçesi İdare Amirlerince hazırlanıp Başkanlığa sunulur, Başkanlık Divanınca son şeklini alır. Harcama öncesi vize ve yılda en az 6 defa saymanlık denetimi TBMM Hesaplarını İnceleme Komisyonu tarafından yapılır (m.177–178). Başkanlık Divanı üyeleri komisyonlarda görev alamaz (m.21).", "584 m.17, 21, 176–180")
		]
	},
	{
		id: "anayasa-karma-10",
		testNumber: 10,
		title: "Karma Test 10 · Milletvekilliği Statüsü, Yasama Sorumsuzluğu/Dokunulmazlığı ve Üyeliğin Düşmesi",
		articleRange: "2709 m.80–85 · 3069 · 584 · 6216",
		focusSummary: "Milletin temsili ve andiçme, 3069 sayılı Kanun kapsamında bağdaşmayan işler, yasama sorumsuzluğu ile dokunulmazlığının farkları, 584 m.131–138 usulü ve AYM’ye 7 günde iptal başvurusu.",
		durationMinutes: 25,
		questions: [
			qKarma(10, 1, "İleri", "2709 sayılı Anayasanın 83. maddesi ve 584 sayılı TBMM İçtüzüğünün 131–134. maddeleri birlikte incelendiğinde \"yasama sorumsuzluğu\" (mutlak dokunulmazlık) ile \"yasama dokunulmazlığı\" (nispi dokunulmazlık) arasındaki farklara ilişkin aşağıdaki yargılardan hangisi yanlıştır?", [
				"Yasama sorumsuzluğu Meclis çalışmalarındaki oy, söz ve düşünceleri kapsar ve sürekli (ömür boyu) olup Meclis kararıyla dahi kaldırılamaz; ancak ceza sorumluluğundan korurken haksız fiilden doğan hukuk (tazminat) davalarına mutlak engel olmaz mı değil — AYM/Yargıtay ayrımında yasama sorumsuzluğu hem ceza hem tazminat sorumluluğundan muafiyet sağlar, fakat bu fıkranın aksine yasama dokunulmazlığı yalnız ceza soruşturma/kovuşturmalarına yöneliktir ve hukuk davalarını kapsamaz.",
				"Seçimden önce veya sonra suç işlediği ileri sürülen bir milletvekili, Meclisin kararı olmadıkça tutulamaz, sorguya çekilemez, tutuklanamaz ve yargılanamaz.",
				"Ağır cezayı gerektiren suçüstü hâli ile seçimden önce soruşturmasına başlanılmış olmak kaydıyla Anayasanın 14. maddesindeki durumlar yasama dokunulmazlığı kapsamı dışındadır.",
				"Milletvekilinin dokunulmazlığının kaldırılmasını bizzat kendisinin istemesi, Meclis kararı olmaksızın dokunulmazlığın kalkması için yeterlidir.",
				"Yasama dokunulmazlığına sahip bir milletvekili hakkında verilen ve seçimden önce veya sonra verilmiş bir ceza hükmünün yerine getirilmesi üyelik sıfatının sona ermesine bırakılır ve üyelik süresince zamanaşımı işlemez."
			], 3, "584 m.134/son açık hükmü uyarınca \"Dokunulmazlığının kaldırılmasını üyenin bizzat istemesi yeterli değildir.\" Dokunulmazlığın kaldırılmasına mutlaka Karma Komisyon süreci sonunda TBMM Genel Kurulu karar vermelidir. Ayrıca yasama sorumsuzluğu m.83/1 gereği ceza ve tazminat sorumluluğundan sürekli korur (Meclis kararıyla dahi kaldırılamaz; yalnız kürsü dışı tekrarı Meclisçe yasaklanmamışsa kapsamdadır); yasama dokunulmazlığı ise geçicidir, hukuk davalarını kapsamaz ve Meclis kararıyla kaldırılabilir.", "2709 m.83 · 584 m.131–134"),
			qKarma(10, 2, "İleri", "2709 sayılı Anayasanın 85. maddesi, 584 sayılı TBMM İçtüzüğünün 135–138. maddeleri ve 6216 sayılı Kanunun 53. maddesi birlikte değerlendirildiğinde milletvekilliğinin düşmesi veya dokunulmazlığın kaldırılması kararlarının yargısal denetimine ilişkin aşağıdakilerden hangisi yanlıştır?", [
				"Yasama dokunulmazlığının kaldırılmasına veya milletvekilliğinin 84/1, 84/3 veya 84/4 fıkralarına göre düşmesine karar verilmesi hâlinde, karar tarihinden başlayarak 7 gün içinde ilgili milletvekili veya başka bir milletvekili Anayasa Mahkemesine iptal istemiyle başvurabilir.",
				"Anayasa Mahkemesi bu iptal istemini 15 gün içinde kesin karara bağlar.",
				"İstifa eden milletvekilinin istifa yazısının gerçekliği Başkanlık Divanınca 7 gün içinde incelenip tespit edildikten sonra üyeliğinin düşmesine Genel Kurulca görüşmesiz karar verilir.",
				"Milletvekilliğine seçilmeye engel bir suçtan dolayı kesin hüküm giyen milletvekilinin üyeliği, Genel Kurulda gizli oyla yapılacak oylamada üye tamsayısının salt çoğunluğu (301) sağlandığı takdirde düşer.",
				"Devamsızlık (1 ayda izinsiz/özürsüz toplam 5 birleşim günü katılmama) nedeniyle üyeliğin düşmesi kararı TBMM Genel Kurulunca üye tamsayısının salt çoğunluğu (301) ile alınır."
			], 3, "2709 m.84/2 ve 584 m.136/2 uyarınca kesin hüküm giyme veya kısıtlanma hâlinde milletvekilliğinin düşmesi için oylama yapılmaz; \"kesinleşmiş mahkeme kararının Genel Kurulun bilgisine sunulmasıyla\" üyelik sıfatı kendiliğinden sona erer (ve bu halde AYM’ye m.85 iptal başvurusu yolu da yoktur; m.85 yalnız m.83 dokunulmazlık kaldırma ile m.84/1, 3, 4 hâllerine karşı açılabilir!).", "2709 m.84, 85 · 584 m.135–138 · 6216 m.53"),
			qKarma(10, 3, "İleri", "2709 sayılı Anayasanın 82. maddesi ile 3069 sayılı Türkiye Büyük Millet Meclisi Üyeliği ile Bağdaşmayan İşler Hakkında Kanun birlikte değerlendirildiğinde bir milletvekilinin görev ve yasaklarına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"TBMM üyeleri, Devlet ve diğer kamu tüzelkişilerinde ve bunlara bağlı kuruluşlarda; Devletin veya diğer kamu tüzelkişilerinin doğrudan doğruya ya da dolaylı olarak katıldığı teşebbüs ve ortaklıklarda yönetim ve denetim kurulu üyesi olamazlar.",
				"Milletvekilleri, yürütme organının teklif, inha, atama veya onamasına bağlı resmî veya özel herhangi bir işle görevlendirilemezler.",
				"Bir milletvekili, yürütemeyeceği bir görevi sürdürmekte ısrar ederse durumu Başkanlık Divanınca incelenerek Karma Komisyona gönderilir ve Genel Kurulda gizli oyla üyeliğin düşmesine karar verilebilir.",
				"Bir milletvekili belli bir konuda ve 6 ayı aşmamak üzere Cumhurbaşkanı tarafından geçici olarak dahi görevlendirilirse üyeliği derhal ve otomatik olarak sona erer.",
				"Cumhurbaşkanı yardımcısı veya bakan olarak atanan milletvekillerinin TBMM üyeliği sona erer."
			], 3, "2709 m.82/2 ve 3069 sayılı Kanun m.4 uyarınca bir milletvekilinin belli bir konuda ve 6 ayı aşmamak üzere Cumhurbaşkanınca (eskiden Bakanlar Kurulu) verilecek geçici bir görevi kabul etmesi, ancak \"Türkiye Büyük Millet Meclisinin kararına\" bağlıdır! Yani Meclis kararıyla 6 ayı geçmemek üzere geçici görev kabul edilebilir, bu durumda üyeliği düşmez. Ayrıca m.106/4 gereği CB yardımcısı veya bakan olarak atanan milletvekillerinin üyeliği sona erer.", "2709 m.82, 84/3, 106/4 · 3069 m.2, 4 · 584 m.137"),
			qKarma(10, 4, "İleri", "584 sayılı TBMM İçtüzüğünün 131–133. maddeleri uyarınca bir milletvekilinin yasama dokunulmazlığının kaldırılması istemiyle Meclis Başkanlığına gelen fezlekenin incelenme aşamalarına ilişkin aşağıdakilerden hangisi yanlıştır?", [
				"Fezleke Başkanlıkça Anayasa ve Adalet komisyonları üyelerinden kurulu Karma Komisyona havale edilir.",
				"Karma Komisyon başkanı, dosyayı incelemek üzere ad çekme suretiyle 5 üyeli bir Hazırlık Komisyonu teşkil eder.",
				"Hazırlık Komisyonu bütün kâğıtları inceler, gerekirse ilgili milletvekilini dinler; ancak tanık dinleyemez ve raporunu göreve başlamasından itibaren en geç 1 ayda verir.",
				"Karma Komisyon raporu kovuşturmanın dönem sonuna bırakılması (ertelenmesi) yönünde ise Genel Kurulda okunur ve 10 gün içinde yazılı itiraz edilmezse kesinleşir.",
				"Karma Komisyon kovuşturmanın ertelenmesine karar verip bu karar kesinleşmiş olsa dahi, milletvekili bir sonraki seçimde yeniden milletvekili seçilirse ertelenen kovuşturma otomatik olarak başlar."
			], 4, "584 m.133/son uyarınca \"Kovuşturma ertelenmiş ve bu karar Genel Kurulca kaldırılmamış ise, dönem yenilenmiş olsa bile milletvekilliği sıfatı devam ettiği sürece ilgili hakkında kovuşturma yapılamaz.\" (Yani yeniden seçilen milletvekilinin dokunulmazlığı kesintisiz devam ettiği için erteleme de sürer).", "2709 m.83 · 584 m.131, 132, 133"),
			qKarma(10, 5, "İleri", "2709 sayılı Anayasanın 106. maddesinin dördüncü fıkrası ve 584 sayılı TBMM İçtüzüğünün 131–134. maddeleri birlikte incelendiğinde, TBMM dışından veya içinden atanan \"Cumhurbaşkanı yardımcıları ve bakanların\" dokunulmazlık rejimi hakkında aşağıdakilerden hangisi doğrudur?", [
				"Cumhurbaşkanı yardımcıları ve bakanlar, görevleriyle ilgili olmayan suçlarda yasama dokunulmazlığına ilişkin hükümlerden yararlanırlar; dokunulmazlıklarının kaldırılması istemleri de Anayasa ve Adalet komisyonları üyelerinden kurulu Karma Komisyona havale edilir.",
				"Cumhurbaşkanı yardımcıları ve bakanların hiçbir suç bakımından dokunulmazlıkları yoktur; Cumhuriyet savcısı her zaman doğrudan dava açabilir.",
				"Cumhurbaşkanı yardımcısı veya bakanın görevle ilgili olmayan bir suçu nedeniyle dokunulmazlığının kaldırılmasına yalnızca Cumhurbaşkanı tek başına karar verir.",
				"Cumhurbaşkanı yardımcıları yasama sorumsuzluğundan da ömür boyu yararlanırlar, ancak Meclis soruşturmasına tabi tutulamazlar.",
				"Bakan atanan bir milletvekili bakanlığı süresince Meclis Genel Kurulundaki oylamalara milletvekili sıfatıyla katılmaya devam eder."
			], 0, "2709 m.106/10 (\"Cumhurbaşkanı yardımcıları ve bakanlar, görevleriyle ilgili olmayan suçlarda yasama dokunulmazlığına ilişkin hükümlerden yararlanır\") ve 584 m.131 (9/10/2018-1200 S.Karar değişikliği) uyarınca görevleriyle ilgili olmayan suçlarda dokunulmazlığın kaldırılması istemi TBMM Anayasa-Adalet Karma Komisyonuna havale edilir. Görevle ilgili suçlarda ise m.106/5–9 gereği Meclis soruşturması / Yüce Divan usulü uygulanır.", "2709 m.83, 106/4, 106/10 · 584 m.131–135"),
			qKarma(10, 6, "İleri", "584 sayılı TBMM İçtüzüğünün 137. ve 138. maddeleri uyarınca milletvekilliği ile bağdaşmayan görevde ısrar veya devamsızlık nedeniyle üyeliğin düşürülmesi sürecindeki ortak ve farklı kurallara ilişkin aşağıdakilerden hangisi yanlıştır?", [
				"Her iki halde de ilk tespiti Başkanlık Divanı yapar ve konuyu Anayasa ve Adalet Komisyonları üyelerinden kurulu Karma Komisyona gönderir.",
				"Her iki halde de ilgili milletvekili isterse Karma Komisyonda ve Genel Kurulda kendisini savunur veya bir üyeye savundurur; son söz her halde savunmanındır.",
				"Her iki halde de Genel Kuruldaki oylama, Karma Komisyon raporu üzerindeki görüşmelerin tamamlanmasından itibaren 24 saat geçmeden yapılamaz.",
				"Bağdaşmayan görevde ısrarda Genel Kurul gizli oyla karar verirken, devamsızlıkta üyeliğin düşmesi için üye tamsayısının salt çoğunluğu (301) aranır.",
				"Her iki halde de Genel Kurulca verilen düşme kararına karşı yalnızca Cumhurbaşkanı Anayasa Mahkemesine başvurabilir; ilgili milletvekilinin başvuru hakkı yoktur."
			], 4, "2709 m.85 uyarınca 84. maddenin birinci, üçüncü veya dördüncü fıkralarına göre milletvekilliğinin düşmesine karar verilmesi hâlinde, karar tarihinden başlayarak 7 gün içinde \"ilgili milletvekili veya diğer bir milletvekili\", kararın Anayasaya, kanuna veya İçtüzüğe aykırılığı iddiasıyla iptali için Anayasa Mahkemesine başvurabilir (Cumhurbaşkanının değil milletvekillerinin hakkıdır!).", "2709 m.84, 85 · 584 m.137, 138"),
			qKarma(10, 7, "İleri", "2709 sayılı Anayasanın 80. ve 81. maddeleri birlikte değerlendirildiğinde \"milletin temsili\" ilkesi ve \"andıçme\" kurumunun sonuçlarına ilişkin aşağıdaki yargılardan hangisi doğrudur?", [
				"TBMM üyeleri, seçildikleri bölgeyi veya kendilerini seçenleri değil bütün Milleti temsil ederler ve bu nedenle emredici vekâlet yasağı geçerlidir; seçim öncesi partisine boş istifa dilekçesi veya taahhütname verilmesi hukuken geçersizdir.",
				"Bir milletvekili yalnızca kendisini seçen ilin seçmenlerinin yazılı talimatlarına uymak zorundadır.",
				"Siyasi parti grubunun Genel Kurulda alacağı grup kararına aykırı oy kullanan milletvekilinin milletvekilliği YSK tarafından düşürülür.",
				"Seçildikten sonra partisinden istifa eden milletvekilinin milletvekilliği Anayasa m.84 gereği kendiliğinden sona erer.",
				"Milletvekili seçilen kişi yemin etmese dahi milletvekilliği özlük ve yasama haklarının tümünden ilk gün yararlanır."
			], 0, "2709 m.80’e göre TBMM üyeleri seçildikleri bölgeyi veya kendilerini seçenleri değil bütün Milleti temsil ederler (emredici vekâlet yasağı); dolayısıyla seçmenlerin/partilerin hukuken bağlayıcı oy talimatı veya milletvekilini geri çağırma yetkisi yoktur. Parti değiştirmek veya partiden istifa etmek de milletvekilliğini düşürmez.", "2709 m.80, 81, 84 · 584 m.3"),
			qKarma(10, 8, "İleri", "2709 sayılı Anayasanın 83. maddesinin birinci fıkrası uyarınca bir milletvekilinin TBMM Genel Kurulu kürsüsünde yaptığı konuşmayı sonradan Meclis dışındaki bir açık hava mitinginde aynen tekrarlaması hakkında aşağıdaki hükümlerden hangisi doğrudur?", [
				"Meclis Başkanı veya Başkanlık Divanının önerisi üzerine Genel Kurul bu konuşmanın Meclis dışında tekrarlanıp açıktan açığa yayımlanmamasını kararlaştırmadıkça, milletvekilinin Meclisteki söz ve düşüncelerini dışarıda tekrarlaması ve açığa vurması da yasama sorumsuzluğu kapsamındadır.",
				"Meclis dışında söylenen hiçbir söz hiçbir durumda yasama sorumsuzluğu kapsamında koruma göremez.",
				"Meclisteki konuşmanın dışarıda tekrarlanmasının yasaklanması kararı Yargıtay Ceza Genel Kurulunca verilir.",
				"Sorumsuzluk kapsamında olmayan suçlamalarda dahi milletvekili ömür boyu dokunulmazlığa sahiptir.",
				"Genel Kurulun aldığı tekrarlamama yasağı kararı, milletvekilinin Meclis içindeki konuşmasını da sonradan suç hâline getirir."
			], 0, "2709 m.83/1 ikinci cümle: \"Bunları Meclis dışında tekrarlamak ve açığa vurmaktan dolayı da sorumlu tutulamazlar, meğerki o oturumdaki Başkanlık Divanının teklifi üzerine Meclisçe başka bir karar alınmış olsun.\" Yani Başkanlık Divanının teklifi üzerine Meclisçe aksi karar alınmadıkça dışarıda tekrar ve yayma da mutlak sorumsuzluk içindedir.", "2709 m.83/1"),
			qKarma(10, 9, "Orta", "2709 sayılı Anayasanın 86. maddesi ve 3671 sayılı TBMM Üyelerinin Ödenek, Yolluk ve Emekliliklerine Dair Kanun birlikte incelendiğinde milletvekillerinin mali haklarına ilişkin aşağıdakilerden hangisi doğrudur?", [
				"TBMM üyelerinin ödenek, yolluk ve emeklilik işlemleri kanunla düzenlenir; ödeneğin aylık tutarı en yüksek Devlet memurunun almakta olduğu miktarı, yolluk da ödenek miktarının yarısını aşamaz.",
				"Milletvekilleri ödenek ve yolluklarını kendileri Genel Kurulun salt çoğunluk kararıyla sınırsız olarak belirlerler.",
				"Ödenek ve yollukların en çok 6 aylık tutarı peşin olarak ödenebilir.",
				"Milletvekillerinin ödenek miktarının tespitinde asgari ücretin iki katı esas alınır.",
				"Milletvekillerine her yasama yılında en fazla 3 aylık ödenek verilir, tatil aylarında ödenek kesilir."
			], 0, "2709 m.86 uyarınca TBMM üyelerinin ödenek, yolluk ve emeklilik işlemleri kanunla düzenlenir; ödeneğin aylık tutarı en yüksek Devlet memurunun almakta olduğu miktarı, yolluk da ödenek miktarının yarısını aşamaz. Ödenek ve yollukların en çok 3 aylık tutarı peşin ödenebilir.", "2709 m.86 · 3671 m.1"),
			qKarma(10, 10, "İleri", "Bir milletvekili hakkında seçimden önce başlanmış bir ceza kovuşturması nedeniyle ağır ceza mahkemesinde yargılama sürerken kişi milletvekili seçilmiş ve YSK tutanağını almıştır. 2709 sayılı Anayasa m.83 ve AYM/Yargıtay uygulaması birlikte düşünüldüğünde aşağıdakilerden hangisi doğrudur?", [
				"Ağır cezayı gerektiren suçüstü hali veya seçimden önce soruşturmasına başlanılmış Anayasa m.14 kapsamındaki durumlar söz konusu değilse, mahkeme yargılamayı durdurur; ceza hükmünün veya kovuşturmanın devamı dokunulmazlığın kaldırılmasına veya üyelik sıfatının sona ermesine bırakılır ve bu sürede zamanaşımı işlemez.",
				"Seçimden önce açılmış ceza davaları hiçbir durumda yasama dokunulmazlığından etkilenmez; yargılamaya kesintisiz devam edilir.",
				"Mahkeme, sanığın milletvekili seçilmesi üzerine davayı doğrudan beraatle sonuçlandırır.",
				"Milletvekilinin dokunulmazlık süresi boyunca dava zamanaşımı işlemeye devam eder.",
				"Yasama dokunulmazlığı kapsamındaki istisnada Anayasa m.14 soruşturmasının seçimden sonra başlamış olması da yeterlidir."
			], 0, "2709 m.83/2–4’e göre seçimden önce veya sonra suç işlediği ileri sürülen MV Meclis kararı olmadıkça yargılanamaz. Seçimden önce başlanmış soruşturma/kovuşturmalarda (m.83/2’deki iki istisna: ağır cezalı suçüstü ve seçimden önce soruşturmasına başlanılmış m.14 durumları hariç) kovuşturma ve hükmün yerine getirilmesi üyelik sonuna bırakılır ve üyelik süresince zamanaşımı işlemez.", "2709 m.83/2–4"),
			qKarma(10, 11, "İleri", "3069 sayılı Türkiye Büyük Millet Meclisi Üyeliği ile Bağdaşmayan İşler Hakkında Kanun ve 2709 sayılı Anayasa m.82 kapsamında bir milletvekilinin aşağıdaki faaliyetlerden hangisini yürütmesi üyelikle bağdaşmazlık oluşturur?", [
				"Kamu yararına çalışan bir derneğin yönetim kurulunda görev almak ve bu görev nedeniyle yüksek huzur hakkı ve ücret almak",
				"Devlete veya kamu tüzel kişilerine ait olmayan özel bir tarım işletmesinin mülkiyetine sahip olmak",
				"Kendi seçildiği seçim çevresinde ikamet etmek",
				"TBMM ihtisas komisyonlarından birinin başkanlığını yürütmek",
				"Partisinin büyük kongresinde delege olarak konuşma yapmak"
			], 0, "2709 m.82/1 uyarınca TBMM üyeleri \"kamu yararına çalışan dernekler ile Devletten yardım sağlayan ve vergi muafiyeti olan vakıflar, kamu kurumu niteliğindeki meslek kuruluşları ile sendikalar ve bunların üst kuruluşlarının ve katıldıkları teşebbüs veya ortaklıkların yönetim ve denetim kurullarında görev alamazlar, vekili olamazlar, herhangi bir taahhüt işini doğrudan veya dolaylı olarak üstlenemezler, temsilcilik ve hakemlik yapamazlar.\"", "2709 m.82 · 3069 m.2, 3"),
			qKarma(10, 12, "İleri", "584 sayılı TBMM İçtüzüğünün 135. ve 138. maddeleri ile 153. maddesi birlikte incelendiğinde milletvekillerinin Meclis çalışmalarına katılmamasının (devamsızlığın) mali yaptırımı ile üyeliğin düşmesi yaptırımı arasındaki ayrım aşağıdakilerden hangisidir?", [
				"Bir ay içinde özürsüz veya izinsiz olarak toplam 5 birleşim günü katılmama Başkanlık Divanı tespiti, Karma Komisyon incelemesi ve Genel Kurulun üye tamsayısının salt çoğunluğu (301) kararıyla üyeliğin düşmesine yol açarken; bir yasama yılı içinde izinsiz ve özürsüz toplam 45 birleşimden fazla yok sayılan milletvekilinin yolluklarının 3 aylığı kesilir.",
				"Bir yasama yılı içinde 5 birleşime katılmayan milletvekilinin yalnızca 1 günlük ödeneği kesilir; üyelik düşmez.",
				"Bir ay içinde 3 birleşime katılmayan milletvekilinin üyeliği Başkanlık Divanının tek taraflı kararıyla derhal düşer.",
				"Devamsızlıktan üyeliğin düşmesi için Genel Kurulda yalnızca katılanların basit çoğunluğu yeterlidir.",
				"45 birleşimden fazla devamsızlıkta milletvekilinin yalnız pasaportu iptal edilir."
			], 0, "2709 m.84/4 ve 584 m.138 uyarınca 1 ay içinde özürsüz/izinsiz toplam 5 birleşim günü katılmama halinde üyeliğin düşmesine üye tamsayısının salt çoğunluğuyla (301) karar verilebilir. Öte yandan 584 m.153 uyarınca bir yasama yılı içinde izinsiz ve özürsüz toplam 45 birleşimden fazla yok sayılan milletvekilinin yolluklarının üç aylığı kesilir.", "2709 m.84/4 · 584 m.138, 151, 153"),
			qKarma(10, 13, "İleri", "2709 sayılı Anayasanın 83. ve 85. maddeleri uyarınca bir milletvekilinin dokunulmazlığının Genel Kurulca kaldırılması kararı Resmî Gazetede yayımlanmadan dahi mevcut iken, başka bir milletvekili AYM’ye iptal başvurusunda bulunmuştur. 6216 sayılı Kanun m.53 ve 2709 m.85 birlikte değerlendirildiğinde aşağıdakilerden hangisi doğrudur?", [
				"Karar tarihinden başlayarak 7 gün içinde ilgili milletvekili veya başka bir milletvekili iptal istemiyle AYM’ye başvurabilir; AYM 15 gün içinde kesin karara bağlar ve AYM kararına göre kararın şekil, Anayasa, kanun veya İçtüzüğe aykırılığı denetlenir.",
				"Dokunulmazlığın kaldırılmasına karşı yalnızca dokunulmazlığı kaldırılan milletvekilinin bizzat kendisi başvurabilir; başka bir milletvekili başvuramaz.",
				"Başvuru süresi kararın Resmî Gazetede yayımından itibaren 60 gündür.",
				"AYM bu incelemeyi en geç 5 ay içinde tamamlar.",
				"Dokunulmazlığın kaldırılması kararının iptali için başvuru Danıştay İdari Dava Daireleri Kuruluna yapılır."
			], 0, "2709 m.85 ve 6216 m.53 uyarınca dokunulmazlığın kaldırılması veya üyeliğin düşmesi (84/1, 3, 4) kararlarına karşı, karar tarihinden başlayarak 7 gün içinde \"ilgili milletvekili veya diğer bir milletvekili\" Anayasa, kanun veya İçtüzüğe aykırılık iddiasıyla AYM’ye iptal istemiyle başvurabilir; AYM 15 gün içinde kesin karara bağlar.", "2709 m.85 · 6216 m.53"),
			qKarma(10, 14, "İleri", "Bir milletvekilinin görev ve sıfatını kötüye kullanarak özel hukuk kişilerine karşı borcunu ödememesi üzerine alacaklı tarafından icra takibi başlatılmış ve hakkında ticaret mahkemesinde alacak davası açılmıştır. Milletvekili, yasama dokunulmazlığına sahip olduğu gerekçesiyle hukuk davasının da durdurulmasını talep etmiştir. 2709 m.83 ışığında mahkemenin vereceği hukuki karar nedir?", [
				"Yasama dokunulmazlığı yalnızca ceza soruşturma ve kovuşturmaları (tutulma, sorguya çekilme, tutuklanma ve ceza yargılaması) için koruma sağlar; hukuk davalarını ve icra takiplerini kapsamaz. Dolayısıyla alacak davasının görülmesine devam edilir.",
				"Yasama dokunulmazlığı tüm hukuk ve icra davalarını da dönem sonuna kadar durdurur.",
				"Hukuk davasına devam edebilmek için TBMM Genel Kurulunun salt çoğunlukla izin vermesi şarttır.",
				"Alacak davası otomatik olarak Anayasa Mahkemesi Yüce Divan sıfatına devredilir.",
				"Milletvekilinin ödenek ve yollukları hiçbir yargı borcu için dahi muhatap kılınamaz ve dava açılamaz."
			], 0, "2709 m.83/2 uyarınca yasama dokunulmazlığı ceza muhakemesi işlemlerini (tutulma, sorguya çekilme, tutuklanma ve yargılanma) kapsar; özel hukuk (tazminat, alacak, boşanma vb.) davaları ile icra takiplerini engellemez. (Hatta tazminat davalarında sorumsuzluk olan m.83/1 dışındaki özel ilişkilerden doğan borçlar dava edilebilir).", "2709 m.83/2"),
			qKarma(10, 15, "İleri", "584 sayılı TBMM İçtüzüğünün 131. ve 132. maddeleri uyarınca Karma Komisyon ve Hazırlık Komisyonunun oluşumu ve başkanı hakkında aşağıdaki ifadelerden hangisi doğrudur?", [
				"Karma Komisyon, Anayasa ve Adalet komisyonları üyelerinden kurulur ve başkanı, başkanvekili, sözcüsü ve kâtibi Anayasa Komisyonunun Başkanı, Başkanvekili, Sözcüsü ve Kâtibidir; Hazırlık Komisyonu ise ad çekmeyle 5 üyeden oluşturulur ve kendi başkanını gizli oyla seçer.",
				"Karma Komisyona TBMM’nin en yaşlı üyesi başkanlık eder; Hazırlık Komisyonu ise 15 üyeden oluşur.",
				"Hazırlık Komisyonu dokunulmazlık dosyasında şüphelilerin ve mağdurların tüm tanıklarını zorla getirip yeminle dinler.",
				"Karma Komisyonun başkanı her zaman Adalet Komisyonu Başkanıdır.",
				"Hazırlık Komisyonu raporunu en geç 3 ayda, Karma Komisyon ise 6 ayda verir."
			], 0, "584 m.131–132 uyarınca Karma Komisyon Anayasa ve Adalet komisyonları üyelerinden oluşur ve yönetimi (Başkan, Başkanvekili, Sözcü, Kâtip) Anayasa Komisyonunun yöneticileridir. Karma Komisyon başkanı her partinin vereceği üyeler arasından ad çekmeyle 5 üyeli Hazırlık Komisyonunu kurar; Hazırlık Komisyonu tanık dinleyemez ve raporunu 1 ayda verir; Karma Komisyon da raporu 1 ayda sonuçlandırır.", "584 m.131, 132"),
			qKarma(10, 16, "Orta", "2709 sayılı Anayasanın 84. maddesi ve 584 sayılı İçtüzüğün 135–138. maddeleri birlikte incelendiğinde aşağıdaki milletvekilliğinin düşmesi hallerinden hangisinde TBMM Genel Kurulunda herhangi bir oylama yapılmaz?", [
				"Milletvekilliğine seçilmeye engel bir suçtan dolayı kesin hüküm giyme veya kısıtlanma hâlinin Genel Kurulun bilgisine sunulması",
				"Milletvekilinin TBMM üyeliğinden yazılı olarak istifa etmesi",
				"Milletvekilinin 82. maddeye aykırı bağdaşmayan bir görevi sürdürmekte ısrar etmesi",
				"Milletvekilinin Meclis çalışmalarına özürsüz veya izinsiz olarak 1 ay içinde toplam 5 birleşim günü katılmaması",
				"Karma Komisyonun devamsızlık raporunun Genel Kurulda görüşülmesi"
			], 0, "2709 m.84/2 ve 584 m.136/2 uyarınca kesin hüküm giyme veya kısıtlanma hâlinde üyeliğin düşmesi, \"bu husustaki kesin mahkeme kararının Genel Kurula bildirilmesiyle\" (oylamasız!) gerçekleşir. İstifa (görüşmesiz oylama, katılanların salt çoğunluğu), bağdaşmayan görevde ısrar (gizli oylama) ve devamsızlık (üye tamsayısının salt çoğunluğu) ise Genel Kurul kararı gerektirir.", "2709 m.84 · 584 m.135–138"),
			qKarma(10, 17, "İleri", "2709 sayılı Anayasanın 84. ve 106. maddeleri birlikte değerlendirildiğinde bir milletvekilinin Cumhurbaşkanı yardımcısı veya bakan olarak atanması hâlinde aşağıdakilerden hangisi gerçekleşir?", [
				"Milletvekilliği sıfatı atandığı/göreve başladığı anda sona erer ve bakanlık/CB yardımcılığı görevi sona erdiğinde dahi eski milletvekilliği sıfatı geri dönmez.",
				"Milletvekilliği bakanlık süresince yalnızca askıya alınır; bakanlıktan ayrılırsa Meclisteki koltuğuna geri döner.",
				"Bakan olan milletvekili hem bakanlık görevini yürütür hem de Meclis komisyonlarında ve Genel Kurulda oy kullanmaya devam eder.",
				"Milletvekilinin bakan olabilmesi için önce partisinden ve Meclisten gizli oyla onay alması gerekir.",
				"Milletvekilinin Cumhurbaşkanı yardımcısı atanması yasama dokunulmazlığı kapsamından tamamen çıkarılmasına neden olur."
			], 0, "2709 m.106/4 (\"Türkiye Büyük Millet Meclisi üyeleri, Cumhurbaşkanı yardımcısı veya bakan olarak atanırlarsa üyelikleri sona erer\") ve 584 m.135/2 uyarınca sert kuvvetler ayrılığı gereği yürütmede görev alan milletvekilinin yasama üyeliği tamamen sona erer (askıda kalmaz); görevleri bittiğinde de milletvekilliğine geri dönemezler.", "2709 m.106/4 · 584 m.135/2"),
			qKarma(10, 18, "İleri", "Bir milletvekili hakkında TBMM Genel Kurulu tarafından 10 Haziran günü devamsızlık nedeniyle milletvekilliğinin düşmesine karar verilmiştir. Aynı partiden başka bir milletvekili bu kararın İçtüzük m.138’deki 24 saat bekleme kuralına aykırı biçimde görüşmelerin bittiği gün hemen oylandığı gerekçesiyle Anayasa Mahkemesine iptal başvurusunda bulunmuştur. 2709 m.85 ve 584 m.138 ışığında aşağıdakilerden hangisi doğrudur?", [
				"Başvuru karar tarihinden itibaren 7 gün içinde (en geç 17 Haziran’a kadar) yapılabilir; Karma Komisyon raporu üzerindeki görüşmelerin tamamlanmasından itibaren 24 saat geçmeden yapılan oylama İçtüzüğe açıkça aykırı olduğu için AYM 15 gün içinde iptal kararı verebilir.",
				"Başka bir milletvekilinin iptal davası açma yetkisi yoktur; yalnızca üyeliği düşen kişi başvurabilir.",
				"24 saat bekleme süresi yalnız istifa oylamalarında geçerlidir, devamsızlıkta uygulanmaz.",
				"AYM İçtüzüğe aykırılığı denetleyemez, yalnızca Anayasaya aykırılığı inceler.",
				"Üyeliğin düşmesi kararının iptali için 60 gün içinde Danıştaya başvurulması gerekir."
			], 0, "2709 m.85’e göre kararın \"Anayasaya, kanuna veya İçtüzüğe aykırılığı iddiasıyla\" ilgili milletvekili veya diğer bir milletvekili karar tarihinden başlayarak 7 gün içinde AYM’ye başvurabilir; AYM 15 gün içinde kesin karara bağlar. 584 m.138/4 uyarınca devamsızlıkta (ve m.137 bağdaşmayan görevde) oylama Karma Komisyon raporu üzerindeki görüşmelerin tamamlanmasından itibaren 24 saat geçmeden yapılamaz!", "2709 m.84, 85 · 584 m.137, 138 · 6216 m.53"),
			qKarma(10, 19, "İleri", "584 sayılı TBMM İçtüzüğünün 174. ve 175. maddeleri ile 3628 sayılı Mal Bildiriminde Bulunulması, Rüşvet ve Yolsuzluklarla Mücadele Kanunu birlikte değerlendirildiğinde milletvekillerinin mal bildirimi yükümlülüğüne ilişkin aşağıdakilerden hangisi doğrudur?", [
				"Milletvekilleri Meclise katıldıkları ilk günlerde hal tercümesi varakası ile birlikte kanunlar gereğince vermeleri gereken mal bildirimini TBMM Başkanlığına verirler.",
				"Milletvekilleri yasama dokunulmazlığı kapsamında oldukları için mal bildiriminden tamamen muaftırlar.",
				"Mal bildirimi her yıl yalnızca ilgili ilçe kaymakamlığına teslim edilir.",
				"Hal tercümesi varakası ve mal bildirimi vermeyen milletvekilinin üyeliği ilk hafta kendiliğinden düşer.",
				"Milletvekillerinin mal bildirimleri İçtüzük gereği mutlaka seçimden bir yıl önce Yüksek Seçim Kuruluna verilir."
			], 0, "584 m.174/son ve 3628 sayılı Kanun m.8 uyarınca TBMM üyeleri göreve başladıkları tarihi izleyen bir ay içinde (ve değişikliklerde/görev bitiminde) mal bildirimlerini TBMM Başkanlığına verirler; ayrıca Meclise katıldıkları ilk günlerde hal tercümesi varakası sunarlar.", "584 m.174 · 3628 m.6, 8"),
			qKarma(10, 20, "İleri", "Bir milletvekilinin Meclis dışında görev yaptığı sırada işlediği iddia edilen hakaret suçundan dolayı Cumhuriyet savcısı doğrudan iddianame düzenlemiş ve asliye ceza mahkemesi davayı kabul ederek milletvekiline yakalama emri çıkarmıştır. 2709 sayılı Anayasa m.83 ışığında bu yargısal işlemin hukuki durumu nedir?", [
				"Hakaret suçu ağır cezayı gerektiren suçüstü hali olmadığı ve seçimden önce soruşturmasına başlanılmış Anayasa m.14 kapsamına girmediği için, TBMM tarafından dokunulmazlığı kaldırılmadıkça milletvekilinin yakalanması, sorguya çekilmesi ve ceza mahkemesince yargılanması Anayasa m.83/2’ye aykırıdır; durma kararı verilmelidir.",
				"Meclis dışında işlenen tüm suçlarda yasama dokunulmazlığı geçersiz olduğundan yakalama kararı hukuka uygundur.",
				"Hakaret suçu Anayasanın 14. maddesi kapsamında mutlak istisna oluşturduğundan yargılamaya hemen devam edilir.",
				"Milletvekili yalnızca görevdeki bakanların izniyle yargılanabilir.",
				"Asliye ceza mahkemesi doğrudan Anayasa Mahkemesinden dokunulmazlığın kaldırılmasını ister."
			], 0, "2709 m.83/2 gereğince seçimden önce veya sonra suç işlediği ileri sürülen milletvekili (Meclis içi/dışı ayrımı olmaksızın) ağır cezayı gerektiren suçüstü hali ve seçimden önce soruşturmasına başlanılmış m.14 durumları dışında Meclisin kararı olmadıkça tutulamaz, sorguya çekilemez, tutuklanamaz ve yargılanamaz.", "2709 m.83/2 · 5271 m.223")
		]
	},
	{
		id: "anayasa-karma-11",
		testNumber: 11,
		title: "Karma Test 11 · Kanun Yapım Süreci, Veto/Geri Gönderme ve TBMM Görevleri",
		articleRange: "2709 m.87–92 · 584 · 244 · 6216",
		focusSummary: "Kanun teklif etme ve geri alma, reddedilen tekliflerde 1 tam yıl yasağı, değişiklik önergesi sınırları, temel kanun usulü, genel/özel af 3/5 nisabı, Cumhurbaşkanının 15 günlük yayımlama/iade yetkisi ve savaş/TSK izinleri.",
		durationMinutes: 25,
		questions: [
			qKarma(11, 1, "İleri", "2709 sayılı Anayasanın 88. ve 89. maddeleri ile 584 sayılı TBMM İçtüzüğünün 74–81. maddeleri birlikte incelendiğinde, kanunların teklif edilmesi ve Cumhurbaşkanı tarafından bir daha görüşülmek üzere TBMM’ye geri gönderilmesi sürecine ilişkin aşağıdaki ifadelerden hangisi doğrudur?", [
				"Kanun teklif etmeye yalnız milletvekilleri yetkilidir; Cumhurbaşkanı tarafından kısmen veya tamamen bir daha görüşülmek üzere 15 gün içinde geri gönderilen kanunu TBMM üye tamsayısının salt çoğunluğu (301) ile aynen kabul ederse kanun Cumhurbaşkanınca yayımlanır.",
				"2017 Anayasa değişikliğinden sonra dahi Cumhurbaşkanı yardımcıları ve bakanlar TBMM’ye doğrudan kanun tasarısı sunabilmektedir.",
				"Cumhurbaşkanının geri gönderdiği kanunu Meclis yeniden kabul etmek için mutlaka üye tamsayısının 3/5 (360) çoğunluğu ile oylama yapmak zorundadır.",
				"TBMM, Cumhurbaşkanınca kısmen uygun bulunmayan bir kanunun sadece uygun bulunmayan maddelerini hiçbir şekilde görüşemez; kanunun tümü mutlaka yeniden yazılır.",
				"Cumhurbaşkanı tarafından geri gönderilen bir kanunun üzerinde Meclis değişiklik yaparsa Cumhurbaşkanı bu değişikliği ikinci kez geri gönderemez."
			], 0, "2709 m.88 ile 2017 Anayasa değişikliği sonrasında kanun tasarısı kurumu kaldırılmış, yalnızca milletvekillerine kanun teklif etme yetkisi bırakılmıştır (bütçe kanun teklifi hariç m.161). m.89/2-3 gereğince Cumhurbaşkanı 15 gün içinde yayımlar veya geri gönderir; TBMM geri gönderilen kanunu üye tamsayısının salt çoğunluğu (301) ile aynen kabul ederse kanun Cumhurbaşkanınca yayımlanır; Meclis değişiklik yaparsa CB yeniden geri gönderebilir. 584 m.81 uyarınca kısmen geri gönderilenlerde Genel Kurul sadece uygun bulunmayan maddelerin görüşülmesine karar verebilir.", "2709 m.88, 89 · 584 m.35, 74, 81"),
			qKarma(11, 2, "İleri", "584 sayılı TBMM İçtüzüğünün 75. ve 76. maddeleri uyarınca bir kanun teklifinin geri alınması ve TBMM tarafından reddedilen bir kanun teklifinin yeniden verilebilmesiyle ilgili aşağıdakilerden hangisi yanlıştır?", [
				"Teklif sahibi, verilen kanun teklifini gündeme alınmadan evvel Genel Kurula bilgi verilmek şartıyla geri alabilir.",
				"Teklif gündeme alınmışsa geri alınması için Genel Kurulun karar vermesi gerekir.",
				"Gündeme alınmadan önce geri alınan teklifi başka bir milletvekili veya esas komisyon üzerine alırsa görüşmeye devam olunur.",
				"TBMM tarafından reddedilmiş olan kanun teklifleri, red tarihinden itibaren bir tam yıl geçmedikçe TBMM’nin aynı yasama dönemi içinde yeniden verilemez.",
				"Bir kanun teklifinin maddelerine geçilmesi reddedilse dahi bu durum teklifin reddi sayılmaz; ertesi hafta aynı teklif yeniden sunulabilir."
			], 4, "584 m.81/5 uyarınca \"Maddelerine geçilmesi veya tümü kabul edilmeyen kanun teklifleri, Genel Kurulca reddedilmiş olur.\" m.76 gereğince de TBMM tarafından reddedilmiş olan kanun teklifleri, red tarihinden itibaren bir tam yıl geçmedikçe aynı yasama dönemi içinde yeniden verilemez.", "584 m.75, 76, 80, 81"),
			qKarma(11, 3, "İleri", "584 sayılı TBMM İçtüzüğünün 87. ve 91. maddeleri birlikte değerlendirildiğinde Genel Kurulda kanun teklifleri görüşülürken \"değişiklik önergesi\" verilme sayıları ve esaslarına ilişkin aşağıdaki yargılardan hangisi yanlıştır?", [
				"Olağan kanun tekliflerinde Anayasaya aykırılık önergeleri dâhil her madde için milletvekilleri tarafından en fazla 7 önerge verilebilir.",
				"91. madde kapsamında \"temel kanun\" olarak bölümler hâlinde görüşülmesine karar verilen kanun tekliflerinde, Anayasaya aykırılık önergeleri dâhil madde üzerinde en fazla 2 önerge verilebilir.",
				"Temel kanunlarda her bölüm en çok 30 maddeyi geçmemek kaydıyla belirlenir ve bölümler üzerindeki soru-cevap süresi 15 dakika ile sınırlıdır.",
				"Teklifin görüşülmesine başlandıktan sonra verilecek değişiklik önergelerinde en az 5 milletvekilinin imzası bulunmadıkça önerge işleme konulmaz.",
				"Değişiklik önergeleri şarta bağlı olsa veya görüşülmekte olan teklifin konusu dışındaki sair kanunlarda ek değişiklik getirse dahi Başkanlıkça doğrudan oylamaya sunulur."
			], 4, "584 m.87 uyarınca görüşülmekte olan teklifin konusu olmayan sair kanunlarda ek ve değişiklik getiren yeni bir kanun teklifi niteliğindeki değişiklik önergeleri ile açık olmayan ve şarta bağlı önergeler işleme konulmaz! Diğer seçeneklerdeki 7 önerge (olağan), 2 önerge (temel kanun), 30 madde/15 dk sınırı ve 5 imza kuralları doğrudur.", "584 m.87, 91"),
			qKarma(11, 4, "İleri", "2709 sayılı Anayasanın 87. maddesi ve 584 sayılı TBMM İçtüzüğünün 92. maddesi birlikte incelendiğinde \"genel ve özel af ilânı\" hakkında aşağıdaki kurallardan hangisi doğrudur?", [
				"Genel veya özel af ilanına karar verebilmek için TBMM üye tamsayısının beşte üç (360) çoğunluğunun kararı şarttır; gerekli 3/5 çoğunluk hem afla ilgili maddelerde hem de kanunun tümünün oylamasında ayrı ayrı aranır ve af ilanını içeren bir değişiklik önergesi kabul edilirse bu önerge açık oylamayla tekrarlanır.",
				"Genel af için 360, özel af için ise yalnızca 301 milletvekilinin oyu yeterlidir.",
				"Cumhurbaşkanı çıkaracağı olağan Cumhurbaşkanlığı Kararnamesiyle genel veya özel af ilan edebilir.",
				"Genel ve özel af kanun tekliflerinin tümü mutlaka gizli oyla oylanır.",
				"Münhasıran orman suçları için TBMM üye tamsayısının 2/3 çoğunluğuyla (400) genel af çıkarılabilir."
			], 0, "2709 m.87 ve 584 m.92 uyarınca hem genel hem özel af ilanı TBMM üye tamsayısının 3/5 (360) çoğunluğunun kararıyla mümkündür. 584 m.92 uyarınca gerekli çoğunluk afla ilgili maddelerde ve tümünün oylamasında ayrı ayrı aranır; af içeren değişiklik önergesi kabul edilirse 3/5 çoğunluğun tespiti için oylama açık oylama suretiyle tekrarlanır. 2709 m.169 gereği münhasıran orman suçları için genel/özel af çıkarılamaz.", "2709 m.87, 169 · 584 m.92"),
			qKarma(11, 5, "İleri", "2709 sayılı Anayasanın 92. maddesi ve 584 sayılı TBMM İçtüzüğünün 129–130. maddeleri birlikte değerlendirildiğinde \"savaş hali ilanı ve Türk Silahlı Kuvvetlerinin kullanılması\"na ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Milletlerarası hukukun meşru saydığı hallerde savaş hali ilanına ve TSK’nın yabancı ülkelere gönderilmesine veya yabancı silahlı kuvvetlerin Türkiye’de bulunmasına izin verme yetkisi TBMM’ye aittir.",
				"TBMM tatilde veya ara vermede iken ülkenin ani bir silahlı saldırıya uğraması ve bu sebeple silahlı kuvvet kullanılmasına derhal karar verilmesinin kaçınılmaz olması hâlinde Cumhurbaşkanı da TSK’nın kullanılmasına karar verebilir.",
				"Cumhurbaşkanı ani silahlı saldırı nedeniyle TSK’nın kullanılmasına karar verdiğinde derhal Türkiye Büyük Millet Meclisini toplantıya çağırır.",
				"Savaş hali ilanı ve TSK’nın yabancı ülkeye gönderilmesi kararlarını Cumhurbaşkanı uygular.",
				"TSK’nın yabancı ülkelere gönderilmesine ilişkin karar TBMM’nin normal bir kanun teklifi prosedürüyle çıkarılır ve Anayasa Mahkemesi tarafından esas bakımından iptal edilebilir."
			], 4, "2709 m.92 kapsamında verilen savaş hali ilanı ve TSK gönderme/kabul izinleri kanun değil parlamento kararı (TBMM kararı) niteliğindedir; Anayasa Mahkemesinin norm denetimine (m.148) tabi değildir.", "2709 m.92, 148 · 584 m.129, 130"),
			qKarma(11, 6, "İleri", "2709 sayılı Anayasanın 89. maddesi uyarınca Cumhurbaşkanının bir kanunu \"yayımlaması veya bir daha görüşülmek üzere geri göndermesi\" rejimine ilişkin olarak aşağıdakilerden hangisi yanlıştır?", [
				"Cumhurbaşkanı, TBMM’ce kabul edilen kanunları 15 gün içinde yayımlar.",
				"Cumhurbaşkanı yayımlanmasını kısmen veya tamamen uygun bulmadığı kanunları, bir daha görüşülmek üzere, bu hususta gösterdiği gerekçe ile birlikte aynı 15 gün içinde TBMM’ye geri gönderir.",
				"Cumhurbaşkanı bütçe kanununu da kısmen uygun bulmazsa 15 gün içinde TBMM’ye geri gönderebilir.",
				"Geri gönderilen kanunu TBMM üye tamsayısının salt çoğunluğu (301) ile aynen kabul ederse kanun Cumhurbaşkanınca yayımlanır.",
				"Meclis, geri gönderilen kanunda yeni bir değişiklik yaparsa, Cumhurbaşkanı değiştirilen kanunu tekrar Meclise geri gönderebilir."
			], 2, "2709 m.89/2’nin parantez içi açık hükmüne göre Cumhurbaşkanı \"(Bütçe kanunları hariç)\" yayımlanmasını uygun bulmadığı kanunları geri gönderebilir. Yani Cumhurbaşkanı bütçe kanununu TBMM’ye geri gönderemez (veto edemez)!", "2709 m.89, 161"),
			qKarma(11, 7, "İleri", "584 sayılı TBMM İçtüzüğünün 85, 88 ve 89. maddeleri uyarınca bir kanun teklifinin Genel Kurulda görüşülmesi sırasında komisyonun yetkilerine ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Esas komisyon, teklifin tümünün, belli bir veya birkaç maddesinin komisyona geri verilmesini bir defaya mahsus olmak üzere isteyebilir ve bu istem görüşülmeksizin yerine getirilir.",
				"Teklifin tümünün oylanmasından önce, belli bir maddesinin Genel Kurulda yeniden görüşülmesini gerekçeli bir önerge ile esas komisyon bir defaya mahsus olmak üzere isteyebilir.",
				"Kanun teklifinin tümünün oylanmasından önce metinde yazılış veya sıra bakımından bozukluk ya da maddi hata olduğu ileri sürülürse ve esas komisyon bu görüşe katılırsa metin esas komisyona geri verilir.",
				"Genel Kurulda komisyonun katılmadığı fakat Genel Kurulun kabul ettiği bir değişiklik önergesi ve ilgili maddeyi komisyon geri isteyebilir.",
				"Anayasa değişikliği görüşmelerinde de esas komisyonun teklifin belli bir maddesinin Genel Kurulda yeniden görüşülmesini 89. madde uyarınca istemesi mümkündür."
			], 4, "584 m.89/son açık hükmü uyarınca \"Anayasa değişikliği görüşmelerinde bu madde hükmü (Genel Kurulda yeniden görüşme istemi) uygulanmaz.\"", "584 m.85, 87, 88, 89"),
			qKarma(11, 8, "İleri", "2709 sayılı Anayasanın 87. maddesi ve ilgili kanunlar birlikte değerlendirildiğinde aşağıdakilerden hangisi Türkiye Büyük Millet Meclisinin \"kanun\" biçiminde değil \"parlamento kararı (TBMM kararı)\" biçiminde tesis ettiği işlemlerden biridir?", [
				"Milletlerarası antlaşmaların onaylanmasını uygun bulma",
				"Para basılmasına karar verme",
				"Genel ve özel af ilanına karar verme",
				"Seçimlerin yenilenmesine ve savaş hali ilanına karar verme",
				"Merkezî yönetim bütçe ve kesin hesap tekliflerini kabul etme"
			], 3, "2709 m.87, m.90, m.92, m.116 ve m.161 çerçevesinde; bütçe, kesin hesap, genel/özel af, antlaşmaların onaylanmasını uygun bulma ve (öğretide/uygulamada banknot ihraç limiti dahil) para basılması kanunla yapılırken; seçimlerin yenilenmesi (m.116), savaş hali ilanı ve TSK gönderme (m.92), TBMM İçtüzüğü, dokunulmazlığın kaldırılması ve üyeliğin düşmesi TBMM kararı (parlamento kararı) niteliğindedir.", "2709 m.87, 90, 92, 116, 161"),
			qKarma(11, 9, "Orta", "584 sayılı TBMM İçtüzüğünün 84. maddesi uyarınca Genel Kurulda bir kanun teklifinin maddeleri görüşülürken verilen değişiklik önergelerinin oylanma sırasıyla ilgili aşağıdakilerden hangisi doğrudur?", [
				"Teklifin belli bir maddesinin Anayasaya aykırı olduğu gerekçesiyle reddini isteyen önergeler, diğer değişiklik önergelerinden önce oylanır.",
				"En fazla imza taşıyan önerge hangi konuda olursa olsun ilk olarak oylanır.",
				"Önergeler yalnızca komisyon başkanının sözlü seçtiği sıraya göre oylanır.",
				"Anayasaya aykırılık önergeleri madde kabul edildikten sonra en son oylanır.",
				"Önergelerin oylanma sırasını her oturumda en genç milletvekili belirler."
			], 0, "584 m.84 uyarınca bir kanun teklifinin Genel Kuruldaki görüşülmesi sırasında teklifin belli bir maddesinin Anayasaya aykırı olduğu gerekçesiyle reddini isteyen önergeler, diğer önergelerden önce oylanır. Genel olarak değişiklik önergeleri aykırılık sırasına göre okunup işleme konur (m.87).", "584 m.84, 87"),
			qKarma(11, 10, "İleri", "2709 sayılı Anayasa m.88/2 ve m.148/2 ile 6216 sayılı Kanun m.36 birlikte incelendiğinde, bir kanunun son oylamasının TBMM Genel Kurulunda Anayasada öngörülen karar yeter sayısının (örneğin en az 151 oy veya nitelikli çoğunluğun) altında bir oyla kabul edilerek yayımlanması hâlinde başvurulacak yargısal denetim yolu hangisidir?", [
				"Kanunun şekil bakımından Anayasaya aykırılığı iddiasıyla, Resmî Gazetede yayımından itibaren 10 gün içinde Cumhurbaşkanı veya TBMM üyelerinin beşte biri tarafından Anayasa Mahkemesinde iptal davası açılabilir.",
				"Yalnızca en fazla üyeye sahip iki siyasi parti grubu 60 gün içinde iptal davası açabilir.",
				"Bu kanuna karşı herhangi bir mahkemede somut norm denetimi (itiraz yolu) ile şekil bozukluğu ileri sürülebilir.",
				"Yürürlüğe giren kanunun son oylama eksikliği yalnızca Danıştay İdari Dava Daireleri Kurulunda iptal edilir.",
				"Cumhurbaşkanı kanunu yayımladıktan sonra şekil bakımından iptal davası açma hakkı kesin olarak düşer."
			], 0, "2709 m.148/2 uyarınca kanunların şekil bakımından denetlenmesi son oylamanın öngörülen çoğunlukla yapılıp yapılmadığı hususu ile sınırlıdır. Şekil bozukluğuna dayalı iptal davası yalnızca Cumhurbaşkanı veya TBMM üyelerinin 1/5’i (120 MV) tarafından yayımından itibaren 10 gün içinde açılabilir (parti grupları açamaz; itiraz yoluyla şekil bozukluğu ileri sürülemez). Cumhurbaşkanının kanunu yayımlamış olması da şekil veya esas davası açmasına engel değildir.", "2709 m.148/2, 150, 151 · 6216 m.36, 37"),
			qKarma(11, 11, "İleri", "584 sayılı TBMM İçtüzüğünün 81. maddesinin dokuzuncu fıkrası (1200 sayılı Karar değişikliği) uyarınca Genel Kurulda bir kanun teklifinin maddeleri ve tümü hakkında yapılacak konuşma süreleri ile soru-cevap sürelerine ilişkin aşağıdaki bilgilerden hangisi yanlıştır?", [
				"Teklifin tümünün görüşülmesinden sonra 20 dakika komisyonla soru ve cevap işlemi yapılır.",
				"Maddeler üzerinde soru ve cevap süresi 10 dakikadır.",
				"Aksi Danışma Kurulunun teklifiyle kararlaştırılmamışsa teklifin tümü hakkında siyasi parti grupları ve komisyon adına konuşmalar 20’şer, üyeler adına konuşmalar 10’ar dakikadır.",
				"Maddeler hakkında konuşma süreleri tümü üzerindeki konuşma sürelerinin yarısı kadardır (gruplar/komisyon 10’ar, üyeler 5’er dakika).",
				"Teklifin tümü üzerinde yapılan görüşmelerde soru-cevap işlemi yalnızca Cumhurbaşkanı yardımcılarıyla karşılıklı sözlü tartışma biçiminde yapılır."
			], 4, "584 m.81/1-b ve 1200 sayılı Karar değişiklikleri uyarınca yürütme (\"Hükümet\") metinden çıkarıldığından, kanun teklifinin tümünün ve maddelerinin görüşülmesinde soru ve cevap işlemi \"komisyonla\" yapılır (tümünde 20 dakika, maddelerde 10 dakika).", "584 m.81 (1200 S. Karar)"),
			qKarma(11, 12, "İleri", "584 sayılı TBMM İçtüzüğünün 90. maddesi ile 2709 sayılı Anayasa m.90 birlikte değerlendirildiğinde onaylanması TBMM’nin uygun bulma kanununa bağlı olan milletlerarası antlaşmaların yasalaşma usulüne ilişkin aşağıdakilerden hangisi doğrudur?", [
				"Onaylanması kanunla uygun bulunmaya bağlı olan antlaşmalar Cumhurbaşkanınca genel gerekçesiyle TBMM Başkanlığına sunulur; Başkan gelen kâğıtlar listesinde yayımlar ve bunun üzerine milletvekilleri tarafından onaylanmasının uygun bulunduğuna dair kanun teklifi verilir.",
				"Cumhurbaşkanı uygun bulma kanunu teklifini doğrudan kendisi imzalayıp Dışişleri Komisyonuna havale eder.",
				"Milletlerarası antlaşmaların uygun bulunması hakkındaki kanun teklifleri Genel Kurulda gizli oyla oylanır.",
				"TBMM onaylanmasını uygun bulduğu antlaşma metnindeki maddeleri değiştirerek yeni metni karşı devlete dikte eder.",
				"Milletlerarası antlaşmaların onaylanmasının uygun bulunmasına dair teklifler Anayasa Mahkemesi onayından geçmeden Genel Kurula inemez."
			], 0, "584 m.90 (1200 S. Karar değişikliği) uyarınca Cumhurbaşkanı antlaşmayı genel gerekçesiyle TBMM Başkanlığına sunar; Başkan gelen kâğıtlar listesinde yayımlar ve milletvekilleri tarafından onaylanmasının uygun bulunduğuna dair kanun teklifi verilir. m.142 uyarınca uygun bulma kanun tekliflerinin tümü Genel Kurulda \"açık oylama\" ile oylanır.", "2709 m.90 · 584 m.90, 142 · 244 m.2"),
			qKarma(11, 13, "İleri", "584 sayılı TBMM İçtüzüğünün 82. maddesi uyarınca Genel Kurulda \"komisyon metninin önergelerden önce oylanması\" usulü hangi şartla uygulanabilir?", [
				"Bir madde hakkında birçok önerge verilip madde önergelerle birlikte komisyona geri alındıktan sonra komisyonun kabul ettiği metnin önergelerden önce ve açık oyla oylanmasını komisyon üye tamsayısının salt çoğunluğuyla isterse, Genel Kurulda önergelerden önce komisyon metni oylanır ve kabul edilirse önergeler reddedilmiş sayılır.",
				"Tek bir milletvekilinin sözlü istemi üzerine komisyon metni gizli oyla öncelikle oylanır.",
				"Komisyon başkanı kendi şahsi kararıyla tüm önergeleri oylamadan kaldırabilir.",
				"Yalnızca bütçe kanunu görüşmelerinde komisyon metni oylanabilir.",
				"Önerge sahiplerine açık oylamadan önce konuşma hakkı hiçbir şekilde tanınmaz."
			], 0, "584 m.82 uyarınca komisyon, kabul ettiği metnin önergelerden önce ve açık oyla oylanmasını \"üye tamsayısının salt çoğunluğuyla\" isterse Genel Kurulda önergelerden önce komisyon metni oylanır (öncesinde önerge sahiplerinin 5’er dakika konuşma hakkı vardır); bu metin kabul edilirse önergeler reddedilmiş ve madde kabul edilmiş sayılır.", "584 m.82"),
			qKarma(11, 14, "İleri", "2709 sayılı Anayasanın 89. maddesi ile 10 sayılı Resmî Gazete Hakkında CBK hükümleri birlikte değerlendirildiğinde bir kanun metninin Cumhurbaşkanınca kısmen geri gönderilmesinde yaşanan hukuki sonuçlara ilişkin aşağıdakilerden hangisi yanlıştır?", [
				"Cumhurbaşkanı kanunun yalnız uygun bulmadığı maddelerini belirterek tümünü iade edebilir; uygun bulmadığı maddeler dışındaki maddeleri ise onaylayıp kısmen yürürlüğe sokabilir mi? Hayır — 2709 m.89/2 uyarınca Cumhurbaşkanı kısmen uygun bulmama durumunda dahi kanunun tamamını değil tümünü TBMM’ye geri gönderir; TBMM sadece uygun bulunmayan maddeleri görüşebilse de kanunun tümünün oylaması her halde yapılır.",
				"TBMM yalnızca uygun bulunmayan maddeleri görüşmeye karar verirse dahi, 584 m.81 uyarınca kanunun tümünün oylaması her halde yapılır.",
				"Cumhurbaşkanı tarafından geri gönderilen kanun yeni yasama döneminin başlamasına kadar sonuçlandırılamazsa 584 m.77 uyarınca hükümsüz sayılır.",
				"Geri gönderilen kanunun uygun bulunmayan maddesini aynen kabul etmek için TBMM üye tamsayısının salt çoğunluğu (301) şarttır; 301 sağlanamazsa oylanan madde reddedilmiş sayılır.",
				"Cumhurbaşkanı kısmen uygun bulmadığı kanunun uygun bulduğu maddelerini hemen Resmî Gazetede yayımlayıp yürürlüğe koyar, yalnız veto ettiği maddeleri TBMM’ye gönderir."
			], 4, "2709 m.89/2’ye göre Cumhurbaşkanı kısmen uygun bulmasa dahi kanunu bir bütün olarak (yayımlamadan!) geri gönderir; yani uygun bulduğu kısımları tek başına yayımlayıp kısmen yürürlüğe koyamaz (bu yetki 1982 Anayasasında yoktur, yalnız Anayasa değişikliklerinde kısmen halkoylaması da olmaz, tüm kanun gider). TBMM’de sadece uygun bulunmayan maddeler görüşülse dahi 584 m.81 gereği kanunun tümünün oylaması her halde yapılır ve tümü/maddeler için 301 (üye tamsayısının salt çoğunluğu) aranır.", "2709 m.89 · 584 m.35, 77, 81"),
			qKarma(11, 15, "İleri", "2709 sayılı Anayasanın 87. maddesinde sayılan TBMM’nin görev ve yetkileri ile ilgili olarak 2017 Anayasa değişikliği sonrasında yürürlükten kaldırılan veya değişen yetkiler düşünüldüğünde aşağıdakilerden hangisi artık TBMM’nin görev ve yetkileri arasında yer almaz?", [
				"Bakanlar Kurulunu ve bakanları denetlemek ve Bakanlar Kuruluna belli konularda kanun hükmünde kararname çıkarma yetkisi vermek",
				"Kanun koymak, değiştirmek ve kaldırmak",
				"Bütçe ve kesinhesap kanun tekliflerini görüşmek ve kabul etmek",
				"Genel ve özel af ilanına karar vermek",
				"Milletlerarası antlaşmaların onaylanmasını uygun bulmak"
			], 0, "2017 Anayasa değişikliği (6771 sy. Kanun) ile parlamenter sisteme özgü \"Bakanlar Kurulunu ve bakanları denetlemek, güvensizlik oyuyla düşürmek ve Bakanlar Kuruluna KHK çıkarma yetkisi vermek\" yetkileri Anayasanın 87. maddesinden tamamen çıkarılmıştır.", "2709 m.87 (6771 sy. Kanun değişikliği)"),
			qKarma(11, 16, "Orta", "584 sayılı TBMM İçtüzüğünün 74. maddesi uyarınca bir milletvekilince verilen kanun teklifinin usul şartları bakımından eksik olması hâlinde tamamlattırma yetkisi kime aittir?", [
				"Teklifin havale edildiği komisyonlara",
				"Cumhurbaşkanlığı Hukuk ve Mevzuat Genel Müdürlüğüne",
				"Yargıtay Cumhuriyet Başsavcılığına",
				"Anayasa Mahkemesi Raportörlüğüne",
				"Danıştay Genel Sekreterliğine"
			], 0, "584 m.74/3 uyarınca \"Komisyonlar, şartlarına uymayan kanun tekliflerini, sahiplerine tamamlatmaya yetkilidirler.\" Teklifler gerekçesiyle birlikte Başkanlığa verilir ve Başkanlıkça komisyonlara doğrudan doğruya havale edilir.", "584 m.74"),
			qKarma(11, 17, "İleri", "584 sayılı TBMM İçtüzüğünün 35. maddesinin üçüncü fıkrası ile 81. maddesi birlikte değerlendirildiğinde bir kanun teklifi hakkında esas komisyon raporunun hazırlanması ve genel kurulda oylanmasına ilişkin aşağıdakilerden hangisi doğrudur?", [
				"Komisyonlar kendilerine havale edilen kanun tekliflerini aynen veya değiştirerek kabul ya da reddedebilir, birbirleriyle ilgili gördüklerini birleştirerek görüşebilirler; ancak kanun teklifi edemez ve kanun tekliflerini bölerek ayrı ayrı metinler halinde Genel Kurula sunamazlar.",
				"Esas komisyon kendine havale edilen bir teklifi beğenmezse onun yerine tamamen başka bir konuda yeni bir kanun teklifi yazabilir.",
				"Esas komisyon bir kanun teklifini ikiye bölerek yarısını bu ay, diğer yarısını gelecek yıl ayrı teklif olarak Genel Kurula sunabilir.",
				"Tali komisyonun raporunu vermemesi hâlinde esas komisyon hiçbir zaman rapor hazırlayamaz ve Genel Kurula sevk edemez.",
				"Komisyonların reddettiği bir kanun teklifi raporu Genel Kurula hiç sunulmaz ve oylanmaz."
			], 0, "584 m.35/1-2 uyarınca komisyonlar teklifleri aynen/değiştirerek kabul veya reddedebilir ve ilgili gördüklerini birleştirebilirler; ancak kendileri kanun teklif edemez ve kanun tekliflerini bölerek ayrı ayrı metinler halinde Genel Kurula sunamazlar. Ayrıca m.23/5 gereği tali komisyonun süresi içinde görüş bildirmemesi esas komisyonun rapor hazırlamasına engel değildir; m.80 gereği ret raporu da Genel Kurul oylamasına sunulur.", "584 m.23, 35, 80"),
			qKarma(11, 18, "İleri", "2709 sayılı Anayasanın 89. maddesi ve 10 sayılı Resmî Gazete Hakkında CBK ile Anayasa Mahkemesi uygulaması birlikte düşünüldüğünde, TBMM Genel Kurulunda 10 Mayıs’ta kabul edilen bir kanun hakkında Cumhurbaşkanının tutumuna ilişkin aşağıdaki tarihlerden ve işlemlerden hangisi Anayasaya aykırıdır?", [
				"Cumhurbaşkanının 20 Mayıs’ta kanunun tümünü gerekçeli olarak TBMM’ye geri göndermesi",
				"Cumhurbaşkanının 18 Mayıs’ta kanunu Resmî Gazetede yayımlaması",
				"TBMM’nin geri gönderilen kanunu 28 Mayıs’ta 310 milletvekilinin kabul oyuyla aynen kabul etmesi üzerine Cumhurbaşkanının kanunu yayımlaması",
				"Cumhurbaşkanının 22 Mayıs’ta kanunun 4. maddesini uygun bulmadığını belirterek kanunu kısmen (yalnız 1–3. maddelerini) Resmî Gazetede yayımlayıp 4. maddeyi TBMM’ye iade etmesi",
				"TBMM’nin geri gönderilen kanunu 305 oyla değiştirmesi üzerine Cumhurbaşkanının değiştirilen kanunu tekrar TBMM’ye geri göndermesi"
			], 3, "2709 m.89/2 uyarınca Cumhurbaşkanı kanunun bir kısmını uygun bulmasa dahi kanunu bir bütün olarak (yayımlamaksızın) geri gönderir; kısmen yayımlayıp yalnızca uygun bulmadığı maddeyi geri gönderemez (kısmi yayımlama yetkisi yoktur). 301+ oyla aynen kabulde yayımlamak zorundadır; Meclis değişiklik yaparsa CB yeniden geri gönderebilir.", "2709 m.89"),
			qKarma(11, 19, "İleri", "584 sayılı TBMM İçtüzüğünün 91. maddesi uyarınca \"temel kanun\" olarak bölümler halinde görüşülmesine karar verilebilecek kanun tekliflerinin özellikleri ve karar alma süreciyle ilgili aşağıdakilerden hangisi yanlıştır?", [
				"Bir hukuk dalını sistematik olarak bütünüyle veya kapsamlı şekilde değiştirecek genel ilkeleri içermesi gerekir.",
				"Kişisel veya toplumsal yaşamın büyük bir bölümünü ilgilendirmesi ve kendi alanındaki özel kanunların dayandığı temel kavramları göstermesi gerekir.",
				"İçtüzüğü bütünüyle veya kapsamlı olarak değiştiren veya yürürlüğe koyan teklifler de bu usulle görüşülebilir.",
				"Temel kanun olarak görüşülmesine esas komisyonun veya grupların teklifi, Danışma Kurulunun oybirliği ile önerisi (ya da oybirliği sağlanamazsa siyasi parti gruplarının önerisi) üzerine Genel Kurulca karar verilir.",
				"Temel kanunlarda bölümler maddeler okunmaksızın görüşülür ve bölümdeki bütün maddeler tek seferde paket halinde topluca oylanır."
			], 4, "584 m.91/a uyarınca temel kanunlarda \"bölümler, maddeler okunmaksızın maddenin görüşülmesindeki usule göre ayrı ayrı görüşülür ve bölümdeki maddeler ayrı ayrı oylanır.\" Yani maddeler topluca tek seferde değil, ayrı ayrı oylanır!", "584 m.91"),
			qKarma(11, 20, "İleri", "584 sayılı TBMM İçtüzüğünün 85. maddesinde düzenlenen \"Tetkik Kurulu\"nun görevi aşağıdakilerden hangisidir?", [
				"Kanun tekliflerini Anayasa dili ve kanun yazılış tekniği bakımından incelemek ve komisyonlara danışmanlık yapmak",
				"Milletvekillerinin dokunulmazlık dosyalarında tanıkları yeminli olarak dinlemek",
				"Siyasi partilerin kesinhesaplarını Sayıştay adına denetlemek",
				"Cumhurbaşkanı yardımcılarının ceza soruşturmalarında iddianame düzenlemek",
				"Yüksek Seçim Kurulunun kesin seçim sonuçlarını iptal etmek"
			], 0, "584 m.85/1 uyarınca \"Meclis Başkanlığı kanun tekliflerini Anayasa dili, kanun yazılış tekniği bakımından incelemekle görevli yeteri kadar uzmandan kurulu bir heyet teşkil eder. Bu heyet komisyonlara danışmanlık yapar.\"", "584 m.85")
		]
	},
	{
		id: "anayasa-karma-12",
		testNumber: 12,
		title: "Karma Test 12 · TBMM Bilgi Edinme-Denetim Yolları, Bütçe ve Kesin Hesap",
		articleRange: "2709 m.98–100, 161–164 · 584 · 5018 · 6085",
		focusSummary: "2017 sonrası TBMM denetim yolları (yazılı soru, genel görüşme, Meclis araştırması, Meclis soruşturması), süreler/nisaplar, 5018/2709 bütçe takvimi, geçici bütçe ve Sayıştay Genel Uygunluk Bildirimi.",
		durationMinutes: 25,
		questions: [
			qKarma(12, 1, "İleri", "2709 sayılı Anayasanın 98. maddesi (2017 değişikliği) ile 584 sayılı TBMM İçtüzüğünün 96–106. maddeleri birlikte değerlendirildiğinde TBMM’nin bilgi edinme ve denetim yollarına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"TBMM; Meclis araştırması, genel görüşme, Meclis soruşturması ve yazılı soru yollarıyla bilgi edinme ve denetleme yetkisini kullanır.",
				"2017 Anayasa değişikliği ve 2018 İçtüzük uyumu ile sözlü soru ve gensoru kurumları yürürlükten kaldırılmıştır.",
				"Yazılı soru; Cumhurbaşkanı yardımcılarına veya bakanlara yazılı olarak sorulur ve en geç 15 gün içinde cevaplandırılır.",
				"Yazılı soru önergesi yalnızca bir milletvekili tarafından imzalanır ve önergeye belge eklenemez.",
				"Yazılı soru önergesi doğrudan Cumhurbaşkanının kendisine de yöneltilebilir ve Cumhurbaşkanı cevaplamazsa güvenoyu gündeme gelir."
			], 4, "2709 m.98/5 ve 584 m.96, 99 uyarınca yazılı soru \"Cumhurbaşkanı yardımcıları ve bakanlara\" sorulur (Cumhurbaşkanına yazılı soru sorulmaz ve güvenoyu kurumu 2017’de kaldırılmıştır!). Sözlü soru ve gensoru da kaldırılmıştır.", "2709 m.98 · 584 m.96–99, 106"),
			qKarma(12, 2, "İleri", "584 sayılı TBMM İçtüzüğünün 104. ve 105. maddeleri ile 2709 sayılı Anayasanın 98. maddesi çerçevesinde \"Meclis araştırması\"na ilişkin aşağıdakilerden hangisi yanlıştır?", [
				"Meclis araştırması, belli bir konuda bilgi edinmek için yapılan incelemeden ibarettir ve siyasi parti grupları veya en az 20 milletvekili tarafından istenebilir.",
				"Meclis Araştırma Komisyonu araştırmasını 3 ay içinde bitiremezse komisyona 1 aylık kesin süre verilir.",
				"Devlet sırları ile ticari sırlar Meclis araştırması kapsamının dışında kalır.",
				"Meclis Araştırma Komisyonu bakanlıklardan, mahalli idarelerden, üniversitelerden, KİT’lerden ve kamu yararına çalışan derneklerden bilgi istemek ve buralarda inceleme yapmak yetkisine sahiptir.",
				"Meclis Araştırma Komisyonu yargı organlarının verdiği kesinleşmiş hükümleri bozma ve yargı organlarından derdest dosyalardaki gizli tanık ifadelerini inceleyip değiştirme yetkisine sahiptir."
			], 4, "2709 m.98, m.138 ve 584 m.104–105 uyarınca Meclis araştırması yalnızca bilgi edinmeye yöneliktir; yargı yetkisine müdahale edemez, kesinleşmiş veya derdest yargı kararlarını değiştiremez. Ayrıca Devlet sırları ile ticari sırlar Meclis araştırması kapsamı dışındadır.", "2709 m.98, 138 · 584 m.102, 104, 105"),
			qKarma(12, 3, "İleri", "2709 sayılı Anayasanın 106. maddesi ile 584 sayılı TBMM İçtüzüğünün 107–113. maddeleri birlikte incelendiğinde görevde bulunan veya görevinden ayrılmış Cumhurbaşkanı yardımcıları ve bakanlar hakkında \"Meclis soruşturması\" sürecindeki yeter sayılar ve süreler bakımından aşağıdakilerden hangisi doğrudur?", [
				"Görevleriyle ilgili suç işledikleri iddiasıyla TBMM üye tamsayısının salt çoğunluğunun (301) vereceği önergeyle soruşturma açılması istenebilir; önerge en geç 1 ay içinde görüşülür ve üye tamsayısının beşte üçünün (360) gizli oyuyla soruşturma açılmasına karar verilir; Yüce Divana sevk kararı ise üye tamsayısının üçte ikisinin (400) gizli oyuyla alınır.",
				"Önerge vermek için 120 milletvekili, soruşturma açmak için 301 oy, Yüce Divana sevk için ise 360 oy gerekir.",
				"Soruşturma komisyonu yalnızca Anayasa Mahkemesi raportörlerinden oluşturulur ve çalışmalarını halka açık yürütür.",
				"Soruşturma komisyonu raporunu 4 ayda verir ve 2 ay ek süre alabilir.",
				"Yüce Divana sevk kararı verilirse dosya en geç 30 gün içinde Yargıtaya gönderilir."
			], 0, "2709 m.106/5–7 ve 584 m.107–112 uyarınca Meclis soruşturmasında tam üçlü eşik şöyledir: Önerge = üye tamsayısının salt çoğunluğu (301); 1 ay içinde görüşme -> Soruşturma açılması = 3/5 (360) gizli oy; 15 kişilik komisyon (3 kat adaydan ad çekme; 2 ay + 1 ay kesin süre); Rapor 10 günde dağıtılır ve 10 günde görüşülür -> Yüce Divana sevk = 2/3 (400) gizli oy (dosya en geç 7 gün içinde AYM’ye gönderilir).", "2709 m.106 · 584 m.107–112"),
			qKarma(12, 4, "İleri", "2709 sayılı Anayasanın 105. maddesi ile 584 sayılı TBMM İçtüzüğünün 114. maddesi uyarınca Cumhurbaşkanının cezai sorumluluğu nedeniyle hakkında Meclis soruşturması açılmasına ilişkin aşağıdakilerden hangisi yanlıştır?", [
				"Görevde bulunan veya görevden ayrılmış olan Cumhurbaşkanı hakkında, bir suç işlediği iddiasıyla TBMM üye tamsayısının salt çoğunluğunun (301) vereceği önergeyle soruşturma açılması istenebilir.",
				"Önerge en geç 1 ay içinde görüşülür ve üye tamsayısının 3/5’inin (360) gizli oyuyla soruşturma açılmasına karar verilebilir.",
				"Soruşturma açılmasına karar verilirse her siyasi partinin güçleri oranında vereceği 3 kat aday arasından ad çekmeyle 15 kişilik komisyon kurulur; raporunu 2 ay (+1 ay kesin) içinde sunar.",
				"Rapor dağıtımından itibaren 10 gün içinde Genel Kurulda görüşülür ve üye tamsayısının 2/3’ünün (400) gizli oyuyla Yüce Divana sevk kararı alınabilir.",
				"Hakkında soruşturma açılmasına karar verilen Cumhurbaşkanı, TBMM seçimlerinin yenilenmesine karar vererek Yüce Divan yargılamasını durdurabilir."
			], 4, "2709 m.105/4 açık hükmü uyarınca \"Hakkında soruşturma açılmasına karar verilen Cumhurbaşkanı, seçim kararı alamaz!\" Yani Meclis 3/5 oyla soruşturma açtığı andan itibaren Cumhurbaşkanının 116. maddedeki seçimleri yenileme yetkisi anayasal olarak kilitlenir.", "2709 m.105 · 584 m.114"),
			qKarma(12, 5, "İleri", "2709 sayılı Anayasanın 161. maddesi ile 5018 sayılı Kamu Malî Yönetimi ve Kontrol Kanunu birlikte değerlendirildiğinde merkezî yönetim bütçe kanun teklifinin hazırlanması, Meclise sunulması ve komisyon aşamasına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Cumhurbaşkanı bütçe kanun teklifini, malî yılbaşından en az yetmişbeş gün önce Türkiye Büyük Millet Meclisine sunar.",
				"Bütçe teklifi Bütçe Komisyonunda (Plan ve Bütçe Komisyonunda) görüşülür; komisyon 55 gün içinde kabul ettiği metni Genel Kurulda görüşülmek üzere sunar.",
				"Bütçe Komisyonunun 55 gün içinde kabul edeceği metin Genel Kurulda görüşülür ve malî yılbaşına kadar karara bağlanır.",
				"Genel Kurulda üyeler gider artırıcı veya gelir azaltıcı önerge verebilirler ve bu önergeler salt çoğunlukla doğrudan bütçeye eklenir.",
				"Bütçe kanununun süresinde yürürlüğe konulamaması hâlinde geçici bütçe kanunu çıkarılır."
			], 3, "2709 m.161/6 uyarınca \"Türkiye Büyük Millet Meclisi üyeleri, Genel Kurulda kamu idare bütçeleri hakkında gider artırıcı veya gelir azaltıcı önerilerde bulunamazlar.\" (Ancak komisyon aşamasında böyle bir yasak yoktur, yasak Genel Kurul içindir!). Diğer süreler (75 gün önce CB sunar, 55 gün komisyon, mali yılbaşına kadar Genel Kurul) doğrudur.", "2709 m.161 · 5018 m.18, 19"),
			qKarma(12, 6, "İleri", "2709 sayılı Anayasanın 161. maddesinin dördüncü fıkrası (2017 değişikliği) uyarınca bütçe kanununun mali yılbaşına kadar yürürlüğe konulamaması ve geçici bütçe kanununun da çıkarılamaması hâlinde uygulanacak \"bütçe yürütme mekanizması\" aşağıdakilerden hangisidir?", [
				"Yeni bütçe kanunu kabul edilinceye kadar bir önceki yılın bütçesi yeniden değerleme oranına göre artırılarak uygulanır.",
				"Bütçe çıkmadığı için tüm kamu harcamaları ve memur maaş ödemeleri 3 ay süreyle durdurulur.",
				"Cumhurbaşkanı tek başına çıkardığı bir Cumhurbaşkanlığı Kararnamesiyle yeni bir bütçe kanunu ilan eder.",
				"Sayıştay Genel Kurulu önceki yıl bütçesini yarıya indirerek yürürlüğe koyar.",
				"TBMM seçimleri 60 gün içinde otomatik olarak yenilenir."
			], 0, "2709 m.161/4 uyarınca \"Bütçe kanununun süresinde yürürlüğe konulamaması halinde, geçici bütçe kanunu çıkarılır. Geçici bütçe kanununun da çıkarılamaması durumunda, yeni bütçe kanunu kabul edilinceye kadar bir önceki yılın bütçesi yeniden değerleme oranına göre artırılarak uygulanır.\" Bu hüküm 2017 Anayasa değişikliği ile bütçe kilitlenmesini önlemek için getirilmiştir.", "2709 m.161/4 · 5018 m.19"),
			qKarma(12, 7, "İleri", "2709 sayılı Anayasanın 161. maddesi ile 5018 sayılı Kanun kapsamında \"Bütçe Komisyonu (Plan ve Bütçe Komisyonu)\"nun yapısına ilişkin aşağıdaki ifadelerden hangisi doğrudur?", [
				"Plan ve Bütçe Komisyonu ile Kamu İktisadi Teşebbüsleri Komisyonu üyelerinin sayısı diğer komisyonlardan farklı olarak Danışma Kurulu değil 584 sayılı İçtüzük ve özel kanunlarla düzenlenmiştir; 2017 öncesi Anayasada yer alan \"Bütçe Komisyonu 40 üyeden oluşur ve en az 25’i iktidar grubuna aittir\" kuralı 2017 Anayasa değişikliğiyle Anayasadan çıkarılmıştır.",
				"2709 sayılı Anayasanın 162. maddesinde hâlen Bütçe Komisyonunun 40 üyeden oluşacağı ve 25 üyenin iktidar partisine ait olacağı açıkça yazılıdır.",
				"Bütçe Komisyonu üyelerinin yarısını Cumhurbaşkanı dışarıdan atar.",
				"Bütçe Komisyonu bütçe teklifini en geç 15 gün içinde sonuçlandırmak zorundadır.",
				"Bütçe kanunu Genel Kurulda gizli oyla kabul edilir."
			], 0, "2017 Anayasa değişikliği (6771 sy. Kanun) ile eski 162. maddedeki 40 üye / 25 iktidar üyesi kuralı yürürlükten kaldırılmış, bütçe hükümleri tek çatı olarak m.161’de düzenlenmiştir! Bütçe kanunu 584 m.142 gereği açık oyla oylanır.", "2709 m.161 · 584 m.20, 142"),
			qKarma(12, 8, "İleri", "2709 sayılı Anayasanın 164. maddesi ve 6085 sayılı Sayıştay Kanunu ile 5018 sayılı Kanun birlikte incelendiğinde \"kesin hesap kanun teklifi\" ve \"Genel Uygunluk Bildirimi\" süreçleriyle ilgili aşağıdaki sürelerden hangisi doğrudur?", [
				"Kesin hesap kanun teklifi ilgili olduğu malî yılın sonundan başlayarak en geç altı ay sonra Cumhurbaşkanı tarafından TBMM’ye sunulur; Sayıştay genel uygunluk bildirimini, ilişkin olduğu kesin hesap kanun teklifinin verilmesinden başlayarak en geç yetmişbeş gün içinde TBMM’ye sunar.",
				"Kesin hesap teklifi malî yılın bitiminden itibaren 15 ay içinde TBMM’ye verilir; Sayıştay genel uygunluk bildirimini 1 yıl içinde sunar.",
				"Kesin hesap kanun teklifini Sayıştay Başkanı hazırlar ve 60 gün içinde Cumhurbaşkanına sunar.",
				"Kesin hesap kanun teklifi TBMM’ye verildikten sonra yeni yıl bütçe teklifinden ayrı bir takvimde, her yıl Şubat ayında oylanır.",
				"Sayıştay’ın genel uygunluk bildirimi vermesi üzerine TBMM’nin ayrıca kesin hesabı onama veya denetleme yetkisi kalmaz."
			], 0, "2709 m.164 uyarınca merkezî yönetim kesin hesap kanun teklifleri, kanunda daha kısa bir süre kabul edilmemiş ise, ilgili olduğu malî yılın sonundan başlayarak en geç altı ay sonra Cumhurbaşkanı tarafından TBMM’ye sunulur. Sayıştay genel uygunluk bildirimini, kesin hesap kanun teklifinin verilmesinden başlayarak en geç 75 gün içinde TBMM’ye sunar; kesin hesap teklifi yeni yıl bütçe teklifiyle birlikte Bütçe Komisyonunca görüşülür ve Genel Kurula sunulur.", "2709 m.164 · 5018 m.42 · 6085 m.43"),
			qKarma(12, 9, "Orta", "584 sayılı TBMM İçtüzüğünün 101–103. maddeleri uyarınca \"genel görüşme\" kurumuna ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Genel görüşme, toplumu ve Devlet faaliyetlerini ilgilendiren belli bir konunun TBMM Genel Kurulunda görüşülmesidir.",
				"Genel görüşme açılması siyasi parti grupları veya en az 20 milletvekili tarafından Başkanlıktan bir önergeyle istenebilir.",
				"Genel görüşme açılıp açılmamasına Genel Kurul işaret oyuyla karar verir.",
				"Genel görüşme açılmasına karar verilirse, genel görüşmenin başlayacağı gün karar verilmesinden itibaren 48 saatten önce ve 7 tam günden sonra olamaz.",
				"Genel görüşme sonucunda Genel Kurul, ilgili bakanı güvensizlik oyuyla görevden düşürebilir."
			], 4, "Genel görüşme bir bilgi edinme ve müzakere yoludur; sonunda herhangi bir yaptırım veya güvenoyu/güvensizlik oyu sonucuna bağlanmaz. Diğer seçeneklerdeki 20 MV/parti grubu istemi, işaret oyu ve 48 saat–7 tam gün kuralı 584 m.101–103 ile birebir uyumludur.", "2709 m.98 · 584 m.101, 102, 103"),
			qKarma(12, 10, "İleri", "584 sayılı TBMM İçtüzüğünün 97, 99 ve 100. maddeleri uyarınca yazılı soruların kabul edilmeyeceği hâller ve başkanlıktan sorulara ilişkin aşağıdakilerden hangisi doğrudur?", [
				"Başka bir kaynaktan kolayca öğrenilmesi mümkün olan konular ile tek amacı istişare sağlamaktan ibaret konular yazılı soru olarak Başkanlıkça kabul edilmez; Meclis Başkanının ve Başkanlık Divanının TBMM faaliyetleriyle ilgili görevleri hakkında ise Başkan veya görevlendireceği başkanvekillerince cevaplandırılmak üzere Başkanlıktan yazılı soru sorulabilir.",
				"Milletvekilleri kişisel görüşlerini ve uzun hukuki belgeleri eklediği yazılı soru önergelerini bakanlara yöneltebilirler.",
				"Tatil ve ara verme dönemlerinde yazılı soruların Başkanlıkça havale işlemi hiç yapılamaz.",
				"Yazılı soru süresi içinde cevaplandırılmazsa bakan hakkında otomatik olarak Meclis soruşturması açılır.",
				"Başkanlıktan sorular Genel Kurulda her hafta 1 saat sözlü olarak cevaplanır."
			], 0, "584 m.96, 97, 99, 100 uyarınca kısa, gerekçesiz, kişisel görüşsüz ve belgesiz yazılı soru önergeleri verilir; başka kaynaktan kolayca öğrenilebilen ve salt istişare amaçlı konular kabul edilmez (m.97). Tatil ve ara vermede havale yapılsa da 15 günlük süre tatil/ara vermeden sonra başlar; süresinde cevaplanmazsa gelen kâğıtlar listesinde ilan edilir (m.99). Başkanlıktan yalnızca yazılı soru sorulabilir (m.100).", "584 m.96, 97, 99, 100"),
			qKarma(12, 11, "İleri", "2709 sayılı Anayasanın 161. maddesinin beşinci fıkrası ile 5018 sayılı Kanun kapsamında bütçe kanununa konulabilecek ve konulamayacak hükümlerle ilgili aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Bütçe kanununa, bütçe ile ilgili hükümler dışında hiçbir hüküm konulamaz.",
				"Merkezî yönetim bütçesiyle verilen ödenek, harcanabilecek miktarın sınırını gösterir ve harcanabilecek miktar sınırının Cumhurbaşkanlığı Kararnamesiyle aşılabileceğine dair bütçe kanununa hüküm konulamaz.",
				"Bütçe kanununda mevcut kanunları kalıcı olarak değiştiren torba yasa niteliğindeki hükümlere yer verilmesi Anayasa m.161’e aykırıdır.",
				"Bütçe kanunuyla verilen ödenek üstü harcama yetkisinin Cumhurbaşkanı kararnamesiyle sınırsız artırılabileceği Anayasada kabul edilmiştir.",
				"Merkezî yönetim kapsamındaki kamu idarelerinin gelir ve giderleri bütçe kanunu çerçevesinde yürütülür."
			], 3, "2709 m.161/5 uyarınca \"Merkezî yönetim bütçesiyle verilen ödenek, harcanabilecek miktarın sınırını gösterir. Harcanabilecek miktar sınırının Cumhurbaşkanlığı Kararnamesiyle aşılabileceğine dair bütçe kanununa hüküm konulamaz.\" Ayrıca m.161/8 gereği bütçe kanununa bütçe ile ilgili hükümler dışında hiçbir hüküm konulamaz.", "2709 m.161/5, 8 · 5018 m.20"),
			qKarma(12, 12, "İleri", "2709 sayılı Anayasanın 105. ve 106. maddeleri ile 584 sayılı TBMM İçtüzüğünün 113–114. maddeleri birlikte incelendiğinde hem Cumhurbaşkanı hem de Cumhurbaşkanı yardımcısı veya bakanlar hakkında açılan Meclis soruşturmalarında \"siyasi parti grupları\" ve \"Yüce Divan sonucu\"na dair aşağıdakilerden hangisi yanlıştır?", [
				"Siyasi parti gruplarında Meclis soruşturmasıyla ilgili görüşme yapılamaz ve karar alınamaz; ancak komisyon üyelikleri için aday tespiti amacıyla seçim yapılabilir.",
				"Cumhurbaşkanı veya bakan hakkında Yüce Divana sevk kararı alınması durumunda dahi, oylama sonucundan bağımsız olarak görevleri derhal sona erer mi? Hayır — 2709 m.106/9 ve m.105/5 gereği yalnız Yüce Divanda seçilmeye engel bir suçtan mahkûm edilen Cumhurbaşkanının, Cumhurbaşkanı yardımcısının veya bakanın görevi sona erer; sevk anında görev sona ermez.",
				"Komisyonun Yüce Divana sevk etmeme yönündeki raporunun reddi, ancak Yüce Divana sevke dair verilen ve sevk kararının hangi ceza hükmüne dayanacağını gösteren bir önergenin kabulüyle mümkün olur.",
				"Soruşturma komisyonu çalışmaları gizlidir ve bu komisyona kendi üyeleri dışındaki milletvekilleri katılamaz.",
				"Cumhurbaşkanı yardımcısı hakkında Meclis soruşturması sonucunda Yüce Divana sevk kararı verildiğinde kişinin görevi o gün otomatik olarak sona erer."
			], 4, "2709 m.106/9 (\"Yüce Divanda seçilmeye engel bir suçtan mahkûm edilen Cumhurbaşkanı yardımcısı veya bakanın görevi sona erer\") ve m.105/5 uyarınca görevin sona ermesi Yüce Divana sevk kararında değil, Yüce Divanda seçilmeye engel bir suçtan \"mahkûmiyet\" halinde gerçekleşir (2017 değişikliği öncesi parlamenter sistemde Bakanın Yüce Divana sevkiyle bakanlık düşerdi, 2017 sonrası bu kural değişmiştir!).", "2709 m.100, 105/5, 106/9 · 584 m.110–114"),
			qKarma(12, 13, "İleri", "2709 sayılı Anayasanın 163. maddesi ve 5018 sayılı Kanunun 19. maddesi uyarınca bütçelerde ödenek aktarımı ve değişiklik yapılması usulü aşağıdakilerden hangisidir?", [
				"Merkezî yönetim bütçesi ile verilen ödeneklerin toplam tutarını veya bütçeler arası aktarmaları değiştiren işlemler, Anayasa m.163 uyarınca ancak kanunla yapılabilir; ödenek sınırının CBK ile aşılması mümkün değildir.",
				"Bütçelerde ödenek değişikliği ve ek ödenek verme yetkisi doğrudan Cumhurbaşkanlığı Kararnamesine bırakılmıştır.",
				"Sayıştay, TBMM’ye sormadan bakanlık bütçeleri arasında ödenek aktarımı yapabilir.",
				"Plan ve Bütçe Komisyonu Genel Kurul oylaması olmadan ek bütçe kanunu çıkarabilir.",
				"Geçici bütçe kanunları Genel Kurulda gizli oyla ve 2/3 çoğunlukla kabul edilir."
			], 0, "2709 m.161/5 ve m.163 uyarınca bütçelerle verilen ödenekler yalnızca kanunla artırılabilir veya bütçeler arası aktarmaya konu edilebilir; harcanabilecek miktar sınırının CBK ile aşılabileceğine dair hüküm dahi bütçe kanununa konulamaz. (Yalnız 5018 m.21 kapsamındaki kurum içi belirli sınırlı aktarmalar kanuni izne dayalıdır).", "2709 m.161, 163 · 5018 m.21"),
			qKarma(12, 14, "İleri", "2709 sayılı Anayasanın 164. maddesi ve 6085 sayılı Sayıştay Kanunu çerçevesinde TBMM adına yapılan mali denetime ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Sayıştay, merkezî yönetim bütçesi kapsamındaki kamu idareleri ile sosyal güvenlik kurumlarının bütün gelir ve giderleri ile mallarını Türkiye Büyük Millet Meclisi adına denetlemekle görevlidir.",
				"Mahalli idarelerin hesap ve işlemlerinin denetimi ve kesin hükme bağlanması da Sayıştay tarafından yapılır.",
				"Sayıştay’ın kesin hükümleri hakkında ilgililer yazılı bildirim tarihinden itibaren 15 gün içinde bir kereye mahsus olmak üzere karar düzeltilmesi isteminde bulunabilirler.",
				"Sayıştay kararlarına karşı idari yargı yoluna başvurulamaz.",
				"Sayıştay denetimine tabi olan idari makamların gizli nitelikteki Devlet mallarına ilişkin hesapları da Sayıştay tarafından değil TBMM Dilekçe Komisyonunca kesin hükme bağlanır."
			], 4, "2709 m.160/2’ye göre TSK elindeki Devlet mallarının TBMM adına denetlenmesi usulü bile millî savunma hizmetlerinin gerektirdiği gizlilik esaslarına uygun olarak \"kanunla\" Sayıştay çerçevesinde düzenlenir (6085 sy. Kanun uyarınca gizlilik kaydıyla denetlenir); TBMM Dilekçe Komisyonu kesin hüküm vermez.", "2709 m.160, 164 · 6085 m.4, 54"),
			qKarma(12, 15, "İleri", "584 sayılı TBMM İçtüzüğünün 107–114. maddeleri uyarınca Meclis soruşturması önergesi ile Meclis araştırması önergesinin karşılaştırılması bakımından aşağıdakilerden hangisi doğrudur?", [
				"Meclis araştırması önergesi siyasi parti grupları veya en az 20 milletvekilince verilebilir ve görüşmeler işaretle oylamayla sonuçlanırken; Meclis soruşturması önergesi için TBMM üye tamsayısının salt çoğunluğu (301) gerekir, siyasi parti grupları önerge veremez ve oylamalar gizli oyla yapılır.",
				"Her iki önerge türü de en az 20 milletvekiliyle verilebilir ve gizli oyla oylanır.",
				"Meclis soruşturması komisyonu 3 ay + 1 ay sürede, Meclis araştırması komisyonu ise 2 ay + 1 ay sürede rapor verir.",
				"Meclis araştırması yalnız yürütmenin cezai sorumluluğunu tespit edip Yüce Divana sevk etmek için açılır.",
				"Meclis soruşturması önergesi için 120 milletvekilinin imzası yeterlidir."
			], 0, "Karşılaştırma: Meclis araştırması 20 MV veya parti grubunca istenir, komisyon süresi 3 ay + 1 aydır, işaret oyuyla karar verilir. Meclis soruşturması ise yalnız üye tamsayısının salt çoğunluğu (301 MV) imzasıyla verilir (parti grupları önerge veremez, görüşemez), komisyon süresi 2 ay + 1 aydır ve açılması (360) ile Yüce Divana sevki (400) gizli oyla yapılır.", "2709 m.98, 100, 105, 106 · 584 m.102–114"),
			qKarma(12, 16, "Orta", "2709 sayılı Anayasa m.165 ve 3346 sayılı Kanun kapsamında Kamu İktisadi Teşebbüslerinin (KİT) TBMM tarafından denetimine ilişkin esaslar hangi kurum ve komisyon aracılığıyla yürütülür?", [
				"TBMM Kamu İktisadi Teşebbüsleri Komisyonu ve Sayıştay denetim raporları çerçevesinde",
				"Kamu Denetçiliği Kurumu Genel Kurulu tarafından",
				"TİHEK ve Rekabet Kurulu ortak toplantısıyla",
				"Yüksek Seçim Kurulu Denetim Dairesince",
				"Yargıtay Hukuk Genel Kurulu tarafından"
			], 0, "2709 m.165 ve 3346 sayılı Kanun ile 584 m.20 uyarınca sermayesinin yarısından fazlası doğrudan doğruya veya dolaylı olarak Devlete ait olan kamu kuruluş ve ortaklıklarının TBMM’ce denetlenmesi esasları kanunla (3346) düzenlenir; bu görev Sayıştay raporlarıyla birlikte TBMM KİT Komisyonu eliyle yürütülür.", "2709 m.165 · 3346 m.1 · 584 m.20"),
			qKarma(12, 17, "İleri", "584 sayılı TBMM İçtüzüğünün 114. maddesinin ikinci fıkrası uyarınca Cumhurbaşkanı hakkında bir suç işlediği iddiasıyla verilen Meclis soruşturması önergesinin Genel Kurul gündemine alınma ve görüşülme takvimi nasıldır?", [
				"Önerge derhal TBMM’nin bilgisine sunulur, soruşturulması istenen Cumhurbaşkanına bildirilir, bilgisine sunulmasından başlayarak 7 gün sonraki birleşimin gündemine alınır ve her durumda en geç 1 ay içinde görüşülür.",
				"Önerge Başkanlığa verildiği gün hiç beklenmeden aynı oturumda gizli oyla karara bağlanır.",
				"Önerge öncelikle Anayasa Mahkemesi Başkanlık Divanının ön iznine gönderilir ve 60 gün beklenir.",
				"Önerge yalnızca tatil döneminden sonraki ilk yasama yılında görüşülebilir.",
				"Cumhurbaşkanı Genel Kurul veya komisyon aşamalarında hiçbir şekilde yazılı savunma gönderemez."
			], 0, "584 m.114/2’ye göre \"Meclis, önergeyi her durumda en geç bir ay içinde görüşür. Bu önerge derhal Türkiye Büyük Millet Meclisinin bilgisine sunulur; soruşturulması istenen Cumhurbaşkanına bildirilir ve Türkiye Büyük Millet Meclisinin bilgisine sunulmasından başlayarak yedi gün sonraki birleşimin gündemine alınır.\" Ayrıca m.114/11 uyarınca Cumhurbaşkanı isterse savunmasını yazılı olarak da gönderebilir ve bu savunma Genel Kurulda aynen okunur.", "2709 m.105 · 584 m.114"),
			qKarma(12, 18, "İleri", "2709 sayılı Anayasanın 164. maddesi ve 5018 sayılı Kanun kapsamında bir yasama yılı sonunda kesin hesap kanun teklifi ve genel uygunluk bildiriminin Meclise sunulmuş olmasına rağmen, ilgili bakanlık hesaplarında hukuka aykırılık tespit eden Sayıştay ile vergi/mali sorumluluk konusunda inceleme yapan Danıştay arasında karar uyuşmazlığı doğmuştur. Anayasanın 160. maddesi gereğince hangi yargı/denetim organının kararı esas alınır?", [
				"Vergi, benzeri mali yükümlülükler ve ödevler hakkında Danıştay ile Sayıştay kararları arasındaki uyuşmazlıklarda Danıştay kararları esas alınır.",
				"Her türlü uyuşmazlıkta mutlaka Sayıştay Genel Kurulu kararı esas alınır.",
				"Uyuşmazlığı TBMM Hesapları İnceleme Komisyonu nihai olarak çözer.",
				"Karar uyuşmazlığı Yüksek Seçim Kurulunca karara bağlanır.",
				"Vergi uyuşmazlıklarında Cumhurbaşkanlığı Strateji ve Bütçe Başkanlığı kesin karar verir."
			], 0, "2709 m.160/3’ün açık hükmü: \"Vergi, benzeri mali yükümlülükler ve ödevler hakkında Danıştay ile Sayıştay kararları arasındaki uyuşmazlıklarda Danıştay kararları esas alınır.\"", "2709 m.160/3 · 6085 m.52"),
			qKarma(12, 19, "İleri", "2709 sayılı Anayasanın 161. maddesi ve 5018 sayılı Kamu Malî Yönetimi ve Kontrol Kanununun \"bütçe türleri ve kapsamı\" hükümleri birlikte değerlendirildiğinde aşağıdakilerden hangisi 5018 sayılı Kanuna ekli cetvellerde yer alan \"merkezî yönetim bütçesi\" kapsamındaki idarelerden biri değildir?", [
				"Belediyeler ve il özel idareleri (mahallî idareler)",
				"Genel bütçe kapsamındaki kamu idareleri (I sayılı cetvel — TBMM, Cumhurbaşkanlığı, Bakanlıklar, Yüksek Mahkemeler vb.)",
				"Özel bütçeli idareler (II sayılı cetvel — Üniversiteler, YÖK, KDK, TÜBİTAK vb.)",
				"Düzenleyici ve denetleyici kurumlar (III sayılı cetvel — RTÜK, BDDK, EPDK, KVKK vb.)",
				"Sayıştay ve Anayasa Mahkemesi bütçeleri (I sayılı cetvel)"
			], 0, "5018 sayılı Kanun m.12 uyarınca Merkezî Yönetim Bütçesi I sayılı cetvel (Genel Bütçe), II sayılı cetvel (Özel Bütçeli İdareler) ve III sayılı cetvelden (Düzenleyici ve Denetleyici Kurumlar) oluşur. Mahallî idareler (belediyeler, il özel idareleri ve bunların birlikleri) ile Sosyal Güvenlik Kurumları (IV sayılı cetvel) merkezî yönetim bütçesi dışındadır.", "2709 m.161 · 5018 m.12"),
			qKarma(12, 20, "İleri", "Bir milletvekili Genel Kurulda bütçe kanun teklifinin tümü ve maddeleri görüşülürken kendi ilindeki bir hastanenin yapımı için bütçeye 500 milyon TL yeni ödenek eklenmesine dair değişiklik önergesi sunmuş ve ayrıca bütçe kanununun tümünün oylamasında gizli oylama yapılmasını teklif etmiştir. 2709 m.161 ve 584 m.142, 147 ışığında TBMM Başkanlığının tutumu ne olmalıdır?", [
				"Her iki istemi de reddetmelidir; çünkü Anayasa m.161/6 gereğince Genel Kurulda üyeler gider artırıcı öneride bulunamaz ve İçtüzük m.142–147 uyarınca bütçe kanununun oylanması zorunlu olarak açık oyla yapılır, gizli oylama yapılamaz.",
				"Gider artırıcı önergeyi oylamaya sunmalı ancak gizli oylama talebini kabul etmelidir.",
				"Her iki istemi de 20 milletvekili imzası varsa Genel Kurulun takdirine bırakmalıdır.",
				"Bütçe önergelerini yalnız KİT Komisyonuna havale etmelidir.",
				"Milletvekiline gider artırıcı önerge verdiği için Meclisten geçici çıkarma cezası vermelidir."
			], 0, "2709 m.161/6 gereği Genel Kurulda üyeler gider artırıcı veya gelir azaltıcı önerge veremezler. Ayrıca 584 m.142 bütçe kanununun açık oylamaya tabi olduğunu belirtir ve m.147/1 gereği açık oylamanın zorunlu olduğu hallerde gizli oylama yapılamaz!", "2709 m.161/6 · 584 m.142, 147")
		]
	},
	{
		id: "anayasa-karma-13",
		testNumber: 13,
		title: "Karma Test 13 · Cumhurbaşkanlığı Makamı, Vekâlet, Yardımcılar, Bakanlar ve Yüce Divan",
		articleRange: "2709 m.101–106 · 6271 · 1 CBK · 584 · 6216",
		focusSummary: "Cumhurbaşkanı seçilme yeterliği ve iki dönem kuralı, makamın boşalması halinde 45 gün ve 1 yıl eşiği, Cumhurbaşkanı yardımcıları ve bakanların atanması/ant içmesi/cezai sorumluluğu, 301-360-400 Yüce Divan nisapları ve 6216 m.57 yargılama süresi.",
		durationMinutes: 25,
		questions: [
			qKarma(13, 1, "İleri", "2709 sayılı Anayasanın 101. ve 116. maddeleri ile 6271 sayılı Cumhurbaşkanı Seçimi Kanunu birlikte değerlendirildiğinde, Cumhurbaşkanının görev süresi ve yeniden seçilebilme sınırına ilişkin aşağıdaki ifadelerden hangisi doğrudur?", [
				"Cumhurbaşkanı kırk yaşını doldurmuş, yükseköğrenim yapmış, milletvekili seçilme yeterliliğine sahip Türk vatandaşları arasından halk tarafından beş yıl için seçilir; bir kimse en fazla iki defa Cumhurbaşkanı seçilebilir.",
				"Cumhurbaşkanının ikinci döneminde TBMM üye tamsayısının 3/5 çoğunluğu ile seçimlerin yenilenmesine karar vermesi hâlinde dahi görevdeki Cumhurbaşkanı üçüncü kez aday olamaz.",
				"Cumhurbaşkanı seçilen milletvekilinin Türkiye Büyük Millet Meclisi üyeliği, yeni Cumhurbaşkanı seçildikten sonraki ilk yasama yılının başında sona erer.",
				"Cumhurbaşkanlığına aday gösterebilmek için siyasi parti grupları dışındaki tek başına ya da birlikte son genel seçimlerde toplam geçerli oyların en az %10’unu almış partilerin desteği zorunludur.",
				"Seçmenler tarafından Cumhurbaşkanlığına aday gösterme işlemi yalnızca en az 500.000 seçmenin noter onaylı imzasıyla gerçekleştirilebilir."
			], 0, "2709 m.101/1-2 ve 6271 m.6 uyarınca Cumhurbaşkanı 40 yaşını doldurmuş, yükseköğrenim yapmış, milletvekili seçilme yeterliğine sahip Türk vatandaşları arasından doğrudan halk tarafından 5 yıl için seçilir ve bir kimse en fazla iki defa seçilebilir. Ancak m.116/3 istisnasına göre Cumhurbaşkanının ikinci döneminde TBMM seçimlerin yenilenmesine (3/5 = 360 çoğunlukla) karar verirse Cumhurbaşkanı bir defa daha aday olabilir. Seçilenin MV üyeliği seçildiği anda (mazbata/kesinleşme) sona erer; parti barajı tek başına veya birlikte %5’tir; seçmen imzası 100.000’dir.", "2709 m.101, 116 · 6271 m.3, 6, 8/A"),
			qKarma(13, 2, "İleri", "6271 sayılı Cumhurbaşkanı Seçimi Kanunu ve 2709 sayılı Anayasanın 101. maddesine göre, Cumhurbaşkanlığı seçiminin iki turlu yapısı ile ikinci tura geçmeden önce adaylardan birinin ölümü veya seçilme yeterliliğini kaybetmesi hâlinde uygulanacak usul aşağıdakilerden hangisidir?", [
				"İlk oylamada geçerli oyların salt çoğunluğu sağlanamazsa iki hafta sonraki pazar günü ikinci oylama yapılır; ikinci oylamaya katılmaya hak kazanan adaylardan birinin ölümü hâlinde ikinci oylama, boşalan adaylığın birinci oylamadaki sıraya göre ikame edilmesi suretiyle gerçekleştirilir.",
				"İlk oylamada geçerli oyların salt çoğunluğu sağlanamazsa bir hafta sonraki pazar günü ikinci oylama yapılır ve üçüncü sıradaki aday da ikinci oylamaya davet edilir.",
				"İkinci oylamaya katılmaya hak kazanan iki adaydan birinin ölümü hâlinde seçim tamamen iptal edilir ve 90 gün sonra ilk tur yeniden başlar.",
				"İkinci oylamaya tek aday kalırsa seçim doğrudan referandum olmaksızın YSK kararıyla kesinleşir ve oy verme işlemi yapılmaz.",
				"Cumhurbaşkanı seçimi birinci turunda oyların en az %45’ini alan aday mutlak surette seçilmiş sayılır."
			], 0, "2709 m.101/3-4 ve 6271 m.4 uyarınca genel oyla yapılacak seçimde geçerli oyların salt çoğunluğunu alan aday Cumhurbaşkanı seçilir; sağlanamazsa bu oylamayı izleyen ikinci pazar günü ikinci oylama yapılır. İkinci oylamaya katılmaya hak kazanan adaylardan birinin herhangi bir nedenle seçime katılmaması (ölüm/çekilme/yeterlik kaybı) hâlinde ikinci oylama, boşalan adaylığın birinci oylamadaki sıraya göre ikame edilmesi suretiyle yapılır; ikinci oylamaya tek adayın kalması hâlinde ise bu oylama referandum şeklinde gerçekleştirilir.", "2709 m.101/3-5 · 6271 m.4"),
			qKarma(13, 3, "Orta", "2709 sayılı Anayasanın 106. maddesi ve 1 sayılı Cumhurbaşkanlığı Teşkilatı Hakkında Cumhurbaşkanlığı Kararnamesi hükümleri birlikte dikkate alındığında, Cumhurbaşkanlığı makamının boşalması veya Cumhurbaşkanının geçici olarak görevinden ayrılması durumunda vekâlet ve seçim takvimine ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Cumhurbaşkanının hastalık ve yurt dışına çıkma gibi sebeplerle geçici olarak görevinden ayrılması hâllerinde, Cumhurbaşkanı yardımcısı Cumhurbaşkanına vekâlet eder ve Cumhurbaşkanına ait yetkileri kullanır.",
				"Cumhurbaşkanlığı makamının herhangi bir nedenle boşalması hâlinde kırk beş gün içinde Cumhurbaşkanı seçimi yapılır; yenisi seçilene kadar Cumhurbaşkanı yardımcısı Cumhurbaşkanlığına vekâlet eder.",
				"Genel seçime bir yıl veya daha az kalmışsa Türkiye Büyük Millet Meclisi seçimi de Cumhurbaşkanı seçimi ile birlikte yenilenir.",
				"Genel seçime bir yıldan fazla kalmışsa seçilen Cumhurbaşkanı, Türkiye Büyük Millet Meclisi seçim tarihine kadar görevine devam eder ve bu şekilde kalan süreyi tamamlayan Cumhurbaşkanı açısından bu süre dönemden sayılmaz.",
				"Cumhurbaşkanlığı makamının boşalması hâlinde yeni Cumhurbaşkanı seçilinceye kadar Cumhurbaşkanına TBMM Başkanı vekâlet eder."
			], 4, "2017 Anayasa değişikliği öncesinde Cumhurbaşkanına TBMM Başkanı vekâlet etmekteydi; ancak yürürlükteki 2709 m.106/2-3 gereğince hem boşalma hem de hastalık/yurt dışına çıkma hâllerinde Cumhurbaşkanına TBMM Başkanı değil, Cumhurbaşkanı yardımcısı (birden fazla yardımcı varsa en yaşlısı veya görevlendirilen) vekâlet eder ve Cumhurbaşkanına ait yetkileri kullanır. 45 gün ve 1 yıl eşiği kuralları A, B, C, D seçeneklerinde doğru verilmiştir.", "2709 m.106/2-3 · 6271 m.3 · 1 CBK m.2"),
			qKarma(13, 4, "İleri", "Cumhurbaşkanı yardımcıları ve bakanların atanması, statüsü, siyasi sorumluluğu ve ant içme usulüne ilişkin 2709 m.106 ve 584 sayılı TBMM İçtüzüğü m.3 birlikte incelendiğinde aşağıdakilerden hangisi doğrudur?", [
				"Cumhurbaşkanı seçildikten sonra bir veya daha fazla Cumhurbaşkanı yardımcısı atayabilir; Cumhurbaşkanı yardımcıları ve bakanlar milletvekili seçilme yeterliliğine sahip olanlar arasından Cumhurbaşkanı tarafından atanır ve görevden alınır.",
				"Bakanlar yalnız milletvekilleri arasından atanabilir ve bakan atanan milletvekilinin yasama dokunulmazlığı askıya alınmakla birlikte Meclis üyeliği devam eder.",
				"Cumhurbaşkanı yardımcıları ve bakanlar göreve başlamadan önce Anayasa Mahkemesi Genel Kurulu önünde ant içerler.",
				"TBMM Genel Kurulu, üye tamsayısının 3/5 çoğunluğu ile kabul edeceği güvensizlik önergesiyle bir bakanı görevden düşürebilir.",
				"Cumhurbaşkanı yardımcıları ve bakanlar görevleriyle ilgili işlemlerden dolayı TBMM’ye karşı siyasal olarak sorumludur."
			], 0, "2709 m.106/1, 4, 5 ve 584 m.3 uyarınca: CB bir veya daha fazla yardımcı atayabilir; yardımcılar ve bakanlar MV seçilme yeterliliğine sahip olanlar arasından CB tarafından atanır ve görevden alınır; MV atanırsa TBMM üyeliği kesilir (ancak yasama dokunulmazlığından m.106/10 gereği yararlanırlar). Göreve başlarken m.81’deki yazılı metin üzerinden TBMM önünde ant içerler (584 m.3). CB’ye karşı sorumludurlar; TBMM’nin gensoru/güvensizlik oyuyla bakan düşürme yetkisi kaldırılmıştır.", "2709 m.106 · 584 m.3"),
			qKarma(13, 5, "İleri", "2709 sayılı Anayasanın 105. ve 106. maddeleri ile 584 sayılı TBMM İçtüzüğünün ilgili hükümleri uyarınca, Cumhurbaşkanı, Cumhurbaşkanı yardımcıları ve bakanların görevleriyle ilgili suç iddiasıyla Yüce Divana sevk sürecinde aranan Meclis nisapları aşağıdakilerden hangisinde doğru sırayla verilmiştir?", [
				"Soruşturma açılması istemi: 301 — Soruşturma açılması kararı: 360 — Yüce Divana sevk kararı: 400",
				"Soruşturma açılması istemi: 200 — Soruşturma açılması kararı: 301 — Yüce Divana sevk kararı: 360",
				"Soruşturma açılması istemi: 301 — Soruşturma açılması kararı: 400 — Yüce Divana sevk kararı: 450",
				"Soruşturma açılması istemi: 120 — Soruşturma açılması kararı: 360 — Yüce Divana sevk kararı: 400",
				"Soruşturma açılması istemi: 360 — Soruşturma açılması kararı: 400 — Yüce Divana sevk kararı: 450"
			], 0, "2709 m.105/2-4 ve m.106/5-7 uyarınca hem Cumhurbaşkanı hem de görevleriyle ilgili suç işledikleri iddiasıyla Cumhurbaşkanı yardımcıları ve bakanlar hakkında: (1) Soruşturma açılması istemi TBMM üye tamsayısının salt çoğunluğunun (301) vereceği önergeyle istenir; (2) Meclis, önergeyi en geç bir ay içinde görüşür ve üye tamsayısının 3/5’inin (360) gizli oyuyla soruşturma açılmasına karar verebilir; (3) Soruşturma komisyonu raporunun sunumundan sonra Genel Kurul üye tamsayısının 2/3’ünün (400) gizli oyuyla Yüce Divana sevk kararı alabilir.", "2709 m.105, 106 · 584 m.107–113"),
			qKarma(13, 6, "İleri", "2709 sayılı Anayasanın 105. maddesi ve 584 sayılı TBMM İçtüzüğüne göre, Cumhurbaşkanı hakkında Meclis soruşturması açılmasına karar verilmesi hâlinde kurulacak soruşturma komisyonunun yapısı ve çalışma takvimiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Soruşturma, Meclisteki siyasi partilerin güçleri oranında komisyona verebilecekleri üye sayısının üç katı olarak gösterecekleri adaylar arasından her siyasi parti için ayrı ayrı ad çekme suretiyle kurulacak on beş kişilik bir komisyon tarafından yapılır.",
				"Komisyon, soruşturma sonucunu belirten raporunu iki ay içinde Meclis Başkanlığına sunar; soruşturmanın bu sürede bitirilememesi hâlinde komisyona bir aylık yeni ve kesin bir süre verilir.",
				"Rapor Başkanlığa verildiği tarihten itibaren on gün içinde dağıtılır, dağıtımından itibaren on gün içinde Genel Kurulda görüşülür.",
				"Hakkında soruşturma açılmasına karar verilen Cumhurbaşkanı bu süreç içinde seçimlerin yenilenmesine karar verebilir.",
				"Yüce Divana sevk kararı alınması hâlinde dosya en geç yedi gün içinde Anayasa Mahkemesine gönderilir."
			], 3, "2709 m.105/5 uyarınca hakkında soruşturma açılmasına karar verilen Cumhurbaşkanı, seçimlerin yenilenmesine karar veremez. Bu yasak, Cumhurbaşkanının cezai soruşturma sürecini seçim kararıyla kesintiye uğratmasını önlemeye yöneliktir. Diğer tüm seçeneklerdeki komisyon kuruluş usulü (15 üye, ad çekme), 2+1 aylık rapor süresi, 10+10 günlük dağıtım ve görüşme takvimi ile 6216 m.57/584’teki 7 günlük dosya intikali doğrudur.", "2709 m.105/3-5 · 584 m.109–112"),
			qKarma(13, 7, "İleri", "6216 sayılı Anayasa Mahkemesinin Kuruluşu ve Yargılama Usulleri Hakkında Kanunun 57. maddesi (7551 sayılı Kanun değişikliği dahil) ve 2709 sayılı Anayasanın 105–106. maddeleri birlikte incelendiğinde, Yüce Divan yargılaması ve görevden düşme sonucuna ilişkin aşağıdaki ifadelerden hangisi doğrudur?", [
				"Yüce Divan yargılaması Anayasa Mahkemesince üç ay içinde tamamlanır; bu sürede tamamlanamazsa ilave üç aylık ek süre içinde kesin olarak sonuçlandırılır; Yüce Divanda seçilmeye engel bir suçtan mahkûm edilen Cumhurbaşkanının, yardımcısının veya bakanın görevi sona erer.",
				"Yüce Divan yargılamasının üç ay içinde tamamlanamaması hâlinde dosya zamanaşımından düşer ve ek süre verilemez.",
				"Yüce Divanda yargılanan bir bakan hakkında herhangi bir adli para cezasına hükmedilmesi durumunda dahi bakanlık görevi otomatik olarak sona erer.",
				"Yüce Divan kararlarına karşı Yargıtay Ceza Genel Kuruluna temyiz başvurusunda bulunulabilir.",
				"Görevde bulunduğu sırada işlediği iddia edilen kişisel suçlardan dolayı Cumhurbaşkanı yardımcıları hiçbir şekilde yasama dokunulmazlığından yararlanamaz."
			], 0, "2709 m.105/6 ve m.106/8’de öngörülen 3 ay + ilave 3 ay kuralı, 2025 yılında 7551 sayılı Kanunla 6216 m.57’ye de işlenmiştir (\"üç ay içinde tamamlanır, bu sürede tamamlanamadığı takdirde ilave üç aylık ek süre içinde kesin olarak sonuçlandırılır\"). Yüce Divanda yalnızca \"seçilmeye engel bir suçtan\" mahkûmiyet hâlinde görev sona erer. Yüce Divan kararlarına karşı yeniden inceleme yalnız AYM Genel Kurulunda istenir ve kararı kesindir (m.148/7). CB yardımcıları ve bakanlar kişisel suçlarında m.83 dokunulmazlığından yararlanırlar (m.106/10).", "2709 m.105/6, 106/8-10, 148/7 · 6216 m.57"),
			qKarma(13, 8, "Orta", "2709 sayılı Anayasanın 106. maddesinin 9. fıkrası ile 6216 sayılı Kanun hükümleri birlikte değerlendirildiğinde, görevi sona eren Cumhurbaşkanı yardımcıları ve bakanların yargılanma usulü hakkında aşağıdakilerden hangisi doğrudur?", [
				"Görevi sona erdikten sonra da görevleriyle ilgili suçlardan dolayı haklarında 106. maddedeki Meclis soruşturması usulü uygulanmaya devam eder; Yüce Divanda yargılanırlar.",
				"Görevi sona eren bakanlar görevleriyle ilgili suçlardan dolayı doğrudan Ağır Ceza Mahkemesinde yargılanırlar.",
				"Görevi sona erdikten sonra bakanların görevleriyle ilgili suçlarında soruşturma izni Adalet Bakanı tarafından verilir.",
				"Görevi sona eren Cumhurbaşkanı yardımcıları hakkında Meclis soruşturması açılamaz; yalnızca Danıştay 1. Dairesi yetkilidir.",
				"Görevi sona erdikten sonra işledikleri kişisel suçlar için de mutlaka Yüce Divana sevk kararı gerekir."
			], 0, "2709 m.106/9 açıkça \"Görevde bulundukları sürede görevleriyle ilgili işledikleri iddia edilen suçlardan dolayı, görevleri bittikten sonra da beşinci, altıncı ve yedinci fıkra hükümleri uygulanır\" diyerek eski Cumhurbaşkanı yardımcıları ve bakanların görev suçları için de TBMM soruşturma mekanizması (301-360-400) ve Yüce Divan yargılamasını korumaktadır. Görevleri bittikten sonra işledikleri kişisel suçlar ise genel hükümlere tabidir.", "2709 m.106/9 · 6216 m.57"),
			qKarma(13, 9, "Orta", "2709 sayılı Anayasanın 101. ve 106. maddeleri çerçevesinde, bir milletvekilinin bakan olarak atanması ile Türkiye Büyük Millet Meclisi Başkanlık Divanı üyesinin bakan olarak atanması arasında milletvekilliği statüsü bakımından doğan hukuki sonuç aşağıdakilerden hangisidir?", [
				"Her iki hâlde de milletvekilinin TBMM üyeliği bakan olarak atandığı anda sona erer.",
				"TBMM Başkanlık Divanı üyesi bakan atanırsa üyeliği sürer, düz milletvekili atanırsa üyeliği sona erer.",
				"Bakan atanan milletvekilinin TBMM üyeliği yalnız bakanlık görevi devam ettiği sürece askıda kalır; bakanlıktan ayrılınca milletvekilliğine geri döner.",
				"Bakan atanan milletvekilinin TBMM üyeliğinin düşmesi için TBMM Genel Kurulunun salt çoğunlukla karar alması gerekir.",
				"Cumhurbaşkanı yardımcısı atanan milletvekilinin üyeliği sona ermezken yalnız bakan atananların üyeliği sona erer."
			], 0, "2709 m.106/4 açık kuralı uyarınca: \"Türkiye Büyük Millet Meclisi üyeleri, Cumhurbaşkanı yardımcısı veya bakan olarak atanırlarsa üyelikleri sona erer.\" Başkanlık Divanı üyesi olsun ya da olmasın milletvekilliği sıfatının bakanlığa veya Cumhurbaşkanı yardımcılığına atanmayla birlikte kendiliğinden kesin olarak sona ermesi, sert kuvvetler ayrılığı (yasama-yürütme bağdaşmazlığı) ilkesinin zorunlu sonucudur ve görev bitince milletvekilliğine geri dönüş mümkün değildir.", "2709 m.106/4"),
			qKarma(13, 10, "İleri", "Cumhurbaşkanı yardımcıları ve bakanların görevleriyle ilgili olmayan kişisel suçları hakkında yürütülecek ceza muhakemesi süreci, 2709 m.106/10 ve m.83 çerçevesinde nasıl işler?", [
				"Cumhurbaşkanı yardımcıları ve bakanlar görevleriyle ilgili olmayan suçlarda yasama dokunulmazlığına ilişkin hükümlerden yararlanır; dokunulmazlığın kaldırılmasına TBMM karar verir.",
				"Kişisel suçlarında haklarında 4483 sayılı Memurlar ve Diğer Kamu Görevlilerinin Yargılanması Hakkında Kanun uyarınca Cumhurbaşkanı izin verir.",
				"Kişisel suçlarında doğrudan Cumhuriyet başsavcılığınca tutuklama kararı verilerek yargılanırlar; Meclisten izin alınmaz.",
				"Kişisel suçlarında Yargıtay 3. Ceza Dairesi tek dereceli olarak doğrudan soruşturma yürütür.",
				"Kişisel suçları nedeniyle dokunulmazlıklarının kaldırılması için Meclis üye tamsayısının 2/3 (400) çoğunluğu şarttır."
			], 0, "2709 m.106/10 uyarınca: \"Cumhurbaşkanı yardımcıları ve bakanlar, görevleriyle ilgili olmayan suçlarda yasama dokunulmazlığına ilişkin hükümlerden yararlanır.\" Dolayısıyla m.83 gereği ağır cezayı gerektiren suçüstü hâli ve m.14’teki durumlar (seçimden önce soruşturulmasına başlanmak kaydıyla) dışında TBMM Genel Kurulunun basit çoğunlukla dokunulmazlık kaldırma kararı olmadan tutulamaz, sorguya çekilemez, tutuklanamaz ve yargılanamazlar.", "2709 m.106/10, 83"),
			qKarma(13, 11, "Orta", "2709 sayılı Anayasanın 104. maddesi ve 1 sayılı Cumhurbaşkanlığı Teşkilatı Hakkında Cumhurbaşkanlığı Kararnamesi ışığında, Cumhurbaşkanının \"Devlet Başkanı\" sıfatından doğan görev ve yetkileri arasında aşağıdakilerden hangisi yer almaz?", [
				"Türkiye Cumhuriyetini ve Türk Milletinin birliğini temsil etmek; Anayasanın uygulanmasını, Devlet organlarının düzenli ve uyumlu çalışmasını temin etmek",
				"Yabancı devletlere Türkiye Cumhuriyetinin temsilcilerini göndermek, Türkiye Cumhuriyetine gönderilecek yabancı devlet temsilcilerini kabul etmek",
				"Milletlerarası antlaşmaları onaylamak ve yayımlamak",
				"Sürekli hastalık, sakatlık ve kocama sebebiyle belirli kişilerin cezalarını hafifletmek veya kaldırmak",
				"Türkiye Büyük Millet Meclisinin çıkardığı kanunları Anayasaya uygunluk açısından re’sen iptal etmek"
			], 4, "2709 m.104 uyarınca Cumhurbaşkanı Devleti ve Milletin birliğini temsil eder, diplomatik temsilci atar/kabul eder, uluslararası antlaşmaları onaylar/yayımlar ve sürekli hastalık, sakatlık, kocama sebebiyle özel af yetkisi kullanır. Kanunları Anayasaya aykırılık nedeniyle iptal etme yetkisi Cumhurbaşkanına değil, yalnızca Anayasa Mahkemesine aittir; Cumhurbaşkanı kanunu en çok 15 gün içinde bir daha görüşülmek üzere TBMM’ye geri gönderebilir veya yayımlandıktan sonra 60/10 gün içinde AYM’de iptal davası açabilir.", "2709 m.104, 150"),
			qKarma(13, 12, "İleri", "2709 sayılı Anayasanın 101. maddesi ile 6271 sayılı Cumhurbaşkanı Seçimi Kanunu uyarınca, Cumhurbaşkanı seçim takvimi ve seçilen adayın göreve başlama süreci hakkında aşağıdakilerden hangisi doğrudur?", [
				"Cumhurbaşkanı seçimi, görevdeki Cumhurbaşkanının görev süresinin dolmasından önceki altmış gün içinde tamamlanır; yeni seçilen Cumhurbaşkanı TBMM önünde ant içerek göreve başlar.",
				"Cumhurbaşkanı seçiminin tamamlanması görev süresinin dolmasından sonraki otuz gün içinde gerçekleşir.",
				"Yeni seçilen Cumhurbaşkanı, YSK’nın geçici sonuçları ilan etmesiyle birlikte ant içmeden tam yetkili olarak göreve başlar.",
				"Cumhurbaşkanı, Yargıtay Birinci Başkanlık Kurulu huzurunda ant içer.",
				"Cumhurbaşkanının görev süresi dolduğu hâlde yeni Cumhurbaşkanı seçilememişse mevcut Cumhurbaşkanının görevi derhal düşer ve TBMM Başkanı makamı devralır."
			], 0, "6271 m.3/1-2 ve 2709 m.103 uyarınca Cumhurbaşkanı seçimi, görev süresinin dolmasından önceki 60 gün içinde tamamlanır (TBMM ve CB seçimleri birlikte 5 yılda bir aynı gün yapılır; önceki CB yeni seçilen göreve başlayıncaya kadar görevine devam eder). Seçilen Cumhurbaşkanı m.103 gereği TBMM önünde ant içerek göreve başlar.", "2709 m.101, 103 · 6271 m.3"),
			qKarma(13, 13, "İleri", "2017 Anayasa değişikliği sonrasında yürütme organının yapısı ile 1 sayılı Cumhurbaşkanlığı Kararnamesindeki merkezî teşkilat unsurları değerlendirildiğinde aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Yürütme yetkisi ve görevi, Cumhurbaşkanı tarafından, Anayasaya ve kanunlara uygun olarak kullanılır ve yerine getirilir.",
				"Cumhurbaşkanı, Devlet başkanıdır ve bu sıfatla Türkiye Cumhuriyetini ve Türk Milletinin birliğini temsil eder.",
				"Bakanlıkların kurulması, kaldırılması, görevleri ve yetkileri, teşkilat yapısı ile merkez ve taşra teşkilatlarının kurulması Cumhurbaşkanlığı kararnamesi ile düzenlenir.",
				"Cumhurbaşkanı, bakanlar arasından Başbakan sıfatıyla bir koordinatör atayarak Bakanlar Kurulu toplantılarına başkanlık ettirebilir.",
				"Cumhurbaşkanı, üst kademe kamu yöneticilerini atar, görevlerine son verir ve bunların atanmalarına ilişkin usul ve esasları Cumhurbaşkanlığı kararnamesi ile düzenler."
			], 3, "2017 Anayasa değişikliği ile çift başlı yürütme (Cumhurbaşkanı + Başbakan/Bakanlar Kurulu) tamamen kaldırılarak tek başlı yürütme sistemine geçilmiştir. Başbakanlık ve Bakanlar Kurulu kurumları Anayasadan çıkarılmıştır; Cumhurbaşkanı yardımcılarına da \"Başbakan\" sıfatı veya Bakanlar Kurulu statüsü tanınmamıştır. Bakanlıkların kuruluşu ve teşkilatının CBK ile düzenlenmesi (m.106/son) ve üst kademe kamu yöneticilerinin atanması (m.104/9) doğrudur.", "2709 m.8, 104, 106 · 1 CBK"),
			qKarma(13, 14, "İleri", "1 sayılı Cumhurbaşkanlığı Teşkilatı Hakkında Cumhurbaşkanlığı Kararnamesinde yer alan Politika Kurulları ve Cumhurbaşkanlığı Ofislerinin hukuki konumuyla ilgili aşağıdaki ifadelerden hangisi doğrudur?", [
				"Politika kurulları doğrudan yürütme veya icra kararı alma yerine strateji geliştirme, politika önerileri sunma ve uygulamaları izleme işlevini Cumhurbaşkanına bağlı olarak yerine getirir.",
				"Politika kurulları TBMM tarafından seçilen üyelerden oluşur ve bakanlara bağlayıcı talimat verebilirler.",
				"Cumhurbaşkanlığı Ofislerinin kendi bütçesi ve kamu tüzelkişiliği bulunmadığından ayrı bir taşınır mal edinemezler.",
				"Politika kurullarının başkanı doğal üye olarak TBMM Başkanıdır.",
				"Cumhurbaşkanlığına bağlı tüm ofisler ve kurumlar Anayasanın 106. maddesi gereği yalnızca kanunla kurulabilir."
			], 0, "1 sayılı CBK’da düzenlenen Politika Kurulları (Eğitim ve Öğretim, Ekonomi, Güvenlik ve Dış Politikalar, Hukuk vb.) icrai bakanlık teşkilatı olmayıp Cumhurbaşkanlığına politika önerisi sunan ve izleme yapan danışma/strateji birimleridir; başkanlıkları Cumhurbaşkanına aittir (Başkanvekilleri atanır). Cumhurbaşkanlığı Ofisleri ise kamu tüzelkişiliğini haiz, idari ve mali özerkliğe sahip özel bütçeli kuruluşlardır; m.123/3 gereği kamu tüzelkişiliği kanunla veya CBK ile kurulabilir.", "2709 m.104, 123/3 · 1 CBK m.20–38, 525"),
			qKarma(13, 15, "İleri", "2709 sayılı Anayasanın 101. maddesi ile 6271 sayılı Kanun çerçevesinde, \"birinci turda geçerli oyların %48’ini alan Aday X, %32’sini alan Aday Y ve %20’sini alan Aday Z\" senaryosunda, ikinci tur oylamasından 3 gün önce Aday Y’nin vefat etmesi hâlinde hukuki sonuç ne olur?", [
				"İkinci oylama, boşalan adaylığın birinci oylamadaki sıraya göre ikame edilmesiyle Aday X ile Aday Z arasında gerçekleştirilir.",
				"Seçim takvimi sıfırlanarak 45 gün sonra yeniden birinci tur oylaması yapılır.",
				"Aday X birinci turda en yüksek oyu aldığı için ikinci oylama yapılmaksızın Cumhurbaşkanı ilan edilir.",
				"İkinci oylama yalnızca Aday X’in katılımıyla referandum şeklinde yapılır; Aday Z ikinci tura yükselemez.",
				"Ölen Aday Y’nin partisi başka bir kişiyi doğrudan ikinci tura aday olarak bildirebilir."
			], 0, "2709 m.101/4 ve 6271 m.4/3 çok nettir: İkinci oylamaya katılmaya hak kazanan adaylardan birinin ölümü veya seçilme yeterliliğini kaybetmesi hâlinde ikinci oylama, boşalan adaylığın birinci oylamadaki sıraya göre ikame edilmesi suretiyle yapılır. Yani 3. sıradaki Aday Z, Aday Y’nin yerine ikinci oylamaya yükselir. Referandum ancak birinci oylamada ya da ikame edilebilecek başka aday kalmaması sonucu tek aday kaldığında uygulanır.", "2709 m.101/4 · 6271 m.4/3"),
			qKarma(13, 16, "Orta", "2709 sayılı Anayasanın 105. ve 106. maddelerine göre, Cumhurbaşkanı hakkında verilen Yüce Divana sevk önergesinin reddedilmesi veya soruşturma sürecinin işleyişiyle ilgili aşağıdakilerden hangisi doğrudur?", [
				"Cumhurbaşkanı hakkında soruşturma açılması istemini içeren önerge, en geç bir ay içinde görüşülür ve gizli oyla karara bağlanır; oylamada 360 oya ulaşılamazsa önerge reddedilmiş sayılır.",
				"Soruşturma açılması önergesi en az 120 milletvekilinin imzasıyla verilebilir.",
				"Soruşturma komisyonu üyeleri yalnızca iktidar ve ana muhalefet partilerinin grup başkanvekillerince doğrudan atanır.",
				"Yüce Divana sevk oylaması Genel Kurulda açık oyla yapılır.",
				"Cumhurbaşkanının görev süresi bittikten sonra görevde işlediği iddia edilen suçlardan dolayı Meclis soruşturması açılamaz."
			], 0, "2709 m.105/2-3 gereğince önerge TBMM üye tamsayısının salt çoğunluğuyla (301) verilir, en geç 1 ay içinde görüşülür ve üye tamsayısının 3/5’inin (360) gizli oyuyla soruşturma açılmasına karar verilebilir. Komisyon Meclisteki siyasi partilerin güçleri oranında gösterecekleri 3 kat aday arasından ad çekmeyle 15 üyeli kurulur. Yüce Divana sevk de 400 gizli oyla yapılır. Görevi biten Cumhurbaşkanı hakkında da görev süresi içindeki suçlarından ötürü m.105 usulü uygulanır (m.105/7).", "2709 m.105 · 584 m.107–111"),
			qKarma(13, 17, "İleri", "Cumhurbaşkanının görev süresinin dolmasına 10 ay kala görevinden istifa etmesi hâlinde, 2709 sayılı Anayasanın 106. maddesi uyarınca uygulanacak hukuki rejim aşağıdakilerden hangisinde doğru verilmiştir?", [
				"45 gün içinde yapılacak seçimde TBMM seçimi de Cumhurbaşkanı seçimiyle birlikte yenilenir; yenisi seçilinceye kadar Cumhurbaşkanı yardımcısı vekâlet eder.",
				"Yalnızca Cumhurbaşkanı seçimi yapılır; seçilen Cumhurbaşkanı kalan 10 aylık süreyi tamamlar ve bu süre dönemden sayılmaz.",
				"TBMM Başkanı 45 gün içinde Meclis içinden yeni bir Cumhurbaşkanı seçer.",
				"Genel seçime bir yıldan az kaldığı için yeni Cumhurbaşkanı seçimi yapılmaz; Cumhurbaşkanı yardımcısı kalan 10 ay boyunca asıl Cumhurbaşkanı sıfatıyla görev yapar.",
				"60 gün içinde yalnızca Cumhurbaşkanı seçimi yapılır ve seçilen Cumhurbaşkanı 5 yıl görev yapar."
			], 0, "2709 m.106/2-3 ayrımı çok önemlidir: Genel seçime 1 yıl veya daha az kalmışsa (örnekte 10 ay kalmıştır) 45 gün içinde Cumhurbaşkanı seçimiyle birlikte TBMM seçimi de yenilenir (ve yeni dönem 5 yıllık tam dönem olarak başlar). Sadece genel seçime 1 yıldan fazla kalmışsa yalnız Cumhurbaşkanı seçimi yapılır ve seçilen yeni Cumhurbaşkanı TBMM seçim tarihine kadar kalan süreyi tamamlayıp (dönemden sayılmadan) görev yapar.", "2709 m.106/2-3 · 6271 m.3"),
			qKarma(13, 18, "İleri", "2709 sayılı Anayasanın 104. maddesinde düzenlenen Cumhurbaşkanının sürekli hastalık, sakatlık ve kocama sebebiyle belirli kişilerin cezalarını hafifletmesi veya kaldırması yetkisi (\"özel af\") hakkında aşağıdakilerden hangisi doğrudur?", [
				"Bu yetki bireysel ve öznel nitelikte bir Cumhurbaşkanı kararıdır; TBMM’nin m.87’de öngörülen 3/5 çoğunluklu genel ve özel af yetkisinden farklı olarak belirli kişilere özgü sağlık/yaş nedenlerine dayanır ve kanun niteliğinde değildir.",
				"Bu yetkiyi kullanabilmek için Cumhurbaşkanının TBMM’den önceden üye tamsayısının salt çoğunluğuyla izin alması gerekir.",
				"Cumhurbaşkanı bu yetki kapsamında toplu olarak bir suç türünün tüm faillerini affeden genel düzenleme çıkarabilir.",
				"Cumhurbaşkanının bu yetkisi Yüce Divan tarafından verilen mahkûmiyet kararları üzerinde kesinlikle uygulanamaz.",
				"Bu işlem Anayasa Mahkemesinin norm denetimine tabi olan bir Cumhurbaşkanlığı kararnamesidir."
			], 0, "2709 m.104/16 ile tanınan yetki bireysel/idari nitelikte \"Cumhurbaşkanı kararı\"dır; sürekli hastalık, sakatlık ve kocama sebeplerine (Adli Tıp raporu vb. dayanaklarla) münhasırdır. Genel veya objektif nitelikte af çıkarma yetkisi yalnız TBMM’ye (m.87, üye tamsayısının 3/5’i ile kanunla; orman suçları hariç) aittir. Bireysel af işlemi CBK olmadığından AYM norm denetimine değil, idari işlem niteliği çerçevesinde değerlendirilir.", "2709 m.87, 104/16, 169/3"),
			qKarma(13, 19, "İleri", "1 sayılı Cumhurbaşkanlığı Teşkilatı Hakkında Cumhurbaşkanlığı Kararnamesi ve 2709 sayılı Anayasa m.106 birlikte değerlendirildiğinde, Bakan Yardımcılarının hukuki statüsü ile Bakanlıkların iç örgütlenmesi bakımından aşağıdakilerden hangisi doğrudur?", [
				"Bakan yardımcıları 106. maddede sayılan \"bakan\" statüsünde anayasal siyasi görevliler olmayıp 3 sayılı CBK I sayılı cetvelde yer alan üst kademe kamu yöneticileridir; bakanın emrinde ve ona yardımcı olmak üzere görev yaparlar.",
				"Bakan yardımcıları da bakanlar gibi TBMM önünde ant içerek göreve başlar ve görev suçlarından dolayı 106. maddeye göre doğrudan Yüce Divanda yargılanırlar.",
				"Bakan yardımcılarına milletvekillerine tanınan yasama dokunulmazlığı m.106/10 gereğince aynen uygulanır.",
				"Bakan yardımcılarını atama ve görevden alma yetkisi münhasıran ilgili bakana aittir.",
				"Bakanlıkların görev ve yetkileri yalnızca TBMM’nin çıkaracağı kanunlarla düzenlenebilir; bu alanda CBK çıkarılamaz."
			], 0, "Bakan yardımcıları 2017 anayasal çerçevesinde 1 CBK m.504 ve 3 CBK I sayılı cetvel uyarınca üst kademe kamu yöneticisi statüsünde olup Cumhurbaşkanı tarafından atanır ve görevden alınırlar. Anayasa m.106’daki ant içme, yasama dokunulmazlığı (m.106/10) ve Yüce Divan (m.106/5-9) hükümleri \"Cumhurbaşkanı yardımcıları ve bakanlar\" için öngörülmüştür; bakan yardımcıları için değil. Bakanlıkların kurulması, kaldırılması ve teşkilat yapısı m.106/son gereği CBK ile düzenlenir.", "2709 m.106 · 1 CBK m.504 · 3 CBK (I) Sayılı Cetvel"),
			qKarma(13, 20, "İleri", "6271 sayılı Cumhurbaşkanı Seçimi Kanununa göre, Cumhurbaşkanlığı seçiminin birinci turu için en az 100.000 seçmen tarafından aday gösterilmek isteyen bir vatandaşın adaylık başvuru sürecine ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Siyasi parti grupları ile tek başına veya birlikte en son yapılan milletvekili genel seçiminde toplam geçerli oyların en az %5’ini almış olan siyasi partiler Cumhurbaşkanı adayı gösterebilir.",
				"En az yüz bin seçmen de Yüksek Seçim Kurulunun belirlediği usul ve süre içinde ilçe seçim kurullarına başvurarak aday gösterebilir.",
				"Bir seçmen, aynı seçim döneminde birden fazla Cumhurbaşkanı adayı için teklifte bulunabilir.",
				"Cumhurbaşkanı adaylığına başvuruda aday gösterilen kişinin yazılı muvafakatinin bulunması zorunludur.",
				"Seçilme yeterliliğini taşıdığı YSK tarafından incelenen ve kesinleşen adaylar Resmî Gazete’de ilan edilir."
			], 2, "6271 sayılı Kanunun 8/A maddesi uyarınca her seçmen yalnız bir aday için teklifte bulunabilir; birden fazla aday için imza veremez. %5 oy barajı (tek başına veya birlikte), parti gruplarının aday göstermesi, 100.000 seçmen imzası (ilçe seçim kurullarına bizzat başvuru) ve adayın yazılı muvafakati 6271 m.7–8/A’nın temel kurallarıdır.", "2709 m.101/3 · 6271 m.7, 8, 8/A")
		]
	},
	{
		id: "anayasa-karma-14",
		testNumber: 14,
		title: "Karma Test 14 · Cumhurbaşkanlığı Kararnameleri, Kanun–CBK İlişkisi ve Yönetmelikler",
		articleRange: "2709 m.104, 123, 124 · 1 CBK · 3 CBK · 6216",
		focusSummary: "Olağan CBK konu/hak sınırları, mahfuz kanun alanları, kanunda açıkça düzenlenen konuda CBK çıkarma yasağı, kanun–CBK çatışması ve hükümsüz kalma, CBK ile kamu tüzelkişiliği ve bakanlık teşkilatı kurulması, yönetmelik yetkisi.",
		durationMinutes: 25,
		questions: [
			qKarma(14, 1, "İleri", "2709 sayılı Anayasanın 104. maddesinin 17. fıkrasına göre olağan (normal dönem) Cumhurbaşkanlığı kararnamelerinin konu ve hak sınırları incelendiğinde, aşağıdaki konulardan hangisi olağan bir Cumhurbaşkanlığı kararnamesi ile düzenlenebilir?", [
				"Sosyal ve ekonomik haklar bölümünde yer alan sağlık hizmetlerinin ve sosyal güvenlik biriminin idari yürütme usulüne ilişkin —kanunla açıkça düzenlenmemiş ve münhasır kanun kaydı taşımayan— yürütme ayrıntıları",
				"Suç ve cezaların konulması veya ağırlaştırılmasına ilişkin esaslar",
				"Seçme, seçilme ve siyasi faaliyette bulunma haklarının sınırlandırılması",
				"Yeni bir vergi veya mali yükümlülük ihdas edilmesi",
				"Mülkiyet ve miras haklarına yönelik sınırlama getirilmesi"
			], 0, "2709 m.104/17 uyarınca olağan CBK’larla: (1) Yalnızca yürütme yetkisine ilişkin konular düzenlenebilir; (2) Anayasanın İkinci Kısmının Birinci Bölümü (Temel Haklar ve Ödevler genel) ve İkinci Bölümü (Kişinin Hakları ve Ödevleri — mülkiyet m.35, suç/ceza m.38 dahil) ile Dördüncü Bölümü (Siyasi Haklar — seçme/seçilme m.67, vergi m.73) CBK ile düzenlenemez! Yalnızca Üçüncü Bölümdeki Sosyal ve Ekonomik Haklar ve Ödevler alanında, kanunda açıkça düzenlenmemiş ve münhasır kanun kaydı bulunmayan yürütme konuları düzenlenebilir.", "2709 m.104/17, 35, 38, 67, 73"),
			qKarma(14, 2, "İleri", "2709 sayılı Anayasanın 104. maddesinin 17. fıkrası ile Anayasa Mahkemesinin konuya ilişkin yerleşik içtihadı birlikte değerlendirildiğinde, \"Anayasada münhasıran kanunla düzenlenmesi öngörülen konularda Cumhurbaşkanlığı kararnamesi çıkarılamaz\" kuralı uyarınca aşağıdakilerden hangisi CBK ile düzenlenemez?", [
				"Memurların ve diğer kamu görevlilerinin görev ve yetkileri, hakları ve yükümlülükleri, aylık ve ödenekleri ile diğer özlük işleri",
				"Bakanlıkların kurulması, kaldırılması, görev ve yetkileri ile merkez ve taşra teşkilatlarının kurulması",
				"Devlet Denetleme Kurulunun işleyişi, üyelerinin görev süresi ve diğer özlük işleri",
				"Millî Güvenlik Kurulu Genel Sekreterliğinin teşkilatı ve görevleri",
				"Kamu tüzelkişiliği kurulması"
			], 0, "2709 m.128/2 açıkça \"Memurların ve diğer kamu görevlilerinin nitelikleri, atanmaları, görev ve yetkileri, hakları ve yükümlülükleri, aylık ve ödenekleri ve diğer özlük işleri kanunla düzenlenir\" hükmünü koyduğu için bu alan Anayasada münhasıran kanunla düzenlenmesi öngörülen bir alandır (yalnızca üst kademe kamu yöneticilerinin atanmalarına ilişkin usul ve esaslar CBK ile düzenlenir; özlük hakları ise kanunla!). Buna karşılık Anayasa bakanlık kuruluşunu (m.106/son), DDK işleyişini (m.108/son) ve MGK Genel Sekreterliğini (m.118/son) doğrudan CBK’ya bırakmış, kamu tüzelkişiliğini (m.123/3) ise \"kanunla veya CBK ile\" demiştir.", "2709 m.104/17, 106, 108, 118, 123/3, 128/2"),
			qKarma(14, 3, "İleri", "Bir Cumhurbaşkanlığı kararnamesi ile yürürlükteki bir kanun arasında norm çatışması doğması veya TBMM’nin sonradan aynı konuda kanun çıkarması hâlinde ortaya çıkacak hukuki sonuçlar hakkında 2709 m.104/17’ye göre aşağıdakilerden hangisi doğrudur?", [
				"Cumhurbaşkanlığı kararnamesi ile kanunlarda farklı hükümler bulunması hâlinde kanun hükümleri uygulanır; TBMM’nin aynı konuda kanun çıkarması durumunda Cumhurbaşkanlığı kararnamesi hükümsüz hâle gelir.",
				"Cumhurbaşkanlığı kararnamesi kanundan daha sonra yürürlüğe girmişse \"sonraki kanun önceki kanunu ilga eder\" ilkesi gereği kanun hükümsüz kalır.",
				"Cumhurbaşkanlığı kararnamesi ile kanun çatıştığında hangi hükmün uygulanacağına Anayasa Mahkemesi değil Danıştay İdari Dava Daireleri Kurulu karar verir.",
				"TBMM aynı konuda kanun çıkarsa bile Cumhurbaşkanlığı kararnamesi ayrıca yürürlükten kaldırılmadıkça geçerliliğini korur.",
				"Olağan Cumhurbaşkanlığı kararnamesi ile yürürlükteki kanun maddeleri açıkça yürürlükten kaldırılabilir."
			], 0, "2709 m.104/17’nin son üç cümlesi normlar hiyerarşisini tereddütsüz biçimde kurar: (1) Kanunda açıkça düzenlenen konularda CBK çıkarılamaz; (2) CBK ile kanunlarda farklı hükümler bulunması hâlinde kanun hükümleri uygulanır; (3) TBMM’nin aynı konuda kanun çıkarması durumunda CBK hükümsüz hâle gelir. Dolayısıyla olağan CBK kanunun altındadır ve hiçbir kanunu ilga edemez.", "2709 m.104/17"),
			qKarma(14, 4, "İleri", "Anayasa Mahkemesinin Cumhurbaşkanlığı kararnamelerine yönelik denetim yaklaşımında \"konu bakımından yetki\" incelemesi sırasıyla hangi ölçütleri içerir?", [
				"Düzenlemenin yürütme yetkisine ilişkin olup olmadığı, yasak hak alanlarına girip girmediği, münhasıran kanunla düzenlenmesi gereken bir konuya dokunup dokunmadığı ve kanunda açıkça düzenlenen bir konuda çıkarılıp çıkarılmadığı",
				"Yalnızca Cumhurbaşkanının imzasını taşıyıp taşımadığı ve Resmî Gazete’de yayımlanıp yayımlanmadığı",
				"Yalnızca CBK’nın bütçeye ek yük getirip getirmediği ve Sayıştay uygunluk bildiriminin bulunup bulunmadığı",
				"Yalnızca düzenlemenin kamu yararına ve hizmet gereklerine uygun (yerinde) olup olmadığı",
				"TBMM Genel Kurulunun önceden yetki kanunu çıkarıp çıkarmadığı"
			], 0, "2017 sonrasında yetki kanunu kurumu (eski KHK rejimi) kaldırılmıştır. AYM, olağan CBK’ları denetlerken m.104/17’deki dörtlü yetki testini (konu bakımından yetki kuralları) uygular: (1) Yürütme yetkisine ilişkin olma, (2) 2. Kısım 1., 2. ve 4. bölümlerdeki haklara dokunmama, (3) Anayasada münhasıran kanunla düzenlenmesi öngörülen konuda olmama, (4) Kanunda açıkça düzenlenen konuda olmama. Bu dört koşuldan birini dahi ihlal eden CBK kuralını içerik (esas) denetimine geçmeden doğrudan konu yönünden yetkisizlik nedeniyle iptal eder.", "2709 m.104/17, 148 · 6216 m.35–43"),
			qKarma(14, 5, "Orta", "2709 sayılı Anayasanın 106, 108, 118 ve 123. maddeleri birlikte incelendiğinde, Anayasada \"doğrudan Cumhurbaşkanlığı kararnamesi ile düzenleneceği\" belirtilen alanlar (mahfuz CBK alanları tartışması kapsamında açıkça CBK’ya bırakılan konular) arasında aşağıdakilerden hangisi yer alır?", [
				"Bakanlıkların kurulması ve kaldırılması, Devlet Denetleme Kurulunun işleyişi ile Millî Güvenlik Kurulu Genel Sekreterliğinin teşkilatı ve görevleri",
				"Mahalli idarelerin kuruluş esasları ve organlarının görev/yetkileri",
				"Hakimler ve Savcılar Kurulunun üye yapısı, seçimi ve daire çalışma usulleri",
				"Yükseköğretim kurumlarının (üniversitelerin) kurulması ve akademik özerklik esasları",
				"Kamulaştırma bedelinin hesaplanma usulleri ve ödeme takvimi"
			], 0, "2709 Anayasasında doğrudan CBK ile düzenleneceği açıkça yazılı başlıca 4 konu vardır: (1) Bakanlıkların kurulması/kaldırılması, görev-yetki, merkez-taşra teşkilatları (m.106/son); (2) Üst kademe yöneticilerinin atanma usul ve esasları (m.104/9); (3) DDK’nın işleyişi, üyelerin görev süresi ve diğer özlük işleri (m.108/son); (4) MGK Genel Sekreterliğinin teşkilatı ve görevleri (m.118/son). Buna karşılık mahalli idareler (m.127), HSK (m.159), üniversite kuruluşu (m.130) ve kamulaştırma (m.46) kanunla düzenlenir.", "2709 m.46, 104/9, 106/son, 108/son, 118/son, 127, 130, 159"),
			qKarma(14, 6, "İleri", "2709 sayılı Anayasanın 124. maddesinde düzenlenen yönetmelik çıkarma yetkisi ve 1982 Anayasasındaki 2017 değişiklikleri ışığında aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Cumhurbaşkanı, bakanlıklar ve kamu tüzelkişileri, kendi görev alanlarını ilgilendiren kanunların ve Cumhurbaşkanlığı kararnamelerinin uygulanmasını sağlamak üzere ve bunlara aykırı olmamak şartıyla yönetmelikler çıkarabilirler.",
				"Hangi yönetmeliklerin Resmî Gazete’de yayımlanacağı kanunda belirtilir.",
				"2017 değişikliği ile tüzük çıkarma yetkisi Anayasadan kaldırılmıştır.",
				"Yönetmeliklerin yürürlüğe girebilmesi için mutlaka Resmî Gazete’de yayımlanmaları gerekir; Resmî Gazete’de yayımlanmayan hiçbir yönetmelik hukuk dünyasında hüküm doğurmaz.",
				"Bakanlıkların çıkardığı yönetmeliklerin yargısal denetimi Danıştay’da veya görev alanına göre idari yargıda yapılır."
			], 3, "2709 m.124/2 gereğince \"Hangi yönetmeliklerin Resmî Gazetede yayımlanacağı kanunda belirtilir\" (3011 sayılı Resmî Gazetede Yayımlanacak Olan Yönetmelikler Hakkında Kanun). Dolayısıyla tüm yönetmeliklerin değil, yalnızca ülke çapında uygulanacak veya kanunla belirtilen yönetmeliklerin Resmî Gazete’de yayımlanması zorunludur; mahalli idareler veya kurum içi yönetmelikler uygun vasıtalarla (ilan tahtası, belediye bülteni, kurum sayfası vb.) duyurulur ve hüküm doğurur. Tüzük 2017’de kaldırılmıştır.", "2709 m.124 · 3011 sy. Kanun · 2575 m.24"),
			qKarma(14, 7, "İleri", "2709 sayılı Anayasanın 104. maddesi uyarınca Cumhurbaşkanının imzaladığı \"Cumhurbaşkanlığı Kararnamesi\" ile \"Cumhurbaşkanı Kararı\" arasındaki temel hukuki fark aşağıdakilerden hangisidir?", [
				"Cumhurbaşkanlığı kararnamesi Anayasadan doğrudan kaynaklanan genel, soyut ve objektif düzenleyici işlem olup norm denetimi Anayasa Mahkemesine aittir; Cumhurbaşkanı kararı ise çoğunlukla bireysel ya da ikincil uygulama işlemi niteliğinde olup idari yargı (Danıştay) denetimine tabidir.",
				"Cumhurbaşkanı kararları Anayasa Mahkemesince denetlenirken Cumhurbaşkanlığı kararnameleri Danıştayda iptal davasına konu edilir.",
				"Cumhurbaşkanı kararı TBMM’nin onayına sunulmadan yürürlüğe giremez; CBK ise onaya tabi değildir.",
				"Cumhurbaşkanlığı kararnameleri yalnızca OHAL dönemlerinde çıkarılabilir; olağan dönemde yalnızca Cumhurbaşkanı kararı çıkarılabilir.",
				"Her iki işlem de Resmî Gazete’de yayımlandıktan 45 gün sonra yürürlüğe girer."
			], 0, "2709 m.148/1 gereği CBK’ların şekil ve esas bakımından Anayasaya uygunluğu Anayasa Mahkemesi tarafından denetlenir (OHAL CBK’ları hariç). Buna karşılık Cumhurbaşkanı kararları (örneğin 3 CBK kapsamında atama kararları, üniversite kadro ihdasları, acele kamulaştırma kararları, özel af kararları) CBK veya yönetmelik niteliğinde olmayıp idari işlem niteliğindedir ve bunların ilk derece yargısal denetimi Danıştay (2575 m.24/1-a) tarafından yapılır.", "2709 m.104, 148 · 2575 m.24/1-a"),
			qKarma(14, 8, "İleri", "2709 sayılı Anayasanın 123. maddesinin 3. fıkrası ile 104. maddesinin 17. fıkrası birlikte yorumlandığında, kamu tüzelkişiliğinin kurulmasına ilişkin aşağıdaki ifadelerden hangisi doğrudur?", [
				"Kamu tüzelkişiliği, kanunla veya Cumhurbaşkanlığı kararnamesiyle kurulur; ancak mahalli idareler, üniversiteler ve kamu kurumu niteliğindeki meslek kuruluşları Anayasanın özel hükümleri uyarınca yalnızca kanunla kurulabilir.",
				"2017 değişikliğinden sonra hiçbir kamu tüzelkişiliği TBMM tarafından kanunla kurulamaz; bu yetki münhasıran Cumhurbaşkanına geçmiştir.",
				"Belediyeler ve il özel idareleri artık 123. maddeye dayanılarak Cumhurbaşkanlığı kararnamesi ile kurulabilmektedir.",
				"Vakıf üniversiteleri Cumhurbaşkanlığı kararnamesiyle, devlet üniversiteleri ise kanunla kurulur.",
				"Bakanlıklar birer ayrı kamu tüzelkişisi olarak CBK ile kurulurlar ve Hazineden tamamen bağımsız tüzelkişilik taşırlar."
			], 0, "2709 m.123/3 \"Kamu tüzelkişiliği, kanunla veya Cumhurbaşkanlığı kararnamesiyle kurulur\" hükmünü taşır. Ancak m.104/17 gereğince Anayasada münhasıran kanunla düzenlenmesi/kurulması öngörülen alanlarda CBK çıkarılamaz: mahalli idareler (m.127), üniversiteler (m.130 — devlet ve vakıf üniversiteleri) ve kamu kurumu niteliğindeki meslek kuruluşları (m.135) özel anayasal hükümler gereği yalnız kanunla kurulabilir. Bakanlıkların ise ayrı kamu tüzelkişiliği yoktur; Devlet tüzelkişiliği içinde yer alırlar.", "2709 m.104/17, 123/3, 127, 130, 135"),
			qKarma(14, 9, "İleri", "6216 sayılı Kanun ve 2709 sayılı Anayasanın 150–153. maddelerine göre, olağan bir Cumhurbaşkanlığı kararnamesine karşı Anayasa Mahkemesinde doğrudan (soyut norm denetimi yoluyla) iptal davası açma yetkisi ve süresi aşağıdakilerden hangisidir?", [
				"Resmî Gazete’de yayımlanmasından itibaren 60 gün içinde Cumhurbaşkanı, TBMM’de en fazla üyeye sahip iki siyasi parti grubu ve üye tamsayısının en az beşte biri (120) tutarındaki milletvekilleri tarafından açılabilir.",
				"Yayımlanmasından itibaren 10 gün içinde yalnız Cumhurbaşkanı veya 120 milletvekili açabilir.",
				"CBK’lara karşı şekil bakımından iptal davası açılması tamamen yasaklanmıştır.",
				"Yayımlanmasından itibaren 60 gün içinde Danıştay Başsavcısı ve Yargıtay Cumhuriyet Başsavcısı da iptal davası açabilir.",
				"Yayımlanmasından itibaren 30 gün içinde herhangi bir siyasi parti genel başkanı doğrudan iptal davası açabilir."
			], 0, "2709 m.148/1 ve m.150–151 uyarınca CBK’ların hem şekil hem esas bakımından Anayasaya aykırılığı iddiasıyla iptal davası açma hakkı, Resmî Gazete’de yayımlanmalarından başlayarak altmış gün içinde Cumhurbaşkanına, TBMM’de en fazla üyeye sahip iki siyasi parti grubuna ve TBMM üye tamsayısının en az beşte biri (120) tutarındaki milletvekillerine tanınmıştır (10 günlük şekil süresi yalnız kanunların şekil denetimi içindir).", "2709 m.148, 150, 151 · 6216 m.35–37"),
			qKarma(14, 10, "İleri", "Bir bakanlık tarafından çıkarılan yönetmelikte, aynı konuda mevcut olan bir kanun hükmüne aykırı kısıtlamalar getirildiği tespit edilmiştir. Bu yönetmeliğin hukuki kaderi ile iptal davası açılabilecek merci aşağıdakilerden hangisidir?", [
				"Yönetmelik kanuna aykırı olamayacağından hukuka aykırıdır; bakanlıkça çıkarılan ülke çapında uygulanacak düzenleyici işlem olduğundan iptal davası ilk derece mahkemesi sıfatıyla Danıştayda açılır.",
				"Bakanlık yönetmeliği Cumhurbaşkanlığı teşkilatına bağlı olduğu için iptal davası Anayasa Mahkemesinde açılır.",
				"Yönetmelik yürürlükteki kanunu kendi görev alanı bakımından zımnen ilga eder.",
				"İptal davası Ankara Bölge İdare Mahkemesinde ilk derece olarak görülür.",
				"Yönetmelik hükümlerine karşı yalnız idari başvuru yapılabilir; yargı yolu kapalıdır."
			], 0, "2709 m.124/1 gereği yönetmelikler kanunların ve CBK’ların uygulanmasını sağlamak üzere ve bunlara aykırı olmamak şartıyla çıkarılır. 2575 sayılı Danıştay Kanunu m.24/1-c uyarınca \"Bakanlıklar ile kamu kuruluşları veya kamu kurumu niteliğindeki meslek kuruluşlarınca çıkarılan ve ülke çapında uygulanacak düzenleyici işlemlere\" karşı iptal davalarına ilk derece mahkemesi olarak Danıştay bakar.", "2709 m.124, 125 · 2575 m.24/1-c"),
			qKarma(14, 11, "Orta", "2709 sayılı Anayasanın 104. maddesi uyarınca Cumhurbaşkanlığı kararnamesinin yürürlüğe girme zamanı ve Resmî Gazete’de yayımlanması hakkında aşağıdakilerden hangisi doğrudur?", [
				"Cumhurbaşkanlığı kararnameleri Resmî Gazete’de yayımlanır ve kararnamede daha sonraki bir tarih belirlenmemişse yayımlandıkları gün yürürlüğe girer.",
				"Cumhurbaşkanlığı kararnameleri Resmî Gazete’de yayımlandıktan 45 gün sonra kendiliğinden yürürlüğe girer.",
				"Cumhurbaşkanlığı kararnamelerinin yürürlüğe girebilmesi için TBMM Başkanının karşı imzası zorunludur.",
				"Olağan Cumhurbaşkanlığı kararnameleri Resmî Gazete’de yayımlandıkları gün TBMM onayına sunulmak zorundadır.",
				"Cumhurbaşkanlığı kararnameleri gizli devlet sırrı gerekçesiyle Resmî Gazete’de yayımlanmadan da uygulanabilir."
			], 0, "2709 m.104/18-20 ve 10 sayılı Resmî Gazete Hakkında Cumhurbaşkanlığı Kararnamesi uyarınca CBK’lar Cumhurbaşkanınca imzalanarak Resmî Gazete’de yayımlanır ve kararnamede aksine (ileriki) bir tarih öngörülmemişse yayımlandıkları gün yürürlüğe girer (TBMM onayına tabi olan yalnız OHAL CBK’larıdır, olağan CBK’lar TBMM onayına sunulmaz). Karşı imza kuralı 2017 değişikliği ile kaldırılmıştır.", "2709 m.104 · 10 CBK m.4, 7"),
			qKarma(14, 12, "İleri", "2709 sayılı Anayasanın 73. maddesi ve 104/17 maddesi ışığında, Cumhurbaşkanının vergi, resim, harç ve benzeri mali yükümlülükler üzerindeki düzenleme yetkisinin anayasal sınırı aşağıdakilerden hangisidir?", [
				"Vergi, resim, harç ve benzeri mali yükümlülükler Cumhurbaşkanlığı kararnamesiyle konulamaz, değiştirilemez veya kaldırılamaz; ancak kanunun belirttiği yukarı ve aşağı sınırlar içinde kalmak şartıyla muafiyet, istisna, indirim ve oranlarına ilişkin hükümlerde değişiklik yapma yetkisi Cumhurbaşkanına verilebilir.",
				"Cumhurbaşkanı mali politikalarda tek yetkili olduğu için olağan CBK ile yeni vergi ihdas edebilir.",
				"Cumhurbaşkanına kanunla belirlenen alt ve üst sınırlar dahilinde dahi oran değişikliği yapma yetkisi devredilemez.",
				"Sadece gümrük vergileri değil, gelir ve kurumlar vergisi oranları da sınır gösterilmeksizin Cumhurbaşkanı tarafından serbestçe artırılabilir.",
				"Vergi cezalarına ilişkin suç ve kabahatler yalnız yönetmelikle konulabilir."
			], 0, "2709 m.73/3-4 ile m.104/17 bir arada değerlendirildiğinde: vergi ödevi Siyasi Haklar ve Ödevler (4. Bölüm) içinde yer aldığından ve \"kanunla konulur, değiştirilir veya kaldırılır\" hükmü gereğince CBK ile yeni vergi konulamaz/kaldırılamaz. Ancak m.73/4’ün özel yetkisiyle kanunla belirlenen yukarı ve aşağı sınırlar içinde kalmak koşuluyla muafiyet, istisnalar, indirimler ve oranlarda değişiklik yapma yetkisi Cumhurbaşkanına (Cumhurbaşkanı kararı ile kullanılmak üzere) verilebilir.", "2709 m.73/3-4, 104/17"),
			qKarma(14, 13, "İleri", "2709 sayılı Anayasada yer alan \"kanunda açıkça düzenlenen konularda Cumhurbaşkanlığı kararnamesi çıkarılamaz\" kuralı (m.104/17) uygulamada aşağıdaki hangi durumda ihlal edilmiş olur?", [
				"5393 sayılı Belediye Kanunu ile açıkça belirlenen belediye teşkilat birimlerinin kuruluş ve görev esaslarına ilişkin bir hususun, kanun değiştirilmeksizin olağan Cumhurbaşkanlığı kararnamesi ile yeniden ve farklı biçimde düzenlenmesi hâlinde",
				"TBMM’nin hiç kanun çıkarmadığı ve Anayasanın münhasır kanun kaydı da öngörmediği bir yürütme alanında ilk kez CBK ile Cumhurbaşkanlığı politika kurulu teşkil edilmesi hâlinde",
				"Bir bakanlığın taşra teşkilatının kurulması veya kaldırılması için CBK çıkarılması hâlinde",
				"Millî Güvenlik Kurulu Genel Sekreterliğinin iç çalışma birimlerinin CBK ile düzenlenmesi hâlinde",
				"Kanun ve CBK hükümlerinin uygulanmasını sağlamak amacıyla yönetmelik çıkarılması hâlinde"
			], 0, "5393 sayılı Belediye Kanununda açıkça düzenlenmiş bir konunun (ve üstelik m.127 gereği mahalli idarelerin kuruluş ve görev/yetkilerinin kanunla düzenlenmesi zorunluluğuna rağmen) olağan CBK ile değiştirilmesi hem \"münhasıran kanunla düzenlenme\" hem de \"kanunda açıkça düzenlenen konuda CBK çıkarılamama\" yasaklarını açıkça ihlal eder. AYM bu gibi durumlarda CBK hükmünü konu yönünden yetkisizlik nedeniyle iptal etmektedir.", "2709 m.104/17, 127"),
			qKarma(14, 14, "İleri", "2709 sayılı Anayasaya göre 1961 Anayasasındaki KHK (Kanun Hükmünde Kararname) sistemi ile 2017 değişikliği sonrası olağan Cumhurbaşkanlığı Kararnamesi (CBK) sistemini karşılaştıran aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Eski KHK rejimi TBMM’den önceden \"yetki kanunu\" alınmasını zorunlu kılarken, olağan CBK yetkisi doğrudan Anayasanın 104. maddesinden (asli/doğrudan yetki) doğar.",
				"Eski KHK’lar Resmî Gazete’de yayımlandıkları gün TBMM onayına sunulurdu; olağan CBK’lar ise TBMM onayına sunulmaz.",
				"Eski olağan KHK’lar mevcut kanunlarda değişiklik yapabilirken, olağan CBK’lar kanunda açıkça düzenlenen konularda çıkarılamaz ve kanunları değiştiremez.",
				"Her iki hukuksal araçta da Anayasanın İkinci Kısmının 1., 2. ve 4. bölümlerindeki haklar olağan dönemlerde düzenlenemez.",
				"Eski KHK’lar üzerinde Anayasa Mahkemesinin yargısal denetimi yokken, olağan CBK’lar Anayasa Mahkemesinin denetimine açılmıştır."
			], 4, "Eski KHK rejiminde de olağan KHK’lar Anayasa Mahkemesinin hem şekil hem esas (ve yetki kanununa uygunluk) denetimine tabiydi; yargısal denetimi kapalı olanlar yalnızca olağanüstü dönem (sıkıyönetim/OHAL) KHK’larıydı. Aynı şekilde bugün de olağan CBK’lar AYM denetimine tabi, OHAL CBK’ları ise m.148/1 gereği AYM denetimine kapalıdır. Diğer A–D seçeneklerindeki mukayese noktaları tamamen doğrudur.", "2709 m.104/17, 119, 148"),
			qKarma(14, 15, "İleri", "İdare hukuku ile anayasa hukuku kesişiminde \"isimsiz (adsız) düzenleyici işlemler\" (yönerge, tebliğ, genelge, sirküler) hakkında 2709 m.124 ve Danıştay içtihadı çerçevesinde aşağıdaki yargılardan hangisi doğrudur?", [
				"Anayasada açıkça adları sayılmasa da idarenin genel düzenleme yetkisi kapsamında bakanlık ve kamu tüzelkişileri tebliğ, genelge ve yönerge çıkarabilir; ancak bunlar kanun, CBK ve yönetmelik hiyerarşisinin altında yer alır ve üçüncü kişilere yönelik hukuki sonuç doğuruyorsa idari yargı denetimine tabidir.",
				"Anayasanın 124. maddesinde yalnızca yönetmelik adı geçtiği için idare hiçbir ad altında genelge veya tebliğ çıkaramaz.",
				"Genelge ve tebliğler idarenin iç işlemi sayıldığı için içeriklerinde yurttaşlara yükümlülük getirseler dahi iptal davasına konu edilemezler.",
				"Tebliğ ve genelgeler Anayasa Mahkemesinin soyut norm denetimine tabidir.",
				"Cumhurbaşkanlığı genelgeleri normlar hiyerarşisinde kanunlarla eş değer güçtedir."
			], 0, "2709 m.124 yalnız \"yönetmelik\"i saymakla birlikte idarenin düzenleme yetkisi içinde tebliğ, genelge, yönerge gibi adsız düzenleyici işlemler de bulunur. Bunlar kanuna, CBK’ya ve yönetmeliğe aykırı olamaz (normlar hiyerarşisi). İç düzen işlemi (talimat) niteliğini aşarak ilgililerin hukukunu etkileyen genelge/tebliğlere karşı m.125 gereği idari yargıda (ülke çapındaysa Danıştayda) iptal davası açılabilir.", "2709 m.124, 125 · 2575 m.24"),
			qKarma(14, 16, "Orta", "2709 sayılı Anayasanın 104. maddesi ve 10 sayılı Resmî Gazete Hakkında Cumhurbaşkanlığı Kararnamesi ışığında, Cumhurbaşkanlığı kararnamesi ile \"Cumhurbaşkanı Kararı\"nın TBMM’ye sunulma ve Resmî Gazete’de yayımlanma rejimine ilişkin aşağıdakilerden hangisi doğrudur?", [
				"Olağan Cumhurbaşkanlığı kararnameleri Resmî Gazete’de yayımlanır ve TBMM onayına sunulmaz; ancak Cumhurbaşkanı kararlarının tamamı Resmî Gazete’de yayımlanmak zorunda olmayıp yayımlanacak olanlar mevzuatla belirlenir.",
				"Cumhurbaşkanlığı kararnameleri yalnızca Elektronik Resmî Gazete’nin gizli arşivinde tutulur, kamuya açıklanmaz.",
				"TBMM onayına sunulmayan tüm Cumhurbaşkanı kararları 3 ay sonunda kendiliğinden yürürlükten kalkar.",
				"Cumhurbaşkanlığı kararnamelerinin altında mutlaka ilgili bakan ve TBMM Başkanının karşı imzası yer alır.",
				"Yönetmeliklerin hiçbiri Resmî Gazete’de yayımlanmaz."
			], 0, "10 sayılı CBK m.2 uyarınca kanunlar, CBK’lar, TBMM İçtüzüğü, milletlerarası antlaşmalar ile Cumhurbaşkanınca yayımlanması uygun görülen/mevzuatta yayımlanması öngörülen Cumhurbaşkanı kararları ve yönetmelikler Resmî Gazete’de yayımlanır. Olağan CBK’lar TBMM onayına sunulmaz (3 ay içinde görüşülüp karara bağlanmayan OHAL CBK’larının yürürlükten kalkması ise yalnız m.119 kapsamındaki OHAL CBK’ları içindir).", "2709 m.104, 119 · 10 CBK m.2, 4"),
			qKarma(14, 17, "İleri", "2709 sayılı Anayasada yer alan \"kanunilik\" ve \"yürütmenin düzenleme yetkisi\" ilkeleri birlikte incelendiğinde, hangi durumda TBMM kanunuyla yürütmeye bırakılan düzenleme alanı \"yasama yetkisinin devredilmezliği (m.7)\" ilkesine aykırılık oluşturur?", [
				"Kanunun temel ilkeleri belirlemeden, çerçeveyi çizmeden sınırları belirsiz ve sınırsız bir düzenleme alanını doğrudan yönetmeliğe veya idari makamlara devretmesi hâlinde",
				"Kanunun temel kuralları, alt ve üst sınırları ile ölçütleri açıkça ortaya koyduktan sonra teknik uygulama ayrıntılarını yönetmeliğe bırakması hâlinde",
				"Kanunun, vergi oranları konusunda yukarı ve aşağı sınırları açıkça göstererek bu sınırlar içinde değişiklik yapma yetkisini Cumhurbaşkanına vermesi hâlinde",
				"Anayasanın 106/son maddesine dayanarak bakanlıkların merkez teşkilat birimlerinin Cumhurbaşkanlığı kararnamesiyle düzenlenmesi hâlinde",
				"Üst kademe kamu yöneticilerinin atanma usul ve esaslarının 3 sayılı CBK ile düzenlenmesi hâlinde"
			], 0, "2709 m.7 (Yasama yetkisinin devredilmezliği) uyarınca kanun koyucu temel ilkeleri belirlemeksizin, çerçeveyi çizmeksizin ve sınırsız şekilde takdir/düzenleme yetkisini yürütmeye veya idareye bırakamaz. AYM’nin köklü içtihadına göre kanunla temel esaslar ve çerçeve kurallar belirlendikten sonra uzmanlık ve teknik ayrıntıların yönetmeliğe bırakılması m.7’ye aykırı değildir; ancak çerçevesiz \"açık çek\" devri Anayasaya aykırıdır.", "2709 m.7, 73/4, 104, 124"),
			qKarma(14, 18, "İleri", "1 sayılı Cumhurbaşkanlığı Kararnamesiyle kurulan veya yeniden yapılandırılan bir bakanlığın taşra teşkilatındaki bir il müdürlüğü hakkında sonradan TBMM tarafından yürürlüğe konulan bir kanunla farklı bir görev paylaşımı getirilmiştir. Bu durumda yürütme organı ve idari uygulayıcılar açısından geçerli hukuk kuralı ne olur?", [
				"TBMM’nin aynı konuda çıkardığı kanun nedeniyle 1 sayılı CBK’nın kanunla çatışan ilgili hükmü kendiliğinden hükümsüz hâle gelir ve sonraki tüm işlemlerde TBMM kanunu uygulanır.",
				"Bakanlık taşra teşkilatı m.106/son ile CBK’ya bırakıldığı için TBMM’nin bu konuda çıkardığı kanun yok hükmündedir ve idare tarafından uygulanmaz.",
				"CBK daha özel norm sayıldığı için genel kanun hükmüne rağmen taşrada CBK hükümleri uygulanmaya devam eder.",
				"Hangi metnin uygulanacağına Vali il özelinde karar verir.",
				"TBMM kanunu, Cumhurbaşkanınca uygun görülmedikçe CBK’yı etkilemez."
			], 0, "2709 m.104/17’nin son cümlesi son derece nettir: \"Türkiye Büyük Millet Meclisinin aynı konuda kanun çıkarması durumunda, Cumhurbaşkanlığı kararnamesi hükümsüz hâle gelir.\" İdare (valilik, kaymakamlık, bakanlık taşra birimleri) hiçbir koşulda kanun hükmünü bırakıp CBK hükmünü uygulayamaz; anayasallık tartışması varsa (örneğin TBMM’nin m.106/son alanına girdiği iddiası) ancak yetkili mercilerce Anayasa Mahkemesine iptal davası açılabilir, yürürlükteki kanun ihmal edilemez.", "2709 m.104/17, 106/son, 138"),
			qKarma(14, 19, "İleri", "2709 sayılı Anayasanın 124. maddesi ve 2575 sayılı Danıştay Kanunu m.24 birlikte değerlendirildiğinde, \"Cumhurbaşkanı tarafından çıkarılan bir yönetmelik\" ile \"bir belediye meclisi tarafından çıkarılan ve yalnızca o ilçe/il sınırlarında uygulanan bir yönetmelik\" hakkındaki yargısal denetim mercii aşağıdakilerden hangisidir?", [
				"Cumhurbaşkanı yönetmeliğinin ilk derece yargısal denetimi Danıştayda; belediye yönetmeliğinin ilk derece yargısal denetimi ise genel görevli idare mahkemesinde yapılır.",
				"Her iki yönetmeliğin de yargısal denetimi Anayasa Mahkemesinde yapılır.",
				"Her iki yönetmeliğin de ilk derece yargısal denetimi Danıştayda yapılır.",
				"Cumhurbaşkanı yönetmeliği yargı denetimine kapalıdır; belediye yönetmeliği idare mahkemesinde denetlenir.",
				"Belediye yönetmeliklerinin iptal davası doğrudan Sayıştayda görülür."
			], 0, "2575 sayılı Danıştay Kanunu m.24/1-a ve c gereğince Cumhurbaşkanı kararları ile ülke çapında uygulanacak düzenleyici işlemlere (Cumhurbaşkanı veya bakanlık yönetmelikleri) karşı açılacak iptal davalarında ilk derece mahkemesi Danıştaydır. Buna karşılık bir belediye veya il özel idaresi tarafından çıkarılan ve yalnızca o mahalli idare sınırlarında uygulanan yönetmelikler ülke çapında uygulanmadığından genel görevli yer itibariyle yetkili İdare Mahkemesinde dava edilir (2576 m.5).", "2709 m.124, 125 · 2575 m.24 · 2576 m.5"),
			qKarma(14, 20, "İleri", "Anayasa Hukukunda Cumhurbaşkanlığı kararnamelerinin hukuki niteliğine ilişkin aşağıdaki değerlendirmelerden hangisi yanlıştır?", [
				"Olağan CBK’lar Anayasadan doğrudan kaynaklanan asli düzenleme yetkisiyle çıkarılsalar da normlar hiyerarşisinde kanunların altında yer alırlar.",
				"Olağanüstü hâl CBK’ları ise m.119/6 uyarınca \"kanun hükmünde\" olup kanunların üzerinde ya da eşitinde etki doğurabilirler ve AYM denetimine tabi değildirler.",
				"Her olağan CBK yürütme yetkisine ilişkin olmak ve kanunda açıkça düzenlenmemiş bir alana temas etmek zorundadır.",
				"TBMM, bir konuda olağan CBK yürürlükteyken aynı konuda kanun çıkararak o alandaki CBK hükmünü hükümsüz hâle getirebilir.",
				"Cumhurbaşkanı, olağan CBK ile Anayasanın 35. maddesindeki mülkiyet hakkına kamu yararı amacıyla sınırlama getirebilir."
			], 4, "Mülkiyet hakkı (m.35), 2709 Anayasasının İkinci Kısmının İkinci Bölümünde (Kişinin Hakları ve Ödevleri) yer alır. m.104/17 gereğince İkinci Bölümde yer alan hak ve ödevler olağan CBK ile düzenlenemez ve üstelik m.13 uyarınca temel hak ve hürriyetler yalnızca kanunla sınırlanabilir. A, B, C ve D şıklarındaki normlar hiyerarşisi ve CBK niteliği tespitleri tamamen doğrudur.", "2709 m.13, 35, 104/17, 119/6, 148")
		]
	},
	{
		id: "anayasa-karma-15",
		testNumber: 15,
		title: "Karma Test 15 · Üst Kademe Yöneticiler, DDK, MGK ve Olağanüstü Hâl Rejimi",
		articleRange: "2709 m.108, 117–119 · 3 CBK · 5 CBK · 2935 · 584 · 6216",
		focusSummary: "3 sayılı CBK I ve II sayılı cetvel atamaları ve görev süreleri, 5 sayılı CBK DDK üye yapısı ile AYM iptal kararları (vakıf/kooperatif ve görevden uzaklaştırma), MGK bileşimi ve kararları, OHAL ilanı, 4 aylık uzatmalar ve OHAL CBK 3 aylık düşme kuralı.",
		durationMinutes: 25,
		questions: [
			qKarma(15, 1, "İleri", "3 sayılı Üst Kademe Kamu Yöneticileri ile Kamu Kurum ve Kuruluşlarında Atama Usûllerine Dair Cumhurbaşkanlığı Kararnamesine (güncel değişiklikler dahil) ve 2709 sayılı Anayasaya göre aşağıdakilerden hangisi yanlıştır?", [
				"I sayılı cetvelde yer alan üst kademe kamu yöneticilerinin görev süresi, atandıkları tarihte görevde bulunan Cumhurbaşkanının görev süresini geçemez; Cumhurbaşkanının görevi sona erdiğinde bunların görevi de yenisi atanıncaya kadar devam eder.",
				"Valiler, bakan yardımcıları, Diyanet İşleri Başkanı, MİT Başkanı ve rektörler 3 sayılı CBK’nın I sayılı cetvelinde yer alır ve Cumhurbaşkanı kararıyla atanır.",
				"Devlet üniversitelerinde rektör olabilmek için profesör olarak en az üç yıl görev yapmış olmak ve kendi fakülte öğretim üyelerinin oylamasından en yüksek oyu almak şarttır.",
				"Kaymakamlar ve il emniyet müdürleri atama esasları bakımından 3 sayılı CBK kapsamındaki II sayılı cetvel çerçevesinde Cumhurbaşkanı kararıyla atanır.",
				"Cumhurbaşkanı tarafından atanan bakan yardımcıları ve I sayılı cetveldeki yöneticiler, görev süreleri dolmadan da Cumhurbaşkanınca görevden alınabilirler."
			], 2, "3 sayılı CBK ve 2547 m.13’te yapılan güncel düzenlemeler ile AYM süreci sonrası rektör atanmasında \"profesör olarak en az 3 yıl görev yapmış olma\" ve öğretim üyelerinin oylaması şartları kaldırılmıştır; rektörler (devlet ve vakıf) YÖK tarafından önerilecek adaylar arasından (vakıflarda mütevelli heyet teklifi üzerine) profesör unvanına sahip olanlar arasından Cumhurbaşkanınca atanır. Diğer seçenekler (I ve II sayılı cetvelde Cumhurbaşkanı kararıyla atama ve görev süresi sınırı) doğrudur.", "2709 m.104/9, 130 · 3 CBK m.2–4 · 2547 m.13"),
			qKarma(15, 2, "İleri", "2709 sayılı Anayasanın 108. maddesi ile 5 sayılı Devlet Denetleme Kurulu Hakkında Cumhurbaşkanlığı Kararnamesi (AYM’nin E.2021/113 ve E.2021/84 iptal kararları sonrası yürürlükteki hâli) birlikte incelendiğinde, DDK’nın yetki ve denetim alanına ilişkin aşağıdakilerden hangisi doğrudur?", [
				"Silahlı Kuvvetler 2017 değişikliği ile DDK’nın inceleme, araştırma ve denetleme alanına dahil edilmiştir; yargı organları ise kapsam dışındadır.",
				"DDK, denetlediği kurumlarda görevli memurlar hakkında doğrudan ve nihai olarak görevden uzaklaştırma kararı verebilir.",
				"DDK; vakıflar, kooperatifler, birlikler ve bunların kurduğu iştirakler üzerinde doğrudan idari soruşturma ve denetim yapma yetkisine sahiptir.",
				"DDK kurul üyeleri Türkiye Büyük Millet Meclisi Genel Kurulu tarafından gizli oyla seçilir.",
				"DDK’nın denetim sonucunda hazırladığı raporlar Resmî Gazete’de yayımlanır ve idari yargıda kesin icrai işlem sayılır."
			], 0, "2709 m.108 ile 2017 değişikliği sonrasında Türk Silahlı Kuvvetleri DDK kapsamına alınmış, \"idari soruşturma\" yetkisi eklenmiş, yalnızca \"yargı organları\" kapsam dışında bırakılmıştır. Ancak AYM’nin E.2021/84 kararında DDK denetçilerinin doğrudan \"görevden uzaklaştırma\" tedbiri alması iptal edildiğinden DDK görevden uzaklaştırmayı ancak yetkili makamlara önerebilir (5 CBK m.6). Ayrıca AYM E.2021/113 K.2024/29 kararıyla DDK’nın \"vakıflar, kooperatifler ve birlikler\" üzerindeki denetim yetkisi iptal edilmiştir.", "2709 m.108 · 5 CBK m.1, 2, 6 · AYM 2021/84 & 2024/29"),
			qKarma(15, 3, "Orta", "5 sayılı Cumhurbaşkanlığı Kararnamesine göre Devlet Denetleme Kurulunun (DDK) üye yapısı ve üyelerin atanma nitelikleri aşağıdakilerden hangisinde doğru verilmiştir?", [
				"Başkan ve altı üyeden oluşur; dördünü Cumhurbaşkanı, üçünü TBMM seçer.",
				"Başkan ve sekiz üyeden (toplam dokuz kişi) oluşur; üyeler en az on iki yıl devlet hizmetinde bulunmuş yükseköğrenim mezunları arasından Cumhurbaşkanınca atanır.",
				"Başkan ve on iki üyeden oluşur; üyelerin en az yarısı Yargıtay ve Danıştay üyeleri arasından seçilir.",
				"Başkanlığını Millî Savunma Bakanı yürütür ve kurul sekiz üyeden oluşur.",
				"Üyelerin görev süresi on iki yıldır ve görev süresi dolmadan hiçbir nedenle görevden alınamazlar."
			], 1, "2709 m.108/3-4 ve 5 sayılı CBK m.2–4 uyarınca Devlet Denetleme Kurulu, bir Başkan ve sekiz üyeden (toplam 9 kurul üyesi) oluşur. Başkan ve üyeler en az 12 yıl devlet hizmetinde bulunmuş, yükseköğrenim görmüş, temayüz etmiş kişiler arasından Cumhurbaşkanı tarafından atanır. Yargı mensubu olma veya TBMM seçimi söz konusu değildir.", "2709 m.108 · 5 CBK m.2, 3, 4"),
			qKarma(15, 4, "İleri", "2709 sayılı Anayasanın 118. maddesi (2017 değişikliği sonrası yürürlükteki metni) ve 2945 sayılı Millî Güvenlik Kurulu ve Millî Güvenlik Kurulu Genel Sekreterliği Kanunu uyarınca Millî Güvenlik Kurulunun (MGK) bileşimi hakkında aşağıdakilerden hangisi doğrudur?", [
				"Kurulun üyeleri arasında Hazine ve Maliye Bakanı ile MİT Başkanı da Anayasa gereği doğal üye olarak yer alır.",
				"Jandarma Genel Komutanı hâlen MGK’nın anayasal doğal üyesidir.",
				"Cumhurbaşkanının katılamadığı hâllerde Kurul mutlaka TBMM Başkanının başkanlığında toplanır.",
				"Kurul; Cumhurbaşkanının başkanlığında, Cumhurbaşkanı yardımcıları, Adalet, Millî Savunma, İçişleri, Dışişleri Bakanları, Genelkurmay Başkanı ile Kara, Deniz ve Hava Kuvvetleri Komutanlarından oluşur; Jandarma Genel Komutanı 2017 değişikliği ile kurul üyeliğinden çıkarılmıştır.",
				"Kurul, her ay olağan olarak toplanır ve aldığı kararlar bakanlıklar için doğrudan bağlayıcı hukuk normu niteliğindedir."
			], 3, "2709 m.118/1 uyarınca 2017 değişikliği ile Jandarma Genel Komutanı MGK üyeliğinden çıkarılmış, Başbakan yerine Cumhurbaşkanı yardımcıları getirilmiştir. Bakanlardan sadece Adalet, Millî Savunma, İçişleri ve Dışişleri Bakanları üyedir; askerî kanattan Genelkurmay Başkanı ile Kara, Deniz ve Hava Kuvvetleri Komutanları üyedir. Cumhurbaşkanı katılamadığında Cumhurbaşkanı yardımcısı başkanlık eder. İki ayda bir toplanır ve kararları tavsiye niteliğindedir.", "2709 m.118 · 2945 m.3, 5"),
			qKarma(15, 5, "İleri", "2709 sayılı Anayasanın 119. maddesi ile 2935 sayılı Olağanüstü Hal Kanunu birlikte değerlendirildiğinde, olağanüstü hâl ilanı sebepleri ve süresine ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Savaş, savaşı gerektirecek bir durumun başgöstermesi, seferberlik, ayaklanma, vatan veya Cumhuriyete karşı kuvvetli ve eylemli bir kalkışma, ülkenin ve milletin bölünmezliğini içten veya dıştan tehlikeye düşüren şiddet hareketlerinin yaygınlaşması hâllerinde OHAL ilan edilebilir.",
				"Anayasal düzeni veya temel hak ve hürriyetleri ortadan kaldırmaya yönelik yaygın şiddet hareketlerinin ortaya çıkması, şiddet olayları nedeniyle kamu düzeninin ciddî şekilde bozulması, tabiî afet veya tehlikeli salgın hastalık ya da ağır ekonomik bunalım hâlleri de OHAL sebebidir.",
				"Cumhurbaşkanı, yurdun tamamında veya bir bölgesinde, süresi altı ayı geçmemek üzere olağanüstü hâl ilan edebilir.",
				"2017 Anayasa değişikliği sonrasında \"sıkıyönetim\" kurumu Anayasadan tamamen çıkarılmış olup tek olağanüstü yönetim usulü olarak olağanüstü hâl benimsenmiştir.",
				"TBMM, Cumhurbaşkanının istemi üzerine olağanüstü hâli her defasında altı ayı geçmemek üzere uzatabilir."
			], 4, "2709 m.119/1-3 uyarınca Cumhurbaşkanı ilk ilanda en fazla 6 ay (yurdun tamamında veya bir bölgesinde) OHAL ilan edebilir. Ancak Cumhurbaşkanının istemi üzerine TBMM süreyi kısaltabilir, uzatabilir veya kaldırabilir; uzatma kararı ise her defasında \"dört ayı\" geçemez (6 ay değil!). Savaş hâllerinde ise bu dört aylık süre sınırı aranmaz. 2017 değişikliğiyle sıkıyönetim (m.122) tamamen kaldırılmıştır.", "2709 m.119 · 2935 m.3"),
			qKarma(15, 6, "İleri", "2709 sayılı Anayasanın 119. maddesi ve 584 sayılı TBMM İçtüzüğünün 126. maddesi birlikte incelendiğinde, Cumhurbaşkanının olağanüstü hâl ilan kararının TBMM onayına sunulması ve Meclis içindeki görüşme usulü hakkında aşağıdakilerden hangisi doğrudur?", [
				"Cumhurbaşkanının OHAL ilan kararı yayımlandıktan itibaren yedi gün içinde TBMM onayına sunulur.",
				"TBMM Genel Kurulunda OHAL süresinin kısaltılması veya kaldırılması yönünde önerge verebilmek için en az 120 milletvekilinin imzası gerekir.",
				"Olağanüstü hâl ilanı kararı verildiği gün Resmî Gazete’de yayımlanır ve aynı gün TBMM’nin onayına sunulur; TBMM tatildeyse derhal toplantıya çağrılır.",
				"TBMM Genel Kurulu, Cumhurbaşkanı tarafından ilan edilen OHAL’i hiçbir şekilde kaldıramaz; yalnızca süresini altı aya kadar uzatabilir.",
				"OHAL ilan kararı TBMM tarafından reddedilse dahi altı aylık ilk süre doluncaya kadar yürürlükte kalmaya devam eder."
			], 2, "2709 m.119/2-3 gereğince OHAL ilan kararı verildiği gün Resmî Gazete’de yayımlanır ve aynı gün TBMM onayına sunulur; TBMM tatildeyse derhal toplantıya çağrılır. 584 sayılı İçtüzük m.126 uyarınca siyasi parti grupları veya en az yirmi milletvekili (120 değil) OHAL süresinin değiştirilmesine dair önerge verebilir. TBMM onaylamazsa/kaldırırsa OHAL o andan itibaren sona erer.", "2709 m.119/2-3 · 584 m.126"),
			qKarma(15, 7, "İleri", "2709 sayılı Anayasanın 119. ve 148. maddeleri ile 584 sayılı TBMM İçtüzüğünün 128. maddesi ışığında, olağanüstü hâl Cumhurbaşkanlığı kararnamelerinin (OHAL CBK) hukuki rejimi ve geçerlilik süresi hakkında aşağıdaki ifadelerden hangisi yanlıştır?", [
				"OHAL süresince Cumhurbaşkanı, 104. maddenin 17. fıkrasının ikinci cümlesinde belirtilen konu ve hak sınırlamalarına bağlı olmaksızın, olağanüstü hâlin gerekli kıldığı konularda kanun hükmünde Cumhurbaşkanlığı kararnamesi çıkarabilir.",
				"OHAL CBK’larının şekil ve esas bakımından Anayasaya aykırılığı iddiasıyla Resmî Gazete’de yayımlandıktan sonraki 60 gün içinde Anayasa Mahkemesinde iptal davası açılabilir.",
				"OHAL CBK’ları Resmî Gazete’de yayımlanır ve aynı gün TBMM onayına sunulur.",
				"Savaş ve mücbir sebepler dolayısıyla TBMM’nin toplanamaması hâli hariç olmak üzere, OHAL CBK’ları üç ay içinde TBMM’de görüşülüp karara bağlanmazsa kendiliğinden yürürlükten kalkar.",
				"584 sayılı İçtüzük m.128’e göre OHAL CBK’ları komisyonlarda en geç bir ay içinde görüşülür ve kalan iki aylık sürede Genel Kurulda karara bağlanır."
			], 1, "2709 m.148/1 açıkça \"Ancak, olağanüstü hallerde ve savaş hallerinde çıkarılan Cumhurbaşkanlığı kararnamelerinin şekil ve esas bakımından Anayasaya aykırılığı iddiasıyla, Anayasa Mahkemesinde dava açılamaz\" hükmünü içerir. Bu nedenle B seçeneği yanlıştır. A, C, D ve E seçeneklerindeki 3 ay kuralı ve 584 m.128 komisyon/Genel Kurul süreleri doğrudur.", "2709 m.119/6-7, 148/1 · 584 m.128"),
			qKarma(15, 8, "İleri", "2709 sayılı Anayasanın 15. ve 119. maddeleri birlikte okunduğunda, olağanüstü hâllerde temel hak ve hürriyetlerin kullanılmasının durdurulmasında dahi asla dokunulamayacak \"çekirdek haklar\" arasında aşağıdakilerden hangisi yer almaz?", [
				"Savaş hukukuna uygun fiiller sonucu meydana gelen ölümler dışında kişinin yaşama hakkına, maddî ve manevî varlığının bütünlüğüne dokunulmaması",
				"Kimsenin din, vicdan, düşünce ve kanaatlerini açıklamaya zorlanamaması ve bunlardan dolayı suçlanamaması",
				"Suç ve cezaların geçmişe yürütülememesi ve suçluluğu mahkeme kararıyla saptanıncaya kadar kimsenin suçlu sayılamaması (masumiyet karinesi)",
				"Mülkiyet hakkının, toplantı ve gösteri yürüyüşü düzenleme hakkının ve yerleşme hürriyetinin hiçbir koşulda durdurulamaması",
				"Milletlerarası hukuktan doğan yükümlülüklerin ihlal edilmemesi ve durumun gerektirdiği ölçüde davranılması (ölçülülük)"
			], 3, "2709 m.15/2’deki çekirdek alan şu güvencelerden ibarettir: (1) Savaş hukukuna uygun fiiller hariç yaşama hakkı ve maddi/manevi varlık bütünlüğü; (2) Din, vicdan, düşünce ve kanaatleri açıklamaya zorlanamama/suçlanamama; (3) Suç ve cezaların geriye yürümemesi; (4) Masumiyet karinesi. Ayrıca m.15/1’de uluslararası hukuk yükümlülükleri ve ölçülülük şartı yer alır. Mülkiyet, toplantı ve yerleşme hürriyetleri ise ölçülülük ve uluslararası hukuk sınırında olağanüstü hâlde kısmen/tamamen durdurulabilir; çekirdek hak değildir.", "2709 m.15, 119 · 2935 m.4"),
			qKarma(15, 9, "Orta", "2935 sayılı Olağanüstü Hal Kanunu ve 2709 sayılı Anayasanın 119. maddesi çerçevesinde, olağanüstü hâl ilanı sonrasında vatandaşlara yüklenebilecek para, mal ve çalışma yükümlülükleri hakkında aşağıdakilerden hangisi doğrudur?", [
				"Vatandaşlar için getirilecek para, mal ve çalışma yükümlülükleri ile olağanüstü hâl süresince uygulanacak tedbirlerin usulü 2935 sayılı Kanunda gösterildiği şekliyle (kanunla) düzenlenir; Anayasanın 18. maddesine göre de olağanüstü hâllerde vatandaşlardan istenebilecek hizmetler zorla çalıştırma sayılmaz.",
				"Anayasanın 18. maddesindeki zorla çalıştırma yasağı olağanüstü hâllerde dahi vatandaşlardan çalışma yükümlülüğü istenmesine tamamen engeldir.",
				"Vatandaşlara para ve mal yükümlülüğü yalnızca savaş hâlinde uygulanabilir; tabiî afet OHAL’inde hiçbir taşınır/taşınmaza el konulamaz.",
				"OHAL döneminde illerde koordinasyon yetkisi yalnızca belediye başkanlarına geçer; valilerin tüm yetkileri askıya alınır.",
				"2935 sayılı Kanun kapsamındaki yükümlülükler yalnız yabancı uyruklulara uygulanabilir."
			], 0, "2709 m.18/2 uyarınca \"Memleket ihtiyaçlarının zorunlu kıldığı alanlarda öngörülen vatandaşlık ödevi niteliğindeki beden ve fikir çalışmaları, şekil ve şartları kanunla düzenlenmek üzere zorla çalıştırma sayılmaz.\" 2709 m.119/5 ve 2935 m.5–11 kapsamında tabiî afet, salgın veya diğer OHAL türlerinde para, mal ve çalışma yükümlülüklerinin sınırları ve usulü kanunla (2935) düzenlenir; illerde koordinasyon yetkisi valilere (gerektiğinde bölge valisine) aittir.", "2709 m.18/2, 119/5 · 2935 m.5–11, 14"),
			qKarma(15, 10, "İleri", "2709 sayılı Anayasanın 118. maddesi ile 6 sayılı Cumhurbaşkanlığı Kararnamesinin Millî Güvenlik Kurulu Genel Sekreterliğine dair hükümleri birlikte incelendiğinde, MGK Genel Sekreterliğinin hukuki statüsü ve düzenlenme aracı hakkında aşağıdakilerden hangisi doğrudur?", [
				"MGK Genel Sekreterliğinin görevleri ve iç teşkilatı yalnızca kanunla düzenlenebilir; bu alanda CBK çıkarılması yasaktır.",
				"MGK Genel Sekreterliği TBMM Başkanlığına bağlı bir yasama denetim birimidir.",
				"Millî Güvenlik Kurulu Genel Sekreterliğinin teşkilatı ve görevleri doğrudan Anayasanın 118/son fıkrası uyarınca Cumhurbaşkanlığı kararnamesi ile düzenlenir; Genel Sekreter 3 sayılı CBK kapsamındaki üst kademe yöneticisi olarak Cumhurbaşkanınca atanır.",
				"MGK Genel Sekreteri mutlaka Genelkurmay Başkanı tarafından muvazzaf orgeneraller arasından atanır.",
				"MGK Genel Sekreterliği tüm bakanlıklara ve valiliklere bağlayıcı icrai emir verme yetkisine sahiptir."
			], 2, "2709 m.118/son açıkça \"Millî Güvenlik Kurulu Genel Sekreterliğinin teşkilatı ve görevleri Cumhurbaşkanlığı kararnamesi ile düzenlenir\" hükmünü getirmiştir. 2003 sonrası sivil atama yolu da açılmış olup Genel Sekreter 3 sayılı CBK (I) sayılı cetvelde Cumhurbaşkanı kararıyla atanır ve görevde bulunan Cumhurbaşkanına bağlı olarak Kurulun sekretarya ve koordinasyon hizmetlerini yürütür; bakanlıklara/valiliklere icrai emir veremez.", "2709 m.118/son · 3 CBK (I) Sayılı Cetvel · 6 CBK"),
			qKarma(15, 11, "İleri", "3 sayılı Cumhurbaşkanlığı Kararnamesinde düzenlenen \"üst kademe kamu yöneticisi\" atama şartları arasında aşağıdakilerden hangisi yer alır?", [
				"I sayılı cetveldeki tüm görevlere atanabilmek için mutlaka 657 sayılı Kanuna göre en az 15 yıl asaleten memurluk yapmış olmak",
				"I sayılı cetveldeki görevlere atanabilmek için yükseköğrenim mezunu olmak, kamuda ve/veya sosyal güvenlik kurumlarına tabi olmak kaydıyla uluslararası kuruluşlar ile özel sektörde veya serbest olarak en az beş yıl çalışmış olmak (özel mevzuatta daha uzun süre arananlar saklı kalmak üzere) ve 657 m.48/A-1,4,5,6,7 şartlarını taşımak",
				"II sayılı cetveldeki tüm yöneticilerin TBMM Plan ve Bütçe Komisyonundan onay alması",
				"I sayılı cetveldeki yöneticilerin 35 yaşını doldurmamış olması",
				"Söz konusu atamaların yapılabilmesi için Danıştay İdari İşler Kurulunun ön uygunluk görüşü vermesi"
			], 1, "3 sayılı CBK m.3/1 uyarınca I sayılı cetveldeki üst kademe kamu yöneticiliklerine atanabilmek için (657 m.48 şartları yanında) yükseköğrenim mezunu olmak ve kamuda ve/veya özel sektörde/uluslararası kuruluşlarda/serbest olarak en az 5 yıl çalışmış olmak gerekir (özel şartları saklıdır). II sayılı cetvelde ise kamuda en az 5 yıl hizmet veya özel statüler aranır; CK-194 (2026) sonrası tüm I ve II sayılı cetvel atamaları Cumhurbaşkanı kararıyla yapılır, TBMM veya Danıştay onayı gerekmez.", "3 CBK m.2, 3 · 657 m.48"),
			qKarma(15, 12, "İleri", "5 sayılı Devlet Denetleme Kurulu Hakkında Cumhurbaşkanlığı Kararnamesine ve Anayasa Mahkemesinin 2024 yılı iptal kararına göre, DDK’nın inceleme, araştırma, denetleme ve idari soruşturma yetkisi aşağıdaki kurumlardan hangisini kapsar?", [
				"Anayasa Mahkemesi, Yargıtay ve Danıştay dairelerinin yargısal kararları",
				"TBMM Genel Sekreterliği ve yasama organının iç çalışmaları",
				"Özel hukuk kooperatifleri ve birlikler (2024 AYM kararı sonrası)",
				"Kamuya yararlı dernekler, kamu kurumu niteliğindeki meslek kuruluşları ve Türk Silahlı Kuvvetleri",
				"İlçe sulh ceza hâkimliklerinin tutuklama kararları"
			], 3, "2709 m.108/1’de DDK kapsamındaki kuruluşlar arasında tüm kamu kurum ve kuruluşları, kamu kurumu niteliğindeki meslek kuruluşları, işçi-işveren meslek kuruluşları, kamuya yararlı dernekler ve TSK (2017 eklemesi) sayılır. AYM’nin E.2021/113 K.2024/29 kararıyla 5 CBK’da sayılan \"vakıflar, kooperatifler ve birlikler\" ibareleri iptal edilmiştir. Yargı organları (m.108/2) ise anayasal olarak kapsam dışındadır.", "2709 m.108 · 5 CBK m.1 · AYM E.2021/113 K.2024/29"),
			qKarma(15, 13, "İleri", "Bir ilde çıkan yaygın şiddet olayları nedeniyle Cumhurbaşkanı, yalnız o il sınırları içinde geçerli olmak üzere 4 aylık olağanüstü hâl ilan etmiştir. İlan kararı 10 Kasım tarihinde Resmî Gazete’de yayımlanmış ve aynı gün TBMM’ye sunulmuştur. TBMM’nin bu aşamadaki yetkilerine ilişkin aşağıdakilerden hangisi yanlıştır?", [
				"TBMM, 4 aylık olağanüstü hâl süresini 2 aya indirebilir.",
				"TBMM, Cumhurbaşkanının istemi üzerine bu süreyi her defasında en fazla 4 ay daha uzatabilir.",
				"TBMM, ilde ilan edilen olağanüstü hâli tamamen kaldırabilir.",
				"TBMM tatildeyse derhal toplantıya çağrılır.",
				"TBMM’nin onaylamadığı bir OHAL ilan kararı yalnızca Cumhurbaşkanının ikinci kez göndermesi hâlinde yürürlüğe girebilir."
			], 4, "2709 m.119/2-3 gereğince TBMM olağanüstü hâl kararını onaylamazsa OHAL sona erer; Cumhurbaşkanının reddedilen OHAL ilan kararını TBMM’ye ikinci kez göndererek yürürlükte tutma veya TBMM iradesini aşma yetkisi yoktur. TBMM süreyi kısaltabilir, kaldırabilir veya Cumhurbaşkanının istemi üzerine her defasında 4 ayı geçmemek üzere uzatabilir.", "2709 m.119/2-3 · 584 m.126"),
			qKarma(15, 14, "İleri", "Olağanüstü hâl döneminde çıkarılan bir OHAL Cumhurbaşkanlığı kararnamesi ile ilgili aşağıdaki hukuki değerlendirmelerden hangisi doğrudur?", [
				"OHAL CBK’sı ile 2709 sayılı Anayasanın 13. maddesindeki \"yalnızca kanunla sınırlama\" kuralına istisna olarak olağanüstü hâlin gerekli kıldığı konularda temel hak ve hürriyetler düzenlenebilir; ancak Anayasanın 15. maddesindeki çekirdek haklar ile ölçülülük ilkesi yine de aşılamaz.",
				"OHAL CBK’sı ile 15. maddedeki yaşama hakkı ve suçların geriye yürümezliği ilkeleri dahi askıya alınabilir.",
				"OHAL CBK’sının TBMM tarafından onaylanabilmesi için üye tamsayısının 2/3 çoğunluğu (400 oy) şarttır.",
				"OHAL bittikten sonra dahi OHAL CBK’ları yürütme açısından süresiz bir dokunulmazlık kazanır ve TBMM kanunuyla değiştirilemez.",
				"OHAL CBK’ları Resmî Gazete’de yayımlanmalarından sonraki 15 gün içinde TBMM’ye sunulur."
			], 0, "2709 m.119/6 açıkça \"15. maddedeki ilkeler doğrultusunda\" ve \"olağanüstü hâlin gerekli kıldığı konularda\" OHAL CBK’sı çıkarılabileceğini belirtir. Dolayısıyla m.104/17’deki 1., 2. ve 4. bölüm yasaklarına tabi olmasa bile m.15 çekirdek haklarına, uluslararası hukuk yükümlülüklerine ve ölçülülük ilkesine uymak zorundadır. RG’de yayımlandığı gün TBMM onayına sunulur; TBMM basit çoğunlukla onaylar/değiştirir/reddeder ve kanunlaştığında diğer kanunlar gibi her zaman değiştirilebilir.", "2709 m.15, 119/6-7, 96 · 584 m.128"),
			qKarma(15, 15, "Orta", "2709 sayılı Anayasanın 117. maddesi ile 1 sayılı CBK’nın Millî Savunma Bakanlığı ve Genelkurmay Başkanlığına ilişkin hükümleri birlikte değerlendirildiğinde, \"Başkomutanlık\" ve \"Genelkurmay Başkanı\"nın konumu hakkında aşağıdakilerden hangisi doğrudur?", [
				"Genelkurmay Başkanı doğrudan Türkiye Büyük Millet Meclisi tarafından 4 yıllığına seçilir.",
				"Genelkurmay Başkanı idari bakımdan doğrudan TBMM Başkanına bağlıdır.",
				"Başkomutanlık TBMM’nin manevî varlığından ayrılamaz ve Cumhurbaşkanı tarafından temsil olunur; Genelkurmay Başkanı Cumhurbaşkanınca atanır ve 1 sayılı CBK uyarınca Millî Savunma Bakanlığına bağlıdır.",
				"Savaş hâlinde Başkomutanlık görevi yalnızca Millî Savunma Bakanı tarafından yerine getirilir.",
				"Genelkurmay Başkanı ve Kuvvet Komutanları 2017 değişikliği ile Yüce Divan kapsamından çıkarılmıştır."
			], 2, "2709 m.117 ve 1 CBK m.338 uyarınca Başkomutanlık TBMM’nin manevi varlığından ayrılamaz ve Cumhurbaşkanı tarafından temsil olunur; savaşta Başkomutanlık görevini Cumhurbaşkanı namına Genelkurmay Başkanı yerine getirir. Genelkurmay Başkanı Cumhurbaşkanınca atanır ve 1 sayılı CBK kapsamında Millî Savunma Bakanlığına bağlı olarak görev yapar. Genelkurmay Başkanı ve Kuvvet Komutanları 2017 değişikliğiyle m.148/6 kapsamındaki Yüce Divan listesine eklenmiştir.", "2709 m.117, 148/6 · 1 CBK m.338"),
			qKarma(15, 16, "İleri", "2935 sayılı Olağanüstü Hal Kanunu m.11–14 uyarınca, şiddet olaylarının yaygınlaşması ve kamu düzeninin ciddi şekilde bozulması sebebiyle ilan edilen olağanüstü hâlde \"bölge valisi\" veya \"il valisi\"ne tanınan tedbir yetkileri arasında aşağıdakilerden hangisi yer almaz?", [
				"Sokağa çıkma yasağı koymak veya belirli yerlerde ve saatlerde dolaşmayı sınırlamak",
				"Silah ve mühimmat taşınmasını veya naklini yasaklamak",
				"Ruhsatlı olsa bile her nevi silah ve mermilerin geçici olarak teslimini istemek",
				"Mahkemelerin verdiği kesinleşmiş hapis cezalarını olağanüstü hâl süresince affetmek veya artırmak",
				"Kapalı ve açık yerlerde yapılacak toplantı ve gösteri yürüyüşlerini yasaklamak, ertelemek veya izne bağlamak"
			], 3, "2935 sayılı OHAL Kanunu m.11 uyarınca kamu düzeninin bozulması nedeniyle ilan edilen OHAL’de vali/bölge valisi sokağa çıkma yasağı, silah taşıma/teslim tedbirleri, toplantı/gösteri yürüyüşü yasaklama/erteleme ve basın/yayın tedbirleri alabilir. Ancak yargı organlarının verdiği kesinleşmiş mahkeme kararlarını değiştirmek, cezaları affetmek veya artırmak idarenin/valinin yetkisinde değildir (m.138 yargı bağımsızlığı).", "2709 m.119, 138 · 2935 m.11, 14"),
			qKarma(15, 17, "İleri", "2709 sayılı Anayasanın 108. maddesi ve 5 sayılı CBK ışığında, Devlet Denetleme Kurulu (DDK) tarafından yürütülen bir \"idari soruşturma\" sonrasında düzenlenecek rapor hakkında aşağıdakilerden hangisi doğrudur?", [
				"DDK raporları kesinleşmiş mahkeme ilamı hükmünde olup doğrudan memurların memuriyetine son verir.",
				"DDK raporları Cumhurbaşkanına sunulur; suç teşkil eden fiillere rastlandığında yetkili Cumhuriyet başsavcılığına veya disiplin mercilerine intikal ettirilmesi önerilir, ancak DDK kendiliğinden ceza davası açamaz ve disiplin cezası veremez.",
				"DDK, raporlarını onaylanmak üzere doğrudan Sayıştay Genel Kuruluna gönderir.",
				"DDK, inceleme yaptığı belediyenin belediye meclisini doğrudan feshetme yetkisine sahiptir.",
				"DDK Başkanı suç gördüğü kamu görevlileri hakkında doğrudan tutuklama müzekkeresi düzenleyebilir."
			], 1, "DDK Anayasa m.108 ve 5 CBK kapsamında Cumhurbaşkanlığına bağlı bir inceleme, araştırma, denetleme ve idari soruşturma organıdır. Yargı yetkisi kullanamaz (tutuklama, ceza davası açma, belediye meclisi feshi yapamaz); idari soruşturma sonucunda düzenlediği raporları Cumhurbaşkanına sunar ve Cumhurbaşkanının onayıyla adli/idari/disiplin mercilerine gereği için gönderilir. Görevden uzaklaştırmayı dahi doğrudan yapamaz, yetkili makama önerebilir.", "2709 m.108, 138 · 5 CBK m.6, 8"),
			qKarma(15, 18, "İleri", "3 sayılı Cumhurbaşkanlığı Kararnamesinde yer alan (II) sayılı cetveldeki kadro, pozisyon ve görevlere atanan yöneticiler (örneğin genel müdürler, defterdarlar, il müdürleri, kaymakamlar vb.) hakkında 2026 yılı CK-194 değişikliği sonrası geçerli atama usulü aşağıdakilerden hangisidir?", [
				"II sayılı cetveldeki tüm yöneticiler TBMM Genel Kurulunca gizli oyla seçilir.",
				"II sayılı cetveldeki kadrolara atamalar münhasıran ilgili bakanın onayı ile yapılır; Cumhurbaşkanı kararı kesinlikle aranmaz.",
				"II sayılı cetveldeki yöneticilerin görev süresi ömür boyudur; yaş haddi dışında hiçbir şekilde görevden alınamazlar.",
				"II sayılı cetvelde yer alan kadro, pozisyon ve görevlere Cumhurbaşkanı kararıyla atama yapılır; bu cetveldeki görevlilerin nitelikleri ve atanmaları 3 sayılı CBK ile özel kanun hükümleri çerçevesinde düzenlenir.",
				"Kaymakamlar 3 sayılı CBK kapsamında tamamen belediye meclislerinin oyuyla atanırlar."
			], 3, "3 sayılı CBK m.2 uyarınca (2026 CK-194 değişikliği sonrası) hem I sayılı cetveldeki hem de II sayılı cetveldeki kadro, pozisyon ve görevlere Cumhurbaşkanı kararıyla atama yapılır (önceki metinde II sayılı cetvelde \"Cumhurbaşkanı onayı\" ifadesi yer almaktaydı; 19/2/2026 tarihli 194 sayılı CK ile cetvellerin atama usulü Cumhurbaşkanı kararı şeklinde güncellenmiştir). Kaymakamların mesleğe alınması ve statüsü ise ayrıca 1700 sayılı Kanuna tabidir.", "2709 m.104/9 · 3 CBK m.2 (CK-194/2026)"),
			qKarma(15, 19, "İleri", "2709 sayılı Anayasanın 119. maddesi uyarınca TBMM’de görüşülen bir OHAL Cumhurbaşkanlığı Kararnamesi üzerinde TBMM’nin sahip olduğu yetki ve sonucunda doğan hukuki statü aşağıdakilerden hangisidir?", [
				"TBMM, OHAL CBK’sı üzerinde hiçbir değişiklik yapamaz; yalnızca evet ya da hayır oyu verebilir.",
				"TBMM tarafından onaylanarak kanunlaşan bir OHAL CBK’sına karşı dahi Anayasa Mahkemesinde şekil veya esas denetimi davası açılamaz.",
				"TBMM, OHAL CBK’sını aynen onaylayabileceği gibi değiştirerek kabul edebilir veya reddedebilir; değiştirilerek veya aynen kabul edildiğinde onaylandığı tarihten itibaren kanun niteliğine kavuşur ve Resmî Gazete’de yayımlandıktan sonra Anayasa Mahkemesi denetimine tabi olur.",
				"TBMM tarafından reddedilen bir OHAL CBK’sının yürürlükten kalkması için ayrıca 3 ay beklenmesi gerekir.",
				"OHAL CBK’sı 6 ay içinde TBMM’de görüşülmezse kendiliğinden kanunlaşır."
			], 2, "2709 m.119/7 ve 584 m.128 uyarınca TBMM’de görüşülen OHAL CBK’sı aynen kabul edilebileceği gibi değiştirilerek de kabul edilebilir ya da reddedilebilir. Reddedilirse o anda yürürlükten kalkar. Kabul edilerek kanunlaştığı andan itibaren artık bir TBMM kanunu niteliği taşıdığından m.148/1 gereği diğer kanunlar gibi Anayasa Mahkemesinin yargısal denetimine (60 gün esas / 10 gün şekil ve somut norm) açılır.", "2709 m.119/7, 148, 150 · 584 m.128"),
			qKarma(15, 20, "Orta", "2709 sayılı Anayasanın 118. maddesine göre Millî Güvenlik Kurulunun gündemi ve kararlarının hukuki niteliği hakkında aşağıdakilerden hangisi doğrudur?", [
				"Kurulun gündemi; Cumhurbaşkanı yardımcıları ve Genelkurmay Başkanının önerileri dikkate alınarak Cumhurbaşkanınca düzenlenir; Kurulun kararları tavsiye niteliğindedir.",
				"Kurulun gündemi yalnızca Genelkurmay Başkanı tarafından tek başına belirlenir.",
				"Kurul tarafından alınan kararlar doğrudan kanun hükmünde olup TBMM ve yargı organlarını bağlar.",
				"Kurulun olağan toplantıları yılda bir kez Cumhurbaşkanının davetiyle yapılır.",
				"Millî Güvenlik Kurulu, Bakanlar Kurulu sıfatıyla yönetmelik çıkarabilir."
			], 0, "2709 m.118/2-4 uyarınca Millî Güvenlik Kurulunun gündemi, Cumhurbaşkanı yardımcıları ve Genelkurmay Başkanının önerileri dikkate alınarak Cumhurbaşkanınca düzenlenir. Kurul Devletin millî güvenlik siyasetinin tayini, tespiti ve uygulanması ile ilgili alınan tavsiye kararlarını Cumhurbaşkanına bildirir; kararları bağlayıcı değil tavsiye niteliğindedir.", "2709 m.118/2-4")
		]
	},
	{
		id: "anayasa-karma-16",
		testNumber: 16,
		title: "Karma Test 16 · İdarenin Bütünlüğü, Yargı Denetimi, İller ve Kamu Görevlileri",
		articleRange: "2709 m.123–129 · 5442 · 3 CBK · 657 · 4483",
		focusSummary: "Merkezden ve yerinden yönetim, hiyerarşi ve idari vesayet ayrımı, m.125 yargı denetiminin sınırı ve YD/YAŞ/HSK istisnaları, illerin idaresi ve yetki genişliği (vali vs kaymakam), m.128 toplu sözleşme, m.129 savunma/rücu ve 4483 soruşturma izni.",
		durationMinutes: 25,
		questions: [
			qKarma(16, 1, "İleri", "2709 sayılı Anayasanın 123. maddesi ile 5442 sayılı İl İdaresi Kanunu ve 5393 sayılı Belediye Kanunu birlikte değerlendirildiğinde, \"idarenin bütünlüğü\"nü sağlayan hukuki araçlardan \"hiyerarşi\" ile \"idari vesayet\" arasındaki temel fark aşağıdakilerden hangisidir?", [
				"Hiyerarşi aynı kamu tüzelkişiliği içinde yer alan üst-ast ilişkisi olup kanuna gerek kalmaksızın genel ve olağan bir yetkiyken; idari vesayet merkezi idarenin yerinden yönetim kuruluşları üzerindeki denetim yetkisi olup ancak Anayasanın 127. maddesi çerçevesinde kanunla öngörülen hâllerde ve istisnai olarak kullanılabilir.",
				"İdari vesayet yalnızca aynı bakanlık içindeki daire başkanları ile memurlar arasında uygulanır.",
				"Hiyerarşi yetkisi içinde üst, astın işlemini yalnızca hukuka uygunluk açısından denetleyebilir; yerindelik denetimi yapamaz.",
				"İdari vesayet yetkisi kapsamında merkezi idare, belediye başkanının yerine geçerek doğrudan belediye meclisi kararı alabilir.",
				"Hem hiyerarşi hem de idari vesayet yetkisi yalnız mahkeme kararı ile kullanılabilir."
			], 0, "İdarenin bütünlüğü (m.123) merkezî idare içinde \"hiyerarşi\", merkezî idare ile yerinden yönetim kuruluşları arasında ise \"idari vesayet\" (m.127/5) araçlarıyla sağlanır. Hiyerarşi aynı tüzelkişilik (örneğin Devlet tüzelkişiliği: Bakan–Vali–Kaymakam) içinde olağan ve geneldir; hem hukukilik hem yerindelik denetimi ile emir verme yetkisini içerir. İdari vesayet ise iki ayrı kamu tüzelkişisi arasındaki (Devlet–Belediye, Bakanlık–Baro) istisnai ve kanundan doğan bir yetki olup dar yorumlanır; kural olarak ast yerine geçip işlem tesis etmeyi (ikame) içermez.", "2709 m.123, 127/5 · 5442 m.9, 27 · 5393"),
			qKarma(16, 2, "İleri", "2709 sayılı Anayasanın 125. maddesinde yer alan \"İdarenin her türlü eylem ve işlemlerine karşı yargı yolu açıktır\" kuralının anayasal istisnaları ve 2010/2017 değişiklikleri sonrası yürürlükteki kapsamı incelendiğinde, aşağıdaki işlemlerden hangisine karşı yargı yolu kapalıdır?", [
				"Hâkimler ve Savcılar Kurulunun (HSK) meslekten çıkarma cezası dışındaki kararları ile Yüksek Askerî Şûranın (YAŞ) terfi işlemleri ve kadrosuzluk nedeniyle emekliye ayırma kararları",
				"Cumhurbaşkanının tek başına yaptığı tüm atama ve görevden alma işlemleri",
				"Memurlara verilen uyarma ve kınama disiplin cezaları",
				"Yüksek Askerî Şûranın (YAŞ) disiplinsizlik sebebiyle Türk Silahlı Kuvvetlerinden ilişik kesme kararları",
				"Kamu görevlilerinin görev yerinin değiştirilmesine ilişkin atama kararnameleri"
			], 0, "2010 ve 2017 Anayasa değişiklikleriyle: (1) Cumhurbaşkanının tek başına yaptığı işlemlerin yargı denetimi dışı olması kaldırılmıştır; (2) Uyarma ve kınama dahil tüm disiplin cezaları yargı denetimine açılmıştır (m.129/3); (3) YAŞ’ın ilişik kesme kararları yargı denetimine açılmış, yalnız \"terfi işlemleri ile kadrosuzluk nedeniyle emekliye ayırma\" kararları yargı denetimi dışında bırakılmıştır (m.125/2); (4) HSK’nın yalnız \"meslekten çıkarma cezasına ilişkin olanlar\" dışındaki kararları yargı denetimi dışındadır (m.159/10). (Ayrıca tahkim şartı, YSK m.79, Sayıştay kesin hükümleri ve OHAL CBK’ları diğer anayasal istisnalardır.)", "2709 m.125/2, 129/3, 159/10"),
			qKarma(16, 3, "İleri", "2709 sayılı Anayasanın 125. maddesi ve 2577 sayılı İdari Yargılama Usulü Kanunu m.27 birlikte değerlendirildiğinde, idari yargı mercilerinin yürütmenin durdurulması (YD) kararı verebilmesi ve yargı yetkisinin sınırı hakkında aşağıdakilerden hangisi yanlıştır?", [
				"İdari işlemin uygulanması hâlinde telafisi güç veya imkânsız zararların doğması ve idari işlemin açıkça hukuka aykırı olması şartlarının birlikte gerçekleşmesi durumunda, davalı idarenin savunması alındıktan sonra veya savunma süresi geçtikten sonra gerekçe göstererek yürütmenin durdurulmasına karar verilebilir.",
				"Olağanüstü hâl, seferberlik ve savaş hâllerinde veya millî güvenlik, kamu düzeni, genel sağlık nedenleriyle kanunla yürütmenin durdurulması kararı verilmesi sınırlanabilir.",
				"Yargı yetkisi, idari eylem ve işlemlerin hukuka uygunluğunun denetimi ile sınırlı olup hiçbir surette yerindelik denetimi şeklinde kullanılamaz.",
				"İdare mahkemesi, idarenin takdir yetkisini ortadan kaldıracak biçimde idari eylem ve işlem niteliğinde karar verebilir.",
				"İdare, kendi eylem ve işlemlerinden doğan zararı ödemekle yükümlüdür."
			], 3, "2709 m.125/4 açıkça \"Yargı yetkisi, idarî eylem ve işlemlerin hukuka uygunluğunun denetimi ile sınırlı olup, hiçbir surette yerindelik denetimi şeklinde kullanılamaz. Yürütme görevinin kanunlarda gösterilen şekil ve esaslara uygun olarak yerine getirilmesini kısıtlayacak, idarî eylem ve işlem niteliğinde veya takdir yetkisini kaldıracak biçimde yargı kararı verilemez\" hükmünü koyar. Dolayısıyla idari yargı idarenin yerine geçip işlem tesis edemez.", "2709 m.125/4-7 · 2577 m.2, 27"),
			qKarma(16, 4, "Orta", "2709 sayılı Anayasanın 126. maddesi ve 5442 sayılı İl İdaresi Kanunu birlikte okunduğunda, \"illerin idaresinin dayandığı anayasal esas\" ve kaymakam–vali yetki farkı bakımından aşağıdakilerden hangisi doğrudur?", [
				"Kaymakam da tıpkı vali gibi Anayasanın 126. maddesi gereğince \"yetki genişliği\" ilkesine sahiptir ve merkezî idareye danışmadan ilçe düzeyinde genel emir çıkarabilir.",
				"İllerin idaresi \"yetki genişliği\" esasına dayanır; Anayasa ve 5442 sayılı Kanun kapsamında yetki genişliği yalnız ilin başında bulunan valiye tanınmıştır, kaymakamın yetki genişliği yoktur.",
				"Anayasanın 126. maddesi birden çok ili içine alan bölge idarelerinin (merkezi idare teşkilatının) kurulmasını kesin olarak yasaklamıştır.",
				"İl sınırlarının değiştirilmesi veya yeni bir il kurulması 5442 sayılı Kanun yerine mutlaka Cumhurbaşkanlığı kararnamesiyle yapılır.",
				"Vali yalnızca İçişleri Bakanlığının taşra temsilcisi olup diğer bakanlıkların il müdürlükleri üzerinde hiçbir yetkisi yoktur."
			], 1, "2709 m.126/2 \"İllerin idaresi yetki genişliği esasına dayanır\" der ve bu ilke 5442 sayılı Kanun m.4 ve m.9 gereği yalnız Vali tarafından kullanılır (kaymakamın yetki genişliği ve genel emir çıkarma yetkisi yoktur!). Ayrıca m.126/3 kamu hizmetlerinin görülmesinde verim ve uyum sağlamak amacıyla \"birden çok ili içine alan merkezî idare teşkilatı kurulabilir\" hükmünü taşır (Örn: Karayolları/DSİ Bölge Müdürlükleri). İl ve ilçe kurulması/kaldırılması 5442 m.2 uyarınca kanunla yapılır.", "2709 m.126 · 5442 m.2, 4, 9, 27"),
			qKarma(16, 5, "İleri", "5442 sayılı İl İdaresi Kanunu ve 2709 sayılı Anayasanın 126. maddesi çerçevesinde, taşrada valinin hukuki statüsü ve yetkileri hakkında aşağıdakilerden hangisi yanlıştır?", [
				"Vali, ilde Cumhurbaşkanının temsilcisi ve idari yürütme vasıtasıdır.",
				"Vali, ilde Devletin ve Cumhurbaşkanının ayrı ayrı temsilcisi olduğu gibi bakanların her birinin de münferit temsilcisidir.",
				"Vali, il sınırları içinde bulunan genel ve özel bütün kolluk kuvvet ve teşkilatının amiridir.",
				"Vali, 5442 m.11/C uyarınca il sınırları içinde huzur ve güvenliğin sağlanması için 15 güne kadar sınırlı bölgeye giriş-çıkış yasağı gibi kamu düzeni tedbirleri alabilir.",
				"Vali, 3 sayılı CBK kapsamında I sayılı cetvelde yer alan ve istisnai memuriyet statüsüne sahip bir görevli olup Cumhurbaşkanı kararıyla atanır."
			], 1, "2017 Anayasa değişikliği ve 703 sayılı KHK (2018) sonrasında 5442 sayılı Kanunun 4. ve 9. maddeleri yeniden düzenlenmiştir: Buna göre eski \"Devletin ve Hükümetin temsilcisi ve ayrı ayrı her bakanın mümessili\" ifadesi kaldırılmış, yeni hüküm \"Vali, ilde Cumhurbaşkanının temsilcisi ve idari yürütme vasıtasıdır\" (m.9) şeklini almıştır! Kaymakam ise ilçede Cumhurbaşkanının idari yürütme vasıtasıdır (temsilcisi değil! m.27). Diğer C, D ve E şıkları doğrudur.", "2709 m.126 · 5442 m.4, 9, 11/C, 27 · 3 CBK (I) Sayılı Cetvel"),
			qKarma(16, 6, "İleri", "2709 sayılı Anayasanın 128. ve 53. maddeleri ile 657 sayılı Devlet Memurları Kanunu ve 4688 sayılı Kamu Görevlileri Sendikaları ve Toplu Sözleşme Kanunu birlikte değerlendirildiğinde, kamu görevlilerinin statüsüne ilişkin aşağıdaki ifadelerden hangisi doğrudur?", [
				"Memurların ve diğer kamu görevlilerinin nitelikleri, atanmaları, görev ve yetkileri, hakları ve yükümlülükleri, aylık ve ödenekleri ve diğer özlük işleri kanunla düzenlenir; ancak malî ve sosyal haklara ilişkin toplu sözleşme hükümleri saklıdır.",
				"Kamu görevlilerinin tüm mali, sosyal ve disiplin hakları yalnızca Cumhurbaşkanlığı kararnamesi ile düzenlenir.",
				"Toplu sözleşme görüşmelerinde uzlaşma sağlanamazsa Memur Sendikaları Konfederasyonu derhal genel grev kararı alabilir.",
				"Kamu görevlileri hakkında Kamu Görevlileri Hakem Kurulunun vereceği kararlara karşı Danıştayda iptal davası açılabilir.",
				"Devletin ve diğer kamu tüzelkişilerinin yürütmekle yükümlü oldukları asli ve sürekli kamu hizmetleri serbest sözleşmeli taşeron işçiler eliyle yürütülür."
			], 0, "2709 m.128/1-2 ve m.53/3-5 birlikte değerlendirildiğinde: Asli ve sürekli görevler memurlar ve diğer kamu görevlileri eliyle görülür. Özlük işleri kanunla düzenlenir (2010 eklemesiyle: \"Ancak, malî ve sosyal haklara ilişkin toplu sözleşme hükümleri saklıdır\" ve m.128/2’ye 2017’de eklenen üst kademe yöneticilerinin atanma usulünün CBK ile düzenlenmesi istisnaları hariç). Memurların grev hakkı yoktur (4688). Uyuşmazlıkta Kamu Görevlileri Hakem Kurulu kararı kesindir ve toplu sözleşme hükmündedir (m.53/5).", "2709 m.53, 128 · 657 m.4 · 4688 m.28–34"),
			qKarma(16, 7, "İleri", "2709 sayılı Anayasanın 129. maddesi ile 657 sayılı Devlet Memurları Kanununun disiplin rejimi (m.125–136) birlikte incelendiğinde, kamu görevlilerine uygulanacak disiplin cezalarına ilişkin aşağıdakilerden hangisi yanlıştır?", [
				"Memurlar ve diğer kamu görevlileri ile kamu kurumu niteliğindeki meslek kuruluşları ve bunların üst kuruluşları mensuplarına savunma hakkı tanınmadıkça disiplin cezası verilemez.",
				"657 sayılı Kanun m.130’a göre memura savunma yapması için yedi günden az olmamak üzere süre verilmesi veya verilen süre içinde savunmasını yapmadığı takdirde savunma hakkından vazgeçmiş sayılacağının yazılı olarak bildirilmesi zorunludur.",
				"2010 Anayasa değişikliğinden bu yana uyarma ve kınama cezaları dahil hiçbir disiplin kararı yargı denetimi dışında bırakılamaz.",
				"Memurlara verilen uyarma ve kınama disiplin cezaları Anayasa m.129/3 gereğince hâlen yargı denetimi dışındadır; yalnızca aylıktan kesme ve üstü cezalara dava açılabilir.",
				"Silahlı Kuvvetler mensupları hakkında disiplin işlemlerine ilişkin kanunla özel yargısal usuller ve istisnalar öngörülebilmesine karşın genel memurlar bakımından tüm disiplin cezaları idari yargıya tabidir."
			], 3, "2010 Anayasa değişikliği (5982 sayılı Kanun) ile 2709 m.129/3’te bulunan \"Uyarma ve kınama cezalarıyla ilgili olanlar hariç\" ibaresi tamamen kaldırılmıştır ve güncel metin \"Disiplin kararları yargı denetimi dışında bırakılamaz\" hükmünü taşır (yalnızca m.129/4’te Silahlı Kuvvetler mensupları ile hâkimler/savcılar hakkındaki özel hükümler saklı tutulmuştur). Savunma hakkı (m.129/2 ve 657 m.130) 7 günden az olmayan süre verilmesini şart koşar.", "2709 m.129/2-4 · 657 m.125, 130, 135"),
			qKarma(16, 8, "İleri", "Bir ilçede görevli bir tapu memurunun görevini yerine getirirken yaptığı ağır ihmal (görev kusuru) nedeniyle bir vatandaşın 500.000 TL maddi zarara uğraması hâlinde, 2709 sayılı Anayasanın 129/5. maddesi ve 657 sayılı Kanunun 13. maddesi uyarınca izlenecek tazminat davası yolu aşağıdakilerden hangisidir?", [
				"Zarar gören vatandaş, tazminat davasını rücu edilmek kaydıyla yalnızca idareye (Devlete) karşı idari yargıda tam yargı davası olarak açabilir; doğrudan memurun şahsına karşı adli yargıda dava açamaz.",
				"Vatandaş seçimlik hakka sahip olup dilerse doğrudan memura karşı asliye hukuk mahkemesinde, dilerse idareye karşı dava açabilir.",
				"Zarar memurun ağır ihmalinden doğduğu için idarenin sorumluluğu kalkar; dava yalnız memura açılır.",
				"Devlet ödediği tazminatı memurun kusuru oranında memura rücu etme hakkına sahip değildir.",
				"Memurun görev kusurundan kaynaklanan tazminat davalarında Anayasa Mahkemesi görevlidir."
			], 0, "2709 m.129/5 \"Memurlar ve diğer kamu görevlilerinin yetkilerini kullanırken işledikleri kusurlardan doğan tazminat davaları, kendilerine rücu edilmek kaydıyla ve kanunun gösterdiği şekil ve şartlara uygun olarak, ancak idare aleyhine açılabilir\" der (657 m.13 paraleldir). Bu hüküm, kamu görevlilerini görev sırasındaki hatalar nedeniyle doğrudan şahsi tazminat baskısından korurken mağdur vatandaşın güçlü bir borçluyla (idareyle) muhatap olmasını sağlar; idare ödediği tazminatı kusurlu memura rücu eder. (Yalnız görevden tamamen kopuk \"kişisel kusur\" hâllerinde adli yargıda memura doğrudan dava açılabilir.)", "2709 m.129/5 · 657 m.13 · 2577 m.2"),
			qKarma(16, 9, "İleri", "2709 sayılı Anayasanın 129. maddesinin son fıkrası ile 4483 sayılı Memurlar ve Diğer Kamu Görevlilerinin Yargılanması Hakkında Kanun birlikte incelendiğinde, bir ilçe özel idare veya bakanlık ilçe teşkilatı memuru ile o ilçenin kaymakamı hakkında görevleri sebebiyle işledikleri iddia edilen suçlardan dolayı soruşturma izni vermeye yetkili merciler aşağıdakilerden hangisinde doğru verilmiştir?", [
				"İlçede görevli memurlar hakkında Kaymakam; ilçe kaymakamı hakkında ise Vali soruşturma izni vermeye yetkilidir.",
				"Hem ilçe memurları hem de ilçe kaymakamı hakkında soruşturma iznini İçişleri Bakanı verir.",
				"İlçe kaymakamı hakkında soruşturma iznini ilçe Cumhuriyet başsavcısı verir.",
				"İlçede görevli memurlar hakkında soruşturma iznini belediye başkanı verir.",
				"İlçe kaymakamı hakkındaki soruşturma iznine karşı yapılan itirazlara sulh ceza hâkimliği bakar."
			], 0, "4483 sayılı Kanun m.3 uyarınca: (1) İlçede görevli memurlar ve diğer kamu görevlileri hakkında Kaymakam (3/a); (2) İlde ve merkez ilçede görevli memurlar ile ilçe kaymakamları hakkında Vali (3/b-c); (3) Bölge düzeyinde teşkilatlanan kurum memurları hakkında görev yaptıkları ilin Valisi (3/d); (4) Cumhurbaşkanı kararıyla atanan memurlar/üst düzey görevliler (örneğin valiler, bakanlık genel müdürleri vb.) hakkında Cumhurbaşkanı veya ilgili Bakan (3/e-f) soruşturma izni vermeye yetkilidir. İtiraz süresi tebliğden itibaren 10 gündür; itiraz mercii kaymakam izinlerinde Bölge İdare Mahkemesi, Bakan/CB/Vali/TBMM izinlerinde ise Danıştay İdari Dava (1.) Dairesidir (m.9).", "2709 m.129/6 · 4483 m.3, 9"),
			qKarma(16, 10, "Orta", "2709 sayılı Anayasanın 125. maddesi uyarınca idari işlemlere karşı açılacak davalarda \"dava açma süresi\"nin başlangıcı hakkında anayasal kural aşağıdakilerden hangisidir?", [
				"İdari işlemlere karşı açılacak davalarda süre, yazılı bildirim tarihinden başlar.",
				"Dava açma süresi işlemin kurum içinde imzalandığı tarihten itibaren işlemeye başlar.",
				"İdari işlem ilgilinin kulağına haricen geldiği (ıttıla) tarihten itibaren süre kesin olarak başlar.",
				"Anayasada tüm idari davalar için sabit 90 günlük bir hak düşürücü süre öngörülmüştür.",
				"Yazılı bildirim yapılmamış olsa dahi işlem tarihinden itibaren 15 gün geçmekle dava hakkı düşer."
			], 0, "2709 m.125/3 açıkça \"İdarî işlemlere karşı açılacak davalarda süre, yazılı bildirim tarihinden başlar\" hükmünü taşımaktadır. Bu anayasal güvence sayesinde, bireylere yazılı tebligat veya ilan yapılmaksızın dava açma süresinin geçirilmesi engellenir (2577 m.7 uyarınca genel dava açma süresi Danıştay ve idare mahkemelerinde 60 gün, vergi mahkemelerinde 30 gündür; ancak özel kanunlarda daha kısa süreler bulunabilir).", "2709 m.125/3 · 2577 m.7"),
			qKarma(16, 11, "İleri", "5442 sayılı İl İdaresi Kanunu ve 2709 sayılı Anayasanın 126. maddesi çerçevesinde, vali ile kaymakam arasındaki yetki ve hiyerarşi ilişkisi değerlendirildiğinde aşağıdakilerden hangisi yanlıştır?", [
				"Vali, ildeki tüm ilçelerin genel idaresini gözetir ve ilçelerdeki kaymakamların hiyerarşik üstü konumundadır.",
				"Vali genel emir (yönetmelik/genelge/emri) çıkarabilirken, kaymakamın ilçeye yönelik genel emir çıkarma yetkisi yoktur.",
				"Kaymakam, valinin talimat ve emirlerini yürütmekle ödevlidir ve ilçe memurları üzerinde vali adına denetim yapar.",
				"Kaymakam, doğrudan kendi imzasıyla yabancı devletlerin ilçedeki konsolosluklarıyla resmi diplomatik yazışma yapabilir.",
				"Kaymakam, ilçedeki genel ve özel kolluk kuvvetlerinin amiri sıfatıyla asayiş tedbirlerini alır."
			], 3, "5442 sayılı Kanun m.9 uyarınca konsolosluklarla ve sınır ötesi yerel makamlarla resmi ilişkileri yürütme veya merkezi idareyle koordinasyon yetkisi ilde Valiye (ve Dışişleri Bakanlığı koordinasyonuna) aittir; kaymakamın doğrudan yabancı devlet temsilcilikleriyle diplomatik yazışma veya dış temsil yetkisi bulunmamaktadır. Ayrıca valinin \"genel emir\" çıkarma (m.9/Ç, m.66) ve yetki genişliği yetkisi varken kaymakamda yoktur.", "2709 m.126 · 5442 m.9, 27–32, 66"),
			qKarma(16, 12, "İleri", "2709 sayılı Anayasanın 125. maddesi kapsamında 2010 Anayasa değişikliği ile eklenen \"tahkim\" istisnasına göre, hangi tür uyuşmazlıklarda kamu hizmetleriyle ilgili imtiyaz şartlaşma ve sözleşmelerinde doğacak anlaşmazlıkların çözümü için tahkim yolu öngörülebilir?", [
				"Kamu hizmetleriyle ilgili imtiyaz şartlaşma ve sözleşmelerinde bunlardan doğan uyuşmazlıkların millî veya milletlerarası tahkim yoluyla çözülmesi öngörülebilir; milletlerarası tahkime ancak yabancılık unsuru taşıyan uyuşmazlıklarda gidilebilir.",
				"Hiçbir kamu hizmeti imtiyaz sözleşmesinde yerli veya yabancı tahkime izin verilemez; tüm sözleşmeler yalnız Danıştayda görülür.",
				"Yabancılık unsuru taşımasa dahi yerli iki anonim şirket arasındaki belediye imtiyaz sözleşmesi doğrudan milletlerarası tahkime götürülebilir.",
				"Tahkim kararlarına karşı Anayasa Mahkemesine zorunlu temyiz başvurusu yapılır.",
				"Yalnızca yabancı yatırımcıların taraf olduğu iş sözleşmeleri m.125 kapsamında milletlerarası tahkim kapsamındadır."
			], 0, "2709 m.125/1’in ikinci ve üçüncü cümleleri uyarınca: \"Kamu hizmetleri ile ilgili imtiyaz şartlaşma ve sözleşmelerinde bunlardan doğan uyuşmazlıkların millî veya milletlerarası tahkim yoluyla çözülmesi öngörülebilir. Milletlerarası tahkime ancak yabancılık unsuru taşıyan uyuşmazlıklarda gidilebilir.\" 1999 değişikliğiyle giren bu hüküm, idari sözleşmelerde Danıştayın zorunlu yargı tekeline anayasal tahkim istisnası getirmiştir.", "2709 m.125/1 · 4501 sy. Kanun · 2575 m.24"),
			qKarma(16, 13, "İleri", "2709 sayılı Anayasanın 129. maddesi ile 657 sayılı Devlet Memurları Kanununun \"Memurların Ödev ve Sorumlulukları\" hükümleri birlikte incelendiğinde, kamu görevlilerinin \"kanunsuz emir\" karşısındaki anayasal durumu (m.137) aşağıdakilerden hangisinde doğru verilmiştir?", [
				"Kamu hizmetlerinde çalışan kişi, üstünden aldığı emri Anayasa, kanun, CBK veya yönetmelik hükümlerine aykırı görürse yerine getirmez ve aykırılığı emri verene bildirir; ancak üstü emrinde ısrar eder ve emrini yazı ile yenilerse, konusu suç teşkil etmediği sürece emir yerine getirilir ve sorumluluk emri verene ait olur.",
				"Üstü emrinde ısrar edip yazılı emir verirse konusu suç teşkil etse dahi memur bu emri mutlaka yerine getirmek zorundadır.",
				"Memur hukuka aykırı gördüğü her emri üstünün yazılı ısrarı olsa bile hiçbir koşulda yerine getiremez.",
				"Konusu suç teşkil eden emri yazılı emre güvenerek yerine getiren memur ceza sorumluluğundan tamamen kurtulur.",
				"Askerî hizmetlerin görülmesinde dahi yazılı tekrar emri olmaksızın hiçbir emir derhal yerine getirilemez."
			], 0, "2709 m.137 (\"Kanunsuz emir\"): (1) Hukuka aykırı emir yerine getirilmez ve aykırılık bildirimle üstüne iletilir; (2) Üst emrinde ısrar eder ve bu emrini yazı ile yenilerse emir yerine getirilir, bu hâlde emri yerine getiren sorumlu olmaz (sorumluluk emri verene aittir); (3) Ancak \"konusu suç teşkil eden emir, hiçbir suretle yerine getirilmez; yerine getiren kimse sorumluluktan kurtulamaz.\" (m.137/2); (4) Askerî hizmetlerde ve kamu düzeni/güvenliğinin korunmasında kanunla gösterilen istisnalar saklıdır.", "2709 m.137 · 657 m.11"),
			qKarma(16, 14, "İleri", "4483 sayılı Memurlar ve Diğer Kamu Görevlilerinin Yargılanması Hakkında Kanun ile 2709 sayılı Anayasanın 129/6. maddesi kapsamında \"soruşturma izni\" mekanizmasının istisnası olan ve doğrudan Cumhuriyet savcısı tarafından izin alınmaksızın soruşturulan suç/durum aşağıdakilerden hangisidir?", [
				"Ağır cezayı gerektiren suçüstü hâlleri ile 3628 sayılı Mal Bildiriminde Bulunulması, Rüşvet ve Yolsuzluklarla Mücadele Kanunu kapsamındaki rüşvet, irtikâp ve zimmet gibi suçlar",
				"Görev sırasında görevi kötüye kullanma ve görevi ihmal suçları",
				"Kaymakamın ilçe encümeni toplantısında verdiği idari kararlar",
				"Belediye başkanının imar ruhsatı verme yetkisini görev kapsamında kullanması",
				"Valinin il sınırları içinde aldığı güvenlik tedbirlerine ilişkin kararlar"
			], 0, "4483 sayılı Kanun m.2/3 gereğince \"ağır cezayı gerektiren suçüstü hâlleri genel hükümlere tabidir\" (izin alınmaz); ayrıca 3628 sayılı Kanun m.17 uyarınca rüşvet, irtikâp, zimmet, görev sırasında kaçakçılık gibi yolsuzluk suçları (müsteşar/vali/kaymakam gibi bazı üst görevliler hariç tutulmayan memurlar bakımından genel kural olarak 3628’e tabi ise de kaymakamlar dahil tüm memurlarda ağır cezalı suçüstü hâli ve 3628’in kapsamındaki rüşvet/zimmet suçları —vali/kaymakam hariç veya 3628 m.17 kapsamı— izin dışıdır). Görevi kötüye kullanma/ihmal gibi tipik görev suçları ise mutlaka 4483 izin usulüne tabidir.", "2709 m.129/6 · 4483 m.2 · 3628 m.17"),
			qKarma(16, 15, "Orta", "2709 sayılı Anayasanın 123. maddesi ve İdare Hukukunun \"kanuni idare ilkesi\" çerçevesinde, aşağıdakilerden hangisi merkezi idare içinde yer almayan, Devlet tüzelkişiliği dışında ayrı bir kamu tüzelkişiliğine sahip \"hizmet yerinden yönetim\" kuruluşudur?", [
				"Radyo ve Televizyon Üst Kurulu (RTÜK) veya Türkiye Cumhuriyet Merkez Bankası (TCMB) gibi düzenleyici/kamu tüzelkişiliğini haiz kurumlar",
				"İçişleri Bakanlığı İller İdaresi Genel Müdürlüğü",
				"İlçe Kaymakamlıkları ve İlçe Emniyet Müdürlükleri",
				"İl Valilikleri ve İl Nüfus ve Vatandaşlık Müdürlükleri",
				"Hazine ve Maliye Bakanlığı taşra defterdarlıkları"
			], 0, "Bakanlıklar, valilikler, kaymakamlıklar ve taşra il/ilçe müdürlüklerinin ayrı birer kamu tüzelkişiliği yoktur; bunlar Devlet tüzelkişiliği (merkezi idare) içinde yer alırlar. Buna karşılık RTÜK, BDDK, EPDK, SGK, YÖK, üniversiteler, TRT ve KİT’ler ayrı kamu tüzelkişiliğine sahip hizmet yerinden yönetim kuruluşlarıdır.", "2709 m.123, 126, 130, 133"),
			qKarma(16, 16, "İleri", "2709 sayılı Anayasanın 128. maddesinin 3. fıkrası uyarınca \"üst kademe yöneticilerinin yetiştirilme usul ve esasları\" ile 3 sayılı CBK birlikte değerlendirildiğinde aşağıdakilerden hangisi doğrudur?", [
				"Üst kademe yöneticilerinin yetiştirilme usul ve esasları kanunla özel olarak düzenlenir (m.128/3); atanmalarına ilişkin usul ve esaslar ise 2017 değişikliği sonrası m.104/9 gereğince Cumhurbaşkanlığı kararnamesi (3 sayılı CBK) ile düzenlenir.",
				"Üst kademe yöneticilerinin hem yetiştirilmeleri hem özlük hakları yalnız yönetmelikle düzenlenir.",
				"2017 sonrasında Anayasanın 128. maddesinin tamamı yürürlükten kaldırılmıştır.",
				"Üst kademe yöneticilerinin disiplin suçları hiçbir şekilde yargı denetimine tabi değildir.",
				"657 sayılı Kanun kapsamındaki hiçbir memur üst kademe kamu yöneticisi olarak atanamaz."
			], 0, "2709 m.128/3 açıkça \"Üst kademe yöneticilerinin yetiştirilme usul ve esasları, kanunla özel olarak düzenlenir\" hükmünü taşırken; m.104/9 ve m.128/2’nin 2017 ek cümlesi \"üst kademe kamu yöneticilerinin atanmalarına ilişkin usul ve esasları Cumhurbaşkanlığı kararnamesi ile düzenler\" hükmünü koymuştur. Böylece yetiştirme kanunla, atama usulü 3 CBK ile düzenlenmektedir; ancak AYM içtihadına göre özlük ve mali haklar yine m.128/2 kapsamında kanunla düzenlenir.", "2709 m.104/9, 128/2-3 · 3 CBK"),
			qKarma(16, 17, "İleri", "2709 sayılı Anayasanın 125. maddesi uyarınca idarenin yargı kararlarını yerine getirme yükümlülüğü ve 2577 sayılı İYUK m.28 birlikte değerlendirildiğinde, bir idare mahkemesince verilen iptal veya yürütmenin durdurulması kararını kasten yerine getirmeyen idari makam ve kamu görevlisi hakkında ortaya çıkan hukuki sonuçlar nelerdir?", [
				"Danıştay, bölge idare mahkemeleri, idare ve vergi mahkemelerinin esasa ve yürütmenin durdurulmasına ilişkin kararlarının icaplarına göre idare, gecikmeksizin işlem tesis etmeye veya eylemde bulunmaya mecburdur; bu süre hiçbir şekilde kararın idareye tebliğinden başlayarak otuz günü geçemez; aksine davranış idarenin tazminat sorumluluğu yanında kararı yerine getirmeyen kamu görevlisine karşı da tazminat davası açılabilmesine yol açar.",
				"İdare, mahkeme kararını beğenmezse üst idari amir onayıyla 1 yıl erteleyebilir.",
				"Yürütmenin durdurulması kararları yalnız tavsiye niteliğinde olduğundan idareyi bağlamaz.",
				"Mahkeme kararını yerine getirmeyen kamu görevlisi aleyhine Anayasanın 129/5. maddesi nedeniyle kesinlikle şahsi tazminat davası açılamaz.",
				"İdari yargı kararlarının uygulanması için Cumhurbaşkanı onayı şarttır."
			], 0, "2709 m.138/4 (yargı kararlarına uyma zorunluluğu) ve 2577 sayılı İYUK m.28 uyarınca idare kararın tebliğinden itibaren en geç 30 gün içinde kararın gereğini yerine getirmek zorundadır. İYUK m.28/3-4’e göre kararları kasten yerine getirmeyen veya ağır kusuruyla uygulamayan kamu görevlisine karşı da (m.129/5’ten istisna olarak veya 28/4 özel hükmü gereği idare aleyhine açılabileceği gibi ilgili kamu görevlisi aleyhine de) tazminat davası açılabilir ve ceza sorumluluğu (görevi kötüye kullanma) doğar.", "2709 m.125, 138/4 · 2577 m.28"),
			qKarma(16, 18, "İleri", "2709 sayılı Anayasanın 70. maddesi ve 657 sayılı Devlet Memurları Kanununun 48. maddesi birlikte incelendiğinde, kamu hizmetine girme hakkına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Her Türk, kamu hizmetlerine girme hakkına sahiptir.",
				"Hizmete alınmada, görevin gerektirdiği niteliklerden başka hiçbir ayırım gözetilemez.",
				"657 sayılı Kanunun 48. maddesi gereğince kasten işlenen bir suçtan dolayı bir yıl veya daha fazla süreyle hapis cezasına mahkûm olanlar —af edilmiş olsalar dahi bazı katalog suçlarda olduğu gibi— memuriyete engel statüde değerlendirilir.",
				"Kamu hizmetine girme hakkı Anayasanın Siyasi Haklar ve Ödevler bölümünde düzenlendiği için olağan Cumhurbaşkanlığı kararnamesi ile doğrudan sınırlandırılabilir.",
				"Anayasada öngörülen bu hak, liyakat ilkesinin anayasal dayanağını oluşturur."
			], 3, "Kamu hizmetine girme hakkı (m.70), 2709 Anayasasının İkinci Kısmının Dördüncü Bölümünde (Siyasi Haklar ve Ödevler) yer alır. Hem m.13 (temel haklar yalnız kanunla sınırlanabilir) hem de m.104/17 (4. Bölümdeki siyasi haklar olağan CBK ile düzenlenemez) gereğince bu hak olağan CBK ile kesinlikle sınırlandırılamaz veya düzenlenemez!", "2709 m.13, 70, 104/17 · 657 m.48"),
			qKarma(16, 19, "İleri", "Bir bakanlığın merkez teşkilatında görev yapan bir memur hakkında \"devlet memurluğundan çıkarma\" disiplin cezası uygulanması gündeme geldiğinde, 657 sayılı Kanun m.126 ve 2709 m.129 çerçevesinde bu cezayı vermeye yetkili merci ile savunma süresi aşağıdakilerden hangisidir?", [
				"Yetkili merci ilgili bakanlığın Yüksek Disiplin Kuruludur; memura yedi günden az olmamak üzere savunma süresi verilir ve Yüksek Disiplin Kurulunun dosya inceleme ve sözlü savunma/avukat hakları saklıdır.",
				"Yetkili merci memurun doğrudan amiri olan şube müdürüdür; savunma süresi 24 saattir.",
				"Devlet memurluğundan çıkarma cezasını yalnızca Vali verir.",
				"Devlet memurluğundan çıkarma cezasına karşı idari yargıda dava açılamaz.",
				"Devlet memurluğundan çıkarma cezası kesinleşmeden TBMM Dilekçe Komisyonunun onayına sunulur."
			], 0, "657 sayılı Kanun m.126/3 gereğince Devlet memurluğundan çıkarma cezası, amirlerin bu yoldaki isteği üzerine memurun bağlı bulunduğu kurumun Yüksek Disiplin Kurulu kararı ile verilir. m.129 ve 130 uyarınca savunma alınmadan (en az 7 gün süre verilmeden) disiplin cezası verilemez; Yüksek Disiplin Kurulunda ilgili memur soruşturma evrakını inceleme, tanık dinletme, sözlü veya vekil/avukat aracılığıyla savunma yapma hakkına sahiptir ve verilen karara karşı idari yargı yolu açıktır (2709 m.129/3).", "2709 m.129/2-3 · 657 m.126, 129, 130"),
			qKarma(16, 20, "İleri", "2709 sayılı Anayasanın 123–129. maddeleri bütünü içinde değerlendirildiğinde, \"merkezi idarenin başkent teşkilatında yer almayıp doğrudan Cumhurbaşkanlığına veya bakanlıklara bağlı ya da ilgili/ilişkili statüde bulunan ve kamu tüzelkişiliğine sahip olan bir düzenleyici ve denetleyici kurumun (örneğin EPDK veya BDDK)\" işlemleri üzerindeki denetim türü aşağıdakilerden hangisidir?", [
				"Yargısal denetimi idari yargıda (2575 m.24 çerçevesinde ülke çapındaki düzenleyici işlemleri için Danıştayda, bireysel işlemleri için idare mahkemelerinde veya özel kanundaki mercide) yapılır; idari bütünlük içinde ilgili/ilişkili bakanlığın ise ancak kanun veya CBK ile öngörülen sınırlı idari vesayet/gözetim yetkisi söz konusu olabilir.",
				"Düzenleyici ve denetleyici kurumlar tamamen Anayasa Mahkemesinin idari hiyerarşisine tabidir.",
				"Bu kurumların hiçbir işlemine karşı dava açılamaz.",
				"İlgili bakan bu kurumların kurul kararlarını hiyerarşi yetkisiyle her zaman re’sen iptal edip yerine yeni kurul kararı yazabilir.",
				"Bu kurumlar belediyeler gibi seçilmiş organlara sahip mahalli idareler statüsündedir."
			], 0, "EPDK, BDDK, SPK, RTÜK, Rekabet Kurumu gibi düzenleyici ve denetleyici kurumlar ayrı kamu tüzelkişiliğine sahip \"bağımsız idari otoriteler\" (hizmet yerinden yönetim) statüsündedir. Ayrı tüzelkişilikleri ve bağımsızlıkları nedeniyle üzerlerinde klasik bakanlık \"hiyerarşisi\" değil, kanunla/CBK ile çerçevesi çizilen çok sınırlı bir \"ilişkili bakanlık gözetimi/vesayeti\" vardır (bakan kurul kararını hiyerarşiyle bozup yerine karar alamaz). İşlemleri m.125 gereği idari yargı denetimine tabidir.", "2709 m.123, 125 · 2575 m.24")
		]
	},
	{
		id: "anayasa-karma-17",
		testNumber: 17,
		title: "Karma Test 17 · Mahalli İdareler, Yükseköğretim, TRT ve Meslek Kuruluşları",
		articleRange: "2709 m.127, 130–135 · 5393 · 5302 · 5216 · 442 · 2972 · 2547",
		focusSummary: "İl özel idaresi, belediye ve köyün anayasal statüsü, 5 yıllık seçim ve organlık kaybı yargısal denetimi, İçişleri Bakanının geçici görevden uzaklaştırma yetkisi, Cumhurbaşkanı izniyle kurulan mahalli birlikler, üniversitelerin kanunla kuruluşu, TRT özerkliği ve meslek kuruluşları.",
		durationMinutes: 25,
		questions: [
			qKarma(17, 1, "İleri", "2709 sayılı Anayasanın 127. maddesi ile 5393 sayılı Belediye Kanunu ve 5216 sayılı Büyükşehir Belediyesi Kanunu birlikte incelendiğinde, mahalli idarelerin kuruluşu ve karar organlarının belirlenmesiyle ilgili aşağıdaki ifadelerden hangisi doğrudur?", [
				"İl özel idaresi, belediye ve köy şeklindeki üç mahalli idare türünün kuruluş esasları ile karar organları Anayasa gereği ancak kanunla düzenlenebilir; genel karar organları seçmenler tarafından beş yılda bir seçilir.",
				"Yeni bir büyükşehir belediyesi ya da ilçe belediyesi kurulması, Anayasanın 123/3. maddesi dayanak gösterilerek olağan Cumhurbaşkanlığı kararnamesiyle yapılabilir.",
				"Büyükşehir belediye meclisi ve il genel meclisi seçimle değil, ilçe kaymakamları arasından valinin belirlemesiyle oluşturulur.",
				"Mahalli idare seçimlerinin yenilenme dönemi altı yılda bir olup aynı gün milletvekili seçimleri de yapılır.",
				"Köy ihtiyar meclisi üyeleri ve muhtar doğrudan İçişleri Bakanlığı tarafından atanır."
			], 0, "Anayasanın 127. maddesi mahalli idareleri il, belediye ve köy halkının müşterek yerel ihtiyaçlarını karşılamak üzere kuruluş esasları kanunla belirtilen ve genel karar organları seçmenlerce oluşturulan kamu tüzelkişileri olarak tanımlar. Genel seçimleri 5 yılda bir yapılır (2972 sy. Kanun). Mahalli idareler anayasal olarak münhasır kanun alanında kaldığından CBK ile kurulamaz veya kaldırılamaz.", "2709 m.127 · 5393 m.4 · 5216 m.4 · 2972 m.8"),
			qKarma(17, 2, "İleri", "Bir ilçe belediye başkanı hakkında görevle ilgili bir suç sebebiyle Cumhuriyet başsavcılığınca soruşturma başlatılması durumunda, 2709 sayılı Anayasanın 127/4. maddesi ile 5393 sayılı Belediye Kanununun 47. maddesi birlikte değerlendirildiğinde geçici tedbir yetkisi kime aittir ve süreç nasıl işler?", [
				"İçişleri Bakanı, kesin hükme kadar geçici bir tedbir olarak belediye başkanını görevden uzaklaştırabilir; 5393 sayılı Kanun gereğince bu uzaklaştırma kararı iki ayda bir gözden geçirilir.",
				"Belediye başkanını geçici olarak görevden uzaklaştırma yetkisi ilçe kaymakamına aittir ve kaymakam kararı kesindir.",
				"Soruşturma açıldığı anda belediye başkanlığı sıfatı İçişleri Bakanının onayıyla tamamen ve kesin biçimde düşer; yargı kararı beklenmez.",
				"Geçici görevden uzaklaştırma yetkisini yalnızca Vali kullanabilir ve karar bir yıl boyunca gözden geçirilmez.",
				"Belediye başkanı hakkındaki görevden uzaklaştırma tedbiri yalnızca TBMM Genel Kurulu kararıyla uygulanabilir."
			], 0, "Anayasanın 127/4. maddesi iki ayrı mekanizma kurar: Seçilmiş organların organlık sıfatını kaybetmeleri hakkındaki denetim yalnız yargı yoluyla (Danıştay) olur. Ancak görevleriyle ilgili bir suç sebebiyle hakkında soruşturma veya kovuşturma açılan mahalli idare organları veya bu organların üyelerini geçici bir tedbir olarak kesin hükme kadar İçişleri Bakanı görevden uzaklaştırabilir. 5393 m.47 bu tedbirin iki ayda bir gözden geçirilerek kamu yararı kalmazsa kaldırılmasını öngörür.", "2709 m.127/4 · 5393 m.47 · 2575 m.24"),
			qKarma(17, 3, "İleri", "2709 sayılı Anayasanın 127/6. maddesi (2017 değişikliği sonrası metni) ve 5355 sayılı Mahalli İdare Birlikleri Kanunu uyarınca, birden fazla mahalli idarenin belirli kamu hizmetlerini görmek amacıyla kendi aralarında birlik kurmaları için gerekli izin mercii aşağıdakilerden hangisidir?", [
				"Bakanlar Kurulunun ortak kararnamesi",
				"Cumhurbaşkanının izni",
				"TBMM İçişleri Komisyonunun onayı",
				"Danıştay Birinci Dairesinin uygunluk kararı",
				"Bölge İdare Mahkemesinin tescil kararı"
			], 1, "2017 Anayasa değişikliği ile Anayasanın 127. maddesinin son fıkrasında yer alan Bakanlar Kurulu ibaresi kaldırılmış ve yerine Cumhurbaşkanı ibaresi getirilmiştir. Buna göre mahalli idarelerin belirli kamu hizmetlerinin görülmesi amacı ile kendi aralarında Cumhurbaşkanının izni ile birlik kurmaları, görevleri, yetkileri ve mali işleri kanunla (5355 sayılı Kanun) düzenlenir.", "2709 m.127/6 · 5355 m.4"),
			qKarma(17, 4, "İleri", "2709 sayılı Anayasanın 127. maddesinin 3. fıkrası ile 2972 sayılı Mahalli İdareler İle Mahalle Muhtarlıkları ve İhtiyar Heyetleri Seçimi Hakkında Kanun çerçevesinde, milletvekili genel seçimine bir yıldan az süre kala mahalli idareler ara seçimi veya genel seçiminin ertelenmesi/birleştirilmesi nasıl düzenlenmiştir?", [
				"Anayasaya göre milletvekili genel veya ara seçiminden önceki veya sonraki bir yıl içinde yapılması gereken mahalli idareler organlarına veya bu organların üyelerine ilişkin genel veya ara seçimler milletvekili genel veya ara seçimleriyle birlikte yapılır.",
				"Mahalli idare seçimleri hiçbir nedenle milletvekili seçimleriyle birleştirilemez; daima ayrı tarihlerde yapılır.",
				"Cumhurbaşkanı, ekonomik gerekçelerle mahalli idare seçimlerini herhangi bir yıl sınırı olmaksızın iki yıl erteleyebilir.",
				"Milletvekili genel seçiminin yapılacağı yıl mutlaka tüm köy muhtarlığı seçimleri iptal edilir ve atama yapılır.",
				"Anayasanın 127. maddesindeki birleştirme kuralı yalnız büyükşehir belediye başkanlıkları için geçerlidir."
			], 0, "Anayasanın 127/3. maddesinin açık hükmü uyarınca milletvekili genel veya ara seçiminden önceki veya sonraki bir yıl içinde yapılması gereken mahalli idareler organlarına veya bu organların üyelerine ilişkin genel veya ara seçimler milletvekili genel veya ara seçimleriyle birlikte yapılır. Bu anayasal kural seçim ekonomisi ve seçmen katılımını korumak amacıyla konulmuştur.", "2709 m.127/3 · 2972 m.8, 29"),
			qKarma(17, 5, "Orta", "5302 sayılı İl Özel İdaresi Kanunu ve 5393 sayılı Belediye Kanunu ile 2709 sayılı Anayasanın 127. maddesi karşılaştırıldığında, il özel idaresinin ve belediyenin yürütme organlarına ilişkin aşağıdakilerden hangisi doğrudur?", [
				"İl özel idaresinin karar organı olan il genel meclisi seçimle oluşurken yürütme organı niteliğindeki vali merkezî idarece atanır; belediyede ise hem karar organı (belediye meclisi) hem de yürütme organı (belediye başkanı) doğrudan seçmenler tarafından seçilir.",
				"İl özel idaresinde vali de il genel meclisi tarafından seçilmektedir.",
				"Belediye encümeni doğrudan tüm ilçe seçmenlerinin oyuyla beş yıllığına seçilir.",
				"Büyükşehir belediyesi bulunan illerde il özel idareleri tüzelkişiliklerini koruyarak köy hizmetlerine devam eder.",
				"Köy muhtarının yürütme yetkisi yoktur; tüm köy işlerini kaymakam doğrudan yürütür."
			], 0, "İl özel idaresi karma bir yapıya sahiptir: İl genel meclisi halk tarafından seçilir ancak başı ve yürütme organı merkezden atanan Vali dir (5302 m.29). Belediyelerde ise hem meclis hem de başkan halk tarafından seçilir (5393 m.17, 37). 6360 sayılı Kanun uyarınca büyükşehir belediyesi bulunan illerde il özel idarelerinin tüzelkişiliği kaldırılmıştır.", "2709 m.127 · 5302 m.9, 25, 29 · 5393 m.17, 37 · 6360"),
			qKarma(17, 6, "İleri", "2709 sayılı Anayasanın 127. maddesinin 4. fıkrası ile 5393 sayılı Belediye Kanununun 30. maddesi birlikte incelendiğinde, bir belediye meclisinin görevine ilişkin işleri süreklilik arz edecek biçimde ihmal etmesi veya belediyeye verilen görevlerle ilgisi olmayan siyasi konularda karar alması durumunda meclisin feshedilmesine hangi merci karar verir?", [
				"İçişleri Bakanlığının bildirimi üzerine Danıştay",
				"Doğrudan il valisi ve il idare kurulu",
				"Cumhurbaşkanı kararıyla Resmî Gazete ilanı",
				"TBMM Yerel Yönetimler Alt Komisyonu",
				"Sayıştay Temyiz Kurulu"
			], 0, "Anayasanın 127/4. maddesi uyarınca mahalli idarelerin seçilmiş organlarının organlık sıfatını kazanmalarına ilişkin itirazların çözümü ve kaybetmeleri konusundaki denetim yargı yolu ile olur. 5393 sayılı Belediye Kanunu m.30 bu anayasal ilkenin somutlaşması olarak meclisin kanunun öngördüğü durumlarda İçişleri Bakanlığının bildirimi üzerine Danıştay kararı ile feshedileceğini hükme bağlar.", "2709 m.127/4 · 5393 m.30 · 2575 m.24"),
			qKarma(17, 7, "İleri", "2709 sayılı Anayasanın 127/5. maddesinde tanımlanan merkezi idarenin mahalli idareler üzerindeki \"idari vesayet\" yetkisinin anayasal amaçları arasında aşağıdakilerden hangisi sayılmamıştır?", [
				"Mahalli hizmetlerin idarenin bütünlüğü ilkesine uygun şekilde yürütülmesini sağlamak",
				"Kamu görevlerinde birliği sağlamak",
				"Toplum yararını korumak",
				"Mahalli ihtiyaçların gereği gibi karşılanmasını sağlamak",
				"Belediye bütçelerinin tamamını doğrudan merkezi bakanlık bütçesine aktararak yerel özerkliği ortadan kaldırmak"
			], 4, "Anayasanın 127/5. maddesinde merkezi idarenin mahalli idareler üzerindeki idari vesayet yetkisinin dört anayasal amacı sayılmıştır: (1) Mahalli hizmetlerin idarenin bütünlüğü ilkesine uygun şekilde yürütülmesi, (2) Kamu görevlerinde birlik sağlanması, (3) Toplum yararının korunması, (4) Mahalli ihtiyaçların gereği gibi karşılanması. Yerel yönetimlere görevleri ile orantılı gelir kaynakları sağlanması Anayasa güvencesidir (m.127/son).", "2709 m.127/5-6"),
			qKarma(17, 8, "İleri", "2709 sayılı Anayasanın 130. ve 131. maddeleri ile 2547 sayılı Yükseköğretim Kanunu birlikte incelendiğinde, üniversitelerin kuruluşu, bilimsel özerkliği ve yükseköğretim denetimiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Devlet tarafından veya kazanç amacına yönelik olmamak şartıyla vakıflar tarafından kurulacak yükseköğretim kurumları yalnızca kanunla kurulur.",
				"Üniversiteler kamu tüzelkişiliğine ve bilimsel özerkliğe sahiptir; ancak fakülte, enstitü ve yüksekokul binaları Devletin gözetim ve denetimi altındadır.",
				"Üniversite yöneticileri, öğretim üyeleri ve yardımcıları hiçbir şartta ülke dışında veya içinde bilimsel araştırma ve yayında bulunma hürriyetinden mahrum bırakılamazlar; ancak üniversite binaları içinde serbestçe suç işlenmesi hâlinde kolluk müdahalesi için hiçbir savcılık izni gerekmeksizin genel hükümlere göre müdahale yapılamaz değil, bizzat üniversite özerkliği kolluk görevlilerinin suç kovuşturmasına engel değildir.",
				"Vakıflar tarafından kurulan yükseköğretim kurumları dahi Anayasa gereği Devletin gözetim ve denetimine tabi olup kamu tüzelkişiliğine sahiptir.",
				"Yükseköğretim Kurulunun (YÖK) bütün üyeleri yalnızca üniversiteler arası kurultay tarafından seçilir; Cumhurbaşkanının üye veya rektör atama yetkisi Anayasada tamamen kaldırılmıştır."
			], 4, "Anayasanın 130/6 ve 131/2. maddeleri gereğince rektörler Cumhurbaşkanınca atanır; Yükseköğretim Kurulu (YÖK) ise üniversiteler ve Cumhurbaşkanınca seçilen üyelerden oluşur (Cumhurbaşkanı YÖK üyelerinin bir kısmını doğrudan, bir kısmını da Üniversitelerarası Kurulun seçtiği adaylar arasından atar; 3 sayılı CBK I sayılı cetvelde yer alırlar). Hem devlet hem vakıf üniversiteleri kanunla kurulur ve kamu tüzelkişiliğine sahiptir.", "2709 m.130, 131 · 2547 m.6, 13 · 3 CBK"),
			qKarma(17, 9, "Orta", "2709 sayılı Anayasanın 130. maddesinin 9. fıkrası ile 2547 sayılı Yükseköğretim Kanunu uyarınca, üniversite organlarının yetkili makamlara hesap verme ve yükseköğretim kurumları üzerinde Devletin denetim yetkisi hakkında aşağıdakilerden hangisi doğrudur?", [
				"Yükseköğretim kurumlarının, öğretim elemanlarının ve öğrencilerinin öğrenim ve öğretim hürriyetini ihlal etmeyen hallerde yönetim ve denetim esasları kanunla düzenlenir; üniversiteler Sayıştayın mali denetimine ve YÖK’ün yükseköğretim denetimine tabidir.",
				"Devlet üniversiteleri Sayıştay denetiminden tamamen muaftır.",
				"Vakıf üniversiteleri Anayasanın 130. maddesi uyarınca hiçbir devlet denetimine tabi değildir.",
				"Üniversite öğretim üyeleri siyasi partilere kesinlikle üye olamazlar.",
				"Üniversitelerde rektörlerin görevden alınması yalnız Danıştay Genel Kurulu kararıyla mümkündür."
			], 0, "Devlet üniversiteleri 5018 sayılı Kanunun II sayılı cetvelinde özel bütçeli idare olarak yer alır ve Sayıştay denetimine tabidir (m.160). Vakıf üniversiteleri de m.130/2 ve 130/10 gereği mali, idari ve ekonomik konularda Devletin gözetim ve denetimine tabidir. 1995 Anayasa değişikliğinden beri öğretim elemanları yükseköğretim kurumlarının organlarında görev almamak kaydıyla siyasi partilere üye olabilirler (m.68/6 ve 2820 m.11).", "2709 m.68/6, 130, 131, 160 · 5018 (II) Sayılı Cetvel · 2547"),
			qKarma(17, 10, "İleri", "2709 sayılı Anayasanın 131. maddesi ile 2547 sayılı Yükseköğretim Kanununun 6. maddesi birlikte incelendiğinde, Yükseköğretim Kurulu (YÖK) üyelerinin belirlenme usulü ve hukuki niteliği hakkında aşağıdakilerden hangisi doğrudur?", [
				"Yükseköğretim Kurulu; üniversiteler tarafından seçilen ve Cumhurbaşkanınca atanan üyeler ile Cumhurbaşkanı tarafından doğrudan seçilip atanan üyelerden oluşur (2017 uyum düzenlemeleri sonrası 21 üyeli yapı).",
				"Yükseköğretim Kurulu üyelerinin tamamı TBMM Genel Kurulu tarafından 2/3 çoğunlukla seçilir.",
				"Genelkurmay Başkanlığı tarafından seçilen bir askeri temsilci hâlen YÖK doğal üyesidir.",
				"YÖK ayrı bir kamu tüzelkişiliği olmayıp Millî Eğitim Bakanlığına bağlı bir şube müdürlüğüdür.",
				"YÖK üyeleri ömür boyu görev yapar ve 65 yaş haddine tabi değildir."
			], 0, "Anayasanın 131/2. maddesi YÖK’ün üniversiteler ve Cumhurbaşkanınca seçilen üyelerden kurulacağını hükme bağlar. 2017/2018 düzenlemeleriyle Bakanlar Kurulu kontenjanı Cumhurbaşkanına geçmiş ve Genelkurmay temsilciliği kaldırılmıştır; 21 üye (7 doğrudan CB, 7 Üniversitelerarası Kurulun seçip CB’nin atadığı profesörler + diğer kurumsal kontenjanlarla 2547 m.6 yapısı) kamu tüzelkişiliğini haiz özerk bir yükseköğretim kuruluşunu oluşturur.", "2709 m.131 · 2547 m.6 · 3 CBK"),
			qKarma(17, 11, "İleri", "2709 sayılı Anayasanın 133. maddesi ile 6112 sayılı Radyo ve Televizyonların Kuruluş ve Yayın Hizmetleri Hakkında Kanun ve 2954 sayılı Türkiye Radyo ve Televizyon Kanunu birlikte okunduğunda, TRT ile RTÜK’ün anayasal statüsü hakkında aşağıdakilerden hangisi yanlıştır?", [
				"Devletçe kamu tüzelkişiliği olarak kurulan tek radyo ve televizyon kurumu (TRT) ile kamu tüzelkişilerinden yardım gören haber ajanslarının özerkliği ve yayınlarının tarafsızlığı esastır.",
				"1993 Anayasa değişikliği ile radyo ve televizyon istasyonları kurmak ve işletmek üzerindeki devlet tekeli kaldırılmış; kanunla düzenlenecek şartlar çerçevesinde özel radyo ve televizyon kurulması serbest bırakılmıştır.",
				"Radyo ve Televizyon Üst Kurulu (RTÜK) dokuz üyeden oluşur ve üyeleri TBMM Genel Kurulu tarafından siyasi parti gruplarının üye sayısı oranında belirlenecek adaylar arasından seçilir.",
				"RTÜK üyeleri Anayasa m.133 uyarınca doğrudan Cumhurbaşkanı tarafından hiçbir Meclis seçimi olmaksızın atanır.",
				"RTÜK kararlarına karşı idari yargı yolu açıktır."
			], 3, "2005 değişikliği ile Anayasanın 133/2. maddesine RTÜK’ün anayasal statüsü eklenmiştir: RTÜK, TBMM Genel Kurulunca seçilen 9 üyeden oluşur. Siyasi parti gruplarının üye sayısı oranında belirlenen kontenjana göre göstereceği ikişer kat aday arasından TBMM Genel Kurulu seçim yapar. Dolayısıyla RTÜK üyelerini Cumhurbaşkanı değil TBMM seçer.", "2709 m.133 · 6112 m.34–35 · 2954"),
			qKarma(17, 12, "Orta", "2709 sayılı Anayasanın 135. maddesinde düzenlenen \"kamu kurumu niteliğindeki meslek kuruluşları\"nın (barolar, tabip odaları, ticaret ve sanayi odaları vb.) hukuki nitelikleri ve kuruluş/denetim esasları hakkında aşağıdakilerden hangisi doğrudur?", [
				"Belli bir mesleğe mensup olanların müşterek ihtiyaçlarını karşılamak, mesleki faaliyetlerini kolaylaştırmak ve mesleğin genel menfaatlere uygun gelişmesini sağlamak amacıyla kanunla kurulurlar ve organları kendi üyeleri tarafından kanunda gösterilen usullere göre yargı gözetimi altında gizli oyla seçilir.",
				"Kamu kurumu niteliğindeki meslek kuruluşları özel hukuk derneği statüsünde olup Dernekler Kanununa göre valiliğe bildirimle kurulurlar.",
				"Organ seçimlerinde yargı gözetimi şart değildir; meslek kuruluşu yönetim kurulu oylamayı kendisi denetler.",
				"Bu kuruluşlar mali ve idari bakımdan Devletin hiçbir denetimine tabi değildir.",
				"Kamu kurum ve kuruluşları ile kamu iktisadi teşebbüslerinde asli ve sürekli görevlerde çalışanların da mesleklerini yürütebilmeleri için ilgili meslek kuruluşuna zorunlu üye olmaları şarttır."
			], 0, "Anayasanın 135. maddesi uyarınca kamu kurumu niteliğindeki meslek kuruluşları ve üst kuruluşları: (1) Kanunla kurulur ve kamu tüzelkişisidir; (2) Organları kendi üyeleri tarafından kanunda gösterilen usullere göre yargı gözetimi altında gizli oyla seçilir (m.135/2); (3) Kamu kurumları ile KİT’lerde asli ve sürekli görevlerde çalışanlar bakımından üyelik mecburiyeti yoktur (m.135/1); (4) Devletin idari ve mali denetimine tabidir (m.135/5); (5) Amaçları dışında faaliyet gösteremezler (m.135/3).", "2709 m.135 · 1136 · 5174"),
			qKarma(17, 13, "İleri", "2709 sayılı Anayasanın 135. maddesinin 6. ve 7. fıkraları çerçevesinde, amaçları dışında faaliyet gösteren kamu kurumu niteliğindeki meslek kuruluşlarının sorumlu organlarının görevlerine son verilmesi ve geçici olarak faaliyetten men edilmesi süreçleri nasıl işler?", [
				"Sorumlu organların görevlerine son verilmesine ve yerlerine yenilerinin seçilmesine Adalet Bakanlığının veya Cumhuriyet başsavcılığının istemi üzerine mahkeme karar verir; millî güvenlik, kamu düzeni, suç işlenmesini önleme gibi gecikmesinde sakınca bulunan hâllerde ise kanunla görevlendirilen merci bu kuruluşları faaliyetten men edebilir ve kararını 24 saat içinde görevli hâkimin onayına sunar.",
				"Vali, amaç dışı faaliyet tespit ettiği baro veya ticaret odası yönetim kurulunu mahkeme kararı olmaksızın süresiz olarak feshedebilir.",
				"Geçici faaliyetten men kararının hâkim onayına sunulması için kanunda otuz günlük bir süre tanınmıştır.",
				"Hâkim, kendisine sunulan geçici faaliyetten men kararını bir ay içinde karara bağlar.",
				"Meslek kuruluşlarının merkez organları yalnızca TBMM İçişleri Komisyonu kararıyla kapatılabilir."
			], 0, "Anayasanın 135/6-7. maddeleri iki güvenceyi net biçimde ayırır: (1) Amaçları dışında faaliyet gösteren meslek kuruluşlarının sorumlu organlarının görevine son verilmesine kanunun belirlediği merciin veya Cumhuriyet savcısının istemi üzerine mahkeme karar verir; (2) Türk Devletinin varlık ve bağımsızlığının, ülkenin ve milletin bölünmezliğinin, toplumun huzurunun korunması gibi gecikmesinde sakınca bulunan hâllerde kanunla yetkili kılınan merci (örneğin İçişleri Bakanlığı/vali) faaliyetten men edebilir, ancak bu karar 24 saat içinde görevli hâkimin onayına sunulur ve hâkim 48 saat içinde kararını açıklamazsa idari karar kendiliğinden yürürlükten kalkar.", "2709 m.135/6-7"),
			qKarma(17, 14, "İleri", "2709 sayılı Anayasanın 132. ve 134. maddeleri birlikte incelendiğinde, Türk Silahlı Kuvvetleri ve Emniyet Teşkilatına bağlı yükseköğretim kurumları ile Atatürk Kültür, Dil ve Tarih Yüksek Kurumu hakkında aşağıdakilerden hangisi yanlıştır?", [
				"Türk Silahlı Kuvvetleri ve emniyet teşkilatına bağlı yükseköğretim kurumları özel kanunlarının hükümlerine tabidir.",
				"Atatürk Kültür, Dil ve Tarih Yüksek Kurumu Anayasa m.134 uyarınca anayasal statüye sahip bir kamu kuruluşudur.",
				"Millî Savunma Üniversitesi ve Polis Akademisi bütünüyle YÖK’ün doğrudan idari amirliği altında yönetilir ve özel kanun hükümleri uygulanmaz.",
				"Atatürk Kültür, Dil ve Tarih Yüksek Kurumu Atatürkçü düşünceyi, Atatürk ilke ve inkılâplarını, Türk kültürünü, Türk tarihini ve Türk dilini bilimsel yoldan araştırmak amacıyla kurulmuştur.",
				"Yükseköğretim alanındaki 2547 sayılı Kanun genel düzenleme niteliğindeyken askeri ve polis yükseköğretim kurumları m.132 gereğince kendi özel kanunlarıyla düzenlenir."
			], 2, "Anayasanın 132. maddesi açıkça Türk Silahlı Kuvvetleri ve emniyet teşkilatına bağlı yükseköğretim kurumlarının özel kanunlarının hükümlerine tabi olduğunu öngörür (örneğin 6756 ve 4652 sayılı Kanunlar / Millî Savunma Üniversitesi ve Polis Akademisi mevzuatı). Atatürk Kültür, Dil ve Tarih Yüksek Kurumu m.134’te anayasal kurum olarak yer alır.", "2709 m.132, 134 · 4652 · 664 KHK"),
			qKarma(17, 15, "İleri", "442 sayılı Köy Kanunu ve 2709 sayılı Anayasanın 127. maddesi çerçevesinde, köy idaresinin organları ve köy tüzelkişiliğinin kurulması/kaldırılması hakkında aşağıdaki ifadelerden hangisi doğrudur?", [
				"Köyün organları köy derneği, köy ihtiyar meclisi ve muhtardır; köy tüzelkişiliğinin kurulması kanunla öngörülen esaslar dahilinde (nüfus ölçütüne bağlı olarak 5442 ve 442 uyarınca) idari işlemle (İçişleri Bakanlığı kararıyla) gerçekleşirken, köy sınırları veya statüsü 6360 sayılı Kanun ile büyükşehirlerde mahalleye dönüştürülmüştür.",
				"Köy derneği yalnızca köydeki erkek seçmenlerden oluşan bir danışma kuruludur.",
				"Köy muhtarı ve ihtiyar meclisi 5393 sayılı Kanuna göre belediye meclisi tarafından atanır.",
				"Köylerin kamu tüzelkişiliği Anayasada yer almamaktadır; yalnızca dernek statüsündedirler.",
				"Köy bütçesi TBMM Plan ve Bütçe Komisyonu tarafından onaylanmadan yürürlüğe giremez."
			], 0, "Anayasanın 127/1. maddesi köyü açıkça üç mahalli idare türünden biri (kamu tüzelkişisi) olarak sayar. 442 sayılı Köy Kanununa göre köy derneği köydeki tüm seçmen kadın ve erkeklerden oluşur; muhtar ve ihtiyar meclisi seçmenlerce seçilir. 5442 m.2 uyarınca yeni köy kurulması veya yerinin değiştirilmesi İçişleri Bakanlığı kararı ile yapılır; büyükşehirlerde ise 6360 sayılı Kanunla köylerin tüzelkişiliği kaldırılarak mahalleye dönüştürülmüştür.", "2709 m.127 · 442 m.1, 20, 33 · 5442 m.2 · 6360"),
			qKarma(17, 16, "İleri", "5393 sayılı Belediye Kanunu ve 2709 sayılı Anayasanın 127. maddesi uyarınca, bir belediyenin kurulabilmesi için gereken nüfus eşiği ile büyükşehir belediyesi kurulmasının anayasal/yasal şartı aşağıdakilerden hangisinde doğru verilmiştir?", [
				"Belediye kurulabilmesi için nüfusun 5.000 ve üzerinde olması (ve Cumhurbaşkanı kararı); büyükşehir belediyesi kurulabilmesi için ise ilin toplam nüfusunun 750.000’den fazla olması ve kanunla kurulması gerekir.",
				"Her ikisi için de nüfusun en az 50.000 olması şarttır ve her ikisi de vali kararıyla kurulur.",
				"Belediye kurulması için nüfus 2.000, büyükşehir kurulması için nüfus 100.000 yeterlidir.",
				"Büyükşehir belediyesi Cumhurbaşkanı kararıyla, ilçe belediyesi ise yalnızca kanunla kurulabilir.",
				"Köylerin belediyeye dönüşmesi için TBMM üye tamsayısının 3/5 çoğunluğu aranır."
			], 0, "5393 sayılı Belediye Kanunu m.4 uyarınca nüfusu 5.000 ve üzerinde olan yerleşim birimlerinde (içme ve kullanma suyu, mesafe gibi diğer şartlarla Danıştay görüşü alınarak müşterek/Cumhurbaşkanı kararıyla) belediye kurulabilir (il ve ilçe merkezlerinde nüfus şartı olmaksızın belediye kurulması zorunludur). 5216 sayılı Kanun m.4’e göre ise büyükşehir belediyeleri toplam nüfusu 750.000’den fazla olan illerin il belediyelerinin kanunla büyükşehir belediyesine dönüştürülmesi suretiyle kurulur.", "2709 m.127 · 5393 m.4 · 5216 m.4"),
			qKarma(17, 17, "İleri", "2709 sayılı Anayasanın 127. maddesi ile 5393 sayılı Belediye Kanununun 23. ve 76. maddeleri çerçevesinde, belediye meclisi kararlarının kesinleşmesi üzerinde kaymakam veya valinin denetim yetkisi (2005 sonrası reformu) nasıldır?", [
				"Mülki idare amiri hukuka aykırı gördüğü belediye meclisi kararını doğrudan iptal edemez veya onaylamama yoluyla yürürlüğe girmesini süresiz engelleyemez; belediye meclis kararları belediye başkanının iadesi veya kesinleşmesinden sonra en geç yedi gün içinde mülki idare amirine gönderilir, hukuka aykırı gören mülki idare amiri idari yargıya (iptal davası) başvurabilir.",
				"İlçe kaymakamı onaylamadıkça hiçbir belediye meclisi kararı yürürlüğe giremez.",
				"Vali uygun görmediği belediye meclisi kararını değiştirerek kendi yerine yeni karar yazıp yürürlüğe koyar.",
				"Belediye meclisi kararları yalnızca TBMM İçişleri Komisyonu onayıyla kesinleşir.",
				"Mülki idare amirinin belediye kararlarına karşı idari yargıda dava açma ehliyeti yoktur."
			], 0, "5393 sayılı Belediye Kanunu m.23 uyarınca belediye meclis kararlarının yürürlüğe girmesi için mülki idare amirinin ön onayı şartı kaldırılmıştır; ancak kesinleşen kararlar en geç 7 gün içinde mahallin en büyük mülki idare amirine gönderilir (gönderilmeyen kararlar yürürlüğe girmez). Mülki idare amiri hukuka aykırı gördüğü kararlar aleyhine 10 gün içinde idari yargıya (iptal davası) başvurabilir. Böylece yerinden yönetim özerkliği ile idari vesayet yargı denetimi ekseninde dengelenmiştir.", "2709 m.125, 127/5 · 5393 m.23"),
			qKarma(17, 18, "Orta", "2709 sayılı Anayasanın 130. maddesi ve 2547 sayılı Kanun gereğince üniversitelerde dekanların ve öğretim üyelerinin atanması hakkında aşağıdaki ifadelerden hangisi doğrudur?", [
				"Fakülte dekanları, rektörün önereceği üniversite içinden veya dışından üç profesör arasından Yükseköğretim Kurulu tarafından seçilip atanır; öğretim üyeleri (profesör, doçent, doktor öğretim üyesi) kendi üniversite organlarınca ilgili kanun usulüne göre atanır.",
				"Dekanlar doğrudan öğrenciler ve araştırma görevlileri arasındaki seçimle belirlenir.",
				"Fakülte dekanları her yıl il valisi tarafından atanır.",
				"Üniversite öğretim üyeleri, YÖK tarafından verilen disiplin cezası olmaksızın üniversite rektörü tarafından keyfî biçimde görevden atılabilir.",
				"Devlet üniversitelerinde dekanlar Cumhurbaşkanı kararıyla 3 sayılı CBK I sayılı cetvelden atanır."
			], 0, "2547 sayılı Yükseköğretim Kanunu m.16 gereğince dekan, rektörün önereceği üniversite içinden veya dışından üç profesör arasından Yükseköğretim Kurulunca üç yıl süreyle seçilir ve atanır (rektörler ise Cumhurbaşkanınca atanır). Anayasanın 130/7. maddesi de üniversite öğretim üyelerinin ve yardımcılarının serbestçe bilimsel araştırma yapabilme güvencesini ve görevlerinin kanunla güvenceye bağlanmasını öngörür.", "2709 m.130 · 2547 m.13, 16, 23–26"),
			qKarma(17, 19, "İleri", "2709 sayılı Anayasanın 135. maddesi ile 5362, 5174 ve 1136 sayılı meslek kuruluşu kanunları birlikte incelendiğinde, kamu kurumu niteliğindeki meslek kuruluşlarının \"üye olma zorunluluğu\" ve \"disiplin yetkisi\" hakkında aşağıdakilerden hangisi yanlıştır?", [
				"Serbest olarak mesleklerini icra eden avukat, doktor, eczacı ve tüccar gibi kişilerin meslek faaliyetine başlayabilmeleri için ilgili meslek odasına veya baroya üye olmaları kanunen zorunludur.",
				"Meslek kuruluşları kendi üyeleri hakkında kanunla öngörülen mesleki disiplin cezaları (uyarma, kınama, geçici men, meslekten çıkarma vb.) verebilir.",
				"Anayasanın 129. maddesi uyarınca meslek kuruluşu mensuplarına da savunma hakkı tanınmadıkça disiplin cezası verilemez ve bütün disiplin kararları yargı denetimine tabidir.",
				"Kamuda memur veya KİT’te asli ve sürekli görevde çalışan bir mühendis veya doktorun mesleğini kamu kurumunda yürütmesi için meslek odasına üye olma zorunluluğu yoktur.",
				"Baro veya tabip odası yönetim kurullarının verdiği tüm disiplin cezaları idari yargı denetimi dışındadır; kesinlikle dava açılamaz."
			], 4, "Anayasanın 129/2-3 maddeleri açıkça kamu kurumu niteliğindeki meslek kuruluşları ve bunların üst kuruluşları mensuplarına da savunma hakkı tanınmadıkça disiplin cezası verilemeyeceğini ve disiplin kararlarının yargı denetimi dışında bırakılamayacağını hükme bağlar. Bu nedenle E şıkkı yanlıştır.", "2709 m.129/2-3, 135 · 1136 · 5174"),
			qKarma(17, 20, "İleri", "2709 sayılı Anayasanın 127. maddesi ve 5216 sayılı Büyükşehir Belediyesi Kanunu ışığında, bir büyükşehir belediyesi ile sınırları içindeki ilçe belediyesi arasındaki ilişki hangi hukuki kavramla açıklanır ve büyükşehir belediye başkanının ilçe belediyesi üzerindeki denetim sınırı nedir?", [
				"İlişki merkezi idare–mahalli idare arasındaki klasik hiyerarşi değil, 5216 sayılı Kanunla öngörülen imar ve bütçe koordinasyonuna dayalı kanuni vesayet/denetim ilişkisidir; büyükşehir belediyesi kanunun tanıdığı sınırlar dışında ilçe belediye meclisinin yerine geçerek keyfî işlem yapamaz.",
				"Büyükşehir belediye başkanı, ilçe belediye başkanının doğrudan hiyerarşik amiridir ve ilçe belediye başkanını görevden alabilir.",
				"Büyükşehir sınırları içindeki ilçe belediyelerinin ayrı kamu tüzelkişiliği yoktur.",
				"İlçe belediye bütçelerinin tamamı doğrudan Cumhurbaşkanı tarafından hazırlanır.",
				"İlçe belediyeleri büyükşehir sınırları içinde hiçbir vergi ve harç tahsil edemez."
			], 0, "5216 sayılı Kanun çerçevesinde ilçe belediyeleri de ayrı kamu tüzelkişiliğine ve seçilmiş organlara sahip anayasal mahalli idarelerdir. Büyükşehir belediye başkanı ilçe belediye başkanının hiyerarşik amiri değildir ve görevden alamaz; yalnızca 5216 m.14 ve imar (m.7/b) kapsamında imar planlarının bütüne uygunluğunu denetleme veya bütçelerin meclis kararlarını kanun çerçevesinde inceleme gibi sınırlı bir kanuni koordinasyon/vesayet ilişkisi söz konusudur.", "2709 m.127 · 5216 m.7, 14, 25")
		]
	},
	{
		id: "anayasa-karma-18",
		testNumber: 18,
		title: "Karma Test 18 · Yargı Bağımsızlığı, HSK, Yüksek Mahkemeler ve Sayıştay",
		articleRange: "2709 m.138–160 · 6087 · 2575 · 2797 · 2247 · 6085",
		focusSummary: "Mahkemelerin bağımsızlığı ve 65 yaş hâkimlik teminatı, askerî mahkemelerin kaldırılması, HSK 13 üyeli yapı ve TBMM/CB seçim oranları, Yargıtay ve Danıştay üye/başsavcı seçimleri, Uyuşmazlık Mahkemesi ve Sayıştay kararlarının kesinliği.",
		durationMinutes: 25,
		questions: [
			qKarma(18, 1, "İleri", "2709 sayılı Anayasanın 138. maddesi ile 584 sayılı TBMM İçtüzüğü birlikte incelendiğinde, yasama organının görülmekte olan bir davaya ilişkin tutumu ve mahkeme kararlarının bağlayıcılığı hakkında aşağıdakilerden hangisi doğrudur?", [
				"Görülmekte olan bir dava hakkında Yasama Meclisinde yargı yetkisinin kullanılması ile ilgili soru sorulamaz, görüşme yapılamaz veya herhangi bir beyanda bulunulamaz; yasama ve yürütme organları ile idare, mahkeme kararlarına uymak zorundadır.",
				"Milletvekilleri meclis kürsüsünden görülmekte olan bir davada mahkemeye somut tavsiye vermek üzere soru önergesi verebilir.",
				"Cumhurbaşkanı, kamu yararı gerekçesiyle kesinleşmiş bir yargı kararının uygulanmasını idari kararla süresiz olarak durdurabilir.",
				"TBMM çıkaracağı özel bir kanunla belirli bir şahıs hakkında kesinleşmiş ceza mahkemesi kararını doğrudan bozabilir.",
				"İdare, yargı kararlarını ancak kendi bütçe imkanları elverirse ve gecikmeli olarak uygulamakla yükümlüdür."
			], 0, "Anayasanın 138/3. maddesi yasama meclisinde görülmekte olan davalar hakkında yargı yetkisinin kullanılmasıyla ilgili soru sorulamayacağını, görüşme yapılamayacağını ve beyanda bulunulamayacağını kesin biçimde hükme bağlar (584 m.97 de paraleldir). 138/4 ise yasama, yürütme ve idarenin mahkeme kararlarına uymak zorunda olduğunu, bu kararları hiçbir suretle değiştiremeyeceğini ve yerine getirilmesini geciktiremeyeceğini düzenler.", "2709 m.138/3-4 · 584 m.97"),
			qKarma(18, 2, "Orta", "2709 sayılı Anayasanın 139. ve 140. maddeleri ile 2802 sayılı Hâkimler ve Savcılar Kanunu birlikte değerlendirildiğinde, hâkimlik ve savcılık teminatına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Hâkimler ve savcılar azlolunamaz, kendileri istemedikçe Anayasada gösterilen yaştan önce emekliye ayrılamazlar.",
				"Bir mahkemenin veya kadronun kaldırılması sebebiyle de olsa, hâkim ve savcılar aylık, ödenek ve diğer özlük haklarından yoksun kılınamazlar.",
				"Adli ve idari yargı hâkim ve savcıları, idari görevleri yönünden Adalet Bakanlığına bağlıdırlar.",
				"Hâkimler ve savcılar adli ve idari görevleri sırasında her konuda doğrudan Adalet Bakanından yargısal emir ve talimat alırlar.",
				"Hâkimler ve savcılar kanunda belirtilenlerden başka, resmi ve özel hiçbir görev alamazlar."
			], 3, "Anayasanın 138/2. maddesi hiçbir organ, makam, merci veya kişinin yargı yetkisinin kullanılmasında mahkemelere ve hâkimlere emir ve talimat veremeyeceğini, genelge gönderemeyeceğini, tavsiye ve telkinde bulunamayacağını kesin olarak yasaklar. Adalet Bakanlığına bağlılık m.140/6 uyarınca yalnızca hâkim ve savcıların \"idari görevleri\" yönündendir; yargısal görevlerinde tamamen bağımsızdırlar.", "2709 m.138, 139, 140"),
			qKarma(18, 3, "İleri", "2709 sayılı Anayasanın 139. ve 140. maddeleri uyarınca hâkim ve savcıların yaş haddi (zorunlu emeklilik yaşı) ile 142. maddesinin 2017 değişikliği sonrası \"askerî mahkemeler\" konusundaki kuralı aşağıdakilerden hangisinde doğru verilmiştir?", [
				"Hâkim ve savcılar kendileri istemedikçe altmış beş yaşını bitirinceye kadar hizmette kalırlar; 2017 değişikliği ile disiplin mahkemeleri dışında askerî mahkemeler kurulamaz, ancak savaş hâlinde asker kişilerin görevleriyle ilgili olarak işledikleri suçlara ait davalara bakmakla görevli askerî mahkemeler kurulabilir.",
				"Hâkim ve savcılar için zorunlu emeklilik yaşı yetmiştir; barış zamanında dahi yüksek askerî ceza mahkemeleri faaliyet gösterir.",
				"Yaş haddi altmış beş olmakla birlikte Askerî Yargıtay ve Askerî Yüksek İdare Mahkemesi hâlen faaliyettedir.",
				"Disiplin mahkemeleri dahil hiçbir askerî yargı birimi savaş hâlinde bile kurulamaz.",
				"Hâkimlerin emeklilik yaşı altmış iki olup yalnızca Anayasa Mahkemesi üyeleri yetmiş iki yaşına kadar çalışır."
			], 0, "Anayasanın 140/4. maddesi hâkim ve savcıların altmış beş yaşını bitirinceye kadar hizmet göreceğini hükme bağlar (AYM üyelerinde de yaş haddi 65’tir!). 2017 Anayasa değişikliğiyle Askerî Yargıtay, Askerî Yüksek İdare Mahkemesi ve barış dönemi askerî mahkemeleri kaldırılmış; 142/2’ye disiplin mahkemeleri dışında askerî mahkeme kurulamayacağı, ancak savaş hâlinde asker kişilerin görev suçları için askerî mahkeme kurulabileceği kuralı eklenmiştir.", "2709 m.139, 140/4, 142/2, 147"),
			qKarma(18, 4, "İleri", "2709 sayılı Anayasanın 159. maddesi (2017 değişikliği sonrası yürürlükteki hâli) ve 6087 sayılı Hâkimler ve Savcılar Kurulu Kanunu uyarınca HSK’nın üye sayısı, daire yapısı ve üyelerin belirlenme usulü aşağıdakilerden hangisidir?", [
				"HSK on üç üyeden oluşur ve iki daire hâlinde çalışır; Adalet Bakanı Kurulun Başkanı, Adalet Bakan Yardımcısı tabii üyesidir; dört üyesini Cumhurbaşkanı, yedi üyesini Türkiye Büyük Millet Meclisi seçer.",
				"HSK yirmi iki üyeden oluşur ve üç daire hâlinde çalışır; üyelerin çoğunluğu doğrudan adli yargı hâkimlerince seçilir.",
				"HSK on bir üyeden oluşur; tamamı Anayasa Mahkemesi Genel Kurulu tarafından belirlenir.",
				"HSK on üç üyeden oluşur; Adalet Bakanı yalnızca toplantılara gözlemci olarak katılır, Kurula başkanlık edemez.",
				"HSK üyelerinin görev süresi on iki yıldır ve bir kez seçilen üye tekrar seçilemez."
			], 0, "2017 Anayasa değişikliği ile HSYK’nın adı HSK olarak değiştirilmiş, üye sayısı 22’den 13’e ve daire sayısı 3’ten 2’ye indirilmiştir. Adalet Bakanı Kurulun başkanı, Adalet Bakan Yardımcısı (eski Müsteşar) tabii üyesidir. Geri kalan 11 üyenin 4’ünü doğrudan Cumhurbaşkanı (3 adli + 1 idari yargı hâkim/savcıları arasından), 7’sini ise TBMM (3 Yargıtay, 1 Danıştay, 3 hukuk/avukat kontenjanından) seçer. Görev süresi 4 yıl olup süresi biten üyeler bir kez daha seçilebilir.", "2709 m.159 · 6087 m.3, 4, 18"),
			qKarma(18, 5, "İleri", "2709 sayılı Anayasanın 159. maddesi ve 6087 sayılı Kanun gereğince Türkiye Büyük Millet Meclisinin HSK’ya seçeceği yedi üyenin aday belirleme ve Genel Kurul seçim turları hangi sırayla işler?", [
				"TBMM Anayasa ve Adalet Komisyonları Üyelerinden Kurulu Karma Komisyon her bir üyelik için 3 kat aday belirler (2/3; olmazsa 3/5; olmazsa ad çekme); Genel Kurulda ise ilk turda 2/3 (400), ikinci turda 3/5 (360) çoğunluk aranır, bu da sağlanamazsa en çok oy alan iki aday arasında ad çekme usulü ile seçim tamamlanır.",
				"Adayları YÖK belirler; Genel Kurul ilk turda salt çoğunlukla (301) seçim yapar.",
				"Genel Kurul üçüncü turda basit çoğunluk (toplantıya katılanların salt çoğunluğu) ile seçimi kesinleştirir.",
				"Karma Komisyon yalnızca 1 aday gösterir ve Genel Kurul açık oyla oylar.",
				"TBMM tarafından seçilen yedi üyenin de mutlaka Cumhurbaşkanı tarafından ayrıca onaylanması gerekir."
			], 0, "Anayasanın 159/4-5. fıkraları TBMM seçimindeki nitelikli turları dikkatle kurgular: Karma Komisyon her üyelik için 3 aday belirler (1. oylama 2/3, 2. oylama 3/5, olmazsa ad çekme). Genel Kurul ise gizli oyla her üye için ayrı ayrı oylama yapar: 1. oylamada üye tamsayısının 2/3’ü (400), 2. oylamada 3/5’i (360) aranır; ikinci oylamada da 3/5 sağlanamazsa en çok oy alan iki aday arasında ad çekme (kura) usulü ile üye seçimi tamamlanır! (Burada AYM seçimindeki 3. tur oylamasından farklı olarak ad çekme vardır!)", "2709 m.159/4-5 · 6087 m.20"),
			qKarma(18, 6, "İleri", "2709 sayılı Anayasanın 159/10. maddesi ile 6087 sayılı Kanun uyarınca Hâkimler ve Savcılar Kurulu kararlarının yargısal denetimi hakkında aşağıdakilerden hangisi doğrudur?", [
				"Kurulun meslekten çıkarma cezasına ilişkin olanlar dışındaki kararlarına karşı yargı mercilerine başvurulamaz; meslekten çıkarma kararlarına karşı ilk derece mahkemesi sıfatıyla Danıştayda iptal davası açılabilir.",
				"HSK tarafından verilen uyarma, kınama ve yer değiştirme cezalarının tamamına karşı idare mahkemesinde dava açılabilir.",
				"HSK’nın meslekten çıkarma cezası kararlarına karşı dahi hiçbir yargı yoluna başvurulamaz.",
				"HSK’nın bütün kararlarına karşı doğrudan Anayasa Mahkemesinde iptal davası açılır.",
				"HSK’nın meslekten çıkarma kararları Yargıtay Hukuk Genel Kurulunca incelenir."
			], 0, "2010 Anayasa değişikliği ile HSK’nın (o dönem HSYK) meslekten çıkarma cezasına ilişkin kararları yargı denetimine açılmış, ancak meslekten çıkarma dışındaki diğer tüm kararları (yer değiştirme, yükselme, uyarma/kınama vb.) yargı denetimi dışında bırakılmıştır (m.159/10). 6087 sayılı Kanun uyarınca meslekten çıkarma kararlarına karşı yeniden inceleme ve itiraz süreçlerinden sonra ilk derece mahkemesi olarak Danıştayda dava açılır (2575 m.24).", "2709 m.159/10 · 6087 m.33 · 2575 m.24"),
			qKarma(18, 7, "İleri", "2709 sayılı Anayasanın 154. maddesi ve 2797 sayılı Yargıtay Kanunu birlikte incelendiğinde, Yargıtay üyelerinin ve Yargıtay Cumhuriyet Başsavcısının seçilme usulü aşağıdakilerden hangisinde doğru verilmiştir?", [
				"Yargıtay üyelerinin tamamı Hâkimler ve Savcılar Kurulunca (üye tamsayısının salt çoğunluğu ve gizli oyla) seçilir; Yargıtay Cumhuriyet Başsavcısı ve Başsavcıvekili ise Yargıtay Genel Kurulunun kendi üyeleri arasından göstereceği beşer aday arasından Cumhurbaşkanı tarafından dört yıl için seçilir.",
				"Yargıtay üyelerinin dörtte üçünü HSK, dörtte birini ise Cumhurbaşkanı seçer.",
				"Yargıtay Birinci Başkanı, Yargıtay Genel Kurulunca aday gösterilen 3 kişi arasından Cumhurbaşkanı tarafından atanır.",
				"Yargıtay Cumhuriyet Başsavcısını doğrudan HSK gizli oyla seçer.",
				"Yargıtay üyelerinin görev süresi beş yıl olup tekrar seçilemezler."
			], 0, "Yargıtay ile Danıştay arasındaki çok kritik Kaymakamlık sınav farkı: Yargıtay üyelerinin tamamını HSK seçer (m.154/2); oysa Danıştay üyelerinin 3/4’ünü HSK, 1/4’ünü Cumhurbaşkanı seçer (m.155/3)! Yargıtay Cumhuriyet Başsavcısı ve Başsavcıvekili Yargıtay Genel Kurulunun göstereceği 5’er aday içinden Cumhurbaşkanınca 4 yıl için seçilir. Yargıtay Birinci Başkanı ve daire başkanları ise Yargıtay Genel Kurulunca kendi üyeleri içinden 4 yıl için seçilir.", "2709 m.154, 155 · 2797 m.29–32"),
			qKarma(18, 8, "İleri", "2709 sayılı Anayasanın 155. maddesi ve 2575 sayılı Danıştay Kanunu çerçevesinde Danıştayın görevleri ve üyelerinin belirlenmesiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Danıştay, idari mahkemelerce verilen ve kanunun başka bir idari yargı merciine bırakmadığı karar ve hükümlerin son inceleme merciidir; kanunla gösterilen belli davalara da ilk ve son derece mahkemesi olarak bakar.",
				"Danıştay üyelerinin dörtte üçü idari yargı hâkim ve savcıları arasından Hâkimler ve Savcılar Kurulunca, dörtte biri ise nitelikleri kanunda belirtilen görevliler arasından Cumhurbaşkanınca seçilir.",
				"Danıştay Başkanı, Başsavcı, başkanvekilleri ve daire başkanları, kendi üyeleri arasından Danıştay Genel Kurulunca üye tamsayısının salt çoğunluğu ve gizli oyla dört yıl için seçilirler.",
				"Danıştay, kanun tasarı ve teklifleri hakkında görüş bildirmek ve tüzük tasarılarını incelemekle hâlen anayasal olarak görevlidir.",
				"Danıştay kamu hizmetleri ile ilgili imtiyaz şartlaşma ve sözleşmeleri hakkında iki ay içinde düşüncesini bildirir."
			], 3, "2017 Anayasa değişikliğiyle birlikte tüzükler ve kanun tasarıları kaldırıldığı için m.155/2’deki \"Başbakan ve Bakanlar Kurulunca gönderilen kanun tasarıları hakkında düşüncesini bildirmek, tüzük tasarılarını incelemek\" ifadeleri yürürlükten kaldırılmıştır! Güncel m.155/2’de Danıştay yalnız \"kamu hizmetleri ile ilgili imtiyaz şartlaşma ve sözleşmeleri hakkında iki ay içinde düşüncesini bildirmek\" ve kanunla gösterilen diğer işleri yapmakla görevlidir.", "2709 m.155/2-4 · 2575 m.23, 24"),
			qKarma(18, 9, "İleri", "2709 sayılı Anayasanın 158. maddesi ve 2247 sayılı Uyuşmazlık Mahkemesinin Kuruluş ve İşleyişi Hakkında Kanun birlikte incelendiğinde, Uyuşmazlık Mahkemesinin yapısı ve görev alanı hakkında aşağıdakilerden hangisi doğrudur?", [
				"Uyuşmazlık Mahkemesi adli ve idari yargı mercileri arasındaki görev ve hüküm uyuşmazlıklarını kesin olarak çözümlemeye yetkilidir; Mahkemenin başkanlığını Anayasa Mahkemesince kendi üyeleri arasından görevlendirilen üye yapar.",
				"Uyuşmazlık Mahkemesi, Anayasa Mahkemesi ile Yargıtay arasındaki görev uyuşmazlığında Yargıtayın kararını esas alır.",
				"Uyuşmazlık Mahkemesinin başkanlığını dönüşümlü olarak Yargıtay Birinci Başkanı ve Danıştay Başkanı yürütür.",
				"2017 sonrasında da Uyuşmazlık Mahkemesi içinde Askerî Yargıtaydan gelen askerî hâkim üyeler görev yapmaya devam etmektedir.",
				"Uyuşmazlık Mahkemesinin verdiği görev belirleme kararlarına karşı Danıştay İdari Dava Daireleri Kuruluna itiraz edilebilir."
			], 0, "Anayasanın 158. maddesi gereğince Uyuşmazlık Mahkemesi, adli ve idari yargı mercileri arasındaki görev ve hüküm uyuşmazlıklarını kesin olarak çözer (2017’de askerî yargı kalktığı için yalnız adli ve idari yargı kalmıştır). Başkanlığı AYM’nin kendi üyeleri arasından görevlendirdiği bir AYM üyesi yürütür; üyeleri Yargıtay ve Danıştaydan gelir. Diğer mahkemelerle Anayasa Mahkemesi arasındaki görev uyuşmazlıklarında ise AYM kararı esas alınır (m.158/son).", "2709 m.158 · 2247 m.1–5"),
			qKarma(18, 10, "İleri", "2709 sayılı Anayasanın 160. maddesi ve 6085 sayılı Sayıştay Kanunu birlikte değerlendirildiğinde, Sayıştayın anayasal konumu, denetim kapsamı ve kararlarının kesinliğiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Sayıştay, merkezî yönetim bütçesi kapsamındaki kamu idareleri ile sosyal güvenlik kurumlarının bütün gelir ve giderleri ile mallarını Türkiye Büyük Millet Meclisi adına denetlemek ve sorumluların hesap ve işlemlerini kesin hükme bağlamakla görevlidir.",
				"Sayıştayın kesin hükümleri hakkında ilgililer yazılı bildirim tarihinden itibaren on beş gün içinde bir kereye mahsus olmak üzere karar düzeltilmesi isteminde bulunabilirler; bu kararlar dolayısıyla idari yargı yoluna başvurulamaz.",
				"Vergi, benzeri mali yükümlülükler ve ödevler hakkında Danıştay ile Sayıştay kararları arasındaki uyuşmazlıklarda Danıştay kararları esas alınır.",
				"Mahalli idarelerin hesap ve işlemlerinin denetimi ve kesin hükme bağlanması Sayıştay tarafından yapılır.",
				"Sayıştay Başkanı ve üyeleri 3 sayılı CBK kapsamında Cumhurbaşkanı tarafından atanır ve doğrudan Cumhurbaşkanına karşı sorumludurlar."
			], 4, "Sayıştay, Anayasada Yargı bölümü (m.160) içinde düzenlenmiş yüksek hesap mahkemesidir; denetim görevini \"Türkiye Büyük Millet Meclisi adına\" yapar ve 6085 sayılı Kanun m.13–14 uyarınca Sayıştay Başkanı ile üyeleri Türkiye Büyük Millet Meclisi Genel Kurulunca seçilir (CBK ile atanmazlar!). Vergi uyuşmazlıklarında Danıştay kararlarının üstünlüğü, 15 gün içinde 1 kez karar düzeltme ve idari yargıya kapalı olma kuralları m.160’ta açıkça yazılıdır.", "2709 m.160 · 6085 m.13, 14, 54"),
			qKarma(18, 11, "Orta", "2709 sayılı Anayasanın 141. maddesi uyarınca mahkemelerdeki duruşmaların açıklığı, kararların gerekçeliliği ve çocuk yargılamalarına ilişkin anayasal ilkeler hakkında aşağıdakilerden hangisi doğrudur?", [
				"Mahkemelerde duruşmalar herkese açıktır; ancak genel ahlakın veya kamu güvenliğinin kesin olarak gerekli kıldığı hâllerde duruşmanın bir kısmının veya tamamının kapalı yapılmasına karar verilebilir; küçüklerin yargılanması hakkında kanunla özel hükümler konulur ve bütün mahkemelerin her türlü kararları gerekçeli olarak yazılır.",
				"Duruşmaların kapalı yapılmasına yalnızca il valisi karar verebilir.",
				"Ara kararların ve kısa kararların gerekçeli yazılmasına gerek olmayıp yalnız temyiz aşamasında gerekçe yazılır.",
				"Küçüklerin yargılanmasında da yetişkinlerden farklı olarak duruşmalar mutlaka stadyum ve kamuya açık salonlarda yapılır.",
				"Davaların en az giderle ve mümkün olan süratle sonuçlandırılması yargının değil yalnızca Maliye Bakanlığının görevidir."
			], 0, "Anayasanın 141. maddesi dört temel yargılama güvencesini içerir: (1) Duruşmaların açıklığı (istisnası yalnız genel ahlak veya kamu güvenliğinin kesin zorunluluğu hâlinde mahkeme kararıyla kapalılık); (2) Küçüklerin yargılanmasına dair kanunla özel hükümler konulması (5395 sy. Çocuk Koruma Kanunu gereği kapalı duruşma); (3) Bütün mahkemelerin her türlü kararlarının gerekçeli olarak yazılması; (4) Davaların en az giderle ve mümkün olan süratle sonuçlandırılmasının yargının görevi olması.", "2709 m.141 · 5395 · 5271 m.182"),
			qKarma(18, 12, "İleri", "2709 sayılı Anayasanın 142. maddesinde 2017 yılında yapılan değişiklik sonrasında \"askerî mahkemeler\" dışında özel veya olağanüstü mahkemelerin kurulmasına ilişkin Anayasa ilkeleri (m.37 ve m.142) nasıl bir bütün oluşturur?", [
				"Hiç kimse kanunen tabi olduğu mahkemeden başka bir merci önüne çıkarılamaz (doğal hâkim ilkesi); yargı yetkisine sahip olağanüstü merciler kurulamaz ve disiplin mahkemeleri dışında savaş hâli hariç askerî mahkeme de kurulamaz.",
				"Cumhurbaşkanı kamu düzenini sağlamak amacıyla geçici olağanüstü mahkemeler kurmaya yetkilidir.",
				"Savaş hâlinde dahi asker kişilerin görev suçları için askerî mahkeme kurulması anayasaya aykırıdır.",
				"Mahkemelerin kuruluşu, görev ve yetkileri Cumhurbaşkanlığı kararnamesi ile serbestçe düzenlenir.",
				"Kanuni hâkim güvencesi sadece ceza davalarında geçerlidir; hukuk ve idare davalarını kapsamaz."
			], 0, "Anayasanın 37. maddesi \"Kanuni hâkim güvencesi\"ni düzenler (hiç kimse kanunen tabi olduğu mahkemeden başka merci önüne çıkarılamaz ve bir kimseyi tabi olduğu mahkemeden başka merci önüne çıkarma sonucunu doğuran yargı yetkisine sahip olağanüstü merciler kurulamaz). m.142/1 mahkemelerin kuruluş, görev ve yetkilerinin kanunla düzenlenmesini şart koşar; m.142/2 ise disiplin mahkemeleri dışında (savaş hâlinde asker kişilerin görev suçları hariç) askerî mahkeme kurulamayacağını emreder.", "2709 m.37, 142"),
			qKarma(18, 13, "İleri", "2709 sayılı Anayasanın 144. ve 159. maddeleri birlikte incelendiğinde, adalet hizmetleri ile savcıların idari görevleri yönünden yürütülen denetim ve teftiş mekanizması kime aittir?", [
				"Adalet hizmetleri ile savcıların idari görevleri yönünden Adalet Bakanlığınca, hâkim ve savcıların görevlerini kanunlara uygun yapıp yapmadıklarının denetlenmesi ise Hâkimler ve Savcılar Kuruluna bağlı Teftiş Kurulu tarafından (Kurul müfettişlerince) yapılır; ayrıca Adalet Bakanlığı müfettişleri de adalet hizmetlerini teftiş eder.",
				"Hâkimlerin verdiği kararların hukuki isabeti Adalet Bakanlığı müfettişlerince bozulabilir.",
				"Hâkimler ve savcılar hakkındaki disiplin soruşturmalarını tamamen Devlet Denetleme Kurulu yürütür.",
				"Yargıtay ve Danıştay üyeleri HSK Teftiş Kurulunun disiplin denetimine tabidir.",
				"Hâkimlerin görevden alınması kararını doğrudan Adalet Bakanlığı Teftiş Kurulu verir."
			], 0, "2010 ve 2017 değişiklikleri sonrası 2709 m.144 gereğince adalet hizmetleri ile savcıların idari görevleri yönünden Adalet Bakanlığınca Adalet müfettişleri veya iç denetçiler eliyle denetim yapılırken; hâkim ve savcıların görevlerini kanun ve mevzuata uygun yapıp yapmadıklarını inceleme, soruşturma ve denetleme Hâkimler ve Savcılar Kurulu (m.159/9) Teftiş Kurulu eliyle yürütülür. Yargı organları DDK kapsamı dışındadır (m.108/2).", "2709 m.108/2, 144, 159/9 · 6087"),
			qKarma(18, 14, "İleri", "2709 sayılı Anayasanın 159. maddesi uyarınca Hâkimler ve Savcılar Kuruluna seçilen üyelerin \"üye dağılımı ve kaynak kontenjanları\" bakımından aşağıdakilerden hangisi doğrudur?", [
				"Cumhurbaşkanı seçeceği 4 üyeyi birinci sınıf olup birinci sınıfa ayrılmayı gerektiren nitelikleri yitirmemiş adli ve idari yargı hâkim ve savcıları arasından (3 adli, 1 idari) doğrudan seçer; TBMM ise 7 üyenin 3’ünü Yargıtay üyeleri, 1’ini Danıştay üyeleri, 3’ünü ise yükseköğretim kurumlarının hukuk dallarında görev yapan öğretim üyeleri ile avukatlar arasından seçer.",
				"TBMM seçeceği 7 üyenin tamamını serbest avukatlar arasından seçer.",
				"Cumhurbaşkanı seçeceği 4 üyenin ikisini Sayıştay üyeleri arasından belirler.",
				"Adalet Bakan Yardımcısı, TBMM’nin seçtiği 7 üye arasında sayılır.",
				"Danıştay kontenjanından HSK’ya 3 üye, Yargıtay kontenjanından ise 1 üye seçilir."
			], 0, "2709 m.159/3 HSK’nın 13 üyeli kompozisyonunu açıkça böler: (1) Başkan Adalet Bakanı + tabii üye Adalet Bakan Yardımcısı = 2; (2) Cumhurbaşkanı tarafından doğrudan seçilen 4 üye = 3’ü adli yargı, 1’i idari yargı hâkim/savcılarından; (3) TBMM tarafından seçilen 7 üye = 3’ü Yargıtay üyelerinden, 1’i Danıştay üyelerinden, 3’ü ise hukuk dallarında görev yapan öğretim üyeleri ile avukatlar arasından (en az biri öğretim üyesi ve en az biri avukat olacak şekilde). Toplam 2+4+7 = 13 üye.", "2709 m.159/2-3 · 6087 m.3, 18"),
			qKarma(18, 15, "İleri", "2797 sayılı Yargıtay Kanunu ve 2575 sayılı Danıştay Kanunu ile 2709 sayılı Anayasa m.154–155 karşılaştırıldığında, Yargıtay ve Danıştay yüksek yargı mensuplarıyla ilgili aşağıdaki yargılardan hangisi doğrudur?", [
				"Hem Yargıtay üyelerinin hem de Danıştay üyelerinin görev süreleri 2016/2017 düzenlemeleriyle 12 yıl olarak belirlenmiştir; bir kimse iki defa üye seçilemez ve her iki yüksek mahkemenin başkanları kendi genel kurullarınca dört yıl için seçilir.",
				"Yargıtay üyeleri ömür boyu görev yaparken yalnız Danıştay üyeleri 12 yılla sınırlandırılmıştır.",
				"Danıştay Başsavcısı, Danıştay Genel Kurulunun gösterdiği 5 aday arasından Cumhurbaşkanınca seçilir.",
				"Yargıtay üyeliğine seçilebilmek için avukatlık veya öğretim üyeliği yapmış olmak yeterlidir; Yargıtay’ın tamamı serbest avukatlardan seçilir.",
				"Danıştay Başkanını doğrudan Cumhurbaşkanı atar."
			], 0, "2016 yılında 6723 sayılı Kanunla Yargıtay ve Danıştay üyelerinin görev süresi 12 yılla sınırlandırılmıştır (bir kimse iki defa seçilemez; yaş haddi 65’tir). Dikkat edilmesi gereken ince fark: Yargıtay Cumhuriyet Başsavcısı ve vekili Genel Kurulun 5’er adayı arasından Cumhurbaşkanınca seçilirken (m.154/3), Danıştay Başsavcısı kendi üyeleri arasından Danıştay Genel Kurulunca 4 yıl için seçilir (m.155/4)!", "2709 m.154, 155 · 2797 m.29 · 2575 m.9, 10"),
			qKarma(18, 16, "İleri", "2709 sayılı Anayasanın 143. maddesi (eski Devlet Güvenlik Mahkemeleri maddesinin yürürlükten kaldırılması) ve 145. maddesi (eski Askerî Yargı maddesinin mülga durumu) birlikte değerlendirildiğinde, Türk Anayasa tarihindeki yargı birliği reformu hakkında aşağıdakilerden hangisi doğrudur?", [
				"2004 Anayasa değişikliği ile Devlet Güvenlik Mahkemeleri (m.143) kaldırılmış, 2017 Anayasa değişikliği ile de barış dönemi askerî mahkemeleri (m.145), Askerî Yargıtay (m.156) ve Askerî Yüksek İdare Mahkemesi (m.157) tamamen ilga edilerek adli ve idari yargı alanında yargı birliği pekiştirilmiştir.",
				"Devlet Güvenlik Mahkemeleri 2017 değişikliği ile yeniden kurulmuştur.",
				"Askerî Yüksek İdare Mahkemesi hâlen idari yargı içinde asker kişilerin davalarına bakmaya devam etmektedir.",
				"2017 sonrasında Danıştay da kaldırılarak tüm idari davalar Yargıtay bünyesine alınmıştır.",
				"Disiplin mahkemeleri de 2017 değişikliğiyle Anayasadan tamamen çıkarılmıştır."
			], 0, "Anayasal gelişim kronolojisi Kaymakamlık sınavlarının sıkça sorduğu bir analiz konusudur: (1) 2004 (5170 sy. Kanun) ile DGM’ler (m.143) kaldırıldı; (2) 2017 (6771 sy. Kanun) ile m.145, m.156 (Askerî Yargıtay) ve m.157 (AYİM) tamamen yürürlükten kaldırıldı, m.142/2’ye \"Disiplin mahkemeleri dışında askerî mahkemeler kurulamaz; ancak savaş hâlinde...\" kuralı eklendi. Danıştay ve HSK/adli-idari yargı ayrımı devam etmektedir.", "2709 m.142/2, 143(mülga), 145(mülga), 156(mülga), 157(mülga)"),
			qKarma(18, 17, "İleri", "2709 sayılı Anayasanın 138. ve 140. maddeleri ile 2802 sayılı Kanun kapsamında bir ildeki belediyenin veya valiliğin kamulaştırmasız el atma ya da idari işlem kaynaklı bir uyuşmazlıkta yerel idare mahkemesinin verdiği kararın uygulanmaması veya yerel yöneticinin hâkime müdahale etmesi durumunda anayasal ihlal hangi ilkeler bakımından doğar?", [
				"Mahkemelerin bağımsızlığı ve yargı kararlarının bağlayıcılığı (m.138) ile hukuk devleti ilkesinin (m.2) ihlali",
				"Yalnızca TBMM İçtüzüğünün soru önergesi kurallarının ihlali",
				"Yalnızca yasama sorumsuzluğunun ihlali",
				"Yalnızca kanunların geri yürümezliği ilkesinin ihlali",
				"Yalnızca merkezi idarenin yetki genişliği ilkesinin ihlali"
			], 0, "Bir idari makamın veya yerel yöneticinin hâkime telkinde bulunması yahut kesinleşmiş/yürütülmesi zorunlu mahkeme kararını uygulamaktan kaçınması doğrudan m.138 (Mahkemelerin bağımsızlığı: hiç kimse emir/talimat/tavsiye veremez ve idare mahkeme kararlarına uymak zorundadır) ve bunun temelindeki hukuk devleti (m.2) ilkesinin ağır ihlalidir.", "2709 m.2, 138/2-4 · 2577 m.28"),
			qKarma(18, 18, "İleri", "2709 sayılı Anayasanın 160. maddesi ile 6085 sayılı Sayıştay Kanunu gereğince Sayıştay denetimine tabi olan ve olmayan kurumlara ilişkin aşağıdaki eşleştirmelerden hangisi yanlıştır?", [
				"Merkezî yönetim bütçesi kapsamındaki genel bütçeli idareler — Sayıştay denetimine tabidir.",
				"Sosyal güvenlik kurumları — Sayıştay denetimine tabidir.",
				"Mahalli idareler (belediyeler ve il özel idareleri) — Sayıştay denetimine tabidir.",
				"Özel bütçeli idareler ve düzenleyici/denetleyici kurumlar — 5018 ve 6085 uyarınca Sayıştay denetimine tabidir.",
				"Siyasi partilerin mali denetimi — Yargısal olarak yalnız Sayıştay tarafından yapılır; Anayasa Mahkemesinin siyasi parti mali denetim yetkisi yoktur."
			], 4, "Anayasanın 69/3. maddesi gereğince siyasi partilerin gelir ve giderlerinin amaçlarına uygunluğunun denetimi münhasıran Anayasa Mahkemesi tarafından yapılır; Anayasa Mahkemesi bu denetim görevini yerine getirirken Sayıştaydan yalnızca \"yardım sağlar\" (nihai ve bağlayıcı mali denetim kararı AYM’ye aittir). Diğer dört seçenek ise m.160 ve 6085 kapsamında doğrudur.", "2709 m.69/3, 160 · 6085 m.4 · 2820 m.74"),
			qKarma(18, 19, "İleri", "2247 sayılı Uyuşmazlık Mahkemesi Kanunu ile 2709 sayılı Anayasanın 158. maddesi kapsamında, biri adli yargı (örneğin Asliye Hukuk Mahkemesi) ve diğeri idari yargı (örneğin İdare Mahkemesi) olmak üzere her iki mahkemenin de aynı uyuşmazlıkta birbirlerinin kararını beklemeden ya da ardışık olarak \"görevsizlik kararı\" verip bunların kesinleşmesi hâlinde ortaya çıkan hukuki durum ve çözüm yolu nedir?", [
				"Ortada \"olumsuz görev uyuşmazlığı\" vardır; taraflardan birinin başvurusu üzerine son görevsizlik kararını veren mahkeme dosyayı Uyuşmazlık Mahkemesine gönderir ve Uyuşmazlık Mahkemesinin belirlediği yargı mercii davaya bakmak zorundadır.",
				"Dava iki mahkeme tarafından da reddedildiği için vatandaş hak arama hürriyetini kaybeder ve dava tamamen düşer.",
				"Vatandaş dosyayı Yargıtay Hukuk Genel Kuruluna göndererek görevli mahkemeyi seçtirir.",
				"Cumhurbaşkanlığı İdari İşler Başkanlığı uyuşmazlığı çözer.",
				"Son görevsizlik kararını veren mahkeme her koşulda zorunlu olarak davayı görmeye devam eder."
			], 0, "2247 sayılı Kanun m.14 uyarınca adli ve idari yargı mercilerinin her ikisinin de karşılıklı olarak aynı konuda ve taraflarca açılmış davada görevsizlik kararı vererek bu kararların kesinleşmesi hâlinde \"olumsuz görev uyuşmazlığı\" doğar. İlgili kişinin istemi üzerine son görevsizlik kararını veren yargı mercii dosyayı Uyuşmazlık Mahkemesine gönderir; Uyuşmazlık Mahkemesinin kesin kararı ilgili yargı kolunu bağlar (2709 m.158).", "2709 m.36, 158 · 2247 m.14"),
			qKarma(18, 20, "İleri", "2709 sayılı Anayasanın 140. maddesi ve 6087 sayılı HSK Kanunu ışığında, bir hâkim veya savcı hakkında \"yer değiştirme\" veya \"kınama\" disiplin cezası uygulanmasına karşılık \"meslekten çıkarma\" cezası uygulanması arasında yargısal denetim ve idari itiraz yönünden nasıl bir fark vardır?", [
				"HSK Genel Kurulunun meslekten çıkarma cezasına ilişkin kararlarına karşı Danıştayda iptal davası açılabilirken, yer değiştirme ve kınama gibi meslekten çıkarma dışındaki kararlarına karşı yalnızca HSK bünyesinde yeniden inceleme ve itiraz yolları tüketilebilir, yargı mercilerine başvurulamaz.",
				"Her üç ceza için de doğrudan İdare Mahkemesinde dava açılır.",
				"Meslekten çıkarma cezasına karşı Anayasa Mahkemesine, yer değiştirme cezasına karşı ise Yargıtaya başvurulur.",
				"Kınama cezasına karşı Danıştayda dava açılırken meslekten çıkarma cezası kesindir.",
				"HSK’nın bütün disiplin kararları TBMM Adalet Komisyonunun onayına tabidir."
			], 0, "2709 m.159/10 hükmü açıkça HSK’nın meslekten çıkarma cezasına ilişkin olanlar dışındaki kararlarına karşı yargı mercilerine başvurulamayacağını düzenler. Bu nedenle 6087 sayılı Kanun m.33 uyarınca kınama veya yer değiştirme cezalarında ilgililer daire kararına karşı HSK Genel Kuruluna itiraz/yeniden inceleme yoluna gidebilir ancak dava açamaz; yalnızca meslekten çıkarma cezalarında yargı yolu (ilk derece olarak Danıştay) açıktır.", "2709 m.159/10 · 6087 m.33 · 2575 m.24")
		]
	},
	{
		id: "anayasa-karma-19",
		testNumber: 19,
		title: "Karma Test 19 · Anayasa Mahkemesi: Kuruluş, Norm Denetimi, Bireysel Başvuru ve Yüce Divan",
		articleRange: "2709 m.146–153 · 6216 · 584",
		focusSummary: "AYM 15 üyeli yapı (3 TBMM, 12 CB kontenjanları ve seçim turları), Bölümler ve Genel Kurul toplantı/karar nisapları, soyut ve somut norm denetiminde süre ve 10 yıl yasağı, iptal kararlarının ertelenmesi, bireysel başvuru sınırları ve Yüce Divan yargılamasında 3+3 ay süresi.",
		durationMinutes: 25,
		questions: [
			qKarma(19, 1, "İleri", "2709 sayılı Anayasanın 146. maddesi ile 6216 sayılı Kanun uyarınca Anayasa Mahkemesinin 15 üyelik oluşumunda Türkiye Büyük Millet Meclisinin seçtiği üç üyenin kaynak kontenjanları ve seçim turları hangi seçenekte doğru verilmiştir?", [
				"TBMM üç üyenin ikisini Sayıştay Genel Kurulunun kendi başkan ve üyeleri arasından göstereceği üçer aday içinden, birini ise baro başkanlarının serbest avukatlar arasından göstereceği üç aday içinden seçer; ilk turda 2/3, ikinci turda salt çoğunluk aranır, üçüncü turda en çok oy alan iki aday arasından en fazla oy alan seçilir.",
				"TBMM üç üyenin tamamını Yargıtay ve Danıştay üyeleri arasından 3/5 çoğunlukla seçer.",
				"TBMM seçeceği üç üyeyi yalnız serbest avukatlar arasından basit çoğunlukla seçer; baro başkanlarının aday göstermesi söz konusu değildir.",
				"TBMM tarafından seçilen üç üye için birinci turda salt çoğunluk, ikinci turda ad çekme (kura) usulü uygulanır.",
				"TBMM her üç üyeyi de YÖK’ün göstereceği hukuk profesörleri arasından seçer."
			], 0, "Anayasanın 146/2. maddesi uyarınca TBMM’nin seçtiği 3 üyeden ikisi Sayıştay Genel Kurulunun göstereceği 3’er aday arasından, biri baro başkanlarının serbest avukatlar arasından göstereceği 3 aday arasından gizli oyla seçilir. 1. oylamada 2/3 (400), 2. oylamada üye tamsayısının salt çoğunluğu (301) aranır; salt çoğunluk sağlanamazsa 2. oylamada en çok oy alan iki aday için 3. oylama yapılır ve bu turda en fazla oy alan aday seçilir (HSK’daki ad çekmeden farklıdır).", "2709 m.146/2 · 6216 m.6, 7"),
			qKarma(19, 2, "İleri", "Cumhurbaşkanının Anayasa Mahkemesine seçeceği on iki üyenin aday gösterme mekanizması ve kaynak kontenjanları incelendiğinde aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Üç üye Yargıtay, iki üye Danıştay Genel Kurullarınca kendi başkan ve üyeleri arasından her boş yer için gösterilecek üçer aday içinden seçilir.",
				"Üç üye en az ikisi hukukçu olmak üzere Yükseköğretim Kurulunun kendi üyesi olmayan yükseköğretim kurumlarının hukuk, iktisat ve siyasal bilimler dallarında görev yapan öğretim üyeleri arasından göstereceği üçer aday içinden seçilir.",
				"Dört üye üst kademe yöneticileri, serbest avukatlar, birinci sınıf hâkim ve savcılar ile en az beş yıl raportörlük yapmış Anayasa Mahkemesi raportörleri arasından doğrudan Cumhurbaşkanınca seçilir.",
				"Cumhurbaşkanının doğrudan seçeceği dört üyenin ikisi için mutlaka TBMM Karma Komisyonundan ön onay alınması zorunludur.",
				"2017 Anayasa değişikliği ile Askerî Yargıtay ve Askerî Yüksek İdare Mahkemesi kaldırıldığından bu kurumlardan gelen iki üyelik kaldırılarak üye sayısı 17’den 15’e indirilmiştir."
			], 3, "Anayasanın 146/3. maddesine göre Cumhurbaşkanının seçtiği 12 üyenin dağılımı 3 Yargıtay + 2 Danıştay + 3 YÖK (kendi üyesi olmayan öğretim üyelerinden, en az 2’si hukukçu) + 4 doğrudan seçim şeklindedir. Doğrudan seçilen 4 üye (üst kademe yöneticisi, serbest avukat, 1. sınıf hâkim/savcı, en az 5 yıl görev yapmış AYM raportörü) için TBMM Karma Komisyonu veya başka bir kurumdan ön onay alınmaz.", "2709 m.146/3 · 6216 m.6"),
			qKarma(19, 3, "Orta", "2709 sayılı Anayasanın 146. ve 147. maddeleri ile 6216 sayılı Kanun uyarınca Anayasa Mahkemesi üyelerinin nitelikleri, görev süreleri ve Başkan/Başkanvekili seçimi hakkında aşağıdakilerden hangisi doğrudur?", [
				"Üyelerin görev süresi 15 yıldır ve yaş haddi yetmiştir.",
				"Üyeliğe seçilebilmek için kırk beş yaşını doldurmuş olmak gerekir; üyeler on iki yıl için seçilir, bir kimse iki defa üye seçilemez ve altmış beş yaşını doldurunca emekliye ayrılır; Başkan ve iki başkanvekili dört yıl için üyeler arasından gizli oyla seçilir.",
				"Anayasa Mahkemesi Başkanı doğrudan Cumhurbaşkanı tarafından üyeler arasından atanır.",
				"Bir üye görev süresi olan on iki yıl dolduktan sonra TBMM kararıyla altı yıl daha aynı görevde kalabilir.",
				"Anayasa Mahkemesinin yalnız bir başkanvekili vardır ve görev süresi iki yıldır."
			], 1, "Anayasanın 146/4-5 ve 147. maddeleri uyarınca AYM üyeleri 45 yaşını doldurmuş kişiler arasından 12 yıl için seçilir; bir kimse iki defa seçilemez ve her hâlde 65 yaşında emekliye ayrılır. Başkan ve iki başkanvekili ise kendi üyeleri arasından gizli oyla ve üye tamsayısının salt çoğunluğu ile 4 yıl için seçilir (süresi biten Başkan ve başkanvekilleri tekrar seçilebilir).", "2709 m.146/4-5, 147 · 6216 m.8, 12"),
			qKarma(19, 4, "İleri", "2709 sayılı Anayasanın 149. maddesi ve 6216 sayılı Kanuna göre Anayasa Mahkemesi Genel Kurulunun ve Bölümlerinin çalışma düzeni ile nitelikli karar yeter sayıları (2/3) hakkında aşağıdakilerden hangisi doğrudur?", [
				"Bölümler yalnızca soyut norm denetimi davalarına bakar; Genel Kurul ise yalnızca bireysel başvuruları karara bağlar.",
				"Genel Kurul Başkanın veya belirleyeceği başkanvekilinin başkanlığında en az sekiz üyeyle toplanır ve her konuda basit çoğunlukla karar alır.",
				"Bölümler bireysel başvurulara bakar; Genel Kurul ise siyasi partilere ilişkin dava ve başvurulara, iptal ve itiraz davaları ile Yüce Divan yargılamalarına bakar; Genel Kurul toplantıya katılanların en az üçte iki oy çokluğuyla yalnız Anayasa değişikliğinde iptale, siyasi partilerin kapatılmasına ya da Devlet yardımından yoksun bırakılmasına karar verebilir.",
				"Siyasi partilerin kapatılmasına ilişkin davalar beş kişilik Bölüm toplantısında karara bağlanır.",
				"Anayasa değişikliklerinin şekil bakımından iptaline salt çoğunlukla karar verilebilir."
			], 2, "Anayasanın 149/1-3 maddeleri gereğince AYM iki Bölüm ve Genel Kurul hâlinde çalışır: Bölümler bir başkanvekili + 6 üyeden (7 kişi; 1+4=5 ile toplanır) oluşup bireysel başvurulara bakar. Genel Kurul Başkan (veya belirlediği başkanvekili) başkanlığında en az 10 üye ile toplanır; siyasi parti davaları, iptal/itiraz davaları ve Yüce Divan yargılamalarını yürütür. Toplantıya katılanların salt çoğunluğuyla karar verilir; ancak Anayasa değişikliklerinde iptale, siyasi partilerin kapatılmasına ya da Devlet yardımından yoksun bırakılmasına karar verilebilmesi için toplantıya katılan üyelerin 2/3 oy çokluğu şarttır.", "2709 m.149 · 6216 m.21, 22, 65"),
			qKarma(19, 5, "İleri", "2709 sayılı Anayasanın 148, 150 ve 151. maddeleri birlikte incelendiğinde, kanunların \"şekil bakımından\" Anayasaya aykırılığı iddiasıyla açılacak soyut norm denetimi (iptal davası) hakkında aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Kanunların şekil bakımından denetlenmesi yalnız son oylamanın öngörülen çoğunlukla yapılıp yapılmadığı hususu ile sınırlıdır.",
				"Kanunların şekil bozukluğuna dayalı iptal davası, kanunun yayımlandığı tarihten başlayarak on gün geçtikten sonra açılamaz.",
				"Şekil bakımından iptal davası açmaya Cumhurbaşkanı ile Türkiye Büyük Millet Meclisi üyelerinin en az beşte biri (120 milletvekili) yetkilidir.",
				"Anayasanın 150. maddesi gereğince TBMM’de en fazla üyeye sahip iki siyasi parti grubu da kanunların yayımlanmasından itibaren on gün içinde şekil bakımından iptal davası açabilir.",
				"Şekil bozukluğuna dayalı iptal davası mahkemeler tarafından itiraz yoluyla (somut norm denetimi olarak) ileri sürülemez."
			], 3, "Anayasanın 148/2 ve 150. maddelerindeki çok sık sorulan ayrım: Esas bakımından iptal davasını (60 gün) Cumhurbaşkanı, TBMM’de en fazla üyeye sahip iki siyasi parti grubu ve üye tamsayısının en az 1/5’i (120 MV) açabilir. Oysa \"şekil bozukluğuna\" dayalı iptal davasını (10 gün) yalnız Cumhurbaşkanı veya TBMM üyelerinin beşte biri (120 MV) açabilir; siyasi parti gruplarının şekil bozukluğundan iptal davası açma yetkisi yoktur! Ayrıca şekil bozukluğu defi/itiraz yoluyla ileri sürülemez (m.148/2).", "2709 m.148/2, 150, 151 · 6216 m.35–37"),
			qKarma(19, 6, "İleri", "2709 sayılı Anayasanın 152. maddesi ve 6216 sayılı Kanunun 40–41. maddeleri birlikte değerlendirildiğinde, \"somut norm denetimi\" (Anayasaya aykırılığın mahkemelerde ileri sürülmesi / itiraz yolu) sürecinde aşağıdaki kurallardan hangisi yanlıştır?", [
				"Bir davaya bakmakta olan mahkeme, uygulanacak bir kanun veya Cumhurbaşkanlığı kararnamesi hükümlerini Anayasaya aykırı görürse ya da taraflardan birinin ileri sürdüğü aykırılık iddiasının ciddi olduğu kanısına varırsa Anayasa Mahkemesinin bu konuda vereceği karara kadar davayı geri bırakır.",
				"Anayasa Mahkemesi, işin kendisine gelişinden başlamak üzere beş ay içinde kararını verir ve açıklar; bu süre içinde karar verilmezse davaya bakan mahkeme yürürlükteki kanun hükümlerine göre davayı sonuçlandırır.",
				"Ancak Anayasa Mahkemesinin kararı esas hakkındaki karar kesinleşinceye kadar gelirse mahkeme buna uymak zorundadır.",
				"Anayasa Mahkemesinin işin esasına girerek verdiği ret kararının Resmî Gazete’de yayımlanmasından sonra on yıl geçmedikçe aynı kanun hükmünün Anayasaya aykırılığı iddiasıyla tekrar itiraz başvurusu yapılamaz.",
				"Somut norm denetimi yoluyla hem olağan Cumhurbaşkanlığı kararnameleri hem de olağanüstü hâl Cumhurbaşkanlığı kararnameleri ile TBMM İçtüzüğü hükümleri mahkemelerce AYM’ye taşınabilir."
			], 4, "Somut norm denetiminin (m.152) konusu yalnızca \"uygulanacak kanun veya (olağan) Cumhurbaşkanlığı kararnamesi hükümleri\"dir. TBMM İçtüzüğü hükümleri ile milletlerarası antlaşmalar (m.90/5) ve olağanüstü hâl CBK’ları (m.148/1) somut norm denetimine konu edilemez! (TBMM İçtüzüğü yalnız soyut norm denetimine tabidir.) 5 ay bekleme süresi ve esastan ret sonrası 10 yıllık tekrar itiraz yasağı m.152’de doğru belirtilmiştir.", "2709 m.148/1, 152 · 6216 m.40, 41"),
			qKarma(19, 7, "İleri", "2709 sayılı Anayasanın 153. maddesi uyarınca Anayasa Mahkemesinin verdiği iptal kararlarının niteliği, yürürlük tarihi ve geriye yürümezliği hakkında aşağıdaki ifadelerden hangisi doğrudur?", [
				"Anayasa Mahkemesi kararları kesindir ve iptal kararları gerekçesi yazılmadan açıklanamaz.",
				"Anayasa Mahkemesi, bir kanunun iptal edilmesi hâlinde meydana gelecek hukuk boşluğunu doldurmak üzere kendi eliyle yeni kanun maddesi ihdas edebilir.",
				"İptal kararları kural olarak Resmî Gazete’de yayımlandığı tarihte yürürlüğe girer; ancak Mahkeme, iptal hükmünün yürürlüğe gireceği tarihi ayrıca kararlaştırabilir ve bu tarih kararın Resmî Gazete’de yayımlandığı günden başlayarak iki yılı geçemez.",
				"İptal kararları daima geçmişe yürüyerek önceki bütün kesinleşmiş hukuki işlemleri hükümsüz kılar.",
				"Anayasa Mahkemesi kararları yalnız davanın taraflarını bağlar; idare ve yargı organları açısından genel bağlayıcılığı yoktur."
			], 0, "Anayasanın 153. maddesi uyarınca: (1) AYM kararları kesindir; iptal kararları gerekçesi yazılmadan açıklanamaz; (2) AYM kanun koyucu gibi hareketle yeni bir uygulamaya yol açacak biçimde hüküm tesis edemez; (3) İptal hükmünün yürürlüğü gerektiğinde RG’de yayımlandığı günden başlayarak en fazla \"bir yıl\" (iki yıl değil!) ertelenebilir; (4) İptal kararları geriye yürümez (m.153/5); (5) Kararlar yasama, yürütme, yargı organlarını, idare makamlarını, gerçek ve tüzel kişileri bağlar (erga omnes etki).", "2709 m.153 · 6216 m.66"),
			qKarma(19, 8, "İleri", "2709 sayılı Anayasanın 148. maddesinin 3. ve 4. fıkraları ile 6216 sayılı Kanunun 45–51. maddeleri birlikte incelendiğinde, Anayasa Mahkemesine \"bireysel başvuru\" hakkının kapsamı ve kabul edilebilirlik şartları hakkında aşağıdakilerden hangisi doğrudur?", [
				"Bireysel başvuruda bulunabilmek için ihlale neden olduğu ileri sürülen işlem, eylem ya da ihmal için kanunda öngörülmüş idari ve yargısal başvuru yollarının tamamının tüketilmiş olması gerekir; ancak yasama işlemleri ile düzenleyici idari işlemler aleyhine doğrudan bireysel başvuru yapılamaz.",
				"Bireysel başvuru süresi, olağan kanun yollarının tüketildiği tarihten itibaren altmış gündür.",
				"Vatandaşlar, Türkiye Büyük Millet Meclisinin çıkardığı bir kanuna karşı doğrudan iptal talebiyle bireysel başvuru yapabilir.",
				"Anayasa Mahkemesinin bireysel başvuruda kanunilik incelemesi yapabilmesi için kanun yolunda gözetilmesi gereken hususları (temyiz mercii gibi) yeniden incelemesi asıldır.",
				"Kamu tüzelkişileri tüm anayasal hak ve özgürlüklerin ihlali iddiasıyla serbestçe bireysel başvuruda bulunabilir."
			], 0, "2010 Anayasa değişikliği ve 6216 m.45–47 uyarınca: (1) Herkes Anayasada güvence altına alınmış temel hak ve özgürlüklerden AİHS kapsamındaki (ek protokoller dahil ortak koruma alanındaki) herhangi birinin kamu gücü tarafından ihlal edildiği iddiasıyla başvurabilir; (2) Başvuru için olağan idari/yargısal kanun yollarının tüketilmesi şarttır; (3) Yasama işlemleri ile düzenleyici idari işlemler aleyhine doğrudan bireysel başvuru yapılamaz (m.45/3) — ayrıca yargı denetimi dışındaki işlemler de konu olmaz; (4) Süre 30 gündür (6216 m.47/5); (5) Kanun yolunda gözetilmesi gereken hususlarda inceleme yapılamaz (dördüncü derece mahkemesi yasağı, m.148/4); (6) Kamu tüzelkişileri bireysel başvuru yapamaz (m.46/2).", "2709 m.148/3-4 · 6216 m.45–49"),
			qKarma(19, 9, "İleri", "2709 sayılı Anayasanın 148. maddesinin 6. fıkrası ile 6216 sayılı Kanun uyarınca, Anayasa Mahkemesinin \"Yüce Divan\" sıfatıyla yargılayacağı kişiler listesi (2017 değişikliği sonrası güncel liste) incelendiğinde aşağıdakilerden hangisi Yüce Divan yargılamasına tabi değildir?", [
				"Cumhurbaşkanı, Türkiye Büyük Millet Meclisi Başkanı, Cumhurbaşkanı yardımcıları ve bakanlar",
				"Anayasa Mahkemesi, Yargıtay ve Danıştay Başkan ve üyeleri ile Başsavcıları ve Yargıtay Cumhuriyet Başsavcıvekili",
				"Hâkimler ve Savcılar Kurulu Başkan ve üyeleri ile Sayıştay Başkan ve üyeleri",
				"Genelkurmay Başkanı ile Kara, Deniz ve Hava Kuvvetleri Komutanları",
				"Jandarma Genel Komutanı, Sahil Güvenlik Komutanı ve Merkez Bankası Başkanı"
			], 4, "2709 m.148/6’da Yüce Divanda yargılanacak kişiler tahdidi (sınırlı sayı) olarak sayılmıştır: Cumhurbaşkanı, TBMM Başkanı, CB yardımcıları, bakanlar, AYM/Yargıtay/Danıştay Başkan ve üyeleri, Başsavcıları, Cumhuriyet Başsavcıvekili, HSK ve Sayıştay Başkan ve üyeleri — ve 2017 değişikliği ile eklenen Genelkurmay Başkanı ile Kara, Deniz ve Hava Kuvvetleri Komutanları! Jandarma Genel Komutanı (2017’de listeden çıkarılmış/bulunmamaktadır), Sahil Güvenlik Komutanı ve TCMB Başkanı m.148/6 listesinde yer almaz.", "2709 m.148/6 · 6216 m.57"),
			qKarma(19, 10, "İleri", "6216 sayılı Anayasa Mahkemesinin Kuruluşu ve Yargılama Usulleri Hakkında Kanunun 57. maddesi (7551 sayılı Kanunun 2025 yılı değişikliği dahil) ve 2709 sayılı Anayasanın 148/7. maddesi uyarınca Yüce Divan yargılaması ile ilgili aşağıdakilerden hangisi yanlıştır?", [
				"Yüce Divanda savcılık görevini Yargıtay Cumhuriyet Başsavcısı veya Cumhuriyet Başsavcıvekili yapar.",
				"Yüce Divan kararlarına karşı yeniden inceleme başvurusu yapılabilir; Genel Kurulun yeniden inceleme sonucunda verdiği kararlar kesindir.",
				"Cumhurbaşkanı, Cumhurbaşkanı yardımcıları ve bakanlar hakkında yapılan Yüce Divan yargılaması 6216 m.57 uyarınca üç ay içinde tamamlanır; bu sürede tamamlanamadığı takdirde ilave üç aylık ek süre içinde kesin olarak sonuçlandırılır.",
				"Yüce Divan tarafından verilen mahkûmiyet kararları ceza hukuku açısından istinaf ve temyiz incelemesi için Yargıtay Ceza Genel Kuruluna gönderilir.",
				"Yüce Divan duruşmaları kural olarak Ceza Muhakemesi Kanunu hükümlerine göre yürütülür."
			], 3, "2709 m.148/7 ve m.153/1 gereğince Anayasa Mahkemesinin (Yüce Divan sıfatıyla verdiği kararlar dahil) kararları kesindir; Yargıtay Ceza Genel Kuruluna veya başka bir yargı merciine temyiz/istinaf başvurusu yapılamaz! Yalnızca 2010 değişikliği ile getirilen \"yeniden inceleme\" başvurusu yine AYM Genel Kuruluna yapılır ve Genel Kurulun yeniden inceleme sonucu verdiği karar kesindir. 7551 sayılı Kanunla (2025) 6216 m.57’ye de Yüce Divan yargılamasının 3 ay + ilave 3 ay içinde kesin olarak sonuçlandırılacağı işlenmiştir.", "2709 m.105/6, 106/8, 148/7 · 6216 m.57 (7551 sy. K.)"),
			qKarma(19, 11, "İleri", "2709 sayılı Anayasanın 150–153. maddeleri ile 6216 sayılı Kanuna göre, TBMM’nin kabul ettiği bir kanunun yayımlanmasından sonraki 60. günde Anayasa Mahkemesinde açılan esas bakımından iptal davasında \"sonradan eklenen ek dilekçeyle\" başlangıçta dava konusu yapılmamış başka bir maddenin iptali istenebilir mi ve AYM \"taleple bağlılık\" kuralı dışında re’sen iptal yapabilir mi?", [
				"60 günlük hak düşürücü süre geçtikten sonra ek dilekçeyle yeni maddeler iptal davası kapsamına alınamaz; ancak 6216 m.43 gereğince Anayasa Mahkemesi, başvuru talebiyle bağlı olmakla birlikte, kanunun belirli madde veya hükümlerinin iptali diğer bazı hükümlerinin uygulanmaması sonucunu doğuruyorsa bu diğer hükümlerin de iptaline karar verebilir.",
				"AYM her durumda tüm kanunu talep olmasa da re’sen tümden iptal etmek zorundadır.",
				"60 günlük süre dolduktan sonra da 1 yıl içinde ek dilekçeyle yeni maddeler eklenebilir.",
				"AYM hiçbir koşulda dava edilmeyen bağlantılı hükümlerin iptaline karar veremez.",
				"Esas bakımından iptal davasında AYMalnızca m.1–3 hükümlerine uygunluğu denetler."
			], 0, "6216 sayılı Kanunun 43. maddesi uyarınca AYM talep dışı inceleme yapamaz; fakat belirli madde/hükümlerin iptali, diğer bazı hükümlerinin veya tümünün uygulanmaması sonucunu doğuruyorsa, Mahkeme gerekçesini belirtmek kaydıyla uygulama kabiliyeti kalmayan bu hükümlerin de iptaline karar verebilir (6216 m.43/4). Süre ise 60 günlük hak düşürücü süre olduğundan süreden sonra yeni madde eklenemez.", "2709 m.151 · 6216 m.38, 43"),
			qKarma(19, 12, "İleri", "Bir adliye mahkemesi, önündeki davada uygulanacak bir kanun hükmünü Anayasaya aykırı görerek 1 Mart tarihinde Anayasa Mahkemesine itiraz (somut norm denetimi) yoluyla başvurmuştur. Anayasa Mahkemesi dosyayı esas açısından 5 ay içinde karara bağlayıp açıklamamış ve aradan 6 ay geçmiştir. 15 Eylül itibarıyla yerel mahkemenin hukuki durumu nedir?", [
				"Anayasanın 152/3. maddesi uyarınca beş aylık bekleme süresi dolduğu için yerel mahkeme davayı yürürlükteki kanun hükümlerine göre sonuçlandırır; ancak yerel mahkemenin verdiği esas hakkındaki karar kesinleşinceye kadar Anayasa Mahkemesi kararı gelirse mahkeme buna uymak zorundadır.",
				"Yerel mahkeme 5 ay geçse de AYM karar verene kadar davayı süresiz olarak bekletmek zorundadır.",
				"5 aylık süre dolduğunda ilgili kanun hükmü kendiliğinden iptal edilmiş sayılır.",
				"Yerel mahkeme AYM kararı gelmediği için Anayasayı doğrudan uygulayarak kanun hükmünü kendi kararıyla iptal eder.",
				"Dosya 5 ay sonunda Danıştay İdari Dava Daireleri Kuruluna devredilir."
			], 0, "Anayasanın 152/3. maddesi çok net bir zaman sınırı koyar: AYM işin kendisine gelişinden başlamak üzere 5 ay içinde kararını verir ve açıklar; bu süre içinde karar verilmezse davaya bakan mahkeme davayı yürürlükteki kanun hükümlerine göre sonuçlandırır. Fakat AYM kararı esas hakkındaki karar kesinleşinceye kadar (örneğin istinaf/temyiz sürecinde) gelirse, mahkeme Anayasa Mahkemesi kararına uymak zorundadır.", "2709 m.152/3 · 6216 m.40"),
			qKarma(19, 13, "Orta", "2709 sayılı Anayasanın 148. maddesi kapsamında Anayasa Mahkemesinin yargısal denetim yetkisi DİŞINDA bırakılan (AYM’ye iptal davası açılamayan) işlemler arasında aşağıdakilerden hangisi yer almaz?", [
				"Usulüne göre yürürlüğe konulmuş milletlerarası antlaşmalar",
				"Olağanüstü hâllerde ve savaş hâllerinde çıkarılan Cumhurbaşkanlığı kararnameleri",
				"İnkılâp kanunları (m.174)",
				"Olağan (normal dönem) Cumhurbaşkanlığı kararnameleri",
				"Parlamento kararlarının Anayasada açıkça denetime açılan üç istisnası dışında kalanları (örneğin seçimlerin yenilenmesi kararı)"
			], 3, "2709 m.148/1 açıkça olağan Cumhurbaşkanlığı kararnamelerini hem şekil hem esas bakımından Anayasa Mahkemesinin denetimine tabi tutar! Buna karşılık milletlerarası antlaşmalar (m.90/5), olağanüstü hâl CBK’ları (m.148/1), inkılap kanunları (m.174) ve üç istisna dışındaki parlamento kararları AYM norm denetiminin dışındadır.", "2709 m.90/5, 148/1, 174"),
			qKarma(19, 14, "İleri", "6216 sayılı Kanunun 50. maddesi ve Anayasa Mahkemesi uygulaması ışığında, bireysel başvuru incelemesi sonucunda temel hak ve hürriyet ihlali tespit edildiğinde Anayasa Mahkemesinin verebileceği karar ve \"pilot karar usulü\" hakkında aşağıdakilerden hangisi doğrudur?", [
				"İhlal kararı hâlinde Mahkeme ihlalin ve sonuçlarının ortadan kaldırılması için yapılması gerekenlere hükmeder, ancak yerindelik denetimi yapamaz, idari eylem ve işlem niteliğinde karar veremez; tespit edilen ihlal bir mahkeme kararından kaynaklanmışsa yeniden yargılama yapmak üzere dosyayı ilgili mahkemeye gönderir.",
				"AYM bireysel başvuru incelemesinde ihlale neden olan idari işlemi bizzat iptal edip yerine yeni imar ruhsatı veya atama kararı tesis eder.",
				"İhlalin bir kanun hükmünden kaynaklandığı görülürse AYM o bireysel başvuru kararında doğrudan kanun maddesini iptal edebilir.",
				"AYM’nin bireysel başvuru sonucunda hükmettiği tazminat kararları idare açısından tavsiye niteliğindedir.",
				"Pilot karar usulü yalnızca Yüce Divan yargılamalarında uygulanır."
			], 0, "6216 m.50/1-2 ve İçtüzük m.75 uyarınca AYM bireysel başvuruda ihlal tespit ederse ihlalin ve sonuçlarının ortadan kaldırılması için yapılması gerekenlere hükmeder (mahkeme kararından doğan ihlallerde yeniden yargılama için dosyayı ilgili mahkemeye gönderir; yeniden yargılamada hukuki yarar yoksa tazminata hükmeder), fakat yerindelik denetimi ve idari işlem niteliğinde karar veremez; doğrudan kanun da iptal edemez. Yapısal bir sorundan kaynaklanan çok sayıda benzer başvuru varsa pilot karar usulü (İçtüzük m.75) uygulanır.", "2709 m.148/3 · 6216 m.50 · AYM İçtüzüğü m.75"),
			qKarma(19, 15, "İleri", "2709 sayılı Anayasanın 148. maddesi gereğince \"Anayasa değişikliklerini\" Anayasa Mahkemesinin denetleme yetkisinin sınırı ve kapsamı hakkında aşağıdakilerden hangisi doğrudur?", [
				"Anayasa Mahkemesi, Anayasa değişikliklerini yalnız şekil bakımından (teklif ve oylama çoğunluğuna ve ivedilikle görüşülemeyeceği şartına uyulup uyulmadığı hususları ile sınırlı olarak) inceler ve denetler.",
				"Anayasa Mahkemesi, Anayasa değişikliklerini hem şekil hem esas bakımından denetleyebilir.",
				"Anayasa değişikliklerinin şekil bakımından iptal davası, değişikliğin yayımlandığı tarihten itibaren 60 gün içinde açılabilir.",
				"TBMM’de en fazla üyeye sahip iki siyasi parti grubu da Anayasa değişikliğine karşı iptal davası açabilir.",
				"Anayasa değişikliğinin şekil bakımından iptali için toplantıya katılan üyelerin salt çoğunluğu yeterlidir."
			], 0, "2709 m.148/2 ve m.149/3 gereğince Anayasa değişiklikleri yalnız şekil bakımından denetlenir; şekil denetimi de teklif (en az 1/3 = 200 MV), oylama çoğunluğu (en az 3/5 = 360 veya 2/3 = 400 gizli oyla) ve ivedilikle görüşülemeyeceği (iki kez görüşme + 48 saat serinleme süresi) şartlarıyla sınırlıdır. Süre 10 gün, dava açabilenler yalnız CB veya 120 MV, karar yeter sayısı ise toplantıya katılan AYM üyelerinin 2/3’üdür.", "2709 m.148/2, 149/3, 151, 175"),
			qKarma(19, 16, "İleri", "2709 sayılı Anayasanın 150. maddesi kapsamında 2017 yılında yapılan değişiklik sonrasında \"esas bakımından iptal davası\" açabilecek aktörler incelendiğinde aşağıdaki değişikliklerden hangisi gerçekleşmiştir?", [
				"İktidar ve ana muhalefet meclis parti grupları kavramları yerine \"TBMM’de en fazla üyeye sahip iki siyasi parti grubu\" ibaresi getirilmiştir.",
				"Cumhurbaşkanının iptal davası açma yetkisi tamamen kaldırılmıştır.",
				"Milletvekili imza eşiği üye tamsayısının 1/5’inden 1/3’üne yükseltilmiştir.",
				"Cumhuriyet Başsavcısına da kanunlar aleyhine iptal davası açma yetkisi tanınmıştır.",
				"İptal davası açma süresi altmış günden doksan güne çıkarılmıştır."
			], 0, "2017 Anayasa değişikliği ile yürütme-yasama ayrımı gereğince hükümet/iktidar grubu ve ana muhalefet grubu ayrımları m.150’den çıkarılarak bunun yerine \"Türkiye Büyük Millet Meclisinde en fazla üyeye sahip iki siyasi parti grubu\" ibaresi getirilmiştir. Cumhurbaşkanı ve 1/5 milletvekili (120 MV) yetkisi ile 60 günlük süre ise korunmuştur.", "2709 m.150, 151"),
			qKarma(19, 17, "İleri", "6216 sayılı Kanunun 45. maddesi ve Anayasa Mahkemesi içtihadı kapsamında, bireysel başvuruda konu yönünden yetki (\"ortak koruma alanı\") kriterini karşılamayan hak iddiası aşağıdakilerden hangisidir?", [
				"Adil yargılanma hakkı kapsamında makul sürede yargılanma hakkının ihlali",
				"Kişi hürriyeti ve güvenliği hakkı kapsamında haksız tutuklama iddiası",
				"İfade özgürlüğü ile toplantı ve gösteri yürüyüşü düzenleme hakkının ihlali",
				"AİHS ve Türkiye’nin taraf olduğu ek protokollerde güvence altına alınmayan saf sosyal hak niteliğindeki (örneğin genel çalışma hakkı veya konut hakkı gibi yalnız Anayasanın 3. bölümünde yer alan) hak talepleri",
				"Mülkiyet hakkının kamulaştırmasız el atma suretiyle ihlali"
			], 3, "2709 m.148/3 ve 6216 m.45/1 uyarınca bireysel başvurunun kabul edilebilmesi için ileri sürülen hakkın hem 2709 Anayasasında hem de Türkiye’nin taraf olduğu Avrupa İnsan Hakları Sözleşmesi ve ek protokollerinde yer alması (\"ortak koruma alanı\") şarttır. Örneğin mülkiyet hakkı AİHS Ek 1 No’lu Protokol kapsamında ortak alanda olduğu halde, AİHS ve protokollerinde yer almayan saf sosyal haklar (çalışma hakkı, sağlık hakkı, konut hakkı vb. doğrudan talep olarak) ortak koruma alanı dışında kalır.", "2709 m.148/3 · 6216 m.45/1"),
			qKarma(19, 18, "İleri", "2709 sayılı Anayasanın 149. maddesi ve 6216 sayılı Kanun m.68–69 çerçevesinde siyasi parti kapatma veya Devlet yardımından yoksun bırakma davalarının Anayasa Mahkemesindeki yargılama usulüne ilişkin aşağıdakilerden hangisi yanlıştır?", [
				"Siyasi partilerin kapatılmasına ilişkin davalar Yargıtay Cumhuriyet Başsavcısının açacağı iddianame üzerine Anayasa Mahkemesi Genel Kurulunca karara bağlanır.",
				"Yargıtay Cumhuriyet Başsavcısının sözlü açıklamalarından sonra kapatılması istenen siyasi partinin genel başkanlığının savunması dinlenir ve dosya üzerinden de inceleme yapılır.",
				"Kapatmaya veya Devlet yardımından yoksun bırakmaya karar verilebilmesi için toplantıya katılan üyelerin üçte iki oy çokluğu şarttır.",
				"Bir siyasi partinin kapatılmasına veya Devlet yardımından yoksun bırakılmasına karar verildikten sonra, siyasi parti beş gün içinde Danıştay İdari Dava Daireleri Kuruluna temyiz başvurusu yapabilir.",
				"AYM, temelli kapatma yerine dava konusu fiillerin ağırlığına göre ilgili siyasi partinin Devlet yardımından kısmen veya tamamen yoksun bırakılmasına da karar verebilir (m.69/7)."
			], 3, "Anayasanın 153/1. maddesi gereğince Anayasa Mahkemesinin bütün kararları (siyasi parti kapatma kararları dahil) kesindir; Danıştay veya başka hiçbir yargı merciine temyiz ya da itiraz başvurusu yapılamaz (yalnızca AİHM’ye bireysel başvuru gündeme gelebilir). Diğer seçeneklerdeki Yargıtay Cumhuriyet Başsavcısının dava açması, Genel Kurul yargılaması, 2/3 nitelikli çoğunluk ve Devlet yardımı kesintisi alternatifi doğrudur.", "2709 m.69, 149, 153 · 2820 m.98–103"),
			qKarma(19, 19, "Orta", "6216 sayılı Kanunun 10. ve 11. maddeleri ile 2709 sayılı Anayasanın 147. maddesi uyarınca Anayasa Mahkemesi üyeliğinin kendiliğinden sona ermesi veya üyelikten çekilmeye davet kararı hakkında aşağıdakilerden hangisi doğrudur?", [
				"Bir üye hâkimlik mesleğinden çıkarılmayı gerektiren bir suçtan dolayı hüküm giyerse üyeliği kendiliğinden sona erer; görevini sağlık bakımından yerine getiremeyeceği kesin olarak anlaşılırsa Anayasa Mahkemesi üye tamsayısının salt çoğunluğunun kararı ile üyeliği sona erer.",
				"Cumhurbaşkanı uygun gördüğü herhangi bir AYM üyesini görev süresi dolmadan tek taraflı kararla görevden alabilir.",
				"AYM üyeleri TBMM Genel Kurulunun basit çoğunluk kararıyla her zaman azledilebilir.",
				"Hâkimlik mesleğinden çıkarılmayı gerektiren suçtan hüküm giyen üyenin üyeliğinin düşmesi için Adalet Bakanının onayı aranır.",
				"Sağlık sebebiyle göreve devam edemeyeceği anlaşılan üye hakkında yalnızca HSK karar verebilir."
			], 0, "Anayasanın 147/2. maddesi yüksek yargı bağımsızlığı gereği AYM üyelerinin görevden alınamayacağını güvenceye alır; üyelik yalnız iki istisnai durumda sona erer: (1) Hâkimlik mesleğinden çıkarılmayı gerektiren bir suçtan dolayı hüküm giyme hâlinde kendiliğinden sona erer; (2) Görevin sağlık bakımından yerine getirilemeyeceğinin kesin olarak anlaşılması hâlinde ise Anayasa Mahkemesi üye tamsayısının salt çoğunluğunun (en az 8 üye) kararıyla sona erer.", "2709 m.147/2 · 6216 m.11"),
			qKarma(19, 20, "İleri", "2709 sayılı Anayasanın 152. maddesi uyarınca Anayasa Mahkemesinin somut norm denetiminde verdiği iptal kararının etkisi ile aynı maddenin 153/5 hükmündeki \"İptal kararları geriye yürümez\" kuralı birlikte düşünüldüğünde, görülmekte olan ve itiraz başvurusuna konu edilen ana davanın tarafları açısından sonuç nedir?", [
				"İptal kararı kural olarak geriye yürümemekle birlikte, somut norm denetiminde itirazı AYM’ye taşıyan ve bekleyen o somut davada iptal edilen kanun hükmü uygulanmaz; mahkeme uyuşmazlığı AYM’nin iptal kararı doğrultusunda oluşan yeni hukuki duruma göre çözer.",
				"İptal kararları geriye yürümediği için itirazı AYM’ye gönderen mahkeme dahi iptal edilen kanun hükmünü o davada uygulamak zorundadır.",
				"Somut norm denetimi kararları tüm geçmişte kesinleşmiş diğer mahkeme hükümlerini de yargılamanın yenilenmesiyle otomatik olarak ortadan kaldırır.",
				"Somut norm denetiminde verilen iptal kararı yalnızca 1 yıl sonra uygulanır, bekleyen davayı etkilemez.",
				"Anayasa Mahkemesinin somut norm denetimi kararı sadece dava açan avukat için hüküm doğurur."
			], 0, "Anayasa hukukunda \"iptal kararının geriye yürümemesi\" ilkesi, geçmişte kesinleşmiş ve sonuçlarını doğurmuş hukuki durumların korunmasını ifade eder (m.153/5). Ancak Anayasaya aykırılık itirazının (somut norm denetiminin) bizzat çıkış noktası olan ve AYM kararını bekleyen derdest davada, iptal edilen norm artık uygulanamaz; AYM kararı bu bekleyen somut uyuşmazlıkta uygulanarak davacının Anayasanın üstünlüğünden fiilen yararlanması sağlanır.", "2709 m.152, 153/5 · 6216 m.66")
		]
	},
	{
		id: "anayasa-karma-20",
		testNumber: 20,
		title: "Karma Test 20 · Büyük Kaymakamlık Genel Karma Anayasa Simülasyonu",
		articleRange: "2709 Tümü · 584 · 6216 · 2820 · 2839 · 6271 · 3/5 CBK · 5442 · 4483",
		focusSummary: "Kaymakamlık sınavı standartlarında çoklu öncüllü, örnek olaylı ve çapraz kanun çıkarımlı kapsamlı final simülasyonu: temel haklar, seçimler, parlamento hukuku, yürütme/CBK, OHAL, mülki idare, yerel yönetimler, HSK, AYM ve mali anayasa.",
		durationMinutes: 25,
		questions: [
			qKarma(20, 1, "İleri", "2709 sayılı Anayasanın 13, 14 ve 15. maddeleri ile 2911 sayılı Toplantı ve Gösteri Yürüyüşleri Kanunu birlikte değerlendirildiğinde, temel hak ve hürriyetlerin sınırlandırılması rejimine ilişkin aşağıdaki ifadelerden hangileri doğrudur?\nI. Olağan dönemde temel hak ve hürriyetler yalnızca kanunla ve Anayasanın ilgili maddelerinde belirtilen özel sebeplere bağlı olarak sınırlanabilir.\nII. Olağan dönemde dahi kanunla yapılan sınırlamalar hakkın özüne dokunamaz; demokratik toplum düzeninin gereklerine ve ölçülülük ilkesine aykırı olamaz.\nIII. Olağanüstü hâllerde 15. maddedeki çekirdek haklar dahil tüm anayasal güvenceler süresiz biçimde tamamen ortadan kaldırılabilir.", [
				"Yalnız I",
				"I ve II",
				"I ve III",
				"II ve III",
				"I, II ve III"
			], 1, "I ve II numaralı öncüller 2709 m.13’ün temel kurallarıdır (kanunilik, özel sınırlama sebepleri, öze dokunma yasağı, demokratik toplum düzeninin gerekleri, laik Cumhuriyet ve ölçülülük). III numaralı öncül yanlıştır çünkü olağanüstü hâllerde (m.15/2) dahi yaşama hakkı, maddi/manevi varlığın bütünlüğü, din/vicdan/düşünce açıklamaya zorlanamama, suçların/cezaların geriye yürümezliği ve masumiyet karinesi şeklindeki çekirdek haklara dokunulamaz.", "2709 m.13, 15, 34 · 2911"),
			qKarma(20, 2, "İleri", "Bir ilçede görev yapan Kaymakam K ile o ilçenin seçilmiş Belediye Başkanı B arasında ortaya çıkan üç ayrı hukuki olayda yetki paylaşımı şu şekildedir:\nI. İlçedeki bir kamu görevlisinin görevi sebebiyle işlediği iddia edilen görevi kötüye kullanma suçu için soruşturma izni.\nII. Belediye meclisinin kesinleşen bir imar kararının hukuka aykırı görülmesi hâlinde idari yargıya taşınması.\nIII. Belediye başkanının göreviyle ilgili bir suç kovuşturması nedeniyle kesin hükme kadar geçici olarak görevden uzaklaştırılması.\n2709 sayılı Anayasa, 5442, 5393 ve 4483 sayılı Kanunlara göre bu üç olaydaki yetkili merciler aşağıdakilerden hangisinde doğru sırayla verilmiştir?", [
				"I: Vali — II: Belediye Encümeni — III: Kaymakam",
				"I: Kaymakam — II: Kaymakam — III: İçişleri Bakanı",
				"I: Cumhuriyet Başsavcısı — II: Vali — III: Danıştay",
				"I: İçişleri Bakanı — II: Kaymakam — III: Vali",
				"I: Kaymakam — II: Vali — III: Cumhurbaşkanı"
			], 1, "(I) 4483 m.3/a gereğince ilçede görevli memurlar hakkında soruşturma izni Kaymakama aittir. (II) 5393 m.23 uyarınca kesinleşen belediye meclisi kararları en büyük mülki idare amirine (ilçede Kaymakam) gönderilir ve hukuka aykırı görürse idari yargıda iptal davası açabilir. (III) 2709 m.127/4 ve 5393 m.47 uyarınca belediye başkanını görevle ilgili suç soruşturması/kovuşturması sebebiyle geçici olarak görevden uzaklaştırma yetkisi İçişleri Bakanına aittir.", "2709 m.127/4 · 4483 m.3/a · 5393 m.23, 47 · 5442 m.27"),
			qKarma(20, 3, "İleri", "2709 sayılı Anayasa, 2820 sayılı Siyasi Partiler Kanunu ve 6216 sayılı Kanun çerçevesinde siyasi partilerin mali denetimi ve kapatılma davalarına ilişkin aşağıdaki öncüllerden hangileri doğrudur?\nI. Siyasi partilerin mali denetimini Anayasa Mahkemesi yapar ve bu görevini yerine getirirken Sayıştaydan yardım sağlar.\nII. Siyasi partilerin temelli kapatılması davalarında karar verebilmek için Anayasa Mahkemesi Genel Kurulunda toplantıya katılan üyelerin üçte iki oy çokluğu gerekir.\nIII. Siyasi partilere Devlet tarafından yapılacak malî yardımın (Hazine yardımı) son milletvekili genel seçiminde ülke genelinde en az %3 oy almış partilere sağlanması esastır.", [
				"Yalnız I",
				"I ve II",
				"I, II ve III",
				"II ve III",
				"I ve III"
			], 2, "Üç öncülün tamamı doğrudur: (I) 2709 m.69/3 uyarınca siyasi partilerin mali denetimi AYM tarafından Sayıştaydan yardım sağlanarak yapılır; (II) m.149/3 gereğince parti kapatma ve Devlet yardımından yoksun bırakma kararları toplantıya katılan AYM üyelerinin 2/3 oy çokluğuyla alınır; (III) 2820 sayılı Siyasi Partiler Kanunu Ek m.1 uyarınca Hazine yardımından yararlanabilmek için son milletvekili genel seçimlerinde toplam geçerli oyların %3’ünden fazlasını almış olmak gerekir.", "2709 m.69/3, 149/3 · 2820 m.74, 101, Ek m.1"),
			qKarma(20, 4, "İleri", "TBMM’nin yasama faaliyetleri ile ilgili 2709 sayılı Anayasa ve 584 sayılı TBMM İçtüzüğü hükümleri dikkate alındığında, aşağıdaki çoğunluk eşleştirmelerinden hangisi yanlıştır?", [
				"TBMM’nin kendi seçimlerinin yenilenmesine karar vermesi: Üye tamsayısının 3/5 çoğunluğu (360)",
				"Genel ve özel af ilanı kanununun kabulü: Üye tamsayısının 3/5 çoğunluğu (360)",
				"Cumhurbaşkanınca geri gönderilen kanunun TBMM’de aynen kabul edilmesi: Üye tamsayısının salt çoğunluğu (301)",
				"Anayasa değişikliğinin Cumhurbaşkanınca halkoyuna sunulmadan doğrudan onaylanabilmesi (veya veto üzerine tekrar aynen kabulünde doğrudan onaylanabilmesi) için gereken Meclis oyu: Üye tamsayısının 2/3 çoğunluğu (400)",
				"TBMM Başkanı seçiminde dördüncü turda seçilmek için gereken çoğunluk: Üye tamsayısının salt çoğunluğu (301)"
			], 4, "2709 m.94 uyarınca TBMM Başkanı seçiminde 1. ve 2. turlarda 2/3 (400), 3. turda üye tamsayısının salt çoğunluğu (301) aranır; 3. turda salt çoğunluk sağlanamazsa bu turda en çok oy alan iki aday için 4. oylama yapılır ve 4. oylamada \"en fazla oy alan üye\" Başkan seçilir (301 şartı artık aranmaz!). Diğer 4 seçenekteki 360, 360, 301 ve 400 nisapları tamamen doğrudur.", "2709 m.87, 89, 94, 116, 175 · 584 m.10"),
			qKarma(20, 5, "İleri", "2709 sayılı Anayasanın 161, 162 ve 163. maddeleri ile 5018 sayılı Kamu Malî Yönetimi ve Kontrol Kanunu birlikte incelendiğinde, merkezî yönetim bütçe kanunu ve kesin hesap kanununa ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Cumhurbaşkanı bütçe kanun teklifini malî yılbaşından en az yetmiş beş gün önce Türkiye Büyük Millet Meclisine sunar.",
				"Bütçe teklifi Plan ve Bütçe Komisyonunda elli beş gün içinde incelenir ve kabul edilen metin Genel Kurulda görüşülerek malî yılbaşına kadar karara bağlanır.",
				"TBMM’nin bütçe kanununu süresinde yürürlüğe koyamaması hâlinde geçici bütçe kanunu çıkarılır; geçici bütçe kanunu da çıkarılamazsa yeni bütçe kanunu kabul edilinceye kadar bir önceki yılın bütçesi yeniden değerleme oranına göre artırılarak uygulanır.",
				"Cumhurbaşkanı, bütçe kanunu teklifinde TBMM üyeleri tarafından Genel Kurulda verilen gider artırıcı veya gelir azaltıcı önergeleri veto edebilir.",
				"Kesin hesap kanun teklifi malî yılın bitiminden başlayarak en geç altı ay içinde Cumhurbaşkanı tarafından TBMM’ye sunulur ve Sayıştay genel uygunluk bildirimini bu sunumdan itibaren en geç yetmiş beş gün içinde Meclise verir."
			], 3, "2709 m.161/7 açıkça TBMM üyelerinin Genel Kurulda gider artırıcı veya gelir azaltıcı önerilerde bulunmasını zaten anayasal olarak yasaklamıştır (\"Bütçe görüşmelerinde gider artırıcı veya gelirleri azaltıcı önerilerde bulunulamaz\", ayrıca bütçe kanununa bütçeyle ilgili hükümler dışında hiçbir hüküm konulamaz; ve bütçe kanunlarını Cumhurbaşkanı veto edip geri gönderemez m.89/1!). Diğer tüm süreler (75 gün, 55 gün komisyon, 6 ay kesin hesap, 75 gün Sayıştay uygunluk bildirimi ve önceki yıl bütçesinin yeniden değerleme oranıyla uygulanması) m.161’de doğrudur.", "2709 m.89/1, 161, 163 · 5018 m.18–20, 42"),
			qKarma(20, 6, "İleri", "2709 sayılı Anayasanın 74. maddesi çerçevesinde vatandaşların bilgi edinme, dilekçe ve kamu denetçisine başvurma hakları ile ilgili 3071, 4982, 6328 ve 6701 sayılı Kanunlar birlikte incelendiğinde aşağıdaki kurumlardan hangisinin üye/başkan seçimi ve bağlılık yapısı doğrudur?", [
				"Kamu Başdenetçisi Türkiye Büyük Millet Meclisi tarafından gizli oyla dört yıl için seçilir ve Kamu Denetçiliği Kurumu (KDK) TBMM Başkanlığına bağlı kamu tüzelkişiliğini haiz anayasal bir kurumdur.",
				"Kamu Başdenetçisi 3 sayılı CBK kapsamında Cumhurbaşkanı tarafından atanır ve Devlet Denetleme Kuruluna bağlıdır.",
				"Türkiye İnsan Hakları ve Eşitlik Kurumu (TİHEK) üyelerinin tamamı TBMM Genel Kurulu tarafından seçilir.",
				"Kamu Denetçiliği Kurumunun verdiği kararlar idari yargı kararları gibi idare için hukuken kesin ve icrai bağlayıcıdır.",
				"Bilgi Edinme Değerlendirme Kurulu (BEDK) TBMM Başkanlığı bünyesinde çalışır ve seçimleri TBMM yapar."
			], 0, "2709 m.74/4-6 ve 6328 sayılı Kanun uyarınca TBMM Başkanlığına bağlı olarak kurulan Kamu Denetçiliği Kurumunun başında bulunan Kamu Başdenetçisi, TBMM Genel Kurulu tarafından gizli oyla (1. ve 2. turlarda 2/3, 3. turda salt çoğunluk, 4. turda en çok oy alan iki adaydan en çok oy alan) 4 yıl için seçilir; KDK kararları tavsiye niteliğindedir. Buna karşılık TİHEK (6701) Başkanı ve üyeleri Cumhurbaşkanınca atanır; BEDK (4982) üyeleri de Cumhurbaşkanınca (yargı/akademi/bakanlık/baro kontenjanlarından) seçilir.", "2709 m.74 · 6328 m.4, 11 · 6701 · 4982 m.14"),
			qKarma(20, 7, "İleri", "2709 sayılı Anayasanın 76, 84 ve 85. maddeleri ile 2839 sayılı Milletvekili Seçimi Kanunu ve 584 sayılı TBMM İçtüzüğü birlikte değerlendirildiğinde, milletvekilliğinin düşmesi nedenlerinden hangisi için TBMM Genel Kurulunun oylaması (kararı) aranmaz?", [
				"Milletvekilliğinden istifa",
				"TBMM çalışmalarına özürsüz veya izinsiz olarak bir ay içerisinde toplam beş birleşim günü katılmama",
				"Milletvekilliği ile bağdaşmayan bir görev veya hizmeti sürdürmekte ısrar etme",
				"Kesin hüküm giyme veya kısıtlanma hâlinde bu husustaki kesin mahkeme kararının Genel Kurula bildirilmesi",
				"İstifa, devamsızlık ve bağdaşmazlığın tümünde düşme için mutlaka nitelikli 2/3 oylama şarttır."
			], 3, "2709 m.84 ve 584 m.135–138 ayrımı: (1) İstifada istifanın geçerli olduğu Başkanlık Divanınca tespit edildikten sonra TBMM Genel Kurulunca (basit çoğunluk) karar verilir; (2) Bağdaşmayan görevde ısrarda Genel Kurul gizli oyla karar verir; (3) Devamsızlıkta (1 ayda toplam 5 birleşim) üye tamsayısının salt çoğunluğu (301) ile Genel Kurul karar verir. Buna karşılık m.84/2 gereğince \"milletvekilliğinin kesin hüküm giyme veya kısıtlanma hâlinde düşmesi, bu husustaki kesin mahkeme kararının Genel Kurula bildirilmesiyle olur\" — Genel Kurulda oylama yapılmaz! (İptal davası da yalnız TBMM kararıyla düşen ilk 3 hâlde m.85 gereği 7 gün içinde AYM’ye açılır.)", "2709 m.84, 85 · 584 m.135–138"),
			qKarma(20, 8, "İleri", "2709 sayılı Anayasanın 104, 119 ve 148. maddeleri ışığında bir hukuk öğrencisi üç farklı yürütme düzenlemesini yargısal denetim merciine göre sınıflandırmak istemektedir:\n1. Olağan (normal dönem) Cumhurbaşkanlığı Kararnamesi\n2. Olağanüstü hâl Cumhurbaşkanlığı Kararnamesi\n3. Ülke çapında uygulanacak bir Cumhurbaşkanı Yönetmeliği\nBu üç düzenlemenin iptal davası açılabilecek yargı mercileri hangi seçenekte doğru eşleştirilmiştir?", [
				"1: Anayasa Mahkemesi — 2: Danıştay — 3: İdare Mahkemesi",
				"1: Danıştay — 2: Anayasa Mahkemesi — 3: Anayasa Mahkemesi",
				"1: Anayasa Mahkemesi — 2: Yargı denetimine kapalı — 3: Danıştay",
				"1: Yargı denetimine kapalı — 2: Anayasa Mahkemesi — 3: Danıştay",
				"1: Uyuşmazlık Mahkemesi — 2: Danıştay — 3: Sayıştay"
			], 2, "(1) Olağan CBK’ların şekil ve esas bakımından yargısal denetimi m.148/1 uyarınca Anayasa Mahkemesine aittir; (2) OHAL CBK’larının şekil ve esas bakımından yargısal denetimi m.148/1 son cümle gereği Anayasa Mahkemesi dahil yargı denetimine kapalıdır (TBMM’ye onay için sunulur); (3) Cumhurbaşkanı yönetmeliği ise 2575 sayılı Danıştay Kanunu m.24/1-a ve c çerçevesinde ülke çapında uygulanacak idari düzenleyici işlem olarak ilk derece mahkemesi sıfatıyla Danıştayda denetlenir.", "2709 m.104, 119, 124, 148/1 · 2575 m.24"),
			qKarma(20, 9, "İleri", "2709 sayılı Anayasanın 79, 80, 127 ve 159. maddeleri ile 7062 sayılı Yüksek Seçim Kurulunun Teşkilat ve Görevleri Hakkında Kanun birlikte incelendiğinde, Yüksek Seçim Kurulunun (YSK) yapısı ve kararlarının niteliği hakkında aşağıdakilerden hangisi doğrudur?", [
				"YSK yedi asıl ve dört yedek üyeden oluşur; altı üye Yargıtay, beş üye Danıştay Genel Kurullarınca kendi üyeleri arasından seçilir; YSK’nın seçim konularıyla ilgili şikâyet ve itirazları kesin olarak inceleme ve karara bağlama yetkisi vardır ve kararları aleyhine başka bir mercie başvurulamaz.",
				"YSK on bir asıl ve beş yedek üyeden oluşur; üyelerin yarısını TBMM, yarısını Cumhurbaşkanı seçer.",
				"YSK kararlarına karşı Anayasa Mahkemesine bireysel başvuru yapılabilir.",
				"YSK üyelerinin görev süresi 12 yıl olup yalnız bir kez seçilebilirler.",
				"YSK yalnızca genel milletvekili seçimlerini yönetir; mahalli idare seçimleri İçişleri Bakanlığı tarafından yönetilir."
			], 0, "2709 m.79 ve 7062 sayılı Kanun m.4–5 uyarınca YSK 7 asıl + 4 yedek olmak üzere toplam 11 üyeden oluşur; üyelerin 6’sı Yargıtay, 5’i Danıştay Genel Kurullarınca kendi üyeleri arasından gizli oyla 6 yıl için seçilir (yeniden seçilebilirler). YSK Anayasanın Yasama bölümünde yer alır ve seçimlerle (MV, CB, Mahalli İdareler, Halkoylaması) ilgili kesin karar verir; kararları aleyhine Anayasa Mahkemesine veya başka bir mercie başvurulamaz (m.79/2).", "2709 m.79 · 7062 m.4, 5, 6 · 298"),
			qKarma(20, 10, "Orta", "2709 sayılı Anayasanın 66. maddesi ile 5901 sayılı Türk Vatandaşlığı Kanunu birlikte incelendiğinde, Türk vatandaşlığının kaybı ve vatandaşlıktan çıkarma işlemlerine karşı yargısal güvence hakkında aşağıdakilerden hangisi doğrudur?", [
				"Vatandaşlıktan çıkarma kararları Cumhurbaşkanı kararı ile alınsa dahi bu kararlara karşı yargı yolu hiçbir şekilde kapatılamaz; işlemin iptali istemiyle ilk derece mahkemesi olarak Danıştayda dava açılabilir.",
				"Vatandaşlıktan çıkarma kararları devletin yüksek egemenlik işlemi sayıldığı için yargı denetimine kapalıdır.",
				"Türk anası veya Türk babasının yabancı uyruklu eşinden yurt dışında doğan çocuk Türk vatandaşı sayılmaz.",
				"Vatandaşlıktan çıkarma işlemlerine karşı itiraz mercii Yargıtay Hukuk Genel Kuruludur.",
				"Anayasaya göre çifte vatandaşlık kesin olarak yasaklanmıştır."
			], 0, "2709 m.66/4 açık hükmü uyarınca \"Vatandaşlıktan çıkarmaya ilişkin karar ve işlemlere karşı yargı yolu kapatılamaz.\" 5901 sayılı Türk Vatandaşlığı Kanunu çerçevesinde vatandaşlıktan çıkarma veya kaybettirme işlemlerine (Cumhurbaşkanı kararıyla yapıldığında 2575 m.24/1-a gereğince Danıştayda, Bakanlık kararı olan hallerde İdare Mahkemesinde) karşı idari yargı yolu açıktır. Türk anası veya babasının çocuğu doğumla Türk vatandaşıdır (m.66/2).", "2709 m.66 · 5901 m.7, 29–33 · 2575 m.24"),
			qKarma(20, 11, "İleri", "2709 sayılı Anayasanın 104. ve 175. maddeleri ile 3376 sayılı Anayasa Değişikliklerinin Halkoyuna Sunulması Hakkında Kanun birlikte incelendiğinde, bir Anayasa değişikliği kanununun halkoylamasına (referanduma) sunulma süreci hakkında aşağıdakilerden hangisi yanlıştır?", [
				"TBMM üye tamsayısının 3/5’i ile (360) 2/3’ü (400) arasında oyla kabul edilen Anayasa değişikliği kanunu, Cumhurbaşkanınca TBMM’ye geri gönderilmezse halkoyuna sunulmak üzere Resmî Gazete’de yayımlanır (zorunlu referandum).",
				"TBMM üye tamsayısının en az 2/3’ü (400) oyla kabul edilen Anayasa değişikliği kanununu Cumhurbaşkanı dilerse doğrudan onaylayıp yayımlayabileceği gibi, halkoyuna sunmak üzere Resmî Gazete’de yayımlayabilir (ihtiyari referandum).",
				"Cumhurbaşkanı tarafından bir daha görüşülmek üzere TBMM’ye geri gönderilen bir Anayasa değişikliği kanunu üzerinde Meclis üye tamsayısının 2/3’ü (400) ile aynen kabul kararı alırsa Cumhurbaşkanı bunu yine halkoyuna sunabilir.",
				"3376 sayılı Kanun uyarınca halkoylaması, ilgili Anayasa değişikliği kanununun Resmî Gazete’de yayımlanmasını takip eden altmışıncı günden sonraki ilk pazar günü yapılır.",
				"Halkoylamasında Anayasa değişikliğinin kabul edilmiş sayılması için kullanılan oyların yanı sıra tüm kayıtlı seçmenlerin en az 2/3’ünün katılımı ve \"evet\" oyu şarttır."
			], 4, "2709 m.175 ve 3376 sayılı Kanun m.2–3 uyarınca halkoylamasında herhangi bir katılım oranı (2/3 katılım gibi) veya kayıtlı seçmen nisabı şartı yoktur; \"kullanılan geçerli oyların yarısından çoğunun (basit çoğunluk)\" kabul oyu vermesi yeterlidir! Diğer dört seçenekteki zorunlu (360–399) / ihtiyari (400+) referandum ayrımları ve 60. günden sonraki ilk pazar kuralı doğrudur.", "2709 m.175 · 3376 m.2, 3, 7"),
			qKarma(20, 12, "İleri", "2709 sayılı Anayasanın 90. maddesi (2004 değişikliği dahil) ile 244 sayılı Kanun ve 9 sayılı Cumhurbaşkanlığı Kararnamesi birlikte değerlendirildiğinde, milletlerarası antlaşmaların onaylanması ve normlar hiyerarşisindeki yeri hakkında aşağıdakilerden hangisi doğrudur?", [
				"Milletlerarası antlaşmaların onaylanması kural olarak TBMM’nin onaylamayı bir kanunla uygun bulmasına bağlıdır; usulüne göre yürürlüğe konulmuş temel hak ve özgürlüklere ilişkin antlaşmalarla kanunların aynı konuda farklı hükümler içermesi nedeniyle çıkabilecek uyuşmazlıklarda milletlerarası antlaşma hükümleri esas alınır.",
				"Ekonomik, ticari veya teknik ilişkileri düzenleyen ve süresi iki yılı aşmayan bütün antlaşmalar hiçbir şarta bakılmaksızın TBMM uygun bulma kanununa gerek olmadan doğrudan yürürlüğe girer.",
				"Usulüne göre yürürlüğe konulmuş milletlerarası antlaşmalar aleyhine Anayasa Mahkemesinde altmış gün içinde esas bakımından iptal davası açılabilir.",
				"Cumhurbaşkanı milletlerarası antlaşmaları hiçbir zaman onaylayamaz; antlaşmaları yalnızca TBMM Başkanı onaylar.",
				"Usulüne göre yürürlüğe konulmuş bütün milletlerarası antlaşmalar Anayasa hükümlerinin dahi üstündedir."
			], 0, "Anayasanın 90. maddesi uyarınca: (1) Antlaşmaların onaylanması kural olarak TBMM’nin uygun bulma kanunuyla olur; ekonomik/ticari/teknik nitelikte süresi \"bir yılı\" (iki yılı değil!) aşmayan, Devlet maliyesine yük getirmeyen, kişi hallerine/mülkiyet haklarına dokunmayan antlaşmalar yayımlanma ile yürürlüğe girer ve 2 ay içinde TBMM bilgisine sunulur; (2) Antlaşmalar hakkında Anayasaya aykırılık iddiasıyla AYM’ye başvurulamaz (m.90/5); (3) 2004 ek cümlesiyle temel hak ve özgürlüklere ilişkin usulüne göre yürürlüğe konulan antlaşmalarla kanunların çatışması hâlinde antlaşma hükümleri esas alınır (kanunun üstünde, Anayasanın altındadır).", "2709 m.90, 104 · 9 CBK · 244"),
			qKarma(20, 13, "İleri", "2709 sayılı Anayasanın 93, 96 ve 98. maddeleri ile 584 sayılı TBMM İçtüzüğü birlikte incelendiğinde, TBMM’nin toplanma düzeni ile bilgi edinme ve denetim yollarına ilişkin aşağıdakilerden hangisi yanlıştır?", [
				"TBMM her yıl Ekim ayının ilk günü kendiliğinden toplanır ve bir yasama yılında en çok üç ay tatil yapabilir.",
				"TBMM tatildeyken Cumhurbaşkanı doğrudan doğruya veya TBMM Başkanı kendi doğrudan kararıyla yahut üyelerin beşte birinin (120 MV) yazılı istemi üzerine Meclisi toplantıya çağırır.",
				"TBMM’nin bilgi edinme ve denetim yolları: Meclis araştırması, genel görüşme, Meclis soruşturması ve yazılı sorudur.",
				"Cumhurbaşkanı yardımcıları ve bakanlar yazılı soruları en geç on beş gün içinde yanıtlamak zorundadır.",
				"2017 Anayasa değişikliğinden sonra dahi TBMM’de \"gensoru\" ve \"sözlü soru\" denetim yolları varlığını sürdürmektedir."
			], 4, "2017 Anayasa değişikliği ile 2709 m.98’de yer alan \"gensoru\" ve \"sözlü soru\" mekanizmaları tamamen kaldırılmıştır; güncel denetim yolları yalnızca Meclis araştırması, genel görüşme, Meclis soruşturması (Cumhurbaşkanı, yardımcıları ve bakanlar hakkında) ve yazılı sorudur (m.98). Yazılı sorular Cumhurbaşkanı yardımcıları ve bakanlara yöneltilir ve en geç 15 gün içinde cevaplanır.", "2709 m.93, 98, 99(mülga) · 584 m.96–113"),
			qKarma(20, 14, "İleri", "2709 sayılı Anayasanın 130, 131 ve 160. maddeleri ile 3 ve 5 sayılı CBK’lar arasında bağlantı kurulduğunda, aşağıdaki kurumsal denetim veya atama eşleştirmelerinden hangisi yanlıştır?", [
				"Devlet Denetleme Kurulu (5 CBK) — Yargı organları üzerinde inceleme ve idari soruşturma yetkisi yoktur.",
				"Sayıştay (m.160) — Mahalli idarelerin hesap ve işlemlerinin denetimi ve kesin hükme bağlanması yetkisine sahiptir.",
				"Yükseköğretim Kurulu (2547 ve 3 CBK) — Devlet üniversiteleri rektörleri Cumhurbaşkanı tarafından atanır.",
				"Hâkimler ve Savcılar Kurulu (m.159) — Adalet Bakanı Kurulun başkanı, Adalet Bakan Yardımcısı tabii üyesidir.",
				"Devlet Denetleme Kurulu (5 CBK) — AYM’nin 2024 yılı iptal kararına rağmen kooperatifler ve özel vakıflar üzerindeki denetim yetkisini sınırsız biçimde kullanmaya devam etmektedir."
			], 4, "AYM’nin E.2021/113 K.2024/29 sayılı kararı ile 5 sayılı CBK’nın 1. maddesinde yer alan \"vakıflar, kooperatifler, birlikler\" ibareleri iptal edilmiştir; dolayısıyla DDK kooperatifler ve birlikler üzerinde denetim yetkisi kullanmaya devam edemez (kamuya yararlı dernekler, meslek kuruluşları, işçi-işveren kuruluşları ve TSK ise kapsam dahilindedir). Diğer dört eşleştirme tümüyle doğrudur.", "2709 m.108, 130, 159, 160 · 3 CBK · 5 CBK · AYM 2024/29"),
			qKarma(20, 15, "İleri", "2709 sayılı Anayasanın 46. maddesi ile 2942 sayılı Kamulaştırma Kanunu birlikte değerlendirildiğinde, \"kamulaştırma\" işleminin anayasal şartları hakkında aşağıdakilerden hangisi doğrudur?", [
				"Devlet ve kamu tüzelkişileri, kamu yararının gerektirdiği hâllerde, gerçek karşılıklarını peşin ödemek şartıyla, özel mülkiyette bulunan taşınmaz malların tamamını veya bir kısmını kanunla gösterilen esas ve usullere göre kamulaştırabilir veya bunlar üzerinde idari irtifaklar kurabilir; tarım reformu, büyük enerji ve sulama projeleri ile yeni orman yetiştirilmesi gibi anayasal istisnalarda bedelin taksitlendirilme süresi beş yılı aşamaz.",
				"Kamulaştırma işlemi Cumhurbaşkanlığı kararnamesiyle özel kişilerin taşınır malları için de uygulanabilir.",
				"Taksitlendirilen kamulaştırma bedellerine herhangi bir faiz yürütülmez.",
				"Kamulaştırma bedeli peşin ödenemediğinde en fazla yirmi yıllık takside bağlanabilir.",
				"Kamulaştırma işlemine karşı malikin idari yargıda iptal davası açma hakkı Anayasa ile kapatılmıştır."
			], 0, "2709 m.46 uyarınca kamulaştırma yalnızca \"taşınmaz mallar\" üzerinde ve \"Devlet ve kamu tüzelkişileri\" tarafından \"kamu yararı\" amacıyla \"gerçek karşılığı peşin\" ödenerek kanuna uygun yapılır. İstisnai taksitlendirme alanlarında (tarım reformu, büyük enerji/sulama projeleri, iskan, yeni orman, kıyıların korunması, turizm) taksitlendirme süresi 5 yılı aşamaz; taksitlere Devlet borçları için öngörülen en yüksek faiz haddi uygulanır ve küçük çiftçinin bedeli her hâlde peşin ödenir.", "2709 m.46 · 2942 m.1, 3, 14"),
			qKarma(20, 16, "İleri", "2709 sayılı Anayasanın 105, 106, 116 ve 119. maddeleri birlikte incelendiğinde, Cumhurbaşkanının seçimlerin yenilenmesine karar verme yetkisi ile bu yetkinin anayasal kısıtları hakkında aşağıdaki ifadelerden hangisi doğrudur?", [
				"Cumhurbaşkanı TBMM seçimlerinin yenilenmesine karar verebilir ve bu hâlde TBMM genel seçimi ile Cumhurbaşkanı seçimi birlikte yapılır; ancak hakkında m.105 uyarınca Meclis soruşturması açılmasına karar verilen Cumhurbaşkanı seçimlerin yenilenmesine karar veremez.",
				"Cumhurbaşkanı seçimlerin yenilenmesine karar verdiğinde yalnızca TBMM seçimleri yenilenir; kendi görev süresi kesintisiz devam eder.",
				"Cumhurbaşkanı dilediği her zaman, hakkında Yüce Divan soruşturması açılsa dahi, seçimleri yenileyerek soruşturmayı düşürebilir.",
				"TBMM’nin seçimlerin yenilenmesine karar verebilmesi için üye tamsayısının salt çoğunluğu (301) yeterlidir.",
				"Cumhurbaşkanının ikinci döneminde bizzat kendi kararıyla seçimleri yenilemesi hâlinde Cumhurbaşkanı üçüncü kez aday olabilir."
			], 0, "2709 m.116 çok ince ayrımlar barındırır: (1) Hem TBMM’nin (360 oyla) hem de Cumhurbaşkanının seçimleri yenileme kararı vermesi hâlinde iki seçim birlikte yenilenir; (2) m.105/5 gereğince hakkında Meclis soruşturması açılmasına karar verilen (360 gizli oyla!) Cumhurbaşkanı seçimlerin yenilenmesine karar veremez; (3) İkinci dönemindeki Cumhurbaşkanının üçüncü kez aday olabilmesi yalnız \"Meclisin seçimlerin yenilenmesine karar vermesi\" (m.116/3) durumunda mümkündür; Cumhurbaşkanı kendi seçimleri yenilerse üçüncü kez aday olamaz!", "2709 m.101/2, 105/5, 116"),
			qKarma(20, 17, "İleri", "2709 sayılı Anayasanın 77. ve 78. maddeleri ile 2839 sayılı Kanunun 6–9. maddeleri birlikte değerlendirildiğinde, Türkiye Büyük Millet Meclisi seçimlerinin ertelenmesi ve ara seçime gidilme şartları hakkında aşağıdakilerden hangisi yanlıştır?", [
				"TBMM seçimleri yalnız savaş sebebiyle seçimlerin yapılmasına imkân görülmezse TBMM tarafından bir yıl geriye bırakılabilir; geri bırakma sebebi ortadan kalkmamışsa erteleme kararındaki usule göre bu işlem tekrarlanabilir.",
				"Boşalan üyeliklerin sayısı üye tamsayısının yüzde beşini (30 milletvekili) bulduğu hâllerde ara seçime üç ay içinde karar verilir.",
				"Bir ilin veya seçim çevresinin TBMM’de üyesinin kalmaması hâlinde, boşalmayı takip eden doksan günden sonraki ilk pazar günü ara seçim yapılır.",
				"Genel seçimlere bir yıl kala ara seçim yapılamaz kuralı, boşalmaların üye tamsayısının yüzde beşini bulduğu durumlar için mutlak yasaktır.",
				"Cumhurbaşkanı, ekonomik kriz nedeniyle TBMM’ye danışmaksızın genel seçimleri tek taraflı olarak altı ay erteleyebilir."
			], 4, "2709 m.78/1 açıkça \"Savaş sebebiyle yeni seçimlerin yapılmasına imkân görülmezse, Türkiye Büyük Millet Meclisi, seçimlerin bir yıl geriye bırakılmasına karar verebilir\" hükmünü koyar. Savaş dışında hiçbir sebeple ve TBMM kararı olmaksızın Cumhurbaşkanı dahil hiçbir organ seçimleri erteleyemez! 2839 ve m.78’e göre ara seçim her seçim döneminde bir defa yapılır, genel seçimden 30 ay geçmedikçe ve genel seçime 1 yıl kala yapılmaz (%5 boşalmada 3 ay içinde yapılır ama genel seçime 1 yıl kalmışsa yapılamaz; bir ilin hiç MV kalmamışsa 90 günden sonraki ilk pazar günü ara seçim yapılır).", "2709 m.77, 78 · 2839 m.6–9"),
			qKarma(20, 18, "İleri", "2709 sayılı Anayasanın 135. maddesi ve 5 sayılı Devlet Denetleme Kurulu Hakkında CBK birlikte değerlendirildiğinde, \"kamu kurumu niteliğindeki bir meslek kuruluşunun (örneğin bir il barosu veya ticaret odası)\" hem yargısal hem de idari/mali denetimi hakkında aşağıdakilerden hangisi doğrudur?", [
				"Devletin idari ve mali denetimine tabidir ve Devlet Denetleme Kurulunun da denetim alanına girer; organ seçimleri yargı gözetimi altında gizli oyla yapılır ve üyelerine verdiği bütün disiplin cezalarına karşı yargı yolu açıktır.",
				"Meslek kuruluşlarının organ seçimleri noter huzurunda açık oyla yapılır.",
				"DDK meslek kuruluşları üzerinde hiçbir inceleme ve araştırma yetkisine sahip değildir.",
				"Meslek kuruluşlarının yönetmelikleri ve düzenleyici işlemleri Anayasa Mahkemesinde denetlenir.",
				"Bir meslek kuruluşu yönetim kurulu üyesi amaç dışı faaliyet yaptığında il valisi mahkeme kararı almaksızın yönetim kurulunu kesin olarak fesheder."
			], 0, "Anayasanın 108, 129 ve 135. maddelerinin kusursuz kesişimi: (1) Meslek kuruluşları m.135 gereği kanunla kurulur, organları yargı gözetiminde gizli oyla seçilir ve Devletin idari/mali denetimine tabidir; (2) m.108 ve 5 CBK kapsamında DDK denetim alanına dahildirler; (3) m.129/2-3 gereğince üyelerine savunma alınmadan disiplin cezası verilemez ve bütün disiplin cezaları yargı denetimine açıktır; (4) Görevden alma mahkeme kararıyla olur (gecikmesinde sakınca bulunan hâllerde geçici faaliyetten men 24 saatte hâkim onayına ve 48 saat karara tabidir).", "2709 m.108, 129, 135 · 5 CBK m.1"),
			qKarma(20, 19, "İleri", "2709 sayılı Anayasanın 154, 155, 158, 159 ve 160. maddeleri kapsamında yüksek yargı organları ve HSK arasındaki kurumsal kesişmeler incelendiğinde, aşağıdaki sayısal/oransal bilgilerden hangisi yanlıştır?", [
				"Danıştay üyelerinin dörtte üçünü Hâkimler ve Savcılar Kurulu, dörtte birini Cumhurbaşkanı seçer.",
				"Yargıtay üyelerinin tamamını Hâkimler ve Savcılar Kurulu seçer.",
				"Hâkimler ve Savcılar Kurulunun 13 üyesinden 7’sini Türkiye Büyük Millet Meclisi, 4’ünü Cumhurbaşkanı seçer (2’si Başkan ve tabii üyedir).",
				"Anayasa Mahkemesinin 15 üyesinden 12’sini Cumhurbaşkanı, 3’ünü Türkiye Büyük Millet Meclisi seçer.",
				"Sayıştay üyelerinin dörtte üçünü Türkiye Büyük Millet Meclisi, dörtte birini ise Cumhurbaşkanı seçer."
			], 4, "6085 sayılı Sayıştay Kanunu m.13–14 uyarınca Sayıştay Başkan ve üyelerinin tamamı (4/4) Türkiye Büyük Millet Meclisi Genel Kurulunca seçilir; Cumhurbaşkanının Sayıştaya üye veya başkan seçme kontenjanı yoktur! A–D seçeneklerindeki Danıştay (3/4 HSK, 1/4 CB), Yargıtay (tamamı HSK), HSK (13 üye: 2 tabii + 4 CB + 7 TBMM) ve AYM (15 üye: 12 CB + 3 TBMM) oranları tümüyle doğrudur.", "2709 m.146, 154, 155, 159, 160 · 6085 m.13, 14"),
			qKarma(20, 20, "İleri", "2709 sayılı Anayasanın 1, 2, 3 ve 4. maddeleri ile 175. maddesi ve 2893 sayılı Türk Bayrağı Kanunu birlikte değerlendirildiğinde, Devletin temel nitelikleri ve \"değiştirilemez hükümler\" hakkında aşağıdaki çıkarımlardan hangisi doğrudur?", [
				"Türkiye Devletinin şeklinin Cumhuriyet olduğu (m.1), Cumhuriyetin temel nitelikleri (m.2) ile Devletin bütünlüğü, resmî dili, bayrağı, millî marşı ve başkenti (m.3) hakkındaki hükümler değiştirilemez ve değiştirilmesi teklif dahi edilemez (m.4); ayrıca başkent Ankara ve resmî dil Türkçe Anayasanın 3. maddesinde koruma altına alınmış olup Türk Bayrağının şekli kanunla (2893 sayılı Kanun) belirlenir.",
				"Yalnızca Anayasanın 1. maddesi değiştirilemez niteliktedir; 2. ve 3. maddeler 400 milletvekilinin oyuyla değiştirilebilir.",
				"İstiklâl Marşı ve Başkent Ankara Anayasanın 4. maddesinin koruma kapsamı dışında tutulmuştur.",
				"Türk Bayrağının biçimi ve ölçüleri Anayasanın 3. maddesi gereği yalnız Cumhurbaşkanlığı kararnamesiyle düzenlenir.",
				"Anayasanın 4. maddesinin bizzat kendisi de değiştirilme yasağı kapsamına hiç girmeksizin her zaman basit çoğunlukla ilga edilebilir."
			], 0, "2709 Anayasasının ilk 4 maddesi anayasal düzenin değiştirilemez çekirdek temelini oluşturur: m.1 Cumhuriyet, m.2 Cumhuriyetin nitelikleri (insan haklarına saygılı, Atatürk milliyetçiliğine bağlı, demokratik, laik, sosyal hukuk Devleti), m.3 Devletin ülkesi ve milletiyle bölünmez bütünlüğü, dili Türkçe, bayrağı şekli kanunla (2893 sy. Kanun) belirtilen beyaz ay yıldızlı al bayrak, millî marşı İstiklâl Marşı ve başkenti Ankara; m.4 ise bu üç maddenin değiştirilemeyeceğini ve değiştirilmesinin teklif dahi edilemeyeceğini güvenceye alır.", "2709 m.1, 2, 3, 4 · 2893 m.2")
		]
	}
];
var ALL_ANAYASA_KARMA_QUESTIONS = ANAYASA_KARMA_TEST_PACKS.flatMap((pack) => pack.questions);
export { ANAYASA_KARMA_TEST_PACKS as n, ALL_ANAYASA_KARMA_QUESTIONS as t };
