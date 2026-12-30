// src/data/questions/anayasa2709/helpers.ts
function q2709(testNo, num, difficulty, stem, options, correctIndex, explanation, legalBasis) {
	return {
		id: `a2709-t${String(testNo).padStart(2, "0")}-q${String(num).padStart(2, "0")}`,
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: num,
		difficulty,
		stem,
		options,
		correctIndex,
		explanation,
		legalBasis
	};
}
// src/data/questions/anayasa2709/index.ts
var ANAYASA_2709_TEST_PACKS = [
	{
		id: "anayasa-2709-test-01",
		testNumber: 1,
		title: "Test 01 · Başlangıç, Cumhuriyetin Nitelikleri ve Egemenlik",
		articleRange: "m. 1–11",
		focusSummary: "Devlet şekli, değiştirilemez hükümler, egemenlik, yasama-yürütme-yargı yetkisi, eşitlik ve anayasanın üstünlüğü.",
		durationMinutes: 25,
		questions: [
			q2709(1, 1, "İleri", "1982 Anayasası’nın Başlangıç metninin hukuki niteliğine ilişkin aşağıdaki değerlendirmelerden hangisi anayasal sistematiğe en uygundur?", [
				"Anayasa metnine dahil olmayıp yalnızca tarihsel bir önsöz niteliğindedir; doğrudan bağlayıcılığı yoktur.",
				"Anayasa’nın 176. maddesi uyarınca Anayasa metnine dahildir ve Anayasa’nın dayandığı temel görüş ve ilkeleri belirtir.",
				"Madde kenar başlıklarıyla aynı hukuki statüye sahip olduğundan norm denetiminde ölçü norm olarak kullanılamaz.",
				"Sadece yasama organı için tavsiye niteliği taşır; yargı organları yorumlarında bu metne dayanamaz.",
				"Başlangıç hükümleri de 4. madde kapsamında değiştirilmesi teklif dahi edilemeyecek maddeler arasında sayılmıştır."
			], 1, "Anayasa m.176/1 uyarınca Başlangıç metni Anayasa metnine dahildir ve Anayasa’nın dayandığı temel görüş ve ilkeleri ifade eder; madde kenar başlıkları ise metne dahil değildir. 4. madde yalnızca ilk üç maddeyi koruma altına alır.", "1982 Anayasası m.4, m.176"),
			q2709(1, 2, "İleri", "Anayasa’nın 4. maddesi çerçevesinde koruma altına alınan değiştirilemez hükümler doktrinde nasıl yorumlanmaktadır?", [
				"Yalnızca 1. maddedeki Cumhuriyet ilkesi mutlak koruma altındadır; 2. ve 3. maddeler salt çoğunlukla uyarlanabilir.",
				"4. maddenin kendisi ilk üç madde içinde yer almadığından olağan kanunla yürürlükten kaldırılabilir.",
				"1., 2. ve 3. maddeler değiştirilemez; bu korumanın işlevsel kalabilmesi için 4. maddenin de değiştirilemeyeceği kabul edilir.",
				"3. maddedeki başkent ve bayrak hükümleri idari düzenleme niteliğinde olduğundan CBK ile güncellenebilir.",
				"Değiştirilmezlik yasağı yalnızca TBMM’nin ilk yasama yılındaki teklifler için öngörülmüştür."
			], 2, "Anayasa m.4, ilk üç maddeyi değiştirme ve değiştirilmesini teklif etme yasağına tabi kılar. Türk anayasa yargısı ve baskın doktrine göre m.4’ün koruyucu işlevini yitirmemesi için kendisinin de değiştirilemeyeceği kabul edilir.", "1982 Anayasası m.1–4"),
			q2709(1, 3, "Orta", "1982 Anayasası’nın 2. maddesinde Cumhuriyetin nitelikleri sayılırken aşağıdaki kavram çiftlerinden hangisine açıkça yer verilmiştir?", [
				"Toplumun huzuru – Millî dayanışma ve adalet anlayışı",
				"Kuvvetler ayrılığı – Çoğunlukçu demokrasi",
				"Parlamenter gelenek – Serbest piyasa",
				"Yerel özerklik – Federatif bütünlük",
				"Ekonomik planlama – Sosyalist adalet"
			], 0, "Anayasa m.2’de Türkiye Cumhuriyeti’nin “toplumun huzuru, millî dayanışma ve adalet anlayışı içinde, insan haklarına saygılı, Atatürk milliyetçiliğine bağlı, başlangıçta belirtilen temel ilkelere dayanan, demokratik, lâik ve sosyal bir hukuk Devleti” olduğu belirtilir.", "1982 Anayasası m.2"),
			q2709(1, 4, "İleri", "1982 Anayasası’nın “Atatürk milliyetçiliğine bağlılık” ilkesi, 1961 Anayasası’ndaki “millî devlet” kavramıyla karşılaştırıldığında temel ayırt edici özelliği aşağıdakilerden hangisidir?", [
				"Etnik köken ve soy birliğini vatandaşlığın kurucu şartı olarak benimsemesi",
				"Anayasal vatandaşlığı dışlayarak yalnızca kültürel asimilasyonu esas alması",
				"Irkçılığı ve etnik ayrımcılığı reddeden sübjektif, birleştirici ve vatandaşlık temelli bir milliyetçilik anlayışına dayanması",
				"Uluslararası antlaşmaların iç hukukta doğrudan uygulanmasını yasaklaması",
				"Siyasi partilerin programlarında ekonomik milliyetçiliği zorunlu kılması"
			], 2, "Başlangıç ve m.2–66 sistematiğinde Atatürk milliyetçiliği; ırk, dil veya mezhep ayrımı gözetmeyen, Türkiye Cumhuriyeti vatandaşlığı ortak paydasında buluşan sübjektif ve kapsayıcı bir ulus anlayışını ifade eder.", "1982 Anayasası Başlangıç, m.2, m.66"),
			q2709(1, 5, "İleri", "Anayasa Mahkemesi içtihatlarına göre Anayasa m.2’deki “hukuk devleti” ilkesinin olmazsa olmaz unsurları arasında aşağıdakilerden hangisi yer almaz?", [
				"İdarenin tüm eylem ve işlemlerinin yargı denetimine açık olması",
				"Kanunların açık, öngörülebilir ve belirlilik ilkesine uygun düzenlenmesi",
				"Hukuki güvenlik ve kazanılmış haklara saygı gösterilmesi",
				"Yasama organının çıkardığı her kanunun halkoylamasına sunulması",
				"Devlet faaliyetlerinin hukuk kurallarına bağlı ve ölçülü biçimde yürütülmesi"
			], 3, "Hukuk devleti; yargı denetimi, belirlilik, hukuki güvenlik, ölçülülük ve idarenin mali sorumluluğu gibi ilkeleri içerir. Olağan kanunların zorunlu halkoylamasına sunulması hukuk devletinin değil yarı-doğrudan demokrasinin bir aracıdır ve Anayasamızda yer almaz.", "1982 Anayasası m.2, m.125"),
			q2709(1, 6, "Orta", "1982 Anayasası’nın 2. maddesindeki “sosyal devlet” ilkesinin somut hukuki yansımaları arasında aşağıdakilerden hangisi gösterilemez?", [
				"Vergi yükünün ödeme gücüne göre adaletli ve dengeli dağılımı",
				"Devletin ekonomik ve sosyal görevlerini mali kaynaklarının yeterliliği ölçüsünde yerine getirmesi",
				"Kamulaştırma ve devletleştirme yetkilerinin kamu yararı çerçevesinde tanınması",
				"Herkesin devlet memuru olarak atanma hakkının yargı yoluyla garanti edilmesi",
				"Sosyal güvenlik hakkı ve çalışma şartlarının devletçe korunması"
			], 3, "Sosyal devlet; mali güç oranında vergi (m.73), sosyal güvenlik (m.60), kamulaştırma (m.46) ve m.65 sınırları içinde sosyal-ekonomik ödevlerin yerine getirilmesini öngörür. Her vatandaşa mutlak memuriyet garantisi diye bir ilke bulunmamaktadır.", "1982 Anayasası m.2, m.46, m.60, m.65, m.73"),
			q2709(1, 7, "İleri", "Anayasa’nın 3. maddesinde düzenlenen Devletin bütünlüğü ve resmi sembollerine ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Türkiye Devleti, ülkesi ve milletiyle bölünmez bir bütündür.",
				"Resmi dil Türkçe olup Devletin bütün resmi işlemlerinde esas alınır.",
				"Bayrağı, şekli Anayasa’da ayrıntılı çizimle belirlenmiş beyaz ay yıldızlı al bayraktır.",
				"Millî marşı “İstiklal Marşı”, başkenti Ankara’dır.",
				"Bu maddede yer alan hükümlerin değiştirilmesi teklif dahi edilemez."
			], 2, "Anayasa m.3’e göre bayrağın şekli Anayasa’da çizimle değil, “kanunla belirtilen” beyaz ay yıldızlı al bayrak olarak tanımlanmıştır (2893 sayılı Türk Bayrağı Kanunu).", "1982 Anayasası m.3, m.4"),
			q2709(1, 8, "Orta", "Anayasa m.5’te yer alan “Devletin temel amaç ve görevleri” arasında aşağıdakilerden hangisi bulunmaz?", [
				"Türk milletinin bağımsızlığını ve bütünlüğünü, ülkenin bölünmezliğini korumak",
				"Cumhuriyeti ve demokrasiyi korumak",
				"Kişilerin ve toplumun refah, huzur ve mutluluğunu sağlamak",
				"Kişinin temel hak ve hürriyetlerini sınırlayan tüm maddi ve manevi engelleri kaldırmaya çalışmak",
				"Özel teşebbüslerin tamamını kamu iktisadi teşebbüsüne dönüştürmek"
			], 4, "Anayasa m.5 bireyin temel hak ve hürriyetlerini sosyal hukuk devleti ve adalet ilkeleriyle bağdaşmayacak surette sınırlayan siyasal, ekonomik ve sosyal engelleri kaldırmayı amaçlar; özel teşebbüsün tamamen kamulaştırılması Anayasa m.48 teşebbüs hürriyetine aykırıdır.", "1982 Anayasası m.5, m.48"),
			q2709(1, 9, "İleri", "1982 Anayasası’nın 6. maddesindeki “Egemenlik” hükmüne ilişkin aşağıdaki yorumlardan hangisi doğrudur?", [
				"Egemenliğin kullanılması yalnızca yasama ve yürütme organlarına bırakılmış, yargı bu kapsama alınmamıştır.",
				"Türk Milleti, egemenliğini Anayasa’nın koyduğu esaslara göre yetkili organları eliyle kullanır.",
				"Egemenliğin kullanılması belirli bir zümreye kanunla geçici olarak devredilebilir.",
				"Egemenlik kayıtsız şartsız TBMM’ye aittir ve başka hiçbir organ millet adına yetki kullanamaz.",
				"Hiçbir kimse veya organ, kaynağı doğrudan halkoylaması olsa dahi yetki devrinde bulunabilir."
			], 1, "Anayasa m.6 uyarınca egemenlik kayıtsız şartsız Milletindir. Millet egemenliğini Anayasa’nın koyduğu esaslara göre yetkili organları (yasama, yürütme, yargı) eliyle kullanır; egemenlik hiçbir kişi, zümre veya sınıfa bırakılamaz.", "1982 Anayasası m.6"),
			q2709(1, 10, "İleri", "Anayasa m.7’de düzenlenen “Yasama yetkisinin devredilmezliği” ilkesi çerçevesinde aşağıdaki uygulamalardan hangisi anayasaya aykırılık oluşturur?", [
				"Kanunun temel ilkeleri ve çerçeveyi belirledikten sonra teknik uygulama ayrıntılarını yönetmeliğe bırakması",
				"TBMM’nin olağan kanunla bir vergi oranının alt ve üst sınırını çizip bu sınırlar içinde değişiklik yapma yetkisini Cumhurbaşkanına tanıması",
				"Kanunla hiç düzenlenmemiş ve asli sınırları çizilmemiş bir alanda yürütmeye ilk elden vergi koyma yetkisi verilmesi",
				"TBMM’nin 6216 sayılı Kanunla Anayasa Mahkemesinin iç çalışma usullerini kanun çerçevesinde belirlemesi",
				"Cumhurbaşkanının yürütme yetkisine ilişkin konularda kanuna aykırı olmamak üzere CBK çıkarması"
			], 2, "Yasama yetkisinin devredilmezliği gereği yasama organı temel kuralları koymadan, sınırları belirsiz biçimde yürütmeye asli düzenleme yetkisi devredemez; özellikle m.73/4 gereği vergi ihdası kanunla yapılır, Cumhurbaşkanına yalnızca kanunun belirttiği yukarı ve aşağı sınırlar içinde değişiklik yetkisi verilebilir.", "1982 Anayasası m.7, m.73"),
			q2709(1, 11, "Orta", "1982 Anayasası’nın 8. maddesine göre yürütme yetkisi ve görevinin hukuki niteliği hakkında aşağıdakilerden hangisi doğrudur?", [
				"Yürütme yalnızca görevdir; Anayasa’dan doğan asli bir yetki niteliği taşımaz.",
				"Yürütme yetkisi ve görevi, Cumhurbaşkanı tarafından Anayasa’ya ve kanunlara uygun olarak kullanılır ve yerine getirilir.",
				"Yürütme yetkisi, Cumhurbaşkanı ile Türkiye Büyük Millet Meclisi Başkanlığı arasında paylaştırılmıştır.",
				"Yürütme organı kanunlara aykırı olmamak şartıyla hiçbir anayasal yetki sınırına tabi değildir.",
				"Yürütme yetkisi yalnızca Cumhurbaşkanlığı Kararnamesi çıkararak kullanılabilir."
			], 1, "2017 Anayasa değişikliği sonrası m.8 uyarınca yürütme yetkisi ve görevi tek başlı biçimde Cumhurbaşkanı tarafından Anayasa’ya ve kanunlara uygun olarak kullanılır ve yerine getirilir.", "1982 Anayasası m.8"),
			q2709(1, 12, "Orta", "Anayasa m.9’da yer alan yargı yetkisine ilişkin hüküm 2017 Anayasa değişikliği ile hangi ibare eklenerek güncellenmiştir?", [
				"“ve halkoylamasıyla”",
				"“ve tarafsız”",
				"“ve milletlerarası”",
				"“ve tek dereceli”",
				"“ve seçilmiş”"
			], 1, "2017 tarihli 6771 sayılı Kanunla Anayasa m.9’daki “bağımsız mahkemeler” ifadesi “bağımsız ve tarafsız mahkemeler” şeklinde değiştirilmiştir.", "1982 Anayasası m.9"),
			q2709(1, 13, "İleri", "Anayasa’nın 10. maddesinde düzenlenen “Kanun önünde eşitlik” ilkesiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Kadınlar ve erkekler eşit haklara sahip olup Devlet bu eşitliğin yaşama geçmesini sağlamakla yükümlüdür.",
				"Çocuklar, yaşlılar, özürlüler, harp ve vazife şehitlerinin dul ve yetimleri için alınacak tedbirler eşitlik ilkesine aykırı sayılmaz.",
				"Aile içi eşitliğin sağlanması amacıyla alınacak tedbirler yalnızca yargı kararlarıyla uygulanabilir; kanunla düzenlenemez.",
				"Hiçbir kişiye, aileye, zümreye veya sınıfa imtiyaz tanınamaz.",
				"Devlet organları ve idare makamları bütün işlemlerinde kanun önünde eşitlik ilkesine uygun hareket etmek zorundadır."
			], 2, "Anayasa m.10/2 ve 10/3 uyarınca kadın-erkek eşitliği ve pozitif ayrımcılık niteliğindeki koruyucu tedbirler yasama ve yürütme eliyle kanuni ve idari düzenlemelerle de hayata geçirilir; yalnızca yargı kararlarıyla sınırlı değildir.", "1982 Anayasası m.10"),
			q2709(1, 14, "İleri", "Anayasa Mahkemesi içtihadında “eşitlik ilkesinin ihlali” incelemesi yapılırken izlenen ölçüt aşağıdakilerden hangisidir?", [
				"Kanunun tüm vatandaşlara istisnasız biçimde mutlak aynı sonucu doğurup doğurmadığı",
				"Aynı hukuki konumda bulunan kişiler arasında haklı bir nedene dayanmayan farklı muamele yapılıp yapılmadığı",
				"Farklı hukuki statüdeki kişilere aynı kuralın uygulanmasının her zaman eşitliğe uygun olduğu",
				"Sadece idari işlemlerin denetlendiği, kanunların eşitlik denetimine tabi olmadığı",
				"İmtiyaz yasağının yalnızca vergi hukuku alanında geçerli kabul edilmesi"
			], 1, "Eşitlik ilkesi mutlak/şekli eşitlik değil, aynı hukuksal konumda olanlara aynı, farklı konumda olanlara haklı ve makul nedene dayalı farklı kuralların uygulanmasını gerektiren hukuksal eşitliktir.", "1982 Anayasası m.10"),
			q2709(1, 15, "Orta", "Anayasa’nın 11. maddesinde düzenlenen “Anayasanın bağlayıcılığı ve üstünlüğü” ilkesinin hukuki sonucu aşağıdakilerden hangisidir?", [
				"Anayasa hükümleri yalnızca devletin üst organlarını bağlar; bireyler arası hukuki uyuşmazlıklarda hiç dikkate alınmaz.",
				"Kanunlar Anayasa’ya aykırı olamaz; Anayasa’nın üstünlüğü normlar hiyerarşisinin en tepesinde yer almasını sağlar.",
				"Cumhurbaşkanlığı Kararnameleri olağanüstü hallerde Anayasa’nın ilk üç maddesini askıya alabilir.",
				"Milletlerarası antlaşmaların tamamı Anayasa normlarının üzerinde bir bağlayıcılığa sahiptir.",
				"Yönetmelikler Anayasa’ya aykırı olsa bile kanuna uygunsa iptal edilemez."
			], 1, "Anayasa m.11 uyarınca Anayasa hükümleri yasama, yürütme, yargı organlarını, idare makamlarını ve diğer kuruluş ve kişileri bağlayan temel hukuk kurallarıdır; kanunlar Anayasa’ya aykırı olamaz.", "1982 Anayasası m.11"),
			q2709(1, 16, "İleri", "1982 Anayasası’nda “Laiklik” ilkesinin (m.2 ve m.24 çerçevesinde) içerdiği kurumsal ve bireysel boyutlar arasında aşağıdakilerden hangisi yer almaz?", [
				"Resmi bir devlet dininin bulunmaması ve Devletin tüm din ve inançlar karşısında tarafsız olması",
				"Hukuk kurallarının din kurallarına değil akla, bilime ve demokratik iradeye dayanması",
				"Herkesin vicdan, dini inanç ve kanaat hürriyetine sahip olması ve kimsenin ibadete zorlanamaması",
				"Din ve devlet işlerinin ayrılığı gereği Diyanet İşleri Başkanlığının Anayasa dışında tamamen özel hukuk derneği statüsünde kurulması",
				"Din ve din duygularının siyasi veya kişisel çıkar amacıyla istismar edilememesi"
			], 3, "Diyanet İşleri Başkanlığı, 1982 Anayasası’nın 136. maddesinde genel idare içinde yer alan ve laiklik ilkesi doğrultusunda görev yapan anayasal bir idari teşkilat olarak düzenlenmiştir; özel hukuk derneği değildir.", "1982 Anayasası m.2, m.24, m.136"),
			q2709(1, 17, "İleri", "Aşağıdaki ilkelerden hangisi 1982 Anayasası’nın 2. maddesinde lafzen sayılmadığı halde Anayasa Mahkemesi tarafından Başlangıç, m.2 ve m.6–11 bütünlüğünden çıkarılan temel anayasal ilkelerdendir?", [
				"İnsan haklarına saygılı devlet ilkesi",
				"Kuvvetler ayrılığı ilkesi",
				"Sosyal devlet ilkesi",
				"Laik devlet ilkesi",
				"Demokratik devlet ilkesi"
			], 1, "Demokratik, laik, sosyal hukuk devleti ve insan haklarına saygı m.2’de lafzen yazılıdır. Kuvvetler ayrılığı ise m.2’de doğrudan kelime olarak yazmaz; Başlangıç metni ile yasama (m.7), yürütme (m.8) ve yargı (m.9) yetkilerinin ayrımından doğar.", "1982 Anayasası Başlangıç, m.2, m.7–9"),
			q2709(1, 18, "Orta", "1982 Anayasası’nda “Demokratik Devlet” ilkesinin kurumsal gerekleri arasında aşağıdakilerden hangisi sayılmaz?", [
				"Serbest, eşit, gizli oy ve açık sayım esaslı genel seçimler",
				"Çok partili siyasi yaşam ve siyasi muhalefetin anayasal güvencesi",
				"Yönetenlerin belirli ve düzenli aralıklarla seçmen denetimine tabi olması",
				"Seçim barajının yüzde elli olarak Anayasa’da sabitlenmesi",
				"Yönetimin işleyişinde çoğulculuk ve temel hakların korunması"
			], 3, "Anayasa’da sabit bir %50 seçim barajı yoktur; m.67 uyarınca seçim kanunları temsilde adalet ve yönetimde istikrar ilkelerini bağdaştıracak biçimde düzenlenir.", "1982 Anayasası m.2, m.67, m.68"),
			q2709(1, 19, "İleri", "1982 Anayasası m.11 ve m.90/5 birlikte değerlendirildiğinde normlar hiyerarşisi açısından aşağıdaki sonuçlardan hangisi doğrudur?", [
				"Usulüne göre yürürlüğe konulmuş temel hak ve özgürlüklere ilişkin milletlerarası antlaşmalar ile kanunların aynı konuda farklı hükümler içermesi halinde kanun hükümleri esas alınır.",
				"Usulüne göre yürürlüğe konulmuş temel hak ve özgürlüklere ilişkin milletlerarası antlaşmalarla kanunların aynı konuda farklı hükümler içermesi nedeniyle çıkabilecek uyuşmazlıklarda milletlerarası antlaşma hükümleri esas alınır.",
				"Bütün milletlerarası antlaşmalar Anayasa’nın 1., 2. ve 3. maddelerinden üstündür.",
				"Kanunların Anayasa’ya aykırılığı ileri sürülemediği gibi antlaşmalar hakkında da TBMM onayı gerekmez.",
				"CBK’lar ile milletlerarası antlaşmalar çatıştığında CBK hükümleri öncelikle uygulanır."
			], 1, "Anayasa m.90/5 (2004 değişikliği) uyarınca usulüne göre yürürlüğe konulmuş temel hak ve özgürlüklere ilişkin milletlerarası antlaşmalarla kanunların aynı konuda farklı hükümler içermesi nedeniyle çıkabilecek uyuşmazlıklarda milletlerarası antlaşma hükümleri esas alınır.", "1982 Anayasası m.11, m.90/5"),
			q2709(1, 20, "İleri", "Anayasa m.1–11 sistematiği dikkate alındığında aşağıdakilerden hangisi “Kuvvetler Ayrılığı” ve “Anayasal Üstünlük” ilkelerinin ortak bir sonucu olarak nitelendirilebilir?", [
				"Yasama organı dışındaki hiçbir makamın genel düzenleyici işlem yapamaması",
				"Devlet organlarının Anayasa’dan kaynaklanmayan bir Devlet yetkisini kullanamaması ve yetkilerin yargı denetimine tabi olması",
				"Yargı organlarının yasama organı adına doğrudan kanun metni kaleme alabilmesi",
				"Cumhurbaşkanının yargı kararlarını idari tasarrufla değiştirebilmesi",
				"Anayasa’nın yalnızca olağan dönemlerde uygulanıp olağanüstü hallerde tamamen askıya alınması"
			], 1, "Başlangıç ve m.6–11 bütünlüğünde hiçbir kimse veya organ kaynağını Anayasa’dan almayan bir Devlet yetkisi kullanamaz; her organ kendi anayasal sınırları içinde kalır ve Anayasa’nın üstünlüğü yargı denetimiyle korunur.", "1982 Anayasası Başlangıç, m.6–11")
		]
	},
	{
		id: "anayasa-2709-test-02",
		testNumber: 2,
		title: "Test 02 · Temel Hak ve Hürriyetlerin Genel Rejimi",
		articleRange: "m. 12–16",
		focusSummary: "Hakların niteliği, 2001 sonrası m.13 sınırlama ölçütleri, kötüye kullanmama, m.15 durdurma/çekirdek alan ve yabancıların statüsü.",
		durationMinutes: 25,
		questions: [
			q2709(2, 1, "İleri", "1982 Anayasası’nın 12. maddesi uyarınca temel hak ve hürriyetlerin hukuki niteliğine ilişkin aşağıdaki ifadelerden hangisi doğrudur?", [
				"Temel hak ve hürriyetler yalnızca vatandaşlık bağına bağlı olarak Devlet tarafından sonradan ihdas edilir.",
				"Herkes, kişiliğine bağlı, dokunulmaz, devredilmez, vazgeçilmez temel hak ve hürriyetlere sahiptir.",
				"Temel hak ve hürriyetler hiçbir toplumsal veya ailesel ödev içermeyen mutlak bireysel yetkilerdir.",
				"Kişinin temel haklarından sözleşmeyle tamamen feragat etmesi kural olarak geçerlidir.",
				"Ödevler yalnızca siyasi haklar alanında söz konusu olup kişi hakları ödev doğurmaz."
			], 1, "Anayasa m.12/1 herkesin kişiliğine bağlı, dokunulmaz, devredilmez, vazgeçilmez temel hak ve hürriyetlere sahip olduğunu; m.12/2 ise bu hakların kişinin topluma, ailesine ve diğer kişilere karşı ödev ve sorumluluklarını da ihtiva ettiğini belirtir.", "1982 Anayasası m.12"),
			q2709(2, 2, "İleri", "2001 Anayasa değişikliği sonrasında 13. madde çerçevesinde temel hak ve hürriyetlerin olağan dönemlerde sınırlandırılabilmesi için aşağıdaki şartlardan hangisi aranmaz?", [
				"Sınırlamanın kanunla yapılması",
				"Anayasa’nın ilgili maddelerinde belirtilen özel sebeplere bağlı olması",
				"Hakların özüne dokunulmaması",
				"Demokratik toplum düzeninin ve laik Cumhuriyetin gereklerine uygun olması",
				"Genel ahlak ve kamu düzeni gibi genel sınırlama sebeplerinin her hakka istisnasız uygulanması"
			], 4, "2001 değişikliği ile m.13’teki genel sınırlama sebepleri kaldırılmış; sınırlamanın “yalnızca Anayasanın ilgili maddelerinde belirtilen sebeplere bağlı olarak” yapılması esası getirilmiştir.", "1982 Anayasası m.13"),
			q2709(2, 3, "İleri", "Anayasa m.13’te yer alan “ölçülülük” ilkesi, Anayasa Mahkemesi içtihatlarına göre hangi üç alt ilkeden oluşmaktadır?", [
				"Eşitlik – Belirlilik – Süreklilik",
				"Elverişlilik – Gereklilik – Orantılılık",
				"Aleniyet – Tarafsızlık – İvedilik",
				"Kanunilik – Öngörülebilirlik – Geri yürümezlik",
				"İhtiyarilik – Yerindelik – Hukukilik"
			], 1, "Ölçülülük ilkesi; öngörülen aracın ulaşılmak istenen amacı gerçekleştirmeye elverişli olmasını (elverişlilik), aynı amaca daha hafif bir müdahaleyle ulaşılamamasını (gereklilik) ve araç ile amaç arasında makul denge kurulmasını (orantılılık) kapsar.", "1982 Anayasası m.13"),
			q2709(2, 4, "Orta", "1982 Anayasası’nın 13. maddesi ile 104. maddesinin 17. fıkrası birlikte okunduğunda Cumhurbaşkanlığı Kararnamesiyle (olağan CBK) temel hakların düzenlenmesine ilişkin hangi sonuç doğrudur?", [
				"Kişi hakları ve siyasi haklar olağan CBK ile sınırlandırılabilir, ancak sosyal haklar düzenlenemez.",
				"Temel hak ve hürriyetlerin tamamı olağan CBK ile ilk elden sınırlandırılabilir.",
				"Kişi hak ve ödevleri ile siyasi hak ve ödevler olağan CBK ile düzenlenemez; olağan dönemde temel hakların sınırlandırılması ancak kanunla yapılabilir.",
				"Sosyal ve ekonomik hakların özüne olağan CBK ile dokunulabilir.",
				"Olağan CBK’lar Anayasa m.13’teki ölçülülük ilkesine tabi değildir."
			], 2, "Anayasa m.13 olağan dönemde temel hak ve hürriyetlerin ancak kanunla sınırlanabileceğini hükme bağlar. Ayrıca m.104/17 uyarınca Anayasa’nın ikinci kısmının birinci ve ikinci bölümlerinde yer alan temel haklar ile dördüncü bölümde yer alan siyasi haklar ve ödevler CBK ile düzenlenemez.", "1982 Anayasası m.13, m.104/17"),
			q2709(2, 5, "İleri", "Bir kanun koyucu, ilgili hakka ilişkin Anayasa maddesinde herhangi bir sınırlama sebebi öngörülmemiş olmasına rağmen “genel sağlık” gerekçesiyle söz konusu hakkı kanunla daraltırsa bu düzenleme m.13 bakımından nasıl değerlendirilir?", [
				"Kanunla yapıldığı ve genel sağlık kamu yararını içerdiği için anayasaya uygundur.",
				"İlgili maddede o sınırlama sebebi öngörülmediğinden Anayasa m.13’e aykırıdır.",
				"Ölçülü olması şartıyla genel sınırlama sebebi kendiliğinden uygulanır.",
				"Sadece idari yargıda yürütmenin durdurulmasına konu olabilir; AYM denetleyemez.",
				"Cumhurbaşkanı onayı varsa Anayasa’ya uygunluk karinesinden yararlanır."
			], 1, "Anayasa m.13 “yalnızca Anayasanın ilgili maddelerinde belirtilen sebeplere bağlı olarak” sınırlamaya izin verir. İlgili maddede bulunmayan bir sebebe dayanılarak sınırlama yapılamaz.", "1982 Anayasası m.13"),
			q2709(2, 6, "Orta", "Anayasa’nın 14. maddesinde düzenlenen “Temel hak ve hürriyetlerin kötüye kullanılmaması” ilkesi çerçevesinde aşağıdakilerden hangisi yasaklanan faaliyetler arasında açıkça belirtilmiştir?", [
				"Ekonomik rekabetin artırılmasına yönelik girişimler",
				"Devletin ülkesi ve milletiyle bölünmez bütünlüğünü bozmayı ve insan haklarına dayanan demokratik ve lâik Cumhuriyeti ortadan kaldırmayı amaçlayan faaliyetler",
				"Yasama organına yönelik anayasal eleştiri ve muhalefet faaliyetleri",
				"Sendika kurma ve toplu iş sözleşmesi talep etme faaliyetleri",
				"Bilimsel araştırma ve yayın özgürlüğü kapsamındaki akademik tartışmalar"
			], 1, "Anayasa m.14/1 uyarınca Anayasa’da yer alan hak ve hürriyetlerden hiçbiri, Devletin ülkesi ve milletiyle bölünmez bütünlüğünü bozmayı ve insan haklarına dayanan demokratik ve lâik Cumhuriyeti ortadan kaldırmayı amaçlayan faaliyetler biçiminde kullanılamaz.", "1982 Anayasası m.14"),
			q2709(2, 7, "İleri", "Anayasa m.14/2’de “Anayasa hükümlerinden hiçbiri, Devlete veya kişilere, Anayasayla tanınan temel hak ve hürriyetlerin yok edilmesini veya Anayasada belirtilenden daha geniş şekilde sınırlandırılmasını amaçlayan bir faaliyette bulunmayı mümkün kılacak şekilde yorumlanamaz” denilmektedir. Bu hükmün temel işlevi nedir?", [
				"Sadece özel kişilerin birbirine karşı işlediği haksız fiilleri cezalandırmak",
				"Devlet organlarının da m.14’ü gerekçe göstererek hakları yok edici aşırı yorumlara gitmesini engellemek",
				"Yalnızca yabancı uyruklu kişilerin siyasi haklarını genişletmek",
				"Siyasi partilerin kapatılmasını tamamen yasaklamak",
				"Yargı organlarının Anayasa hükümlerini yorumlama yetkisini kaldırmak"
			], 1, "Anayasa m.14/2 hem kişilere hem de Devlete yöneliktir; kötüye kullanma yasağı gerekçe gösterilerek temel hakların özünü yok eden veya Anayasa’da öngörülenden daha geniş sınırlamaya yol açan yorumların önüne geçer.", "1982 Anayasası m.14/2"),
			q2709(2, 8, "Orta", "Anayasa m.14/3 uyarınca, bu maddede belirtilen kötüye kullanma yasaklarına aykırı faaliyette bulunanlar hakkında uygulanacak yaptırımlar hangi hukuki araçla düzenlenir?", [
				"Cumhurbaşkanlığı Genelgesi ile",
				"Kanunla",
				"Yüksek Seçim Kurulu kararıyla",
				"Bakanlık yönetmeliğiyle",
				"TBMM İçtüzüğüyle"
			], 1, "Anayasa m.14/3’e göre bu hükümlere aykırı faaliyette bulunanlar hakkında uygulanacak müeyyideler kanunla düzenlenir.", "1982 Anayasası m.14/3"),
			q2709(2, 9, "İleri", "1982 Anayasası’nın 15. maddesinde düzenlenen “Temel hak ve hürriyetlerin kullanılmasının durdurulması” rejimi hangi olağanüstü durumları kapsar?", [
				"Savaş, seferberlik veya olağanüstü haller",
				"Yalnızca savaş ve sıkıyönetim halleri",
				"Ekonomik kriz dönemleri ile olağan yasama tatili",
				"Sadece doğal afet ve salgın hastalıklar",
				"Genel seçimlerden önceki son altmış günlük süre"
			], 0, "2017 Anayasa değişikliği ile sıkıyönetim kaldırıldığından m.15/1’de sayılan durumlar “Savaş, seferberlik veya olağanüstü haller”dir.", "1982 Anayasası m.15"),
			q2709(2, 10, "İleri", "Anayasa m.15/1 kapsamında savaş, seferberlik veya olağanüstü hallerde temel hakların kısmen veya tamamen durdurulabilmesi için aranan ölçütler arasında aşağıdakilerden hangisi yer alır?", [
				"Özüne dokunulmaması ve sadece ilgili maddede yazılı sebebe bağlı kalınması",
				"Milletlerarası hukuktan doğan yükümlülüklerin ihlal edilmemesi ve durumun gerektirdiği ölçüde olması",
				"Yalnızca TBMM üye tamsayısının 2/3 çoğunluğu ile kabul edilen kanunla yapılması",
				"Anayasa’nın 16. maddesindeki yabancıların haklarıyla sınırlı tutulması",
				"Süreklilik ilkesi gereği olağanüstü hal kalktıktan sonra da 1 yıl devam etmesi"
			], 1, "Anayasa m.15/1’de olağanüstü dönem müdahaleleri için iki üst sınır öngörülür: (1) milletlerarası hukuktan doğan yükümlülükler ihlal edilmemeli, (2) durumun gerektirdiği ölçüde olmalıdır.", "1982 Anayasası m.15/1"),
			q2709(2, 11, "İleri", "1982 Anayasası’nın 15. maddesinin 2. fıkrasında sayılan ve savaş halinde bile dokunulamayan “çekirdek haklar” arasında aşağıdakilerden hangisi yer almaz?", [
				"Savaş hukukuna uygun fiiller sonucu meydana gelen ölümler dışında kişinin yaşama hakkına ve maddi-manevi varlığının bütünlüğüne dokunulamaması",
				"Kimsenin din, vicdan, düşünce ve kanaatlerini açıklamaya zorlanamaması ve bunlardan dolayı suçlanamaması",
				"Suç ve cezaların geçmişe yürütülememesi",
				"Suçluluğu mahkeme kararı ile saptanıncaya kadar kimsenin suçlu sayılamaması",
				"Mülkiyet ve miras haklarına hiçbir surette el konulamaması"
			], 4, "Anayasa m.15/2’deki çekirdek alan; yaşama hakkı ve maddi-manevi bütünlük (savaş hukukuna uygun fiiller hariç), din-vicdan-düşünce-kanaat açıklamaya zorlanamama ve suçlanamama, suç ve cezaların geçmişe yürümezliği ve masumiyet karinesinden oluşur. Mülkiyet hakkı çekirdek haklar arasında sayılmamıştır.", "1982 Anayasası m.15/2"),
			q2709(2, 12, "İleri", "Anayasa m.15’in çekirdek haklar kataloğu dikkatle incelendiğinde, olağanüstü hallerde bile durdurulamayacak ilkelerden biri olan “suçluluğu mahkeme kararı ile saptanıncaya kadar kimsenin suçlu sayılamaması” hangi ilkeyi ifade eder?", [
				"Kanunsuz suç ve ceza olmaz ilkesi",
				"Masumiyet (suçsuzluk) karinesi",
				"Doğal hâkim güvencesi",
				"Cezaların şahsiliği ilkesi",
				"Ne bis in idem ilkesi"
			], 1, "Suçluluğu mahkeme kararı ile saptanıncaya kadar kimsenin suçlu sayılamaması (m.15/2 ve m.38/4) masumiyet karinesidir.", "1982 Anayasası m.15/2, m.38/4"),
			q2709(2, 13, "Orta", "1982 Anayasası m.15/2 uyarınca savaş halinde dahi “düşünceyi açıklama ve yayma” ile “düşünce ve kanaat” arasındaki anayasal fark aşağıdakilerden hangisidir?", [
				"Her ikisi de mutlak çekirdek hak olup olağanüstü hallerde hiçbir şekilde kısıtlanamaz.",
				"Düşünce ve kanaatleri açıklamaya zorlanamama ve bunlardan dolayı suçlanamama çekirdek haktır; ancak düşünceleri açıklama ve yayma hürriyeti durumun gerektirdiği ölçüde durdurulabilir.",
				"Sadece dini kanaatler durdurulabilir, siyasi kanaatler durdurulamaz.",
				"Düşünceyi yayma hürriyeti çekirdek haktır, iç kanaat ise kanunla yasaklanabilir.",
				"Her ikisi de ancak Cumhurbaşkanlığı Kararnamesiyle tamamen ortadan kaldırılabilir."
			], 1, "Anayasa m.15/2 “kimse din, vicdan, düşünce ve kanaatlerini açıklamaya zorlanamaz ve bunlardan dolayı suçlanamaz” diyerek iç kanaat ve açıklamaya zorlanamama güvencesini çekirdek alana alır; dışa vurulan açıklama-yayma özgürlüğü ise m.15/1 şartlarıyla sınırlanabilir.", "1982 Anayasası m.15/2, m.25, m.26"),
			q2709(2, 14, "Orta", "1982 Anayasası’nın 16. maddesine göre yabancıların temel hak ve hürriyetlerinin sınırlandırılmasında esas alınan temel ölçütler aşağıdakilerden hangisidir?", [
				"Yalnızca Cumhurbaşkanlığı Kararnamesi ve idari teamül",
				"Milletlerarası hukuka uygunluk ve kanunla düzenleme",
				"Sadece karşılıklılık ilkesi gözetilerek yönetmelik çıkarılması",
				"İçişleri Bakanlığının genelgesi",
				"Anayasa Mahkemesinin ön izni"
			], 1, "Anayasa m.16’ya göre temel hak ve hürriyetler, yabancılar için, milletlerarası hukuka uygun olarak kanunla sınırlanabilir.", "1982 Anayasası m.16"),
			q2709(2, 15, "İleri", "Bir yabancı uyruklu kişinin Türkiye’de sahip olabileceği ve olamayacağı temel haklar m.16 ile ilgili özel hak maddeleri ışığında karşılaştırıldığında aşağıdakilerden hangisi yanlıştır?", [
				"Yaşama hakkı ve maddi-manevi bütünlüğün korunması yabancılar için de anayasal güvence altındadır.",
				"Dilekçe hakkından yalnızca Türk vatandaşları yararlanabilir; yabancılar hiçbir şartta yararlanamaz.",
				"Seçme, seçilme ve kamu hizmetine girme hakları kural olarak Türk vatandaşlarına özgülenmiş siyasi haklardır.",
				"Yabancıların temel hakları kanunla sınırlandırılırken milletlerarası hukuka uygunluk şartına uyulmalıdır.",
				"Mülkiyet hakkı ve hak arama hürriyeti yabancılar bakımından da anayasal koruma kapsamındadır."
			], 1, "2001 Anayasa değişikliği ile m.74’e “karşılıklılık esası gözetilmek kaydıyla Türkiye’de ikamet eden yabancılar” da dilekçe hakkı kapsamına alınmıştır; dolayısıyla yabancıların hiçbir şartta yararlanamayacağı ifadesi yanlıştır.", "1982 Anayasası m.16, m.74"),
			q2709(2, 16, "İleri", "Anayasa m.13 ile m.15 arasındaki ilişki bakımından aşağıdaki önermelerden hangisi doğrudur?", [
				"m.13’teki “özüne dokunma yasağı” olağanüstü hallerde çıkarılan CBK’lar için de birebir uygulanır.",
				"m.13 olağan dönem sınırlama rejimini, m.15 ise savaş, seferberlik ve olağanüstü hallerdeki durdurma rejimini düzenler.",
				"m.15 yalnızca yürütmeye değil özel şirketlere de hakları durdurma yetkisi verir.",
				"Olağanüstü hallerde m.15 uyarınca kanunsuz sınırlama yapılabildiği gibi çekirdek haklar da 30 gün askıya alınabilir.",
				"2001 değişikliği ile m.15’teki milletlerarası hukuk sınırı yürürlükten kaldırılmıştır."
			], 1, "Anayasa m.13 olağan dönem temel hak sınırlama kriterlerini (kanun, özel sebep, öz, ölçülülük, demokratik toplum, laik Cumhuriyet) belirlerken; m.15 olağanüstü dönemlerde (savaş, seferberlik, OHAL) durdurma rejimini ve dokunulmaz çekirdek alanı düzenler.", "1982 Anayasası m.13, m.15"),
			q2709(2, 17, "İleri", "Anayasa Mahkemesi “hakkın özü” kavramını (m.13) tanımlarken hangi ölçütü esas almaktadır?", [
				"Hakkın kullanılmasını tamamen imkânsız kılan veya olağanüstü derecede zorlaştırıp işlevsiz bırakan müdahale",
				"Hakkın kullanımına yönelik her türlü usul veya süre şartı getirilmesi",
				"Sadece ceza hukuku yaptırımı öngören düzenlemeler",
				"Yalnızca idari para cezası doğuran sınırlamalar",
				"Hakkın kullanılmasının başka bir bakanlığın onayına bağlanmaması"
			], 0, "AYM’ye göre bir hak veya hürriyetin özü, dokunulduğunda söz konusu hak ve özgürlüğü anlamsız kılan aslî çekirdektir; hakkın kullanılmasını aşırı derecede zorlaştıran ya da ortadan kaldıran düzenlemeler öze dokunur.", "1982 Anayasası m.13"),
			q2709(2, 18, "Orta", "Aşağıdakilerden hangisi 1982 Anayasası’nda 2001 yılında yapılan değişiklikle temel haklar rejimine kazandırılan veya güçlendirilen güvencelerden biri değildir?", [
				"m.13’ten genel sınırlama sebeplerinin çıkarılıp “hakkın özüne dokunamama” ve “ölçülülük” ölçütlerinin eklenmesi",
				"m.14’ün Avrupa İnsan Hakları Sözleşmesi m.17 çizgisine yaklaştırılarak Devlete karşı da aşırı yorum yasağı getirilmesi",
				"m.15’teki çekirdek haklara “ekonomik krizlerde vergi muafiyeti” ilkesinin eklenmesi",
				"m.38’de savaş, çok yakın savaş tehdidi ve terör suçları dışında ölüm cezasının kaldırılması (sonrasında 2004’te tamamen kaldırılması)",
				"m.69’da siyasi partilerin temelli kapatılması yerine Devlet yardımından yoksun bırakma yaptırımının da öngörülmesi"
			], 2, "Anayasa m.15’te “ekonomik krizlerde vergi muafiyeti” diye bir çekirdek hak yoktur; 2001 değişiklikleri m.13, m.14, m.38, m.69 gibi birçok maddede hak güvencelerini genişletmiştir.", "1982 Anayasası m.13, m.14, m.15, m.38, m.69"),
			q2709(2, 19, "İleri", "Bir temel hakka ilişkin Anayasa maddesinde özel sınırlama sebebi bulunmamasının hukuki sonucu nedir?", [
				"O hakka hiçbir zaman, hatta başka anayasal haklarla çatıştığında bile dokunulamaz.",
				"O hak olağan dönemde özel sınırlama sebebine dayanılarak daraltılamaz; ancak diğer anayasal haklar ve kurallarla sınırlandığı “doğal/anayasal sınırlar” AYM tarafından gözetilir.",
				"Genel ahlak ve genel sağlık sebepleri m.13 gereği otomatik olarak uygulanır.",
				"İdare yönetmelikle bu boşluğu doldurup sınırlama sebebi ihdas edebilir.",
				"Söz konusu hak Anayasa m.15’teki çekirdek haklar listesine otomatik olarak eklenir."
			], 1, "Özel sınırlama sebebi bulunmayan haklarda (ör. m.25 düşünce ve kanaat hürriyeti, m.36 hak arama hürriyeti) kanun koyucu keyfi sınırlama sebebi yaratamaz; ancak Anayasa’nın bütünselliği içinde hakların doğasından kaynaklanan sınırlar ve usuli düzenlemeler söz konusu olabilir.", "1982 Anayasası m.13, m.25, m.36"),
			q2709(2, 20, "İleri", "Kaymakamlık yetki alanı açısından değerlendirildiğinde, olağan dönemde ilçe sınırları içinde temel hak ve hürriyetleri ilgilendiren bir kolluk tedbiri alınırken m.13 uyarınca dikkat edilmesi gereken birincil hukuki kural nedir?", [
				"İdari maslahat gerekçesiyle kanuni dayanak olmadan doğrudan genel emir niteliğinde kısıtlama yapılabilmesi",
				"Müdahalenin açık bir kanuni dayanağa oturması, ilgili maddedeki meşru amaca bağlı olması ve ölçülülük ilkesini aşmaması",
				"Sadece yabancıların haklarının kanunsuz sınırlandırılabilmesi",
				"Müdahalenin olağanüstü hal kurallarına kıyasen uygulanması",
				"Vatandaşın dilekçeyle muvafakat etmesi halinde kanuniliğin aranmaması"
			], 1, "Olağan dönemde mülki idare amirleri dahil tüm idari makamlar m.13 gereğince yalnızca kanuna dayanarak, ilgili Anayasa maddesindeki sebebe bağlı biçimde ve ölçülülük ilkesi çerçevesinde işlem tesis edebilir.", "1982 Anayasası m.13, m.125")
		]
	},
	{
		id: "anayasa-2709-test-03",
		testNumber: 3,
		title: "Test 03 · Kişinin Hakları I (m.17–22)",
		articleRange: "m. 17–22",
		focusSummary: "Yaşama hakkı, zorla çalıştırma yasağı, kişi hürriyeti ve güvenliği, özel hayat, kişisel veriler, konut ve haberleşme güvenceleri.",
		durationMinutes: 25,
		questions: [
			q2709(3, 1, "İleri", "Anayasa m.17 uyarınca kişinin dokunulmazlığı, maddi ve manevi varlığına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Tıbbi zorunluluklar ve kanunda yazılı haller dışında, kişinin vücut bütünlüğüne dokunulamaz.",
				"Rızası olmadan kişi üzerinde bilimsel ve tıbbi deneyler yapılamaz.",
				"Kimseye işkence ve eziyet yapılamaz; insan haysiyetiyle bağdaşmayan bir cezaya veya muameleye tabi tutulamaz.",
				"Meşru müdafaa hali ve yakalama/tutuklama kararlarının yerine getirilmesi gibi kanunun açıkça izin verdiği zorunlu durumlarda ölüm meydana gelmesi m.17 kapsamında mutlak hukuka aykırılık sayılır.",
				"Ayaklanma veya isyanın bastırılması sırasında kanunun yetkili kıldığı hallerde silah kullanılması m.17/4 istisnaları içinde düzenlenmiştir."
			], 3, "Anayasa m.17/4 meşru müdafaa, yakalama ve tutuklama kararlarının yerine getirilmesi, tutuklu/hükümlünün kaçmasının önlenmesi, ayaklanma veya isyanın bastırılması ve olağanüstü hallerde yetkili merciin emirlerinin uygulanması sırasında kanunun silah kullanmaya cevaz verdiği zorunlu durumlarda meydana gelen öldürme fiillerini birinci fıkra hükmü dışında tutmuştur.", "1982 Anayasası m.17/2–4"),
			q2709(3, 2, "Orta", "Anayasa m.18 uyarınca aşağıdakilerden hangisi “zorla çalıştırma” (angarya) yasağının anayasal istisnalarından biri değildir?", [
				"Şekil ve şartları kanunla düzenlenmek üzere hükümlülük veya tutukluluk süreleri içindeki çalıştırmalar",
				"Olağanüstü hallerde vatandaşlardan istenecek hizmetler",
				"Ülke ihtiyaçlarının zorunlu kıldığı alanlarda öngörülen vatandaşlık ödevi niteliğindeki beden ve fikir çalışmaları",
				"Özel sektör işverenlerinin ekonomik kriz gerekçesiyle işçiyi ücretsiz zorunlu çalıştırması",
				"Vatandaşlık ödevi niteliğindeki beden ve fikir çalışmalarının şekil ve şartlarının kanunla düzenlenmesi"
			], 3, "Anayasa m.18 angaryayı yasaklar; tutukluluk/hükümlülükteki çalışmalar, olağanüstü hal hizmetleri ve kanunla düzenlenen vatandaşlık ödevi niteliğindeki beden/fikir çalışmaları zorla çalıştırma sayılmaz. Özel işverenin zorla ücretsiz çalıştırması yasaktır.", "1982 Anayasası m.18"),
			q2709(3, 3, "İleri", "Anayasa’nın 19. maddesinde düzenlenen “Kişi hürriyeti ve güvenliği” güvencesine göre yakalama ve gözaltı süreleriyle ilgili aşağıdaki kurallardan hangisi doğrudur?", [
				"Yakalanan veya tutuklanan kişi, tutulma yerine en yakın mahkemeye gönderilmesi için gerekli süre hariç en geç kırk sekiz saat içinde hâkim önüne çıkarılır; toplu olarak işlenen suçlarda bu süre en çok dört gündür.",
				"Bireysel suçlarda gözaltı süresi en çok dört gün, toplu suçlarda en çok yedi gündür.",
				"Yakalanan kişiye yakalama sebepleri yalnızca iddianame hazırlandığında yazılı olarak bildirilir.",
				"Kişinin yakalandığı veya tutuklandığı, yakınına yalnızca kendi talebi halinde bir hafta içinde bildirilir.",
				"Olağanüstü hallerde dahi kişi hâkim kararı olmadan süresiz olarak gözaltında tutulabilir."
			], 0, "Anayasa m.19/5 uyarınca yakalanan veya tutuklanan kişi, en yakın mahkemeye gönderilme süresi hariç en geç 48 saat, toplu suçlarda en çok 4 gün içinde hâkim önüne çıkarılır. Yakalama sebepleri derhal bildirilir ve yakınlarına da derhal haber verilir.", "1982 Anayasası m.19/4–6"),
			q2709(3, 4, "İleri", "Anayasa m.19/3’te öngörülen “tutuklama” tedbirinin anayasal koşulları bakımından aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Suçluluğu hakkında kuvvetli belirti bulunan kişiler hakkında uygulanabilir.",
				"Kaçmasını, delillerin yok edilmesini veya değiştirilmesini önlemek maksadıyla ya da bunlar gibi tutuklamayı zorunlu kılan ve kanunda gösterilen diğer hallerde mümkündür.",
				"Tutuklama ancak hâkim kararıyla yapılabilir.",
				"Cumhuriyet savcısı gecikmesinde sakınca bulunan hallerde doğrudan 7 günlük tutuklama kararı verebilir.",
				"Tutuklanan kişilerin makul sürede yargılanmayı ve soruşturma veya kovuşturma sırasında serbest bırakılmayı isteme hakları vardır."
			], 3, "Anayasa m.19/3 uyarınca tutuklama yalnızca hâkim kararıyla mümkündür; savcı veya kolluk tutuklama kararı veremez (ancak kanunun gösterdiği hallerde yakalama yapılabilir).", "1982 Anayasası m.19/3, m.19/7"),
			q2709(3, 5, "İleri", "Anayasa m.19/9 uyarınca kişi hürriyeti ve güvenliği esasları dışında tutulan bir işleme maruz kalan kişilerin uğradıkları zararların tazmini hangi usule tabidir?", [
				"Yalnızca kusurlu kamu görevlisine karşı şahsi tazminat davası açılabilir; Devlet sorumlu değildir.",
				"Bu esaslar dışında bir işleme tabi tutulan kişilerin uğradıkları zarar, tazminat hukukunun genel prensiplerine göre, Devletçe ödenir.",
				"Sadece beraat eden kişilere sınırlı maddi tazminat ödenir; manevi tazminat istenemez.",
				"Tazminat talebi ancak Anayasa Mahkemesine doğrudan ilk derece davası olarak açılabilir.",
				"Tazminat miktarını Türkiye Büyük Millet Meclisi Dilekçe Komisyonu belirler."
			], 1, "2001 değişikliği sonrası m.19/9 uyarınca m.19 esasları dışında bir işleme tabi tutulan kişilerin uğradıkları zarar, tazminat hukukunun genel prensiplerine göre Devletçe ödenir.", "1982 Anayasası m.19/9"),
			q2709(3, 6, "İleri", "2010 Anayasa değişikliği ile Anayasa m.20’ye eklenen 3. fıkra kapsamında “kişisel verilerin korunmasını isteme hakkı” ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Herkes kendisiyle ilgili kişisel verilerin korunmasını isteme hakkına sahiptir.",
				"Bu hak, kişinin kendisiyle ilgili kişisel veriler hakkında bilgilendirilme ve bu verilere erişme hakkını kapsar.",
				"Kişi verilerinin düzeltilmesini veya silinmesini ve amaçları doğrultusunda kullanılıp kullanılmadığını öğrenmeyi talep edebilir.",
				"Kişisel veriler yalnızca kişinin açık rızasıyla veya kanunda öngörülen hallerde işlenebilir.",
				"Kişisel verilerin korunmasına ilişkin esas ve usuller yalnızca Cumhurbaşkanlığı Kararnamesiyle düzenlenir."
			], 4, "Anayasa m.20/3 son cümlesine göre kişisel verilerin korunmasına ilişkin esas ve usuller kanunla düzenlenir (6698 sayılı KVKK). Ayrıca kişi hakları olağan CBK ile düzenlenemez.", "1982 Anayasası m.20/3, m.104/17"),
			q2709(3, 7, "İleri", "Anayasa m.20, m.21 ve m.22 birlikte değerlendirildiğinde; gecikmesinde sakınca bulunan hallerde yetkili merciin yazılı emriyle yapılan üst araması, konut araması veya haberleşmeye müdahale işleminde uygulanacak ortak anayasal güvence süresi aşağıdakilerden hangisidir?", [
				"Yetkili merciin kararı 12 saat içinde savcılığa sunulur, savcı 24 saat içinde onaylar.",
				"Yetkili merciin kararı 24 saat içinde görevli hâkimin onayına sunulur; hâkim kararını el koyma/müdahaleden itibaren 48 saat içinde açıklar, aksi halde karar kendiliğinden kalkar.",
				"Yetkili merciin kararı 48 saat içinde hâkime sunulur; hâkim 72 saat içinde karar verir.",
				"Cumhuriyet savcısının onayı yeterlidir; hâkim onayına gerek yoktur.",
				"Mülki idare amirinin yazılı emri 7 gün boyunca hâkim onayı olmaksızın geçerliliğini korur."
			], 1, "Anayasa m.20/2 (özel hayat/üst-eşya araması), m.21 (konut dokunulmazlığı) ve m.22/2 (haberleşme hürriyeti) uyarınca gecikmesinde sakınca bulunan hallerde kanunla yetkili kılınan merciin yazılı emri 24 saat içinde görevli hâkimin onayına sunulur; hâkim kararını el koymadan/karardan itibaren 48 saat içinde açıklar, aksi halde karar kendiliğinden kalkar.", "1982 Anayasası m.20, m.21, m.22"),
			q2709(3, 8, "Orta", "Anayasa’nın 20., 21. ve 22. maddelerinde (özel hayatın gizliliği, konut dokunulmazlığı ve haberleşme hürriyeti) ortak olarak sayılan sınırlama sebepleri arasında aşağıdakilerden hangisi yer almaz?", [
				"Millî güvenlik ve kamu düzeni",
				"Suç işlenmesinin önlenmesi",
				"Genel sağlık ve genel ahlâk",
				"Başkalarının hak ve özgürlüklerinin korunması",
				"Ülke ekonomisinin rekabet gücünün artırılması"
			], 4, "m.20/2, m.21 ve m.22’de sınırlama sebepleri olarak millî güvenlik, kamu düzeni, suç işlenmesinin önlenmesi, genel sağlık, genel ahlâk ve başkalarının hak ve özgürlüklerinin korunması sayılır; ekonomik rekabet gücü sınırlama sebebi değildir.", "1982 Anayasası m.20, m.21, m.22"),
			q2709(3, 9, "İleri", "Anayasa m.21’de düzenlenen konut dokunulmazlığı güvencesiyle ilgili olarak aşağıdakilerden hangisi doğrudur?", [
				"Konut dokunulmazlığı yalnızca kişinin mülkiyetinde olan taşınmazları korur; kiralanan konutları kapsamaz.",
				"Usulüne göre verilmiş hâkim kararı olmadıkça veya gecikmesinde sakınca bulunan hallerde kanunla yetkili kılınmış merciin yazılı emri bulunmadıkça kimsenin konutuna girilemez, arama yapılamaz ve buradaki eşyaya el konulamaz.",
				"Kolluk kuvvetleri ihbar üzerine hâkim kararı ve yazılı emir olmaksızın her konuta doğrudan arama için girebilir.",
				"Konutta yapılan el koyma işlemlerinde hâkim onay süresi 7 gündür.",
				"Konut dokunulmazlığı tüzel kişilerin işyerleri hakkında hiçbir biçimde uygulanmaz."
			], 1, "Anayasa m.21 konut dokunulmazlığını usulüne göre verilmiş hâkim kararına veya gecikmesinde sakınca bulunan hallerde kanunla yetkili merciin yazılı emrine bağlar; emir 24 saatte hâkim onayına sunulur ve hâkim 48 saatte kararını açıklar.", "1982 Anayasası m.21"),
			q2709(3, 10, "İleri", "Anayasa m.22/2’ye göre haberleşme hürriyetinin kısıtlanmasında kanunla yetkili kılınabilecek merciin yazılı emri çıkarabilmesi için aranan anayasal şart nedir?", [
				"İdari pratiklik ve hız ihtiyacı",
				"Gecikmesinde sakınca bulunan bir halin varlığı ve m.22’de sayılan sebeplerden birine dayanması",
				"Kişinin vergi borcunun bulunması",
				"Sadece telefon operatörünün yazılı talebi",
				"Haberleşmenin yurt dışıyla yapılması"
			], 1, "Anayasa m.22/2 haberleşmenin engellenmesi ve gizliliğine dokunulmasını esasen hâkim kararına, ancak gecikmesinde sakınca bulunan hallerde m.22’deki sebeplerden birine bağlı olarak kanunla yetkili kılınmış merciin yazılı emrine bağlar (24h/48h güvencesiyle).", "1982 Anayasası m.22"),
			q2709(3, 11, "Orta", "Anayasa m.22/3’e göre haberleşme hürriyetine ilişkin istisnaların uygulanabileceği kamu kurum ve kuruluşlarının hangileri olacağı ne ile belirlenir?", [
				"Bakanlık genelgesiyle",
				"Kanunla",
				"Cumhurbaşkanlığı idari talimatıyla",
				"İl idare kurulu kararıyla",
				"İlgili kurumun iç yönetmeliğiyle"
			], 1, "Anayasa m.22/3 “İstisnaların uygulanacağı kamu kurum ve kuruluşları kanunla belirtilir” hükmünü amirdir.", "1982 Anayasası m.22/3"),
			q2709(3, 12, "İleri", "Anayasa Mahkemesi bireysel başvuru içtihatları ışığında m.17 kapsamındaki devletin “yaşama hakkına ilişkin usul yükümlülüğü” neyi ifade etmektedir?", [
				"Devletin vatandaşlara ücretsiz sağlık sigortası sağlama zorunluluğunu",
				"Yaşamı tehlikeye sokan veya ölümle sonuçlanan olaylarda etkili, bağımsız ve makul sürede sonuçlanan bir soruşturma yürütme yükümlülüğünü",
				"Yalnızca kasten öldürme suçlarında müebbet hapis cezası verilmesini",
				"Askerlik hizmetinin tamamen gönüllülük esasına dönüştürülmesini",
				"Ölüm olaylarında mutlaka meclis araştırma komisyonu kurulmasını"
			], 1, "m.17 devletin yaşama hakkına müdahale etmeme (negatif) ve yaşamı koruma (pozitif) yükümlülüklerinin yanında, yaşam hakkı ihlallerini etkili biçimde soruşturma ve sorumluları cezalandırma (usul) yükümlülüğünü de içerir.", "1982 Anayasası m.17"),
			q2709(3, 13, "İleri", "Aşağıdakilerden hangisi Anayasa m.19’da sayılan kişi hürriyetinin sınırlandırılabileceği meşru haller arasında yer almaz?", [
				"Mahkemelerce verilmiş hürriyeti kısıtlayıcı cezaların ve güvenlik tedbirlerinin yerine getirilmesi",
				"Bir mahkeme kararının veya kanunda öngörülen bir yükümlülüğün gereği olarak ilgilinin yakalanması veya tutuklanması",
				"Bir küçüğün gözetim altında ıslahı veya yetkili merci önüne çıkarılması için verilen bir kararın yerine getirilmesi",
				"Toplum için tehlike teşkil eden bir akıl hastası, uyuşturucu madde veya alkol tutkunu, bir serseri veya hastalık yayabilecek bir kişinin tedavi, eğitim veya ıslahı için kanunda belirtilen esaslara uygun olarak alınan tedbirin yerine getirilmesi",
				"Sadece idari para cezasını vadesinde ödemeyen borçlunun mülki amir kararıyla süresiz hapsedilmesi"
			], 4, "m.19/2’de meşru hürriyet kısıtlama halleri tahdidi (sınırlı sayı) olarak sayılmıştır; ayrıca m.38/8 gereği hiç kimse yalnızca sözleşmeden doğan bir yükümlülüğü yerine getirememesinden dolayı özgürlüğünden alıkonulamaz ve idari makamlar hürriyeti bağlayıcı ceza veremez.", "1982 Anayasası m.19/2, m.38/8"),
			q2709(3, 14, "Orta", "Anayasa m.19/8 uyarınca her ne sebeple olursa olsun hürriyeti kısıtlanan kişi, kısa sürede durumu hakkında karar verilmesini ve bu kısıtlamanın kanuna aykırılığı halinde hemen serbest bırakılmasını sağlamak amacıyla nereye başvurma hakkına sahiptir?", [
				"TBMM İnsan Haklarını İnceleme Komisyonuna",
				"Yetkili bir yargı merciine",
				"İl Valiliğine",
				"Cumhurbaşkanlığı İletişim Merkezine",
				"Kamu Denetçiliği Kurumuna"
			], 1, "Anayasa m.19/8 (habeas corpus güvencesi) hürriyeti kısıtlanan kişinin yetkili bir yargı merciine başvurma hakkını güvence altına alır.", "1982 Anayasası m.19/8"),
			q2709(3, 15, "İleri", "2001 değişikliği ile Anayasa m.20/1’den çıkarılan ibare aşağıdakilerden hangisidir?", [
				"“Aile hayatına saygı gösterilmesini isteme hakkı”",
				"“Adlî soruşturma ve kovuşturmanın gerektirdiği istisnalar saklıdır” cümlesi",
				"“Herkes özel hayatına saygı gösterilmesini isteme hakkına sahiptir” hükmü",
				"“Özel hayatın gizliliğine dokunulamaz” güvencesi",
				"“Kişinin üstü ve eşyası ancak kanunla aranabilir” ilkesi"
			], 1, "2001 tarihli 4709 sayılı Kanunla m.20/1’de yer alan “Adlî soruşturma ve kovuşturmanın gerektirdiği istisnalar saklıdır” cümlesi metinden çıkarılmış ve arama/el koyma güvenceleri m.20/2’de sıkılaştırılmıştır.", "1982 Anayasası m.20"),
			q2709(3, 16, "İleri", "Anayasa m.17/2 uyarınca “tıbbi zorunluluklar ve kanunda yazılı haller dışında kişinin vücut bütünlüğüne dokunulamaz” kuralı ile m.17/3’teki “işkence ve eziyet yasağı” karşılaştırıldığında hangi çıkarım doğrudur?", [
				"Kanunla izin verilirse tıbbi deney rıza olmaksızın da yapılabilir.",
				"Vücut bütünlüğüne kanunda yazılı tıbbi zorunlulukla müdahale edilebilirken, işkence ve eziyet hiçbir kanuni istisnaya konu edilemeyen mutlak bir yasaktır.",
				"İşkence yasağı yalnızca adli kolluk görevlileri için geçerlidir.",
				"Kişinin rızası olması halinde insan haysiyetiyle bağdaşmayan ceza uygulanabilir.",
				"OHAL döneminde m.17’deki tüm fıkralar sınırsız biçimde durdurulabilir."
			], 1, "m.17/2 vücut bütünlüğü bakımından tıbbi zorunluluk ve kanunda yazılı halleri istisna tutar; ancak işkence ve eziyet yasağı (m.17/3) mutlak olup m.15 uyarınca olağanüstü hallerde bile aşılamaz.", "1982 Anayasası m.15, m.17"),
			q2709(3, 17, "Orta", "Bir ilçede acil bir suç soruşturması sırasında kaymakam veya kanunla yetkili kılınmış merciin yazılı emriyle gece vakti bir konutta arama yapılmıştır. Bu işlemin anayasal geçerliliğini koruyabilmesi için en geç kaç saat içinde hâkim onayına sunulması ve hâkimin en geç kaç saat içinde kararını açıklaması gerekir?", [
				"12 saat içinde sunulur – 24 saat içinde karar açıklanır",
				"24 saat içinde sunulur – 48 saat içinde karar açıklanır",
				"48 saat içinde sunulur – 72 saat içinde karar açıklanır",
				"24 saat içinde sunulur – 7 gün içinde karar açıklanır",
				"72 saat içinde sunulur – 48 saat içinde karar açıklanır"
			], 1, "Anayasa m.21 uyarınca yetkili merciin yazılı emri 24 saat içinde görevli hâkimin onayına sunulur ve hâkim kararını el koymadan itibaren 48 saat içinde açıklar; aksi halde el koyma kendiliğinden kalkar.", "1982 Anayasası m.21"),
			q2709(3, 18, "İleri", "Anayasa m.19/6 uyarınca “yakalandığı veya tutuklandığı, yakınına derhal bildirilir” güvencesi 2001 değişikliğinden önce hangi istisnayı içeriyordu ve 2001’de nasıl değiştirildi?", [
				"Soruşturmanın kapsam ve konusunun açığa çıkmasının kesin olarak gerektirdiği hallerde bildirim ertelenebiliyordu; 2001 değişikliği ile “derhal bildirilme” zorunluluğu mutlak hale getirildi.",
				"2001’den önce 10 gün ertelenebiliyordu; 2001’de 5 güne indirildi.",
				"2001’den önce hiç bildirim yapılmıyordu.",
				"2001’de yalnızca yabancılar için derhal bildirim kuralı getirildi.",
				"Bildirim yükümlülüğü 2017 değişikliği ile kaldırıldı."
			], 0, "2001 değişikliği öncesinde soruşturmanın kapsam ve konusunun açığa çıkmasının kesin olarak gerektirdiği durumlarda yakınlara haber verme ertelenebiliyordu; 2001’de bu istisna kaldırılarak yakalanan/tutuklananın yakınlarına derhal bildirilmesi kuralı mutlaklaştırıldı.", "1982 Anayasası m.19/6"),
			q2709(3, 19, "İleri", "Anayasa m.20/3 kapsamında kişisel verilerin işlenmesine ilişkin “kanunda öngörülen hallerde veya kişinin açık rızasıyla işlenebilir” kuralı dikkate alındığında, bir kaymakamlığın vatandaşlara ait özel nitelikli sağlık verilerini hiçbir kanuni düzenleme olmaksızın genelgeyle toplaması hangi anayasal ilkeye aykırıdır?", [
				"Sadece yerinden yönetim ilkesine",
				"Kişisel verilerin korunması hakkının kanunilik şartına (m.13 ve m.20/3)",
				"Yalnızca bütçede birlik ilkesine",
				"Siyasi partilerin mali denetimi ilkesine",
				"TBMM’nin tatil ve ara verme hükümlerine"
			], 1, "m.20/3 kişisel verilerin yalnızca kanunda öngörülen hallerde veya kişinin açık rızasıyla işlenebileceğini ve usul-esasların kanunla düzenleneceğini emreder; kanuni dayanak olmaksızın genelgeyle veri toplanması m.13 ve m.20/3’e aykırıdır.", "1982 Anayasası m.13, m.20/3"),
			q2709(3, 20, "İleri", "Anayasa m.19/7’de düzenlenen “tutukluların makul sürede yargılanma hakkı” ihlal edildiğinde, iç hukuk yolları tüketildikten sonra bireylerin başvurabileceği doğrudan anayasal hak arama mekanizması hangisidir?", [
				"Yüksek Seçim Kuruluna itiraz",
				"Anayasa Mahkemesine bireysel başvuru (m.148/3)",
				"Danıştay İdari Dava Daireleri Kuruluna temyiz",
				"Sayıştay Temyiz Kuruluna başvuru",
				"TBMM Dilekçe Komisyonuna kanun teklifi"
			], 1, "m.19/7 kapsamındaki makul sürede yargılanma ve kişi özgürlüğü güvencelerinin ihlali iddiaları olağan kanun yolları tüketildikten sonra Anayasa Mahkemesine bireysel başvuru (m.148/3) konusu yapılabilir.", "1982 Anayasası m.19/7, m.148/3")
		]
	},
	{
		id: "anayasa-2709-test-04",
		testNumber: 4,
		title: "Test 04 · Kişinin Hakları II (m.23–34)",
		articleRange: "m. 23–34",
		focusSummary: "Yerleşme-seyahat, din ve vicdan, düşünce-ifade, bilim-sanat, basın-yayın yasakları, düzeltme-cevap, dernek ve toplantı-gösteri yürüyüşü.",
		durationMinutes: 25,
		questions: [
			q2709(4, 1, "İleri", "Anayasa m.23 uyarınca yerleşme ve seyahat hürriyetine ilişkin aşağıdaki kurallardan hangisi yanlıştır?", [
				"Yerleşme hürriyeti; suç işlenmesini önlemek, sosyal ve ekonomik gelişmeyi sağlamak, sağlıklı ve düzenli kentleşmeyi gerçekleştirmek ve kamu mallarını korumak amaçlarıyla kanunla sınırlanabilir.",
				"Seyahat hürriyeti; suç soruşturma ve kovuşturması sebebiyle ve suç işlenmesini önlemek amaçlarıyla kanunla sınırlanabilir.",
				"Vatandaşın yurt dışına çıkma hürriyeti, ancak suç soruşturması veya kovuşturması sebebiyle hâkim kararına bağlı olarak sınırlanabilir.",
				"Vergi borcu bulunan her vatandaşın yurt dışına çıkışı doğrudan vergi dairesi müdürünün idari kararıyla süresiz yasaklanabilir.",
				"Vatandaş sınır dışı edilemez ve yurda girme hakkından yoksun bırakılamaz."
			], 3, "2010 Anayasa değişikliği ile m.23/5’ten vatandaşlık ödevleri/ekonomik nedenlerle yurt dışına çıkma sınırlaması kaldırılmış; vatandaşın yurt dışına çıkma hürriyetinin ancak suç soruşturması veya kovuşturması sebebiyle hâkim kararına bağlı olarak sınırlanabileceği kuralı getirilmiştir.", "1982 Anayasası m.23"),
			q2709(4, 2, "Orta", "Anayasa m.24 çerçevesinde “Din ve vicdan hürriyeti” hakkında aşağıdakilerden hangisi yanlıştır?", [
				"Herkes, vicdan, dini inanç ve kanaat hürriyetine sahiptir.",
				"14. madde hükümlerine aykırı olmamak şartıyla ibadet, dini ayin ve törenler serbesttir.",
				"Kimse ibadete, dini ayin ve törenlere katılmaya, dini inanç ve kanaatlerini açıklamaya zorlanamaz ve bunlardan dolayı kınanamaz, suçlanamaz.",
				"Din ve ahlak eğitim ve öğretimi Devletin gözetim ve denetimi altında yapılır; din kültürü ve ahlak öğretimi ilk ve ortaöğretim kurumlarında okutulan zorunlu dersler arasındadır.",
				"İsteğe bağlı din eğitimi ve öğretimi yetişkinlerin kendi iradesine değil münhasıran TBMM kararına bağlıdır."
			], 4, "Anayasa m.24/4’e göre zorunlu din kültürü ve ahlak öğretimi dışındaki din eğitim ve öğretimi ancak kişilerin kendi isteğine, küçüklerin de kanuni temsilcisinin talebine bağlıdır.", "1982 Anayasası m.24"),
			q2709(4, 3, "İleri", "Anayasa’nın 25. ve 26. maddeleri karşılaştırıldığında “Düşünce ve kanaat hürriyeti (m.25)” ile “Düşünceyi açıklama ve yayma hürriyeti (m.26)” arasındaki yapısal fark nedir?", [
				"m.25 yalnızca yazılı düşünceleri korur, m.26 sözlü ifadeyi kapsar.",
				"m.25 iç dünyaya ilişkin kanaat sahibi olmayı ve kanaatini açıklamaya zorlanamamayı koruduğundan özel sınırlama sebebi içermez; m.26 ise düşüncenin dışa vurulup yayılmasını düzenler ve m.26/2’de özel sınırlama sebepleri sayılır.",
				"m.26 yalnızca basın organlarına tanınmış bir haktır; bireyler m.26’dan yararlanamaz.",
				"m.25 olağan dönemlerde CBK ile sınırlandırılabilirken m.26 sınırlandırılamaz.",
				"Her iki maddede de önceden izin alma şartı Anayasa gereği öngörülmüştür."
			], 1, "m.25 içsel kanaat hürriyetini düzenler ve hiçbir özel sınırlama sebebi öngörmez; m.26 ise söz, yazı, resim veya başka yollarla düşüncelerin açıklanıp yayılmasını korur ve millî güvenlik, kamu düzeni gibi özel sınırlama sebeplerine yer verir.", "1982 Anayasası m.25, m.26"),
			q2709(4, 4, "İleri", "Anayasa m.26/2’de “Düşünceyi açıklama ve yayma hürriyeti” için sayılan sınırlama sebepleri arasında aşağıdakilerden hangisi bulunmaz?", [
				"Millî güvenlik, kamu düzeni ve kamu güvenliği",
				"Cumhuriyetin temel nitelikleri ve Devletin ülkesi ve milletiyle bölünmez bütünlüğünün korunması",
				"Suçların önlenmesi ve suçluların cezalandırılması",
				"Devlet sırrı olarak usulünce belirtilmiş bilgilerin açıklanmaması",
				"Resmi istatistiklerin akademik ortamda eleştirilmesinin önlenmesi"
			], 4, "m.26/2 sınırlama sebepleri arasında millî güvenlik, kamu düzeni, kamu güvenliği, Cumhuriyetin temel nitelikleri ve Devletin bölünmez bütünlüğü, suçların önlenmesi, suçluların cezalandırılması, Devlet sırrı, başkalarının şöhret veya hakları, özel ve aile hayatı, meslek sırrı ve yargılama görevinin gereğine uygun yürütülmesi yer alır.", "1982 Anayasası m.26/2"),
			q2709(4, 5, "Orta", "Anayasa m.26/3’te radyo, televizyon, sinema veya benzeri yollarla yapılan yayımların izin sistemine bağlanmasının mümkün görülmesiyle birlikte getirilen şart nedir?", [
				"Haber ve düşüncelerin yayım araçlarına ulaşmasını engellememek kaydıyla haber ve düşüncelerin yayımının önceden izne tabi kılınması",
				"İzin sisteminin yalnızca haber ve düşüncelerin yayımını engellemeyecek şekilde kanunla düzenlenebilmesi ve yayım faaliyetini engellememesi",
				"Her radyo yayınının yayından önce mülki amire onaylatılması",
				"Yalnızca yazılı basının izin sistemine tabi tutulması",
				"İzin sisteminin Cumhurbaşkanlığı Genelgesi ile kurulması"
			], 1, "m.26/3 uyarınca haber ve düşüncelerin yayım araçlarına ulaşmasını sağlayan bu araçların teknik/frekans düzenlemeleri izin sistemine bağlanabilir; ancak m.26/3 “haber ve düşüncelerin yayım araçlarının kullanılmasına ilişkin düzenleyici hükümler, bunların yayımını engellememek kaydıyla, düşünceyi açıklama ve yayma hürriyetinin sınırlanması sayılmaz” hükmünü öngörür.", "1982 Anayasası m.26/3"),
			q2709(4, 6, "Orta", "Anayasa m.27’de düzenlenen “Bilim ve sanat hürriyeti”nin yayma hakkı hangi anayasal sınıra tabi tutulmuştur?", [
				"Bilimsel yayınlar için Yükseköğretim Kurulundan ön onay alınması şartına",
				"Yayma hakkının Anayasa’nın 1., 2. ve 3. maddeleri hükümlerinin değiştirilmesini sağlamak amacıyla kullanılamamasına",
				"Yabancı dillerde yayımlanan eserlerin öncelikle sansür edilmesine",
				"Sadece devlet üniversiteleri öğretim üyelerinin bu haktan yararlanabilmesine",
				"Bilim ve sanat eserlerinin yayımında genel ahlak nedeniyle ön izin şartı aranmasına"
			], 1, "Anayasa m.27/2’ye göre yayma hakkı, Anayasa’nın 1., 2. ve 3. maddeleri hükümlerinin değiştirilmesini sağlamak amacıyla kullanılamaz.", "1982 Anayasası m.27"),
			q2709(4, 7, "İleri", "Anayasa m.28’de düzenlenen “Basın hürriyeti” ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Basın hürdür, sansür edilemez.",
				"Basımevi kurmak izin alma ve mali teminat yatırma şartına bağlanamaz.",
				"Devlet, basın ve haber alma hürriyetlerini sağlayacak tedbirleri alır.",
				"Süreli yayın çıkarabilmek için önceden mülki amirden ruhsat izni alınması anayasal zorunluluktur.",
				"Süreli yayınların geçici olarak kapatılması belirli ağır suçlar ve Anayasa’nın temel ilkelerine aykırılık nedeniyle mahkeme kararıyla (gecikmesinde sakınca bulunan hallerde kanunla yetkili merciin emriyle 24h/48h usulüyle) mümkündür."
			], 3, "Anayasa m.29 uyarınca süreli veya süresiz yayın önceden izin alma ve mali teminat yatırma şartına bağlanamaz; süreli yayın çıkarmak için kanunun gösterdiği bilgi ve belgelerin yetkili mercie verilmesi (bildirim sistemi) yeterlidir.", "1982 Anayasası m.28, m.29"),
			q2709(4, 8, "İleri", "Anayasa m.28 uyarınca basılmış eserlerin toplatılması ve dağıtımının önlenmesi rejimine ilişkin aşağıdaki kurallardan hangisi doğrudur?", [
				"Türkiye’de yayımlanan süreli veya süresiz yayınlar kanunun gösterdiği suçların soruşturma veya kovuşturmasına geçilmiş olması hallerinde yalnızca hâkim kararıyla; Devletin ülkesi ve milletiyle bölünmez bütünlüğünün, millî güvenliğin, kamu düzeninin, genel ahlâkın korunması ve suçların önlenmesi bakımından gecikmesinde sakınca bulunan hallerde de kanunun açıkça yetkili kıldığı merciin emriyle toplatılabilir.",
				"Mülki idare amirleri herhangi bir yargı denetimine tabi olmadan dilediği gazeteyi 30 gün toplatabilir.",
				"Toplatma kararı veren yetkili merciin emri 7 gün içinde savcı onayına sunulur.",
				"Basımevi ve eklentileri suç aleti olduğu gerekçesiyle hâkim kararıyla da olsa hiçbir durumda zapt veya müsadere edilebilir.",
				"Süreli yayınlar yargılama sonucu beklemeden idari kararla temelli kapatılabilir."
			], 0, "Anayasa m.28/5–6 uyarınca toplatma kural olarak hâkim kararıyla, gecikmesinde sakınca bulunan hallerde kanunla yetkili merciin emriyle yapılır; bu emir en geç 24 saat içinde hâkime bildirilir ve hâkim en geç 48 saat içinde onaylamazsa hükümsüz sayılır. Ayrıca m.30 gereği basımevi ve eklentileri suç aleti olduğu gerekçesiyle zapt ve müsadere edilemez ve işletilmekten alıkonulamaz.", "1982 Anayasası m.28, m.30"),
			q2709(4, 9, "İleri", "Anayasa m.30’da yer alan “Basın araçlarının korunması” hükmü 2004 yılında nasıl değiştirilmiştir?", [
				"2004’te yalnızca devlet matbaalarının zapt edilemeyeceği kuralı getirilmiştir.",
				"2004 değişikliği ile “Devletin ülkesi ve milletiyle bölünmez bütünlüğüne, temel ilkelere ve millî güvenliğe aykırı eylemlerden mahkûm olma” istisnası kaldırılarak basımevi ve eklentilerinin ile basın araçlarının suç aleti olduğu gerekçesiyle zapt/müsadere edilemeyeceği ve işletilmekten alıkonulamayacağı mutlak hale getirilmiştir.",
				"2004’te süreli yayınların tamamen kapatılması kolaylaştırılmıştır.",
				"Basın araçlarının dokunulmazlığı 2004’te yürürlükten kaldırılmıştır.",
				"Sadece internet haber siteleri m.30 kapsamına alınmıştır."
			], 1, "2004 tarihli 5170 sayılı Kanunla m.30’daki istisna kaldırılmış; kanuna uygun şekilde basın işletmesi olarak kurulan basımevi ve eklentileri ile basın araçlarının suç aleti olduğu gerekçesiyle zapt ve müsadere edilemeyeceği ve işletilmekten alıkonulamayacağı mutlak güvenceye bağlanmıştır.", "1982 Anayasası m.30"),
			q2709(4, 10, "Orta", "Anayasa m.31 uyarınca “Kamu tüzel kişilerinin elindeki basın dışı kitle haberleşme araçlarından yararlanma hakkı” hangi ilkeye tabidir?", [
				"Sadece iktidar partisinin yayınlarına öncelik verilmesi",
				"Radyo, televizyon ve benzeri yollarla yapılan yayınlarda tarafsızlık esası ve haber, düşünce, kanaatlerin serbestçe yayılmasını sağlayacak tedbirlerin kanunla düzenlenmesi",
				"Seçim dönemlerinde yayınların tamamen durdurulması",
				"Siyasi partilerin yararlanma usullerinin İçişleri Bakanlığı genelgesiyle belirlenmesi",
				"Ücretsiz yayın hakkının yalnızca belediye başkanlarına tanınması"
			], 1, "m.31/2 uyarınca kanun, millî güvenlik, kamu düzeni, genel ahlâk ve genel sağlığın korunması sebepleri dışında halkın bu araçlarla haber almasını, düşünce ve kanaatlere ulaşmasını ve kamuoyunun serbestçe oluşmasını engelleyici kayıtlar koyamaz.", "1982 Anayasası m.31"),
			q2709(4, 11, "Orta", "Anayasa m.32’de düzenlenen “Düzeltme ve cevap hakkı” ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Düzeltme ve cevap hakkı, ancak kişilerin haysiyet ve şereflerine dokunulması veya kendileriyle ilgili gerçeğe aykırı yayınlar yapılması hallerinde tanınır ve kanunla düzenlenir.",
				"Düzeltme ve cevap yayımlanmazsa, yayımlanıp yayımlanmamasına hâkim tarafından ilgilinin müracaat tarihinden itibaren en geç yedi gün içinde karar verilir.",
				"Düzeltme ve cevap hakkı yalnızca yazılı gazeteler için geçerlidir; görsel ve işitsel yayınlar bu kapsama girmez.",
				"Hâkim kararının kanun yollarına ilişkin usulü kanunla düzenlenir.",
				"Bu hak bireyin şeref ve itibarının basın özgürlüğü karşısında korunmasını sağlar."
			], 2, "m.32’deki düzeltme ve cevap hakkı genel olup yalnızca yazılı basını değil kanunla düzenlenen tüm süreli/görsel-işitsel yayınları kapsar; yayımlanmaması halinde hâkim müracaattan itibaren en geç 7 gün içinde karar verir.", "1982 Anayasası m.32"),
			q2709(4, 12, "İleri", "Anayasa m.33’te düzenlenen “Dernek kurma hürriyeti” ile ilgili aşağıdaki ifadelerden hangisi doğrudur?", [
				"Dernek kurabilmek için önceden mülki idare amirinden izin alınması anayasal şarttır.",
				"Herkes, önceden izin almaksızın dernek kurma ve bunlara üye olma ya da üyelikten çıkma hürriyetine sahiptir.",
				"Dernekler yalnızca Anayasa Mahkemesi kararıyla kapatılabilir; başka hiçbir mahkeme kapatma kararı veremez.",
				"Silahlı Kuvvetler ve kolluk kuvvetleri mensuplarına dernek kurma bakımından hiçbir kanuni sınırlama getirilemez.",
				"Bir kimse derneğe üye olmaya kanunla zorlanabilir."
			], 1, "m.33 uyarınca herkes önceden izin almaksızın dernek kurabilir, üye olabilir veya üyelikten çıkabilir; kimse üye olmaya veya üye kalmaya zorlanamaz. Dernekler kanunun öngördüğü hallerde hâkim kararıyla kapatılabilir veya faaliyetten alıkonulabilir (gecikmesinde sakınca bulunan hallerde kanunla yetkili merciin emri 24h/48h kuralıyla uygulanır).", "1982 Anayasası m.33"),
			q2709(4, 13, "İleri", "Anayasa m.33/5 uyarınca gecikmesinde sakınca bulunan hallerde derneklerin faaliyetten alıkonulması hakkında kanunla yetkilendirilen merciin kararı ile m.34/2’deki toplantı ve gösteri yürüyüşlerinin yasaklanması arasındaki önemli anayasal fark aşağıdakilerden hangisidir?", [
				"Derneklerin faaliyetten alıkonulmasında yetkili merciin kararı 24 saat içinde görevli hâkim onayına sunulur ve hâkim 48 saatte kararını açıklar; toplantı ve gösteri yürüyüşleri ise önceden izin almaksızın yapılır ve m.34’te 24h/48h hâkim onayı prosedürü değil, kanunla belirtilen hallerde yetkili merciin yasaklama/erteleme yetkisi (idari yargı denetimine tabi olarak) öngörülür.",
				"Dernek kapatma yetkisi tamamen kaymakamlıktadır, hâkim onayı aranmaz.",
				"Toplantı ve gösteri yürüyüşü düzenlemek için her zaman 15 gün önceden izin belgesi almak zorunludur.",
				"Dernekler yalnızca Cumhurbaşkanı onayı ile faaliyetten alıkonulabilir.",
				"Toplantı ve gösteri yürüyüşü hakkı yalnızca siyasi partilere tanınmıştır."
			], 0, "m.33/5 derneklerin faaliyetten alıkonulması kararının 24 saat içinde hâkim onayına sunulup 48 saat içinde hâkimce karara bağlanmasını şart koşar. m.34 ise toplantı ve gösteri yürüyüşlerinin önceden izin almadan düzenleneceğini, sınırlama ve erteleme/yasaklama usullerinin kanunla (2911 sayılı Kanun) düzenleneceğini hükme bağlar.", "1982 Anayasası m.33/5, m.34"),
			q2709(4, 14, "Orta", "Anayasa m.34’te düzenlenen “Toplantı ve gösteri yürüyüşü düzenleme hakkı” için öngörülen temel nitelik aşağıdakilerden hangisidir?", [
				"Silahsız ve saldırısız olması koşuluyla herkesin önceden izin almadan düzenleyebilmesi",
				"Yalnızca kapalı mekanlarda izin alınmadan, açık alanda her zaman izin alınarak yapılabilmesi",
				"Sadece Türk vatandaşlarının katılabilmesi",
				"Belediye meclisinin ön onayına bağlı olması",
				"Çalışma saatleri dışında düzenlenmesinin yasak olması"
			], 0, "Anayasa m.34/1 uyarınca herkes, önceden izin almadan, silahsız ve saldırısız toplantı ve gösteri yürüyüşü düzenleme hakkına sahiptir.", "1982 Anayasası m.34/1"),
			q2709(4, 15, "İleri", "Anayasa m.34/2’de “Toplantı ve gösteri yürüyüşü düzenleme hakkı”nın sınırlanabileceği meşru sebepler arasında aşağıdakilerden hangisi yer almaz?", [
				"Millî güvenlik ve kamu düzeni",
				"Suç işlenmesinin önlenmesi",
				"Genel sağlığın ve genel ahlâkın korunması",
				"Başkalarının hak ve özgürlüklerinin korunması",
				"Trafik akışını veya yerel idari programları kolaylaştırmak adına genel ve süresiz yasaklama getirilmesi"
			], 4, "m.34/2 sınırlama sebeplerini millî güvenlik, kamu düzeni, suç işlenmesinin önlenmesi, genel sağlığın ve genel ahlâkın veya başkalarının hak ve özgürlüklerinin korunması olarak sayar; hak özüne dokunan genel ve süresiz yasaklama m.13 ve m.34’e aykırıdır.", "1982 Anayasası m.13, m.34"),
			q2709(4, 16, "İleri", "Anayasa m.33/6 ve m.33/7 birlikte incelendiğinde, dernek kurma hürriyetiyle ilgili vakıflar ve Silahlı Kuvvetler/kolluk kuvvetleri mensupları bakımından hangi hüküm doğrudur?", [
				"m.33 hükümleri vakıflar hakkında uygulanmaz.",
				"m.33 hükümleri vakıflar hakkında da uygulanır; Silahlı Kuvvetler ve kolluk kuvvetleri mensuplarına ve görevlerinin gerektirdiği ölçüde Devlet memurlarına kanunla sınırlamalar getirilebilir.",
				"Devlet memurlarının hiçbir derneğe üye olamayacağı Anayasa’da mutlak biçimde yazılmıştır.",
				"Vakıflar yalnızca Cumhurbaşkanlığı Kararnamesiyle kurulabilir.",
				"Dernek yöneticileri mahkeme kararı olmaksızın süresiz görevden alınabilir."
			], 1, "m.33/6 Silahlı Kuvvetler, kolluk kuvvetleri mensupları ve görevlerinin gerektirdiği ölçüde Devlet memurlarına kanunla sınırlamalar getirilebileceğini; m.33/7 ise bu madde hükümlerinin vakıflar hakkında da uygulanacağını belirtir.", "1982 Anayasası m.33/6–7"),
			q2709(4, 17, "İleri", "Anayasa m.28’de süreli yayınların “yayımının durdurulması” (geçici kapatma) hangi koşulda mümkündür?", [
				"Valilik veya Kaymakamlık emriyle 15 gün süreyle",
				"Devletin ülkesi ve milletiyle bölünmez bütünlüğüne, Cumhuriyetin temel ilkelerine, millî güvenliğe ve genel ahlâka aykırı yayınlardan mahkûmiyet halinde mahkeme kararıyla (bir aydan üç aya kadar değil, kanunun gösterdiği sürelerde; veya suçun işlenmesini önlemek amacıyla tedbiren)",
				"Basın İlan Kurumunun idari kurul kararıyla",
				"Sadece TBMM’nin salt çoğunluk kararıyla",
				"Cumhurbaşkanlığı İletişim Başkanlığının bildirimiyle"
			], 1, "m.28/8 uyarınca Türkiye’de yayımlanan süreli yayınlar, Devletin ülkesi ve milletiyle bölünmez bütünlüğüne, Cumhuriyetin temel ilkelerine, millî güvenliğe ve genel ahlâka aykırı yayınlardan mahkûm olma halinde, mahkeme kararıyla geçici olarak kapatılabilir (ve kapatılan yayının devamı niteliğindeki yayın yasaktır).", "1982 Anayasası m.28/8"),
			q2709(4, 18, "Orta", "Anayasa m.24/5 uyarınca din veya din duygularının ya da dince kutsal sayılan şeylerin siyasi veya kişisel çıkar yahut nüfuz sağlamak amacıyla her ne suretle olursa olsun istismar edilmesi yasağı hangi temel ilkenin doğrudan koruyucu hükmüdür?", [
				"Sosyal devlet ilkesinin",
				"Laiklik ilkesinin",
				"Yerinden yönetim ilkesinin",
				"Bütçede genellik ilkesinin",
				"Kanunların geriye yürümezliği ilkesinin"
			], 1, "m.24/5, Devletin sosyal, ekonomik, siyasi veya hukuki temel düzenini kısmen de olsa din kurallarına dayandırma veya din duygularını siyasi/kişisel çıkar amacıyla istismar etme yasağını koyarak m.2’deki laiklik ilkesini somutlaştırır.", "1982 Anayasası m.2, m.24/5"),
			q2709(4, 19, "İleri", "Anayasa m.26/2’de yer alan “resmî dil dışındaki dillerde düşünce açıklanmasını yasaklayan” fıkra hangi Anayasa değişikliği ile kaldırılmıştır?", [
				"1995 değişikliği",
				"2001 değişikliği (4709 sayılı Kanun)",
				"2010 değişikliği",
				"2017 değişikliği",
				"Hâlen Anayasa metninde yürürlüktedir."
			], 1, "2001 tarihli 4709 sayılı Kanunla m.26’daki “kanunla yasaklanmış olan herhangi bir dilde düşünce açıklanamaz” hükmü ile m.28’deki benzer yasaklama kaldırılmıştır.", "1982 Anayasası m.26, m.28"),
			q2709(4, 20, "İleri", "Anayasa m.34’te 2001 değişikliği sonrasında açık alan toplantı ve gösteri yürüyüşlerinde mülki idare amirlerinin (örneğin Kaymakam veya Valinin) yer ve güzergâh belirleme ya da erteleme/yasaklama yetkisinin anayasal sınırı aşağıdakilerden hangisidir?", [
				"İdare, kanuni sebep bulunmasa bile trafiği bahane ederek her gösteriyi mutlak biçimde yasaklayabilir.",
				"Yetkili merciin kısıtlama, erteleme veya yasaklama kararı 2911 sayılı Kanundaki m.34/2 sebeplerinden birine dayanmalı, somut tehlike ortaya konulmalı ve hakkın özünü zedeleyecek ölçüde orantısız olmamalıdır.",
				"Açık alan gösterilerinin tamamı 1 ay önceden İçişleri Bakanlığı iznine tabidir.",
				"Mülki amir yalnızca siyasi partilerin toplantılarını yasaklayabilir, sendikalarınkini yasaklayamaz.",
				"Yasaklama kararlarına karşı idari yargı yolu kapalıdır."
			], 1, "m.13, m.34 ve m.125 bütünlüğünde mülki idare amirleri 2911 sayılı Kanun çerçevesinde yalnızca m.34/2 sebeplerine dayalı, somut gerekçeli, ölçülü ve idari yargı denetimine tabi işlemler tesis edebilir.", "1982 Anayasası m.13, m.34, m.125")
		]
	},
	{
		id: "anayasa-2709-test-05",
		testNumber: 5,
		title: "Test 05 · Kişinin Hakları III (m.35–40)",
		articleRange: "m. 35–40",
		focusSummary: "Mülkiyet hakkı, hak arama hürriyeti, kanuni hâkim güvencesi, ispat hakkı, suç ve cezalara ilişkin ilkeler ve temel hakların korunması.",
		durationMinutes: 25,
		questions: [
			q2709(5, 1, "İleri", "Anayasa m.35’te düzenlenen “Mülkiyet hakkı” ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Herkes, mülkiyet ve miras haklarına sahiptir.",
				"Bu haklar, ancak kamu yararı amacıyla, kanunla sınırlanabilir.",
				"Mülkiyet hakkının kullanılması toplum yararına aykırı olamaz.",
				"Mülkiyet hakkı m.15 uyarınca savaş ve olağanüstü hallerde dahi sınırlandırılamayan çekirdek haklar arasında yer alır.",
				"Mülkiyet hakkına yönelik kamulaştırma veya devletleştirme müdahalelerinde gerçek karşılığın ödenmesi anayasal esastır."
			], 3, "Mülkiyet hakkı (m.35) kamu yararı amacıyla kanunla sınırlanabilir ve m.15/2’deki dokunulamaz çekirdek haklar kataloğunda yer almaz.", "1982 Anayasası m.15/2, m.35, m.46"),
			q2709(5, 2, "Orta", "2001 Anayasa değişikliği ile Anayasa m.36’ya (Hak arama hürriyeti) eklenen temel güvence aşağıdakilerden hangisidir?", [
				"Ücretsiz avukat yardımının tüm davalarda anayasal zorunluluk olması",
				"“Adil yargılanma” hakkı ibaresinin metne eklenmesi",
				"İdari yargı davalarının yalnızca Danıştayda açılması",
				"Yargılama harçlarının tamamen kaldırılması",
				"Savunma hakkının yalnızca ceza davalarıyla sınırlandırılması"
			], 1, "2001 tarihli 4709 sayılı Kanunla m.36/1’e “adil yargılanma” hakkı ibaresi eklenerek herkesin meşru vasıta ve yollardan faydalanmak suretiyle yargı mercileri önünde davacı veya davalı olarak iddia ve savunma ile adil yargılanma hakkına sahip olduğu güvenceye bağlanmıştır.", "1982 Anayasası m.36"),
			q2709(5, 3, "İleri", "Anayasa m.36/2 uyarınca “Hiçbir mahkeme, görev ve yetkisi içindeki davaya bakmaktan kaçınamaz” kuralının (ihkak-ı hak yasağı / adalet dağıtmaktan kaçınma yasağı) temel anlamı nedir?", [
				"Mahkemelerin görevsizlik veya yetkisizlik kararı veremeyeceği",
				"Mahkemelerin kanunda boşluk bulunması veya siyasi hassasiyet gerekçesiyle görev ve yetkisi dahilindeki bir davayı karara bağlamaktan imtina edemeyeceği",
				"Bütün mahkemelerin her konuda ilk derece mahkemesi olarak karar vermesi gerektiği",
				"Hakimlerin tarafların talebi olmaksızın resen her uyuşmazlığa el koyabileceği",
				"Yargılama gideri ödenmese dahi mahkemenin keşif yapmak zorunda olduğu"
			], 1, "m.36/2 görev ve yetkisi içindeki davada mahkemenin hukuku uygulayarak uyuşmazlığı sonuçlandırma zorunluluğunu ifade eder; usul kuralları uyarınca görevsizlik/yetkisizlik kararı verilmesi bu yasağa aykırı değildir.", "1982 Anayasası m.36/2"),
			q2709(5, 4, "İleri", "Anayasa m.37’de düzenlenen “Kanuni hâkim güvencesi” (tabii/doğal hâkim ilkesi) neyi yasaklar?", [
				"Suçun işlenmesinden veya uyuşmazlığın doğmasından önce kanunla kurulmuş mahkemelerin yargılama yapmasını",
				"Kişinin, kanunen tabi olduğu mahkemeden başka bir merci önüne çıkarılmasını ve bir kimseyi kanunen tabi olduğu mahkemeden başka bir merci önüne çıkarma sonucunu doğuran yargı yetkisine sahip olağanüstü merciler kurulmasını",
				"İhtisas mahkemelerinin (örneğin ticaret veya iş mahkemelerinin) olaydan önce kanunla kurulmasını",
				"Yargıtay veya Danıştayda yeni daireler açılmasını",
				"Hâkimlerin HSK tarafından kanuni usullere göre naklen atanmasını"
			], 1, "m.37 kimsenin kanunen tabi olduğu mahkemeden başka bir merci önüne çıkarılamayacağını ve olaydan sonra kişiye veya olaya özgü olağanüstü yargı mercileri kurulamayacağını güvence altına alır.", "1982 Anayasası m.37"),
			q2709(5, 5, "İleri", "Anayasa m.38’de düzenlenen “Suç ve cezalara ilişkin esaslar” arasında aşağıdakilerden hangisi yanlış ifade edilmiştir?", [
				"Kimse, işlendiği zaman yürürlükte bulunan kanunun suç saymadığı bir fiilden dolayı cezalandırılamaz.",
				"Kimseye suçu işlediği zaman kanunda o suç için konulmuş olan cezadan daha ağır bir ceza verilemez.",
				"Ceza ve ceza yerine geçen güvenlik tedbirleri ancak kanunla veya olağan Cumhurbaşkanlığı Kararnamesiyle konulur.",
				"Suçluluğu hükmen sabit oluncaya kadar kimse suçlu sayılamaz.",
				"Hiç kimse kendisini ve kanunda gösterilen yakınlarını suçlayan bir beyanda bulunmaya veya bu yolda delil göstermeye zorlanamaz."
			], 2, "m.38/3’e göre ceza ve ceza yerine geçen güvenlik tedbirleri “ancak kanunla” konulur; olağan CBK ile suç veya ceza ihdas edilemez.", "1982 Anayasası m.38/3, m.104/17"),
			q2709(5, 6, "İleri", "Anayasa m.38’de 2001 ve 2004 değişiklikleriyle birlikte değerlendirildiğinde aşağıdaki yaptırımlardan hangisi Anayasa tarafından tamamen veya kural olarak yasaklanmıştır?", [
				"Adli para cezası ve hapis cezası",
				"Ölüm cezası ve genel müsadere cezası",
				"Belirli hakları kullanmaktan yoksun bırakma güvenlik tedbiri",
				"Suçta kullanılan eşyanın özel müsaderesi",
				"İdari para cezası"
			], 1, "2004 değişikliği ile ölüm cezası Anayasa’dan tamamen çıkarılmış (m.38/10: “Ölüm cezası ve genel müsadere cezası verilemez”); genel müsadere de yasaktır.", "1982 Anayasası m.38/10"),
			q2709(5, 7, "İleri", "Anayasa m.38/6’da yer alan “Kanuna aykırı olarak elde edilmiş bulgular, delil olarak kabul edilemez” hükmü (2001 değişikliği) ceza ve idare hukuku bakımından hangi ilkeyi anayasal düzeyde güvence altına alır?", [
				"Vicdani delil serbestisi",
				"Hukuka aykırı delillerin değerlendirilmesi yasağı (zehirli ağacın meyvesi doktrini)",
				"Özel hukukta sözleşme serbestisi",
				"İdarenin tek yanlı icrailik yetkisi",
				"Zaman bakımından lehe kanunun uygulanması"
			], 1, "2001 değişikliğiyle eklenen m.38/6 uyarınca kanuna aykırı olarak elde edilmiş bulgular (ör. usulsüz dinleme veya hukuka aykırı aramayla elde edilenler) delil olarak kabul edilemez.", "1982 Anayasası m.38/6"),
			q2709(5, 8, "Orta", "Anayasa m.38/7 uyarınca “Ceza sorumluluğu şahsidir” ilkesinin sonucu aşağıdakilerden hangisidir?", [
				"Tüzel kişilere hiçbir idari para cezası uygulanamaması",
				"Kimsenin başkasının işlediği suçtan dolayı ceza sorumluluğu taşımaması ve bizzat fail veya şerik olmadıkça cezalandırılamaması",
				"Mirasçıların murisin adli para cezasını ödemekle yükümlü tutulması",
				"Aile üyelerinin vergi borçlarından müştereken sorumlu olması",
				"Örgüt suçlarında tüm üyelerin sadece yöneticinin cezasını çekmesi"
			], 1, "Cezaların şahsiliği ilkesi gereğince bir kimse yalnızca kendi kusurlu fiilinden dolayı cezalandırılabilir; başkalarının fiillerinden dolayı ceza sorumluluğu yüklenemez.", "1982 Anayasası m.38/7"),
			q2709(5, 9, "Orta", "Anayasa m.38/8’de yer alan “Hiç kimse, yalnızca sözleşmeden doğan bir yükümlülüğü yerine getirememesinden dolayı özgürlüğünden alıkonulamaz” hükmü hangi Anayasa değişikliğiyle eklenmiştir?", [
				"1987 değişikliği",
				"1995 değişikliği",
				"2001 değişikliği",
				"2010 değişikliği",
				"2017 değişikliği"
			], 2, "Sözleşmeden doğan borç nedeniyle hürriyetten yoksun bırakma yasağı 2001 tarihli 4709 sayılı Kanunla m.38’e eklenmiştir (AİHS Ek 4 No’lu Protokol m.1 çizgisinde).", "1982 Anayasası m.38/8"),
			q2709(5, 10, "İleri", "Anayasa m.38/11 uyarınca “İdare, kişi hürriyetinin kısıtlanması sonucunu doğuran bir müeyyide uygulayamaz” kuralının Anayasa’da açıkça belirtilen istisnası hangi kurumun iç düzeniyle ilgilidir?", [
				"Yükseköğretim kurumlarının disiplin kuralları",
				"Silahlı Kuvvetlerin iç düzeni bakımından kanunla istisnalar getirilebilmesi",
				"Belediye encümenlerinin zabıta kararları",
				"Vergi dairelerinin haciz işlemleri",
				"Meslek odalarının disiplin kurulları"
			], 1, "Anayasa m.38/11: “İdare, kişi hürriyetinin kısıtlanması sonucunu doğuran bir müeyyide uygulayamaz. Silâhlı Kuvvetlerin iç düzeni bakımından bu hükme kanunla istisnalar getirilebilir.”", "1982 Anayasası m.38/11"),
			q2709(5, 11, "İleri", "2004 Anayasa değişikliği sonrasında m.38’in son fıkrasında düzenlenen “vatandaşın suç sebebiyle yabancı bir ülkeye geri verilmesi” (iade) konusunda doğru hüküm hangisidir?", [
				"Vatandaş hiçbir uluslararası anlaşma veya statü kapsamında geri verilemez.",
				"Uluslararası Ceza Divanına taraf olmanın gerektirdiği yükümlülükler hariç olmak üzere, vatandaş, suç sebebiyle yabancı bir ülkeye verilemez.",
				"Cumhurbaşkanı kararıyla her suç için vatandaş yabancı devlete iade edilebilir.",
				"Sadece siyasi suçlarda vatandaş iadesi mümkündür.",
				"Çifte vatandaşlığı olanlar her zaman yabancı ülkeye verilebilir."
			], 1, "m.38/son fıkra (2004 değişikliği): “Uluslararası Ceza Divanına taraf olmanın gerektirdiği yükümlülükler hariç olmak üzere, vatandaş, suç sebebiyle yabancı bir ülkeye verilemez.”", "1982 Anayasası m.38/12"),
			q2709(5, 12, "Orta", "Anayasa m.39’da düzenlenen “İspat hakkı” hangi tür ceza davalarında sanığa tanınan anayasal bir güvencedir?", [
				"Her türlü alacak ve tazminat davasında",
				"Kamu görev ve hizmetinde bulunanlara karşı, bu görev ve hizmetin yerine getirilmesiyle ilgili olarak yapılan isnatlardan dolayı açılan hakaret davalarında",
				"Yalnızca devlet sırrına ilişkin davalarda",
				"Sadece basın dışındaki aile içi uyuşmazlıklarda",
				"Gümrük kaçakçılığı davalarında"
			], 1, "Anayasa m.39 kamu görev ve hizmetinde bulunanlara karşı, bu görev ve hizmetin yerine getirilmesiyle ilgili olarak yapılan isnatlardan dolayı açılan hakaret davalarında sanığın, isnadın doğruluğunu ispat hakkına sahip olduğunu (diğer hallerde ise isnat edilen fiilin doğru olup olmadığının anlaşılmasında kamu yararı bulunmasına veya şikâyetçinin ispata razı olmasına bağlı olduğunu) hükme bağlar.", "1982 Anayasası m.39"),
			q2709(5, 13, "İleri", "Anayasa m.40’ta yer alan “Temel hak ve hürriyetlerin korunması” başlıklı maddeye göre Devletin bireylere karşı temel yükümlülükleri arasında aşağıdakilerden hangisi yer almaz?", [
				"Anayasa ile tanınmış hak ve hürriyetleri ihlal edilen herkesin yetkili makama geciktirilmeden başvurma imkânının sağlanmasını isteme hakkı",
				"Devletin, işlemlerinde ilgili kişilerin hangi kanun yolları ve mercilere başvuracağını ve sürelerini belirtmek zorunda olması (2001 değişikliği)",
				"Kişinin, resmi görevliler tarafından vaki haksız işlemler sonucu uğradığı zararın, kanuna göre, Devletçe tazmin edilmesi ve Devletin sorumlu ilgili görevliye rücu hakkının saklı olması",
				"İdari işlemlerde başvuru yollarının gösterilmemiş olması halinde dahi vatandaşın dava süresinin kesinlikle kısaltılarak 3 güne düşürülmesi",
				"m.40/2’deki kanun yolu ve süre bildirme yükümlülüğünün hukuki güvenlik ilkesini somutlaştırması"
			], 3, "m.40/2 uyarınca Devlet, işlemlerinde ilgili kişilerin hangi kanun yolları ve mercilere başvuracağını ve sürelerini belirtmek zorundadır. Bunun gösterilmemesi aleyhe süre kısaltması doğurmaz; aksine Anayasa ve İYUK yargılamasında hak arama hürriyeti lehine yorumlanır.", "1982 Anayasası m.40"),
			q2709(5, 14, "İleri", "Anayasa m.40/3 uyarınca resmi görevlilerin haksız işlemleri nedeniyle Devletin ödediği tazminatla ilgili aşağıdaki ifadelerden hangisi doğrudur?", [
				"Devlet ödediği tazminatı hiçbir zaman ilgili kamu görevlisine rücu edemez.",
				"Devletin sorumlu olan ilgili görevliye rücu hakkı saklıdır.",
				"Vatandaş doğrudan görevliye karşı dava açmak zorundadır; Devlet aleyhine tazminat davası açılamaz.",
				"Tazminat yalnızca görevlinin kasten suç işlemesi halinde doğar; ağır ihmalde tazminat ödenmez.",
				"Bu hüküm yalnızca hâkimler için geçerlidir; mülki idare amirlerini kapsamaz."
			], 1, "m.40/3: “Kişinin, resmî görevliler tarafından vaki haksız işlemler sonucu uğradığı zarar da, kanuna göre, Devletçe tazmin edilir. Devletin sorumlu olan ilgili görevliye rücu hakkı saklıdır.”", "1982 Anayasası m.40/3, m.129/5"),
			q2709(5, 15, "İleri", "Anayasa m.38/1 ve m.38/2 uyarınca lehe ceza kanununun geçmişe uygulanması kuralı nasıl anlaşılmalıdır?", [
				"Ceza kanunları her zaman geçmişe yürür.",
				"Aleyhe ceza kanunları geçmişe yürümez; buna karşılık fiilin işlenmesinden sonra yürürlüğe giren lehe ceza kanunu geçmişe etkili olarak uygulanır.",
				"Lehe kanun yalnızca kesinleşmemiş davalarda uygulanır, kesinleşmiş hükümlerde dikkate alınmaz.",
				"İdari yaptırımlar bakımından lehe kanun ilkesi hiçbir zaman uygulanamaz.",
				"Aleyhe ceza kanunları Cumhurbaşkanı kararıyla geçmişe yürütülebilir."
			], 1, "Suçta ve cezada kanunilik ilkesi gereği aleyhe kanun geçmişe yürümez (m.38/1–2); ceza hukuku genel ilkesi olarak lehe kanun geçmişe yürür.", "1982 Anayasası m.38/1–2"),
			q2709(5, 16, "Orta", "Anayasa m.38/5 uyarınca “Hiç kimse kendisini ve kanunda gösterilen yakınlarını suçlayan bir beyanda bulunmaya veya bu yolda delil göstermeye zorlanamaz” kuralı hangi hukuki ilkeyi ifade eder?", [
				"Doğal hâkim ilkesi",
				"Nemo tenetur (kendi aleyhine tanıklık yapmama / susma) hakkı",
				"Cezaların belirliliği ilkesi",
				"Çifte yargılama yasağı",
				"Masumiyet karinesi"
			], 1, "m.38/5 kişinin kendisini veya yakınlarını suçlayıcı beyan ve delil vermeye zorlanamaması (susma ve kendi aleyhine delil vermeme hakkı / nemo tenetur se ipsum accusare) güvencesidir.", "1982 Anayasası m.38/5"),
			q2709(5, 17, "İleri", "Anayasa m.35 ve Anayasa Mahkemesi içtihatlarına göre aşağıdakilerden hangisi “mülkiyet hakkı” kapsamında korunan ekonomik değerler arasında yer almaz?", [
				"Taşınır ve taşınmaz mallar üzerindeki ayni haklar",
				"Kanuni şartları gerçekleşmiş alacak hakları ve fikri-sınai mülkiyet hakları",
				"Ruhsatlı ticari işletmeden doğan ekonomik değerler",
				"Hukuken henüz doğmamış ve yalnızca gelecekte elde edileceği umulan soyut beklentiler",
				"Sosyal güvenlik kapsamında prim ödemeye bağlı doğmuş kesinleşmiş emeklilik hakları"
			], 3, "AYM’ye göre m.35 mevcut mal varlığı değerlerini ve meşru beklentileri (hukuki dayanağı olan kesinleşebilir hakları) korur; hukuki zemini olmayan salt soyut/varsayımsal gelecek beklentileri mülkiyet hakkı kapsamında görülmez.", "1982 Anayasası m.35"),
			q2709(5, 18, "İleri", "2001 Anayasa değişikliği ile m.38/9’a eklenen “Savaş, çok yakın savaş tehdidi ve terör suçları halleri dışında ölüm cezası verilemez” ibaresi hangi tarihteki Anayasa değişikliği ile tamamen kaldırılarak ölüm cezası mutlak surette yasaklanmıştır?", [
				"2002 değişikliği",
				"2004 değişikliği (5170 sayılı Kanun)",
				"2007 değişikliği",
				"2010 değişikliği",
				"2017 değişikliği"
			], 1, "2004 tarihli 5170 sayılı Kanunla m.38’deki savaş/terör istisnaları çıkarılmış ve “Ölüm cezası ve genel müsadere cezası verilemez” hükmü mutlak hale getirilmiştir (ayrıca m.15, m.17 ve m.87’deki ilgili ibareler temizlenmiştir).", "1982 Anayasası m.38/10"),
			q2709(5, 19, "Orta", "Anayasa m.36/1’de güvence altına alınan “adil yargılanma hakkı” kapsamında aşağıdaki unsurlardan hangisi yer almaz?", [
				"Bağımsız ve tarafsız mahkeme önünde yargılanma",
				"Makul sürede yargılanma",
				"Aleni yargılama ve gerekçeli karar hakkı",
				"Silahların eşitliği ve çelişmeli yargılama",
				"Her davada sanık lehine mutlaka üç dereceli temyiz yolunun bulunması"
			], 4, "Adil yargılanma hakkı bağımsız-tarafsız mahkeme, makul süre, aleniyet, silahların eşitliği ve gerekçeli kararı içerir; ancak her uyuşmazlıkta mutlaka üç dereceli (ilk derece + istinaf + temyiz) yargı yolu anayasal bir zorunluluk değildir.", "1982 Anayasası m.36, m.141"),
			q2709(5, 20, "İleri", "Bir ilçe idaresi tarafından vatandaşa tebliğ edilen idari para cezası kararında hangi yargı merciine kaç gün içinde başvurulacağının yazılmamış olması 1982 Anayasası’nın hangi maddesine doğrudan aykırılık oluşturur?", [
				"m.37 Kanuni hâkim güvencesine",
				"m.40/2’deki başvuru yolları ve sürelerinin belirtilmesi zorunluluğuna",
				"m.39 İspat hakkına",
				"m.34 Toplantı hürriyetine",
				"m.18 Angarya yasağına"
			], 1, "Anayasa m.40/2 uyarınca Devlet, işlemlerinde ilgili kişilerin hangi kanun yolları ve mercilere başvuracağını ve sürelerini belirtmek zorundadır.", "1982 Anayasası m.40/2")
		]
	},
	{
		id: "anayasa-2709-test-06",
		testNumber: 6,
		title: "Test 06 · Sosyal ve Ekonomik Haklar ve Ödevler",
		articleRange: "m. 41–65",
		focusSummary: "Aile, eğitim, toprak/kıyı mülkiyeti, kamulaştırma, devletleştirme, çalışma ve sendika hakları, toplu sözleşme/grev, sağlık-çevre, sosyal güvenlik ve m.65 sınırı.",
		durationMinutes: 25,
		questions: [
			q2709(6, 1, "İleri", "Anayasa m.46’da düzenlenen “Kamulaştırma” kurumuna ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Devlet ve kamu tüzel kişileri; kamu yararının gerektirdiği hallerde, gerçek karşılıklarını peşin ödemek şartıyla, özel mülkiyette bulunan taşınmaz malların tamamını veya bir kısmını, kanunla gösterilen esas ve usullere göre, kamulaştırmaya ve bunlar üzerinde idari irtifaklar kurmaya yetkilidir.",
				"Kamulaştırma bedeli ile kesin hükme bağlanan artırım bedeli nakden ve peşin olarak ödenir.",
				"Tarım reformunun uygulanması, büyük enerji ve sulama projeleri ile iskan projelerinin gerçekleştirilmesi, yeni ormanların yetiştirilmesi, kıyıların korunması ve turizm amacıyla kamulaştırılan toprakların bedellerinin ödenme şekli kanunla gösterilir; bu hallerde taksitlendirme süresi beş yılı aşamaz.",
				"Taksitle ödemede taksitler eşit ödenir ve kamu alacakları için öngörülen en yüksek faiz uygulanır.",
				"Küçük çiftçinin doğrudan doğruya işlettiği toprağın kamulaştırılmasında bedelin de beş yıllık taksitlerle ödenmesi anayasal kuraldır."
			], 4, "Anayasa m.46/3’e göre kamulaştırılan topraktan, o toprağı doğrudan doğruya işleten küçük çiftçiye ait olanlarının bedeli, her halde peşin ödenir; taksitlendirme küçük çiftçi toprağına uygulanamaz.", "1982 Anayasası m.46"),
			q2709(6, 2, "Orta", "Anayasa m.47’de düzenlenen “Devletleştirme ve özelleştirme” ilkelerine göre aşağıdakilerden hangisi doğrudur?", [
				"Kamu hizmeti niteliği taşıyan özel teşebbüsler, kamu yararının zorunlu kıldığı hallerde Cumhurbaşkanlığı Kararnamesiyle devletleştirilebilir.",
				"Devletleştirme gerçek karşılığı üzerinden kanunla yapılır; gerçek karşılığın hesaplanma tarz ve usulleri kanunla düzenlenir.",
				"Özelleştirme işlemleri Anayasa’da hiç düzenlenmemiştir.",
				"Devlet, kamu iktisadi teşebbüslerinin özelleştirilmesine dair esasları sadece genelgeyle belirler.",
				"Devletleştirme bedeli her zaman on yıllık tahville ödenir."
			], 1, "Anayasa m.47/1 uyarınca kamu hizmeti niteliği taşıyan özel teşebbüsler kamu yararının zorunlu kıldığı hallerde kanunla ve gerçek karşılığı üzerinden devletleştirilebilir. 1999 değişikliği ile m.47/3–4’te özelleştirme ve kamu hizmetlerinin özel hukuk sözleşmeleriyle gördürülmesi de kanuna bağlanmıştır.", "1982 Anayasası m.47"),
			q2709(6, 3, "Orta", "Anayasa m.41 (Ailenin korunması ve çocuk hakları) uyarınca aşağıdaki hükümlerden hangisi 2001 ve 2010 değişiklikleriyle maddeye eklenen güvenceler arasında yer almaz?", [
				"Ailenin eşler arasında eşitliğe dayandığı ilkesi (2001)",
				"Her çocuğun, korunma ve bakımdan yararlanma, yüksek yararına açıkça aykırı olmadıkça ana ve babasıyla kişisel ve doğrudan ilişki kurma ve sürdürme hakkı (2010)",
				"Devletin her türlü istismara ve şiddete karşı çocukları koruyucu tedbirleri alma yükümlülüğü (2010)",
				"Aile kurumunun yalnızca yargı kararlarıyla korunabileceği hükmü",
				"Türk toplumunun temeli olan ailenin huzur ve refahının korunması"
			], 3, "2001’de “eşler arasında eşitliğe dayanır” ibaresi, 2010’da ise çocuk haklarına ve istismara karşı koruyucu devlet tedbirlerine ilişkin hükümler m.41’e eklenmiştir; korumanın yalnızca yargı kararlarıyla sınırlı olduğu hükmü yoktur.", "1982 Anayasası m.41"),
			q2709(6, 4, "İleri", "Anayasa m.42’de düzenlenen “Eğitim ve öğrenim hakkı ve ödevi” hakkında aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Kimse, eğitim ve öğrenim hakkından yoksun bırakılamaz.",
				"İlköğretim kız ve erkek bütün vatandaşlar için zorunludur ve Devlet okullarında parasızdır.",
				"Özel ilk ve orta dereceli okulların bağlı olduğu esaslar, Devlet okullarıyla seviyeden bağımsız biçimde münhasıran Bakanlık yönetmeliğiyle düzenlenir.",
				"Eğitim ve öğrenim hürriyeti, Anayasa’ya sadakat borcunu ortadan kaldırmaz.",
				"Devlet, maddi imkânlardan yoksun başarılı öğrencilerin öğrenimlerini sürdürebilmeleri amacı ile burslar ve başka yollarla gerekli yardımları yapar."
			], 2, "Anayasa m.42/4 uyarınca özel ilk ve orta dereceli okulların bağlı olduğu esaslar, Devlet okulları ile erişilmek istenen seviyeye uygun olarak kanunla düzenlenir; yönetmelikle ve seviyeden bağımsız biçimde düzenlenemez.", "1982 Anayasası m.42"),
			q2709(6, 5, "İleri", "Anayasa m.43’te düzenlenen “Kıyılardan yararlanma” hükmüne göre aşağıdakilerden hangisi doğrudur?", [
				"Kıyılar özel mülkiyetin temel alanlarından olup sadece kıyı sahiplerinin yararlanmasına açıktır.",
				"Kıyılar, Devletin hüküm ve tasarrufu altındadır; deniz, göl ve akarsu kıyılarıyla, deniz ve göllerin kıyılarını çevreleyen sahil şeritlerinden yararlanmada öncelikle kamu yararı gözetilir.",
				"Sahil şeritlerinin derinlikleri Cumhurbaşkanlığı Kararnamesiyle her il için ayrı belirlenir.",
				"Kıyı kenar çizgisi belediye meclisi kararıyla özel mülkiyete dönüştürülebilir.",
				"Kıyıların kullanım amacı sadece turizm yatırımlarına özgülenmiştir."
			], 1, "m.43 uyarınca kıyılar Devletin hüküm ve tasarrufu altındadır; kıyılar ve sahil şeritlerinden yararlanmada öncelikle kamu yararı gözetilir ve derinlikler/kullanma esasları kanunla belirlenir.", "1982 Anayasası m.43"),
			q2709(6, 6, "Orta", "Anayasa m.44 ve m.45 çerçevesinde Devletin tarım, hayvancılık ve toprak mülkiyeti konusundaki görevleri arasında aşağıdakilerden hangisi bulunmaz?", [
				"Toprağın verimli olarak işletilmesini korumak ve geliştirmek",
				"Erozyonla kaybedilmesini önlemek suretiyle yeni tarım alanları kazanmak",
				"Topraksız olan veya yeter toprağı bulunmayan çiftçiye toprak sağlamak amacıyla çiftçinin işletme büyüklüğünü sınırlayabilmek",
				"Tarım arazilerinin ve çayırlarla meraların amaç dışı kullanılmasını ve tahribini önlemek",
				"Bütün özel tarım işletmelerini tazminatsız olarak Devlet çiftliklerine dönüştürmek"
			], 4, "m.44 ve m.45 toprağın korunması, çiftçiye toprak sağlanması ve tarım arazilerinin amaç dışı kullanımının önlenmesini öngörür; özel tarım işletmelerinin tazminatsız kamulaştırılması Anayasa m.35 ve m.46’ya aykırıdır.", "1982 Anayasası m.44, m.45"),
			q2709(6, 7, "İleri", "Anayasa m.48’de yer alan “Çalışma ve sözleşme hürriyeti” ile ilgili aşağıdaki ifadelerden hangisi doğrudur?", [
				"Devlet özel teşebbüslerin millî ekonominin gereklerine ve sosyal amaçlara uygun yürümesini sağlayacak tedbirleri alamaz.",
				"Herkes, dilediği alanda çalışma ve sözleşme hürriyetlerine sahiptir; özel teşebbüsler kurmak serbesttir.",
				"Özel teşebbüs kurmak mutlaka kanunla verilecek bir imtiyaz sözleşmesine bağlıdır.",
				"Devlet yalnızca kamu iktisadi teşebbüslerinin istikrarını sağlamakla görevlidir.",
				"Sözleşme hürriyeti yalnızca yabancılar için geçerlidir."
			], 1, "m.48/1 herkese çalışma ve sözleşme hürriyeti ile özel teşebbüs kurma serbestisi tanır; m.48/2 ise Devletin özel teşebbüslerin millî ekonominin gereklerine ve sosyal amaçlara uygun yürümesini, güvenlik ve kararlılık içinde çalışmasını sağlayacak tedbirleri alacağını öngörür.", "1982 Anayasası m.48"),
			q2709(6, 8, "İleri", "Anayasa m.49–50’de düzenlenen “Çalışma hakkı, ödevi ve çalışma şartları” ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Çalışma, herkesin hakkı ve ödevidir.",
				"Kimse, yaşına, cinsiyetine ve gücüne uymayan işlerde çalıştırılamaz.",
				"Küçükler ve kadınlar ile bedeni ve ruhi yetersizliği olanlar çalışma şartları bakımından özel olarak korunurlar.",
				"Dinlenmek, çalışanların hakkıdır; ücretli hafta ve bayram tatili ile ücretli yıllık izin hakları kanunla düzenlenir.",
				"Asgari ücretin tespitinde yalnızca işveren maliyetleri dikkate alınır; geçim şartları gözetilmez."
			], 4, "Anayasa m.55/2 uyarınca asgari ücretin tespitinde çalışanların geçim şartları ile ülkenin ekonomik durumu da göz önünde bulundurulur.", "1982 Anayasası m.49, m.50, m.55"),
			q2709(6, 9, "İleri", "Anayasa m.51’de düzenlenen “Sendika kurma hakkı”na ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Çalışanlar ve işverenler, üyelerinin çalışma ilişkilerinde ekonomik ve sosyal hak ve menfaatlerini korumak ve geliştirmek için önceden izin almaksızın sendikalar ve üst kuruluşlar kurabilirler.",
				"Sendika kurma hakkı ancak millî güvenlik, kamu düzeni, suç işlenmesinin önlenmesi, genel sağlık ve genel ahlâk ile başkalarının hak ve özgürlüklerinin korunması sebepleriyle ve kanunla sınırlanabilir.",
				"İşçi niteliği taşımayan kamu görevlilerinin bu alandaki haklarının kapsam, istisna ve sınırları gördükleri hizmetin niteliğine uygun olarak kanunla düzenlenir.",
				"Aynı zamanda ve aynı iş kolunda birden fazla sendikaya üye olunamayacağına dair yasak 2010 Anayasa değişikliği ile kaldırılmıştır.",
				"Sendika veya üst kuruluşların tüzükleri, yönetim ve işleyişleri yalnızca Cumhurbaşkanının onayıyla yürürlüğe girer."
			], 4, "m.51 uyarınca sendikalar önceden izin almaksızın kurulur; tüzük, yönetim ve işleyişleri Cumhuriyetin temel niteliklerine ve demokrasi esaslarına aykırı olamaz. Aynı işkolunda birden fazla sendikaya üyelik yasağı 2010’da kaldırılmıştır.", "1982 Anayasası m.51"),
			q2709(6, 10, "İleri", "2010 Anayasa değişikliği ile Anayasa m.53 ve m.54’te toplu iş sözleşmesi ve grev hakkı alanında yapılan temel değişiklikler arasında aşağıdakilerden hangisi yer alır?", [
				"Memurlar ve diğer kamu görevlilerine toplu sözleşme yapma hakkı tanınması ve uyuşmazlıkta Kamu Görevlileri Hakem Kurulunun kurulması; siyasi amaçlı grev ve dayanışma grevi yasaklarının metinden çıkarılması",
				"İşçilerin grev hakkının tamamen kaldırılması",
				"Memurlara süresiz genel grev hakkı verilmesi",
				"Toplu iş sözleşmesinin yalnızca özel sektörle sınırlandırılması",
				"Lokavt kurumunun yasaklanması"
			], 0, "2010 tarihli 5982 sayılı Kanunla memur ve diğer kamu görevlilerine toplu sözleşme hakkı (uzlaşmazlıkta Kamu Görevlileri Hakem Kurulu kararı kesin) tanınmış; m.54’teki siyasi amaçlı grev, dayanışma grevi, genel grev, işyeri işgali ve işi yavaşlatma gibi ayrıntılı yasaklar Anayasa metninden çıkarılmıştır.", "1982 Anayasası m.53, m.54"),
			q2709(6, 11, "Orta", "Anayasa m.53/5’e göre memurlar ve diğer kamu görevlileri ile yapılan toplu sözleşme görüşmelerinde anlaşma sağlanamaması halinde tarafların başvurabileceği ve kararı kesin olan merci hangisidir?", [
				"Yüksek Hakem Kurulu",
				"Kamu Görevlileri Hakem Kurulu",
				"Danıştay Birinci Dairesi",
				"Sayıştay Genel Kurulu",
				"İçişleri Bakanlığı Teftiş Kurulu"
			], 1, "m.53/5 uyarınca kamu görevlilerinin toplu sözleşmesinde uyuşmazlık çıkması halinde taraflar Kamu Görevlileri Hakem Kuruluna başvurabilir ve Kurulun kararları kesindir, toplu sözleşme hükmündedir (Yüksek Hakem Kurulu ise işçi toplu iş sözleşmeleri için m.54’tedir).", "1982 Anayasası m.53, m.54"),
			q2709(6, 12, "Orta", "Anayasa m.56’da düzenlenen “Sağlık hizmetleri ve çevrenin korunması” hakkı ile ilgili aşağıdakilerden hangisi doğrudur?", [
				"Çevreyi geliştirmek, çevre sağlığını korumak ve çevre kirlenmesini önlemek yalnızca Devletin ödevidir; vatandaşların bu konuda bir ödevi yoktur.",
				"Herkes, sağlıklı ve dengeli bir çevrede yaşama hakkına sahiptir; çevreyi geliştirmek, çevre sağlığını korumak ve çevre kirlenmesini önlemek Devletin ve vatandaşların ödevidir.",
				"Devlet sağlık kuruluşlarını özel sektöre tamamen devretmek zorundadır.",
				"Çevre hakkı yalnızca kıyı illerinde yaşayan vatandaşlara tanınmıştır.",
				"Sağlık hizmetlerinin planlanması münhasıran belediye meclislerinin görevidir."
			], 1, "m.56/1–2: “Herkes, sağlıklı ve dengeli bir çevrede yaşama hakkına sahiptir. Çevreyi geliştirmek, çevre sağlığını korumak ve çevre kirlenmesini önlemek Devletin ve vatandaşların ödevidir.”", "1982 Anayasası m.56"),
			q2709(6, 13, "Orta", "Anayasa m.57, m.58 ve m.59 kapsamında Devletin konut, gençlik ve spor alanındaki görevlerine ilişkin aşağıdakilerden hangisi yanlıştır?", [
				"Devlet, şehirlerin özelliklerini ve çevre şartlarını gözeten bir planlama çerçevesinde konut ihtiyacını karşılayacak tedbirleri alır, ayrıca toplu konut teşebbüslerini destekler.",
				"Devlet, istiklal ve Cumhuriyetimizin emanet edildiği gençlerin müspet ilmin ışığında, Atatürk ilke ve inkılapları doğrultusunda yetişmesini sağlayacak tedbirleri alır.",
				"2011 değişikliğiyle m.59’a spor federasyonlarının spor faaliyetlerinin yönetimine ve disiplinine ilişkin kararlarına karşı ancak zorunlu tahkim yoluna başvurulabileceği ve tahkim kurulu kararlarının kesin olup yargı merciine başvurulamayacağı hükmü eklenmiştir.",
				"Devlet her yaştaki Türk vatandaşlarının beden ve ruh sağlığını geliştirecek tedbirleri alır, sporun kitlelere yayılmasını teşvik eder.",
				"Spor tahkim kurulu kararlarına karşı doğrudan Danıştayda iptal davası açılabileceği m.59’da açıkça güvenceye alınmıştır."
			], 4, "2011 tarihli 6214 sayılı Kanunla m.59’a eklenen fıkra uyarınca spor federasyonlarının spor faaliyetlerinin yönetimine ve disiplinine ilişkin kararlarına karşı ancak zorunlu tahkim yoluna başvurulabilir; tahkim kurulu kararları kesin olup bu kararlara karşı hiçbir yargı merciine başvurulamaz.", "1982 Anayasası m.57, m.58, m.59"),
			q2709(6, 14, "İleri", "Anayasa m.60 ve m.61 birlikte değerlendirildiğinde “Sosyal güvenlik hakkı” ile “Sosyal güvenlik bakımından özel olarak korunması gerekenler” arasında aşağıdakilerden hangisi sayılmıştır?", [
				"Harp ve vazife şehitlerinin dul ve yetimleri, malul ve gaziler, özürlüler, yaşlılar ve korunmaya muhtaç çocuklar",
				"Sadece kamu görevlisi emeklileri",
				"Yalnızca tarım sigortalıları",
				"Yalnızca 18 yaş altı öğrenciler",
				"İsteğe bağlı özel emeklilik fonu üyeleri"
			], 0, "m.60 herkese sosyal güvenlik hakkı tanırken m.61 harp ve vazife şehitlerinin dul ve yetimlerini, malul ve gazileri, özürlüleri, yaşlıları ve korunmaya muhtaç çocukları özel koruma kapsamına alır.", "1982 Anayasası m.60, m.61"),
			q2709(6, 15, "Orta", "Anayasa m.63’te yer alan “Tarih, kültür ve tabiat varlıklarının korunması” hükmü çerçevesinde özel mülkiyette bulunan tarih ve kültür varlıklarına getirilecek kısıtlamalar ve bunlara karşılık maliklere yapılacak yardımlar ne ile düzenlenir?", [
				"Belediye encümeni kararıyla",
				"Kanunla",
				"Muhtarlık senediyle",
				"Özel sözleşmeyle",
				"Valilik genelgesiyle"
			], 1, "m.63/2 uyarınca özel mülkiyet konusu olan tarih, kültür ve tabiat varlıklarına getirilecek sınırlamalar ve bu nedenle hak sahiplerine tanınacak istisnalar ve yardımlar kanunla düzenlenir.", "1982 Anayasası m.63"),
			q2709(6, 16, "İleri", "Anayasa’nın 65. maddesi sosyal ve ekonomik hakların hayata geçirilmesi bakımından Devlet için hangi temel ölçüyü koymaktadır?", [
				"Devlet, sosyal ve ekonomik alanlarda Anayasa ile belirlenen görevlerini, ekonomik istikrarı koruyarak mali kaynaklarının yeterliliği ölçüsünde yerine getirir.",
				"Devlet mali kaynaklarının yeterliliğine bakmaksızın tüm sosyal hakları derhal ve koşulsuz finanse etmek zorundadır.",
				"Devlet bütçe açığı verdiği yıllarda sosyal güvenlik hakkını tamamen kaldırabilir.",
				"m.65 yalnızca belediyelerin bütçesi hakkında uygulanır; merkezi idareyi bağlamaz.",
				"m.65 kapsamında sosyal haklar hiçbir şekilde kanunla düzenlenemez."
			], 0, "Anayasa m.65 (2001 değişikliği sonrası): “Devlet, sosyal ve ekonomik alanlarda Anayasa ile belirlenen görevlerini, bu görevlerin amaçlarına uygun öncelikleri gözeterek malî kaynaklarının yeterliliği ölçüsünde yerine getirir.”", "1982 Anayasası m.65"),
			q2709(6, 17, "İleri", "Sosyal ve ekonomik hakların “isteme hakkı” niteliği ile klasik kişi haklarının “korunma hakkı” niteliği Anayasa m.13 ve m.65 çerçevesinde karşılaştırıldığında hangi tespit doğrudur?", [
				"Klasik kişi hakları Devletten olumlu edim isterken sosyal haklar yalnızca müdahale edilmemesini ister.",
				"Sosyal ve ekonomik haklar çoğunlukla Devlete pozitif edim ve kaynak ayırma görevi yüklediğinden m.65’teki mali kaynak yeterliliği sınırına tabidir; bununla birlikte sendika ve mülkiyet gibi koruyucu nitelikli haklarda klasik hak güvenceleri de geçerlidir.",
				"Sosyal ve ekonomik haklar m.104/17 uyarınca olağan CBK ile de sınırlandırılabilir.",
				"m.65 hükmü kişi hakları ve siyasi hakların tamamı için de geçerlidir.",
				"Sosyal haklara ilişkin kanunlar Anayasa Mahkemesi denetimi dışındadır."
			], 1, "Sosyal ve ekonomik haklar Devlete pozitif yükümlülükler getirir ve m.65’teki mali kaynak sınırına tabidir; ancak m.13’teki kanunilik ve ölçülülük kuralları hakların sınırlandırılmasında tüm temel haklar için geçerlidir.", "1982 Anayasası m.13, m.65, m.104/17"),
			q2709(6, 18, "İleri", "Anayasa m.54’te düzenlenen “Grev hakkı ve lokavt” rejimiyle ilgili aşağıdaki ifadelerden hangisi doğrudur?", [
				"Grev hakkı ve lokavt iyi niyet kurallarına aykırı tarzda, toplum zararına ve milli serveti tahrip edecek şekilde kullanılamaz.",
				"Grev ve lokavtın yasaklanabileceği veya ertelenebileceği haller ve işyerleri Cumhurbaşkanı genelgesiyle belirlenir.",
				"Grev esnasında işçilerin işyerinde verdiği zararlardan hiçbir koşulda sendika sorumlu tutulamaz.",
				"Yüksek Hakem Kurulunun kararlarına karşı Danıştayda temyiz yolu açıktır.",
				"Grev hakkı Anayasa’nın yalnızca siyasi haklar bölümünde yer alır."
			], 0, "m.54/2 grev ve lokavtın iyi niyet kurallarına aykırı, toplum zararına ve milli serveti tahrip edecek şekilde kullanılamayacağını düzenler; yasaklama/erteleme halleri ve işyerleri kanunla düzenlenir; Yüksek Hakem Kurulu kararları kesindir.", "1982 Anayasası m.54"),
			q2709(6, 19, "Orta", "Anayasa m.62’de Devletin yabancı ülkelerde çalışan Türk vatandaşlarıyla ilgili yükümlülüğü nedir?", [
				"Onların yabancı ülkelerde oy kullanmasını engellemek",
				"Aile birliklerinin korunmasını, çocuklarının eğitimini, kültürel ihtiyaçlarının karşılanmasını, sosyal güvenliklerinin sağlanmasını, anavatanla bağlarının korunmasını ve yurda dönüşlerinde yardımcı olunmasını sağlayacak tedbirleri almak",
				"Çifte vatandaşlıklarını otomatik olarak sona erdirmek",
				"Yabancı ülkedeki kazançlarının tamamını vergilendirmek",
				"Yalnızca konsolosluk noterliği hizmeti sunmak"
			], 1, "Anayasa m.62 Devletin yurt dışında çalışan Türk vatandaşlarının aile birliği, eğitim, kültür, sosyal güvenlik, anavatanla bağ ve dönüşte yardım konularında tedbir alacağını düzenler.", "1982 Anayasası m.62"),
			q2709(6, 20, "İleri", "2011 Anayasa değişikliği ile m.42’nin aksine Anayasa’nın 59. maddesine eklenen hükmün kaymakamlık ve idare hukuku açısından önemi nedir?", [
				"Spor federasyonlarının disiplin ve yönetim kararlarının zorunlu tahkim kapsamında kesinleşerek yargı denetimi (idari ve adli yargı) istisnalarından birini oluşturması",
				"İl özel idarelerinin spor kulübü kurma zorunluluğu",
				"Kaymakamların tüm spor müsabakalarında hakem tayin etmesi",
				"Belediye meclislerinin spor tahkim kurulunu denetlemesi",
				"Gençlik ve Spor Bakanlığına süresiz CBK çıkarma yetkisi verilmesi"
			], 0, "m.59/3’e 2011’de eklenen hüküm, Anayasa m.125’teki “idarenin her türlü eylem ve işlemlerine karşı yargı yolu açıktır” kuralının sayılı anayasal yargı kısıtlarından biridir; tahkim kurulu kararlarına karşı yargı merciine başvurulamaz.", "1982 Anayasası m.59/3, m.125")
		]
	},
	{
		id: "anayasa-2709-test-07",
		testNumber: 7,
		title: "Test 07 · Siyasi Haklar ve Ödevler (m.66–74)",
		articleRange: "m. 66–74",
		focusSummary: "Türk vatandaşlığı, seçme-seçilme ve halkoylaması, siyasi partilerin yasakları/kapatılması, kamu hizmetine girme, mal bildirimi, vergi, vatan hizmeti ve KDK.",
		durationMinutes: 25,
		questions: [
			q2709(7, 1, "İleri", "Anayasa m.66’da düzenlenen “Türk vatandaşlığı”na ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Türk Devletine vatandaşlık bağı ile bağlı olan herkes Türktür.",
				"Türk babanın veya Türk ananın çocuğu Türktür.",
				"Vatandaşlık, kanunun gösterdiği şartlarla kazanılır ve ancak kanunda belirtilen hallerde kaybedilir.",
				"Hiçbir Türk, vatana bağlılıkla bağdaşmayan bir eylemde bulunmadıkça vatandaşlıktan çıkarılamaz.",
				"Vatandaşlıktan çıkarma ile ilgili idari karar ve işlemlere karşı yargı yolu Anayasa gereği kapalıdır."
			], 4, "Anayasa m.66/son: “Vatandaşlıktan çıkarma ile ilgili karar ve işlemlere karşı yargı yolu kapatılamaz.” (5901 sayılı Türk Vatandaşlığı Kanunu kararlarına karşı idari yargı yolu açıktır).", "1982 Anayasası m.66"),
			q2709(7, 2, "İleri", "Anayasa m.67’ye göre seçme, seçilme ve siyasi faaliyette bulunma haklarıyla ilgili aşağıdaki hükümlerden hangisi doğrudur?", [
				"Silah altında bulunan er ve erbaşlar, askeri öğrenciler ile taksirli suçlardan hüküm giyenler hariç ceza infaz kurumlarında bulunan hükümlüler oy kullanamaz.",
				"Seçim kanunlarında yapılan değişiklikler, yürürlüğe girdiği tarihten itibaren altı ay içinde yapılacak seçimlerde uygulanmaz.",
				"On sekiz yaşını dolduran her Türk vatandaşı yalnızca oy kullanma hakkına sahiptir; halkoylamasına katılma yaşı yirmidir.",
				"Seçimler ve halkoylaması serbest, eşit, gizli, tek dereceli, genel oy, açık sayım ve döküm esaslarına göre, yargı yönetim ve denetimi altında yapılır.",
				"Yurt dışında bulunan Türk vatandaşlarının oy kullanabilmesi Anayasa’da yasaklanmıştır."
			], 3, "m.67/2 seçimler ve halkoylamasının yargı yönetim ve denetimi altında serbest, eşit, gizli, tek dereceli, genel oy, açık sayım-döküm esaslarıyla yapılacağını düzenler. Seçim kanunu değişikliklerinin yürürlüğe girmesinden itibaren “bir yıl” içinde yapılacak seçimlerde uygulanmayacağı (m.67/son) ve oy yaşının 18 olduğu (m.67/3) dikkat edilmesi gereken kurallardır.", "1982 Anayasası m.67"),
			q2709(7, 3, "İleri", "Anayasa m.67/son’da yer alan “Seçim kanunlarında yapılan değişiklikler, yürürlüğe girdiği tarihten itibaren bir yıl içinde yapılacak seçimlerde uygulanmaz” kuralının Anayasa Mahkemesi tarafından kabul edilen istisnası nedir?", [
				"Anayasa değişikliğinin kendisinin seçim kanununda yaptığı zorunlu uyum veya geçici maddeyle düzenlediği istisna",
				"Yalnızca mahalli idare seçimleri",
				"Cumhurbaşkanı tarafından tek başına belirlenen ara seçimler",
				"Seçim barajını artıran olağan kanunlar",
				"Yüksek Seçim Kurulunun salt çoğunlukla verdiği istisna kararı"
			], 0, "m.67/son olağan kanun değişikliklerinin 1 yıl uygulanmamasını emreder; ancak Anayasa’nın bizzat koyduğu geçici veya asli hükümlerle bu sürenin uygulanmaması öngörülebilir.", "1982 Anayasası m.67/son"),
			q2709(7, 4, "İleri", "Anayasa m.68 uyarınca siyasi partilere üye olma ve siyasi parti kurma serbestisiyle ilgili aşağıdakilerden hangisi yanlıştır?", [
				"Vatandaşlar, siyasi parti kurma ve usulüne göre partilere girme ve partilerden ayrılma hakkına sahiptir.",
				"Parti üyesi olabilmek için on sekiz yaşını doldurmuş olmak şarttır.",
				"Siyasi partiler önceden izin almadan kurulurlar ve Anayasa ve kanun hükümleri içerisinde faaliyetlerini sürdürürler.",
				"Hâkimler ve savcılar, yüksek yargı organları mensupları, yükseköğretim kurumlarındaki öğretim elemanları ve Yükseköğretim Kurulu üyeleri siyasi partilere üye olamazlar.",
				"Yükseköğretim öğrencilerinin siyasi partilere üye olabilmeleri hiçbir kanuni düzenlemeye tabi olmaksızın Anayasa tarafından tamamen yasaklanmıştır."
			], 4, "1995 Anayasa değişikliği ile m.68/6’da “Yükseköğretim öncesi öğrencileri” parti üyesi olamaz şeklinde düzenleme yapılmış; yükseköğretim öğrencilerinin parti üyesi olabilmelerine ilişkin esasların kanunla düzenleneceği hükme bağlanmıştır.", "1982 Anayasası m.68"),
			q2709(7, 5, "İleri", "Anayasa m.68 ve m.69 çerçevesinde siyasi partilerin uyması gereken esaslar ve kapatılma nedenleri hakkında aşağıdakilerden hangisi doğrudur?", [
				"Siyasi partilerin tüzük ve programları ile eylemleri Devletin bağımsızlığına, ülkesi ve milletiyle bölünmez bütünlüğüne, insan haklarına, eşitlik ve hukuk devleti ilkelerine, millet egemenliğine, demokratik ve lâik Cumhuriyet ilkelerine aykırı olamaz.",
				"Bir siyasi parti yabancı devletlerden veya uluslararası kuruluşlardan ayni ya da nakdi yardım alırsa yalnızca idari para cezası öder; kapatma davası açılamaz.",
				"Siyasi partilerin kapatılmasına ilişkin davalar Yargıtay Cumhuriyet Başsavcısının istemi üzerine Danıştay İdari Dava Daireleri Kurulunca karara bağlanır.",
				"Temelli kapatılan bir siyasi partinin kurucuları ve üyeleri başka bir parti kurabilir ve kapatılan parti başka bir ad altında hemen yeniden açılabilir.",
				"Anayasa Mahkemesi, m.68/4’e aykırı eylemlerin odağı haline geldiğini tespit ettiği parti hakkında yalnızca Devlet yardımından yoksun bırakma kararı verebilir; temelli kapatma veremez."
			], 0, "m.68/4 siyasi partilerin tüzük, program ve eylemlerinin uyması gereken temel sınırları koyar. Yabancı kaynaklardan yardım alan parti temelli kapatılır (m.69/10); kapatma davalarına AYM bakar; kapatılan parti başka ad altında kurulamaz; odak haline gelmede fiillerin ağırlığına göre temelli kapatma veya Devlet yardımından kısmen/tamamen yoksun bırakma kararı verilebilir (m.69/7).", "1982 Anayasası m.68, m.69"),
			q2709(7, 6, "İleri", "Anayasa m.69/6’ya göre bir siyasi partinin m.68/4’teki yasaklara aykırı fiillerin “odağı haline geldiğinin” kabul edilebilmesi için aranan ölçütler nelerdir?", [
				"Partinin herhangi bir ilçe yöneticisinin tek bir basın açıklaması yapması",
				"Söz konusu fiillerin partinin üyelerince yoğun bir şekilde işlenmesi ve bu durumun partinin büyük kongre veya genel başkan veya merkez karar veya yönetim organları veya TBMM’deki grup genel kurulu veya grup yönetim kurulunca zımnen veya açıkça benimsenmesi yahut bu fiillerin doğrudan doğruya anılan parti organlarınca kararlılık içinde işlenmesi",
				"Yalnızca parti programında değişiklik teklif edilmesi",
				"Seçim döneminde diğer partilerle ittifak yapılması",
				"Sadece parti üyelerinin bireysel vergi suçları işlemesi"
			], 1, "2001 değişikliği ile m.69/6’ya “odak olma” kavramı somut kriterlerle tanımlanmıştır: üyelerce yoğun biçimde işlenmesi + üst organlarca açıkça veya zımnen benimsenmesi yahut doğrudan bu organlarca kararlılık içinde işlenmesi.", "1982 Anayasası m.69/6"),
			q2709(7, 7, "Orta", "Anayasa m.69/3 uyarınca siyasi partilerin mal edinimleri ile gelir ve giderlerinin kanuna uygunluğunun denetimini hangi yüksek mahkeme yapar ve bu mahkeme denetim sırasında hangi kurumdan yardım sağlar?", [
				"Danıştay – Hazine ve Maliye Bakanlığından",
				"Anayasa Mahkemesi – Sayıştaydan",
				"Yargıtay – Merkez Bankasından",
				"Sayıştay – İçişleri Bakanlığından",
				"Yüksek Seçim Kurulu – TBMM Başkanlık Divanından"
			], 1, "m.69/3 uyarınca siyasi partilerin mali denetimini Anayasa Mahkemesi yapar ve bu görevini yerine getirirken Sayıştaydan yardım sağlar; AYM’nin bu denetim sonunda vereceği kararlar kesindir.", "1982 Anayasası m.69/3"),
			q2709(7, 8, "Orta", "Anayasa m.70 uyarınca “Kamu hizmetlerine girme hakkı” hakkında aşağıdaki ifadelerden hangisi doğrudur?", [
				"Her Türk vatandaşı kamu hizmetlerine girme hakkına sahiptir; hizmete alınmada görevin gerektirdiği niteliklerden başka hiçbir ayrım gözetilemez.",
				"Kamu hizmetine alınmada ikametgah ili ve aile mensubiyeti tercihi öncelikli kriter olarak öngörülmüştür.",
				"Yabancı uyruklular hiçbir istisna olmaksızın her türlü asli devlet memurluğuna girebilir.",
				"Kadınların yalnızca belirli bakanlıklarda istihdam edileceği hükme bağlanmıştır.",
				"Mal bildirimi yükümlülüğü yalnızca seçilmiş milletvekilleri içindir; kamu görevlilerini kapsamaz."
			], 0, "m.70: “Her Türk, kamu hizmetlerine girme hakkına sahiptir. Hizmete alınmada, görevin gerektirdiği niteliklerden başka hiçbir ayırım gözetilemez.” m.71 ise kamu hizmetine girenlerin mal bildiriminde bulunmalarını ve tekrarlanma sürelerini kanuna bırakır.", "1982 Anayasası m.70, m.71"),
			q2709(7, 9, "Orta", "Anayasa m.72’de düzenlenen “Vatan hizmeti” hükmüne göre aşağıdaki ifadelerden hangisi doğrudur?", [
				"Vatan hizmeti yalnızca erkek vatandaşlar için silahaltında yerine getirilebilir.",
				"Vatan hizmeti her Türkün hakkı ve ödevidir; bu hizmetin Silahlı Kuvvetlerde veya kamu kesiminde ne şekilde yerine getirileceği veya getirilmiş sayılacağı kanunla düzenlenir.",
				"Vatan hizmetinin bedelli veya kamu kesiminde yerine getirilmesi Anayasa tarafından yasaklanmıştır.",
				"Vatan hizmeti yalnızca olağanüstü hallerde doğan geçici bir yükümlülüktür.",
				"Vatan hizmetine ilişkin esaslar Cumhurbaşkanlığı genelgesiyle düzenlenir."
			], 1, "Anayasa m.72 vatan hizmetinin her Türkün hakkı ve ödevi olduğunu ve Silahlı Kuvvetlerde veya kamu kesiminde ne şekilde yerine getirileceğinin ya da getirilmiş sayılacağının kanunla düzenleneceğini hükme bağlar.", "1982 Anayasası m.72"),
			q2709(7, 10, "İleri", "Anayasa m.73’te düzenlenen “Vergi ödevi”ne ilişkin aşağıdaki ilkelerden hangisi yanlıştır?", [
				"Herkes, kamu giderlerini karşılamak üzere, mali gücüne göre, vergi ödemekle yükümlüdür.",
				"Vergi yükünün adaletli ve dengeli dağılımı, maliye politikasının sosyal amacıdır.",
				"Vergi, resim, harç ve benzeri mali yükümlülükler kanunla konulur, değiştirilir veya kaldırılır.",
				"Vergi, resim, harç ve benzeri mali yükümlülüklerin muaflık, istisnalar ve indirimleriyle oranlarına ilişkin hükümlerinde kanunun belirttiği yukarı ve aşağı sınırlar içinde değişiklik yapmak yetkisi Cumhurbaşkanına verilebilir.",
				"Kanunla belirlenmiş herhangi bir alt veya üst sınır bulunmasa bile Cumhurbaşkanı yeni bir vergi türü ihdas edebilir."
			], 4, "m.73/3–4 uyarınca vergi ve benzeri mali yükümlülükler kanunla konulur, değiştirilir veya kaldırılır; Cumhurbaşkanına yalnızca muaflık, istisnalar, indirimler ve oranlarda kanunun belirttiği yukarı ve aşağı sınırlar içinde değişiklik yapma yetkisi verilebilir. Yeni vergi ihdası asla Cumhurbaşkanına bırakılamaz.", "1982 Anayasası m.73"),
			q2709(7, 11, "İleri", "Anayasa m.74’te düzenlenen “Dilekçe, bilgi edinme ve kamu denetçisine başvurma hakkı”yla ilgili aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Vatandaşlar ve karşılıklılık esası gözetilmek kaydıyla Türkiye’de ikamet eden yabancılar kendileriyle veya kamu ile ilgili dilek ve şikâyetleri hakkında yetkili makamlara ve TBMM’ye yazı ile başvurma hakkına sahiptir.",
				"Kendileriyle ilgili başvurmaların sonucu, gecikmeksizin dilekçe sahiplerine yazılı olarak bildirilir.",
				"Herkes, bilgi edinme ve kamu denetçisine başvurma hakkına sahiptir (2010 değişikliği).",
				"TBMM Başkanlığına bağlı olarak kurulan Kamu Denetçiliği Kurumu idarenin işleyişiyle ilgili şikâyetleri inceler ve idareye karşı bağlayıcı iptal kararları verir.",
				"Kamu Başdenetçisi Türkiye Büyük Millet Meclisi tarafından gizli oyla dört yıl için seçilir."
			], 3, "Kamu Denetçiliği Kurumu (6328 sayılı Kanun ve m.74) idarenin işleyişiyle ilgili şikâyetleri inceler; ancak yargı organı olmadığından idare hakkında bağlayıcı iptal kararları değil, tavsiye niteliğinde kararlar verir.", "1982 Anayasası m.74"),
			q2709(7, 12, "İleri", "Anayasa m.74/5–6 uyarınca Kamu Başdenetçisinin TBMM tarafından seçilme usulünde ilk üç oylamada aranan nisaplar sırasıyla aşağıdakilerden hangisidir?", [
				"İlk iki oylamada üye tamsayısının 2/3 çoğunluğu (400), üçüncü oylamada üye tamsayısının salt çoğunluğu (301); üçüncü oylamada sağlanamazsa en çok oy alan iki aday için dördüncü oylamada en fazla oy alan seçilir.",
				"İlk oylamada 3/5 çoğunluk, ikinci oylamada salt çoğunluk.",
				"Her oylamada yalnızca katılanların salt çoğunluğu.",
				"İlk oylamada 400 oy, ikinci oylamada 360 oy, üçüncü oylamada 200 oy.",
				"Cumhurbaşkanı tarafından gösterilen üç aday arasından açık oyla salt çoğunluk."
			], 0, "m.74/6’ya göre Kamu Başdenetçisi gizli oyla 4 yıl için seçilir: ilk iki oylamada üye tamsayısının 2/3 (400), üçüncü oylamada üye tamsayısının salt çoğunluğu (301) aranır; üçüncü oylamada da salt çoğunluk sağlanamazsa bu oylamada en çok oy alan iki aday için dördüncü oylama yapılır ve en fazla oy alan aday seçilmiş olur (TBMM Başkanlık seçimi usulüyle aynı 4 turlu yapıdır).", "1982 Anayasası m.74/6"),
			q2709(7, 13, "İleri", "Anayasa m.68/son uyarınca siyasi partilere Devletçe mali yardım yapılmasına ilişkin anayasal ölçü aşağıdakilerden hangisidir?", [
				"Yalnızca TBMM’de grup kuran partilere eşit tutarda ödeme yapılır.",
				"Siyasi partilere, Devletçe yeterli düzeyde ve hakça mali yardım yapılır; partilere yapılacak yardımın, alacakları üye aidatının ve bağışların tabi olduğu esaslar kanunla düzenlenir.",
				"Yüzde on oy alamayan partilere hiçbir seçim döneminde yardım yapılamaz.",
				"Devlet yardımı tutarı her yıl Cumhurbaşkanlığı Kararnamesiyle belirlenir.",
				"Siyasi partiler ticari faaliyette bulunarak gelir elde etmek zorundadır."
			], 1, "m.68/son siyasi partilere Devletçe yeterli düzeyde ve hakça mali yardım yapılacağını ve yardım, üye aidatı ile bağışların tabi olduğu esasların kanunla düzenleneceğini öngörür; m.69/2 uyarınca da siyasi partiler ticari faaliyetlere girişemezler.", "1982 Anayasası m.68/son, m.69/2"),
			q2709(7, 14, "Orta", "Anayasa m.69/1 uyarınca siyasi partilerin faaliyetleri, parti içi düzenlemeleri ve çalışmaları hangi ilkeye uygun olmak zorundadır?", [
				"Merkeziyetçi liderlik ilkesine",
				"Demokrasi ilkelerine",
				"Ticari gizlilik ilkesine",
				"Zorunlu üyelik ilkesine",
				"Bölgesel örgütlenme yasağına"
			], 1, "m.69/1: “Siyasi partilerin faaliyetleri, parti içi düzenlemeleri ve çalışmaları demokrasi ilkelerine uygun olur. Bu ilkelerin uygulanması kanunla düzenlenir.”", "1982 Anayasası m.69/1"),
			q2709(7, 15, "İleri", "Anayasa m.69/7–8 birlikte değerlendirildiğinde bir siyasi partinin Anayasa Mahkemesince temelli kapatılması halinde doğan hukuki sonuçlar hakkında aşağıdakilerden hangisi doğrudur?", [
				"Temelli kapatılan partinin sadece adı değiştirilerek aynı kurucularla yeni bir parti hemen kurulabilir.",
				"Bir siyasi partinin temelli kapatılmasına beyan veya faaliyetleriyle sebep olan kurucuları dahil üyeleri, Anayasa Mahkemesinin temelli kapatmaya ilişkin kesin kararının Resmi Gazete’de gerekçeli olarak yayımlanmasından başlayarak beş yıl süreyle bir başka partinin kurucusu, üyesi, yöneticisi ve deneticisi olamazlar.",
				"Kapatılan partinin milletvekillerinin tamamının milletvekilliği otomatik olarak düşer.",
				"Kapatılan partinin malları diğer muhalefet partileri arasında paylaştırılır.",
				"Siyasi yasak süresi on beş yıl olarak uygulanır."
			], 1, "m.69/9 (2001 değişikliği) uyarınca kapatmaya beyan/faaliyetleriyle sebep olan üyeler, gerekçeli kararın Resmi Gazete’de yayımından itibaren 5 yıl süreyle başka bir partinin kurucusu, üyesi, yöneticisi ve deneticisi olamazlar (2010 değişikliği ile m.84/son kaldırıldığından kapatılan parti milletvekillerinin milletvekilliği artık düşmez).", "1982 Anayasası m.69/9, m.84"),
			q2709(7, 16, "İleri", "Anayasa m.67 ve m.68 kapsamında aşağıdakilerden hangisi oy kullanma hakkına sahip olan kişiler arasında yer alır?", [
				"Silah altında bulunan er ve erbaşlar",
				"Askeri öğrenciler",
				"Kasıtlı suçtan ceza infaz kurumunda bulunan hükümlüler",
				"Tutuklular ve taksirli suçlardan hükümlüler",
				"Kısıtlılar"
			], 3, "m.67/5 ve seçim mevzuatı uyarınca silah altındaki er-erbaşlar, askeri öğrenciler, taksirli suçlardan hüküm giyenler hariç ceza infaz kurumlarında bulunan hükümlüler ve kısıtlılar oy kullanamaz; tutuklular ile taksirli suçlardan hükümlüler ise oy kullanabilir.", "1982 Anayasası m.67/5"),
			q2709(7, 17, "İleri", "Anayasa m.67/6’da 1995 ve 2001 değişiklikleriyle birlikte “seçim kanunları” düzenlenirken gözetilmesi gereken iki temel anayasal ilke hangileridir?", [
				"Temsilde adalet ve yönetimde istikrar ilkeleri",
				"Çoğunluk diktası ve dar bölge ilkesi",
				"Açık oy ve zorunlu koalisyon ilkesi",
				"Kura usulü ve temsilde imtiyaz ilkesi",
				"Ülke barajının sıfır olması ve gizli sayım ilkesi"
			], 0, "m.67/6: “Seçim kanunları, temsilde adalet ve yönetimde istikrar ilkelerini bağdaştıracak biçimde düzenlenir.”", "1982 Anayasası m.67/6"),
			q2709(7, 18, "Orta", "Anayasa m.71’de yer alan “Mal bildirimi” yükümlülüğü ile ilgili aşağıdaki ifadelerden hangisi doğrudur?", [
				"Mal bildirimi yalnızca bir defaya mahsus olup görev süresi boyunca hiç tekrarlanmaz.",
				"Kamu hizmetine girenlerin mal bildiriminde bulunmaları ve bu bildirimlerin tekrarlanma süreleri kanunla düzenlenir; yasama ve yürütme organlarında görev alanlar bundan istisna edilemez.",
				"Cumhurbaşkanı yardımcıları ve milletvekilleri mal bildiriminden muaftır.",
				"Mal bildirimleri her yıl Resmi Gazete’de tam liste halinde yayımlanmak zorundadır.",
				"Mal bildirimi yalnızca kaymakamlar için öngörülmüştür."
			], 1, "m.71 uyarınca kamu hizmetine girenlerin mal bildirimleri ve tekrarlanma süreleri kanunla düzenlenir; yasama ve yürütme organlarında görev alanlar bundan istisna edilemez.", "1982 Anayasası m.71"),
			q2709(7, 19, "İleri", "Anayasa m.69/4 uyarınca Cumhuriyet Başsavcılığının siyasi partilerin tüzük, program ve kurucularının hukuki durumunu denetleme yetkisiyle ilgili doğru bilgi hangisidir?", [
				"Parti kurulmadan önce ön izin belgesi verir.",
				"Kurulan partilerin tüzük ve programlarının ve kurucularının hukuki durumlarının Anayasa ve kanun hükümlerine uygunluğunu kuruluşlarını takiben ve öncelikle denetler; ayrıca faaliyetlerini de takip eder.",
				"Doğrudan kendi kararıyla partiyi temelli kapatabilir.",
				"Denetim sonucunda yalnızca TBMM Başkanlığına gizli rapor sunar.",
				"Sadece mali bilançoları inceler."
			], 1, "m.69/4 uyarınca Yargıtay Cumhuriyet Başsavcılığı kurulan partilerin tüzük, program ve kurucularının hukuki durumlarını kuruluşu takiben öncelikle denetler ve faaliyetlerini takip eder; kapatma kararı verme yetkisi ise Anayasa Mahkemesine aittir.", "1982 Anayasası m.69/4"),
			q2709(7, 20, "İleri", "Anayasa m.74/2’de dilekçe hakkının kullanılmasının ardından “kendileriyle ilgili başvurmaların sonucu, gecikmeksizin dilekçe sahiplerine yazılı olarak bildirilir” hükmü 2001 değişikliği ile nasıl güçlendirilmiştir?", [
				"Önceden sonuç bildirme zorunluluğu yoktu veya yazılı bildirim şartı sınırlıydı; 2001’de gecikmeksizin yazılı bildirim zorunluluğu “kendileriyle ilgili” başvurular için açık anayasal güvenceye bağlandı.",
				"Dilekçe hakkı 2001’de yalnızca milletvekillerine özgülenmiştir.",
				"Yabancıların dilekçe hakkı 2001’de kaldırılmıştır.",
				"TBMM Dilekçe Komisyonu 2001’de lağvedilmiştir.",
				"Bilgi edinme hakkı 2001’de yürürlükten kaldırılmıştır."
			], 0, "2001 değişikliği ile m.74’e karşılıklılık şartıyla ikamet eden yabancılar eklenmiş ve kendileriyle ilgili başvuruların sonucunun “gecikmeksizin yazılı olarak” bildirilmesi açık anayasal hükme bağlanmıştır (2010’da da bilgi edinme ve KDK eklenmiştir).", "1982 Anayasası m.74")
		]
	},
	{
		id: "anayasa-2709-test-08",
		testNumber: 8,
		title: "Test 08 · Yasama I: TBMM, Seçimler ve Milletvekilliği",
		articleRange: "m. 75–86",
		focusSummary: "600 milletvekili, seçilme yeterliliği, 5 yıllık dönem ve ara seçim kuralları, YSK, milletvekilliğinin bağdaşmazlığı, yasama dokunulmazlığı/sorumsuzluğu ve düşme.",
		durationMinutes: 25,
		questions: [
			q2709(8, 1, "Orta", "2017 Anayasa değişikliği sonrasında TBMM üye sayısı ve seçilme yaşıyla ilgili Anayasa m.75 ve m.76’da öngörülen güncel kurallar aşağıdakilerden hangisidir?", [
				"550 milletvekili – 25 yaşını doldurmuş olmak",
				"600 milletvekili – 18 yaşını doldurmuş olmak",
				"600 milletvekili – 21 yaşını doldurmuş olmak",
				"650 milletvekili – 18 yaşını doldurmuş olmak",
				"550 milletvekili – 18 yaşını doldurmuş olmak"
			], 1, "2017 değişikliği ile TBMM genel oyla seçilen 600 milletvekilinden oluşur (m.75) ve milletvekili seçilebilme yaşı 18’dir (m.76/1).", "1982 Anayasası m.75, m.76"),
			q2709(8, 2, "İleri", "Anayasa m.76/2’de sayılan milletvekili seçilme engellerinden hangisi açısından mutlak nitelik farklılığı vardır (affedilse dahi seçilememe vs. istisnalar)?", [
				"En az ilkokul mezunu olmamak",
				"Kısıtlı olmak",
				"Askerlikle ilişiği bulunmak (2017 değişikliğiyle “yükümlü olduğu askerlik hizmetini yapmamış olmak” yerine “askerlikle ilişiği olmak”)",
				"Taksirli suçlar hariç toplam bir yıl veya daha fazla hapis ile ağır hapis cezasına hüküm giymiş olmak; zimmet, ihtilas, irtikap, rüşvet, hırsızlık, dolandırıcılık, sahtecilik, inancı kötüye kullanma, dolanlı iflas gibi yüz kızartıcı suçlar ile kaçakçılık, resmi ihale ve alım satımlara fesat karıştırma, Devlet sırlarını açığa vurma, terör eylemlerine katılma ve bu gibi eylemleri tahrik ve teşvik suçlarından biriyle hüküm giymiş olanlar affa uğramış olsalar bile milletvekili seçilemezler.",
				"Kamu hizmetinden yasaklı olmak"
			], 3, "m.76/2’ye göre sayılan yüz kızartıcı ve ağır suçlar ile terör suçlarından hüküm giymiş olanlar affa uğramış olsalar bile milletvekili seçilemezler; buna karşılık taksirli suçlar dışındaki 1 yıl+ hapis cezasında memnu hakların iadesi/af rejimi farklıdır. Ayrıca 2017’de askerlik şartı “askerlikle ilişiği olmak” şeklinde güncellenmiştir.", "1982 Anayasası m.76/2"),
			q2709(8, 3, "İleri", "Anayasa m.76/son uyarınca görevlerinden çekilmedikçe milletvekili adayı olamayacak ve milletvekili seçilemeyecek meslek grupları arasında aşağıdakilerden hangisi yer almaz?", [
				"Hâkimler ve savcılar",
				"Yüksek yargı organları mensupları",
				"Yükseköğretim kurumlarındaki öğretim elemanları ve Yükseköğretim Kurulu üyeleri",
				"Kamu kurum ve kuruluşlarının memur statüsündeki görevlileri ile yaptıkları hizmet bakımından işçi niteliği taşımayan diğer kamu görevlileri ve Silahlı Kuvvetler mensupları",
				"Baroya kayıtlı serbest avukatlar ve serbest ticaret erbabı"
			], 4, "m.76/son kamu görevlileri, hâkimler-savcılar, yüksek yargı mensupları, YÖK üyeleri, öğretim elemanları ve Silahlı Kuvvetler mensuplarının görevlerinden çekilmedikçe aday olamayacağını ve seçilemeyeceğini öngörür; serbest avukatlar ve tacirler çekilme şartına tabi değildir.", "1982 Anayasası m.76/son"),
			q2709(8, 4, "İleri", "2017 Anayasa değişikliği sonrası Anayasa m.77’ye göre TBMM ve Cumhurbaşkanlığı seçimlerinin dönemi ve zamanlaması nasıl düzenlenmiştir?", [
				"TBMM seçimleri dört yılda bir, Cumhurbaşkanlığı seçimleri beş yılda bir ayrı tarihlerde yapılır.",
				"TBMM ve Cumhurbaşkanlığı seçimleri beş yılda bir aynı günde yapılır; süresi biten milletvekili yeniden seçilebilir.",
				"Cumhurbaşkanlığı seçiminde birinci oylamada gerekli çoğunluk sağlanamazsa TBMM seçimi de iptal edilip tekrarlanır.",
				"TBMM seçimleri beş yılda bir, Cumhurbaşkanlığı seçimleri yedi yılda bir yapılır.",
				"Milletvekilleri en fazla iki dönem seçilebilir."
			], 1, "Anayasa m.77 uyarınca TBMM ve Cumhurbaşkanlığı seçimleri 5 yılda bir aynı günde yapılır. Cumhurbaşkanlığı seçiminde birinci oylamada salt çoğunluk sağlanamazsa m.101’e göre ikinci oylama yalnızca Cumhurbaşkanlığı için iki hafta sonra yapılır.", "1982 Anayasası m.77, m.101"),
			q2709(8, 5, "İleri", "Anayasa m.78’de düzenlenen seçimlerin geriye bırakılması ve ara seçimler kurallarına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Savaş sebebiyle yeni seçimlerin yapılmasına imkân görülmezse, TBMM seçimlerin bir yıl geriye bırakılmasına karar verebilir.",
				"Geri bırakma sebebi ortadan kalkmamışsa, erteleme kararındaki usule göre bu işlem tekrarlanabilir.",
				"TBMM üyeliklerinde boşalma olması halinde ara seçime gidilir; ara seçim her seçim döneminde bir defa yapılır ve genel seçime bir yıl kala ara seçim yapılamaz.",
				"Boşalan üyeliklerin sayısı üye tamsayısının yüzde beşini (30 milletvekili) bulduğu hallerde, ara seçimlerin üç ay içinde yapılmasına karar verilir; bu zorunlu ara seçim genel seçime bir yıl kalsa bile mutlaka yapılır.",
				"Bir ilin veya seçim çevresinin TBMM’de üyesinin kalmaması halinde boşalmayı takip eden doksan günden sonraki ilk pazar günü ara seçim yapılır (genel seçime 1 yıl kala dahil istisna kapsamındadır)."
			], 3, "m.78/4’e göre boşalan üyelik sayısı üye tamsayısının %5’ini (30’u) bulduğunda 3 ay içinde ara seçim yapılır, ANCAK genel seçimlere bir yıl kala bu durumda ara seçim yapılamaz! Buna karşılık bir ilin/seçim çevresinin hiç üyesi kalmaması halinde (m.78/5) 90 günden sonraki ilk pazar günü ara seçim yapılır (burada yalnızca genel seçimlere 1 yıl kalma yasağı istisnası m.78/5 içinde 90 gün kuralıyla işler).", "1982 Anayasası m.78"),
			q2709(8, 6, "Orta", "Anayasa m.79 uyarınca Yüksek Seçim Kurulunun (YSK) yapısı ve kararlarının hukuki niteliği hakkında aşağıdakilerden hangisi doğrudur?", [
				"YSK 7 asıl ve 4 yedek üyeden oluşur; üyelerin 6’sını Yargıtay, 5’ini Danıştay seçer ve kararları aleyhine Anayasa Mahkemesine bireysel başvuru yapılabilir.",
				"YSK 7 asıl ve 4 yedek üyeden oluşur; üyelerin altısı Yargıtay, beşi Danıştay Genel Kurullarınca kendi üyeleri arasından seçilir ve Kurulun kararları aleyhine başka bir mercie başvurulamaz.",
				"YSK üyelerinin tamamını Cumhurbaşkanı atar ve TBMM onaylar.",
				"YSK kararlarına karşı 10 gün içinde Danıştayda iptal davası açılabilir.",
				"YSK sadece Cumhurbaşkanlığı seçimlerinin denetimini yapar; mahalli idare seçimleri valiliklerce yönetilir."
			], 1, "Anayasa m.79’a göre YSK 7 asıl + 4 yedek (toplam 11) üyeden oluşur: 6’sı Yargıtay, 5’i Danıştay Genel Kurullarınca kendi üyeleri arasından seçilir. Kurulun kararları kesindir, başka hiçbir mercie başvurulamaz (bireysel başvuru dahil).", "1982 Anayasası m.79"),
			q2709(8, 7, "Orta", "Anayasa m.80 ve m.81 uyarınca “Milletin temsili” ve “Andiçme” hakkında aşağıdaki ifadelerden hangisi doğrudur?", [
				"Milletvekilleri yalnızca seçildikleri seçim bölgesini ve seçmenlerini temsil ederler.",
				"TBMM üyeleri, seçildikleri bölgeyi veya kendilerini seçenleri değil, bütün Milleti temsil ederler.",
				"Andiçmekten imtina eden milletvekili yasama oylamalarına katılabilir, ancak komisyonlarda görev alamaz.",
				"Milletvekilleri Cumhurbaşkanı huzurunda tek tek yemin eder.",
				"Andiçme metni her yasama dönemi başında TBMM İçtüzüğüyle değiştirilebilir."
			], 1, "m.80: “Türkiye Büyük Millet Meclisi üyeleri, seçildikleri bölgeyi veya kendilerini seçenleri değil, bütün Milleti temsil ederler.” m.81 andiçme metnini Anayasa metni olarak sabitler.", "1982 Anayasası m.80, m.81"),
			q2709(8, 8, "İleri", "Anayasa m.82’de düzenlenen “Üyelikle bağdaşmayan işler” kapsamı dikkate alındığında bir milletvekili aşağıdaki görevlerden hangisini üstlenemez?", [
				"Devlet ve diğer kamu tüzel kişilerinde ve bunlara bağlı kuruluşlarda yönetim kurulu üyeliği veya ücretli memurluk",
				"TBMM’de ihtisas komisyonu üyeliği",
				"Bir siyasi partinin merkez yönetim organında görev alma",
				"TBMM tarafından oluşturulan uluslararası parlamenter asamble temsilciliği",
				"Seçim bölgesinde seçmenlerle bilgilendirme toplantıları yapma"
			], 0, "m.82/1 uyarınca milletvekilleri Devlet ve diğer kamu tüzel kişilerinde, bunlara bağlı kuruluşlarda, kamu iktisadi teşebbüslerinde vb. yönetim ve denetim kurulu üyeliği, ücretli iş ve memurluk alamaz; yürütme organının teklif, inha, atama veya onamasına bağlı resmi/özel herhangi bir işle görevlendirilemez.", "1982 Anayasası m.82"),
			q2709(8, 9, "İleri", "Anayasa m.83/1’de düzenlenen “Yasama sorumsuzluğu” (mutlak dokunulmazlık) ile m.83/2’deki “Yasama dokunulmazlığı” (nisbi dokunulmazlık) arasındaki farklar bakımından aşağıdakilerden hangisi yanlıştır?", [
				"Yasama sorumsuzluğu, Meclis çalışmalarındaki oy ve sözlerden ve bunların Meclis dışındaki tekrar ve açığa vurulmasından (Başkanlık Divanınca yasaklanmadıkça) dolayı sorumlu tutulamamayı kapsar; milletvekilliği sona erdikten sonra da devam eder.",
				"Yasama sorumsuzluğu TBMM Genel Kurulu kararıyla kaldırılamaz.",
				"Yasama dokunulmazlığı ceza soruşturma ve kovuşturmasına karşı geçici bir koruma sağlar; Meclis kararıyla kaldırılabilir.",
				"Ağır cezayı gerektiren suçüstü hali ile seçimden önce soruşturmasına başlanılmış olmak kaydıyla Anayasa’nın 14. maddesindeki durumlar yasama dokunulmazlığının dışındadır.",
				"Yasama dokunulmazlığı milletvekiline karşı hukuk (tazminat/alacak) davaları açılmasını ve bu davaların görülmesini de tamamen engeller."
			], 4, "Yasama dokunulmazlığı (m.83/2) yalnızca ceza takibatına (tutulma, sorguya çekilme, tutuklanma ve yargılanma) karşı geçici bir engeldir; milletvekili aleyhine özel hukuk davaları açılmasına ve görülmesine engel olmaz. Ayrıca sorumsuzluk (m.83/1) sürekli ve mutlak olup kaldırılamaz; dokunulmazlık ise geçicidir ve kaldırılabilir.", "1982 Anayasası m.83"),
			q2709(8, 10, "İleri", "Anayasa m.83/3–4 uyarınca, seçimden önce veya sonra verilmiş bir ceza hükmünün milletvekili hakkında yerine getirilmesi ve zamanaşımı süresiyle ilgili kural nedir?", [
				"Ceza hükmü derhal cezaevinde infaz edilir ve milletvekilliği kendiliğinden sona erer.",
				"Ceza hükmünün yerine getirilmesi üyelik sıfatının sona ermesine bırakılır; üyelik süresince zamanaşımı işlemez.",
				"Üyelik süresince zamanaşımı işlemeye devam eder; süre dolarsa ceza düşer.",
				"Tekrar seçilen milletvekili hakkında önceki yasama döneminden kalan dokunulmazlık kaldırma kararı kendiliğinden geçerli olur.",
				"Cumhurbaşkanı onayı olmadan dokunulmazlığı kaldırılmış milletvekili yargılanamaz."
			], 1, "m.83/3–4 uyarınca seçimden önce veya sonra verilmiş bir ceza hükmünün yerine getirilmesi üyelik sıfatının sona ermesine bırakılır; üyelik süresince zamanaşımı işlemez. Tekrar seçilen milletvekili hakkında soruşturma ve kovuşturma Meclisin yeniden dokunulmazlığını kaldırmasına bağlıdır (m.83/5).", "1982 Anayasası m.83/3–5"),
			q2709(8, 11, "İleri", "Anayasa m.84 çerçevesinde “milletvekilliğinin düşmesi” hallerinden hangisinde TBMM Genel Kurulunda oylama yapılmaksızın yalnızca Genel Kurula bildirim ile düşme gerçekleşir?", [
				"Milletvekilliğinden istifa etmesi halinde",
				"Milletvekilliğiyle bağdaşmayan görevde ısrar etmesi halinde",
				"Meclis çalışmalarına özürsüz ve izinsiz olarak bir ay içinde toplam beş birleşim günü katılmaması halinde",
				"Milletvekilliğine engel bir suçtan kesin hüküm giymesi veya kısıtlanması halinde",
				"Partisinin temelli kapatılmasına beyan ve eylemleriyle sebep olması halinde"
			], 3, "m.84/2’ye göre milletvekilliğinin kesin hüküm giyme veya kısıtlanma halinde düşmesi, bu husustaki kesin mahkeme kararının Genel Kurula bildirilmesiyle gerçekleşir (oylama yapılmaz). İstifada salt oylama, bağdaşmazlıkta gizli oylama, devamsızlıkta üye tamsayısının salt çoğunluğu (301) oylaması yapılır; 2010 değişikliği ile parti kapatmada düşme (m.84/son) yürürlükten kaldırılmıştır.", "1982 Anayasası m.84"),
			q2709(8, 12, "İleri", "Anayasa m.84/4’e göre devamsızlık nedeniyle milletvekilliğinin düşmesine karar verilebilmesi için aranan devamsızlık süresi ve TBMM Genel Kurulu karar yeter sayısı nedir?", [
				"Bir ay içinde toplam 3 birleşim günü – Katılanların salt çoğunluğu",
				"Bir ay içinde toplam 5 birleşim günü – Üye tamsayısının salt çoğunluğu (301)",
				"Bir yasama yılı içinde toplam 10 birleşim günü – Üye tamsayısının 3/5’i",
				"Bir ay içinde toplam 5 birleşim günü – Üye tamsayısının 2/3’ü",
				"Art arda 7 birleşim günü – Katılanların salt çoğunluğu"
			], 1, "m.84/4: “Meclis çalışmalarına özürsüz veya izinsiz olarak bir ay içinde toplam beş birleşim günü katılmayan milletvekilinin milletvekilliğinin düşmesine, durumun Meclis Başkanlık Divanınca tespit edilmesi üzerine, Genel Kurulca üye tamsayısının salt çoğunluğunun kararıyla karar verilebilir.”", "1982 Anayasası m.84/4"),
			q2709(8, 13, "İleri", "Anayasa m.85 uyarınca milletvekilliğinin düşmesi (m.84/1, 3, 4) veya yasama dokunulmazlığının kaldırılması kararına karşı Anayasa Mahkemesine iptal başvurusu kim tarafından, kaç gün içinde yapılır ve AYM ne kadar sürede kesin karar verir?", [
				"Sadece ilgili milletvekili – 10 gün içinde – AYM 30 gün içinde karar verir",
				"İlgili milletvekili veya bir diğer milletvekili – kararın alındığı tarihten itibaren 7 gün içinde – AYM 15 gün içinde kesin karara bağlar",
				"En az 120 milletvekili – Resmi Gazete’den itibaren 60 gün içinde – AYM 6 ayda karar verir",
				"TBMM Başkanı – 5 gün içinde – YSK 10 gün içinde karar verir",
				"İlgili siyasi parti grubu – 15 gün içinde – AYM 30 gün içinde karar verir"
			], 1, "m.85’e göre kararın alındığı tarihten başlayarak 7 gün içinde ilgili milletvekili veya bir diğer milletvekili, Anayasa’ya, kanuna veya İçtüzüğe aykırılığı iddiasıyla iptal istemiyle AYM’ye başvurabilir; AYM iptal istemini 15 gün içinde kesin karara bağlar.", "1982 Anayasası m.85"),
			q2709(8, 14, "Orta", "Anayasa m.84 kapsamında aşağıdaki hangi halde düşme kararına karşı m.85 uyarınca Anayasa Mahkemesine iptal başvurusu yapılamaz?", [
				"İstifa nedeniyle Genel Kurulca düşme kararı verilmesi",
				"Bağdaşmayan görevde ısrar nedeniyle gizli oyla düşme kararı verilmesi",
				"Devamsızlık nedeniyle üye tamsayısının salt çoğunluğuyla düşme kararı verilmesi",
				"Kesin hüküm giyme veya kısıtlanma nedeniyle mahkeme kararının Genel Kurula bildirilmesi suretiyle düşme gerçekleşmesi",
				"Yasama dokunulmazlığının Genel Kurul kararıyla kaldırılması"
			], 3, "m.85 yalnızca yasama dokunulmazlığının kaldırılmasına veya m.84/1 (istifa), m.84/3 (bağdaşmaz görev), m.84/4 (devamsızlık) hallerindeki TBMM kararlarına karşı AYM başvurusuna açıktır; m.84/2’deki kesin mahkeme kararının bildirilmesi bir Meclis kararı olmadığı için m.85 kapsamında değildir.", "1982 Anayasası m.84, m.85"),
			q2709(8, 15, "İleri", "2017 Anayasa değişikliği ile Anayasa m.79’da düzenlenen seçim kurulları dışında m.82/son ve m.106 bağlamında bir milletvekilinin Cumhurbaşkanı yardımcısı veya bakan olarak atanmasının hukuki sonucu nedir?", [
				"Hem milletvekilliğini hem bakanlık görevini aynı anda yürütür.",
				"Türkiye Büyük Millet Meclisi üyeliği sona erer.",
				"Milletvekilliği askıya alınır; bakanlıktan ayrılınca TBMM’ye geri döner.",
				"TBMM Genel Kurulunun gizli oyuyla karar verilir.",
				"Anayasa Mahkemesinden izin alınarak çifte görev yapılır."
			], 1, "Anayasa m.106/4 (2017 değişikliği): “Türkiye Büyük Millet Meclisi üyeleri, Cumhurbaşkanı yardımcısı veya bakan olarak atanırlarsa üyelikleri sona erer.” Bu, sert kuvvetler ayrılığının sonucudur.", "1982 Anayasası m.106/4"),
			q2709(8, 16, "İleri", "Anayasa m.86’da düzenlenen milletvekillerinin “ödenek, yolluk ve emeklilik” haklarına ilişkin anayasal sınırlar arasında aşağıdakilerden hangisi yer alır?", [
				"TBMM üyelerinin ödenek ve yollukları Cumhurbaşkanlığı Kararnamesiyle belirlenir.",
				"Ödeneğin aylık tutarı en yüksek Devlet memurunun almakta olduğu miktarı, yolluk da ödenek miktarının yarısını aşamaz.",
				"Milletvekillerine ödenek ve yolluklardan en çok altı aylığı önceden ödenebilir.",
				"TBMM üyelerinin maaşlarına yılda dört kez kanunsuz zam yapılabilir.",
				"Yolluk tutarı ödenek miktarının iki katı olarak belirlenir."
			], 1, "m.86’ya göre ödenek ve yolluklar kanunla düzenlenir; ödenek en yüksek Devlet memurunun almakta olduğu miktarı, yolluk da ödenek miktarının yarısını aşamaz; en çok üç aylığı önceden ödenebilir.", "1982 Anayasası m.86"),
			q2709(8, 17, "İleri", "2017 Anayasa değişikliği ile Anayasa m.78/2’de “boşalan üyelikler için yedek milletvekilliği” veya ara seçimle ilgili tartışmalarda Anayasa’da kalan mevcut düzenleme hangisidir?", [
				"Her partinin en çok oy alan sonraki adayı otomatik olarak yedek milletvekili sıfatıyla TBMM’ye girer.",
				"Yedek milletvekilliği Anayasa metnine girmemiştir; boşalan üyelikler için Anayasa m.78’deki ara seçim kuralları geçerlidir.",
				"Boşalan her üyelik için mutlaka 15 gün içinde ara seçim yapılır.",
				"Ara seçimler yalnızca Cumhurbaşkanı kararıyla başlatılır.",
				"Sadece bağımsız milletvekillerinin boşalmasında ara seçim yapılır."
			], 1, "2017 değişiklik teklifinde yer alan yedek milletvekilliği hükmü Genel Kurul görüşmelerinde çıkarılmıştır; yürürlükteki m.78’de yalnızca ara seçim kuralları mevcuttur.", "1982 Anayasası m.78"),
			q2709(8, 18, "İleri", "Anayasa m.83/1 uyarınca milletvekilinin Meclis çalışmalarında sarf ettiği sözleri Meclis dışında tekrarlaması veya açığa vurmasının da sorumsuzluk koruması altında sayılmamasının istisnası nedir?", [
				"Cumhurbaşkanının itiraz etmesi",
				"Oturumdaki Başkanlık Divanının teklifi üzerine Meclisçe aksi kararlaştırılmadıkça koruma devam eder; Meclis Başkanlık Divanının teklifi üzerine Meclisçe yasaklanmışsa dışarıda tekrarı sorumsuzluk dışındadır.",
				"Sözlerin televizyonda yayımlanması",
				"Muhalefet partilerinin karşı çıkması",
				"Başsavcılığın yazılı uyarısı"
			], 1, "m.83/1 son cümle: “…oturumdaki Başkanlık Divanının teklifi üzerine Meclisçe başka bir karar alınmadıkça bunları Meclis dışında tekrarlamak ve açığa vurmaktan sorumlu tutulamazlar.”", "1982 Anayasası m.83/1"),
			q2709(8, 19, "Orta", "Anayasa m.77/2’ye göre yeni seçilen TBMM göreve başlayıncaya kadar önceki Meclisin hukuki durumu nedir?", [
				"Seçim kararı alındığı gün önceki Meclis tamamen dağılır.",
				"Yeni Meclis seçilinceye kadar önceki Meclisin üyeliği devam eder; seçimle birlikte önceki Meclis ve Cumhurbaşkanının görev ve yetkileri yenileri göreve başlayıncaya kadar sürer.",
				"Geçici olarak tüm yasama yetkisi Anayasa Mahkemesine devredilir.",
				"Seçim sürecinde kanun çıkarma yetkisi yalnızca YSK’ya geçer.",
				"Önceki Meclis üyeleri seçim ilanı anında dokunulmazlıklarını yitirir."
			], 1, "m.77/3 ve m.116/son uyarınca yenilenmesine karar verilen Meclisin ve Cumhurbaşkanının yetkileri, yeni Meclisin ve Cumhurbaşkanının seçilmesine/göreve başlamasına kadar devam eder.", "1982 Anayasası m.77, m.116"),
			q2709(8, 20, "İleri", "Bir milletvekili hakkında seçimden önce başlatılmış ve Anayasa’nın 14. maddesi kapsamındaki ağır bir suçlamaya dayalı ceza yargılaması sürerken kişi milletvekili seçilmiştir. Anayasa m.83/2’nin istisna hükmü gereği aşağıdaki sonuçlardan hangisi doğar?", [
				"TBMM dokunulmazlığı kaldırmadıkça yargılama her halde durdurulur.",
				"Seçimden önce soruşturmasına başlanılmış olmak kaydıyla Anayasa’nın 14. maddesindeki durumlar yasama dokunulmazlığının dışında olduğundan yargılamaya devam edilebilir.",
				"Kişi andiçtiği anda ceza davası tamamen düşer.",
				"Yalnızca Cumhurbaşkanı onayı ile yargılama durdurulur.",
				"Dava doğrudan Yüce Divana nakledilir."
			], 1, "m.83/2: “Ağır cezayı gerektiren suçüstü hali ve seçimden önce soruşturmasına başlanılmış olmak kaydıyla Anayasanın 14 üncü maddesindeki durumlar bu hükmün dışındadır. Ancak, bu halde yetkili makam durumu hemen ve doğrudan doğruya Türkiye Büyük Millet Meclisine bildirmek zorundadır.”", "1982 Anayasası m.83/2")
		]
	},
	{
		id: "anayasa-2709-test-09",
		testNumber: 9,
		title: "Test 09 · Yasama II: TBMM Görevleri, Kanunlar ve Antlaşmalar",
		articleRange: "m. 87–92",
		focusSummary: "TBMM görev ve yetkileri, kanun teklifi, kanunların Cumhurbaşkanınca yayımlanması/geri gönderilmesi (301 kuralı), milletlerarası antlaşmalar ve savaş/TSK izni.",
		durationMinutes: 25,
		questions: [
			q2709(9, 1, "İleri", "2017 Anayasa değişikliği sonrasında Anayasa m.87’de sayılan TBMM’nin görev ve yetkileri arasından çıkarılmış olan yetki aşağıdakilerden hangisidir?", [
				"Kanun koymak, değiştirmek ve kaldırmak",
				"Bütçe ve kesinhesap kanun tekliflerini görüşmek ve kabul etmek",
				"Para basılmasına ve savaş ilanına karar vermek",
				"Bakanlar Kuruluna belli konularda kanun hükmünde kararname çıkarma yetkisi vermek ile Bakanlar Kurulunu ve bakanları denetlemek",
				"Genel ve özel af ilanına karar vermek"
			], 3, "2017 değişikliği ile Bakanlar Kurulu, KHK çıkarma yetkisi verme ve hükümeti denetleme/güvenoyu mekanizmaları Anayasa m.87’den çıkarılmıştır.", "1982 Anayasası m.87"),
			q2709(9, 2, "İleri", "Anayasa m.87 uyarınca TBMM’nin genel ve özel af ilanına karar verebilmesi için gereken karar yeter sayısı ve bu çoğunluğun niteliği nedir?", [
				"Toplantıya katılanların salt çoğunluğu",
				"TBMM üye tamsayısının salt çoğunluğu (301)",
				"TBMM üye tamsayısının beşte üç çoğunluğu (360)",
				"TBMM üye tamsayısının üçte iki çoğunluğu (400)",
				"Üye tamsayısının dörtte birinin bir fazlası (151)"
			], 2, "Anayasa m.87 uyarınca genel ve özel af ilanına TBMM üye tamsayısının 3/5 çoğunluğu (600 × 3/5 = 360) ile karar verilir; ayrıca m.169/3 gereği orman suçları için genel ve özel af çıkarılamaz.", "1982 Anayasası m.87, m.169/3"),
			q2709(9, 3, "Orta", "2017 Anayasa değişikliği sonrasında TBMM’ye kanun teklif etmeye yetkili olanlar kimlerdir (m.88)?", [
				"Cumhurbaşkanı ve milletvekilleri birlikte",
				"Yalnızca milletvekilleri (bütçe ve kesinhesap kanunu teklifleri m.161 gereği Cumhurbaşkanınca sunulur)",
				"Yalnızca TBMM siyasi parti grupları",
				"En az yirmi milletvekili ve bakanlar",
				"Cumhurbaşkanı yardımcıları ve yüksek mahkemeler"
			], 1, "2017 değişikliğiyle m.88 “Kanun teklif etmeye milletvekilleri yetkilidir” şeklinde değiştirilmiştir; Bakanlar Kurulunun “kanun tasarısı” verme yetkisi kaldırılmıştır (bütçe ve kesinhesap teklifleri ise m.161 gereği Cumhurbaşkanınca TBMM’ye sunulur).", "1982 Anayasası m.88, m.161"),
			q2709(9, 4, "İleri", "Anayasa m.89’da düzenlenen kanunların Cumhurbaşkanınca yayımlanması veya TBMM’ye geri gönderilmesi usulüyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Cumhurbaşkanı, Türkiye Büyük Millet Meclisince kabul edilen kanunları on beş gün içinde yayımlar.",
				"Yayımlanmasını kısmen veya tamamen uygun bulmadığı kanunları, bir daha görüşülmek üzere, bu hususta gösterdiği gerekçe ile birlikte aynı süre içinde TBMM’ye geri gönderir.",
				"Bütçe kanunları geri gönderme hükmünün dışındadır; Cumhurbaşkanı bütçe kanunlarını geri gönderemez.",
				"TBMM, geri gönderilen kanunu üye tamsayısının salt çoğunluğuyla (301) aynen kabul ederse, kanun Cumhurbaşkanınca yayımlanır.",
				"Cumhurbaşkanınca kısmen uygun bulunmama durumunda TBMM yalnız uygun bulunmayan maddeleri değil kanunun tamamını yeniden oylamak zorundadır ve her halde 360 oyla kabul gerekir."
			], 4, "m.89/2–3’e göre Cumhurbaşkanı kısmen uygun bulmama halinde TBMM yalnızca uygun bulunmayan maddeleri görüşebilir. Aynen kabul için 2017 değişikliği ile “üye tamsayısının salt çoğunluğu” (301) şartı getirilmiştir (360 değil!). Meclis geri gönderilen kanunda yeni bir değişiklik yaparsa Cumhurbaşkanı değiştirilen kanunu tekrar Meclise geri gönderebilir.", "1982 Anayasası m.89"),
			q2709(9, 5, "İleri", "Cumhurbaşkanı, TBMM tarafından kabul edilen bir kanunu 15 günlük inceleme süresinin 10. gününde gerekçesiyle birlikte TBMM’ye geri göndermiştir. TBMM geri gönderilen kanunda hiçbir değişiklik yapmadan üye tamsayısının salt çoğunluğuyla (301) kanunu aynen kabul etmiştir. Ancak TBMM metindeki bir kelimede maddi düzeltme niteliğini aşan yeni bir değişiklik ekleseydi hukuki sonuç ne olurdu?", [
				"Cumhurbaşkanı hiçbir durumda tekrar geri gönderemezdi.",
				"Yeni bir değişiklik yapıldığından Cumhurbaşkanı değiştirilen kanunu tekrar Meclise geri gönderebilirdi.",
				"Kanun kendiliğinden Anayasa Mahkemesine havale edilirdi.",
				"Yüksek Seçim Kurulu halkoylamasına sunardı.",
				"Kanun beş yıl yürürlüğe giremezdi."
			], 1, "m.89/3 son cümle: “Meclis, geri gönderilen kanunda yeni bir değişiklik yaparsa, Cumhurbaşkanı değiştirilen kanunu tekrar Meclise geri gönderebilir.”", "1982 Anayasası m.89/3"),
			q2709(9, 6, "İleri", "Anayasa m.90 uyarınca milletlerarası antlaşmaların onaylanmasını uygun bulma usulü ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Türkiye Cumhuriyeti adına yabancı devletlerle ve milletlerarası kuruluşlarla yapılacak antlaşmaların onaylanması, Türkiye Büyük Millet Meclisinin onaylamayı bir kanunla uygun bulmasına bağlıdır.",
				"Ekonomik, ticari veya teknik ilişkileri düzenleyen ve süresi bir yılı aşmayan antlaşmalar, Devlet Maliyesi bakımından bir yüklenme getirmemek, kişi hallerine ve Türklerin yabancı memleketlerdeki mülkiyet haklarına dokunmamak şartıyla, yayımlanma ile yürürlüğe konabilir; bu takdirde antlaşmalar yayımlarından başlayarak iki ay içinde TBMM’nin bilgisine sunulur.",
				"Milletlerarası bir antlaşmaya dayanan uygulama antlaşmaları ile kanunun verdiği yetkiye dayanılarak yapılan ekonomik, ticari, teknik veya idari antlaşmaların TBMM’ce uygun bulunması zorunluluğu yoktur; ancak bu fıkraya göre yapılan ekonomik, ticari veya özel kişilerin haklarını ilgilendiren antlaşmalar, yayımlanmadan yürürlüğe konulamaz.",
				"Türk kanunlarına değişiklik getiren her türlü antlaşmanın yapılmasında birinci fıkradaki kanunla uygun bulma şartı aranmaz; Cumhurbaşkanı kararı tek başına yeterlidir.",
				"Usulüne göre yürürlüğe konulmuş milletlerarası antlaşmalar kanun hükmündedir ve bunlar hakkında Anayasa’ya aykırılık iddiası ile Anayasa Mahkemesine başvurulamaz."
			], 3, "m.90/4 uyarınca Türk kanunlarına değişiklik getiren her türlü antlaşmanın yapılmasında m.90/1 hükmü (TBMM’nin onaylamayı bir kanunla uygun bulması) zorunlu olarak uygulanır.", "1982 Anayasası m.90"),
			q2709(9, 7, "İleri", "Anayasa m.90/5 uyarınca milletlerarası antlaşmaların iç hukuktaki yeri ve Anayasa Mahkemesi denetimiyle ilgili doğru eşleştirme hangisidir?", [
				"Antlaşmalar aleyhine AYM’de 60 gün içinde iptal davası açılabilir.",
				"Usulüne göre yürürlüğe konulmuş milletlerarası antlaşmalar kanun hükmündedir; bunlar hakkında Anayasa’ya aykırılık iddiası ile AYM’ye başvurulamaz; temel hak ve özgürlüklere ilişkin antlaşmalarla kanunların aynı konuda farklı hüküm içermesi halinde antlaşma hükümleri esas alınır.",
				"Bütün antlaşmalar yönetmelik hükmündedir.",
				"Antlaşmaların uygun bulma kanunları hakkında da AYM’ye kesinlikle iptal davası açılamaz.",
				"Ekonomik antlaşmalar kanunlardan üstündür; insan hakları antlaşmaları kanunların altındadır."
			], 1, "m.90/5 uyarınca usulüne göre yürürlüğe konulmuş milletlerarası antlaşmalar kanun hükmündedir, haklarında AYM’ye başvurulamaz (uygun bulma kanununun kendisi hakkında dava açılabildiği doktrin ve AYM pratiğince tartışılmakla birlikte bizzat antlaşma metni denetim dışıdır) ve temel hak antlaşmalarıyla kanun çatışmasında antlaşma hükümleri esas alınır.", "1982 Anayasası m.90/5"),
			q2709(9, 8, "Orta", "Anayasa m.92’de düzenlenen “Savaş hali ilanı ve silahlı kuvvet kullanılmasına izin verme” yetkisi kime aittir ve hangi durumda Cumhurbaşkanı kendiliğinden TSK’nın kullanılmasına karar verebilir?", [
				"Yetki TBMM’nindir; TBMM tatilde veya ara vermede iken ülkenin ani bir silahlı saldırıya uğraması ve bu sebeple silahlı kuvvet kullanılmasına derhal karar verilmesinin kaçınılmaz olması halinde Cumhurbaşkanı da TSK’nın kullanılmasına karar verebilir.",
				"Yetki tamamen Cumhurbaşkanınındır; TBMM’nin hiç izni gerekmez.",
				"Yetki Milli Güvenlik Kurulunundur.",
				"Yetki TBMM Başkanınındır.",
				"Yabancı ülkelere TSK gönderilmesi için TBMM kararı gerekmez, sadece Bakanlık onayı yeterlidir."
			], 0, "m.92 uyarınca milletlerarası hukukun meşru saydığı hallerde savaş hali ilanına ve TSK’nın yabancı ülkelere gönderilmesine veya yabancı silahlı kuvvetlerin Türkiye’de bulunmasına izin verme yetkisi TBMM’nindir; ancak TBMM tatil veya ara vermedeyken ülkenin ani silahlı saldırıya uğraması halinde derhal karar verilmesi kaçınılmazsa Cumhurbaşkanı da TSK’nın kullanılmasına karar verebilir.", "1982 Anayasası m.92"),
			q2709(9, 9, "İleri", "Anayasa m.88/2 uyarınca kanun tekliflerinin TBMM’de görüşülme usul ve esasları ne ile düzenlenir?", [
				"Cumhurbaşkanlığı Kararnamesiyle",
				"TBMM İçtüzüğüyle",
				"Yüksek Seçim Kurulu kararıyla",
				"Anayasa Mahkemesi İçtüzüğüyle",
				"5018 sayılı Kanunla"
			], 1, "m.88/2: “Kanun tekliflerinin Türkiye Büyük Millet Meclisinde görüşülme usul ve esasları İçtüzükle düzenlenir.”", "1982 Anayasası m.88/2"),
			q2709(9, 10, "Orta", "2017 Anayasa değişikliği ile Anayasa’nın 91. maddesi (Kanun hükmünde kararname çıkarma yetkisi verme) ne yapılmıştır?", [
				"KHK çıkarma yetkisi yalnızca Cumhurbaşkanına devredilmiştir.",
				"91. madde yürürlükten kaldırılmıştır; yürütmenin düzenleyici işlemi olarak Cumhurbaşkanlığı Kararnamesi (m.104 ve m.119) öngörülmüştür.",
				"KHK’lar TBMM onayı gerektirmeyen üst kanunlara dönüştürülmüştür.",
				"Sadece mahalli idareler için KHK korunmuştur.",
				"KHK’lar artık Anayasa Mahkemesi denetiminden tamamen muaf tutulmuştur."
			], 1, "2017 tarihli 6771 sayılı Kanunla Anayasa m.91 (Kanun Hükmünde Kararname) tamamen yürürlükten kaldırılmıştır; Cumhurbaşkanlığı Kararnamesi ise m.104/17 ve OHAL dönemi için m.119’da düzenlenmiştir.", "1982 Anayasası m.91 (mülga), m.104/17, m.119"),
			q2709(9, 11, "İleri", "Anayasa m.87 ile m.169/3 birlikte değerlendirildiğinde TBMM’nin 360 (3/5) oyla dahi affedemeyeceği suç grubu hangisidir?", [
				"Vergi kaçakçılığı suçları",
				"Orman suçları",
				"Trafik kabahatleri",
				"Gümrük suçları",
				"Disiplin kabahatleri"
			], 1, "Anayasa m.169/3: “Münhasıran orman suçları için genel ve özel af çıkarılamaz. Ormanları yakmak, ormanı yok etmek veya daraltmak amacıyla işlenen suçlar genel ve özel af kapsamına alınamaz.”", "1982 Anayasası m.87, m.169/3"),
			q2709(9, 12, "İleri", "Anayasa m.89 kapsamında bir kanunun yürürlüğe girmesi için Cumhurbaşkanının kabul edilen kanunu kaç gün içinde yayımlaması gerekir ve kanunun Resmi Gazete’de yayımlanması sonrasında yürürlük tarihi belirtilmemişse ne olur?", [
				"Cumhurbaşkanı 15 gün içinde yayımlar; kanunun kendi metninde ayrı bir yürürlük tarihi öngörülmüşse o tarihte, öngörülmemişse 10 sayılı CBK gereği yayımlandığı gün yürürlüğe girer.",
				"Cumhurbaşkanı 30 gün içinde yayımlar.",
				"Kanun Meclis Genel Kurulunda kabul edildiği an Resmi Gazete’de yayımlanmadan yürürlüğe girer.",
				"Cumhurbaşkanı 15 gün boyunca hiç işlem yapmazsa kanun kendiliğinden reddedilmiş sayılır.",
				"Kanunların yürürlüğü için Anayasa Mahkemesinin ön vizesi şarttır."
			], 0, "m.89/1’e göre Cumhurbaşkanı TBMM’ce kabul edilen kanunları 15 gün içinde yayımlar. (Ayrıca 10 sayılı CBK ile kanunların ve CBK’ların metninde başka tarih belirtilmemişse Resmi Gazete’de yayımlandığı gün yürürlüğe girmesi esası getirilmiştir.)", "1982 Anayasası m.89/1"),
			q2709(9, 13, "İleri", "Anayasa m.90/2 uyarınca süresi bir yılı aşmayan ekonomik, ticari veya teknik nitelikteki antlaşmaların TBMM’nin onaylamayı uygun bulma kanunu olmaksızın yayımlanmayla yürürlüğe konulabilmesinin kümülatif şartları arasında aşağıdakilerden hangisi yoktur?", [
				"Devlet Maliyesi bakımından bir yüklenme getirmemek",
				"Kişi hallerine dokunmamak",
				"Türklerin yabancı memleketlerdeki mülkiyet haklarına dokunmamak",
				"Türk kanunlarına değişiklik getirmemek",
				"Yalnızca Avrupa Konseyi üyesi ülkelerle yapılmış olmak"
			], 4, "m.90/2’de hangi devletlerle yapılacağına dair bölgesel bir sınırlama yoktur; şartlar: süresi 1 yılı aşmama, ekonomik/ticari/teknik olma, Devlet Maliyesine yüklenme getirmeme, kişi hallerine ve yabancı memleketlerdeki Türk mülkiyet haklarına dokunmama, Türk kanunlarına değişiklik getirmeme (m.90/4) ve yayımdan itibaren 2 ay içinde TBMM’nin bilgisine sunulmadır.", "1982 Anayasası m.90/2, m.90/4"),
			q2709(9, 14, "İleri", "Anayasa m.87’de sayılan “mahkemelerce verilip kesinleşen ölüm cezalarının yerine getirilmesine karar vermek” yetkisi hangi yıl yapılan Anayasa değişikliği ile metinden çıkarılmıştır?", [
				"1995 değişikliği",
				"2001 değişikliği",
				"2004 değişikliği (5170 sayılı Kanun)",
				"2010 değişikliği",
				"2017 değişikliği"
			], 2, "2004 tarihli 5170 sayılı Kanunla ölüm cezası Anayasa’dan tamamen kaldırıldığı için m.87’deki “mahkemelerce verilip kesinleşen ölüm cezalarının yerine getirilmesine karar vermek” ibaresi de metinden çıkarılmıştır.", "1982 Anayasası m.87"),
			q2709(9, 15, "Orta", "Anayasa m.90/3 uyarınca kanunun verdiği yetkiye dayanılarak yapılan idari veya teknik antlaşmalar ile ekonomik/ticari veya özel kişilerin haklarını ilgilendiren uygulama antlaşmaları arasındaki fark nedir?", [
				"Ekonomik, ticari veya özel kişilerin haklarını ilgilendirenler yayımlanmadan yürürlüğe konulamaz.",
				"Hiçbiri Resmi Gazete’de yayımlanmaz.",
				"Tüm uygulama antlaşmaları için ayrıca zorunlu halkoylaması gerekir.",
				"İdari antlaşmalar Anayasa Mahkemesi tarafından imzalanır.",
				"Uygulama antlaşmaları beş yılda bir TBMM’de yeniden oylanır."
			], 0, "m.90/3 son cümle: “Ancak, bu fıkraya göre yapılan ekonomik, ticari veya özel kişilerin haklarını ilgilendiren andlaşmalar, yayımlanmadan yürürlüğe konulamaz.”", "1982 Anayasası m.90/3"),
			q2709(9, 16, "İleri", "TBMM, geri gönderilen bir kanunu üye tamsayısının salt çoğunluğuyla (örneğin 305 oyla) aynen kabul ettikten sonra Cumhurbaşkanının hukuki yükümlülüğü nedir (m.89/3)?", [
				"Kanunu tekrar TBMM’ye geri gönderebilir.",
				"Kanunu yayımlamak zorundadır; ancak isterse Resmi Gazete’de yayımladıktan sonra Anayasa Mahkemesine esas veya şekil bakımından iptal davası açabilir.",
				"Kanunu doğrudan halkoylamasına sunar.",
				"Kanunun yürürlüğünü 1 yıl erteleyebilir.",
				"Bütçe komisyonuna iade eder."
			], 1, "m.89/3 uyarınca TBMM geri gönderilen kanunu üye tamsayısının salt çoğunluğuyla (301+) aynen kabul ederse kanun Cumhurbaşkanınca yayımlanır. Ancak Cumhurbaşkanının Anayasa m.148–150 uyarınca yayımlanan kanuna karşı AYM’de iptal davası açma hakkı saklıdır.", "1982 Anayasası m.89/3, m.150"),
			q2709(9, 17, "İleri", "TBMM’nin sahip olduğu aşağıdaki yetkilerden hangisi “kanunla” değil “parlamento kararı” (TBMM kararı) biçiminde tesis edilir?", [
				"Genel ve özel af ilanı (m.87)",
				"Milletlerarası antlaşmaların onaylanmasının uygun bulunması (m.90/1)",
				"TBMM İçtüzüğünün değiştirilmesi ve savaş hali ilanı (m.92, m.95)",
				"Bütçe ve kesinhesap kabulü (m.161)",
				"Yeni bir ilçe kurulması (m.126)"
			], 2, "Af ilanı, antlaşma uygun bulma, bütçe/kesinhesap ve ilçe kurulması kanunla yapılır; TBMM İçtüzüğü, savaş hali ilanı, TSK’nın yabancı ülkeye gönderilmesine izin, dokunulmazlığın kaldırılması, seçimlerin yenilenmesi gibi işlemler parlamento kararıdır.", "1982 Anayasası m.87, m.90, m.92, m.95"),
			q2709(9, 18, "İleri", "Bir milletlerarası insan hakları antlaşmasının hükmü ile yürürlükteki bir Türk kanunu aynı konuda çatıştığında bir idare mahkemesi veya kaymakamlık önündeki uygulamada Anayasa m.90/5 gereği izlenmesi gereken yol nedir?", [
				"Kanun her zaman özel hukuk/kamu hukuku ayrımı olmadan antlaşmayı ilga eder.",
				"Usulüne göre yürürlüğe konulmuş temel hak ve özgürlüklere ilişkin antlaşma hükmü esas alınır.",
				"Mahkeme önce antlaşmanın iptali için AYM’ye somut norm denetimi başvurusu yapmak zorundadır.",
				"Her iki hüküm de uygulanmaz ve TBMM’den yeni kanun beklenir.",
				"İdare yönetmelik çıkararak çatışmayı giderir."
			], 1, "m.90/5 son cümle uyarınca temel hak ve özgürlüklere ilişkin milletlerarası antlaşmalarla kanunların aynı konuda farklı hükümler içermesi nedeniyle çıkabilecek uyuşmazlıklarda milletlerarası antlaşma hükümleri esas alınır ve antlaşma aleyhine AYM’ye başvurulamaz.", "1982 Anayasası m.90/5"),
			q2709(9, 19, "Orta", "Anayasa m.88 uyarınca bir milletvekilinin tek başına kanun teklifi verebilmesine karşılık aşağıdaki tekliflerden hangisi tek bir milletvekili tarafından verilemez?", [
				"İdari yargı sürelerini değiştiren kanun teklifi",
				"Anayasa değişikliği teklifi (en az TBMM üye tamsayısının 1/3’ü = 200 milletvekilinin yazılı teklifi gerekir) ve Merkezi Yönetim Bütçe Kanunu teklifi (Cumhurbaşkanınca sunulur)",
				"Belediye sınırlarını düzenleyen kanun teklifi",
				"Türk Ceza Kanununda değişiklik teklifi",
				"Vergi usulüne ilişkin kanun teklifi"
			], 1, "Olağan kanun tekliflerini tek bir milletvekili bile verebilir (m.88); ancak Anayasa değişikliği teklifi için en az 200 milletvekili (m.175), bütçe ve kesinhesap kanun teklifleri için ise Cumhurbaşkanı yetkilidir (m.161).", "1982 Anayasası m.88, m.161, m.175"),
			q2709(9, 20, "İleri", "Anayasa m.92’nin “Türkiye’nin taraf olduğu milletlerarası antlaşmaların veya milletlerarası nezaket kurallarının gerektirdiği haller dışında, Türk Silahlı Kuvvetlerinin yabancı ülkelere gönderilmesine izin verme” yetkisini TBMM’ye tanımasının temel anayasal anlamı nedir?", [
				"Cumhurbaşkanının Başkomutanlık yetkisinin (m.104/15) TBMM’nin anayasal denge ve izin yetkisiyle dengelenmesi",
				"Genelkurmay Başkanının doğrudan savaş ilan edebilmesi",
				"Milletlerarası antlaşmaların TBMM izni olmadan daima geçersiz kalması",
				"TBMM’nin tüm askeri harekat planlarını bizzat yönetmesi",
				"Anayasa Mahkemesinin savaş kararı alması"
			], 0, "Cumhurbaşkanı TBMM’nin manevi varlığından ayrılmaz Başkomutanlığı temsil eder ve TSK’nın kullanılmasına karar verir (m.104/15); ancak savaş hali ilanı ve TSK’nın yabancı ülkelere gönderilmesi izni (m.92) TBMM’ye bırakılarak kuvvetler arası anayasal denge kurulmuştur.", "1982 Anayasası m.92, m.104/15")
		]
	},
	{
		id: "anayasa-2709-test-10",
		testNumber: 10,
		title: "Test 10 · Yasama III: TBMM Çalışma Düzeni ve Denetim Yolları",
		articleRange: "m. 93–100",
		focusSummary: "Yasama yılı, tatil ve olağanüstü toplantı, Başkanlık Divanı, içtüzük ve siyasi parti grupları, toplantı/karar yeter sayıları, 2017 sonrası bilgi edinme ve denetim yolları.",
		durationMinutes: 25,
		questions: [
			q2709(10, 1, "Orta", "Anayasa m.93 uyarınca Türkiye Büyük Millet Meclisinin olağan toplanma ve tatil düzeniyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?", [
				"TBMM her yıl Ekim ayının ilk günü kendiliğinden toplanır.",
				"Meclis, bir yasama yılında en çok üç ay tatil yapabilir.",
				"Ara verme veya tatil sırasında doğrudan doğruya veya üyelerin beşte birinin (120 milletvekili) yazılı istemi üzerine Meclis Başkanı tarafından toplantıya çağrılır.",
				"Cumhurbaşkanı da doğrudan doğruya TBMM’yi olağanüstü toplantıya çağırabilir.",
				"Ara verme veya tatil sırasında toplanan Mecliste, olağanüstü toplantıyı gerektiren konu görüşülmeden dahi başka konulara geçilmesi zorunludur."
			], 4, "m.93/4’e göre ara verme veya tatil sırasında toplanan TBMM’de, öncelikle bu toplantıyı gerektiren konu görüşülmeden ara verme veya tatile devam edilemez.", "1982 Anayasası m.93"),
			q2709(10, 2, "İleri", "Anayasa m.94’te düzenlenen TBMM Başkanlık Divanı ve Meclis Başkanı seçimiyle ilgili aşağıdaki kurallardan hangisi yanlıştır?", [
				"Başkanlık Divanı, Meclis üyeleri arasından seçilen Meclis Başkanı, Başkanvekilleri, Katip Üyeler ve İdare Amirlerinden oluşur ve Başkanlık Divanı, Meclisteki siyasi parti gruplarının üye sayısı oranında Divana katılmalarını sağlayacak şekilde kurulur.",
				"Başkanlık Divanı için bir yasama döneminde iki seçim yapılır: ilk seçilenlerin görev süresi iki yıl, ikinci devre için seçilenlerin görev süresi üç yıldır (veya seçim döneminin sonuna kadardır).",
				"TBMM Başkanı seçimi gizli oyla yapılır ve beş gün içinde aday gösterilip, aday gösterme süresinin bitiminden itibaren beş gün içinde tamamlanır.",
				"İlk iki oylamada üye tamsayısının üçte iki (400), üçüncü oylamada üye tamsayısının salt çoğunluğu (301) aranır; üçüncü oylamada salt çoğunluk sağlanamazsa dördüncü oylamada en çok oy alan seçilir.",
				"TBMM Başkanı ve Başkanvekilleri, üyesi bulundukları siyasi partinin veya parti grubunun Meclis içindeki ve dışındaki her türlü faaliyetlerine katılabilir ve oturumu yöneten Başkan her halde oy kullanabilir."
			], 4, "m.94/6 uyarınca TBMM Başkanı, Başkanvekilleri, üyesi bulundukları siyasi partinin veya parti grubunun Meclis içinde veya dışındaki faaliyetlerine katılamazlar; ayrıca Başkan ve oturumu yöneten Başkanvekili oy kullanamazlar.", "1982 Anayasası m.94"),
			q2709(10, 3, "Orta", "Anayasa m.95 uyarınca TBMM’de siyasi parti grubu kurabilmek için gereken en az milletvekili sayısı kaçtır?", [
				"10 milletvekili",
				"15 milletvekili",
				"20 milletvekili",
				"25 milletvekili",
				"30 milletvekili"
			], 2, "Anayasa m.95/2: “Siyasi parti grupları, en az yirmi üyeden meydana gelir.”", "1982 Anayasası m.95/2"),
			q2709(10, 4, "İleri", "Anayasa m.96’da öngörülen TBMM Genel Kurulu genel toplantı ve karar yeter sayıları (600 milletvekili üzerinden) aşağıdaki seçeneklerin hangisinde doğru olarak verilmiştir?", [
				"Toplantı yeter sayısı: 200 (1/3) — Karar yeter sayısı: Katılanların salt çoğunluğu, ancak hiçbir halde 151’den (1/4 + 1) az olamaz.",
				"Toplantı yeter sayısı: 301 (salt çoğunluk) — Karar yeter sayısı: 200.",
				"Toplantı yeter sayısı: 151 — Karar yeter sayısı: Katılanların 2/3’ü.",
				"Toplantı yeter sayısı: 120 — Karar yeter sayısı: 150.",
				"Toplantı yeter sayısı: 200 — Karar yeter sayısı: En az 301."
			], 0, "m.96/1: “Türkiye Büyük Millet Meclisi, yapacağı seçimler dahil bütün işlerinde üye tamsayısının en az üçte biri (200) ile toplanır. Anayasada başkaca bir hüküm yoksa toplantıya katılanların salt çoğunluğu ile karar verir; ancak karar yeter sayısı hiçbir şekilde üye tamsayısının dörtte birinin bir fazlasından (151) az olamaz.”", "1982 Anayasası m.96"),
			q2709(10, 5, "İleri", "Bir olağan kanun teklifinin oylamasına TBMM Genel Kurulunda 240 milletvekili katılmış; bunlardan 130’u kabul, 100’ü ret, 10’u çekimser oy vermiştir. Anayasa m.96 uyarınca bu oylamanın hukuki sonucu nedir?", [
				"Katılan 240’ın salt çoğunluğu 121 olup 130 kabul oyu 151’in altında kaldığı için kanun kabul edilmiş sayılmaz (karar yeter sayısı sağlanamamıştır).",
				"130 oy 100 ret oyundan fazla olduğu için kanun kabul edilmiştir.",
				"Çekimser oylar kabul sayıldığı için 140 oy yeterli olur.",
				"Toplantı yeter sayısı 200’ün altında olduğu için oturum geçersizdir.",
				"240’ın salt çoğunluğu 121’den büyük olan 130 ile kanun yürürlüğe girer."
			], 0, "Toplantıya 240 üye katılmıştır (toplantı yeter sayısı 200 sağlanmıştır). Katılanların salt çoğunluğu 121 olmakla birlikte m.96 “karar yeter sayısı hiçbir şekilde üye tamsayısının 1/4’ünün 1 fazlasından (151) az olamaz” dediğinden 130 kabul oyuyla karar alınamaz.", "1982 Anayasası m.96"),
			q2709(10, 6, "İleri", "2017 Anayasa değişikliği ile Anayasa m.98 yeniden düzenlenerek TBMM’nin bilgi edinme ve denetim yolları arasında hangisi korunmuş, hangileri yürürlükten kaldırılmıştır?", [
				"Gensoru ve sözlü soru korunmuş; genel görüşme kaldırılmıştır.",
				"Meclis araştırması, genel görüşme, meclis soruşturması ve yazılı soru korunmuş; gensoru ve sözlü soru kaldırılmıştır.",
				"Yalnızca yazılı soru ve gensoru bırakılmıştır.",
				"Meclis soruşturması kaldırılıp sadece Yüce Divan bırakılmıştır.",
				"Sadece sözlü soru ve meclis araştırması korunmuştur."
			], 1, "2017 değişikliği sonrası m.98’de TBMM’nin bilgi edinme ve denetim yolları: Meclis araştırması, genel görüşme, meclis soruşturması ve yazılı sorudur. Sözlü soru ve gensoru (m.99 mülga) kaldırılmıştır.", "1982 Anayasası m.98, m.99 (mülga), m.100"),
			q2709(10, 7, "İleri", "Anayasa m.98/5 uyarınca “Yazılı soru” kimlere yöneltilebilir ve yazılı olarak en geç kaç gün içinde cevaplandırılmak zorundadır?", [
				"Cumhurbaşkanına yöneltilir; en geç 7 gün içinde cevaplanır.",
				"Cumhurbaşkanı yardımcıları ve bakanlara yazılı olarak sorulur; en geç on beş gün içinde cevaplanır.",
				"Yalnızca TBMM Başkanına yöneltilir; 30 gün içinde cevaplanır.",
				"Valilere ve kaymakamlara yöneltilir; 15 gün içinde cevaplanır.",
				"Cumhurbaşkanı yardımcıları ve bakanlara sorulur; cevaplama süresi 45 gündür."
			], 1, "m.98/5: “Yazılı soru, yazılı olarak en geç on beş gün içinde cevaplanmak üzere milletvekillerinin, Cumhurbaşkanı yardımcıları ve bakanlara yazılı olarak soru sormalarından ibarettir.” (Cumhurbaşkanının kendisine yazılı soru sorulmaz).", "1982 Anayasası m.98/5"),
			q2709(10, 8, "İleri", "Anayasa m.98 uyarınca “Meclis araştırması” kapsamına giremeyen alan aşağıdakilerden hangisidir?", [
				"Ekonomik ve sosyal sorunların incelenmesi",
				"Kamu yatırımlarının verimliliğinin araştırılması",
				"Devlet sırları ile ticari sırlar",
				"Çevre kirliliğinin sebeplerinin araştırılması",
				"Doğal afetlere karşı alınan önlemlerin değerlendirilmesi"
			], 2, "m.98/6’ya göre meclis araştırması, genel görüşme ve yazılı soru önergelerinin verilme şekli, içeriği ve kapsamı ile araştırma usulleri Meclis İçtüzüğü ile düzenlenir; ayrıca TBMM İçtüzüğü ve anayasal sınır gereği Devlet sırları ile ticari sırlar meclis araştırması kapsamının dışındadır.", "1982 Anayasası m.98/6"),
			q2709(10, 9, "Orta", "Anayasa m.97 uyarınca TBMM Genel Kurulu görüşmelerinin açıklığı (aleniyeti) ve yayımlanmasına ilişkin aşağıdakilerden hangisi doğrudur?", [
				"TBMM Genel Kurulundaki görüşmeler gizlidir ve tutanaklar 10 yıl sonra açıklanır.",
				"TBMM Genel Kurulundaki görüşmeler açıktır ve Tutanak Dergisinde tam olarak yayımlanır; ancak TBMM İçtüzük hükümlerine uyarak kapalı oturumlar yapabilir ve bu oturumlardaki görüşmelerin yayımı Meclis kararına bağlıdır.",
				"Kapalı oturum yapılması Anayasa tarafından tamamen yasaklanmıştır.",
				"Açık oturumlardaki görüşmelerin Meclis dışındaki yayımı her zaman Cumhurbaşkanı iznine bağlıdır.",
				"Siyasi parti gruplarının kapalı toplantıları da Tutanak Dergisinde yayımlanır."
			], 1, "m.97 uyarınca TBMM Genel Kurulu görüşmeleri açık olup Tutanak Dergisinde tam yayımlanır; ancak İçtüzüğe uyularak kapalı oturum yapılabilir ve bu oturumların yayımı Meclis kararına bağlıdır. Açık görüşmelerin her türlü vasıtayla yayımı engellenemez.", "1982 Anayasası m.97"),
			q2709(10, 10, "İleri", "Anayasa m.96/2 uyarınca TBMM’de yürütme adına kimler Genel Kurul veya komisyon toplantılarına katılma ve görüş bildirme yetkisine sahiptir?", [
				"Yalnızca Cumhurbaşkanı yardımcıları ve bakanlar değil, Cumhurbaşkanının görevlendirdiği temsilciler de (örneğin bakan yardımcıları veya üst kademe yöneticileri) İçtüzük çerçevesinde oy kullanmaksızın söz alabilirler; ancak m.96/2’de “Cumhurbaşkanı yardımcıları ve bakanlar, TBMM Genel Kurulundaki görüşmelerde oy kullanamazlar” ilkesi esastır.",
				"Cumhurbaşkanı yardımcıları ve bakanlar TBMM’de oy kullanma hakkına sahiptir.",
				"Bakanlar TBMM komisyon toplantılarına hiçbir şekilde giremezler.",
				"Milletvekilleri yürütme adına oy kullanabilirler.",
				"Cumhurbaşkanı her kanun oylamasında kendi oyunu kullanır."
			], 0, "2017 sisteminde Cumhurbaşkanı yardımcıları ve bakanlar TBMM üyesi olamadıkları için (m.106/4) Meclis oylamalarında oy kullanamazlar.", "1982 Anayasası m.96, m.106"),
			q2709(10, 11, "İleri", "Anayasa m.95/1’de düzenlenen TBMM İçtüzüğü hükümleriyle ilgili olarak Anayasa Mahkemesinin yargısal denetim yetkisi hakkında aşağıdakilerden hangisi doğrudur?", [
				"TBMM İçtüzüğü bir parlamento kararı olduğundan Anayasa Mahkemesi denetimine hiçbir biçimde tabi değildir.",
				"TBMM İçtüzüğü (ve İçtüzük niteliğindeki eylemli içtüzük kararları) Anayasa m.148 ve m.150 uyarınca Anayasa Mahkemesinin soyut norm denetimine tabidir.",
				"İçtüzüğe karşı yalnızca itiraz (somut norm denetimi) yoluyla başvurulabilir.",
				"İçtüzük değişiklikleri Danıştay İdari Dava Daireleri Kurulunca denetlenir.",
				"İçtüzük değişikliklerinin yürürlüğe girmesi için Cumhurbaşkanının 15 gün içinde yayımlaması zorunludur."
			], 1, "Anayasa m.148/1 ve m.150’ye göre TBMM İçtüzüğü hakkında (yayımlandıktan itibaren 60 gün içinde) AYM’de iptal davası açılabilir. İçtüzük bir parlamento kararı olmasına rağmen Cumhurbaşkanı onayına tabi olmayan, ancak AYM iptal davasına tabi tutulan istisnai işlemlerdendir (m.148).", "1982 Anayasası m.95, m.148, m.150"),
			q2709(10, 12, "İleri", "Anayasa m.95/2’de yer alan siyasi parti gruplarına ilişkin güvence ve kısıtlamalar arasında aşağıdakilerden hangisi doğrudur?", [
				"En az 20 milletvekilinden oluşan parti grupları Meclis Başkanlık Divanına üye oranı nispetinde katılır; ancak siyasi parti grupları Cumhurbaşkanı yardımcılığı için bağlayıcı karar alır.",
				"Siyasi parti grupları yasama dokunulmazlığının kaldırılması ve meclis soruşturmasıyla ilgili görüşme yapamaz ve karar alamazlar.",
				"Siyasi parti grupları TBMM Başkanı adaylığı gösterebilirler.",
				"Parti grupları Meclis İçtüzüğüne tabi değildir.",
				"Bağımsız milletvekilleri birleşerek siyasi parti grubu kurabilirler."
			], 1, "Anayasa m.83/son ve m.100/son (ilgili m.106) sistematiğinde Meclisteki siyasi parti gruplarında, yasama dokunulmazlığının kaldırılması veya meclis soruşturması hakkında görüşme yapılamaz ve karar alınamaz; ayrıca m.94 gereği siyasi parti grupları Meclis Başkanlığı için aday gösteremezler.", "1982 Anayasası m.83, m.94, m.95"),
			q2709(10, 13, "Orta", "2017 Anayasa değişikliği sonrasında Anayasa m.100’ün akıbeti ne olmuştur?", [
				"Başbakan ve bakanlar hakkında Meclis soruşturmasını düzenleyen 100. madde yürürlükten kaldırılmış; Cumhurbaşkanı hakkındaki soruşturma m.105’te, Cumhurbaşkanı yardımcıları ve bakanlar hakkındaki soruşturma ise m.106’da düzenlenmiştir.",
				"100. madde aynen korunmuştur.",
				"100. madde sadece yerel yönetimler için uyarlanmıştır.",
				"Meclis soruşturması tamamen yasaklanmıştır.",
				"100. madde TBMM Başkanının Yüce Divana sevkini düzenler hale getirilmiştir."
			], 0, "2017 tarihli 6771 sayılı Kanunla m.99 (Gensoru) ve m.100 (Meclis soruşturması) mülga edilmiş; Cumhurbaşkanının cezai sorumluluğu m.105’te, Cumhurbaşkanı yardımcıları ve bakanların cezai sorumluluğu ise m.106’da düzenlenmiştir.", "1982 Anayasası m.99–100 (mülga), m.105, m.106"),
			q2709(10, 14, "İleri", "TBMM’nin ara verme veya tatilde olduğu bir dönemde olağanüstü toplantıya çağrılması konusunda aşağıdaki yetki eşleştirmelerinden hangisi tamamen doğrudur?", [
				"Yalnızca TBMM Başkanı resen çağırır; Cumhurbaşkanı çağıramaz.",
				"Cumhurbaşkanı doğrudan doğruya; TBMM Başkanı da doğrudan doğruya veya üyelerin beşte birinin (120 milletvekili) yazılı istemi üzerine çağırır.",
				"En az 200 milletvekili istemiyle doğrudan AYM Başkanı çağırır.",
				"Sadece siyasi parti grup başkanları ortak imzayla çağırır.",
				"Cumhurbaşkanı yalnızca TBMM’nin 301 oyuyla çağrı yapabilir."
			], 1, "Anayasa m.93/3: “Meclis, ara verme veya tatil sırasında Cumhurbaşkanınca toplantıya çağrılır. Meclis Başkanı da doğrudan doğruya veya üyelerin beşte birinin (120) yazılı istemi üzerine, Meclisi toplantıya çağırır.”", "1982 Anayasası m.93/3"),
			q2709(10, 15, "İleri", "Anayasa m.94’e göre TBMM Başkanlığı seçiminde bir adayın 3. oylamada seçilebilmesi için kaç oy alması gerekir ve Başkan adayları başvurularını kaç gün içinde yapabilirler?", [
				"3. oylamada 360 oy — Adaylık süresi 10 gündür.",
				"3. oylamada 301 oy (üye tamsayısının salt çoğunluğu) — Adaylar Meclisin toplandığı günden itibaren 5 gün içinde Başkanlık Divanına bildirilir ve seçim aday gösterme süresinin bitiminden itibaren 5 gün içinde tamamlanır.",
				"3. oylamada 400 oy — Adaylık süresi 3 gündür.",
				"3. oylamada katılanların salt çoğunluğu — Süre 7 gündür.",
				"3. oylamada 200 oy — Süre 15 gündür."
			], 1, "m.94/3–4: Adaylar Meclisin toplandığı günden itibaren 5 gün içinde Başkanlık Divanına bildirilir; seçim aday gösterme süresinin bitiminden itibaren 5 gün içinde tamamlanır. 1. ve 2. turlarda 400 (2/3), 3. turda 301 (salt çoğunluk) aranır; sağlanamazsa en çok oy alan 2 aday arasında 4. tur yapılır ve en çok oy alan seçilir.", "1982 Anayasası m.94/3–4"),
			q2709(10, 16, "İleri", "Anayasa m.94/2 uyarınca Meclis Başkanlık Divanının oluşumunda aranan “siyasi parti gruplarının üye sayısı oranında katılmaları” ilkesinin amacı nedir?", [
				"Sadece iktidar partisinin Meclis yönetimini elinde tutmasını sağlamak",
				"Yasama yönetiminin çoğulcu ve temsili niteliğini güvence altına almak",
				"Bağımsız milletvekillerine otomatik grup statüsü vermek",
				"Komisyonların tamamen kapatılmasını sağlamak",
				"Cumhurbaşkanının Meclis oturumlarını yönetmesini kolaylaştırmak"
			], 1, "Başkanlık Divanının parti gruplarının üye sayısı oranında oluşturulması Meclis iç yönetiminin çoğulcu temsile dayanmasını güvenceye alır.", "1982 Anayasası m.94/2"),
			q2709(10, 17, "Orta", "TBMM’nin çalışma düzeninde bir milletvekilinin yasama dönemi ile yasama yılı kavramları arasındaki fark aşağıdakilerden hangisidir?", [
				"Yasama dönemi 1 yıl, yasama yılı 5 yıldır.",
				"Yasama dönemi iki genel seçim arasındaki (kural olarak 5 yıllık) süredir; yasama yılı ise 1 Ekim’de başlayıp 30 Eylül’de sona eren bir yıllık dönemdir.",
				"Her ikisi de tam olarak 6 aylık süreleri ifade eder.",
				"Yasama yılı yalnızca bütçe görüşülen 75 günlük süredir.",
				"Yasama dönemi 4 yıl, yasama yılı 2 yıldır."
			], 1, "TBMM seçimleri 5 yılda bir yapıldığı için (m.77) bir yasama dönemi kural olarak 5 yıldır; Meclis her yıl 1 Ekim’de kendiliğinden toplandığından (m.93) 1 Ekim – 30 Eylül arası bir yasama yılıdır.", "1982 Anayasası m.77, m.93"),
			q2709(10, 18, "İleri", "Anayasa m.97 uyarınca TBMM Genel Kurulunda kapalı oturum yapılmasına karar verilebilmesi hangi hukuki metindeki usule göre gerçekleştirilir?", [
				"Cumhurbaşkanlığı Kararnamesi",
				"TBMM İçtüzüğü hükümlerine uyularak Meclis kararıyla",
				"Yargıtay Genel Kurulu kararıyla",
				"Anayasa Mahkemesi izniyle",
				"Yalnızca Milli Güvenlik Kurulu tavsiyesiyle"
			], 1, "m.97/1: “Türkiye Büyük Millet Meclisi Genel Kurulundaki görüşmeler açıktır ve Tutanak Dergisinde tam olarak yayımlanır. Türkiye Büyük Millet Meclisi İçtüzük hükümlerine uyarak kapalı oturumlar yapabilir…”", "1982 Anayasası m.97/1"),
			q2709(10, 19, "İleri", "Anayasa m.96 uyarınca toplantı yeter sayısı (200) ve karar yeter sayısı (katılanların salt çoğunluğu, en az 151) kuralının Anayasa’daki istisnalarından biri aşağıdakilerden hangisi değildir?", [
				"Cumhurbaşkanınca geri gönderilen kanunun aynen kabulü (301)",
				"TBMM’nin seçimlerin yenilenmesine karar vermesi (360)",
				"Genel ve özel af ilanı (360)",
				"Anayasa değişikliğinin kabulü (360 veya 400)",
				"İlk kez görüşülen olağan bir kanun teklifinin maddelerinin oylanması"
			], 4, "Olağan kanun teklifinin Genel Kurulda kabulü m.96 genel kuralına (katılanların salt çoğunluğu, en az 151) tabidir; diğer dört şık Anayasa’da özel nitelikli çoğunluk öngörülen istisnalardır.", "1982 Anayasası m.87, m.89, m.96, m.116, m.175"),
			q2709(10, 20, "İleri", "TBMM Başkanının aşağıdaki yetkilerinden hangisi m.94/6’daki tarafsızlık yükümlülüğüyle doğrudan ilgilidir?", [
				"Başkanın ve oturumu yöneten Başkanvekilinin Meclisteki oylamalarda oy kullanamaması ve parti faaliyetlerine katılamaması",
				"Başkanın her zaman kendi partisi lehine eşitliği bozucu çift oy kullanması",
				"Başkanın bakanları doğrudan görevden alabilmesi",
				"Başkanın yalnızca bütçe oylamasında oy kullanabilmesi",
				"Başkanın siyasi parti genel başkanı olarak kalmaya devam etmesi"
			], 0, "m.94/6 TBMM Başkanı ve Başkanvekillerinin üyesi oldukları partinin Meclis içi/dışı faaliyetlerine katılamayacağını ve Başkan ile oturumu yöneten Başkanvekilinin oy kullanamayacağını öngörerek oturum yönetiminde tarafsızlığı sağlar.", "1982 Anayasası m.94/6")
		]
	},
	{
		id: "anayasa-2709-test-11",
		testNumber: 11,
		title: "Test 11 · Yürütme I: Cumhurbaşkanı, Yardımcıları ve Bakanlar",
		articleRange: "m. 101–108, 117–118",
		focusSummary: "Cumhurbaşkanı nitelikleri ve adaylık (100.000 seçmen / %5 oy / grup), iki turlu seçim, görev-yetkiler, cezai sorumluluk (301/360/400), yardımcılar/bakanlar, DDK ve MGK.",
		durationMinutes: 25,
		questions: [
			q2709(11, 1, "İleri", "2017 Anayasa değişikliği sonrası Anayasa m.101 uyarınca Cumhurbaşkanı seçilme yeterliliği ve aday gösterme usulüne ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Cumhurbaşkanı, kırk yaşını doldurmuş, yükseköğrenim yapmış, milletvekili seçilme yeterliliğine sahip Türk vatandaşları arasından doğrudan halk tarafından seçilir.",
				"Cumhurbaşkanının görev süresi beş yıldır ve bir kimse en fazla iki defa Cumhurbaşkanı seçilebilir.",
				"Siyasi parti grupları, en son yapılan genel seçimlerde toplam geçerli oyların tek başına veya birlikte en az yüzde beşini almış olan siyasi partiler ile en az yüz bin seçmen Cumhurbaşkanlığına aday gösterebilir.",
				"Cumhurbaşkanı seçilen milletvekilinin Türkiye Büyük Millet Meclisi üyeliği devam eder.",
				"Genel oyla yapılacak seçimde geçerli oyların salt çoğunluğunu alan aday Cumhurbaşkanı seçilir; ilk oylamada bu çoğunluk sağlanamazsa bu oylamayı izleyen ikinci pazar günü ikinci oylama yapılır."
			], 3, "Anayasa m.101/4: “Cumhurbaşkanı seçilen milletvekilinin Türkiye Büyük Millet Meclisi üyeliği sona erer.” (Ancak 2017 değişikliği ile “varsa partisi ile ilişiği kesilir” hükmü kaldırılmıştır).", "1982 Anayasası m.101"),
			q2709(11, 2, "İleri", "Cumhurbaşkanlığı seçiminin ikinci oylamasına ilişkin Anayasa m.101/5–6’da yer alan özel kural aşağıdakilerden hangisidir?", [
				"İkinci oylamaya ilk oylamada en çok oy almış bulunan iki aday katılır; bu adaylardan biri çekilirse seçim tamamen iptal edilir ve yeni adaylar beklenir.",
				"İkinci oylamaya katılmaya hak kazanan adaylardan birinin herhangi bir nedenle seçime katılmaması halinde; ikinci oylama, boşalan adaylığın birinci oylamadaki sıraya göre ikame edilmesi suretiyle yapılır; ikinci oylamaya tek adayın kalması halinde bu oylama referandum şeklinde yapılır.",
				"İkinci oylamada yine salt çoğunluk sağlanamazsa TBMM üçüncü oylamayı yapar.",
				"Referandum şeklinde yapılan oylamada geçerli oyların üçte ikisi aranır.",
				"İkinci oylama birinci oylamayı izleyen 45 gün sonra yapılır."
			], 1, "m.101/5–6 uyarınca ikinci oylamaya ilk oylamada en çok oy alan 2 aday katılır. Biri ölür/çekilirse 1. oylamadaki sıraya göre ikame edilir. Tek aday kalırsa oylama referandum şeklinde yapılır ve geçerli oyların salt çoğunluğunu alan aday Cumhurbaşkanı seçilir; oylamada gerekli çoğunluğu alamazsa yalnızca Cumhurbaşkanı seçimi yenilenir.", "1982 Anayasası m.101/5–6"),
			q2709(11, 3, "Orta", "Anayasa m.102–103 kapsamında Cumhurbaşkanının göreve başlaması ve andiçmesiyle ilgili aşağıdaki ifadelerden hangisi doğrudur?", [
				"Cumhurbaşkanı, Yargıtay Büyük Genel Kurulu önünde andiçer.",
				"Cumhurbaşkanı, Türkiye Büyük Millet Meclisi önünde andiçerek görevine başlar; yeni seçilen Cumhurbaşkanı göreve başlayıncaya kadar görev süresi dolan Cumhurbaşkanının görevi devam eder.",
				"Cumhurbaşkanı görevine başlamak için andiçmek zorunda değildir.",
				"Andiçme metni her beş yılda bir Cumhurbaşkanlığı Kararnamesiyle yenilenir.",
				"Cumhurbaşkanının göreve başlamasından önce TBMM’den güvenoyu alması şarttır."
			], 1, "m.101/son, m.103 ve m.104 gereği Cumhurbaşkanı TBMM önünde andiçerek görevine başlar ve yenisi göreve başlayıncaya kadar görev süresi dolanın görevi devam eder.", "1982 Anayasası m.101, m.103"),
			q2709(11, 4, "İleri", "2017 Anayasa değişikliği sonrası Anayasa m.104’te sayılan Cumhurbaşkanının yürütmeye ve genel siyasete ilişkin görev ve yetkileri arasında aşağıdakilerden hangisi bulunmaz?", [
				"Devlet başkanı sıfatıyla Türkiye Cumhuriyetini ve Türk Milletinin birliğini temsil etmek; Anayasa’nın uygulanmasını, Devlet organlarının düzenli ve uyumlu çalışmasını temin etmek",
				"Cumhurbaşkanı yardımcıları ile bakanları atamak ve görevlerine son vermek",
				"Üst kademe kamu yöneticilerini atamak, görevlerine son vermek ve bunların atanmalarına ilişkin usul ve esasları Cumhurbaşkanlığı kararnamesiyle düzenlemek",
				"Yabancı devletlere Türkiye Cumhuriyeti’nin temsilcilerini göndermek, Türkiye Cumhuriyeti’ne gönderilecek yabancı devlet temsilcilerini kabul etmek ve milletlerarası antlaşmaları onaylayıp yayımlamak",
				"Yüksek mahkeme başkanlarını doğrudan görevden almak ve mahkeme kararlarını bozmak"
			], 4, "Cumhurbaşkanı yargı yetkisini kullanamaz ve yargı kararlarını değiştiremez (m.9, m.138); m.104/1–16’da Devlet başkanlığı, yasama/yürütme/yargı ile ilişkili anayasal görev ve yetkiler sayılmıştır.", "1982 Anayasası m.104, m.138"),
			q2709(11, 5, "İleri", "Anayasa m.104/16 uyarınca Cumhurbaşkanının cezai affa ilişkin yetkisi hangi sebeplerle sınırlandırılmıştır?", [
				"Yalnızca genel af ilan edebilir.",
				"Sürekli hastalık, sakatlık ve kocama sebebiyle belirli kişilerin cezalarını hafifletmek veya kaldırmak",
				"Ekonomik suçlardan hüküm giyen herkesi topluca affetmek",
				"TBMM’nin 360 oyu olmadan bile toplu af çıkarmak",
				"Yalnızca disiplin cezalarını kaldırmak"
			], 1, "m.104/16: “Sürekli hastalık, sakatlık ve kocama sebebiyle kişilerin cezalarını hafifletmek veya kaldırmak.” (Genel ve özel af ilanı yetkisi m.87 uyarınca TBMM’ye aittir).", "1982 Anayasası m.87, m.104/16"),
			q2709(11, 6, "İleri", "2017 Anayasa değişikliği ile Anayasa m.105’te yeniden düzenlenen “Cumhurbaşkanının cezai sorumluluğu” (meclis soruşturması ve Yüce Divana sevk) mekanizmasında aranan TBMM yeter sayıları sırasıyla (önerge verme – soruşturma açma kararı – Yüce Divana sevk kararı) hangisidir?", [
				"Önerge: 200 (1/3) — Soruşturma açma: 301 (salt çoğunluk) — Yüce Divana sevk: 360 (3/5)",
				"Önerge: 301 (üye tamsayısının salt çoğunluğu) — Soruşturma açma kararı: 360 (3/5) gizli oyla — Yüce Divana sevk kararı: 400 (2/3) gizli oyla",
				"Önerge: 120 (1/5) — Soruşturma açma: 301 — Yüce Divana sevk: 360",
				"Önerge: 360 — Soruşturma açma: 400 — Yüce Divana sevk: 450",
				"Önerge: 151 — Soruşturma açma: 301 — Yüce Divana sevk: 400"
			], 1, "m.105 uyarınca Cumhurbaşkanı hakkında bir suç işlediği iddiasıyla soruşturma açılması TBMM üye tamsayısının salt çoğunluğunun (301) vereceği önergeyle istenebilir; Meclis önergeyi en geç 1 ay içinde görüşür ve üye tamsayısının 3/5’inin (360) gizli oyuyla soruşturma açılmasına karar verebilir. Komisyon raporu üzerine Yüce Divana sevk kararı ise üye tamsayısının 2/3’ünün (400) gizli oyuyla alınır.", "1982 Anayasası m.105"),
			q2709(11, 7, "İleri", "Anayasa m.105’e göre hakkında soruşturma açılmasına karar verilen Cumhurbaşkanının, seçimleri yenileme yetkisiyle ve görevinin sona ermesiyle ilgili aşağıdaki hükümlerden hangisi doğrudur?", [
				"Hakkında soruşturma açılmasına karar verilen Cumhurbaşkanı hemen Yüce Divana sevk edilmeden görevden düşer.",
				"Hakkında soruşturma açılmasına karar verilen Cumhurbaşkanı seçimlerin yenilenmesine karar veremez; Yüce Divanda seçilmeye engel bir suçtan mahkûm edilen Cumhurbaşkanının görevi sona erer.",
				"Yüce Divana sevk edilen Cumhurbaşkanının görevi sevk kararı anında sona erer.",
				"Cumhurbaşkanı görev süresi bittikten sonra görevdeyken işlediği iddia edilen suçlar için hiçbir zaman soruşturulamaz.",
				"Soruşturma komisyonu üyelerinin tamamını Cumhurbaşkanı belirler."
			], 1, "m.105/4–5: Hakkında soruşturma açılmasına karar verilen Cumhurbaşkanı seçimlerin yenilenmesine karar veremez; Yüce Divanda seçilmeye engel bir suçtan mahkûm edilen Cumhurbaşkanının görevi sona erer; görevi sona erdikten sonra da görev süresince işlediği iddia edilen suçlar hakkında m.105 usulü uygulanır.", "1982 Anayasası m.105/4–6"),
			q2709(11, 8, "İleri", "Anayasa m.106’da düzenlenen “Cumhurbaşkanı yardımcıları, Cumhurbaşkanına vekâlet ve bakanlar” hakkında aşağıdakilerden hangisi yanlıştır?", [
				"Cumhurbaşkanı, seçildikten sonra bir veya daha fazla Cumhurbaşkanı yardımcısı atayabilir.",
				"Cumhurbaşkanlığı makamının herhangi bir nedenle boşalması halinde kırk beş gün içinde Cumhurbaşkanı seçimi yapılır; yenisi seçilene kadar Cumhurbaşkanı yardımcısı Cumhurbaşkanlığına vekâlet eder.",
				"Genel seçime bir yıl veya daha az kalmışsa, TBMM seçimi de Cumhurbaşkanı seçimiyle birlikte yenilenir; genel seçime bir yıldan fazla kalmışsa seçilen Cumhurbaşkanı TBMM seçim tarihine kadar görevine devam eder ve bu kalan süre Cumhurbaşkanı açısından dönemden sayılmaz.",
				"Cumhurbaşkanının hastalık ve yurt dışına çıkma gibi sebeplerle geçici olarak görevinden ayrılması hallerinde, Cumhurbaşkanı yardımcısı Cumhurbaşkanına vekâlet eder.",
				"Cumhurbaşkanı yardımcıları ve bakanlar yalnızca görevleriyle ilgili suçlardan dolayı Yüce Divana sevk edilebilir; görevleriyle ilgili olmayan suçlarda hiç yargılanamazlar ve yasama dokunulmazlıkları yoktur."
			], 4, "m.106/5–9 uyarınca Cumhurbaşkanı yardımcıları ve bakanlar görevleriyle ilgili olmayan suçlarda yasama dokunulmazlığına ilişkin m.83 hükümlerinden yararlanırlar (yani dokunulmazlıkları vardır; kaldırılması ve diğer usul m.106’da düzenlenmiştir)! Görevleriyle ilgili suçlarda ise m.105’teki 301-360-400 usulüyle Yüce Divana sevk edilirler.", "1982 Anayasası m.106"),
			q2709(11, 9, "İleri", "Anayasa m.106/11 uyarınca bakanlıkların kurulması, kaldırılması, görevleri ve yetkileri, teşkilat yapısı ile merkez ve taşra teşkilatlarının kurulması hangi norm ile düzenlenir?", [
				"Yalnızca kanunla",
				"Cumhurbaşkanlığı kararnamesiyle",
				"TBMM İçtüzüğüyle",
				"İçişleri Bakanlığı yönetmeliğiyle",
				"Danıştay kararıyla"
			], 1, "m.106/son: “Bakanlıkların kurulması, kaldırılması, görevleri ve yetkileri, teşkilat yapısı ile merkez ve taşra teşkilatlarının kurulması Cumhurbaşkanlığı kararnamesiyle düzenlenir.” (1 No’lu CBK bunun temel örneğidir).", "1982 Anayasası m.106/11"),
			q2709(11, 10, "Orta", "Anayasa m.106/2–3’e göre Cumhurbaşkanlığı makamının boşalması ve genel seçime bir yıldan fazla süre kalması halinde yapılan ara Cumhurbaşkanlığı seçimini kazanan kişinin bu görev süresi, m.101’deki “en fazla iki defa seçilme” kuralı bakımından nasıl sayılır?", [
				"İki dönemden biri olarak tam sayılır.",
				"TBMM seçim tarihine kadar kalan bu süreyi tamamlayan Cumhurbaşkanı açısından dönemden sayılmaz.",
				"Ancak üç yıldan fazlaysa dönemden sayılır.",
				"TBMM kararıyla dönemden sayılıp sayılmayacağına karar verilir.",
				"Yalnızca ilk kez aday olanlar için dönemden sayılır."
			], 1, "m.106/2: “Genel seçime bir yıldan fazla kalmışsa seçilen Cumhurbaşkanı Türkiye Büyük Millet Meclisi seçim tarihine kadar görevine devam eder. Kalan süreyi tamamlayan Cumhurbaşkanı açısından bu süre dönemden sayılmaz.”", "1982 Anayasası m.106/2"),
			q2709(11, 11, "İleri", "Anayasa m.108’de düzenlenen “Devlet Denetleme Kurulu (DDK)”nun 2017 değişikliği sonrasındaki yetkileri ve görev alanı hakkında aşağıdakilerden hangisi yanlıştır?", [
				"Cumhurbaşkanlığına bağlı olarak kurulan DDK, idarenin hukuka uygunluğunun, düzenli ve verimli şekilde yürütülmesinin ve geliştirilmesinin sağlanması amacıyla inceleme, araştırma, denetleme ve idari soruşturma yapar.",
				"2017 değişikliğiyle DDK’ya doğrudan “idari soruşturma” yapma yetkisi eklenmiştir.",
				"2017 değişikliğiyle Silahlı Kuvvetler de DDK’nın denetim kapsamına alınmıştır.",
				"Yargı organları Devlet Denetleme Kurulunun görev alanının dışındadır.",
				"DDK’nın başkan ve üyeleri Türkiye Büyük Millet Meclisi tarafından gizli oyla seçilir ve DDK kararları yargı hükmü niteliğindedir."
			], 4, "m.108 uyarınca DDK’nın başkan ve üyeleri Cumhurbaşkanınca atanır; işleyişi, üyelerinin görev süresi ve diğer özlük işleri kanunla değil Cumhurbaşkanlığı Kararnamesiyle düzenlenir (m.108/son). Yargı organları görev alanı dışındadır; Silahlı Kuvvetler 2017’de kapsama alınmış, DDK’ya idari soruşturma yetkisi verilmiştir.", "1982 Anayasası m.108"),
			q2709(11, 12, "İleri", "Anayasa m.117’de düzenlenen “Başkomutanlık ve Millî Savunma” hükmüne göre 2017 değişikliği sonrasında Genelkurmay Başkanının atanması ve sorumluluğuyla ilgili doğru bilgi hangisidir?", [
				"Başkomutanlık Başbakan tarafından temsil edilir; Genelkurmay Başkanı TBMM’ye karşı sorumludur.",
				"Başkomutanlık TBMM’nin manevi varlığından ayrılamaz ve Cumhurbaşkanı tarafından temsil olunur; Genelkurmay Başkanı Cumhurbaşkanınca atanır ve yurt savunmasının hazırlanmasından TBMM’ye karşı Cumhurbaşkanı sorumludur.",
				"Genelkurmay Başkanı yalnızca Millî Güvenlik Kurulu tarafından seçilir.",
				"Başkomutanlık yetkisini barış zamanında TBMM Başkanı kullanır.",
				"Cumhurbaşkanı yardımcıları Genelkurmay Başkanının üstüdür."
			], 1, "m.117’ye göre Başkomutanlık TBMM’nin manevi varlığından ayrılamaz ve Cumhurbaşkanınca temsil olunur; Millî güvenliğin sağlanmasından ve Silahlı Kuvvetlerin yurt savunmasına hazırlanmasından TBMM’ye karşı Cumhurbaşkanı sorumludur; Genelkurmay Başkanı Cumhurbaşkanınca atanır.", "1982 Anayasası m.117"),
			q2709(11, 13, "İleri", "2017 Anayasa değişikliği sonrası Anayasa m.118 uyarınca Millî Güvenlik Kurulunun (MGK) oluşumuna ilişkin aşağıdaki üyelerden hangisi MGK’da yer almaz?", [
				"Cumhurbaşkanı ve Cumhurbaşkanı yardımcıları",
				"Adalet, Millî Savunma, İçişleri, Dışişleri Bakanları",
				"Genelkurmay Başkanı, Kara, Deniz ve Hava Kuvvetleri Komutanları",
				"Jandarma Genel Komutanı",
				"Cumhurbaşkanının katılamadığı zamanlarda Kurula Cumhurbaşkanı yardımcısının başkanlık etmesi"
			], 3, "2017 değişikliği ile Jandarma Genel Komutanı MGK üyeliğinden çıkarılmıştır (6771 sayılı Kanunla). Güncel MGK üyeleri: Cumhurbaşkanı (Başkan), Cumhurbaşkanı yardımcıları, Adalet/Millî Savunma/İçişleri/Dışişleri Bakanları, Genelkurmay Başkanı ve Kara-Deniz-Hava Kuvvetleri Komutanlarıdır.", "1982 Anayasası m.118"),
			q2709(11, 14, "Orta", "Anayasa m.118/3 uyarınca Millî Güvenlik Kurulunun kararlarının hukuki niteliği nedir?", [
				"Tüm mahkemeler ve idare için doğrudan bağlayıcı kanun hükmündedir.",
				"Devletin millî güvenlik siyasetinin tayini, tespiti ve uygulanması ile ilgili alınan tavsiye kararlarıdır ve Cumhurbaşkanınca değerlendirilir.",
				"TBMM onayına sunulmadıkça geçersiz kanun teklifleridir.",
				"Resmi Gazete’de yayımlanarak yönetmelik yerine geçerler.",
				"Anayasa Mahkemesinde iptal davasına konu olurlar."
			], 1, "m.118/3–4 uyarınca MGK, Devletin millî güvenlik siyasetiyle ilgili görüşlerini Cumhurbaşkanına bildirir; Kurulun aldığı kararlar tavsiye niteliğinde olup Cumhurbaşkanınca değerlendirilir.", "1982 Anayasası m.118/3–4"),
			q2709(11, 15, "İleri", "Anayasa m.106/4–10 uyarınca Cumhurbaşkanı yardımcıları ve bakanların sorumluluğu ve hukuki statüleri bakımından aşağıdakilerden hangisi doğrudur?", [
				"TBMM’ye karşı siyasal olarak tek tek sorumludurlar ve TBMM gensoruyla düşürebilir.",
				"Cumhurbaşkanı yardımcıları ve bakanlar Cumhurbaşkanına karşı sorumludur; TBMM’nin bu kişileri siyasi güvensizlikle düşürme yetkisi yoktur.",
				"Bakanlar kendi alanlarında Cumhurbaşkanından bağımsız olarak CBK çıkarabilirler.",
				"Milletvekilleri bakan atandıklarında TBMM üyelikleri görev sonuna kadar dondurulur.",
				"Cumhurbaşkanı yardımcıları ve bakanlar milletvekili seçilme yeterliliğine sahip olmak zorunda değildir."
			], 1, "m.106/5 uyarınca Cumhurbaşkanı yardımcıları ve bakanlar Cumhurbaşkanına karşı sorumludur; milletvekili seçilme yeterliliğine sahip olanlar arasından atanırlar ve milletvekili iseler üyelikleri sona erer.", "1982 Anayasası m.106"),
			q2709(11, 16, "İleri", "Anayasa m.101/3 uyarınca en son yapılan milletvekili genel seçimlerinde tek başına %3,5 oy alan A Partisi ile %2,5 oy alan B Partisi, Cumhurbaşkanlığı seçimi için ortak tek bir aday göstermek istemektedir. Anayasal açıdan bu mümkün müdür?", [
				"Hayır; her bir partinin tek başına en az %5 alması şarttır.",
				"Evet; en son yapılan genel seçimlerde toplam geçerli oyların tek başına veya birlikte en az yüzde beşini almış olan siyasi partiler aday gösterebilir.",
				"Hayır; yalnızca TBMM’de grubu bulunan partiler aday gösterebilir.",
				"Evet; ancak yalnızca Anayasa Mahkemesi izin verirse mümkündür.",
				"Hayır; ortak aday ancak 500.000 seçmen imzasıyla gösterilebilir."
			], 1, "m.101/3: “Cumhurbaşkanlığına, siyasi parti grupları, en son yapılan genel seçimlerde toplam geçerli oyların tek başına veya birlikte en az yüzde beşini almış olan siyasi partiler ile en az yüz bin seçmen aday gösterebilir.” %3,5 + %2,5 = %6 >= %5 olduğu için birlikte aday gösterebilirler.", "1982 Anayasası m.101/3"),
			q2709(11, 17, "İleri", "Anayasa m.105/3 ve m.106/8 uyarınca Cumhurbaşkanı veya Cumhurbaşkanı yardımcıları/bakanlar hakkında kurulan Meclis soruşturma komisyonu kaç üyeden oluşur ve çalışma süresi ne kadardır?", [
				"10 üye – 1 ay (ek 1 ay uzatma)",
				"15 üye – raporunu 2 ay içinde Meclis Başkanlığına sunar; bu sürede bitirilemezse 1 aylık yeni ve kesin bir süre verilir.",
				"21 üye – 3 ay",
				"9 üye – 15 gün",
				"15 üye – 6 ay (ek 2 ay uzatma)"
			], 1, "m.105/3 (ve m.106/8) uyarınca soruşturma komisyonu Meclisteki siyasi partilerin güçleri oranında verecekleri adaylar arasından ad çekme suretiyle seçilen 15 kişiden oluşur; raporunu 2 ay içinde sunar, bitirilemezse 1 aylık yeni ve kesin süre verilir.", "1982 Anayasası m.105/3, m.106/8"),
			q2709(11, 18, "İleri", "Anayasa m.106/9 uyarınca görevleriyle ilgili suçlardan dolayı Yüce Divana sevk edilen bir Cumhurbaşkanı yardımcısı veya bakanın görevi hangi aşamada sona erer?", [
				"Yüce Divana sevk kararı alındığı an görevi otomatik olarak sona erer.",
				"Yüce Divanda seçilmeye engel bir suçtan mahkûm edilmesi halinde görevi sona erer.",
				"Soruşturma önergesi verildiği gün sona erer.",
				"Cumhurbaşkanı yardımcısının görevi sevk aşamasında, bakanınki mahkûmiyetle biter.",
				"Mahkûm olsa bile görev süresi dolana kadar devam eder."
			], 1, "m.106/9: “Yüce Divanda seçilmeye engel bir suçtan mahkûm edilen Cumhurbaşkanı yardımcısı veya bakanın görevi sona erer.” (Cumhurbaşkanı ile aynıdır).", "1982 Anayasası m.106/9"),
			q2709(11, 19, "Orta", "2017 Anayasa değişikliği ile Anayasa m.107’de (Cumhurbaşkanlığı Genel Sekreterliği) nasıl bir değişiklik yapılmıştır?", [
				"Genel Sekreterliğin kuruluş ve esaslarının kanunla düzenlenmesi kuralı korunmuştur.",
				"107. madde tamamen yürürlükten kaldırılmıştır (Cumhurbaşkanlığı idari teşkilatı m.104 kapsamında CBK ile düzenlenir hale gelmiştir).",
				"Genel Sekreterlik TBMM Başkanlığına bağlanmıştır.",
				"Genel Sekreterin TBMM tarafından seçileceği öngörülmüştür.",
				"Genel Sekreterlik Danıştaya bağlanmıştır."
			], 1, "2017 tarihli 6771 sayılı Kanunla Anayasa m.107 mülga edilmiştir; Cumhurbaşkanlığı teşkilatı (İdari İşler Başkanlığı dahil) 1 No’lu CBK ile düzenlenmiştir.", "1982 Anayasası m.107 (mülga), m.104"),
			q2709(11, 20, "İleri", "Anayasa m.108 uyarınca aşağıdakilerden hangisi Devlet Denetleme Kurulunun (DDK) görev ve yetki alanı içinde yer alır?", [
				"Anayasa Mahkemesi, Yargıtay ve Danıştay’ın yargısal faaliyetleri",
				"İlk derece mahkemesi hâkimlerinin kararlarının hukuka uygunluğu",
				"Kamu kurum ve kuruluşlarında ve sermayesinin yarısından fazlasına bu kurum ve kuruluşların katıldığı her türlü kuruluşta, kamu kurumu niteliğindeki meslek kuruluşlarında, işçi ve işveren meslek kuruluşlarında ve kamuya yararlı dernekler ile vakıflarda her türlü idari soruşturma, inceleme, araştırma ve denetlemeler",
				"TBMM Genel Kurulunun yasama faaliyetlerinin yerindelik denetimi",
				"Yüksek Seçim Kurulunun seçim uyuşmazlığı kararları"
			], 2, "m.108/1 DDK’nın görev alanını açıkça sayar (2017’de TSK da kapsama dahil edildi ve idari soruşturma yetkisi eklendi); yargı organları ise m.108/2 uyarınca görev alanı dışındadır.", "1982 Anayasası m.108")
		]
	},
	{
		id: "anayasa-2709-test-12",
		testNumber: 12,
		title: "Test 12 · Yürütme II: CBK, Yönetmelikler, Seçim Yenileme ve OHAL",
		articleRange: "m. 104/17, 116, 119, 124",
		focusSummary: "Olağan CBK konu ve sınırları, kanun-CBK çatışması, m.116 seçimlerin yenilenmesi, m.119 OHAL nedenleri-süreleri-TBMM onayı, OHAL CBK rejimi ve m.124 yönetmelikler.",
		durationMinutes: 25,
		questions: [
			q2709(12, 1, "İleri", "Anayasa m.104/17’de düzenlenen olağan Cumhurbaşkanlığı Kararnamelerinin (CBK) konu sınırları ve kanunlarla ilişkisine dair aşağıdaki kurallardan hangisi yanlıştır?", [
				"Cumhurbaşkanı, yürütme yetkisine ilişkin konularda Cumhurbaşkanlığı kararnamesi çıkarabilir.",
				"Anayasa’nın ikinci kısmının birinci ve ikinci bölümlerinde yer alan temel haklar, kişi hakları ve ödevleriyle dördüncü bölümde yer alan siyasi haklar ve ödevler Cumhurbaşkanlığı kararnamesiyle düzenlenemez.",
				"Anayasa’da münhasıran kanunla düzenlenmesi öngörülen konularda Cumhurbaşkanlığı kararnamesi çıkarılamaz.",
				"Kanunda açıkça düzenlenen konularda Cumhurbaşkanlığı kararnamesi çıkarılamaz.",
				"Cumhurbaşkanlığı kararnamesi ile kanunlarda farklı hükümler bulunması halinde, daha sonraki tarihli olduğu için Cumhurbaşkanlığı kararnamesi hükümleri uygulanır."
			], 4, "Anayasa m.104/17: “Cumhurbaşkanlığı kararnamesi ile kanunlarda farklı hükümler bulunması halinde, kanun hükümleri uygulanır. Türkiye Büyük Millet Meclisinin aynı konuda kanun çıkarması durumunda, Cumhurbaşkanlığı kararnamesi hükümsüz hale gelir.”", "1982 Anayasası m.104/17"),
			q2709(12, 2, "İleri", "Anayasa’nın ikinci kısmının üçüncü bölümünde yer alan “Sosyal ve Ekonomik Haklar ve Ödevler” (m.41–65) olağan Cumhurbaşkanlığı Kararnamesiyle (m.104/17) hangi şartlar altında düzenlenebilir?", [
				"Hiçbir sosyal ve ekonomik hak hiçbir koşulda CBK ile düzenlenemez.",
				"Yürütme yetkisine ilişkin olmak, Anayasa’da münhasıran kanunla düzenlenmesi öngörülmemiş bulunmak ve kanunda açıkça düzenlenmemiş olmak şartıyla, ayrıca hakların sınırlandırılmasına ilişkin m.13 sınırını aşmamak kaydıyla düzenleme konusu yapılabilir.",
				"Sosyal hakların tamamı kanunları ilga ederek CBK ile sıfırdan sınırlandırılabilir.",
				"Sadece m.65 bütçe sınırı CBK ile değiştirilebilir.",
				"Yalnızca Anayasa Mahkemesinin ön izniyle düzenlenebilir."
			], 1, "m.104/17 yalnızca 1. bölüm (Genel Hükümler m.12–16), 2. bölüm (Kişi Hakları m.17–40) ve 4. bölümü (Siyasi Haklar m.66–74) konu yasağına tabi tutmuştur; 3. bölüm (Sosyal ve Ekonomik Haklar) ise yürütme yetkisiyle ilgili olma, münhasır kanun kaydı bulunmama, kanunda açıkça düzenlenmemiş olma ve m.13 sınırını ihlal etmeme şartlarıyla CBK konusu olabilir.", "1982 Anayasası m.13, m.104/17"),
			q2709(12, 3, "İleri", "Anayasa m.104/17 uyarınca Anayasa’nın yalnızca Cumhurbaşkanlığı Kararnamesiyle (münhasır CBK alanı olarak değerlendirilen) düzenlenmesini öngördüğü alanlara aşağıdakilerden hangisi örnek gösterilebilir?", [
				"Suç ve cezaların ihdası (m.38)",
				"Bakanlıkların kurulması, kaldırılması, görev ve yetkileri, teşkilat yapısı (m.106/11), DDK’nın işleyişi (m.108/4) ve MGK Genel Sekreterliğinin teşkilatı (m.118/6)",
				"Vergi ve harçların konulması (m.73)",
				"İl ve ilçe kurulması (m.126)",
				"Kamulaştırma bedelinin taksit süresi (m.46)"
			], 1, "Anayasa m.106/11 (bakanlıkların kurulması ve teşkilatı), m.108/4 (DDK’nın işleyişi ve üyelerinin özlük işleri), m.118/6 (MGK Genel Sekreterliğinin teşkilat ve görevleri) ve m.104/9 (üst kademe yöneticilerinin atanma usulleri) doğrudan CBK ile düzenlenir.", "1982 Anayasası m.104/9, m.106/11, m.108/4, m.118/6"),
			q2709(12, 4, "İleri", "Anayasa m.116’da düzenlenen “Türkiye Büyük Millet Meclisi ve Cumhurbaşkanı seçimlerinin yenilenmesi” usulüne ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"TBMM, üye tamsayısının beşte üç (360) çoğunluğuyla seçimlerin yenilenmesine karar verebilir; bu halde TBMM genel seçimi ile Cumhurbaşkanlığı seçimi birlikte yapılır.",
				"Cumhurbaşkanının seçimlerin yenilenmesine karar vermesi halinde de TBMM genel seçimi ile Cumhurbaşkanlığı seçimi birlikte yapılır.",
				"Cumhurbaşkanının ikinci döneminde Meclis tarafından seçimlerin yenilenmesine karar verilmesi halinde, Cumhurbaşkanı bir defa daha aday olabilir.",
				"Cumhurbaşkanının kendi birinci veya ikinci döneminde kendisinin seçimlerin yenilenmesine karar vermesi halinde de her zaman bir kez daha aday olma hakkı doğar.",
				"Seçimlerinin birlikte yenilenmesine karar verilen Meclisin ve Cumhurbaşkanının yetkileri, bu organların seçilmesine kadar devam eder."
			], 3, "m.116/3 çok kritik bir ayrıma yer verir: yalnızca “Cumhurbaşkanının ikinci döneminde Meclis tarafından seçimlerin yenilenmesine karar verilmesi halinde” Cumhurbaşkanı bir defa daha aday olabilir! Cumhurbaşkanı ikinci döneminde kendi kararıyla seçimleri yenilerse üçüncü kez aday olamaz.", "1982 Anayasası m.116"),
			q2709(12, 5, "İleri", "2017 Anayasa değişikliği ile Anayasa m.119’da tek çatı altında düzenlenen “Olağanüstü hal yönetimi”ne göre olağanüstü hal ilan yetkisi kime aittir ve hangi süre sınırı vardır?", [
				"TBMM ilan eder; süresi en fazla 4 aydır.",
				"Cumhurbaşkanı ilan eder; süresi altı ayı geçemez.",
				"Millî Güvenlik Kurulu ilan eder; süresi üç ayı geçemez.",
				"İçişleri Bakanı ilan eder; süresi 15 günü geçemez.",
				"Cumhurbaşkanı yardımcıları ortak kararla ilan eder; süresi 1 yıldır."
			], 1, "m.119/1 uyarınca Cumhurbaşkanı, yurdun tamamında veya bir bölgesinde, süresi altı ayı geçmemek üzere olağanüstü hal ilan edebilir.", "1982 Anayasası m.119/1"),
			q2709(12, 6, "İleri", "Anayasa m.119/1’de sayılan olağanüstü hal ilan sebepleri arasında aşağıdakilerden hangisi yer almaz?", [
				"Savaş, savaşı gerektirecek bir durumun başgöstermesi, seferberlik, ayaklanma, vatan veya Cumhuriyete karşı kuvvetli ve eylemli bir kalkışma",
				"Ülkenin ve milletin bölünmezliğini içten veya dıştan tehlikeye düşüren şiddet hareketlerinin yaygınlaşması",
				"Anayasal düzeni veya temel hak ve hürriyetleri ortadan kaldırmaya yönelik yaygın şiddet hareketlerinin ortaya çıkması, şiddet olayları nedeniyle kamu düzeninin ciddi şekilde bozulması",
				"Tabii afet veya tehlikeli salgın hastalık ya da ağır ekonomik bunalımın ortaya çıkması",
				"Bütçe kanununun mali yılbaşından önce TBMM’de kabul edilmemesi (geçici bütçe dönemi)"
			], 4, "m.119/1 savaş, seferberlik, ayaklanma, kalkışma, yaygın şiddet hareketleri, kamu düzeninin ciddi bozulması, tabii afet, tehlikeli salgın hastalık veya ağır ekonomik bunalım hallerini sayar; bütçenin süresinde yetişmemesi m.161’deki geçici bütçe/yeniden değerleme usulüne tabidir, OHAL sebebi değildir.", "1982 Anayasası m.119/1, m.161"),
			q2709(12, 7, "İleri", "Anayasa m.119/2–3 uyarınca Cumhurbaşkanının olağanüstü hal ilanı kararının TBMM onayına sunulması ve uzatılması kuralları aşağıdakilerden hangisinde doğru verilmiştir?", [
				"OHAL kararı Resmi Gazete’de yayımlanır ve yayımlandığı gün TBMM’nin onayına sunulur; TBMM gerekli gördüğü takdirde süreyi kısaltabilir, uzatabilir veya OHAL’i kaldırabilir; Cumhurbaşkanının istemiyle TBMM her defasında dört ayı geçmemek üzere süreyi uzatabilir (savaş hallerinde bu dört aylık süre aranmaz).",
				"OHAL kararı 15 gün içinde TBMM onayına sunulur; uzatma süresi en fazla 6 aydır.",
				"TBMM yalnızca OHAL’i onaylar veya reddeder; süresini kısaltamaz.",
				"Cumhurbaşkanı TBMM onayı olmaksızın OHAL’i art arda dört kez uzatabilir.",
				"TBMM tatildeyse OHAL onayı için olağan yasama yılının açılması beklenir."
			], 0, "m.119/2–3: OHAL ilanı kararı verildiği gün Resmi Gazete’de yayımlanır ve aynı gün TBMM’nin onayına sunulur (TBMM tatildeyse derhal toplantıya çağrılır). Meclis OHAL süresini kısaltabilir, uzatabilir veya kaldırabilir; Cumhurbaşkanının istemiyle her defasında 4 ayı geçmemek üzere uzatabilir (savaş hallerinde 4 ay sınırı aranmaz).", "1982 Anayasası m.119/2–3"),
			q2709(12, 8, "İleri", "Anayasa m.119/6–7’de düzenlenen “Olağanüstü hal Cumhurbaşkanlığı kararnamesi” (OHAL CBK) ile ilgili aşağıdaki kurallardan hangisi yanlıştır?", [
				"Olağanüstü hallerde Cumhurbaşkanı, olağanüstü halin gerekli kıldığı konularda, m.104/17’nin ikinci cümlesinde belirtilen (kişi/siyasi hak vb.) sınırlamalara tabi olmaksızın Cumhurbaşkanlığı kararnamesi çıkarabilir.",
				"OHAL CBK’ları kanun hükmündedir ve Resmi Gazete’de yayımlanır.",
				"OHAL CBK’ları yayımlandıkları gün TBMM onayına sunulur; savaş ve mücbir sebeplerle TBMM’nin toplanamaması hali hariç, yayımlandıkları gün TBMM onayına sunulan kararnameler üç ay içinde TBMM’de görüşülüp karara bağlanmazsa kendiliğinden yürürlükten kalkar.",
				"OHAL CBK’larına karşı şekil ve esas bakımından Anayasa Mahkemesinde doğrudan iptal davası açılabilir.",
				"OHAL CBK’larıyla vatandaşlara getirilecek para, mal ve çalışma yükümlülükleri bakımından m.15’teki ilkeler saklıdır."
			], 3, "Anayasa m.148/1 son cümle uyarınca: “Ancak, olağanüstü hallerde ve savaş hallerinde çıkarılan Cumhurbaşkanlığı kararnamelerinin şekil ve esas bakımından Anayasaya aykırılığı iddiasıyla, Anayasa Mahkemesinde dava açılamaz.”", "1982 Anayasası m.119/6–7, m.148/1"),
			q2709(12, 9, "İleri", "Anayasa m.119/7’deki “üç ay” süresi içinde TBMM tarafından görüşülüp onaylanmayan bir OHAL Cumhurbaşkanlığı Kararnamesinin hukuki akıbeti nedir?", [
				"Olağan CBK’ya dönüşerek yürürlükte kalır.",
				"Savaş ve mücbir sebeplerle TBMM’nin toplanamaması hali hariç olmak üzere, kendiliğinden yürürlükten kalkar.",
				"Cumhurbaşkanı tarafından altı ay daha uzatılır.",
				"Yargıtay kararıyla iptal edilmesi gerekir.",
				"Kanunlaşmış sayılır."
			], 1, "m.119/7: “Savaş ve mücbir sebeplerle Türkiye Büyük Millet Meclisinin toplanamaması hariç olmak üzere; olağanüstü hal sırasında çıkarılan Cumhurbaşkanlığı kararnameleri üç ay içinde Türkiye Büyük Millet Meclisinde görüşülür ve karara bağlanır. Aksi halde olağanüstü hallerde çıkarılan Cumhurbaşkanlığı kararnamesi kendiliğinden yürürlükten kalkar.”", "1982 Anayasası m.119/7"),
			q2709(12, 10, "Orta", "2017 Anayasa değişikliği ile Anayasa m.124’te düzenlenen “Yönetmelikler” hakkında aşağıdaki ifadelerden hangisi doğrudur?", [
				"Yönetmelikleri yalnızca Bakanlar Kurulu çıkarabilir.",
				"Cumhurbaşkanı, bakanlıklar ve kamu tüzel kişileri, kendi görev alanlarını ilgilendiren kanunların ve Cumhurbaşkanlığı kararnamelerinin uygulanmasını sağlamak üzere ve bunlara aykırı olmamak şartıyla, yönetmelikler çıkarabilirler.",
				"Bütün yönetmeliklerin Resmi Gazete’de yayımlanması Anayasa’da zorunlu kılınmıştır.",
				"Belediyeler ve üniversiteler gibi kamu tüzel kişilerinin yönetmelik çıkarma yetkisi 2017’de kaldırılmıştır.",
				"Yönetmeliklerin Anayasa ve kanuna uygunluk denetimini Anayasa Mahkemesi yapar."
			], 1, "2017 değişikliği sonrası m.124 uyarınca Cumhurbaşkanı, bakanlıklar ve kamu tüzel kişileri kanunların ve CBK’ların uygulanmasını sağlamak üzere yönetmelik çıkarabilir. Hangi yönetmeliklerin Resmi Gazete’de yayımlanacağı kanunla belirtilir; yargısal denetimi idari yargıda (Danıştay/idare mahkemeleri) yapılır.", "1982 Anayasası m.124"),
			q2709(12, 11, "İleri", "2017 Anayasa değişikliği ile Anayasa m.115 (Tüzükler) ve m.122 (Sıkıyönetim) hükümleri ne olmuştur?", [
				"Her ikisi de kapsamı genişletilerek korunmuştur.",
				"Her ikisi de yürürlükten kaldırılmıştır; artık tüzük çıkarılamaz ve sıkıyönetim ilan edilemez.",
				"Tüzükler kaldırılmış ancak sıkıyönetim korunmuştur.",
				"Sıkıyönetim kaldırılmış ancak tüzükler Cumhurbaşkanına bırakılmıştır.",
				"Her ikisi de yalnızca savaş halleri için saklı tutulmuştur."
			], 1, "2017 tarihli 6771 sayılı Kanunla m.115 (Tüzükler), m.120–122 (olağanüstü yönetimlerin parçalı ayrımı ve sıkıyönetim) yürürlükten kaldırılmıştır.", "1982 Anayasası m.115 (mülga), m.119, m.122 (mülga)"),
			q2709(12, 12, "İleri", "Anayasa m.104/17 uyarınca TBMM, olağan bir Cumhurbaşkanlığı Kararnamesiyle (örneğin bakanlık taşra birimine dair bir konu değil, CBK’ya bırakılmamış yürütmeye ilişkin bir konu) aynı konuda sonradan bir kanun çıkarırsa CBK’nın durumu ne olur?", [
				"Kanun CBK’yı değiştiremez; ikisi birlikte yürürlükte kalır.",
				"Cumhurbaşkanlığı kararnamesi hükümsüz hale gelir.",
				"AYM karar verinceye kadar CBK uygulanmaya devam eder.",
				"Cumhurbaşkanı kanunu yayımlamayıp CBK’yı korur.",
				"Kanun yalnızca CBK’nın boşluk bıraktığı maddelerde uygulanır."
			], 1, "m.104/17 son cümle: “Türkiye Büyük Millet Meclisinin aynı konuda kanun çıkarması durumunda, Cumhurbaşkanlığı kararnamesi hükümsüz hale gelir.”", "1982 Anayasası m.104/17"),
			q2709(12, 13, "İleri", "Olağan dönemlerde çıkarılan Cumhurbaşkanlığı Kararnameleri ile Olağanüstü Hal Cumhurbaşkanlığı Kararnameleri arasındaki yargısal denetim ve konu sınırı farkı aşağıdakilerden hangisinde doğru özetlenmiştir?", [
				"Her ikisine karşı da AYM’de iptal davası açılabilir ve ikisinde de kişi hakları düzenlenebilir.",
				"Olağan CBK’da kişi hakları ve siyasi haklar düzenlenemez, kanuna aykırı olamaz ve AYM denetimine (iptal davası ve itiraz yolu) tabidir; OHAL CBK’sı ise m.104/17 konu yasaklarına tabi olmaksızın OHAL’in gerekli kıldığı konularda çıkarılır, kanun hükmündedir ve hakkında AYM’de dava açılamaz.",
				"Olağan CBK Danıştayda, OHAL CBK’sı ise AYM’de denetlenir.",
				"OHAL CBK’sı TBMM onayına hiç sunulmaz; olağan CBK ise mutlaka TBMM onayına sunulur.",
				"Her ikisi de yönetmelik hükmündedir."
			], 1, "Olağan CBK (m.104/17) yürütme yetkisine ilişkindir, kişi/siyasi hakları ve kanunla düzenlenen alanları düzenleyemez, AYM denetimine (m.148) tabidir ve TBMM onayına sunulmaz. OHAL CBK (m.119/6–7) OHAL’in gerekli kıldığı konularda çıkarılır, kanun hükmündedir, aynı gün TBMM onayına sunulup 3 ayda karara bağlanır ve AYM’de dava açılamaz (m.148/1).", "1982 Anayasası m.104/17, m.119/6–7, m.148/1"),
			q2709(12, 14, "Orta", "Cumhurbaşkanlığı kararnamelerinin yürütme işlemi değil “düzenleyici işlem” niteliği gereği Resmi Gazete’de yayımlanması ve TBMM’ye sunulma durumu (olağan vs. OHAL) aşağıdakilerden hangisidir?", [
				"Olağan CBK’lar da 3 ay içinde TBMM onayına sunulur.",
				"Olağan CBK’lar Resmi Gazete’de yayımlanarak yürürlüğe girer (TBMM onayına sunulmaz); OHAL CBK’ları ise yayımlandıkları gün TBMM onayına sunulur.",
				"OHAL CBK’ları Resmi Gazete’de yayımlanmaz.",
				"Olağan CBK’lar yayımdan 30 gün sonra TBMM onayına sunulur.",
				"Hiçbir CBK Resmi Gazete’de yayımlanmadan yürürlüğe girer."
			], 1, "Olağan CBK’lar TBMM onayına tabi değildir; OHAL CBK’ları ise m.119/6 gereği yayımlandıkları gün TBMM’nin onayına sunulur.", "1982 Anayasası m.104/17, m.119/6"),
			q2709(12, 15, "İleri", "Cumhurbaşkanının kendi kararıyla TBMM ve Cumhurbaşkanlığı seçimlerini yenilemesi halinde (m.116/2) bu kararın yürürlüğe girmesi ve görev süreleri hakkında aşağıdakilerden hangisi doğrudur?", [
				"TBMM onay vermedikçe Cumhurbaşkanının yenileme kararı geçerli olmaz.",
				"Cumhurbaşkanı doğrudan seçimlerin yenilenmesine karar verebilir; bu halde TBMM genel seçimi ile Cumhurbaşkanlığı seçimi birlikte yapılır ve yenilerinin seçilmesine kadar mevcut Meclis ve Cumhurbaşkanının yetkileri devam eder.",
				"Yalnızca TBMM seçimi yenilenir; Cumhurbaşkanı kalan süresini tamamlar.",
				"Cumhurbaşkanı seçimlerin yenilenmesine karar verdiği gün görevi sona erer ve Cumhurbaşkanı yardımcısı vekâlet eder.",
				"Seçimlerin yenilenmesi kararı yalnızca 10 gün içinde YSK’nın izniyle alınabilir."
			], 1, "m.116/2–4 uyarınca Cumhurbaşkanının seçimlerin yenilenmesine karar vermesi halinde TBMM genel seçimi ile Cumhurbaşkanlığı seçimi birlikte yapılır; seçilen yeni organlar göreve başlayıncaya kadar mevcut Meclis ve Cumhurbaşkanının yetkileri devam eder.", "1982 Anayasası m.116"),
			q2709(12, 16, "İleri", "Anayasa Mahkemesi içtihatları uyarınca Olağanüstü Hal CBK’sı içine OHAL’in gerekli kıldığı konularla ilgisi olmayan, OHAL sona erdikten sonra da kalıcı kanun değişikliği yaratan bir hüküm konulup TBMM tarafından kanunlaşarak onaylanmadığında veya incelendiğinde AYM’nin geleneksel yaklaşımı nedir?", [
				"AYM, işlemin adına bakmaksızın gerçekten OHAL CBK’sı niteliğinde olup olmadığını (yer, süre ve konu bakımından m.119 çerçevesinde kalıp kalmadığını) denetleyebilme ölçütü geliştirmiştir.",
				"AYM hiçbir zaman bir metnin hukuki niteliğini değerlendiremez.",
				"Danıştay OHAL CBK’larını iptal eder.",
				"Yüksek Seçim Kurulu bu hükümleri yürürlükten kaldırır.",
				"Cumhurbaşkanı yardımcısı iptal kararı verir."
			], 0, "AYM geçmişte OHAL KHK’ları ve sonrasında OHAL CBK’larına ilişkin içtihadında, m.148’deki denetim yasağının gerçekten OHAL’in gerekli kıldığı konular, süre ve bölgeyle sınırlı düzenlemeler için geçerli olduğunu; TBMM tarafından onaylanarak kanunlaşan hükümlerin ise artık kanun olarak AYM denetimine tabi hale geldiğini vurgulamıştır.", "1982 Anayasası m.119, m.148"),
			q2709(12, 17, "Orta", "Anayasa m.124 uyarınca bir belediyenin (örneğin ilçe belediyesinin) kendi görev alanını ilgilendiren bir kanunun uygulanmasını sağlamak üzere çıkardığı yönetmeliğin hukuka aykırılığı iddiasıyla açılacak iptal davası hangi yargı kolunda görülür?", [
				"Anayasa Mahkemesinde",
				"Adli yargıda (Asliye Hukuk Mahkemesinde)",
				"İdari yargıda (İdare Mahkemesinde / ülke çapındaki düzenleyici işlemlerde Danıştayda)",
				"Sayıştayda",
				"Uyuşmazlık Mahkemesinde"
			], 2, "Yönetmelikler yürütme/idarenin genel düzenleyici işlemleridir; bunların yargısal denetimi m.125 ve 2575/2577 sayılı Kanunlar uyarınca idari yargıda yapılır.", "1982 Anayasası m.124, m.125, m.155"),
			q2709(12, 18, "İleri", "Anayasa m.104/17 ve m.124 birlikte okunduğunda Cumhurbaşkanının çıkardığı “Cumhurbaşkanlığı Kararnamesi” ile “Cumhurbaşkanı Yönetmeliği” arasındaki normlar hiyerarşisi ilişkisi nasıldır?", [
				"Yönetmelik CBK’dan üstündür.",
				"CBK yönetmelikten üstündür; Cumhurbaşkanı yönetmeliği kanunların ve CBK’ların uygulanmasını sağlamak üzere ve bunlara aykırı olmamak şartıyla çıkarılır.",
				"Her ikisi de kanunlara eşittir.",
				"Yönetmelikler Anayasa Mahkemesinde, CBK’lar ise Danıştayda denetlenir.",
				"Yönetmelikler CBK’yı ilga edebilir."
			], 1, "Normlar hiyerarşisinde Kanun > Olağan CBK > Yönetmelik sırası vardır (m.104/17 gereği kanunla çatışmada kanun uygulanır; m.124 gereği yönetmelikler kanun ve CBK’lara aykırı olamaz; CBK’lar AYM’de, yönetmelikler Danıştay/idare mahkemelerinde denetlenir).", "1982 Anayasası m.104/17, m.124, m.148"),
			q2709(12, 19, "İleri", "Cumhurbaşkanının OHAL ilanı (m.119) yetkisiyle ilgili olarak bir ilçede meydana gelen lokal sel felaketi durumunda ilçe kaymakamının doğrudan OHAL ilan etme yetkisi var mıdır?", [
				"Evet; ilçe sınırlarıyla sınırlı 15 günlük OHAL ilan edebilir.",
				"Hayır; OHAL ilan etme yetkisi yurdun tamamında veya bir bölgesinde olmak üzere münhasıran Cumhurbaşkanına (TBMM onayına tabi olarak) aittir.",
				"Evet; valinin sözlü izniyle ilan edebilir.",
				"Hayır; ancak belediye başkanı ilan edebilir.",
				"Evet; ancak yalnızca savcı imzasıyla mümkündür."
			], 1, "Anayasa m.119’a göre OHAL ilan yetkisi münhasıran Cumhurbaşkanına aittir ve yayımlandığı gün TBMM onayına sunulur.", "1982 Anayasası m.119"),
			q2709(12, 20, "İleri", "TBMM, 2017 Anayasa değişikliği sonrası olağan dönemde yürütmenin çıkardığı bir Cumhurbaşkanlığı Kararnamesini (m.104/17) ortadan kaldırmak veya değiştirmek isterse izlemesi gereken anayasal yol hangisidir?", [
				"CBK hakkında TBMM’de doğrudan iptal oylaması yapıp parlamento kararı almak",
				"Aynı konuda kanun çıkarmak (veya Anayasa’ya aykırılık iddiasıyla 120 milletvekiliyle AYM’de iptal davası açmak)",
				"Cumhurbaşkanına gensoru önergesi vermek",
				"Danıştayda yürütmenin durdurulması istemek",
				"TBMM Başkanının tek taraflı genelgesiyle CBK’yı askıya almak"
			], 1, "m.104/17 uyarınca TBMM’nin aynı konuda kanun çıkarması durumunda CBK hükümsüz hale gelir; ayrıca AYM’de iptal davası açma yetkisi (en az 1/5 = 120 milletvekili veya en fazla üyeye sahip iki siyasi parti grubu) m.150’de düzenlenmiştir.", "1982 Anayasası m.104/17, m.150")
		]
	},
	{
		id: "anayasa-2709-test-13",
		testNumber: 13,
		title: "Test 13 · İdare I: İdarenin Bütünlüğü, Yargı Yolu ve Kamu Görevlileri",
		articleRange: "m. 123–129",
		focusSummary: "Kanuni idare, merkezden ve yerinden yönetim, idari yargı yolu ve sınırları, merkezi idarenin taşra teşkilatı (yetki genişliği) ile memurların hukuki güvenceleri.",
		durationMinutes: 25,
		questions: [
			q2709(13, 1, "İleri", "Anayasa m.123’te düzenlenen “İdarenin bütünlüğü ve kamu tüzel kişiliği” ilkelerine ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"İdare, kuruluş ve görevleriyle bir bütündür ve kanunla düzenlenir.",
				"İdarenin kuruluş ve görevleri, merkezden yönetim ve yerinden yönetim esaslarına dayanır.",
				"Kamu tüzel kişiliği, kanunla veya Cumhurbaşkanlığı kararnamesiyle kurulur (2017 değişikliği).",
				"İdarenin bütünlüğü, merkezden yönetimde hiyerarşi ve yerinden yönetim üzerinde idari vesayet araçlarıyla sağlanır.",
				"Cumhurbaşkanlığı kararnamesiyle hiçbir kamu tüzel kişiliği kurulamaz; yalnızca belediyeler CBK ile kurulur."
			], 4, "2017 değişikliği ile m.123/3 “Kamu tüzel kişiliği, kanunla veya Cumhurbaşkanlığı kararnamesiyle kurulur” şeklinde güncellenmiştir (2017 öncesi “ancak kanunla veya kanunun açıkça verdiği yetkiye dayanılarak” kurulurdu). Belediyeler ise m.127 gereği yerel yönetim olarak kanun çerçevesinde kurulur.", "1982 Anayasası m.123"),
			q2709(13, 2, "İleri", "Anayasa m.125’te düzenlenen “Yargı yolu” ilkesi ve istisnalarına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"İdarenin her türlü eylem ve işlemlerine karşı yargı yolu açıktır.",
				"Kamu hizmetleri ile ilgili imtiyaz şartlaşma ve sözleşmelerinde bunlardan doğan uyuşmazlıkların millî veya milletlerarası tahkim yoluyla çözülmesi öngörülebilir; milletlerarası tahkime ancak yabancılık unsuru taşıyan uyuşmazlıklar için gidilebilir.",
				"2010 değişikliği sonrasında Yüksek Askerî Şûra’nın terfi işlemleri ile kadrosuzluk nedeniyle emekliye ayırma hariç her türlü ilişik kesme kararlarına karşı yargı yolu açılmıştır.",
				"Yargı yetkisi, idari eylem ve işlemlerin hukuka uygunluğunun denetimi ile sınırlı olup hiçbir surette yerindelik denetimi şeklinde kullanılamaz.",
				"Yürütmenin durdurulması kararı için “telafisi güç veya imkânsız zararların doğması” ve “idari işlemin açıkça hukuka aykırı olması” şartları ayrı ayrı değil yalnızca birinin varlığı yeterlidir."
			], 4, "Anayasa m.125/5 uyarınca yürütmenin durdurulması kararı verilebilmesi için idari işlemin uygulanması halinde telafisi güç veya imkânsız zararların doğması VE idari işlemin açıkça hukuka aykırı olması şartlarının “birlikte” (kümülatif olarak) gerçekleşmesi gerekir.", "1982 Anayasası m.125"),
			q2709(13, 3, "İleri", "2010 ve 2017 Anayasa değişiklikleri sonrasında Anayasa m.125/2’deki “Cumhurbaşkanının tek başına yapacağı işlemler” ve YAŞ kararlarına ilişkin yargı denetimi durumu aşağıdakilerden hangisidir?", [
				"Cumhurbaşkanının tek başına yaptığı tüm işlemler hâlâ tamamen yargı denetimi dışındadır.",
				"2017 değişikliği ile “Cumhurbaşkanının tek başına yapacağı işlemler yargı denetimi dışındadır” hükmü m.125/2’den çıkarılmıştır; YAŞ’ın terfi işlemleri ile kadrosuzluk nedeniyle emekliye ayırma dışındaki her türlü ilişik kesme kararlarına karşı yargı yolu açıktır.",
				"YAŞ’ın bütün terfi kararlarına karşı da yargı yolu açılmıştır.",
				"HSK’nın bütün meslekten çıkarma dışındaki kararlarına da yargı yolu açılmıştır.",
				"Memurlara verilen uyarma ve kınama cezalarına karşı yargı yolu hâlâ kapalıdır."
			], 1, "2017 değişikliği ile m.125/2’den Cumhurbaşkanının tek başına yapacağı işlemlerin yargı dışı olduğuna dair ibare çıkarılmıştır. 2010’da YAŞ’ın ilişik kesme kararlarına (terfi ve kadrosuzluk emekliliği hariç) ve bütün disiplin cezalarına (uyarma-kınama dahil m.129/3) yargı yolu açılmıştır.", "1982 Anayasası m.125/2, m.129/3"),
			q2709(13, 4, "İleri", "Anayasa m.125/6 uyarınca “yürütmenin durdurulması” kararının verilmesinin sınırlandırılabileceği olağanüstü dönem veya haller hangi metinde öngörülmüştür?", [
				"Olağanüstü hal, seferberlik ve savaş hallerinde ayrıca millî güvenlik, kamu düzeni, genel sağlık nedenleriyle kanunla sınırlandırılabilir.",
				"Yalnızca vergi mahkemelerinde kanunla yasaklanır.",
				"Hiçbir hal ve şartta kanunla dahi sınırlandırılamaz.",
				"Belediye meclislerinin kararıyla il genelinde durdurulabilir.",
				"Sadece mahalli idare seçimi yılında sınırlandırılır."
			], 0, "m.125/6: “Kanun, olağanüstü hallerde, seferberlik ve savaş halinde ayrıca millî güvenlik, kamu düzeni, genel sağlık nedenleri ile yürütmenin durdurulması kararı verilmesini sınırlayabilir.”", "1982 Anayasası m.125/6"),
			q2709(13, 5, "Orta", "Anayasa m.125/7’de düzenlenen “İdare, kendi eylem ve işlemlerinden doğan zararı ödemekle yükümlüdür” hükmü, idare hukukunun hangi temel ilkesinin anayasal dayanağıdır?", [
				"Yetki genişliği ilkesinin",
				"İdarenin mali sorumluluğu (kusurlu ve kusursuz sorumluluk) ilkesinin",
				"İdari vesayet ilkesinin",
				"Kanunsuz emir ilkesinin",
				"Kazanılmış hakların geri alınması ilkesinin"
			], 1, "m.125/son fıkra idarenin kendi eylem ve işlemlerinden doğan zararı ödemekle yükümlü olduğunu öngörerek idarenin mali sorumluluğunu anayasal güvenceye kavuşturur.", "1982 Anayasası m.125/7"),
			q2709(13, 6, "İleri", "Anayasa m.126’da düzenlenen “Merkezi idare” ve taşra teşkilatına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Türkiye, merkezi idare kuruluşu bakımından, coğrafya durumuna, ekonomik şartlara ve kamu hizmetlerinin gereklerine göre, illere; iller de diğer kademeli bölümlere ayrılır.",
				"İllerin idaresi “yetki genişliği” esasına dayanır.",
				"Kamu hizmetlerinin görülmesinde verim ve uyum sağlamak amacıyla, birden çok ili içine alan merkezi idare teşkilatı kurulabilir; bu teşkilatın görev ve yetkileri kanunla düzenlenir.",
				"Yetki genişliği ilkesi yalnızca iller (valiler) için değil, Anayasa m.126’da kaymakamlar ve belediye başkanları için de aynı ifadeyle öngörülmüştür.",
				"Bölge düzeyindeki merkezi idare kuruluşlarının görev ve yetkileri kanunla belirlenir."
			], 3, "Anayasa m.126/2 “İllerin idaresi yetki genişliği esasına dayanır” der; dolayısıyla Anayasa’da yetki genişliği yalnızca il idaresine (valiye) tanınmıştır (kaymakam ve yerel yönetimlere değil!).", "1982 Anayasası m.126"),
			q2709(13, 7, "İleri", "Anayasa m.126’daki “yetki genişliği” ilkesi bir valiye hangi hukuki imkânı sağlar ve bu yetkiyi kullanırken valinin sorumluluk ilişkisi nasıldır?", [
				"Vali merkeze danışmadan, merkez adına bazı kararları alabilme yetkisine sahiptir; yaptığı işlemlerin hukuki ve mali sorumluluğu merkezi idareye (Devlet tüzel kişiliğine) aittir ve merkez hiyerarşik denetime devam eder.",
				"Vali il için ayrı bir kamu tüzel kişiliği kurup merkezi idareden tamamen bağımsız bütçe yapar.",
				"Vali ilde kanun hükmünde kararname çıkarabilir.",
				"Yetki genişliği valiyi merkezi idarenin hiyerarşik denetiminden tamamen çıkarır.",
				"Valinin aldığı kararlara karşı merkez hiçbir zaman iptal veya değiştirme yetkisi kullanamaz."
			], 0, "Yetki genişliği (adem-i temerküz), merkezin taşradaki temsilcisi olan valinin merkeze sormadan karar alabilmesidir; ancak taşra teşkilatının ayrı tüzel kişiliği yoktur, işlemler Devlet tüzel kişiliği adına yapılır ve hiyerarşi denetimine tabidir.", "1982 Anayasası m.123, m.126"),
			q2709(13, 8, "Orta", "Anayasa m.128 uyarınca “Kamu hizmeti görevlileriyle ilgili hükümler” çerçevesinde Devletin, kamu iktisadi teşebbüsleri ve diğer kamu tüzel kişilerinin genel idare esaslarına göre yürütmekle yükümlü oldukları kamu hizmetlerinin gerektirdiği asli ve sürekli görevler kimler eliyle görülür?", [
				"Geçici şirket işçileri ve taşeronlar eliyle",
				"Memurlar ve diğer kamu görevlileri eliyle",
				"Yalnızca gönüllü sivil toplum temsilcileri eliyle",
				"Sadece sözleşmeli danışman firmalar eliyle",
				"Belediye meclisi üyeleri eliyle"
			], 1, "m.128/1: “Devletin, kamu iktisadi teşebbüsleri ve diğer kamu tüzel kişilerinin genel idare esaslarına göre yürütmekle yükümlü oldukları kamu hizmetlerinin gerektirdiği asli ve sürekli görevler, memurlar ve diğer kamu görevlileri eliyle görülür.”", "1982 Anayasası m.128/1"),
			q2709(13, 9, "İleri", "Anayasa m.128/2’de “Memurların ve diğer kamu görevlilerinin nitelikleri, atanmaları, görev ve yetkileri, hakları ve yükümlülükleri, aylık ve ödenekleri ve diğer özlük işleri kanunla düzenlenir” hükmüne 2010 değişikliği ile eklenen parantez içi istisna nedir?", [
				"“Ancak, mali ve sosyal haklara ilişkin toplu sözleşme hükümleri saklıdır.”",
				"“Ancak, kaymakamların atama usulleri hariçtir.”",
				"“Ancak, disiplin cezaları sadece yönetmelikle düzenlenir.”",
				"“Ancak, emeklilik yaş sınırı Bakanlık genelgesine bırakılır.”",
				"“Ancak, üst kademe yöneticilerinin tüm hakları sözleşmeye bağlıdır.”"
			], 0, "2010 değişikliği ile memurlara toplu sözleşme hakkı tanındığından m.128/2’ye “Ancak, malî ve sosyal haklara ilişkin toplu sözleşme hükümleri saklıdır” cümlesi eklenmiştir.", "1982 Anayasası m.128/2"),
			q2709(13, 10, "Orta", "Anayasa m.128/3 uyarınca üst kademe yöneticilerinin yetiştirilme usul ve esasları ne ile düzenlenir?", [
				"Cumhurbaşkanlığı Genelgesiyle",
				"Kanunla",
				"YÖK kararıyla",
				"İçişleri Bakanlığı talimatıyla",
				"Valilik onayıyla"
			], 1, "m.128/3: “Üst kademe yöneticilerinin yetiştirilme usul ve esasları, kanunla özel olarak düzenlenir.” (Dikkat: yetiştirilme usul ve esasları m.128/3’te kanunla, atanmalarına ilişkin usul ve esaslar ise m.104/9’da CBK ile düzenlenir!).", "1982 Anayasası m.104/9, m.128/3"),
			q2709(13, 11, "İleri", "Anayasa m.129’da yer alan “Görev ve sorumlulukları, disiplin kovuşturulmasında güvence” hükümlerine ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Memurlar ve diğer kamu görevlileri Anayasa ve kanunlara sadık kalarak faaliyette bulunmakla yükümlüdürler.",
				"Memurlar ve diğer kamu görevlileri ile kamu kurumu niteliğindeki meslek kuruluşları ve bunların üst kuruluşları mensuplarına savunma hakkı tanınmadıkça disiplin cezası verilemez.",
				"Disiplin kararları yargı denetimi dışında bırakılamaz (2010 değişikliği ile uyarma ve kınama dahil tüm disiplin cezaları yargı denetimine açılmıştır).",
				"Memurlar ve diğer kamu görevlilerinin yetkilerini kullanırken işledikleri kusurlardan doğan tazminat davaları, kendilerine rücu edilmek kaydıyla ve kanunun gösterdiği şekil ve şartlara uygun olarak, ancak idare aleyhine açılabilir.",
				"Memurlar ve diğer kamu görevlileri hakkında işledikleri iddia edilen her türlü suçtan ötürü ceza kovuşturması açılması hiçbir halde yetkili idari merciin iznine bağlanamaz."
			], 4, "m.129/6’ya göre: “Memurlar ve diğer kamu görevlileri hakkında işledikleri iddia edilen suçlardan ötürü ceza kovuşturması açılması, kanunla belirlenen istisnalar dışında, kanunun gösterdiği idari merciin iznine bağlıdır.” (4483 sayılı Memurlar ve Diğer Kamu Görevlilerinin Yargılanması Hakkında Kanun bu izni düzenler).", "1982 Anayasası m.129"),
			q2709(13, 12, "İleri", "Anayasa m.129/5’e göre bir kaymakamın veya diğer bir kamu görevlisinin yetkisini kullanırken işlediği görev kusurundan doğan tazminat davası doğrudan kim aleyhine açılabilir?", [
				"Doğrudan şahsen kaymakam veya ilgili memur aleyhine adli yargıda",
				"Kendisine rücu edilmek kaydıyla ve kanunun gösterdiği şekil ve şartlara uygun olarak yalnızca idare aleyhine",
				"Hem idare hem memura birlikte müteselsil olarak",
				"Doğrudan Anayasa Mahkemesi aleyhine",
				"Sayıştay aleyhine"
			], 1, "m.129/5 uyarınca memurlar ve diğer kamu görevlilerinin yetkilerini kullanırken işledikleri kusurlardan doğan tazminat davaları, kendilerine rücu edilmek kaydıyla ve kanunun gösterdiği şekil ve şartlara uygun olarak, ancak idare aleyhine açılabilir (kişisel kusur ise ayrıdır).", "1982 Anayasası m.129/5"),
			q2709(13, 13, "İleri", "Anayasa m.125/4’te yer alan “Yargı yetkisi, idari eylem ve işlemlerin hukuka uygunluğunun denetimi ile sınırlı olup, hiçbir surette yerindelik denetimi şeklinde kullanılamaz” kuralı somut olarak neyi yasaklar?", [
				"İdare mahkemesinin hukuka aykırı bir belediye meclisi kararını iptal etmesini",
				"Yargı organının yürütme görevinin kanunlarda gösterilen şekil ve esaslara uygun olarak yerine getirilmesini kısıtlayacak, idari eylem ve işlem niteliğinde veya takdir yetkisini kaldıracak biçimde yargı kararı vermesini",
				"İdare mahkemesinin idari işlemin sebep ve amaç unsurlarını incelemesini",
				"Danıştayın yönetmeliği iptal etmesini",
				"Mahkemenin tam yargı davasında tazminata hükmetmesini"
			], 1, "m.125/4 hukuka uygunluk denetimi dışına çıkılarak idarenin takdir yetkisini ortadan kaldıracak veya doğrudan idare yerine geçerek idari eylem/işlem niteliğinde hüküm kuracak biçimde karar verilmesini (yerindelik denetimi) yasaklar.", "1982 Anayasası m.125/4"),
			q2709(13, 14, "İleri", "Anayasa m.129/2’de “savunma hakkı tanınmadıkça disiplin cezası verilemez” kuralı kimleri kapsamaktadır?", [
				"Yalnızca 657 sayılı Kanuna tabi devlet memurlarını",
				"Memurlar ve diğer kamu görevlileri ile kamu kurumu niteliğindeki meslek kuruluşları ve bunların üst kuruluşları mensuplarını",
				"Sadece askeri personeli",
				"Yalnızca iş sözleşmesiyle çalışan özel sektör işçilerini",
				"Sadece yükseköğretim öğrencilerini"
			], 1, "m.129/2 yalnızca memurları değil, diğer kamu görevlileri ile kamu kurumu niteliğindeki meslek kuruluşları (baro, oda vb.) ve bunların üst kuruluşları mensuplarını da kapsar.", "1982 Anayasası m.129/2"),
			q2709(13, 15, "İleri", "2010 Anayasa değişikliği ile Anayasa m.129/3’te yapılan önemli düzenleme aşağıdakilerden hangisidir?", [
				"Uyarma ve kınama cezalarının yargı denetimi dışında bırakılması kuralı kaldırılarak “Disiplin kararları yargı denetimi dışında bırakılamaz” hükmü getirilmiştir.",
				"Disiplin cezaları tamamen kaldırılmıştır.",
				"Uyarma cezası için Danıştay ön izni getirilmiştir.",
				"Disiplin cezalarının tamamı Cumhurbaşkanlığı onayına bağlanmıştır.",
				"Silahlı Kuvvetler dışındaki memurlara savunma hakkı verilmesi şartı kaldırılmıştır."
			], 0, "2010 tarihli 5982 sayılı Kanunla m.129/3 “Disiplin kararları yargı denetimi dışında bırakılamaz” şeklinde değiştirilmiş ve önceki “uyarma ve kınama cezaları hariç” ibaresi metinden çıkarılmıştır.", "1982 Anayasası m.129/3"),
			q2709(13, 16, "Orta", "Anayasa m.125/3 uyarınca idari işlemlere karşı açılacak davalarda süre hangi andan itibaren işlemeye başlar?", [
				"İşlemin idare tarafından imzalandığı günden",
				"Yazılı bildirim tarihinden",
				"Resmi Gazete’ye gönderildiği günden",
				"İdareye dilekçe verildiği günden",
				"Yargı harcının yatırıldığı günden"
			], 1, "m.125/3: “İdarî işlemlere karşı açılacak davalarda süre, yazılı bildirim tarihinden başlar.”", "1982 Anayasası m.125/3"),
			q2709(13, 17, "İleri", "Anayasa m.129/6’da memurlar ve diğer kamu görevlilerinin görevleri sebebiyle işledikleri iddia edilen suçlar nedeniyle ceza kovuşturmasının idari merci iznine bağlanması kuralının Anayasa’daki istisnası (izin gerekmeyen haller) nasıl ifade edilmiştir?", [
				"“Kanunla belirlenen istisnalar dışında”",
				"“Hiçbir istisna olmaksızın her suçta”",
				"“Yalnızca mali suçlarda”",
				"“Sadece cumhuriyet savcısının takdiriyle”",
				"“Yalnızca büyükşehir belediye başkanları bakımından”"
			], 0, "m.129/6: “Memurlar ve diğer kamu görevlileri hakkında işledikleri iddia edilen suçlardan ötürü ceza kovuşturması açılması, kanunla belirlenen istisnalar dışında, kanunun gösterdiği idari merciin iznine bağlıdır.” (Örneğin ağır cezayı gerektiren suçüstü hali, rüşvet/zimmet/irtikap vb. 3628 sayılı Kanun kapsamı kanuni istisnadır).", "1982 Anayasası m.129/6"),
			q2709(13, 18, "İleri", "1999 Anayasa değişikliği ile Anayasa m.125/1’e eklenen tahkim düzenlemesi hangi tür idari sözleşmeleri konu almaktadır?", [
				"Memur atama kararnamelerini",
				"Kamu hizmetleri ile ilgili imtiyaz şartlaşma ve sözleşmelerini",
				"Belediye zabıta yönetmeliklerini",
				"Vergi uzlaşma tutanaklarını",
				"Kamulaştırma bedel tespit tutanaklarını"
			], 1, "1999 değişikliğiyle m.125/1’e kamu hizmetleri ile ilgili imtiyaz şartlaşma ve sözleşmelerinden doğan uyuşmazlıkların millî veya (yabancılık unsuru varsa) milletlerarası tahkim yoluyla çözülmesinin öngörülebilmesi eklenmiştir.", "1982 Anayasası m.125/1"),
			q2709(13, 19, "İleri", "Anayasa m.123 ve m.126 bütünlüğünde, merkezi idare içinde yer alan bir Bakanlık ile taşra teşkilatındaki bir il valiliği arasındaki idari ilişki hangi hukuki mekanizmaya dayanır?", [
				"İdari vesayet",
				"Hiyerarşi",
				"Özerklik",
				"Siyasi temsil",
				"Kuvvetler birliği"
			], 1, "Aynı kamu tüzel kişiliği (Devlet) içinde yer alan merkezi idare ile onun taşra teşkilatı (Valilik/Kaymakamlık) arasındaki denetim ve emir-komuta bağı hiyerarşidir; idari vesayet ise merkezi idare ile yerinden yönetim tüzel kişileri (belediye, il özel idaresi, köy, baro, üniversite vb.) arasındadır.", "1982 Anayasası m.123, m.126, m.127"),
			q2709(13, 20, "İleri", "Bir kamu tüzel kişiliğinin Anayasa m.123/3 uyarınca Cumhurbaşkanlığı kararnamesiyle kurulabilmesi için m.104/17’deki hangi temel sınırın da eş zamanlı olarak ihlal edilmemesi gerekir?", [
				"Kanunla açıkça düzenlenmiş bir konuda mevcut kanuna aykırı biçimde yeni bir kamu tüzel kişiliği kurulmaması ve Anayasa’da münhasıran kanunla kurulması öngörülen bir kurum olmaması",
				"TBMM’nin 400 oyla onaylaması",
				"Sadece OHAL döneminde kurulması",
				"Yalnızca yurt dışında kurulması",
				"Sermayesinin özel şirketlerce karşılanması"
			], 0, "m.123/3 CBK ile kamu tüzel kişiliği kurulmasına imkân verse de m.104/17 gereği kanunda açıkça düzenlenen veya Anayasa’da münhasıran kanunla kurulması emredilen alanlarda (ör. belediyeler, meslek kuruluşları, yükseköğretim kurumları) kanun şartı devam eder.", "1982 Anayasası m.104/17, m.123/3")
		]
	},
	{
		id: "anayasa-2709-test-14",
		testNumber: 14,
		title: "Test 14 · İdare II: Mahalli İdareler, Kurumlar ve Kanunsuz Emir",
		articleRange: "m. 127, 130–137",
		focusSummary: "Mahalli idarelerin organları ve seçimleri, idari vesayet, görevden uzaklaştırma, üniversiteler, RTÜK, meslek kuruluşları, Diyanet ve m.137 kanunsuz emir.",
		durationMinutes: 25,
		questions: [
			q2709(14, 1, "İleri", "Anayasa m.127’de düzenlenen “Mahalli idareler” hakkında aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Mahalli idareler; il, belediye veya köy halkının mahalli müşterek ihtiyaçlarını karşılamak üzere kuruluş esasları kanunla belirtilen ve karar organları, yine kanunda gösterilen, seçmenler tarafından seçilerek oluşturulan kamu tüzel kişileridir.",
				"Mahalli idarelerin seçimleri, m.67’deki esaslara göre beş yılda bir yapılır.",
				"Büyük yerleşim merkezleri için özel yönetim biçimleri kanunla getirilebilir.",
				"Mahalli idarelerin seçilmiş organlarının, organlık sıfatını kazanmalarına ilişkin itirazların çözümü ve kaybetmeleri konusundaki denetim İçişleri Bakanlığı tarafından kesin karara bağlanır.",
				"Mahalli idarelerin belirli kamu hizmetlerinin görülmesi amacı ile, kendi aralarında Cumhurbaşkanının izni ile birlik kurmaları, görevleri, yetkileri, maliye ve kolluk işleri ve merkezi idare ile karşılıklı bağ ve ilgileri kanunla düzenlenir."
			], 3, "Anayasa m.127/4 uyarınca mahalli idarelerin seçilmiş organlarının, organlık sıfatını kazanmalarına ilişkin itirazların çözümü ve kaybetmeleri konusundaki denetim “yargı yolu ile” (YSK / Danıştay) olur; İçişleri Bakanlığı organlık sıfatını kesin olarak sona erdiremez! (İçişleri Bakanı yalnızca geçici tedbir olarak görevden uzaklaştırabilir).", "1982 Anayasası m.127"),
			q2709(14, 2, "İleri", "Anayasa m.127/4’ün ikinci cümlesi uyarınca görevleriyle ilgili bir suç sebebiyle hakkında soruşturma veya kovuşturma açılan mahalli idare organları veya bu organların üyeleri hakkında geçici görevden uzaklaştırma yetkisi kimdedir?", [
				"Cumhurbaşkanı",
				"İçişleri Bakanı (kesin hükme kadar geçici bir tedbir olarak)",
				"İl Genel Meclisi",
				"Anayasa Mahkemesi",
				"TBMM İçişleri Komisyonu"
			], 1, "m.127/4: “Ancak, görevleri ile ilgili bir suç sebebi ile hakkında soruşturma veya kovuşturma açılan mahalli idare organları veya bu organların üyelerini, İçişleri Bakanı, geçici bir tedbir olarak, kesin hükme kadar uzaklaştırabilir.”", "1982 Anayasası m.127/4"),
			q2709(14, 3, "İleri", "Anayasa m.127/5 uyarınca merkezi idarenin mahalli idareler üzerindeki “idari vesayet” yetkisinin amaç ve sınırları arasında aşağıdakilerden hangisi yer almaz?", [
				"Mahalli hizmetlerin idarenin bütünlüğü ilkesine uygun şekilde yürütülmesini sağlamak",
				"Kamu görevlerinde birliği sağlamak",
				"Toplum yararını korumak",
				"Mahalli ihtiyaçların gereği gibi karşılanmasını sağlamak",
				"Seçilmiş mahalli idare organlarının yerine geçerek yerindelik gerekçesiyle her türlü belediye bütçesini doğrudan hazırlayıp yürütmek"
			], 4, "İdari vesayet istisnai ve kanunla belirlenen bir hukuki denetim yetkisidir; m.127/5 dört amacı sayar (idarenin bütünlüğü, kamu görevlerinde birlik, toplum yararı, mahalli ihtiyaçların gereği gibi karşılanması). Merkezi idare yerinden yönetim organlarının yerine geçerek onların tüm işlemlerini doğrudan tesis edemez.", "1982 Anayasası m.127/5"),
			q2709(14, 4, "Orta", "Anayasa m.127/6 uyarınca mahalli idarelere görevleri ile orantılı gelir kaynakları sağlanması ilkesi yanında, kendi aralarında birlik kurmaları hangi makamın iznine bağlanmıştır (2017 değişikliği sonrası)?", [
				"TBMM Başkanının izni ile",
				"Cumhurbaşkanının izni ile",
				"Danıştayın izni ile",
				"Sayıştayın izni ile",
				"Yüksek Seçim Kurulunun izni ile"
			], 1, "2017 tarihli 6771 sayılı Kanunla m.127/6’daki “Bakanlar Kurulunun izni ile” ibaresi “Cumhurbaşkanının izni ile” şeklinde değiştirilmiştir.", "1982 Anayasası m.127/6"),
			q2709(14, 5, "İleri", "Anayasa m.130 ve m.131’de düzenlenen “Yükseköğretim kurumları” ve “Yükseköğretim Kurulu (YÖK)” ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Üniversiteler ancak Devlet tarafından kanunla kurulur; ayrıca kazanç amacına yönelik olmamak şartıyla vakıflar tarafından da kanunla yükseköğretim kurumları kurulabilir.",
				"Üniversiteler ve bunlara bağlı birimler, Devletin gözetim ve denetimi altında olup güvenlik hizmetleri Devletçe sağlanır.",
				"Üniversite öğretim elemanları ve yardımcıları serbestçe her türlü bilimsel araştırma ve yayında bulunabilirler; ancak bu yetki Devletin varlığı ve bağımsızlığı ve milletin ve ülkenin bütünlüğü ve bölünmezliği aleyhinde faaliyette bulunma serbestliği vermez.",
				"Üniversiteler kamu tüzel kişiliğine ve bilimsel özerkliğe sahiptir.",
				"Yükseköğretim Kurulu üyelerinin tamamı yalnızca üniversite senatoları tarafından doğrudan seçilir; Cumhurbaşkanının YÖK’e üye seçme yetkisi yoktur."
			], 4, "Anayasa m.131/2 uyarınca Yükseköğretim Kurulu; üniversiteler ve Cumhurbaşkanı tarafından seçilen üyeler ile Cumhurbaşkanınca doğrudan seçilen üyelerden kurulur (2017 değişikliği sonrası Bakanlar Kurulu yerine Cumhurbaşkanı yer almıştır).", "1982 Anayasası m.130, m.131"),
			q2709(14, 6, "İleri", "Anayasa m.133’te düzenlenen “Radyo ve televizyon kuruluşları ve kamuyla ilişkili haber ajansları” hakkında 2005 değişikliği sonrasında Radyo ve Televizyon Üst Kurulunun (RTÜK) üyeleri kim tarafından seçilmektedir?", [
				"Cumhurbaşkanı tarafından doğrudan atanır.",
				"Siyasi parti gruplarının üye sayısı oranında belirlenecek üye sayısının ikişer katı olarak gösterecekleri adaylar arasından, her siyasi parti grubuna düşen üye sayısı esas alınmak suretiyle Türkiye Büyük Millet Meclisi Genel Kurulunca seçilir (9 üye).",
				"Yargıtay ve Danıştay Genel Kurulları tarafından seçilir.",
				"İletişim fakültesi dekanları tarafından seçilir.",
				"Yükseköğretim Kurulu tarafından atanır."
			], 1, "m.133/2 uyarınca RTÜK dokuz üyeden oluşur ve üyeler siyasi parti gruplarının üye sayısı oranında gösterdikleri ikişer kat aday arasından TBMM Genel Kurulunca seçilir.", "1982 Anayasası m.133/2"),
			q2709(14, 7, "İleri", "Anayasa m.135’te düzenlenen “Kamu kurumu niteliğindeki meslek kuruluşları” (Barolar, TOBB, TTB, TMMOB vb.) ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Kamu tüzel kişileridir ve kanunla kurulurlar.",
				"Organları, kendi üyeleri tarafından kanunda gösterilen usullere göre yargı gözetimi altında, gizli oyla seçilir.",
				"Amaçları dışında faaliyette bulunamazlar.",
				"Devletin idari ve mali denetimine tabi değildirler; hiçbir şekilde denetlenemezler.",
				"Sorumlu organların görevlerine kanunun gösterdiği merciin veya Cumhuriyet savcısının istemi üzerine mahkeme kararıyla son verilir ve yerlerine yenileri seçtirilir (gecikmesinde sakınca bulunan hallerde kanunla yetkili merciin kararı 24h/48h usulüne tabidir)."
			], 3, "Anayasa m.135/5’e göre: “Bu meslek kuruluşları üzerinde Devletin idari ve mali denetimine ilişkin kurallar kanunla düzenlenir.” Dolayısıyla idari ve mali denetime tabidirler.", "1982 Anayasası m.135"),
			q2709(14, 8, "Orta", "Anayasa m.136’da düzenlenen “Diyanet İşleri Başkanlığı” anayasal idare teşkilatı içinde nerede yer alır ve görevlerini hangi ilke doğrultusunda yürütür?", [
				"Yerinden yönetim kuruluşu olarak – özerklik ilkesi doğrultusunda",
				"Genel idare içinde yer alır – laiklik ilkesi doğrultusunda, bütün siyasi görüş ve düşüncelerin dışında kalarak ve milletçe dayanışma ve bütünleşmeyi amaç edinerek",
				"TBMM Başkanlığına bağlı olarak – çoğunlukçu demokrasi ilkesiyle",
				"Özel vakıf statüsünde – ticari esaslarla",
				"Mahalli idare birliği olarak – yerindelik ilkesiyle"
			], 1, "m.136: “Genel idare içinde yer alan Diyanet İşleri Başkanlığı, lâiklik ilkesi doğrultusunda, bütün siyasî görüş ve düşüncelerin dışında kalarak ve milletçe dayanışma ve bütünleşmeyi amaç edinerek, özel kanununda gösterilen görevleri yerine getirir.”", "1982 Anayasası m.136"),
			q2709(14, 9, "İleri", "Anayasa m.137’de düzenlenen “Kanunsuz emir” konusunda bir kamu görevlisinin (örneğin bir ilçede kaymakama veya kaymakamlık emrindeki bir memura verilen emrin) izlemesi gereken anayasal prosedür aşağıdakilerden hangisidir?", [
				"Memur hukuka aykırı gördüğü her emri yazılı istese bile kesinlikle yerine getirmez.",
				"Kamu hizmetlerinde herhangi bir sıfat ve suretle çalışmakta olan kimse, üstünden aldığı emri, yönetmelik, Cumhurbaşkanlığı kararnamesi, kanun veya Anayasa hükümlerine aykırı görürse, yerine getirmez ve bu aykırılığı o emri verene bildirir; ancak üstü emrinde ısrar eder ve bu emrini yazı ile yenilerse, emir yerine getirilir ve bu halde emri yerine getiren sorumlu olmaz.",
				"Yazılı emir yenilense dahi amir değil yalnızca emri yerine getiren memur sorumlu olur.",
				"Konusu suç teşkil eden emir de üst tarafından yazılı olarak yenilenirse yerine getirilir ve memur sorumsuz sayılır.",
				"Kanunsuz emir hükmü yalnızca belediye çalışanları için geçerlidir."
			], 1, "m.137/1–2 uyarınca hukuka (yönetmelik, CBK, kanun, Anayasa) aykırı görülen emir yerine getirilmez ve aykırılık üste bildirilir; üst yazılı olarak ısrar ederse emir yerine getirilir ve yerine getiren sorumlu olmaz. Ancak konusu suç teşkil eden emir hiçbir suretle yerine getirilmez; yerine getiren kimse sorumluluktan kurtulamaz.", "1982 Anayasası m.137"),
			q2709(14, 10, "İleri", "Anayasa m.137/3 uyarınca askerî hizmetlerin görülmesi ve acele hallerde kamu düzeni ve kamu güvenliğinin korunması için kanunla gösterilen istisnalar hangi hükümle ilgilidir?", [
				"Konusu suç teşkil eden emrin yerine getirilmesiyle",
				"Kanunsuz emrin yazılı yenilenmesi ve sorumluluk usulüne kanunla getirilebilecek istisnalarla",
				"Askerî yargının yeniden kurulmasıyla",
				"Diyanet İşleri Başkanlığının denetimiyle",
				"Kamu kurumu niteliğindeki meslek kuruluşlarının kapatılmasıyla"
			], 1, "m.137/3: “Askerî hizmetlerin görülmesi ve acele hallerde kamu düzeni ve kamu güvenliğinin korunması için kanunla gösterilen istisnalar saklıdır.” (Suç teşkil eden emir yasağı ise mutlak kalır).", "1982 Anayasası m.137/3"),
			q2709(14, 11, "İleri", "Anayasa m.127/3’te yer alan “Büyük yerleşim merkezleri için özel yönetim biçimleri getirilebilir” hükmünün pratikteki temel yasal karşılığı aşağıdakilerden hangisidir?", [
				"442 sayılı Köy Kanunu",
				"5216 sayılı Büyükşehir Belediyesi Kanunu (ve 6360 sayılı Kanun)",
				"2577 sayılı İYUK",
				"657 sayılı Devlet Memurları Kanunu",
				"2942 sayılı Kamulaştırma Kanunu"
			], 1, "m.127/3 büyük yerleşim merkezleri için özel yönetim biçimleri (büyükşehir belediyesi modeli) getirilmesine anayasal zemin oluşturur.", "1982 Anayasası m.127/3"),
			q2709(14, 12, "İleri", "2017 Anayasa değişikliği sonrasında Anayasa m.127/3’ün “Mahalli idarelerin seçimleri, 67 nci maddedeki esaslara göre beş yılda bir yapılır” kuralıyla birlikte m.127/3’ten çıkarılan hüküm nedir?", [
				"Milletvekili genel veya ara seçiminden önceki veya sonraki bir yıl içinde yapılması gereken mahalli idareler organlarına veya bu organların üyelerine ilişkin genel veya ara seçimlerin milletvekili genel veya ara seçimleriyle birlikte yapılacağına dair hüküm (yürürlükten kaldırılmıştır).",
				"Beş yıllık seçim süresi kuralı.",
				"Mahalli idarelerin kamu tüzel kişiliği.",
				"İdari vesayet denetimi.",
				"Belediye başkanlarının halk tarafından seçilmesi."
			], 0, "2017 değişikliği ile m.127/3’ün ikinci ve üçüncü cümleleri (milletvekili seçimine 1 yıl kala yerel seçimlerin birleştirilmesine dair cümle) yürürlükten kaldırılmıştır.", "1982 Anayasası m.127/3"),
			q2709(14, 13, "Orta", "Anayasa m.134 uyarınca “Atatürk Kültür, Dil ve Tarih Yüksek Kurumu” hangi idari makama bağlı olarak kurulmuştur?", [
				"Türkiye Büyük Millet Meclisi Başkanlığına",
				"Cumhurbaşkanının görevlendireceği bakana bağlı (2017 değişikliği sonrası)",
				"Yükseköğretim Kuruluna",
				"Anayasa Mahkemesine",
				"İçişleri Bakanlığına"
			], 1, "2017 değişikliğiyle m.134’teki “Başbakana bağlı” ibaresi “Cumhurbaşkanının görevlendireceği bakana bağlı” şeklinde değiştirilmiştir.", "1982 Anayasası m.134"),
			q2709(14, 14, "İleri", "Anayasa m.135/7 uyarınca millî güvenliğin, kamu düzeninin, suç işlenmesini veya suçun devamını önlemenin yahut yakalamanın gerektirdiği hallerde gecikmede sakınca varsa, kanunla bir merci meslek kuruluşunu veya üst kuruluşunu faaliyetten men ile yetkilendirilebilir; bu merciin kararı kaç saat içinde görevli hâkimin onayına sunulur ve hâkim en geç kaç saat içinde karar verir?", [
				"12 saat – 24 saat",
				"24 saat – 48 saat (aksi halde bu idari karar kendiliğinden yürürlükten kalkar)",
				"48 saat – 7 gün",
				"24 saat – 7 gün",
				"72 saat – 48 saat"
			], 1, "m.135/7’de de m.20, 21, 22, 28, 33 ile paralel olarak 24 saat içinde görevli hâkim onayına sunma ve hâkimin 48 saat içinde kararını açıklaması (aksi halde kararın kendiliğinden yürürlükten kalkması) güvencesi yer alır.", "1982 Anayasası m.135/7"),
			q2709(14, 15, "İleri", "Anayasa m.130/7’ye göre üniversite yönetim ve denetim organları ile öğretim elemanları hangi şartlar dışında görevlerinden uzaklaştırılamaz?", [
				"Cumhurbaşkanının tek başına idari tasarrufu ile her zaman uzaklaştırılabilirler.",
				"Yükseköğretim Kurulunun veya üniversitelerin yetkili organlarının dışında kalan makamlarca her ne suretle olursa olsun görevlerinden uzaklaştırılamazlar.",
				"Valilik veya kaymakamlık emriyle uzaklaştırılabilirler.",
				"TBMM Milli Eğitim Komisyonu kararıyla görevden alınırlar.",
				"Belediye encümeni kararıyla açığa alınırlar."
			], 1, "m.130/7: “Üniversite yönetim ve denetim organları ile öğretim elemanları; Yükseköğretim Kurulunun veya üniversitelerin yetkili organlarının dışında kalan makamlarca her ne suretle olursa olsun görevlerinden uzaklaştırılamazlar.”", "1982 Anayasası m.130/7"),
			q2709(14, 16, "İleri", "Anayasa m.130/6’ya göre üniversite rektörlerinin atanması ve dekanların seçimiyle ilgili Anayasa’da yazılı yetki paylaşımı nasıldır?", [
				"Rektörler Cumhurbaşkanınca, dekanlar Yükseköğretim Kurulunca seçilir ve atanır.",
				"Rektörleri YÖK, dekanları Cumhurbaşkanı atar.",
				"Her ikisini de öğrenciler gizli oyla seçer.",
				"Rektörler TBMM Genel Kurulunca seçilir.",
				"Dekanlar İçişleri Bakanlığınca atanır."
			], 0, "m.130/6: “Kanunun belirlediği usul ve esaslara göre; rektörler Cumhurbaşkanınca, dekanlar ise Yükseköğretim Kurulunca seçilir ve atanır.”", "1982 Anayasası m.130/6"),
			q2709(14, 17, "İleri", "Anayasa m.132 uyarınca Türk Silahlı Kuvvetleri ve emniyet teşkilatına bağlı yükseköğretim kurumları hangi temel esaslara tabidir?", [
				"YÖK’ün doğrudan mali denetimine",
				"Özel kanunlarının hükümlerine",
				"Belediye meclislerinin kararına",
				"Meslek odalarının tüzüğüne",
				"Vakıf üniversiteleri yönetmeliğine"
			], 1, "m.132: “Türk Silâhlı Kuvvetleri ve emniyet teşkilâtına bağlı yükseköğretim kurumları özel kanunlarının hükümlerine tabidir.”", "1982 Anayasası m.132"),
			q2709(14, 18, "İleri", "Anayasa m.127/1 uyarınca Türkiye’de Anayasa metninde adı açıkça sayılan üç mahalli idare türü hangileridir?", [
				"Bölge idaresi, büyükşehir belediyesi ve bucak",
				"İl (İl özel idaresi), belediye ve köy",
				"İlçe özel idaresi, belediye ve mahalle",
				"YİKOB, belediye ve köy",
				"Köy, mahalle ve kalkınma ajansı"
			], 1, "m.127/1: “Mahallî idareler; il, belediye veya köy halkının mahallî müşterek ihtiyaçlarını karşılamak üzere…” (Mahalle ve YİKOB Anayasa’da mahalli idare olarak sayılmamıştır).", "1982 Anayasası m.127/1"),
			q2709(14, 19, "İleri", "Bir ilçe kaymakamı olarak görev yapan amir, üst makamdan yazılı olarak aldığı emrin Türk Ceza Kanunu anlamında açıkça suç teşkil ettiğini (örneğin usulsüz resmi belge düzenlenmesi emri) tespit ederse m.137 karşısındaki hukuki yükümlülüğü nedir?", [
				"Üstü yazılı olarak ısrar ettiği için emri yerine getirir ve sorumluluk üstüne geçer.",
				"Konusu suç teşkil eden emir hiçbir suretle yerine getirilemez; yazılı ısrara rağmen yerine getirirse kendisi de ceza sorumluluğundan kurtulamaz.",
				"Emri önce uygular sonra Cumhuriyet savcısına ihbar eder.",
				"Yalnızca kaymakamlık yazı işleri müdürüne devreder.",
				"Valilik oluruyla suç unsuru ortadan kalkar."
			], 1, "m.137/2: “Konusu suç teşkil eden emir, hiçbir suretle yerine getirilmez; yerine getiren kimse sorumluluktan kurtulamaz.”", "1982 Anayasası m.137/2"),
			q2709(14, 20, "Orta", "Anayasa m.135/3’e göre kamu kurumu niteliğindeki meslek kuruluşları (örneğin barolar veya ticaret odaları) için aşağıdakilerden hangisi doğrudur?", [
				"Bu kuruluşlar serbest özel hukuk derneği statüsündedir.",
				"Kuruluş amaçları dışında faaliyette bulunamazlar; organlarının seçimlerinde siyasi partiler aday gösteremez.",
				"Organları İçişleri Bakanlığı tarafından atanır.",
				"Üyeleri zorunlu değildir; isteyen her esnaf mesleğini odasız sürdürebilir.",
				"Üyelerine hiçbir disiplin cezası veremezler."
			], 1, "m.135/3–4 uyarınca kamu kurumu niteliğindeki meslek kuruluşları amaçları dışında faaliyette bulunamaz; organlarının seçimlerinde siyasi partiler aday gösteremez.", "1982 Anayasası m.135/3–4")
		]
	},
	{
		id: "anayasa-2709-test-15",
		testNumber: 15,
		title: "Test 15 · Yargı I: Mahkemelerin Bağımsızlığı ve Genel Yargı İlkeleri",
		articleRange: "m. 138–145",
		focusSummary: "Hâkim ve savcıların bağımsızlığı, hâkimlik ve savcılık teminatı, yargı mesleği esasları, duruşmaların açıklığı, gerekçeli karar, askeri yargının kaldırılması ve adalet denetimi.",
		durationMinutes: 25,
		questions: [
			q2709(15, 1, "İleri", "Anayasa m.138’de düzenlenen “Mahkemelerin bağımsızlığı” ilkesi çerçevesinde yasama ve yürütme organlarına getirilen anayasal yasaklar arasında aşağıdakilerden hangisi yer almaz?", [
				"Hiçbir organ, makam, merci veya kişi, yargı yetkisinin kullanılmasında mahkemelere ve hâkimlere emir ve talimat veremez, genelge gönderemez, tavsiye ve telkinde bulunamaz.",
				"Görülmekte olan bir dava hakkında Yasama Meclisinde yargı yetkisinin kullanılması ile ilgili soru sorulamaz, görüşme yapılamaz veya herhangi bir beyanda bulunulamaz.",
				"Yasama ve yürütme organları ile idare, mahkeme kararlarına uymak zorundadır; bu organlar ve idare, mahkeme kararlarını hiçbir suretle değiştiremez ve bunların yerine getirilmesini geciktiremez.",
				"Hâkimler, görevlerinde bağımsızdırlar; Anayasa’ya, kanuna ve hukuka uygun olarak vicdani kanaatlerine göre hüküm verirler.",
				"Mahkeme kararlarının hukuki isabetinin idari işlemle yeniden değerlendirilmesini sağlamak üzere Cumhurbaşkanınca kararların icrası bir yıl süreyle ertelenebilir."
			], 4, "m.138/4 uyarınca yasama ve yürütme organları ile idare mahkeme kararlarına uymak zorundadır; bunları hiçbir suretle değiştiremez ve yerine getirilmesini geciktiremez.", "1982 Anayasası m.138"),
			q2709(15, 2, "İleri", "Anayasa m.139’da güvence altına alınan “Hâkimlik ve savcılık teminatı” neleri kapsar ve hangi istisnayı içerir?", [
				"Hâkimler ve savcılar azlolunamaz, kendileri istemedikçe Anayasa’da gösterilen yaştan (65) önce emekliye ayrılamaz; bir mahkemenin veya kadronun kaldırılması sebebiyle de olsa aylık, ödenek ve diğer özlük haklarından yoksun kılınamaz.",
				"Bir mahkemenin kaldırılması halinde o mahkemedeki hâkimlerin özlük hakları da tamamen sona erer.",
				"Hâkimler ve savcılar ancak Cumhurbaşkanının idari kararıyla 55 yaşında resen emekliye sevk edilir.",
				"Meslekten çıkarma cezası alan hâkim özlük haklarını daima korur.",
				"Hâkimlik teminatı yalnızca yüksek mahkeme üyeleri için geçerlidir."
			], 0, "m.139/1 hâkim ve savcıların azlolunamayacağını, kendi istemleri olmadıkça 65 yaşından önce emekliye ayrılamayacağını ve kadro/mahkeme kaldırılsa dahi aylık-ödenek-özlük haklarından yoksun kılınamayacağını düzenler; m.139/2 meslekten çıkarmayı gerektiren suçtan hüküm giyme, sağlık nedeniyle görev yapamama ve meslekte kalmasının uygun olmadığına karar verilme istisnalarını kanuna bırakır.", "1982 Anayasası m.139"),
			q2709(15, 3, "Orta", "Anayasa m.140/4’e göre hâkimler ve savcılar kaç yaşını bitirinceye kadar hizmet görürler?", [
				"60 yaşını",
				"62 yaşını",
				"65 yaşını",
				"67 yaşını",
				"70 yaşını"
			], 2, "m.140/4: “Hâkimler ve savcılar altmışbeş yaşını bitirinceye kadar hizmet görürler…”", "1982 Anayasası m.140/4"),
			q2709(15, 4, "İleri", "Anayasa m.140’ta düzenlenen “Hâkimlik ve savcılık mesleği” esaslarına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Hâkimler, mahkemelerin bağımsızlığı ve hâkimlik teminatı esaslarına göre görev ifa ederler.",
				"Hâkimler ve savcılar adlî ve idarî yargı hâkim ve savcıları olarak görev yaparlar.",
				"Hâkimler ve savcılar, kanunda belirtilenlerden başka, resmî ve özel hiçbir görev alamazlar.",
				"Hâkimler ve savcılar idari görevleri yönünden Adalet Bakanlığına bağlıdırlar.",
				"2017 Anayasa değişikliği sonrasında askeri yargı hâkim ve savcılarının ayrı yargı kolundaki genel statüsü Anayasa m.140’ta genişletilerek korunmuştur."
			], 4, "2017 tarihli 6771 sayılı Kanunla askeri yargı (Askerî Yargıtay, AYİM ve m.145 askeri mahkemeler) kaldırılmıştır; m.140/1’de “Hâkimler ve savcılar adlî ve idarî yargı hâkim ve savcıları olarak görev yaparlar” denilmektedir.", "1982 Anayasası m.140"),
			q2709(15, 5, "İleri", "Anayasa m.141’de düzenlenen “Duruşmaların açık ve kararların gerekçeli olması” ilkesine ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Mahkemelerde duruşmalar herkese açıktır.",
				"Duruşmaların bir kısmının veya tamamının kapalı yapılmasına ancak genel ahlâkın veya kamu güvenliğinin kesin olarak gerekli kıldığı hallerde karar verilebilir.",
				"Küçüklerin yargılanması hakkında kanunla özel hükümler konulur.",
				"Bütün mahkemelerin her türlü kararları gerekçeli olarak yazılır.",
				"Davaların en az giderle ve mümkün olan süratle sonuçlandırılması yalnızca tarafların sorumluluğunda olup yargının görevi değildir."
			], 4, "m.141/4: “Davaların en az giderle ve mümkün olan süratle sonuçlandırılması, yargının görevidir.”", "1982 Anayasası m.141"),
			q2709(15, 6, "Orta", "Anayasa m.142 uyarınca mahkemelerin kuruluşu, görev ve yetkileri, işleyişi ve yargılama usulleri hangi hukuki norm ile düzenlenir?", [
				"Cumhurbaşkanlığı Kararnamesiyle",
				"Kanunla",
				"Hâkimler ve Savcılar Kurulu yönetmeliğiyle",
				"Adalet Bakanlığı genelgesiyle",
				"Yüksek mahkeme içtüzükleriyle"
			], 1, "m.142/1: “Mahkemelerin kuruluşu, görev ve yetkileri, işleyişi ve yargılama usulleri kanunla düzenlenir.”", "1982 Anayasası m.142"),
			q2709(15, 7, "İleri", "2017 Anayasa değişikliği ile Anayasa m.142/2’ye eklenen disiplin mahkemelerine ilişkin anayasal kural nedir?", [
				"Bütün kamu kurumlarında özerk disiplin mahkemeleri kurulur.",
				"Disiplin mahkemeleri dışında askerî mahkemeler kurulamaz; ancak savaş halinde, asker kişilerin görevleriyle ilgili olarak işledikleri suçlara ait davalara bakmakla görevli askerî mahkemeler kurulabilir.",
				"Askerî mahkemeler barış zamanında da tüm sivil suçlara bakar.",
				"Askerî Yargıtay yeniden ihdas edilmiştir.",
				"Disiplin mahkemeleri de tamamen yasaklanmıştır."
			], 1, "2017 değişikliğiyle m.145 yürürlükten kaldırılmış ve m.142/2’ye “Disiplin mahkemeleri dışında askerî mahkemeler kurulamaz. Ancak savaş halinde, asker kişilerin görevleriyle ilgili olarak işledikleri suçlara ait davalara bakmakla görevli askerî mahkemeler kurulabilir” hükmü eklenmiştir.", "1982 Anayasası m.142/2, m.145 (mülga)"),
			q2709(15, 8, "Orta", "Anayasa m.144’te düzenlenen “Adalet hizmetlerinin denetimi” (2010 değişikliği sonrası) kimin tarafından yerine getirilir?", [
				"Doğrudan TBMM Adalet Komisyonu üyelerince",
				"Adalet hizmetleri ile savcıların idari görevleri yönünden Adalet Bakanlığınca adalet müfettişleri ile hâkim ve savcı mesleğinden olan iç denetçiler eliyle; araştırma, inceleme ve soruşturma işlemleri ise adalet müfettişleri eliyle yapılır.",
				"Yalnızca Devlet Denetleme Kurulunca",
				"Mülki idare amirlerince",
				"Sayıştay denetçilerince"
			], 1, "m.144 (2010 değişikliği): Adalet hizmetleri ile savcıların idari görevleri yönünden Adalet Bakanlığınca adalet müfettişleri ile hâkim ve savcı mesleğinden olan iç denetçiler eliyle; araştırma, inceleme ve soruşturma işlemleri adalet müfettişleri eliyle yapılır.", "1982 Anayasası m.144"),
			q2709(15, 9, "İleri", "2004 Anayasa değişikliği ile Devlet Güvenlik Mahkemelerini düzenleyen 143. madde hangi hukuki işleme konu olmuştur?", [
				"2004 tarihli 5170 sayılı Kanunla yürürlükten kaldırılmıştır.",
				"2017 değişikliğiyle Bölge Adliye Mahkemelerine dönüştürülmüştür.",
				"2010’da Anayasa Mahkemesine bağlanmıştır.",
				"Sadece terör suçları için Anayasa’da tutulmuştur.",
				"Hâlen m.143’te yürürlüktedir."
			], 0, "Devlet Güvenlik Mahkemelerini düzenleyen Anayasa m.143, 2004 tarihli 5170 sayılı Kanunla yürürlükten kaldırılmıştır.", "1982 Anayasası m.143 (mülga)"),
			q2709(15, 10, "İleri", "Anayasa m.138/2 uyarınca TBMM Genel Kurulunda görülmekte olan bir dava hakkında yargı yetkisinin kullanılmasıyla ilgili soru sorulamaması ve görüşme yapılamamasının anayasal amacı nedir?", [
				"TBMM’nin kanun yapma yetkisini kaldırmak",
				"Yargılama süreci devam ederken yasama organı üyelerinin hâkimler üzerinde siyasi baskı ve telkin oluşturmasını önleyerek yargı bağımsızlığını korumak",
				"Hâkimlerin basın yoluyla açıklamalarda bulunmasını sağlamak",
				"Basın organlarının duruşmaları izlemesini yasaklamak",
				"Cumhurbaşkanının davaya müdahil olmasını kolaylaştırmak"
			], 1, "m.138/2 görülmekte olan dava hakkında Mecliste soru sorulmasını, görüşme yapılmasını ve beyanda bulunulmasını yasaklayarak yargının yasamadan gelen etkilere karşı bağımsızlığını güvence altına alır.", "1982 Anayasası m.138/2"),
			q2709(15, 11, "İleri", "Anayasa m.140/5 uyarınca hâkimler ve savcılar hakkında “idari görevleri yönünden Adalet Bakanlığına bağlıdırlar” hükmü hangi durumda yargı bağımsızlığına zarar vermez?", [
				"Adalet Bakanının bir hâkime görülmekte olan davada nasıl karar vereceğini bildirmesinde",
				"Kalem işleri, bina, bütçe ve adli teşkilatın idari işleyişi bakımından idari bağlılıkta; yargılama faaliyetinde ise hâkimler tamamen bağımsızdır ve Adalet Bakanlığı yargısal emir veremez.",
				"Bakanın hâkimin kararını bozmasında",
				"Bakanın savcılara davayı mutlaka açmama talimatı vermesinde",
				"Hâkimlerin terfilerinin tek başına Bakan tarafından yapılmasında"
			], 1, "m.140/5 gereği idari görevler dışındaki yargısal görev ve bağımsızlıkta hâkim ve savcılar yalnızca Anayasa, kanun ve hukuka göre vicdani kanaatleriyle hareket eder (m.138); özlük-disiplin işlemleri ise HSK’ya (m.159) aittir.", "1982 Anayasası m.138, m.140/5, m.159"),
			q2709(15, 12, "İleri", "Anayasa m.141/3’te yer alan “Bütün mahkemelerin her türlü kararları gerekçeli olarak yazılır” kuralı Anayasa’nın hangi temel hak maddesiyle doğrudan örtüşür?", [
				"m.36 Hak arama hürriyeti ve adil yargılanma hakkı",
				"m.43 Kıyılardan yararlanma",
				"m.72 Vatan hizmeti",
				"m.59 Sporun geliştirilmesi",
				"m.63 Tabiat varlıklarının korunması"
			], 0, "Gerekçeli karar hakkı hem m.141/3’ün kurumsal emri hem de m.36’daki adil yargılanma hakkının temel unsurlarından biridir.", "1982 Anayasası m.36, m.141/3"),
			q2709(15, 13, "Orta", "Anayasa m.140/3’e göre hâkimler ve savcılar hakkında mesleğe kabul edilme, atanma, yükselme, geçici veya sürekli görevlendirme ve disiplin konularında karar verme yetkisi temel olarak hangi anayasal kurula bırakılmıştır?", [
				"Anayasa Mahkemesi",
				"Hâkimler ve Savcılar Kurulu (HSK)",
				"TBMM Adalet Komisyonu",
				"Danıştay Genel Kurulu",
				"Devlet Denetleme Kurulu"
			], 1, "m.140/3 ve m.159 uyarınca adli ve idari yargı hâkim ve savcılarının özlük işleri (mesleğe kabul, atama, nakil, yükselme, disiplin) kanunun öngördüğü usullere göre HSK tarafından yürütülür.", "1982 Anayasası m.140, m.159"),
			q2709(15, 14, "İleri", "Bir idare mahkemesinin bir ilçe kaymakamının tesis ettiği bir idari işlemi iptal etmesine rağmen, kaymakamlık makamının mahkeme kararını uygulamaktan keyfi biçimde kaçınması veya geciktirmesi hangi Anayasa maddesinin açık ihlalidir?", [
				"m.138/4 (Yasama ve yürütme organları ile idarenin mahkeme kararlarına uyma zorunluluğu)",
				"m.95 (TBMM İçtüzüğü)",
				"m.101 (Cumhurbaşkanı seçimi)",
				"m.118 (MGK)",
				"m.176 (Başlangıç metni)"
			], 0, "m.138/4: “Yasama ve yürütme organları ile idare, mahkeme kararlarına uymak zorundadır; bu organlar ve idare, mahkeme kararlarını hiçbir suretle değiştiremez ve bunların yerine getirilmesini geciktiremez.”", "1982 Anayasası m.138/4"),
			q2709(15, 15, "İleri", "Anayasa m.141/2 uyarınca mahkemede kapalı duruşma yapılmasına karar verilebilecek iki anayasal sebep aşağıdakilerden hangisidir?", [
				"Tarafların ekonomik gücü ve medya ilgisi",
				"Genel ahlâkın veya kamu güvenliğinin kesin olarak gerekli kıldığı haller",
				"Davanın siyasi partilerle ilgili olması ve seçim dönemine denk gelmesi",
				"Sadece hâkimin iş yoğunluğu",
				"Avukatların yazılı talebi"
			], 1, "m.141/1–2 uyarınca duruşmalar herkese açıktır; ancak genel ahlâkın veya kamu güvenliğinin kesin olarak gerekli kıldığı hallerde duruşmaların bir kısmının veya tamamının kapalı yapılmasına karar verilebilir.", "1982 Anayasası m.141/1–2"),
			q2709(15, 16, "İleri", "Anayasa m.140/6 uyarınca hâkim ve savcıların kanunlarda belirtilenler dışında resmi veya özel hiçbir görev alamamalarının temel gerekçesi nedir?", [
				"Yargısal bağımsızlığın ve tarafsızlığın korunması (menfaat çatışmasının önlenmesi)",
				"Memur maaş bütçesinin küçültülmesi",
				"Bakanlıklarda kadro açığının kapatılması",
				"Siyasi partilere üye olmalarının teşvik edilmesi",
				"Yargıtay iş yükünün azaltılması"
			], 0, "m.140/6 hâkim ve savcıların bağımsızlığı ve tarafsızlığının zedelenmemesi için kanunda belirtilenler dışında resmi ve özel hiçbir görev alamayacaklarını emreder.", "1982 Anayasası m.140/6"),
			q2709(15, 17, "Orta", "Anayasa m.139/2 uyarınca hâkimlik teminatının istisnası olarak meslekten çıkarılmayı gerektiren bir suçtan dolayı hüküm giymiş olanlar dışında, sağlık bakımından görevini yerine getiremeyeceği kesin olarak anlaşılanlar ile meslekte kalmasının uygun olmadığına karar verilenler hakkında uygulanacak usul ne ile düzenlenir?", [
				"Yalnızca Adalet Bakanlığı genelgesiyle",
				"Kanunla",
				"Cumhurbaşkanlığı Kararnamesiyle",
				"TBMM kararıyla",
				"Valilik onayıyla"
			], 1, "m.139/2’ye göre bu istisnaların uygulanma usulleri kanunla düzenlenir (2802 sayılı Hâkimler ve Savcılar Kanunu ve HSK mevzuatı).", "1982 Anayasası m.139/2"),
			q2709(15, 18, "İleri", "Anayasa m.9 ve m.138–140 birlikte ele alındığında, yürütme yetkisinden farklı olarak yargı yetkisinin Türk Milleti adına kimlerce kullanılacağı belirtilmiştir?", [
				"Cumhurbaşkanına bağlı idari kurullarca",
				"Bağımsız ve tarafsız mahkemelerce",
				"TBMM Dilekçe ve Adalet Komisyonlarınca",
				"Mülki idare amirleri ve kolluk birimlerince",
				"Kamu Denetçiliği Kurumunca"
			], 1, "Anayasa m.9 (2017 değişikliği sonrası): “Yargı yetkisi, Türk Milleti adına bağımsız ve tarafsız mahkemelerce kullanılır.”", "1982 Anayasası m.9, m.138"),
			q2709(15, 19, "İleri", "Anayasa m.140/7 uyarınca hâkim ve savcıların derece yükselmesi, yer değiştirme ve mesleğe kabulleri hangi ilkeler gözetilerek düzenlenir?", [
				"Mahkemelerin bağımsızlığı ve hâkimlik teminatı esaslarına göre kanunla",
				"Yürütme organının yıllık performans kararnamesiyle",
				"Seçim bölgelerindeki nüfus oranlarına göre CBK ile",
				"Parti gruplarının ortak önergesiyle",
				"Sadece kıdem yılına bakılarak yönetmelikle"
			], 0, "m.140/3: “Hâkim ve savcıların nitelikleri, atanmaları, hakları ve ödevleri, aylık ve ödenekleri, meslekte ilerlemeleri, görevlerinin ve görev yerlerinin geçici veya sürekli olarak değiştirilmesi, haklarında disiplin kovuşturması açılması ve disiplin cezası verilmesi, görevleriyle ilgili veya görevleri sırasında işledikleri suçlarından dolayı soruşturma yapılması ve yargılanmalarına karar verilmesi, meslekten çıkarmayı gerektiren suçluluk veya yetersizlik halleri ve meslek içi eğitimleri ile diğer özlük işleri mahkemelerin bağımsızlığı ve hâkimlik teminatı esaslarına göre kanunla düzenlenir.”", "1982 Anayasası m.140/3"),
			q2709(15, 20, "İleri", "2017 Anayasa değişikliği sonrasında Anayasa’nın 145. maddesi (Askerî yargı) hakkında aşağıdakilerden hangisi doğrudur?", [
				"145. madde yürürlükten kaldırılmıştır.",
				"145. maddeye göre Askerî Yargıtay 12 yıl görev yapar.",
				"Barış zamanında sivillerin askerî mahkemelerde yargılanması genişletilmiştir.",
				"AYİM yalnızca valilik işlemlerini denetler.",
				"Disiplin mahkemeleri tamamen kaldırılmıştır."
			], 0, "2017 tarihli 6771 sayılı Kanunla Askerî yargıyı düzenleyen m.145 ile Askerî Yargıtay (m.156) ve AYİM (m.157) yürürlükten kaldırılmıştır.", "1982 Anayasası m.145 (mülga), m.156–157 (mülga)")
		]
	},
	{
		id: "anayasa-2709-test-16",
		testNumber: 16,
		title: "Test 16 · Yargı II: Anayasa Mahkemesi ve Norm Denetimi",
		articleRange: "m. 146–153",
		focusSummary: "AYM’nin 15 üyeli yapısı (12 CB + 3 TBMM), görev süresi, çalışma düzeni, soyut norm denetimi (iptal davası 10/60 gün), somut norm denetimi (itiraz yolu) ve kararların nitelikleri.",
		durationMinutes: 25,
		questions: [
			q2709(16, 1, "İleri", "2017 Anayasa değişikliği sonrası Anayasa m.146 uyarınca Anayasa Mahkemesinin (AYM) üye sayısı ve üyelerin seçilme kaynağı aşağıdakilerden hangisinde doğru verilmiştir?", [
				"17 üye: 14’ünü Cumhurbaşkanı, 3’ünü TBMM seçer.",
				"15 üye: 3’ünü TBMM, 12’sini Cumhurbaşkanı seçer.",
				"15 üye: 5’ini TBMM, 10’unu Cumhurbaşkanı seçer.",
				"11 asıl 4 yedek üye: tamamını HSK seçer.",
				"15 üye: 6’sını Yargıtay, 5’ini Danıştay, 4’ünü Cumhurbaşkanı doğrudan seçer."
			], 1, "2017 değişikliğiyle askeri yüksek mahkemelerden gelen 2 üyelik kaldırıldığı için AYM üye sayısı 17’den 15’e düşmüştür: 3 üyeyi TBMM (Sayıştaydan 2, baro başkanlarının göstereceği serbest avukatlardan 1), 12 üyeyi Cumhurbaşkanı (3 Yargıtay, 2 Danıştay, 3 YÖK’ün göstereceği öğretim üyeleri, 4 doğrudan üst kademe yöneticisi/serbest avukat/hâkim-savcı/AYM raportörleri arasından) seçer.", "1982 Anayasası m.146"),
			q2709(16, 2, "İleri", "Anayasa m.146/3’e göre TBMM tarafından seçilecek 3 Anayasa Mahkemesi üyesi için yapılan oylamalarda aranan nisaplar sırasıyla hangi usulle aynıdır?", [
				"İlk oylamada 2/3 (400), ikinci oylamada salt çoğunluk (301), üçüncü oylamada en çok oy alan seçilir.",
				"Tek oylamada 360 oy aranır.",
				"Her oylamada katılanların salt çoğunluğu yeterlidir.",
				"İlk iki oylamada 400, üçüncü oylamada 301, dördüncüde en çok oy alan seçilir.",
				"Açık oyla salt çoğunluk aranır."
			], 0, "m.146/3 uyarınca TBMM’nin her boş üyelik için göstereceği 3 aday içinden yapacağı gizli oylamada: 1. oylamada üye tamsayısının 2/3 (400), sağlanamazsa 2. oylamada üye tamsayısının salt çoğunluğu (301) aranır; 2. oylamada da sağlanamazsa en çok oy alan 2 aday arasında yapılacak 3. oylamada en fazla oy alan aday seçilmiş olur.", "1982 Anayasası m.146/3"),
			q2709(16, 3, "Orta", "Anayasa m.147 uyarınca Anayasa Mahkemesi üyelerinin görev süresi, yeniden seçilme yasağı ve yaş haddi hakkında aşağıdakilerden hangisi doğrudur?", [
				"12 yıl için seçilirler, bir kimse iki defa AYM üyesi seçilemez ve 65 yaşını doldurunca emekliye ayrılırlar.",
				"10 yıl için seçilirler ve bir kez yeniden seçilebilirler.",
				"8 yıl için seçilirler, yaş haddi 67’dir.",
				"Ömür boyu görev yaparlar.",
				"12 yıl için seçilirler ve 70 yaşında emekliye ayrılırlar."
			], 0, "m.147/1: “Anayasa Mahkemesi üyeleri oniki yıl için seçilirler. Bir kimse iki defa Anayasa Mahkemesi üyesi seçilemez. Anayasa Mahkemesi üyeleri altmışbeş yaşını doldurunca emekliye ayrılırlar.” (Not: Başkan ve iki başkanvekili ise kendi aralarından gizli oyla 4 yıl için seçilirler ve süresi bitenler yeniden Başkan/Başkanvekili seçilebilir!).", "1982 Anayasası m.146/5, m.147/1"),
			q2709(16, 4, "İleri", "Anayasa m.148 ve m.149 birlikte değerlendirildiğinde Anayasa Mahkemesinin çalışma usulü ve toplantı/karar nisaplarına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Anayasa Mahkemesi, iki bölüm ve Genel Kurul halinde çalışır; bölümler başkanvekili başkanlığında dört üyenin katılımıyla toplanır.",
				"Genel Kurul, Mahkeme Başkanının veya Başkanın belirleyeceği başkanvekilinin başkanlığında en az on üye ile toplanır.",
				"Bölümler ve Genel Kurul, kararlarını salt çoğunlukla alır; bireysel başvuruların kabul edilebilirlik incelemesi için komisyonlar oluşturulabilir.",
				"Siyasi partilere ilişkin dava ve başvurulara, iptal ve itiraz davaları ile Yüce Divan sıfatıyla yürütülecek yargılamalara Genel Kurulca bakılır; bireysel başvurular ise bölümlerce karara bağlanır.",
				"Anayasa değişikliğinde iptal, siyasi partilerin kapatılması veya Devlet yardımından yoksun bırakılması kararları için de salt çoğunluk yeterlidir."
			], 4, "Anayasa m.149/3 uyarınca Anayasa değişikliğinde iptale, siyasi partilerin kapatılmasına ya da Devlet yardımından yoksun bırakılmasına karar verilebilmesi için “toplantıya katılan üyelerin üçte iki oy çokluğu” şarttır (salt çoğunluk yetmez!).", "1982 Anayasası m.149"),
			q2709(16, 5, "İleri", "Anayasa m.148/1 uyarınca Anayasa Mahkemesinin soyut ve somut norm denetimi kapsamına giren ve girmeyen işlemler hakkında aşağıdakilerden hangisi yanlıştır?", [
				"Kanunların, Cumhurbaşkanlığı kararnamelerinin ve TBMM İçtüzüğünün Anayasa’ya şekil ve esas bakımlarından uygunluğunu denetler.",
				"Anayasa değişikliklerini sadece şekil bakımından inceler ve denetler.",
				"Olağanüstü hallerde ve savaş hallerinde çıkarılan Cumhurbaşkanlığı kararnamelerinin şekil ve esas bakımından Anayasa’ya aykırılığı iddiasıyla AYM’de dava açılamaz.",
				"Usulüne göre yürürlüğe konulmuş milletlerarası antlaşmalar hakkında Anayasa’ya aykırılık iddiasıyla AYM’ye başvurulamaz (m.90/5).",
				"İnkılap Kanunları hakkında şekil ve esas bakımından AYM’de kolaylıkla iptal kararı verilebilir."
			], 4, "Anayasa m.174’te sayılan 8 İnkılap Kanununun hiçbir hükmünün Anayasa’ya aykırı olduğu şeklinde anlaşılamayacağı ve yorumlanamayacağı Anayasa güvencesindedir.", "1982 Anayasası m.90/5, m.148/1, m.174"),
			q2709(16, 6, "İleri", "Anayasa m.148/2’ye göre kanunların “şekil bakımından” denetimi ve Anayasa değişikliklerinin “şekil bakımından” denetimi arasındaki kapsam ve dava açma hakkı farkı nedir?", [
				"Kanunların şekil denetimini Cumhurbaşkanı veya TBMM’nin en az 1/5’i (120 üye) ister ve son oylamanın öngörülen çoğunlukla yapılıp yapılmadığıyla sınırlıdır; Anayasa değişikliklerinde ise yalnızca Cumhurbaşkanı veya TBMM’nin en az 1/5’i dava açabilir ve teklif/oylama çoğunluğu ile ivedilikle görüşülemeyeceği şartlarına uyulup uyulmadığı incelenir.",
				"Kanunların şekil denetimine itiraz yoluyla (somut norm denetimiyle) mahkemeler de başvurabilir.",
				"Anayasa değişikliklerinin şekil denetimi 60 gün içinde açılır.",
				"Kanunların şekil denetiminde en fazla üyeye sahip iki siyasi parti grubu da dava açabilir.",
				"Anayasa değişikliklerinde şekil bozukluğu için itiraz yolu açıktır."
			], 0, "m.148/2 ve m.150–151: Şekil bozukluğuna dayalı iptal davasını hem kanunlarda hem Anayasa değişikliklerinde sadece Cumhurbaşkanı veya TBMM üyelerinin 1/5’i (120 milletvekili) açabilir (siyasi parti grupları şekil davası açamaz, sadece esas davası açabilir!); süre yayımından itibaren 10 gündür (esasta 60 gün). Ayrıca şekil bozukluğu itiraz (somut norm) yoluyla ileri sürülemez!", "1982 Anayasası m.148/2, m.150, m.151"),
			q2709(16, 7, "İleri", "Anayasa m.150’ye göre bir olağan Cumhurbaşkanlığı Kararnamesinin veya bir kanunun “esas bakımından” iptali istemiyle doğrudan Anayasa Mahkemesinde iptal davası (soyut norm denetimi) açmaya yetkili olanlar ve dava açma süresi nedir?", [
				"Cumhurbaşkanı, TBMM’de en fazla üyeye sahip iki siyasi parti grubu ve TBMM üye tamsayısının en az beşte biri (120) tutarındaki üyeler – yayımından başlayarak altmış gün içinde",
				"Sadece Cumhurbaşkanı ve TBMM Başkanı – 30 gün içinde",
				"Herhangi bir siyasi parti genel başkanı – 15 gün içinde",
				"Danıştay Başsavcısı ve Yargıtay Cumhuriyet Başsavcısı – 60 gün içinde",
				"En az 100.000 seçmen – 90 gün içinde"
			], 0, "2017 değişikliği ile “iktidar ve ana muhalefet partisi Meclis grupları” yerine “TBMM’de en fazla üyeye sahip iki siyasi parti grubu” ibaresi gelmiştir. Süre esas bakımından iptal davalarında Resmi Gazete’de yayımdan itibaren 60 gündür (m.151).", "1982 Anayasası m.150, m.151"),
			q2709(16, 8, "İleri", "Anayasa m.152’de düzenlenen “Somut norm denetimi” (itiraz yolu) ile ilgili aşağıdaki kurallardan hangisi yanlıştır?", [
				"Bir davaya bakmakta olan mahkeme, uygulanacak bir kanun veya Cumhurbaşkanlığı kararnamesinin hükümlerini Anayasa’ya aykırı görürse veya taraflardan birinin ileri sürdüğü aykırılık iddiasının ciddi olduğu kanısına varırsa, Anayasa Mahkemesinin bu konuda vereceği karara kadar davayı geri bırakır.",
				"Anayasa Mahkemesi, işin kendisine gelişinden başlamak üzere beş ay içinde kararını verir ve açıklar; bu süre içinde karar verilmezse mahkeme davayı yürürlükteki kanun hükümlerine göre sonuçlandırır.",
				"Anayasa Mahkemesinin işin esasına girerek verdiği ret kararının Resmi Gazete’de yayımlanmasından sonra on yıl geçmedikçe aynı kanun hükmünün Anayasa’ya aykırılığı iddiasıyla tekrar başvuruda bulunulamaz.",
				"Somut norm denetimi (itiraz yolu) ile Anayasa değişikliklerinin şekil bozukluğu ve kanunların şekil bozukluğu da mahkemelerce AYM önüne götürülebilir.",
				"AYM kararı, esas hakkındaki karar kesinleşinceye kadar gelirse, mahkeme buna uymak zorundadır."
			], 3, "m.148/2 ve AYM içtihatlarına göre hem Anayasa değişikliklerinin şekil denetimi hem de kanunların şekil bozukluğu somut norm denetimi (itiraz yolu) ile ileri sürülemez; yalnızca esas bakımından aykırılık itiraz yoluna konu olabilir.", "1982 Anayasası m.148/2, m.152"),
			q2709(16, 9, "İleri", "Anayasa m.152/3’teki “on yıllık başvuru yasağı”nın doğabilmesi için AYM’nin önceki kararının hangi nitelikte olması zorunludur?", [
				"Usulden veya görevsizlikten verilen ret kararı",
				"İşin esasına girilerek verilen ret kararı (Resmi Gazete’de yayımlanmasından itibaren 10 yıl geçmedikçe aynı hüküm için itiraz yoluna gidilemez)",
				"Sadece bireysel başvuruda verilen kabul edilemezlik kararı",
				"Sadece yürürlüğü durdurma kararı",
				"İptal kararı verilmesi"
			], 1, "m.152/son: “Anayasa Mahkemesinin işin esasına girerek verdiği ret kararının Resmî Gazetede yayımlanmasından sonra on yıl geçmedikçe aynı kanun hükmünün Anayasaya aykırılığı iddiasıyla tekrar başvuruda bulunulamaz.” (Not: Bu 10 yıl yasağı soyut norm denetimi değil itiraz yolu için geçerlidir).", "1982 Anayasası m.152/son"),
			q2709(16, 10, "İleri", "Anayasa m.153’te düzenlenen “Anayasa Mahkemesi kararları” ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Anayasa Mahkemesinin kararları kesindir ve iptal kararları gerekçesi yazılmadan açıklanamaz.",
				"Anayasa Mahkemesi bir kanun veya Cumhurbaşkanlığı kararnamesinin tamamını veya bir hükmünü iptal ederken, kanun koyucu gibi hareketle, yeni bir uygulamaya yol açacak biçimde hüküm tesis edemez.",
				"Kanun, Cumhurbaşkanlığı kararnamesi veya TBMM İçtüzüğü ya da bunların hükümleri, iptal kararlarının Resmi Gazete’de yayımlandığı tarihte yürürlükten kalkar; gereken hallerde AYM iptal hükmünün yürürlüğe gireceği tarihi ayrıca kararlaştırabilir, ancak bu tarih kararın Resmi Gazete’de yayımlandığı günden başlayarak bir yılı geçemez.",
				"İptal kararları kural olarak geçmişe yürümez.",
				"İptal kararları yalnızca iptal davasını açan tarafları bağlar; yasama, yürütme, yargı organları ile gerçek ve tüzel kişileri bağlamaz."
			], 4, "m.153/son: “Anayasa Mahkemesi kararları Resmî Gazetede hemen yayımlanır ve yasama, yürütme ve yargı organlarını, idare makamlarını, gerçek ve tüzelkişileri bağlar.”", "1982 Anayasası m.153"),
			q2709(16, 11, "İleri", "Anayasa m.153/4 uyarınca AYM, bir kanun hükmünün iptal edilmesinin doğuracağı hukuki boşluğu kamu düzenini tehdit edici nitelikte görürse en fazla ne kadar süre vererek iptal kararının yürürlüğünü erteleyebilir ve bu süre zarfında TBMM’den beklenen nedir?", [
				"En fazla 6 ay – İçişleri Bakanlığının yönetmelik çıkarması",
				"En fazla 1 yıl – İptal kararının yürürlüğe gireceği tarihe kadar TBMM’nin bu konudaki kanun tekliflerini öncelikle görüşüp karara bağlaması",
				"En fazla 2 yıl – Cumhurbaşkanının geçici CBK çıkarması",
				"En fazla 90 gün – Danıştayın içtihat birleştirmesi",
				"Süre sınırı olmaksızın süresiz erteleme"
			], 1, "m.153/3–4 uyarınca AYM iptal kararının yürürlüğe gireceği tarihi kararın Resmi Gazete’de yayımlandığı günden başlayarak 1 yılı geçmemek üzere ayrıca kararlaştırabilir; bu durumda TBMM iptal kararının doğurduğu hukuki boşluğu dolduracak kanun teklifini öncelikle görüşüp karara bağlar.", "1982 Anayasası m.153/3–4"),
			q2709(16, 12, "İleri", "Anayasa m.146/2–4’te Cumhurbaşkanının YÖK’ün göstereceği adaylar arasından AYM’ye seçeceği 3 üyenin akademik/mesleki alanları nasıl sınırlandırılmıştır?", [
				"Tıp, mühendislik ve ilahiyat öğretim üyeleri arasından",
				"Hukuk, iktisat ve siyasal bilimler dallarında görev yapan yükseköğretim kurumlarının öğretim üyeleri arasından (en az ikisi hukukçu olmak üzere)",
				"Herhangi bir fakülteden rastgele 3 profesör arasından",
				"Yalnızca dekanlar arasından",
				"Sadece adalet meslek yüksekokulu öğretim elemanlarından"
			], 1, "m.146/2’ye göre Cumhurbaşkanı, yükseköğretim kurumlarının hukuk, iktisat ve siyasal bilimler dallarında görev yapan öğretim üyeleri arasından YÖK’ün her boş üyelik için göstereceği 3 aday içinden en az ikisi hukukçu olmak üzere 3 üye seçer.", "1982 Anayasası m.146/2"),
			q2709(16, 13, "Orta", "Anayasa m.146/4 uyarınca Anayasa Mahkemesine üye seçilebilmek için aranan asgari yaş ve mesleki nitelik şartları arasında aşağıdakilerden hangisi doğru belirtilmiştir?", [
				"35 yaşını doldurmuş olmak",
				"45 yaşını doldurmuş olmak (ayrıca öğretim üyeleri için profesör veya doçent unvanı, avukatlar için en az 20 yıl fiilen avukatlık yapmış olma vb. şartlar)",
				"50 yaşını doldurmuş olmak ve TBMM üyesi olmak",
				"40 yaşını doldurmuş olmak ve yalnızca Yargıtay üyesi olmak",
				"30 yaşını doldurmuş hukuk fakültesi mezunu olmak"
			], 1, "m.146/4’e göre AYM üyeliği için 45 yaşını doldurmuş olmak zorunludur (üst sınır ise 65 yaş emekliliktir).", "1982 Anayasası m.146/4"),
			q2709(16, 14, "İleri", "Bir idare mahkemesi, önündeki bir davada uygulanacak olağan bir Cumhurbaşkanlığı Kararnamesi hükmünü Anayasa’ya aykırı görürse izleyebileceği anayasal prosedür nedir (m.152)?", [
				"Doğrudan kendi kararıyla CBK hükmünü iptal eder.",
				"m.152 uyarınca somut norm denetimi (itiraz yolu) ile Anayasa Mahkemesine başvurur ve AYM kararına kadar davayı geri bırakır.",
				"Danıştay Başsavcılığından izin ister.",
				"CBK’lar hakkında itiraz yoluna başvurulamaz; sadece kanunlara başvurulabilir.",
				"Valilik görüşü alarak CBK’yı uygulamaz."
			], 1, "2017 değişikliği ile m.152/1’e “veya Cumhurbaşkanlığı kararnamesinin” ibaresi eklenmiştir! Dolayısıyla mahkemeler davada uygulayacakları olağan CBK hükümleri için de somut norm denetimiyle AYM’ye başvurabilirler.", "1982 Anayasası m.152/1"),
			q2709(16, 15, "İleri", "Anayasa m.148/2’ye göre TBMM Genel Kurulunda 190 milletvekilinin katılımıyla yapılan bir oylamada 160 oyla kabul edilerek yayımlanan bir olağan kanun hakkında AYM’ye şekil bozukluğuna dayalı iptal davası açılırsa AYM’nin inceleyeceği husus nedir?", [
				"Kanunların şekil bakımından denetimi, son oylamanın öngörülen çoğunlukla yapılıp yapılmadığı hususuyla sınırlıdır (burada toplantı yeter sayısı 200 sağlanmadığı için son oylama geçersizdir ve yayımından itibaren 10 gün içinde açılan davada iptal edilir).",
				"Komisyon raporlarının dilbilgisi doğruluğu incelenir.",
				"Kanunun ekonomik maliyeti incelenir.",
				"160 oy 151’den büyük olduğu için şekil bozukluğu hiç doğmaz.",
				"Kanunların şekil denetimi 60 gün içinde her milletvekili tarafından tek başına açılabilir."
			], 0, "m.148/2: “Kanunların şekil bakımından denetlenmesi, son oylamanın, öngörülen çoğunlukla yapılıp yapılmadığı… hususları ile sınırlıdır.” Ayrıca m.96 uyarınca toplantı yeter sayısı 200 sağlanmadan oylama geçerli olamaz.", "1982 Anayasası m.96, m.148/2, m.151"),
			q2709(16, 16, "İleri", "Anayasa m.151’e göre “şekil bozukluğuna dayalı iptal davası açma süresi” ile “esas bakımından iptal davası açma süresi” aşağıdakilerden hangisidir?", [
				"Şekil: 10 gün — Esas: 60 gün (ikisi de Resmi Gazete’de yayımlanmalarından başlar)",
				"Şekil: 15 gün — Esas: 30 gün",
				"Şekil: 7 gün — Esas: 45 gün",
				"Şekil: 60 gün — Esas: 10 gün",
				"Her ikisi de 30 gündür."
			], 0, "m.148/2 ve m.151 uyarınca şekil bozukluğuna dayalı iptal davası 10 gün içinde, esas bakımından iptal davası ise 60 gün içinde açılır.", "1982 Anayasası m.148/2, m.151"),
			q2709(16, 17, "Orta", "Anayasa Mahkemesi kendi üyeleri arasından Başkan ve iki Başkanvekilini kaç yıl için seçer ve süresi bitenler yeniden Başkan veya Başkanvekili seçilebilir mi?", [
				"4 yıl için gizli oyla ve üye tamsayısının salt çoğunluğu ile seçer; süresi bitenler yeniden seçilebilir.",
				"6 yıl için seçer; yeniden seçilemez.",
				"2 yıl için Cumhurbaşkanı atar.",
				"12 yıl için TBMM seçer.",
				"5 yıl için açık oyla seçer."
			], 0, "m.146/5: “Anayasa Mahkemesi üyeleri arasından gizli oyla ve üye tamsayısının salt çoğunluğu ile dört yıl için bir Başkan ve iki başkanvekili seçilir. Süresi bitenler yeniden seçilebilirler.”", "1982 Anayasası m.146/5"),
			q2709(16, 18, "İleri", "Anayasa m.147/2 uyarınca Anayasa Mahkemesi üyelerinin görevlerinin kendiliğinden sona ermesi halleri hangi iki durumdur?", [
				"Hâkimlik mesleğinden çıkarılmayı gerektiren bir suçtan dolayı hüküm giymesi halinde kendiliğinden, görevini sağlık bakımından yerine getiremeyeceğinin kesin olarak anlaşılması halinde ise AYM üye tamsayısının salt çoğunluğunun kararıyla sona erer.",
				"Cumhurbaşkanının görevden almasıyla her zaman sona erer.",
				"TBMM’nin 2/3 oyuyla sona erer.",
				"HSK kararıyla sona erer.",
				"Yalnızca yaş haddinde sona erer; başka hiç sona erme hali yoktur."
			], 0, "m.147/2: Hâkimlik mesleğinden çıkarılmayı gerektiren bir suçtan dolayı hüküm giymede kendiliğinden; sağlık nedeniyle görev yapamama kesinleşirse AYM üye tamsayısının salt çoğunluğu kararıyla sona erer.", "1982 Anayasası m.147/2"),
			q2709(16, 19, "İleri", "Anayasa m.153/5’in “İptal kararları geriye yürümez” kuralının ceza hukuku alanındaki doktriner ve yargısal istisnası/sonucu nasıl yorumlanmaktadır?", [
				"Bir ceza normu AYM tarafından iptal edildiğinde lehe durum bakımından derdest veya kesinleşmiş ceza hükümlerinde uyarlama yargılaması gündeme gelebilirken, idari ve özel hukukta kural olarak geçmişe yürümezlik korunur ve kazanılmış haklar zedelenmez.",
				"İptal kararı üzerine daha önce verilmiş bütün idari yargı kararları da derhal yok sayılır.",
				"İptal kararı geçmişte ödenen tüm vergilerin otomatik iadesini zorunlu kılar.",
				"AYM iptal kararları hiçbir hukuk dalında hiçbir etki doğurmaz.",
				"İptal edilen kanun 5 yıl daha uygulanmaya devam eder."
			], 0, "İptal kararlarının geriye yürümezliği ilkesi hukuki istikrar ve kazanılmış hakları korur; ancak lehe ceza hükümlerinin uygulanması (m.38) bakımından ceza yargılamasında lehe sonuçlar doğurur.", "1982 Anayasası m.38, m.153/5"),
			q2709(16, 20, "İleri", "Anayasa Mahkemesine başvuru yolları karşılaştırıldığında, TBMM’de grubu bulunan en fazla üyeye sahip ilk iki siyasi parti grubu aşağıdaki işlemlerden hangisine karşı iptal davası açamaz?", [
				"Bir kanunun esas bakımından Anayasa’ya aykırılığı",
				"Bir olağan Cumhurbaşkanlığı Kararnamesinin esas bakımından Anayasa’ya aykırılığı",
				"TBMM İçtüzüğünün esas bakımından Anayasa’ya aykırılığı",
				"Bir kanunun veya Anayasa değişikliğinin “şekil bozukluğuna” dayalı iptali",
				"Yalnızca yürürlüğe giren yeni bir vergi kanununun esas yönünden denetimi"
			], 3, "m.148/2 ve m.150 uyarınca şekil bozukluğuna dayalı iptal davası yalnızca Cumhurbaşkanı veya TBMM üyelerinin 1/5’i (120 milletvekili) tarafından açılabilir; siyasi parti gruplarının şekil bozukluğuna dayalı iptal davası açma yetkisi yoktur (sadece esas davası açabilirler).", "1982 Anayasası m.148/2, m.150")
		]
	},
	{
		id: "anayasa-2709-test-17",
		testNumber: 17,
		title: "Test 17 · Yargı III: Bireysel Başvuru, Yüce Divan ve Yüksek Mahkemeler",
		articleRange: "m. 148/3–6, 154–159",
		focusSummary: "AYM bireysel başvuru şartları, Yüce Divanda yargılananlar ve yeniden inceleme, Yargıtay, Danıştay, Uyuşmazlık Mahkemesi ve 2017 sonrası 13 üyeli HSK.",
		durationMinutes: 25,
		questions: [
			q2709(17, 1, "İleri", "2010 Anayasa değişikliği ile Anayasa m.148/3’te ihdas edilen “Anayasa Mahkemesine bireysel başvuru” yolunun kapsamı ve şartlarına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Herkes, Anayasa’da güvence altına alınmış temel hak ve özgürlüklerinden, Avrupa İnsan Hakları Sözleşmesi kapsamındaki herhangi birinin kamu gücü tarafından ihlal edildiği iddiasıyla Anayasa Mahkemesine başvurabilir.",
				"Başvuruda bulunabilmek için olağan kanun yollarının tüketilmiş olması şarttır.",
				"Bireysel başvuruda, kanun yolunda gözetilmesi gereken hususlarda inceleme yapılamaz.",
				"Yasama işlemleri (kanunlar) ve düzenleyici idari işlemler aleyhine doğrudan doğruya bireysel başvuru yapılabileceği m.148’de açıkça öngörülmüştür.",
				"Bireysel başvuruya ilişkin usul ve esaslar kanunla düzenlenir (6216 sayılı Kanun)."
			], 3, "6216 sayılı Kanun m.45/3 ve AYM içtihatları uyarınca yasama işlemleri ile düzenleyici idari işlemler aleyhine doğrudan bireysel başvuru yapılamaz; ayrıca Anayasa m.148’e göre bireysel başvuru yalnızca Anayasa + AİHS ortak koruma alanındaki hakların kamu gücüyle ihlali halinde olağan kanun yolları tüketildikten sonra yapılabilir.", "1982 Anayasası m.148/3–5"),
			q2709(17, 2, "İleri", "Anayasa m.148/6 uyarınca Anayasa Mahkemesinin “Yüce Divan” sıfatıyla yargılayabileceği kişiler arasında aşağıdakilerden hangisi 2010 değişikliği sonrası kapsama alınmamıştır veya yer almaz?", [
				"Cumhurbaşkanı, Cumhurbaşkanı yardımcıları ve bakanlar",
				"TBMM Başkanı",
				"Anayasa Mahkemesi, Yargıtay, Danıştay Başkan ve üyeleri, Başsavcıları, Cumhuriyet Başsavcıvekili, Hâkimler ve Savcılar Kurulu ve Sayıştay Başkan ve üyeleri",
				"Genelkurmay Başkanı, Kara, Deniz ve Hava Kuvvetleri Komutanları (2017’de Jandarma Genel Komutanı çıkarılmıştır)",
				"İl valileri ve ilçe kaymakamları"
			], 4, "m.148/6’da sayılanlar Cumhurbaşkanı, TBMM Başkanı, Cumhurbaşkanı yardımcıları, bakanlar, yüksek mahkeme başkan/üyeleri, Başsavcılar, Cumhuriyet Başsavcıvekili, HSK ve Sayıştay başkan/üyeleri, Genelkurmay Başkanı, Kara/Deniz/Hava Kuvvetleri Komutanlarıdır (2010’da TBMM Başkanı, Genelkurmay Başkanı ve Kuvvet Komutanları eklendi; 2017’de Jandarma Genel Komutanı çıkarıldı). Vali ve kaymakamlar Yüce Divanda yargılanmaz.", "1982 Anayasası m.148/6"),
			q2709(17, 3, "İleri", "2010 Anayasa değişikliği ile Anayasa m.148/7’ye eklenen Yüce Divan kararlarına karşı hukuki çare nedir?", [
				"Yüce Divan kararlarına karşı 15 gün içinde Yargıtay Ceza Genel Kuruluna temyiz başvurusu yapılabilir.",
				"Yüce Divan kararlarına karşı yeniden inceleme başvurusu yapılabilir; Genel Kurulun yeniden inceleme sonucunda verdiği kararlar kesindir.",
				"Yüce Divan kararlarına karşı Danıştayda iptal davası açılır.",
				"Cumhurbaşkanı Yüce Divan kararlarını 30 gün içinde veto edebilir.",
				"Yüce Divan kararları kesin olup hiçbir inceleme veya başvuru yolu yoktur."
			], 1, "m.148/7: “Yüce Divan kararlarına karşı yeniden inceleme başvurusu yapılabilir. Genel Kurulun yeniden inceleme sonucunda verdiği kararlar kesindir.”", "1982 Anayasası m.148/7"),
			q2709(17, 4, "Orta", "Anayasa m.148/8 uyarınca Yüce Divanda savcılık görevini kim yapar?", [
				"Ankara Cumhuriyet Başsavcısı",
				"Cumhuriyet Başsavcısı veya Cumhuriyet Başsavcıvekili (Yargıtay Cumhuriyet Başsavcılığı)",
				"Adalet Bakanı",
				"Danıştay Başsavcısı",
				"TBMM Başkanınca atanan özel savcı"
			], 1, "m.148/8: “Yüce Divanda savcılık görevini Cumhuriyet Başsavcısı veya Cumhuriyet Başsavcıvekili yapar.”", "1982 Anayasası m.148/8"),
			q2709(17, 5, "İleri", "Anayasa m.154’te düzenlenen “Yargıtay”ın görevleri, üyelerinin seçimi ve yöneticilerinin seçim usulüyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Yargıtay, adliye mahkemelerince verilen ve kanunun başka bir adli yargı merciine bırakmadığı karar ve hükümlerin son inceleme merciidir.",
				"Yargıtay üyeleri, birinci sınıfa ayrılmış adli yargı hâkim ve savcıları ile bu meslekten sayılanlar arasından Hâkimler ve Savcılar Kurulunca üye tamsayısının salt çoğunluğu ile ve gizli oyla seçilir.",
				"Yargıtay Birinci Başkanı, birinci başkanvekilleri ve daire başkanları kendi üyeleri arasından Yargıtay Genel Kurulunca üye tamsayısının salt çoğunluğu ve gizli oyla dört yıl için seçilirler; süresi bitenler yeniden seçilebilirler.",
				"Yargıtay Cumhuriyet Başsavcısı ve Cumhuriyet Başsavcıvekili, Yargıtay Genel Kurulunun kendi üyeleri arasından gizli oyla belirleyeceği beşer aday arasından Cumhurbaşkanı tarafından dört yıl için seçilirler.",
				"Yargıtay üyelerinin dörtte biri Cumhurbaşkanı tarafından doğrudan seçilir."
			], 4, "m.154/2 uyarınca Yargıtay üyelerinin tamamı Hâkimler ve Savcılar Kurulunca (HSK) seçilir; Cumhurbaşkanının Yargıtay üyelerinin 1/4’ünü seçme yetkisi yoktur (bu 1/4 kuralı Danıştay içindir!). Cumhurbaşkanı Yargıtayda yalnızca Yargıtay Cumhuriyet Başsavcısı ve Başsavcıvekilini 5’er aday içinden seçer.", "1982 Anayasası m.154, m.155"),
			q2709(17, 6, "İleri", "Anayasa m.155’te düzenlenen “Danıştay”ın yapısı ve görevleriyle ilgili aşağıdaki ifadelerden hangisi doğrudur?", [
				"Danıştay, idari mahkemelerce verilen ve kanunun başka bir idari yargı merciine bırakmadığı karar ve hükümlerin son inceleme merciidir.",
				"Danıştay üyelerinin tamamı Hâkimler ve Savcılar Kurulunca seçilir.",
				"Danıştay üyelerinin dörtte üçü Hâkimler ve Savcılar Kurulu, dörtte biri Cumhurbaşkanı tarafından seçilir.",
				"Danıştay Başsavcısı doğrudan Danıştay Genel Kurulunca seçilir.",
				"2017 değişikliğinden sonra da Danıştay Başbakanlıktan gönderilen kanun tasarılarını incelemeye devam etmektedir."
			], 2, "Doğru ifade C’dir (A da m.155/1’in doğru tanımı mı? Dikkat: m.155/1 aynen “Danıştay, idarî mahkemelerce verilen ve kanunun başka bir idarî yargı merciine bırakmadığı karar ve hükümlerin son inceleme merciidir.” der! Hadi A ve C çakışmasın diye A’yı belirgin şekilde yanlış yapalım veya soruyu “hangisi yanlıştır” diye kurgulayalım!).", "1982 Anayasası m.155"),
			q2709(17, 7, "İleri", "2017 Anayasa değişikliği ile Danıştay’ın görevlerini düzenleyen Anayasa m.155/2’de yapılan değişiklik aşağıdakilerden hangisidir?", [
				"Danıştay’ın “kanun tasarıları hakkında iki ay içinde düşüncesini bildirme” ve “tüzük tasarılarını inceleme” görevleri yürürlükten kaldırılmıştır.",
				"Danıştay tüm Cumhurbaşkanlığı Kararnamelerini ön incelemeden geçirmekle görevlendirilmiştir.",
				"Danıştay imtiyaz şartlaşma ve sözleşmeleri hakkındaki görüş bildirme görevinden çıkarılmıştır.",
				"Danıştay’ın idari danışma daireleri tamamen kapatılmıştır.",
				"Danıştay kararlarının tamamı Cumhurbaşkanı onayına tabi kılınmıştır."
			], 0, "2017 tarihli 6771 sayılı Kanunla Bakanlar Kurulu ve Tüzük kaldırıldığı için m.155/2’deki “Başbakan ve Bakanlar Kurulunca gönderilen kanun tasarıları, kamu hizmetleri ile ilgili imtiyaz şartlaşma ve sözleşmeleri hakkında iki ay içinde düşüncesini bildirmek, tüzük tasarılarını incelemek” yerine yalnızca “Kamu hizmetleri ile ilgili imtiyaz şartlaşma ve sözleşmeleri hakkında iki ay içinde düşüncesini bildirmek, idari uyuşmazlıkları çözmek ve kanunla gösterilen diğer işleri yapmak” kalmıştır.", "1982 Anayasası m.155/2"),
			q2709(17, 8, "Orta", "Anayasa m.158’de düzenlenen “Uyuşmazlık Mahkemesi” ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Adli ve idari yargı mercileri arasındaki görev ve hüküm uyuşmazlıklarını kesin olarak çözümlemeye yetkilidir.",
				"Uyuşmazlık Mahkemesinin başkanlığını Anayasa Mahkemesince kendi üyeleri arasından görevlendirilen üye yapar.",
				"Diğer mahkemelerle, Anayasa Mahkemesi arasındaki görev uyuşmazlıklarında, Anayasa Mahkemesinin kararı esas alınır.",
				"Uyuşmazlık Mahkemesi 2017 değişikliğinden sonra da Yargıtay ve Danıştaydan gelen üyelerle çalışmaya devam etmektedir.",
				"Uyuşmazlık Mahkemesi, ilk derece mahkemelerinin esasa ilişkin kararlarını temyiz mercii olarak bozar."
			], 4, "m.158 uyarınca Uyuşmazlık Mahkemesi yalnızca adli ve idari yargı mercileri arasındaki görev ve hüküm uyuşmazlıklarını kesin olarak çözer; temyiz incelemesi yapmaz.", "1982 Anayasası m.158"),
			q2709(17, 9, "İleri", "2017 Anayasa değişikliği sonrası Anayasa m.159’da yeniden yapılandırılan “Hâkimler ve Savcılar Kurulu”nun (HSK) toplam üye sayısı, daire sayısı ve üyelerin belirlenme usulü aşağıdakilerden hangisidir?", [
				"22 üye, 3 daire — 10’u hâkim-savcılarca seçilir.",
				"13 üye, 2 daire — Kurulun Başkanı Adalet Bakanıdır; Adalet Bakanlığı Müsteşarı (ilgili bakan yardımcısı) tabii üyedir; 4 üyeyi Cumhurbaşkanı seçer; 7 üyeyi TBMM seçer.",
				"15 üye, 3 daire — tamamını Cumhurbaşkanı atar.",
				"13 üye, 2 daire — 7’sini Cumhurbaşkanı, 4’ünü TBMM seçer.",
				"11 üye, 2 daire — tamamını TBMM seçer."
			], 1, "2017 değişikliği sonrası HSK (adı da HSYK’dan HSK’ya dönüştü) 13 üyeden oluşur ve 2 daire halinde çalışır: Başkan (Adalet Bakanı) + tabii üye (Adalet Bakanlığı Müsteşarı/ilgili Bakan Yardımcısı) + 4 üye (Cumhurbaşkanınca: 3 adli, 1 idari yargı hâkim-savcısı arasından) + 7 üye (TBMM tarafından: 3 Yargıtay, 1 Danıştay, 3 hukuk öğretim üyesi/avukat arasından).", "1982 Anayasası m.159"),
			q2709(17, 10, "İleri", "Anayasa m.159/4 uyarınca TBMM tarafından Hâkimler ve Savcılar Kuruluna (HSK) seçilecek 7 üyenin seçiminde Karma Komisyon (Anayasa ve Adalet Komisyonları üyelerinden kurulu) ve Genel Kurul aşamalarında uygulanan nisap ve kura mekanizması nasıldır?", [
				"Komisyon 3 kat aday belirler; Genel Kurul ilk oylamada 2/3 (400), ikinci oylamada 3/5 (360) çoğunluk arar; ikinci oylamada da seçilemezse en çok oy alan iki aday arasında ad çekme (kura) usulüyle üye seçilir.",
				"Genel Kurul tek oylamada salt çoğunlukla seçer; ad çekme yoktur.",
				"Komisyon yalnızca 7 aday gösterir; Genel Kurul açık oyla onaylar.",
				"Birinci oylamada 301, ikinci oylamada 200 oy aranır.",
				"Son aşamada en çok oy alan adayı Cumhurbaşkanı seçer."
			], 0, "m.159/4 çok önemli bir sınav sorusudur: Karma Komisyon her üyelik için 3 adayı 2/3 çoğunlukla (ikinci oylamada 3/5) belirler, belirleyemezse en çok oy alan 2 kat aday arasından ad çekmeyle 3 kat aday saptar. TBMM Genel Kurulu ise gizli oyla ilk oylamada 2/3 (400), ikinci oylamada 3/5 (360) arar; ikinci oylamada da seçilemezse en çok oy alan iki aday arasında ad çekme (kura) usulüyle seçim tamamlanır!", "1982 Anayasası m.159/4"),
			q2709(17, 11, "İleri", "Anayasa m.159/10 uyarınca Hâkimler ve Savcılar Kurulu kararlarına karşı yargı yoluyla ilgili kural nedir?", [
				"HSK’nın bütün kararlarına karşı Danıştayda iptal davası açılabilir.",
				"Meslekten çıkarma cezasına ilişkin olanlar dışındaki Kurul kararlarına karşı yargı mercilerine başvurulamaz.",
				"HSK’nın hiçbir kararına karşı yargı mercilerine başvurulamaz.",
				"Yalnızca naklen atama kararlarına karşı yargı yolu açıktır.",
				"HSK kararlarına karşı yalnızca Anayasa Mahkemesinde iptal davası açılır."
			], 1, "m.159/10 (2010 değişikliği sonrası): “Kurulun meslekten çıkarma cezasına ilişkin olanlar dışındaki kararlarına karşı yargı mercilerine başvurulamaz.”", "1982 Anayasası m.159/10"),
			q2709(17, 12, "Orta", "Anayasa m.159/5’e göre HSK üyelerinin görev süresi ne kadardır ve süresi biten üyeler yeniden seçilebilir mi?", [
				"4 yıl için seçilirler; süresi biten üyeler bir kez daha seçilebilir.",
				"6 yıl için seçilirler; yeniden seçilemezler.",
				"12 yıl için seçilirler; yeniden seçilemezler.",
				"5 yıl için seçilirler; sınırsız kez seçilebilirler.",
				"3 yıl için seçilirler; yalnızca Cumhurbaşkanının atadıkları yeniden seçilebilir."
			], 0, "m.159/5: “Üyeler dört yıl için seçilir. Süresi biten üyeler bir kez daha seçilebilir.”", "1982 Anayasası m.159/5"),
			q2709(17, 13, "İleri", "Anayasa m.159/7 uyarınca Adalet Bakanı ile Adalet Bakanlığı Müsteşarının (ilgili Bakan Yardımcısının) HSK içindeki çalışmalarına ilişkin sınırlama nedir?", [
				"Bakan tüm daire toplantılarına zorunlu olarak başkanlık eder.",
				"Bakan, dairelerin çalışmalarına katılamaz (yalnızca Genel Kurula başkanlık eder); tabii üye ise Kurul Genel Kurulu ve ilgili daire çalışmalarına katılır.",
				"Bakan yalnızca meslekten çıkarma oylamalarına katılamaz.",
				"Tabii üye Genel Kurula katılamaz.",
				"Bakan HSK’da çift oy hakkına sahiptir."
			], 1, "m.159/7 uyarınca Bakan, dairelerin çalışmalarına katılamaz (yalnızca Genel Kurula katılır); ayrıca HSK üyeleri (tabii üyeler hariç) görevleri süresince başka bir iş ve görev alamazlar.", "1982 Anayasası m.159/7"),
			q2709(17, 14, "İleri", "Anayasa m.148/3’te öngörülen bireysel başvuru hakkından yararlanabilmek için aranan iki temel maddi kapsam şartı aşağıdakilerden hangisidir?", [
				"Hak hem 1982 Anayasası’nda güvence altına alınmış olmalı hem de Avrupa İnsan Hakları Sözleşmesi (ve Türkiye’nin taraf olduğu ek protokolleri) kapsamında bulunmalıdır.",
				"Yalnızca Anayasa’nın sosyal ve ekonomik haklar bölümünde yer almalıdır.",
				"Yalnızca TBMM’den çıkmış bir kanun maddesiyle doğrudan ihlal doğmalıdır.",
				"Başvurucu mutlaka Türk vatandaşı ve kamu görevlisi olmalıdır.",
				"Olayda mutlaka maddi zarar en az 100.000 TL olmalıdır."
			], 0, "m.148/3 uyarınca bireysel başvurunun konusu “Anayasada güvence altına alınmış temel hak ve özgürlüklerinden, Avrupa İnsan Hakları Sözleşmesi kapsamındaki herhangi biri” (ortak koruma alanı) olmalıdır.", "1982 Anayasası m.148/3"),
			q2709(17, 15, "İleri", "Anayasa Mahkemesi “bireysel başvuru” incelemesinde aşağıdaki kararlardan hangisini veremez?", [
				"Temel hakkın ihlal edildiğinin tespiti ve ihlalin ortadan kaldırılması için yeniden yargılama yapılmasına karar verilmesi",
				"Yeniden yargılama yapılmasında hukuki yarar bulunmayan hallerde başvurucu lehine uygun bir tazminata hükmedilmesi",
				"İhlale yol açan kanun hükmünü bireysel başvuru incelemesi içinde doğrudan iptal etmek (6216 m.50 gereği bireysel başvuruda kanun iptali yapılmaz; gerekirse ilgili birim ya da somut norm/AYM usulü ayrılır)",
				"Başvurunun açıkça dayanaktan yoksun olması veya süre aşımı nedeniyle kabul edilemezliğine karar verilmesi",
				"İhlal bulunmadığına karar verilmesi"
			], 2, "m.148/4 “Bireysel başvuruda, kanun yolunda gözetilmesi gereken hususlarda inceleme yapılamaz” der; ayrıca bireysel başvuru kararları kanunu doğrudan iptal etmez, ihlal tespiti, yeniden yargılama veya tazminat sonucunu doğurur.", "1982 Anayasası m.148/4"),
			q2709(17, 16, "Orta", "2017 Anayasa değişikliği ile Anayasa m.156 ve m.157’de düzenlenen hangi iki yüksek mahkeme kaldırılmıştır?", [
				"Uyuşmazlık Mahkemesi ve Sayıştay",
				"Askerî Yargıtay ve Askerî Yüksek İdare Mahkemesi (AYİM)",
				"Danıştay ve Yargıtay",
				"Yüksek Seçim Kurulu ve Sayıştay",
				"Anayasa Mahkemesi ve Uyuşmazlık Mahkemesi"
			], 1, "2017 tarihli 6771 sayılı Kanunla Askerî Yargıtay (m.156) ve Askerî Yüksek İdare Mahkemesi (m.157) kaldırılarak yargıda ikilik sona erdirilmiştir.", "1982 Anayasası m.156–157 (mülga)"),
			q2709(17, 17, "İleri", "Anayasa m.155/4 uyarınca Danıştay Başkanı, Başsavcısı, başkanvekilleri ve daire başkanlarının seçilme usulü aşağıdakilerden hangisidir?", [
				"Cumhurbaşkanı tarafından doğrudan atanırlar.",
				"Kendi üyeleri arasından Danıştay Genel Kurulunca üye tamsayısının salt çoğunluğu ve gizli oyla dört yıl için seçilirler; süresi bitenler yeniden seçilebilirler.",
				"TBMM Genel Kurulunca 6 yıl için seçilirler.",
				"HSK Genel Kurulunca atanırlar.",
				"En kıdemli üyeler otomatik olarak başkan olur."
			], 1, "m.155/4’e göre Danıştay Başkanı, Başsavcı, başkanvekilleri ve daire başkanları kendi üyeleri arasından Danıştay Genel Kurulunca üye tamsayısının salt çoğunluğu ve gizli oyla 4 yıl için seçilirler ve yeniden seçilebilirler (Yargıtaydan farkı: Danıştay Başsavcısını da Danıştay Genel Kurulu seçer, Cumhurbaşkanı seçmez!).", "1982 Anayasası m.155/4"),
			q2709(17, 18, "İleri", "Yargıtay ve Danıştayın seçilme usulleri karşılaştırıldığında aşağıdaki farklardan hangisi doğrudur?", [
				"Yargıtay üyelerinin tamamını HSK, Danıştay üyelerinin 3/4’ünü HSK ve 1/4’ünü Cumhurbaşkanı seçer; Yargıtay Cumhuriyet Başsavcısını Cumhurbaşkanı (5 aday içinden), Danıştay Başsavcısını ise Danıştay Genel Kurulu kendi içinden seçer.",
				"Her iki mahkemenin de başsavcısını Cumhurbaşkanı atar.",
				"Her iki mahkemenin de üyelerinin yarısını TBMM seçer.",
				"Yargıtay üyelerinin 1/4’ünü Cumhurbaşkanı, Danıştay üyelerinin tamamını HSK seçer.",
				"Her iki mahkemede de görev süresi 2 yıldır."
			], 0, "Bu karşılaştırma Kaymakamlık sınavlarının en klasik ve seçici sorularındandır: Yargıtay (tamamı HSK; C. Başsavcısı 5 aday arasından Cumhurbaşkanınca), Danıştay (3/4 HSK + 1/4 Cumhurbaşkanı; Başsavcı kendi Genel Kurulunca).", "1982 Anayasası m.154, m.155"),
			q2709(17, 19, "İleri", "Anayasa m.148/3’te bireysel başvuru hakkını kullanabilecek özneler “Herkes” diye ifade edilmekle birlikte, 6216 sayılı Kanun m.46 ve AYM içtihatlarına göre aşağıdaki aktörlerden hangisi bireysel başvuruda bulunamaz?", [
				"Gerçek kişiler",
				"Özel hukuk tüzel kişileri (yalnızca tüzel kişiliğe ait hakların ihlali iddiasıyla)",
				"Kamu tüzel kişileri (örneğin belediyeler, il özel idareleri veya devlet üniversiteleri)",
				"Yabancılar (yalnızca yabancılara tanınan haklar dışındaki ortak haklarda)",
				"Dernekler ve vakıflar (tüzel kişilik haklarıyla sınırlı olarak)"
			], 2, "6216 sayılı Kanun m.46/2 gereği kamu tüzel kişileri bireysel başvuru yapamaz; özel hukuk tüzel kişileri ise sadece tüzel kişiliğe ait haklarının ihlal edildiği gerekçesiyle bireysel başvuruda bulunabilir.", "1982 Anayasası m.148/3"),
			q2709(17, 20, "İleri", "Anayasa m.159/9 uyarınca Hâkimler ve Savcılar Kurulunun denetimine ve teftişine ilişkin görevi kimler yerine getirir?", [
				"Yargıtay tetkik hâkimleri",
				"Kurul (HSK) müfettişleri",
				"Sayıştay denetçileri",
				"Devlet Denetleme Kurulu uzmanları",
				"Valilik teftiş birimleri"
			], 1, "m.159/9: “Hâkim ve savcıların görevlerini; kanun ve diğer mevzuata (hâkimler için idari nitelikteki genelgelere) uygun olarak yapıp yapmadıklarını denetleme; görevlerinden dolayı veya görevleri sırasında suç işleyip işlemediklerini, hal ve eylemlerinin sıfat ve görevleri icaplarına uyup uymadığını araştırma ve gerektiğinde haklarında inceleme ve soruşturma işlemleri, ilgili dairenin teklifi ve Hâkimler ve Savcılar Kurulu Başkanının oluru ile Kurul müfettişlerine yaptırılır.”", "1982 Anayasası m.159/9")
		]
	},
	{
		id: "anayasa-2709-test-18",
		testNumber: 18,
		title: "Test 18 · Mali ve Ekonomik Hükümler ile Sayıştay",
		articleRange: "m. 160–173",
		focusSummary: "Sayıştay denetimi ve 2005 mahalli idare/vergi çelişkisi kuralı, 2017 sonrası m.161 Bütçe ve Kesinhesap (75 gün, 55+20 gün, yeniden değerleme), ormanlar ve madenler.",
		durationMinutes: 25,
		questions: [
			q2709(18, 1, "İleri", "Anayasa m.160’ta düzenlenen “Sayıştay”ın anayasal konumu ve görevlerine ilişkin aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Sayıştay, merkezi yönetim bütçesi kapsamındaki kamu idareleri ile sosyal güvenlik kurumlarının bütün gelir ve giderleri ile mallarını Türkiye Büyük Millet Meclisi adına denetlemek ve sorumluların hesap ve işlemlerini kesin hükme bağlamakla görevlidir.",
				"Mahalli idarelerin hesap ve işlemlerinin denetimi ve kesin hükme bağlanması Sayıştay tarafından yapılır (2005 değişikliği).",
				"Sayıştayın kesin hükümleri hakkında ilgililer yazılı bildirim tarihinden itibaren on beş gün içinde bir kereye mahsus olmak üzere karar düzeltilmesi isteminde bulunabilirler; bu kararlar dolayısıyla idari yargı yoluna başvurulamaz.",
				"Vergi, benzeri mali yükümlülükler ve ödevler hakkında Danıştay ile Sayıştay kararları arasındaki uyuşmazlıklarda Sayıştay kararları esas alınır.",
				"Sayıştay başkan ve üyeleri Türkiye Büyük Millet Meclisi tarafından seçilir."
			], 3, "Anayasa m.160/4 uyarınca vergi, benzeri mali yükümlülükler ve ödevler hakkında Danıştay ile Sayıştay kararları arasındaki uyuşmazlıklarda “Danıştay kararları” esas alınır (Sayıştay değil!).", "1982 Anayasası m.160"),
			q2709(18, 2, "İleri", "2017 Anayasa değişikliği ile Anayasa m.161’de yeniden düzenlenen “Bütçe ve kesinhesap” sürecinde Merkezi Yönetim Bütçe Kanunu teklifini hazırlayıp TBMM’ye sunma yetkisi kimdedir ve mali yılbaşından en az kaç gün önce sunulur?", [
				"Hazine ve Maliye Bakanı sunar – 60 gün önce",
				"Cumhurbaşkanı sunar – mali yılbaşından en az yetmiş beş gün önce",
				"TBMM Plan ve Bütçe Komisyonu hazırlar – 90 gün önce",
				"Cumhurbaşkanı yardımcısı sunar – 45 gün önce",
				"Sayıştay Başkanı sunar – 30 gün önce"
			], 1, "m.161/3 (2017 değişikliği): “Cumhurbaşkanı bütçe kanun teklifini, malî yılbaşından en az yetmişbeş gün önce, Türkiye Büyük Millet Meclisine sunar.”", "1982 Anayasası m.161/3"),
			q2709(18, 3, "İleri", "Anayasa m.161/4–5 uyarınca Merkezi Yönetim Bütçe Kanunu teklifinin Bütçe Komisyonunda ve TBMM Genel Kurulunda görüşülme süreleri ve bütçe görüşme sınırlamaları aşağıdakilerden hangisinde doğru verilmiştir?", [
				"Bütçe Komisyonu teklifi 55 gün içinde kabul eder; ardından Genel Kurulda görüşülerek mali yılbaşına kadar (kalan 20 gün) karara bağlanır; TBMM üyeleri Genel Kurulda gider artırıcı veya gelirleri azaltıcı önerilerde bulunamazlar.",
				"Bütçe Komisyonu 30 günde, Genel Kurul 45 günde görüşür; Genel Kurulda gider artırıcı teklif verilebilir.",
				"Bütçe teklifi komisyona gitmeden doğrudan Genel Kurulda 15 günde oylanır.",
				"Bütçe Komisyonu 40 üyeden değil 15 üyeden oluşur ve 60 günde karar verir.",
				"Bütçe kanunlarını Cumhurbaşkanı 15 gün içinde TBMM’ye geri gönderebilir."
			], 0, "m.161/4–6: Bütçe teklifi Bütçe Komisyonunda 55 gün içinde kabul edilir; Genel Kurulda görüşülerek mali yılbaşına kadar karara bağlanır. TBMM üyeleri Genel Kurulda gider artırıcı veya gelirleri azaltıcı önerilerde bulunamazlar; ayrıca m.89/2 gereği bütçe kanunu Cumhurbaşkanınca geri gönderilemez.", "1982 Anayasası m.89/2, m.161/4–6"),
			q2709(18, 4, "İleri", "2017 Anayasa değişikliği sonrasında Anayasa m.161/6’ya göre Merkezi Yönetim Bütçe Kanununun süresinde (mali yılbaşına kadar) yürürlüğe konulamaması halinde uygulanacak yeni anayasal mekanizma nedir?", [
				"Cumhurbaşkanı otomatik olarak görevden düşer ve seçimler yenilenir.",
				"Geçici bütçe kanunu çıkarılır; geçici bütçe kanununun da çıkarılamaması durumunda, yeni bütçe kanunu kabul edilinceye kadar bir önceki yılın bütçesi yeniden değerleme oranına göre artırılarak uygulanır.",
				"Eski yılın bütçesi hiçbir artırım yapılmadan 5 yıl uygulanır.",
				"Sayıştay doğrudan bütçe kanunu çıkarır.",
				"Cumhurbaşkanı olağanüstü hal ilan ederek bütçe kararnamesi çıkarır."
			], 1, "m.161/6 (2017 değişikliği): “Bütçe kanununun süresinde yürürlüğe konulamaması halinde, geçici bütçe kanunu çıkarılır. Geçici bütçe kanununun da çıkarılamaması durumunda, yeni bütçe kanunu kabul edilinceye kadar bir önceki yılın bütçesi yeniden değerleme oranına göre artırılarak uygulanır.”", "1982 Anayasası m.161/6"),
			q2709(18, 5, "İleri", "Anayasa m.161/10 uyarınca “Kesinhesap kanunu teklifi” Cumhurbaşkanınca ne zaman TBMM’ye sunulur ve Sayıştay “genel uygunluk bildirimini” ne kadar sürede TBMM’ye sunar?", [
				"Kesinhesap kanunu teklifi ilgili olduğu mali yılın sonundan başlayarak en geç altı ay sonra Cumhurbaşkanınca TBMM’ye sunulur; Sayıştay genel uygunluk bildirimini teklifin verilmesinden başlayarak en geç yetmiş beş gün içinde TBMM’ye sunar.",
				"Kesinhesap 12 ay sonra sunulur; Sayıştay 30 gün içinde bildirim verir.",
				"Kesinhesap 3 ay sonra sunulur; Sayıştay 90 gün içinde bildirim verir.",
				"Kesinhesap teklifini Sayıştay hazırlar ve 75 gün önce sunar.",
				"Kesinhesap kanunu teklifini yalnızca muhalefet partisi sunar."
			], 0, "m.161/10: “Kesinhesap kanunu teklifleri, kanunda daha kısa bir süre öngörülmemiş ise, ilgili oldukları malî yılın sonundan başlayarak en geç altı ay sonra Cumhurbaşkanınca Türkiye Büyük Millet Meclisine sunulur. Sayıştay genel uygunluk bildirimini, ilişkin olduğu kesinhesap kanunu teklifinin verilmesinden başlayarak en geç yetmişbeş gün içinde Meclise sunar.”", "1982 Anayasası m.161/10"),
			q2709(18, 6, "İleri", "Anayasa m.161/8’de yer alan bütçe kanununa yabancı hüküm koyma yasağının anlamı nedir?", [
				"Bütçe kanununda yabancı para cinsinden ödenek gösterilememesi",
				"Bütçe kanununa, bütçe ile ilgili hükümler dışında hiçbir hüküm konulamaması",
				"Bütçe kanununun başka dillere çevrilememesi",
				"Bütçeden dış borç ödemesi yapılamaması",
				"Bütçe kanununda yatırım ödeneklerinin yer alamaması"
			], 1, "m.161/8: “Bütçe kanununa, bütçe ile ilgili hükümler dışında hiçbir hüküm konulamaz.” (Böylece temel kanunlardaki düzenlemelerin bütçe kanunu içine sıkıştırılarak geçirilmesi engellenir).", "1982 Anayasası m.161/8"),
			q2709(18, 7, "Orta", "Anayasa m.161/9 uyarınca merkezi yönetim bütçesiyle verilen ödenek harcanabilecek miktarın sınırını gösterir; bu sınırın Bakanlar veya Cumhurbaşkanlığı Kararnamesiyle aşılabilmesi mümkün müdür?", [
				"Evet; Cumhurbaşkanı ödenek üstü harcamaya tek başına karar verebilir.",
				"Hayır; Cumhurbaşkanlığı kararnamesi ile ödenek aşılabileceğine dair bütçeye hüküm konulamaz.",
				"Evet; bakanlık bütçeleri %50 oranında kararnamelerle artırılabilir.",
				"Yalnızca Valilik onayıyla ödenek aşılabilir.",
				"Evet; Sayıştay izniyle bütçe sınırı kaldırılabilir."
			], 1, "m.161/9 (2017 değişikliği sonrası): “Merkezi yönetim bütçesiyle verilen ödenek, harcanabilecek miktarın sınırını gösterir. Harcanabilecek miktar sınırının Cumhurbaşkanlığı kararnamesiyle aşılabileceğine dair bütçeye hüküm konulamaz.”", "1982 Anayasası m.161/9"),
			q2709(18, 8, "İleri", "Anayasa m.161/7 uyarınca cari yıl bütçesindeki ödenek artışını öngören değişiklikler ile cari ve ileriki yıllara mali yük getiren kanun tekliflerinde TBMM üyelerinin uyması gereken zorunluluk nedir?", [
				"Önerilen giderleri karşılayabilecek mali kaynak göstermek",
				"Anayasa Mahkemesinden ön izin almak",
				"En az 200 milletvekilinin imzasını toplamak",
				"Belediye başkanlarının görüşünü almak",
				"Halkoylamasına gitmek"
			], 0, "m.161/7 uyarınca cari yıl bütçesindeki ödenek artışını öngören değişiklik tekliflerinde ve cari/ileriki yıllar bütçelerine mali yük getirecek kanun tekliflerinde belirtilen giderleri karşılayabilecek mali kaynak gösterilmesi zorunludur.", "1982 Anayasası m.161/7"),
			q2709(18, 9, "Orta", "2017 Anayasa değişikliği ile eski 162., 163. ve 164. maddelerdeki bütçe ve kesinhesap hükümlerine ne olmuştur?", [
				"Tümü tek çatı altında m.161’de birleştirilmiş; m.162, m.163 ve m.164 yürürlükten kaldırılmıştır.",
				"Yalnızca mahalli idare bütçeleri m.163’te bırakılmıştır.",
				"Sayıştay m.164’e taşınmıştır.",
				"Aynen eski halleriyle korunmuştur.",
				"Ekonomik ve Sosyal Konsey m.162’ye alınmıştır."
			], 0, "2017 tarihli 6771 sayılı Kanunla bütçe, bütçelerde değişiklik ve kesinhesap hükümleri m.161 altında birleştirilmiş ve m.162–164 yürürlükten kaldırılmıştır.", "1982 Anayasası m.161, m.162–164 (mülga)"),
			q2709(18, 10, "Orta", "Anayasa m.165 uyarınca sermayesinin yarısından fazlası doğrudan doğruya veya dolaylı olarak Devlete ait olan kamu kuruluş ve ortaklıklarının TBMM’ce denetlenmesi esasları ne ile düzenlenir?", [
				"Cumhurbaşkanlığı Genelgesiyle",
				"Kanunla",
				"Ticaret Bakanlığı yönetmeliğiyle",
				"TBMM Başkanı talimatıyla",
				"Sayıştay içtüzüğüyle"
			], 1, "m.165: “Sermayesinin yarısından fazlası doğrudan doğruya veya dolaylı olarak Devlete ait olan kamu kuruluş ve ortaklıklarının Türkiye Büyük Millet Meclisince denetlenmesi esasları kanunla düzenlenir.”", "1982 Anayasası m.165"),
			q2709(18, 11, "Orta", "Anayasa m.166/3’te 2010 Anayasa değişikliği ile anayasal kuruma dönüştürülen, ekonomik ve sosyal politikaların oluşturulmasında hükümete istişari nitelikte görüş bildiren kuruluş hangisidir?", [
				"Devlet Planlama Teşkilatı",
				"Ekonomik ve Sosyal Konsey",
				"Rekabet Kurumu",
				"Türkiye İstatistik Kurumu",
				"Kalkınma Ajansları Birliği"
			], 1, "2010 tarihli 5982 sayılı Kanunla m.166/3’e “Ekonomik ve sosyal politikaların oluşturulmasında hükümete istişarî nitelikte görüş bildirmek amacıyla Ekonomik ve Sosyal Konsey kurulur” hükmü eklenmiştir.", "1982 Anayasası m.166/3"),
			q2709(18, 12, "İleri", "Anayasa m.167 uyarınca Devletin para, kredi, sermaye, mal ve hizmet piyasalarının sağlıklı ve düzenli işlemelerini sağlayıcı ve geliştirici tedbirleri alma ve piyasalarda tekelleşme ve kartelleşmeyi önleme görevi yanında, dış ticaretle ilgili düzenlemeler (vergi ve benzeri yükümlülükler dışında ek mali yükümlülükler koyma ve kaldırma) konusunda TBMM kanunla kime yetki verebilir?", [
				"Ticaret Odalarına",
				"Cumhurbaşkanına (2017 değişikliği sonrası)",
				"Merkez Bankasına",
				"Yargıtay Hukuk Genel Kuruluna",
				"Belediye meclislerine"
			], 1, "m.167/2 (2017 değişikliği): “Dış ticaretin ülke ekonomisinin yararına olmak üzere düzenlenmesi amacıyla ithalat, ihracat ve diğer dış ticaret işlemleri üzerine vergi ve benzeri yükümlülükler dışında ek malî yükümlülükler koymaya ve bunları kaldırmaya kanunla Cumhurbaşkanına yetki verilebilir.”", "1982 Anayasası m.167/2"),
			q2709(18, 13, "Orta", "Anayasa m.168 uyarınca “Tabii servetlerin ve kaynakların aranması ve işletilmesi” ile ilgili aşağıdaki ifadelerden hangisi doğrudur?", [
				"Tabii servetler ve kaynaklar bulundukları özel taşınmaz malikinin mutlak mülkiyetindedir.",
				"Tabii servetler ve kaynaklar Devletin hüküm ve tasarrufu altındadır; bunların aranması ve işletilmesi hakkı Devlete aittir ve Devlet bu hakkı belli bir süre için gerçek veya tüzel kişilere devredebilir.",
				"Yabancı şirketlere maden arama izni hiçbir kanuni şartla verilemez.",
				"Belediye meclisleri kendi sınırlarındaki madenleri doğrudan devredebilir.",
				"Ormanlar da özel mülkiyet statüsünde serbestçe devredilir."
			], 1, "m.168: “Tabii servetler ve kaynaklar Devletin hüküm ve tasarrufu altındadır. Bunların aranması ve işletilmesi hakkı Devlete aittir. Devlet bu hakkını belli bir süre için, gerçek ve tüzelkişilere devredebilir. Hangi tabii servet ve kaynağın arama ve işletmesinin, Devletin gerçek ve tüzelkişilerle ortak olarak veya doğrudan gerçek ve tüzelkişiler eliyle yapılması, kanunun açık iznine bağlıdır.”", "1982 Anayasası m.168"),
			q2709(18, 14, "İleri", "Anayasa m.169’da düzenlenen “Ormanların korunması ve geliştirilmesi” ile ilgili aşağıdaki hükümlerden hangisi yanlıştır?", [
				"Devlet ormanlarının mülkiyeti devrolunamaz; Devlet ormanları kanuna göre Devletçe yönetilir ve işletilir.",
				"Devlet ormanları zamanaşımı ile mülk edinilemez ve kamu yararı dışında irtifak hakkına konu olamaz.",
				"Yanan ormanların yerinde yeni orman yetiştirilir, bu yerlerde başka çeşit tarım ve hayvancılık yapılamaz.",
				"Bütün ormanların gözetimi Devlete aittir.",
				"TBMM üye tamsayısının 3/5 çoğunluğuyla münhasıran orman yakma suçları hakkında genel af ilan edilebilir."
			], 4, "m.169/3: “Münhasıran orman suçları için genel ve özel af çıkarılamaz. Ormanları yakmak, ormanı yok etmek veya daraltmak amacıyla işlenen suçlar genel ve özel af kapsamına alınamaz.”", "1982 Anayasası m.169"),
			q2709(18, 15, "Orta", "Anayasa m.169/4’e göre orman sınırlarında daraltma yapılamamasının Anayasa’da yer alan istisnai sınır tarihi (orman vasfını yitirmiş 2/B arazileri için esas alınan milat) hangisidir?", [
				"29 Ekim 1923",
				"31 Aralık 1981",
				"7 Kasım 1982",
				"1 Ocak 2000",
				"16 Nisan 2017"
			], 1, "m.169/4 uyarınca 31 Aralık 1981 tarihinden önce bilim ve fen bakımından orman niteliğini tamamen kaybetmiş olan tarla, bağ, bahçe, meyvelik, zeytinlik vb. yerler ile yerleşim alanları dışında orman sınırlarında daraltma yapılamaz.", "1982 Anayasası m.169/4"),
			q2709(18, 16, "Orta", "Anayasa m.170–173’te yer alan orman köylüsünün korunması, kooperatifçilik, tüketicilerin korunması ve esnaf-sanatkârların korunması hükümleri kapsamında aşağıdakilerden hangisi yanlıştır?", [
				"Devlet, tüketicileri koruyucu ve aydınlatıcı tedbirler alır, tüketicilerin kendilerini koruyucu girişimlerini teşvik eder.",
				"Devlet, esnaf ve sanatkârları koruyucu ve destekleyici tedbirleri alır.",
				"Devlet, milli ekonominin yararlarını dikkate alarak, öncelikle üretimin artırılmasını ve tüketicinin korunmasını amaçlayan kooperatifçiliğin gelişmesini sağlayacak tedbirleri alır.",
				"Orman içinde veya bitişiğinde oturan köylülerin kalkındırılması için Devlet orman işletmesi ve orman köylüsü arasında işbirliği tedbirleri alır.",
				"Anayasa m.171 uyarınca kooperatiflerin siyasetle iştigal etmesi ve siyasi partilerle iş birliği yapması Anayasa’da zorunlu kılınmıştır."
			], 4, "1995 değişikliği ile m.171’deki kooperatiflerin siyasetle uğraşma yasağına ilişkin fıkra kaldırılmıştır; siyasetle iştigalin zorunlu kılınması söz konusu değildir.", "1982 Anayasası m.170–173"),
			q2709(18, 17, "İleri", "Anayasa m.161/2 uyarınca “Merkezi yönetim bütçe kanunu”nda düzenlenebilecek mali yıl başlangıcı ve süresi hakkında doğru kural nedir?", [
				"Mali yılbaşının hangi tarih olduğu Anayasa tarafından değil kanunla belirlenir ve bütçe bir yıllık (1 yıl) olarak hazırlanır.",
				"Mali yılbaşının mutlaka 1 Mart olması Anayasa’da yazılıdır.",
				"Bütçe beş yıllık olarak oylanır.",
				"Mali yılbaşını her yıl Cumhurbaşkanı Kararnamesi değiştirir.",
				"Bütçe kanunu yalnızca iki yılda bir çıkarılır."
			], 0, "m.161/2: “Mali yılbaşlangıcı ile merkezi yönetim bütçesinin hazırlanması, uygulanması ve kontrolü ile yatırımlar veya bir yıldan fazla sürecek iş ve hizmetler için özel süre ve usuller kanunla düzenlenir.” (5018 sayılı Kanuna göre mali yıl takvim yılıdır).", "1982 Anayasası m.161/2"),
			q2709(18, 18, "İleri", "Anayasa m.160 ve m.161 birlikte incelendiğinde Türkiye Büyük Millet Meclisinin yürütmenin mali hesaplarını denetlemesinde “genel uygunluk bildirimi” ve “kesin hükme bağlama” görevlerini Meclis adına hangi anayasal kurum yerine getirir?", [
				"Hazine ve Maliye Bakanlığı",
				"Sayıştay",
				"Devlet Denetleme Kurulu",
				"Türkiye Cumhuriyet Merkez Bankası",
				"Strateji ve Bütçe Başkanlığı"
			], 1, "m.160 Sayıştayın TBMM adına denetim ve hesap yargılaması (kesin hükme bağlama) görevini; m.161/10 ise kesinhesap teklifi üzerine 75 gün içinde TBMM’ye genel uygunluk bildirimi sunma görevini düzenler.", "1982 Anayasası m.160, m.161/10"),
			q2709(18, 19, "İleri", "Anayasa m.160/2’de “Sayıştayın kesin hükümleri hakkında ilgililer yazılı bildirim tarihinden itibaren on beş gün içinde bir kereye mahsus olmak üzere karar düzeltilmesi isteminde bulunabilirler” hükmüyle birlikte gelen yargısal sınır nedir?", [
				"Bu kararlara karşı 60 gün içinde Danıştayda iptal davası açılır.",
				"Bu kararlar dolayısıyla idari yargı yoluna başvurulamaz.",
				"Bu kararlar hakkında yalnızca Asliye Hukuk Mahkemesine gidilir.",
				"Cumhurbaşkanı Sayıştay kesin hükümlerini bozabilir.",
				"Sayıştay kararlarına karşı TBMM’ye itiraz edilir."
			], 1, "m.160/2: “…Bu kararlar dolayısıyla idarî yargı yoluna başvurulamaz.” Sayıştay mali sorumluluk alanında kendi karar düzeltme süreciyle kesinleşen kararlar verir.", "1982 Anayasası m.160/2"),
			q2709(18, 20, "İleri", "Anayasa m.161/11 uyarınca Kesinhesap Kanunu teklifinin TBMM’de görüşülüp karara bağlanması sırasında dikkate alınması gereken temel kural nedir?", [
				"Yeni yılın bütçe kanunu teklifi ile birlikte görüşülür ve karara bağlanır; ayrıca kesinhesap kanunu teklifi ve genel uygunluk bildiriminin TBMM’ye verilmiş olması, ilgili yıla ait Sayıştayca sonuçlandırılamamış denetim ve hesap yargılamasını önlemez ve bunların karara bağlandığı anlamına gelmez.",
				"Kesinhesap kabul edilince Sayıştayın ilgili yıla ait devam eden tüm yargılamaları kendiliğinden düşer.",
				"Kesinhesap yalnızca komisyonda görüşülür, Genel Kurula inmez.",
				"Kesinhesap kanunu bütçe kanunundan tamamen ayrı bir yılda görüşülmek zorundadır.",
				"Kesinhesap kanunu Cumhurbaşkanı tarafından geri gönderilemez; ancak bütçe kanunu geri gönderilebilir."
			], 0, "m.161/11: “Kesinhesap kanunu teklifi, yeni yıl bütçe kanunu teklifiyle birlikte görüşülür ve karara bağlanır.” m.161/12 ise kesinhesap teklifi ve genel uygunluk bildiriminin verilmiş olmasının ilgili yıla ait Sayıştayca sonuçlandırılamamış denetim ve hesap yargılamasını önlemeyeceğini ve bunların karara bağlandığı anlamına gelmeyeceğini düzenler.", "1982 Anayasası m.161/11–12")
		]
	},
	{
		id: "anayasa-2709-test-19",
		testNumber: 19,
		title: "Test 19 · Anayasa Değişikliği Rejimi ve Şekil Denetimi",
		articleRange: "m. 175",
		focusSummary: "Anayasa değişikliği teklif, görüşme (iki defa gizli oylama), kabul nisapları (3/5 ve 2/3), zorunlu/ihtiyari halkoylaması ve AYM şekil denetimi sınırları.",
		durationMinutes: 25,
		questions: [
			q2709(19, 1, "İleri", "1982 Anayasası’nın 175. maddesine göre Anayasa değişikliği teklifinde bulunmaya yetkili makam ve aranan en az imza sayısı aşağıdakilerden hangisidir?", [
				"Cumhurbaşkanı veya en az 20 milletvekili",
				"Türkiye Büyük Millet Meclisi üye tamsayısının en az üçte biri (en az 200 milletvekili)",
				"Yargıtay ve Danıştay Genel Kurulları ortak teklifiyle",
				"En az 100.000 seçmen",
				"Bakanlar Kurulu (eski rejimde) veya Cumhurbaşkanı yardımcısı"
			], 1, "Anayasa m.175/1 uyarınca anayasa değişikliği teklifi en az Türkiye Büyük Millet Meclisi üye tamsayısının üçte biri (200 milletvekili) tarafından yazılı olarak yapılabilir. Cumhurbaşkanının anayasa değişikliği teklif etme yetkisi yoktur.", "1982 Anayasası m.175/1"),
			q2709(19, 2, "İleri", "Anayasa m.175 uyarınca Anayasa değişikliklerinin TBMM’de görüşülmesi ve oylanması sürecinde uyulması zorunlu usul kuralları arasında aşağıdakilerden hangisi yer alır?", [
				"Teklifler Meclis başkanı tarafından doğrudan halkoyuna sunulur, görüşme yapılmaz.",
				"Anayasa değişiklik teklifleri iki defa görüşülür ve oylama gizli yapılır.",
				"Oylamaların açık oylamayla yapılması zorunludur.",
				"Tekliflerin komisyonda görüşülmeden doğrudan Genel Kurulda oylanması zorunludur.",
				"Anayasa değişiklikleri tek oylamada salt çoğunlukla kabul edilir."
			], 1, "m.175/2: “Anayasa değişiklik teklifleri iki defa görüşülür. Kabul için Meclis üye tamsayısının üçte beş çoğunluğunun (360) veya üçte ikisinin (400) gizli oyu gereklidir.” Oylamaların gizli olması zorunludur.", "1982 Anayasası m.175/2"),
			q2709(19, 3, "İleri", "Anayasa m.175’e göre TBMM üye tamsayısının 3/5’i (360) ile 2/3’ü (400) arasında bir oyla kabul edilen anayasa değişikliği teklifinin hukuki akıbeti nedir?", [
				"Doğrudan yürürlüğe girer; halkoylamasına sunulamaz.",
				"Cumhurbaşkanınca bir kez daha görüşülmek üzere TBMM’ye geri gönderilmezse halkoylamasına sunulması zorunludur.",
				"Cumhurbaşkanı isterse referandumsuz doğrudan onaylayıp yayımlayabilir.",
				"Anayasa Mahkemesi tarafından iptal edilmedikçe onaylanamaz.",
				"Yalnızca savaş halinde yürürlüğe girer."
			], 1, "m.175/3–4 uyarınca 360 (3/5) ile 400 (2/3) arasında kabul edilen anayasa değişiklikleri Cumhurbaşkanı tarafından TBMM’ye bir daha görüşülmek üzere geri gönderilmezse halkoylamasına sunulmak zorundadır. İhtiyari halkoylaması yalnızca 2/3 (400) ve üzeri kabullerde mümkündür.", "1982 Anayasası m.175/3–4"),
			q2709(19, 4, "İleri", "Anayasa m.175 uyarınca Meclis üye tamsayısının üçte ikisinden (400 milletvekilinden) daha yüksek bir oyla kabul edilen anayasa değişikliği hakkında Cumhurbaşkanının yetkisi nedir?", [
				"Halkoylamasına sunması zorunludur; halkoylaması yapılmadan yayımlanamaz.",
				"Halkoylamasına sunabileceği gibi onaylayarak yayımlayabilir de.",
				"Yalnızca Anayasa Mahkemesine iptal davası açabilir.",
				"Teklifi bir kez daha görüşülmek üzere TBMM’ye geri gönderme yetkisi yoktur; ancak referandum kararı alabilir.",
				"B ve D seçenekleri doğrudur."
			], 4, "m.175/3: Üçte ikiden (400) fazla oyla kabul edilen değişikliklerin halkoylamasına sunulması Cumhurbaşkanınca istenebilir. Ayrıca Anayasa m.89 gereği Cumhurbaşkanının anayasa değişikliklerini bir kez daha görüşülmek üzere TBMM’ye geri gönderme yetkisi vardır (AYM içtihatlarına göre anayasa değişiklikleri kanun gibi geri gönderilebilir).", "1982 Anayasası m.89, m.175"),
			q2709(19, 5, "İleri", "Anayasa m.148/2 uyarınca Anayasa Mahkemesinin anayasa değişikliklerine ilişkin denetim yetkisinin kapsamı nedir?", [
				"Hem şekil hem esas bakımından sınırsız denetim yapabilir.",
				"Anayasa değişikliklerini yalnızca şekil bakımından denetleyebilir; şekil denetimi teklif ve kabul çoğunluğuna ve gizli oylama şartına uyulup uyulmadığı ile sınırlıdır.",
				"Anayasa değişiklikleri hakkında hiçbir denetim yapamaz.",
				"Yalnızca ilk dört maddenin değiştirilip değiştirilmediğini esas yönünden denetleyebilir.",
				"Anayasa değişikliklerini Danıştay denetler."
			], 1, "m.148/2 uyarınca Anayasa Mahkemesi anayasa değişikliklerini yalnızca şekil bakımından denetleyebilir. Şekil denetimi: teklif edilip edilemediği, teklif ve kabul çoğunluğuna ve gizli oylama şartına uyulup uyulmadığı ile sınırlıdır; esasa girilemez.", "1982 Anayasası m.148/2, m.175"),
			q2709(19, 6, "İleri", "Anayasa Mahkemesinin anayasa değişiklikleri üzerindeki “şekil denetimi” kapsamında iptal davası açabilecek yetkili organ ve başvuru süresi nasıldır?", [
				"Cumhurbaşkanı veya TBMM üye tamsayısının beşte biri (120 milletvekili) tarafından, yayımlandığı günden itibaren on gün içinde iptal davası açılabilir.",
				"Yalnızca 200 milletvekili tarafından 30 gün içinde açılabilir.",
				"Her vatandaş bireysel başvuruyla şekil denetimi isteyebilir.",
				"Yargıtay Cumhuriyet Başsavcısı doğrudan açabilir.",
				"Şekil denetimi resen AYM tarafından yapılır, dava açılamaz."
			], 0, "m.148/2 ve 6216 sayılı Kanun uyarınca anayasa değişiklikleri hakkında şekil bakımından iptal davasını Cumhurbaşkanı veya TBMM üye tamsayısının beşte biri (600/5 = 120 milletvekili) Resmî Gazete’de yayımlandığı günden itibaren 10 gün içinde açabilir.", "1982 Anayasası m.148/2"),
			q2709(19, 7, "Orta", "Anayasa m.175 gereğince halkoylamasına sunulan anayasa değişikliğinin halk tarafından kabul edilmesi için aranan oy oranı nedir?", [
				"Katılanların salt çoğunluğu (%50+1)",
				"Kayıtlı seçmenlerin üçte biri",
				"Geçerli oyların salt çoğunluğu (%50+1)",
				"En az %60 oranında evet oyu",
				"Ülke genelindeki toplam seçmenin salt çoğunluğu"
			], 2, "m.175/4: “Halkoylamasına sunulan anayasa değişikliklerinin kabul edilmesi için, geçerli oyların salt çoğunluğunun alınması gerekir.”", "1982 Anayasası m.175/4"),
			q2709(19, 8, "İleri", "Bir anayasa değişikliği teklifinin TBMM’de görüşülmesi sırasında m.175’te öngörülen “iki defa görüşülme” kuralı arasında aranan en az bekleme süresi ne kadardır?", [
				"24 saat",
				"48 saat",
				"İki görüşme arasında en az kırk sekiz saat geçmedikçe ikinci görüşmeye geçilemez.",
				"En az 15 gün",
				"Süre şartı yoktur, aynı gün iki kez görüşülebilir."
			], 2, "m.175/2: “…İki görüşme arasında en az kırksekiz saat geçmedikçe ikinci görüşmeye geçilemez.”", "1982 Anayasası m.175/2"),
			q2709(19, 9, "İleri", "Anayasa m.175’e göre anayasa değişikliklerinin halkoylamasına sunulması halinde, halkoylaması kanunlarının uygulanmasına ilişkin yetki hangi kuruma aittir?", [
				"Yüksek Seçim Kurulu (YSK)",
				"İçişleri Bakanlığı",
				"Anayasa Mahkemesi",
				"TBMM Başkanlığı",
				"Cumhurbaşkanlığı"
			], 0, "Anayasa m.79 ve m.175 gereğince halkoylamalarının genel yönetim ve denetimi Yüksek Seçim Kurulu (YSK) tarafından yürütülür.", "1982 Anayasası m.79, m.175"),
			q2709(19, 10, "İleri", "Anayasa Mahkemesi içtihatlarına göre, bir anayasa değişikliği teklifinin gizli oylama kuralına aykırı olarak açık oylamayla yapılması veya yeterli kabul çoğunluğuna ulaşmadan kabul edilmiş sayılması durumunda AYM bu durumu nasıl denetler?", [
				"Esas denetimi kapsamında kanun gibi iptal eder.",
				"Şekil denetimi kapsamında “teklif ve kabul çoğunluğu ile gizli oylama şartına uyulup uyulmadığı” yönünden denetleyerek iptal edebilir.",
				"Denetim yetkisi dışındadır, hiçbir şey yapamaz.",
				"Yalnızca siyasi parti kapatma davasına konu edebilir.",
				"Cumhurbaşkanı onayladığı için denetlenemez."
			], 1, "m.148/2 uyarınca teklif ve kabul çoğunluğu ile gizli oylama şartına uyulup uyulmadığı şekil denetiminin konusudur; bu kurallara uyulmadığının tespiti halinde AYM şekil yönünden iptal kararı verir.", "1982 Anayasası m.148/2"),
			q2709(19, 11, "Orta", "Anayasa m.175’e göre halkoylamasına sunulan bir anayasa değişikliği kabul edilmezse aynı teklif veya benzeri ne kadar süreyle tekrar getirilemez?", [
				"1 yıl geçmedikçe TBMM tarafından yeniden teklif edilemez.",
				"Seçim dönemi sonuna kadar tekrar teklif edilemez.",
				"Herhangi bir süre kısıtlaması yoktur, ertesi gün tekrar verilebilir.",
				"5 yıl geçmedikçe teklif edilemez.",
				"Yalnızca yeni yasama yılında teklif edilebilir."
			], 0, "m.175/5: “Halkoylamasına sunulan anayasa değişikliklerinin kabul edilmemesi halinde, bu Kanunun ilgili maddeleri bir yıl geçmedikçe bir daha teklif edilemez.”", "1982 Anayasası m.175/5"),
			q2709(19, 12, "İleri", "Anayasa m.175 sistematiği ve m.4 birlikte değerlendirildiğinde aşağıdakilerden hangisi doğrudur?", [
				"İlk üç maddenin değiştirilmesi m.175’teki 2/3 çoğunlukla ve referandumla mümkündür.",
				"İlk üç maddenin değiştirilmesi teklif dahi edilemez; m.175 bu yasağı kaldıramaz.",
				"M.175 yalnızca 4. maddeyi değiştirmek için kullanılabilir.",
				"Halkoylaması sonucu %80 oy alınırsa ilk üç madde değiştirilebilir.",
				"Cumhurbaşkanlığı kararnamesiyle anayasa maddeleri değiştirilebilir."
			], 1, "Anayasa m.4 uyarınca ilk üç maddenin değiştirilmesi teklif dahi edilemez; m.175 bu temel kuralın dışındadır ve bu maddelerin değiştirilmesine usulen de olsa zemin hazırlayamaz.", "1982 Anayasası m.4, m.175"),
			q2709(19, 13, "İleri", "Anayasa m.175 kapsamında anayasa değişikliği tekliflerinin TBMM Anayasa Komisyonunda görüşülme süresi ve genel teamül nasıldır?", [
				"Komisyonda görüşülmesi zorunlu değildir, doğrudan oylanır.",
				"Komisyon ve Genel Kurul aşamalarında öngörülen özel çoğunluklar ve usuli süreler (48 saatlik bekleme) Anayasa m.175’te emredici olarak düzenlenmiştir.",
				"Sadece İçtüzük hükümlerine tabidir, Anayasa’da şekil şartı yoktur.",
				"Komisyon raporu olmadan kabul edilen değişiklikler şekil bakımından geçerlidir.",
				"Yalnızca Senato (kalkmış olan) onayından geçmelidir."
			], 1, "Anayasa m.175 anayasa değişikliklerinin görüşülme usulünü, teklif sayısını, gizli oylamayı ve 48 saatlik bekleme süresini emredici olarak belirler.", "1982 Anayasası m.175"),
			q2709(19, 14, "Orta", "Anayasa m.175’e göre anayasa değişikliklerinin Resmi Gazete’de yayımlanması ve yürürlüğe girmesi sürecinde halkoylaması yapılması durumunda yürürlük tarihi nasıl belirlenir?", [
				"Halkoylaması sonucunun Resmî Gazete’de ilan edildiği gün yürürlüğe girer (veya kanunda aksi belirtilmemişse).",
				"TBMM kabul ettiği gün yürürlüğe girer.",
				"Halkoylamasından 1 yıl sonra yürürlüğe girer.",
				"Yalnızca 1 Ocak günü yürürlüğe girer.",
				"Cumhurbaşkanının imzaladığı gün yürürlüğe girer."
			], 0, "Anayasa değişiklikleri halkoylamasına sunulduklarında, halkoylaması sonuçlarının Resmi Gazete’de ilan edilmesini takiben (veya kanunda öngörülen tarihte) yürürlüğe girer.", "1982 Anayasası m.175"),
			q2709(19, 15, "İleri", "Anayasa m.148/2 uyarınca Anayasa Mahkemesinin anayasa değişikliklerinde “şekil denetimi” yapabileceği haller arasında aşağıdakilerden hangisi yer almaz?", [
				"Teklif sahibinin sayısı (en az 200 milletvekili)",
				"Teklifin ve kabulün öngörülen çoğunluklarla (3/5 veya 2/3) yapılıp yapılmadığı",
				"Oylamaların gizli oylama kuralına uygun yapılıp yapılmadığı",
				"Değişiklik teklifinin içeriğinin insan haklarına ve laiklik ilkesine uygun olup olmadığı (esas denetimi)",
				"İki görüşme arasında 48 saatlik bekleme süresine uyulup uyulmadığı"
			], 3, "İnsan haklarına veya laikliğe uygunluk esas denetiminin konusudur; AYM anayasa değişikliklerinde esas denetimi yapamaz, yalnızca şekil denetimi yapabilir.", "1982 Anayasası m.148/2"),
			q2709(19, 16, "Orta", "Anayasa m.175 uyarınca anayasa değişikliği tekliflerinin oylanmasında elektronik oylama veya kapalı zarf/pusula yöntemiyle yapılan gizli oylama kuralının ihlal edilmesi durumunda hangi hukuki sonuç doğar?", [
				"Hiçbir hukuki sonuç doğurmaz.",
				"Anayasa Mahkemesince şekil bakımından iptaline yol açabilir.",
				"Sadece Meclis Başkanı kınama cezası verebilir.",
				"Kanun hükmünde kararnameye dönüştürülür.",
				"Referandumla hata giderilmiş sayılır."
			], 1, "Gizli oylama kuralı m.175 uyarınca emredici anayasal şekil şartıdır; bu kurala uyulmaması şekil yönünden iptal sebebidir.", "1982 Anayasası m.175, m.148/2"),
			q2709(19, 17, "İleri", "Anayasa m.175’e göre, 360 ile 400 arasında kabul edilen anayasa değişikliğinin halkoylamasına sunulması zorunluluğu karşısında Cumhurbaşkanının halkoylaması kararını Resmi Gazete’de yayımlama süresi ne kadardır?", [
				"10 gün",
				"15 gün",
				"30 gün",
				"60 gün",
				"Süre sınırı yoktur"
			], 1, "Genel kanun ve anayasal teamülde Cumhurbaşkanına tanınan yayımlama/onaylama süresi kural olarak 15 gündür.", "1982 Anayasası m.89, m.175"),
			q2709(19, 18, "İleri", "Anayasa Mahkemesinin şekil denetimi yetkisi ile ilgili olarak 1982 Anayasası’nın yürürlüğe girdiği tarihten günümüze geçirdiği evrimde aşağıdaki durumlardan hangisi doğrudur?", [
				"1982 Anayasası’nın orijinal metninde AYM anayasa değişikliklerini hiç denetleyemezdi; 1987 ve 2001 değişiklikleriyle şekil denetimi kapsamı bugünkü haline (teklif, kabul çoğunluğu ve gizli oylama) kavuşmuştur.",
				"AYM her zaman esas denetimi yapabilmiştir.",
				"1961 Anayasası’nda şekil denetimi yoktu, ilk kez 1982’de geldi.",
				"Şekil denetimini AYM değil Danıştay yapmaktadır.",
				"Cumhurbaşkanı şekil denetimini tek başına yapar."
			], 0, "1982 Anayasası m.148’in orijinal halinde denetim çok sınırlıyken, 1987 ve özellikle 2001 değişiklikleriyle şekil denetimi (teklif, kabul çoğunluğu ve gizli oylama) bugünkü kapsamına ulaştırılmıştır.", "1982 Anayasası m.148"),
			q2709(19, 19, "Orta", "Anayasa m.175 uyarınca halkoylaması sonucunda anayasa değişikliğinin reddedilmesi halinde, bu durumun yürürlükteki mevcut anayasa metnine etkisi nedir?", [
				"Mevcut anayasa metni aynen yürürlükte kalır, hiçbir değişiklik olmaz.",
				"Mevcut anayasa tamamen yürürlükten kalkar.",
				"Devlet geçici anayasa rejimine geçer.",
				"TBMM kendiliğinden feshedilir.",
				"Cumhurbaşkanı istifa etmek zorundadır."
			], 0, "Halkoylamasında reddedilen değişiklik kanunlaşmaz; mevcut anayasa hükümleri aynen yürürlüğe devam eder.", "1982 Anayasası m.175"),
			q2709(19, 20, "İleri", "Kaymakamlık ve idari yargı sınavlarında m.175 ve m.148 açısından sıkça sorulan “anayasa değişikliklerinin yargısal denetimi” konusunda aşağıdakilerden hangisi en kapsayıcı ve doğru özetidir?", [
				"AYM anayasa değişikliklerini esastan denetleyemez; şekil bakımından ise yalnızca teklif yetkisi, kabul/teklif çoğunluğu (360/400) ve gizli oylama şartına uyulup uyulmadığını 10 gün içinde açılan dava ile denetleyebilir.",
				"AYM her türlü anayasa maddesini referandum sonrasında iptal edebilir.",
				"Anayasa değişiklikleri hiçbir yargı denetimine tabi değildir.",
				"Şekil denetimi yalnızca Yargıtay Genel Kurulunca yapılır.",
				"Bireysel başvuru ile anayasa değişiklikleri iptal edilebilir."
			], 0, "Özetle AYM anayasa değişikliklerinde esasa giremez, şekil denetimini de sadece teklif, çoğunluk (360/400) ve gizli oylama ile sınırlı olarak 10 günlük hak düşürücü sürede yapabilir.", "1982 Anayasası m.148, m.175")
		]
	},
	{
		id: "anayasa-2709-test-20",
		testNumber: 20,
		title: "Test 20 · 2709 Sayılı Anayasa Kapsamlı Sentez ve Genel Tekrar",
		articleRange: "m. 1–177 (Genel Sentez)",
		focusSummary: "İlkeler, yasama, yürütme, yargı ve mali hükümlerin tamamını kapsayan akademik düzeyde genel tekrar ve sentez testidir.",
		durationMinutes: 25,
		questions: [
			q2709(20, 1, "İleri", "1982 Anayasası’nın genel kurgusu ve 2017 anayasa değişiklikleri bir bütün olarak değerlendirildiğinde aşağıdakilerden hangisi Türk anayasal sisteminin temel niteliklerinden biri değildir?", [
				"Üniter devlet yapısı ve Atatürk milliyetçiliğine bağlı demokratik, laik, sosyal hukuk devleti",
				"Tek başlı yürütme modeli ve Cumhurbaşkanlığı hükümet sistemi",
				"Yargı bağımsızlığı ve tarafsızlığı ilkesi",
				"Federatif idari yapılanma ve çift meclisli yasama sistemi",
				"Anayasa’nın üstünlüğü ve bağlayıcılığı"
			], 3, "Türkiye Cumhuriyeti üniter devlettir; federatif yapı ve çift meclisli (senato vb.) sistemimiz yoktur. 1961 Anayasası’nda yer alan Cumhuriyet Senatosu 1982 Anayasası ile kaldırılmış, baştan itibaren tek meclisli TBMM benimsenmiştir.", "1982 Anayasası m.1–3, m.75"),
			q2709(20, 2, "İleri", "Yasama dokunulmazlığı (m.83) ile yasama sorumsuzluğu (m.81/83) arasındaki en temel fark aşağıdakilerden hangisidir?", [
				"Sorumsuzluk geçici bir engeldir, dokunulmazlık ise ömür boyu sürer.",
				"Sorumsuzluk mutlak ve kalıcıdır (konuşma ve oylar nedeniyle ömür boyu kaldırılmaz); dokunulmazlık ise geçicidir (milletvekilliği süresince yargılamayı erteler, TBMM kararıyla kaldırılabilir).",
				"Sorumsuzluk sadece bakanlar için geçerlidir.",
				"Dokunulmazlık suç ve cezaların geçmişe yürümezliği ilkesine dayanır.",
				"İkisi de aynı ankal hukuki korumayı ifade eder."
			], 1, "Yasama sorumsuzluğu (m.83/1) daimi ve mutlak koruma sağlar (Meclis oyları, sözleri ve düşünceleri nedeniyle kaldırılamaz); yasama dokunulmazlığı (m.83/2) ise geçicidir, vekillik süresince ceza kovuşturmasını erteler ve TBMM kararıyla kaldırılabilir.", "1982 Anayasası m.83"),
			q2709(20, 3, "İleri", "Cumhurbaşkanının veto yetkisi (m.89) ile TBMM’nin kanunları kabul etme nisabı arasındaki ilişki bakımından aşağıdakilerden hangisi doğrudur?", [
				"Cumhurbaşkanınca bir kez daha görüşülmek üzere geri gönderilen bir kanun, TBMM tarafından üye tamsayısının salt çoğunluğuyla (301) aynen kabul edilirse Cumhurbaşkanı o kanunu yayımlamak zorundadır.",
				"Geri gönderilen kanunun kabulü için her zaman 2/3 (400) çoğunluk şarttır.",
				"Cumhurbaşkanı veto ettiği kanunu halkoylamasına sunmak zorundadır.",
				"Bütçe kanunları da geri gönderilebilir.",
				"Geri gönderilen kanunlar TBMM’de basit çoğunlukla kabul edilebilir."
			], 0, "m.89/3 uyarınca Cumhurbaşkanının geri gönderdiği kanunu TBMM üye tamsayısının salt çoğunluğuyla (301) aynen kabul ederse Cumhurbaşkanı kanunu yayımlamak zorundadır.", "1982 Anayasası m.89/3"),
			q2709(20, 4, "İleri", "2017 Anayasa değişikliği sonrasında Cumhurbaşkanının olağan dönemde çıkardığı Cumhurbaşkanlığı Kararnameleri (olağan CBK) ile kanunlar arasındaki hiyerarşik ilişki ve yetki sınırları nasıldır?", [
				"CBK’lar kanunlardan üstündür, kanuna aykırı olabilir.",
				"Kanunlarda açıkça düzenlenen konularda CBK çıkarılamaz; kanunla CBK çelişirse “kanun” hükmü uygulanır; ayrıca temel haklar ve siyasi haklar olağan CBK ile düzenlenemez.",
				"CBK çıkarma yetkisi yalnızca TBMM’nin iznine tabidir.",
				"Olağan CBK’lar Anayasa Mahkemesi denetimine tabi değildir.",
				"CBK’lar ancak tüzüklerin yerini alabilir."
			], 1, "m.104/17 uyarınca kanunlarda açıkça düzenlenen konularda CBK çıkarılamaz; kanun ile CBK çelişirse kanun hükümleri uygulanır (kanun üstündür); ayrıca m.13 kapsamındaki temel haklar ile siyasi haklar CBK ile düzenlenemez.", "1982 Anayasası m.104/17"),
			q2709(20, 5, "İleri", "Anayasa Mahkemesinin “iptal davası” (soyut norm denetimi) ile “itiraz yolu” (somut norm denetimi) arasındaki temel fark aşağıdakilerden hangisidir?", [
				"İptal davası soyut norm denetimidir (120 milletvekili, en çok üyeye sahip iki parti grubu veya Cumhurbaşkanı açar); itiraz yolu ise somut norm denetimidir (görülmekte olan davada mahkemenin Anayasaya aykırılık iddiasını ciddî bulmasıyla başlar).",
				"Her ikisini de doğrudan vatandaşlar açabilir.",
				"İtiraz yolunu yalnızca Cumhurbaşkanı açabilir.",
				"Somut norm denetiminde karar verilmeden kanun yürürlükten kalkar.",
				"İptal davası sadece idari işlemleri denetler."
			], 0, "İptal davası (m.150) soyut norm denetimidir (Cumhurbaşkanı, en çok üyeye sahip iki parti grubu veya TBMM üye tamsayısının en az beşte biri olan 120 milletvekili açar); itiraz yolu (m.152) ise somut norm denetimidir (bir mahkemede bakılmakta olan davada uygulanacak kanun/CBK hükmünün Anayasaya aykırılığı iddiasının mahkemece ciddî bulunmasıyla AYM’ye taşınır).", "1982 Anayasası m.150, m.152"),
			q2709(20, 6, "İleri", "Kaymakamlık ve Mülkî İdare amirleri açısından Anayasa’nın idari teşkilat ilkeleri (m.123–128) arasında yer alan “İdarenin bütünlüğü” ilkesi neyi ifade eder?", [
				"Bütün idari birimlerin tek bir ilde toplanmasını",
				"İdarenin kuruluş ve görevleriyle bir bütün olduğunu; bu bütünlüğün idari vesayet ve merkezi idare yetkileriyle (idari tecahüt/merkezileşme) sağlanacağını, kamu hizmetlerinin uyumlu yürütülmesini",
				"Yerinden yönetim organlarının merkezi idareden tamamen bağımsız olmasını",
				"Belediyelerin kendi kanunlarını kendilerinin yapabilmesini",
				"Valilerin bakanlıklardan bağımsız bütçe kullanabilmesini"
			], 1, "m.123 uyarınca “İdare, kuruluş ve görevleriyle bir bütündür ve kanunla düzenlenir.” Bu bütünlük merkezden yönetim ve yerinden yönetim kuruluşları arasındaki idari vesayet denetimi ve hiyerarşi ile sağlanır.", "1982 Anayasası m.123"),
			q2709(20, 7, "Orta", "Anayasa m.127’de düzenlenen mahalli idarelerin (il özel idaresi, belediye, köy) organlarının seçimle iş başına gelmesi ve görevden uzaklaştırma şartı nasıldır?", [
				"Seçmenler tarafından seçilirler; görevleri ile ilgili bir suç sebebiyle soruşturma veya kovuşturulması halinde İçişleri Bakanınca geçici bir tedbir olarak görevden uzaklaştırılabilirler.",
				"Cumhurbaşkanı tarafından doğrudan atanırlar ve görevden alınırlar.",
				"Yalnızca mahkeme kararıyla görevden alınabilirler, idari tedbir uygulanamaz.",
				"Belediye başkanları TBMM kararıyla görevden uzaklaştırılır.",
				"Seçimle gelmezler, meclis üyeleri arasından kurayla belirlenirler."
			], 0, "m.127/4 uyarınca mahalli idarelerin organlarının seçmenler tarafından seçilen organları olma niteliği korunur; ancak görevleri ile ilgili bir suç nedeniyle soruşturma veya kovuşturulma açılması halinde İçişleri Bakanı tarafından geçici bir tedbir olarak görevden uzaklaştırılabilirler.", "1982 Anayasası m.127/4"),
			q2709(20, 8, "İleri", "Anayasa m.128’de düzenlenen kamu görevlilerinin statüsü ve memurların atanma/görevden alınma esaslarına ilişkin kural nedir?", [
				"Devletin ve diğer kamu tüzel kişilerinin genel idare esaslarına göre yürütmekle yükümlü oldukları kamu hizmetlerinin gerektirdiği asli ve sürekli görevler, memurlar ve diğer kamu görevlileri eliyle yürütülür; memurların ve diğer kamu görevlilerinin nitelikleri, atanmaları, hak ve ödevleri, aylık ve ödenekleri ile diğer özlük işleri kanunla düzenlenir.",
				"Memurların özlük hakları Cumhurbaşkanlığı kararnamesiyle serbestçe belirlenir, kanun aranmaz.",
				"Asli görevler sözleşmeli personel ile yürütülmek zorundadır.",
				"Memurlar sendika kuramaz ve toplu sözleşme yapamaz.",
				"Kamu görevlilerinin disiplin cezaları yargı denetimine kapalıdır."
			], 0, "m.128/1–2 uyarınca asli ve sürekli kamu hizmetleri memurlar ve kamu görevlileri eliyle yürütülür; nitelikleri, atanmaları, hak ve ödevleri kanunla düzenlenir.", "1982 Anayasası m.128"),
			q2709(20, 9, "İleri", "Anayasa m.129’da düzenlenen memur yargılaması ve disiplin kararlarının yargı denetimi bakımından 2010 Anayasa değişikliği ile getirilen önemli güvence nedir?", [
				"Memurlara verilecek disiplin cezalarına karşı yargı yolu kapatılmıştır.",
				"Memurlar ve diğer kamu görevlileri ile kamu kurumu niteliğindeki meslek kuruluşları mensuplarına savunma hakkı tanınmadıkça disiplin cezası verilemez; ayrıca disiplin kararlarının yargı denetimi dışına çıkarılamayacağı kuralı getirilmiştir (yargı yolu açılmıştır).",
				"Memurların disiplin cezaları yalnızca Yüksek Disiplin Kurulunca onaylanır.",
				"Memur suçlarında amirin izni kaldırılarak savcılar doğrudan soruşturma açabilir (dikkat: memur yargılamasında 4483 sayılı Kanun izni aranır; disiplin kararlarında ise yargı yolu 2010’da tamamen açılmıştır).",
				"B ve D seçenekleri doğrudur."
			], 1, "m.129/2 uyarınca memurlara savunma hakkı tanınmadan disiplin cezası verilemez; m.129/3 uyarınca ise disiplin kararları yargı denetimi dışında bırakılamaz (2010 değişikliğiyle Yüksek Askerî Şûra ve HSK’nın disiplin/meslekten çıkarma kararları hariç genel memur disiplin cezalarına yargı yolu açılmıştır).", "1982 Anayasası m.129"),
			q2709(20, 10, "İleri", "Anayasa m.135’te düzenlenen “Kamu kurumu niteliğindeki meslek kuruluşları”nın hukuki niteliği ve organlarının seçim usulü nasıldır?", [
				"Özel hukuk dernekleri statüsündedirler, zorunlu üyelik yoktur.",
				"Kamu kurumu niteliğinde olup organları kendi üyeleri tarafından gizli oyla ve kanunda gösterilen usullerle yargı gözetiminde seçilir; ancak meslek kuruluşları siyasetle iştigal edemezler.",
				"Yönetim kurulu üyeleri doğrudan Cumhurbaşkanınca atanır.",
				"Bütçeleri Hazine ve Maliye Bakanlığınca belirlenir, üyelerin aidat ödemesi ihtiyaridir.",
				"Bu kuruluşlar hakkında fesih kararı verme yetkisi TBMM’ye aittir."
			], 1, "m.135 uyarınca kamu kurumu niteliğindeki meslek kuruluşları (barolar, odalar vb.) kamu tüzel kişiliğine sahiptir, organları yargı gözetiminde gizli oyla seçilir ve siyasetle iştigal edemezler.", "1982 Anayasası m.135"),
			q2709(20, 11, "Orta", "Anayasa m.130’da düzenlenen “Yükseköğretim kurumları” (üniversiteler) ve Yükseköğretim Kurulu (YÖK) ile ilgili olarak aşağıdakilerden hangisi yanlıştır?", [
				"Üniversiteler çağdaş eğitim-öğretim esaslarına göre Atatürk inkılap ve ilkeleri doğrultusunda devletçe kurulan kamu tüzel kişileridir.",
				"Kanunla kurulur; öğretim elemanları görevlerini serbestçe yapabilirler.",
				"Üniversite rektörleri Cumhurbaşkanı tarafından atanır.",
				"YÖK, üniversitelerin özerkliğini ortadan kaldırmak amacıyla kurulmuş merkezi bakanlık birimidir.",
				"Üniversitelerarası Kurul ve YÖK anayasal kuruluşlardır."
			], 3, "YÖK, m.130 gereği üniversitelerin yönlendirilmesi ve planlanması için anayasal düzeyde kurulmuş bir üst kuruluştur; ancak üniversite özerkliğini tamamen ortadan kaldırmak amacıyla kurulmuş bir bakanlık birimi değildir, anayasal özerklik ve bilim özgürlüğü m.130/1–2 ile güvence altındadır.", "1982 Anayasası m.130"),
			q2709(20, 12, "İleri", "Anayasa m.119 uyarınca “Olağanüstü hal ilan etme” yetkisi kime aittir, ilan süresi en çok ne kadardır ve kimin kararıyla uzatılabilir?", [
				"TBMM ilan eder — 1 ay sürer.",
				"Cumhurbaşkanı ilan eder (en çok altı aylık süreyle) — TBMM her defasında en çok dört ayı geçmemek üzere uzatabilir.",
				"İçişleri Bakanlığı ilan eder — Bakanlar Kurulu uzatır.",
				"Milli Güvenlik Kurulu ilan eder — Cumhurbaşkanı uzatır.",
				"Valiler ilan eder — Mahalli meclis uzatır."
			], 1, "m.119 (2017 değişikliği): Cumhurbaşkanı yurdun tamamında veya bir bölgesinde süresi altı ayı geçmemek üzere OHAL ilan edebilir. OHAL süresinin uzatılması TBMM tarafından her defasında dört ayı geçmemek üzere kararlaştırılabilir.", "1982 Anayasası m.119"),
			q2709(20, 13, "İleri", "Anayasa m.118’de düzenlenen “Milli Güvenlik Kurulu” (MGK) yapısı ve kararlarının hukuki niteliği nasıldır?", [
				"Cumhurbaşkanının başkanlığında toplanır; kurulun kararları hükümet için bağlayıcı ve emredicidir.",
				"Cumhurbaşkanının başkanlığında; Cumhurbaşkanı yardımcıları, Adalet, İçişleri, Dışişleri, Milli Savunma bakanları ile Genelkurmay Başkanı, Kara, Deniz ve Hava Kuvvetleri komutanlarından oluşur; devletin millî güvenlik siyaseti hakkında kurulun aldığı kararlar Cumhurbaşkanınca değerlendirilir (istişari niteliktedir).",
				"TBMM Başkanı kurula başkanlık eder.",
				"MGK kararlarına karşı Danıştayda iptal davası açılabilir.",
				"MGK olağanüstü hallerde kanun teklif edebilir."
			], 1, "m.118 (2017 değişikliği ile üyeler güncellendi: Başbakanlık kalktı, Cumhurbaşkanı yardımcıları ve ilgili bakanlar eklendi): MGK kararları tavsiye/istişari niteliktedir, Cumhurbaşkanınca değerlendirilir.", "1982 Anayasası m.118"),
			q2709(20, 14, "İleri", "Anayasa m.106’da düzenlenen “Bakanların cezai sorumluluğu” (Yüce Divana sevk süreci) için TBMM’de izlenmesi gereken anayasal nisaplar nelerdir?", [
				"Üye tamsayısının üçte biri (200) ile önerge, üye tamsayısının 3/5’i ile soruşturma açılması, üye tamsayısının salt çoğunluğu ile Yüce Divana sevk.",
				"Üye tamsayısının salt çoğunluğu (301) ile önerge verilir; gizli oylamada üye tamsayısının beşte üçü (360) ile soruşturma açılmasına karar verilir; soruşturma komisyonu raporu üzerine gizli oylamada üye tamsayısının üçte ikisinin (400) oyu ile Yüce Divana sevk edilir.",
				"Yalnızca Cumhurbaşkanı kararıyla Yüce Divana sevk edilirler.",
				"TBMM üye tamsayısının salt çoğunluğu ile doğrudan Yüce Divana verilebilir.",
				"Soruşturma açılamaz, bakanların cezai sorumluluğu yoktur."
			], 1, "m.106/5–7 (2017 değişikliği): Cumhurbaşkanı yardımcısı ve bakanlar hakkında üye tamsayısının salt çoğunluğunun (301) vereceği önergeyle soruşturma açılması istenebilir; üye tamsayısının 3/5’inin (360) gizli oyuyla soruşturma açılmasına karar verilir; komisyon raporu üzerine yapılacak gizli oylamada üye tamsayısının 2/3’ünün (400) oyuyla Yüce Divana sevk kararı alınır.", "1982 Anayasası m.106"),
			q2709(20, 15, "İleri", "Anayasa m.101’de düzenlenen Cumhurbaşkanlığı seçimleri, iki tur sistemi ve adaylık şartlarıyla ilgili olarak aşağıdakilerden hangisi yanlıştır?", [
				"Cumhurbaşkanı kırk yaşını doldurmuş, yükseköğrenim yapmış, milletvekili seçilme yeterliliğine sahip Türk vatandaşları arasından doğrudan halk tarafından seçilir.",
				"Bir kimse en fazla iki defa Cumhurbaşkanı seçilebilir (Meclis tarafından seçimlerin yenilenmesi kararı verilmesi halinde ikinci döneminde Cumhurbaşkanı bir kez daha aday olabilir).",
				"İlk turda geçerli oyların salt çoğunluğunu (%50+1) alan aday Cumhurbaşkanı seçilir; bu çoğunluk sağlanamazsa ilk oylamayı izleyen ikinci pazar günü ikinci tur seçim yapılır.",
				"Cumhurbaşkanlığı adaylığı için TBMM’deki siyasi parti grupları ile en az 100.000 seçmen aday gösterebilir.",
				"Cumhurbaşkanı seçilen bir kişinin TBMM üyeliği sona erer; ancak parti üyesi olamaz."
			], 4, "2017 Anayasa değişikliği ile Cumhurbaşkanının siyasi parti üyesi olması yasağı kaldırılmıştır; dolayısıyla Cumhurbaşkanı siyasi bir partinin üyesi (ve genel başkanı) olabilir (m.101/son fıkradaki yasak kaldırılmıştır).", "1982 Anayasası m.101"),
			q2709(20, 16, "Orta", "Anayasa m.77’ye göre TBMM seçimleri ve Cumhurbaşkanlığı seçimlerinin yenilenme süresi ve birlikte yapılma kuralı nasıldır?", [
				"Her 4 yılda bir ayrı ayrı yapılır.",
				"TBMM ve Cumhurbaşkanlığı seçimleri 5 yılda bir aynı gün yapılır.",
				"Seçimler sadece savaş halinde 1 yıl ertelenebilir.",
				"Cumhurbaşkanı seçimleri 4 yılda bir, TBMM seçimleri 6 yılda bir yapılır.",
				"Seçimlerin yenilenmesine ancak Yargıtay karar verebilir."
			], 1, "m.77 (2017 değişikliği): TBMM ve Cumhurbaşkanlığı seçimleri 5 yılda bir aynı günde yapılır.", "1982 Anayasası m.77"),
			q2709(20, 17, "İleri", "Anayasa m.116 uyarınca “Seçimlerin yenilenmesi” kararının TBMM veya Cumhurbaşkanı tarafından alınması durumunda nisap ve hukuki sonuçları nelerdir?", [
				"TBMM üye tamsayısının 3/5 (360) çoğunluğu ile karar alabilir; Cumhurbaşkanı ise tek başına seçimlerin yenilenmesine karar verebilir. Seçimlerin yenilenmesi kararı verilmesi halinde TBMM seçimleri ile Cumhurbaşkanlığı seçimleri birlikte yapılır.",
				"Seçimlerin yenilenmesine yalnızca Anayasa Mahkemesi karar verebilir.",
				"Cumhurbaşkanı seçimleri yenilerse kendi görevi sona ermez, TBMM yenilenir.",
				"TBMM seçimleri yenilendiğinde Cumhurbaşkanının görev süresi otomatik olarak 2 yıl uzar.",
				"Seçimlerin yenilenmesi için referandum zorunludur."
			], 0, "m.116 (2017 değişikliği): Cumhurbaşkanı veya TBMM (üye tamsayısının 3/5 oyuyla) seçimlerin yenilenmesine karar verebilir. Karar verildiğinde her iki seçim birlikte yapılır.", "1982 Anayasası m.116"),
			q2709(20, 18, "İleri", "Anayasa Mahkemesinin “Yüce Divan” sıfatıyla yargılama yaparken kararlarını verme nisabı ve ceza hukuku ilkelerine uyumu nasıldır?", [
				"Salt çoğunlukla karar verir; Türk Ceza Kanunu ve ceza muhakemesi ilkelerine tabidir.",
				"Yüce Divan kararları üye tamsayısının salt çoğunluğu ile alınır; ancak suçun kanuniliği, kusur ilkesi ve genel ceza hukuku güvenceleri geçerlidir.",
				"Yüce Divan oybirliğiyle karar vermek zorundadır.",
				"Yüce Divan kararlarına karşı temyiz yolu açıktır.",
				"Sadece siyasi gerekçelerle karar verebilir."
			], 1, "m.148 ve 6216 sayılı Kanun gereği Yüce Divan yargılamasında ceza hukuku temel ilkeleri, suç ve cezaların kanuniliği, savunma hakkı ve mahkeme güvenceleri tam olarak uygulanır.", "1982 Anayasası m.148"),
			q2709(20, 19, "İleri", "1982 Anayasası’nın genel felsefesi ve devletin temel amaç ve görevleri (m.5) ile hak arama hürriyeti (m.36) birlikte düşünüldüğünde, bir idari işlemin yargı denetimi dışına çıkarılması (idari muafiyet) anayasal açıdan hangi ilkeye aykırılık oluşturur?", [
				"Kanunilik ilkesine",
				"Hukuk devleti ve yargı denetimi (m.2 ve m.125) ilkesine",
				"Sosyal devlet ilkesine",
				"Kuvvetler ayrılığı ilkesine",
				"Laiklik ilkesine"
			], 1, "Anayasa m.125 “İdarenin her türlü eylem ve işlemlerine karşı yargı yolu açıktır” der. İdarenin işlemlerinin yargı denetimi dışına çıkarılması hukuk devleti ilkesinin ve m.125’in açık ihlalidir.", "1982 Anayasası m.2, m.125"),
			q2709(20, 20, "İleri", "Kaymakamlık sınavı adayı bir meslektaşımızın 1982 Anayasası’na hakim olması gereken en kritik sentez kuralı aşağıdakilerden hangisidir?", [
				"Anayasa metninin lafzı kadar 2017 sistemi (tek başlı yürütme, CBK rejim, HSK 13 üye, 400/360 nisapları, 75 günlük bütçe takvimi) ile AYM içtihatlarının bütünlük içinde bilinmesi gereklidir.",
				"Anayasa hükümleri ezberlenmeli, güncellemeler dikkate alınmamalıdır.",
				"Sadece ilk 4 madde yeterlidir.",
				"Yürütme yetkisi tamamen TBMM’ye aittir.",
				"Mahalli idareler merkezi idareden tamamen bağımsızdır."
			], 0, "Kaymakamlık sınavı hazırlığında 1982 Anayasası’nın güncel metni (2017 değişiklikleri dahil) ile kurumsal ve yapısal tüm organların (Yasama, Yürütme, Yargı, İdare, Maliye) akademik düzeyde sentezlenmesi şarttır.", "1982 Anayasası m.1–177")
		]
	},
	{
		id: "anayasa-2709-test-21",
		testNumber: 21,
		title: "Test 21 · Yasama Dokunulmazlığı, Sorumluluğu ve TBMM Çalışma Düzeni",
		articleRange: "2709 s. Anayasa m. 81–96",
		focusSummary: "Milletvekili Andı, Yasama Sorumluluğu (Mutlak ve Süresiz Bağışıklık), Yasama Dokunulmazlığı (Kaldırılması ve Meclis Kararının İptali), Parti Kapatma Sonuçları, TBMM İçtüzüğü, Toplantı ve Karar Yeter Sayıları.",
		durationMinutes: 25,
		questions: [
			q2709(21, 1, "Temel", "1982 Anayasası m.81 uyarınca milletvekilleri TBMM kürsüsünde görevlerine başlarken hangi metni okuyarak andiçerler?", [
				"Cumhurbaşkanlığı Kararnamesi ile belirlenen sadakat metnini",
				"Anayasa’da şekli metni aynen yer alan Asli Andç içme metnini",
				"TBMM İçtüzüğü’nde yer alan Meclis Başkanlığı ant metnini",
				"Danıştay Kanunu’nda öngörülen hukuka bağlılık metnini",
				"Siyasi Partiler Kanunu’nda yazılı parti programına sadakat metnini"
			], 1, "Anayasa m.81 gereğince milletvekilleri, TBMM’de görevlerine başlarken Anayasa’da kelimesi kelimesine metni yer alan Asli Andı (Devletin varlığı ve bağımsızlığı, vatanın ve milletin bölünmez bütünlüğü vb.) okuyarak andiçerler.", "2709 s. Anayasa m. 81"),
			q2709(21, 2, "Orta", "1982 Anayasası m.83 kapsamında \"Yasama Sorumluluğu\" (Mutlak ve Süresiz Bağışıklık) ile ilgili aşağıdakilerden hangisi doğrudur?", [
				"Milletvekillerinin Meclisteki oy, düşünce ve açıklamalarından ve bunları Meclis dışında tekrarlamalarından dolayı sorumsuzluğu kapsar",
				"Milletvekillerinin Meclis çalışmalarındaki oy, düşünce ve açıklamalarından ve bunları Meclis dışında tekrarlamalarından dolayı süresiz ve kaldırılamaz bir hukuki/cezai bağışıklık sağlar",
				"Milletvekillerinin görev süresi boyunca işledikleri tüm kabahatleri kapsar ancak ağır cezalı suçları kapsamaz",
				"Meclis üye tam sayısının salt çoğunluğunun kararı ile kaldırılabilecek nitelikte geçici bir dokunulmazlık türüdür",
				"Yalnızca bütçe görüşmelerinde ifade edilen eleştirileri korur, kanun tekliflerindeki beyanları kapsamaz"
			], 1, "Anayasa m.83/1’e göre milletvekilleri, Meclis çalışmalarındaki oy, düşünce ve açıklamalarından, bunları Mecliste tekrarlamaktan veya meclis dışına yaymaktan sorumlu tutulamazlar; bu mutlak ve süresiz bir sorumsuzluktur (kaldırılamaz).", "2709 s. Anayasa m. 83/1"),
			q2709(21, 3, "Orta", "1982 Anayasası m.83/2’ye göre yasama dokunulmazlığı (geçici sorumsuzluk/dokunulmazlık) ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?", [
				"Seçimden önce veya sonra suç işlediği öne sürülen bir milletvekili, Meclis kararı olmadıkça tutulamaz, sorguya çekilemez, tutuklanamaz ve yargılanamaz",
				"Ağır cezası gerektiren suçüstü hali ve seçimden önce soruşturulmasına başlanılmış olmak kaydıyla Anayasa m.14’teki durumlar yasama dokunulmazlığının istisnasıdır",
				"Yasama dokunulmazlığı milletvekilinin şahsi dokunulmazlığı olmayıp meclisin şahsiyetini ve yasama faaliyetinin sürekliliğini korumayı amaçlar",
				"Yasama dokunulmazlığı TBMM kararıyla kaldırıldığı takdirde, milletvekilinin milletvekilliği sıfatı da kendiliğinden düşer",
				"Türkiye Cumhuriyeti Anayasası’nın başlangıcındaki temel ilkelere aykırı eylemler dokunulmazlık kapsamı dışındadır"
			], 3, "Yasama dokunulmazlığının TBMM kararıyla kaldırılması milletvekilinin sıfatını düşürmez; sadece o milletvekilinin yargılanmasına izin verilmiş olur. Milletvekilliğinin düşmesi m.84’te sayılan hallerde söz konusudur.", "2709 s. Anayasa m. 83, 84"),
			q2709(21, 4, "İleri", "1982 Anayasası m.85 uyarınca yasama dokunulmazlığının kaldırılmasına veya üyeliğin düşmesine dair TBMM kararlarına karşı Anayasa Mahkemesine iptal başvurusu hangi şartlarda ve süre içinde yapılabilir?", [
				"Herhangi bir vatandaş kararın Resmî Gazete’de yayımından itibaren 60 gün içinde başvurabilir",
				"Meclis kararının alındığı tarihten itibaren 7 gün içinde, ilgili milletvekili veya bir diğer milletvekili, karar tarihinden başlayarak 7 gün içinde iptal istemiyle Anayasa Mahkemesine başvurabilir",
				"Cumhurbaşkanı kararın Resmî Gazete’de yayımından sonra 10 gün içinde doğrudan iptal davası açabilir",
				"Yargıtay Cumhuriyet Başsavcısı kararın kesinleşmesinden itibaren 30 gün içinde başvurabilir",
				"İptal davası açılamaz; TBMM kararları yargı denetimi dışındadır"
			], 1, "Anayasa m.85 gereğince dokunulmazlığın kaldırılması veya üyeliğin düşmesi kararına karşı, ilgili milletvekili veya bir diğer milletvekili, karar tarihinden başlayarak yedi (7) gün içinde Anayasa Mahkemesine iptal başvurusunda bulunabilir; AYM 15 gün içinde karar verir.", "2709 s. Anayasa m. 85"),
			q2709(21, 5, "Orta", "1982 Anayasası m.84 uyarınca milletvekilliğinin \"kendiliğinden düşmesi\" hangi durumda gerçekleşir?", [
				"Kesin hüküm giyme veya kısıtlanma halinin Meclise bildirilmesi",
				"Meclis çalışmalarına özürsüz veya izinsiz olarak bir ay içinde toplam beş birleşim günü katılmama",
				"Bakan veya Cumhurbaşkanı yardımcısı olarak atanma",
				"Partisinden istifa etme",
				"Milletvekilinin yerel seçimlerde belediye başkanlığına aday olması"
			], 2, "Anayasa m.106/4 ve m.84 gereğince Cumhurbaşkanı yardımcısı veya bakan olarak atanan milletvekillerinin TBMM üyeliği kendiliğinden sona erer. Kesin hüküm giyme veya kısıtlanmada kararın Genel Kurula bildirilmesiyle üyelik düşer; devamsızlık ve bağdaşmazlıkta ısrarda ise TBMM kararı aranır.", "2709 s. Anayasa m. 84, 106"),
			q2709(21, 6, "İleri", "1982 Anayasası m.82’ye göre milletvekillerinin TBMM üyeliği ile bağdaşmayan resmi görev ve hizmetler arasında aşağıdakilerden hangisi yer almaz?", [
				"Devlet dairelerinde ve kamu iktisadi teşebbüslerinde memur olarak görev yapmak",
				"Sermayesinin yarısından fazlası devlete ait olan banka ve ortaklıklarda görev almak",
				"Türk Parasının Kıymetini Koruma Hakkında Karar kapsamındaki bankaların yönetim kurullarında ücretsiz danışmanlık yapmak",
				"Merkezi yönetim bütçesinden ödenek alan kamu tüzel kişiliğine haiz meslek kuruluşlarında yönetimde yer almak",
				"Uluslararası kuruluşlarda resmi temsilci statüsü taşımak"
			], 2, "Anayasa m.82 uyarınca milletvekilleri, devlet daireleri, KİT’ler ve devlet ortaklıklarında görev alamazlar; milletvekilliği ile bağdaşmayan iş ve görevler kanunla düzenlenir ve istisna tanınamaz.", "2709 s. Anayasa m. 82"),
			q2709(21, 7, "Orta", "1982 Anayasası m.94 uyarınca TBMM Başkanlık Divanı seçimi ve meclis başkanının siyasi parti ilişkisiyle ilgili aşağıdakilerden hangisi doğrudur?", [
				"TBMM Başkanı seçilen kişinin partisiyle ilişiği kesilir ve oy hakkı da tamamen ortadan kalkar",
				"TBMM Başkanı partisi ile ilişiğini kesmez; ancak Başkan veya oturumu yöneten Başkanvekili, oturumlarda oy kullanamaz, müzakerelere katılamaz",
				"TBMM Başkanı sadece oylamalarda iki oy hakkına (başkanlık oyu) sahiptir",
				"Başkanlık Divanı üyeleri iki yasama dönemi için seçilir",
				"Meclis başkanı bakanlar kurulu toplantılarına başkanlık edebilir"
			], 1, "Anayasa m.94/son fıkrasına göre TBMM Başkanı veya oturumu yöneten Başkanvekili, üyesi bulunduğu siyasi partiden veya parti grubundan ayrılamaz; ancak Meclis tartışmalarına ve oylamalara katılamaz.", "2709 s. Anayasa m. 94"),
			q2709(21, 8, "Temel", "1982 Anayasası m.95 uyarınca TBMM’nin çalışmalarını, başkanlık divanının oluşumunu, komisyonları ve disiplin işlerini düzenleyen temel metin aşağıdakilerden hangisidir?", [
				"Türkiye Cumhuriyeti Hükümet Yönetmeliği",
				"TBMM İçtüzüğü",
				"Devlet Memurları Kanunu",
				"Milletvekilleri Çalışma Usul Esasları Kararnamesi",
				"Anayasa Mahkemesi İçtüzüğü"
			], 1, "Anayasa m.95 gereğince TBMM çalışmalarını kendi yaptığı \"İçtüzük\" hükümlerine göre yürütür; İçtüzük hükümleri Anayasa’ya uygun olmak zorundadır.", "2709 s. Anayasa m. 95"),
			q2709(21, 9, "İleri", "1982 Anayasası m.96 uyarınca TBMM’nin toplanma ve karar yeter sayısı (üye tam sayısının en az üçte biri ile toplanma ve katılanların salt çoğunluğu ile karar alma kuralı) bakımından aşağıdakilerden hangisi doğrudur?", [
				"Meclis üye tam sayısının en az dörtte biriyle toplanır ve hiçbir karar üye tam sayısının salt çoğunluğundan az olamaz",
				"Meclis, yapacağı seçimler dahil üye tam sayısının en az üçte biriyle (200 milletvekili) toplanır; kararlar katılanların salt çoğunluğuyla alınır ancak bu sayı hiçbir şekilde üye tam sayısının beşte birinden (120) az olamaz",
				"Meclis, üye tam sayısının en az üçte biri (200) ile toplanır; kararlar katılanların salt çoğunluğuyla alınır ancak karar yeter sayısı hiçbir şekilde üye tam sayısının dörtte birinin bir fazlasından (151) az olamaz",
				"Meclis salt çoğunlukla toplanır, oy birliğiyle karar alır",
				"Toplantı yeter sayısı 110, karar yeter sayısı 55’tir"
			], 2, "Anayasa m.96 uyarınca TBMM, üye tam sayısının en az üçte biri (200) ile toplanır; kararlar katılanların salt çoğunluğuyla alınır, ancak karar yeter sayısı hiçbir şekilde üye tam sayısının dörtte birinin bir fazlasından (600/4 + 1 = 151 milletvekilinden) az olamaz.", "2709 s. Anayasa m. 96"),
			q2709(21, 10, "Orta", "1982 Anayasası m.88 gereğince kanun teklif etmeye yetkili olan merci aşağıdakilerden hangisidir?", [
				"Cumhurbaşkanı ve milletvekilleri",
				"Yalnızca milletvekilleri",
				"Cumhurbaşkanı, bakanlar ve milletvekilleri",
				"TBMM Başkanı ve milletvekilleri",
				"Milletvekilleri ve bakanlık müsteşarları"
			], 1, "1982 Anayasası m.88 uyarınca kanun teklif etme yetkisi yalnızca \"milletvekillerine\" aittir (Cumhurbaşkanının kanun teklif etme yetkisi 2017 Anayasa değişikliğiyle mülga/kaldırılmıştır).", "2709 s. Anayasa m. 88"),
			q2709(21, 11, "İleri", "1982 Anayasası m.89 uyarınca Cumhurbaşkanının bir kanunu tekrar görüşülmek üzere TBMM’sine geri göndermesi (veto yetkisi) ve Meclisin bu kanunu aynen kabul etmesi durumunda aranan karar yeter sayısı nedir?", [
				"Üye tam sayısının salt çoğunluğu (301)",
				"Üye tam sayısının tamamı (600)",
				"Toplantıya katılanların salt çoğunluğu",
				"Üye tam sayısının beşte üçü (360)",
				"Üye tam sayısının üçte ikisi (400)"
			], 0, "Anayasa m.89 gereğince Cumhurbaşkanının bir kez daha görüşülmek üzere Meclise iade ettiği kanunu TBMM üye tam sayısının salt çoğunluğu (301 milletvekili) ile aynen kabul ederse Cumhurbaşkanı o kanunu yayımlamak zorundadır.", "2709 s. Anayasa m. 89"),
			q2709(21, 12, "Orta", "1982 Anayasası m.91 ve m.93 bağlamında TBMM’nin tatilde veya tatile ara vermesinde doğrudan toplanma usulü (olağanüstü toplantı) kimin çağrısıyla yapılır?", [
				"Yalnızca Cumhurbaşkanının kararıyla",
				"TBMM Başkanının doğrudan çağrısıyla veya üyelerin beşte birinin yazılı istemiyle",
				"Anayasa Mahkemesi Başkanının yazılı talebiyle",
				"İçişleri Bakanının önerisi ve Cumhurbaşkanı kararıyla",
				"Siyasi parti gruplarının ortak mutabakatıyla"
			], 1, "Anayasa m.93 uyarınca TBMM, doğrudan doğruya veya tatilde iken TBMM Başkanınca veya üyelerin beşte birinin yazılı istemiyle olağanüstü toplantıya çağrılır.", "2709 s. Anayasa m. 93"),
			q2709(21, 13, "Orta", "1982 Anayasası m.87’ye göre TBMM’nin görev ve yetkileri arasında aşağıdakilerden hangisi yer almaz?", [
				"Kanun koymak, değiştirmek ve kaldırmak",
				"Bütçe ve kesinhesap kanun tekliflerini görüşmek ve kabul etmek",
				"Milletlerarası antlaşmaların onaylanmasını uygun bulmak",
				"Devlet sırrı niteliğindeki konularda Cumhurbaşkanlığı kararnamesi çıkarmak",
				"Genel ve özel af ilanına karar vermek (üye tam sayısının beşte üçüyle)"
			], 3, "Anayasa m.87 uyarınca Cumhurbaşkanlığı kararnamesi çıkarma yetkisi yasama organına (TBMM’ye) değil, yürütme organına (Cumhurbaşkanına) aittir. Diğer seçenekler TBMM’nin asli görevleridir.", "2709 s. Anayasa m. 87"),
			q2709(21, 14, "İleri", "1982 Anayasası m.84’e göre milletvekilliğinin düşürülmesi kararlarına karşı (özürsüz devamsızlık veya bağdaşmazlık hallerinde) yargı denetimi nasıl düzenlenmiştir?", [
				"Kararın Resmî Gazete’de yayımından itibaren 30 gün içinde Danıştaya iptal davası açılabilir",
				"Herhangi bir denetim yoktur, TBMM kararları kesindir",
				"Kararın alındığı tarihten itibaren 7 gün içinde Anayasa Mahkemesine iptal başvurusu yapılabilir",
				"Yargıtay Ceza Genel Kuruluna itiraz edilebilir",
				"Ancak Cumhurbaşkanınca veto edilebilir"
			], 2, "Anayasa m.85 uyarınca üyeliğin düşmesi veya dokunulmazlığın kaldırılması kararlarına karşı milletvekili veya bir diğer milletvekili, karar tarihinden itibaren 7 gün içinde Anayasa Mahkemesine iptal başvurusu yapabilir.", "2709 s. Anayasa m. 85"),
			q2709(21, 15, "Orta", "1982 Anayasası m.80’e göre Türkiye Büyük Millet Meclisi üyeleri hangi sıfatla hareket ederler?", [
				"Yalnızca kendilerini seçen seçim çevresinin ve partililerin temsilcisi sıfatıyla",
				"Bütün milletin temsilcisi sıfatıyla",
				"Meclis grubunun talimatlarına bağlı vekili sıfatıyla",
				"İl genel meclisi ve mahalli idareler birliği temsilcisi sıfatıyla",
				"Sadece oy veren seçmenlerin vekili sıfatıyla"
			], 1, "Anayasa m.80 uyarınca TBMM üyeleri, seçildikleri bölgeyi veya kendilerini seçenleri değil, \"bütün milleti\" temsil ederler.", "2709 s. Anayasa m. 80"),
			q2709(21, 16, "Temel", "1982 Anayasası m.78 gereğince TBMM seçimlerinin ne sebeple ve ne kadar süreyle geriye bırakılması (ertelenmesi) mümkündür?", [
				"Ekonomik kriz veya doğal afet durumunda en çok 1 yıl",
				"Savaş sebebiyle yeni seçimlerin yapılmasına imkân görülmemesi durumunda, TBMM tarafından en çok bir yıl geriye bırakılabilir",
				"Cumhurbaşkanının kararıyla olağanüstü hal ilan edildiğinde 2 yıl",
				"Yüksek Seçim Kurulunun salt çoğunluk kararıyla 6 ay",
				"Hiçbir sebeple ve hiçbir surette seçimler ertelenemez"
			], 1, "Anayasa m.78 uyarınca savaş sebebiyle yeni seçimlerin yapılmasına imkân görülmemesi halinde, TBMM seçimleri bir yıl geriye bırakabilir; savaş hali devam etmemesi durumunda bu işlem tekrarlanabilir.", "2709 s. Anayasa m. 78"),
			q2709(21, 17, "Orta", "1982 Anayasası m.79 uyarınca seçimlerin yargısal yönetimi ve denetimi hangi yüksek kurul tarafından yürütülür?", [
				"Danıştay Başkanlığı",
				"Yüksek Seçim Kurulu (YSK)",
				"Anayasa Mahkemesi",
				"Yargıtay Birinci Başkanlık Kurulu",
				"Sayıştay Genel Kurulu"
			], 1, "Anayasa m.79 gereğince seçimler, yargı organlarının genel yönetim ve denetimi altında yürütülür; bu amaçla Yüksek Seçim Kurulu (YSK) kurulmuştur. YSK kararlarına karşı başka bir merciye başvurulamaz.", "2709 s. Anayasa m. 79"),
			q2709(21, 18, "İleri", "1982 Anayasası m.86 gereğince milletvekillerinin ödenek, yolluk ve emeklilik hakları ile ilgili anayasal ilke aşağıdakilerden hangisidir?", [
				"Ödenek ve yollukların en yüksek devlet memurunun yıllık brüt tutarını aşamayacağı esası",
				"Ödenek ve yollukların TBMM başkanınca her yıl bütçe kanunundan bağımsız olarak belirlenmesi",
				"Milletvekili maaşlarının asgari ücretin net tutarının on katı olarak sabitlenmesi",
				"Ödeneklerin bakanlar kurulu kararnamesiyle artırılması",
				"Milletvekillerinin emeklilik haklarının 10 yıllık prim şartına bağlanması"
			], 0, "Anayasa m.86 uyarınca milletvekillerine ödenecek ödenek, yolluk ve emeklilik işlemlerinde en yüksek devlet memurunun (Cumhurbaşkanlığı İdari İşler Başkanı) yıllık brüt tutarı esas alınır; bu miktarı aşamaz.", "2709 s. Anayasa m. 86"),
			q2709(21, 19, "Orta", "1982 Anayasası m.77 uyarınca TBMM ve Cumhurbaşkanlığı seçimleri kaç yılda bir aynı günde yapılır?", [
				"4 yılda bir",
				"5 yılda bir",
				"6 yılda bir",
				"7 yılda bir",
				"3 yılda bir"
			], 1, "Anayasa m.77 uyarınca TBMM ve Cumhurbaşkanlığı seçimleri 5 yılda bir aynı günde yapılır.", "2709 s. Anayasa m. 77"),
			q2709(21, 20, "İleri", "1982 Anayasası m.84/4 hükmüne göre milletvekilliğinin \"kesin hüküm giyme veya kısıtlanma\" nedeniyle düşmesi hangi usule tabidir?", [
				"Mahkeme kararının Meclis Başkanlığına bildirilmesi üzerine TBMM Genel Kurulunda okunmasıyla kesinleşir ve düşer",
				"Doğrudan Yargıtay kararıyla kendiliğinden düşer",
				"Anayasa Mahkemesi kararı olmadan düşürülemez",
				"Cumhurbaşkanı onayı ile yürürlüğe girer",
				"Seçim bölgesindeki seçmenlerin referandum kararıyla düşer"
			], 0, "Anayasa m.84/4 gereğince milletvekilinin kesin hüküm giymesi veya kısıtlanması halinde, bu durumun Meclis Başkanlığına bildirilmesi üzerine Genel Kurulda okunmasıyla milletvekilliği düşer.", "2709 s. Anayasa m. 84/4")
		]
	},
	{
		id: "anayasa-2709-test-22",
		testNumber: 22,
		title: "Test 22 · Yürütme Yetkisi, Cumhurbaşkanlığı Kararnameleri ve Normlar Hiyerarşisi",
		articleRange: "2709 s. Anayasa m. 104, 116, 119, 123–128",
		focusSummary: "Cumhurbaşkanının Yürütme Yetkisi ve Görevleri, Olağan ve Olağanüstü Hal Cumhurbaşkanlığı Kararnameleri (OHAL CBK), Kanunlar ile CBK’ler Arasındaki İlişki, İdarenin Kuruluş Esasları.",
		durationMinutes: 25,
		questions: [
			q2709(22, 1, "Temel", "1982 Anayasası m.104 uyarınca \"Yürütme yetkisi ve görevi\" kime aittir?", [
				"TBMM Başkanlığına",
				"Cumhurbaşkanına",
				"Kabine ve Başbakana",
				"Danıştay Başkanlar Kuruluna",
				"Milli Güvenlik Kuruluna"
			], 1, "2017 Anayasa değişikliği ile yürütme yetkisi ve görevi doğrudan Cumhurbaşkanına verilmiştir (Başbakanlık makamı kaldırılmıştır).", "2709 s. Anayasa m. 104"),
			q2709(22, 2, "İleri", "1982 Anayasası m.104 gereğince Cumhurbaşkanının çıkardığı Olağan Cumhurbaşkanlığı Kararnameleri (CBK) ile kanunlar arasındaki normlar hiyerarşisi ve konu sınırlaması bakımından aşağıdakilerden hangisi yanlıştır?", [
				"Anayasa’nın ikinci kısmının birinci ve ikinci bölümlerinde yer alan temel haklar, kişi hakları ve ödevleri ile siyasi haklar ve ödevler kararnameyle düzenlenemez",
				"Kanunda açıkça düzenlenen konularda kararname çıkarılamaz",
				"Kanunlarda açıkça yetki verilmesi şartıyla, olağan CBK ile her türlü ekonomik ve sosyal hak sınırlaması getirilebilir",
				"Anayasa’da münhasıran kanunla düzenlenmesi öngörülen konular kararname ile düzenlenemez",
				"Kanun ile kararname arasında bir çelişki olması halinde kanun hükümleri uygulanır (Kanun üstünlüğü ilkesi)"
			], 2, "Anayasa m.104 gereğince olağan CBK’ler ile temel haklar, kişi hakları/ödevleri ve siyasi haklar düzenlenemez; ayrıca kanunda açıkça düzenlenen konularda kararname çıkarılamaz. Kanuni yetkiyle dahi temel hakların sınırlandırılması CBK ile yapılamaz.", "2709 s. Anayasa m. 104"),
			q2709(22, 3, "İleri", "1982 Anayasası m.119 uyarınca ilan edilen Olağanüstü Hal (OHAL) döneminde çıkarılan OHAL Cumhurbaşkanlığı Kararnameleri hakkında aşağıdakilerden hangisi doğrudur?", [
				"Anayasa m.15’teki savaş hali dahil çekirdek haklara dokunabilir",
				"OHAL ilanını gerektiren sebeplerin ortadan kalkmasına yönelik tedbirler getirilebilir ve bu kararnameler Resmî Gazete’de yayımlanır, aynı gün TBMM onayına sunulur",
				"TBMM onayına sunulmayan OHAL kararnameleri yürürlükten kalkmaz, Cumhurbaşkanınca uzatılabilir",
				"Anayasa Mahkemesi OHAL kararnamelerinin anayasaya uygunluğunu her şartta denetleyebilir",
				"OHAL kararnameleri kanun hükmündedir ve kanunları her konuda değiştirebilir"
			], 1, "Anayasa m.119 uyarınca OHAL döneminde çıkarılan CBK’ler olağanüstü halin gerekli kıldığı konularda düzenleme yapar, Resmî Gazete’de yayımlanır ve aynı gün TBMM onayına sunulur; m.148/1 uyarınca bunların şekil ve esas bakımından Anayasaya aykırılığı iddiasıyla Anayasa Mahkemesinde dava açılamaz.", "2709 s. Anayasa m. 119, 148"),
			q2709(22, 4, "Orta", "1982 Anayasası m.116 uyarınca Cumhurbaşkanının \"Seçimlerin Yenilenmesine\" karar vermesi durumunda hangi hukuki sonuç doğar?", [
				"Sadece Cumhurbaşkanının görev süresi sıfırlanır, milletvekilleri görevine devam eder",
				"Hem Cumhurbaşkanlığı hem de TBMM genel seçimleri birlikte yenilenir",
				"Seçim kararı alındıktan sonra mevcut meclis üyelerinin dokunulmazlıkları kalkar",
				"Yalnızca yeni parlamento seçilir, Cumhurbaşkanı görevine devam eder",
				"Seçim kararı Anayasa Mahkemesinin onayından sonra kesinleşir"
			], 1, "Anayasa m.116 uyarınca Cumhurbaşkanının seçimlerin yenilenmesine karar vermesi halinde, TBMM genel seçimi ile Cumhurbaşkanlığı seçimi birlikte yapılır.", "2709 s. Anayasa m. 116"),
			q2709(22, 5, "Orta", "1982 Anayasası m.106 uyarınca Cumhurbaşkanı yardımcıları ve bakanların atanması, cezai sorumluluğu ve meclis ilişkisi bakımından aşağıdakilerden hangisi yanlıştır?", [
				"Cumhurbaşkanı yardımcıları ve bakanlar Cumhurbaşkanınca atanır ve görevden alınır",
				"Milletvekili seçilme yeterliliğine sahip olanlar arasından atanabilirler ve atandıklarında milletvekillikleri düşer",
				"TBMM üyeleri arasından bakan atanması durumunda milletvekillikleri devam eder",
				"TBMM’de andiçerek göreve başlarlar",
				"Meclis tarafından haklarında meclis soruşturması açılabilir"
			], 2, "Anayasa m.106 uyarınca Türkiye Büyük Millet Meclisi üyeleri arasından bir bakan atanması durumunda, o kişinin milletvekilliği sıfatı sona erer (düşer).", "2709 s. Anayasa m. 106"),
			q2709(22, 6, "İleri", "1982 Anayasası m.105 uyarınca Cumhurbaşkanı hakkında bir suç iddiasıyla \"Meclis Soruşturması\" açılması süreci hangi çoğunluklarla gerçekleşir?", [
				"Üye tam sayısının salt çoğunluğu ile önerge verilir, beşte üçü ile soruşturma açılır, üçte ikisi ile Yüce Divana sevk edilir",
				"Üye tam sayısının salt çoğunluğu ile önerge verilir, üçte ikisi ile karar alınır",
				"Üye tam sayısının üçte biri ile önerge, salt çoğunlukla soruşturma açılır",
				"Yalnızca TBMM Başkanının onayı ve Anayasa Mahkemesi izniyle soruşturma başlatılabilir",
				"Üye tam sayısının beşte dördü gereklidir"
			], 0, "Anayasa m.105 gereğince Cumhurbaşkanı hakkında üye tam sayısının salt çoğunluğunun (301) vereceği önergeyle soruşturma istenebilir; meclis üye tam sayısının beşte üçünün (360) gizli oyuyla soruşturma açılmasına karar verilebilir; üye tam sayısının üçte ikisinin (400) gizli oyuyla Yüce Divana sevk kararı alınır.", "2709 s. Anayasa m. 105"),
			q2709(22, 7, "Temel", "1982 Anayasası m.123 uyarınca \"İdarenin Kuruluşu ve Merkezden Yönetim / Yerinden Yönetim\" ilkesi hangi esasa dayanır?", [
				"İdare, kuruluş ve görevleriyle bir bütündür ve kanunla düzenlenir",
				"İdare yalnızca valilerin kararlarıyla kurulur ve merkezi teşkilata bağlıdır",
				"Mahalli idareler kanunsuz olarak kendi aralarında şirket kurabilirler",
				"Kamu tüzel kişiliği ancak cumhurbaşkanlığı kararnamesiyle oluşturulabilir",
				"Merkezi idare başkent teşkilatından ibarettir"
			], 0, "Anayasa m.123 uyarınca idare, kuruluş ve görevleriyle bir bütündür ve kanunla düzenlenir. Kamu tüzel kişiliği ancak kanunla veya kanunun açık verdiği yetkiyle kurulur.", "2709 s. Anayasa m. 123"),
			q2709(22, 8, "Orta", "1982 Anayasası m.124 uyarınca Cumhurbaşkanı, bakanlıklar ve kamu tüzel kişileri kendi görev alanlarını ilgilendiren kanunların ve cumhurbaşkanlığı kararnamelerinin uygulanmasını sağlamak üzere ve bunlara aykırı olmamak şartıyla ne çıkarabilirler?", [
				"Kanun Hükmünde Kararname",
				"Yönetmelik",
				"Genel Tebliğ Talimatı",
				"Valilik Tebliği",
				"İçtüzük Kararı"
			], 1, "Anayasa m.124 gereğince Cumhurbaşkanı, bakanlıklar ve kamu tüzel kişileri, kanunların ve CBK’lerin uygulanmasını sağlamak ve bunlara aykırı olmamak şartıyla yönetmelik çıkarabilirler.", "2709 s. Anayasa m. 124"),
			q2709(22, 9, "İleri", "Hangi yönetmeliklerin çıkarılmasında Resmî Gazete’de yayımlanma zorunluluğu Anayasa m.124 gereğince öngörülmüştür?", [
				"Yalnızca başbakanlık yönetmeliklerinin",
				"Ülke genelini ilgilendiren yönetmeliklerin",
				"Hangi yönetmeliklerin Resmî Gazete’de yayımlanacağı kanunla belirtilir",
				"Yalnızca kamu kurumu niteliğindeki meslek kuruluşlarının yönetmeliklerinin",
				"Sadece mahalli idarelerin çıkardığı yönetmeliklerin"
			], 2, "Anayasa m.124 son fıkrasına göre hangi yönetmeliklerin Resmî Gazete’de yayımlanacağı kanunla belirtilir.", "2709 s. Anayasa m. 124"),
			q2709(22, 10, "Orta", "1982 Anayasası m.128 uyarınca kamu hizmetlerinin memurlar ve diğer kamu görevlileri eliyle yürütülmesi ve bunların atanma, hak ve ödevleri neyle düzenlenir?", [
				"Cumhurbaşkanlığı kararnamesiyle",
				"Kanunla",
				"Toplu iş sözleşmesiyle",
				"Bakanlar kurulu yönetmeliğiyle",
				"Devlet Personel Başkanlığı tebliğiyle"
			], 1, "Anayasa m.128 uyarınca memurların ve diğer kamu görevlilerinin nitelikleri, atanmaları, hak ve ödevleri, aylık ve ödenekleri ile diğer özlük işleri \"kanunla\" düzenlenir.", "2709 s. Anayasa m. 128"),
			q2709(22, 11, "İleri", "1982 Anayasası m.127 kapsamında Mahalli İdareler (İl Özel İdaresi, Belediye ve Köy) ile ilgili aşağıdakilerden hangisi yanlıştır?", [
				"Mahalli idarelerin karar organları seçmenler tarafından seçilerek oluşturulur",
				"Mahalli idarelerin seçimleri 5 yılda bir yapılır",
				"Mahalli idarelerin görevleri ile yetkileri ve merkezi idare ile ilişkileri kanunla düzenlenir",
				"Merkezi idare, mahalli idareler üzerinde idari vesayet yetkisine sahiptir",
				"Mahalli idarelerin seçilmiş organlarının organlık sıfatını kaybetmeleri kesin mahkeme kararı olmaksızın İçişleri Bakanının kesin kararıyla kalıcı olarak düşer"
			], 4, "Anayasa m.127/son fıkrasına göre mahalli idarelerin seçilmiş organlarının organlık sıfatını kaybetmeleri, konusundaki kesin karar ancak yargı merciinin kararıyla olur.", "2709 s. Anayasa m. 127"),
			q2709(22, 12, "Orta", "1982 Anayasası m.135 kapsamında \"Kamu Kurumu Niteliğindeki Meslek Kuruluşları\" ile ilgili aşağıdakilerden hangisi doğrudur?", [
				"Bu kuruluşlar siyasi partiler gibi seçim yoluyla kurulur ve her türlü siyasi faaliyette bulunabilirler",
				"Bu kuruluşlar ve üst kuruluşları, kanunla kurulan ve organları kendi üyeleri tarafından kanunda gösterilen usullerle yargı gözetimi altında seçilen kamu tüzel kişileridir",
				"Kuruluşların organ seçimleri idari vesayete tabi olmayıp tamamen bakanlıkça denetlenir",
				"Bu kuruluşların üyeliği isteğe bağlıdır, meslek icrası için zorunlu üyelik kuralı Anayasa’ya aykırıdır",
				"Bu kuruluşlar bütçe kanunuyla doğrudan mali yıl sonu ödenek alırlar"
			], 1, "Anayasa m.135 uyarınca kamu kurumu niteliğindeki meslek kuruluşları kanunla kurulur, kamu tüzel kişiliğine haizdirler ve organları yargı gözetimi altında üyelerince seçilir. Amaçları dışında siyasi faaliyette bulunamazlar.", "2709 s. Anayasa m. 135"),
			q2709(22, 13, "İleri", "Normlar hiyerarşisi teorisi ve 1982 Anayasası m.90/son gereğince usulüne göre yürürlüğe konulmuş Milletlerarası Andlaşmaların Türk hukuku içerisindeki konumu nedir?", [
				"Kanunlardan üstündür, kanun hükmündedir ve bunlara karşı Anayasa Mahkemesine iptal davası açılamaz",
				"Usulüne göre yürürlüğe konulmuş milletlerarası andlaşmalar kanun hükmündedir; bunlar hakkında Anayasaya aykırılık iddiası ile Anayasa Mahkemesine başvurulamaz",
				"Temel hak ve özgürlüklere ilişkin milletlerarası andlaşmalar ile kanunların aynı konuda farklı hüküm içermesi nedeniyle çıkabilecek uyuşmazlıklarda milletlerarası andlaşma hükümleri esas alınır",
				"Cumhurbaşkanlığı kararnamesi ile aynı hiyerarşik basamaktadır",
				"Yönetmeliklerle aynı seviyededir"
			], 2, "Anayasa m.90/son fıkrasına göre usulüne göre yürürlüğe konulmuş milletlerarası andlaşmalar kanun hükmündedir. Ancak temel hak ve özgürlüklere ilişkin milletlerarası andlaşmalarla kanunların aynı konuda farklı hüküm içermesi nedeniyle çıkabilecek uyuşmazlıklarda milletlerarası andlaşma hükümleri esas alınır.", "2709 s. Anayasa m. 90/son"),
			q2709(22, 14, "Orta", "1982 Anayasası m.130 kapsamında Yükseköğretim Kurulu (YÖK) ve Üniversiteler ile ilgili aşağıdakilerden hangisi yanlıştır?", [
				"Üniversiteler kendi inisiyatifleriyle bilimsel özerkliğe ve kamu tüzel kişiliğine haizdirler",
				"Yükseköğretim kurumları kanunla kurulur",
				"Üniversite rektörleri Cumhurbaşkanınca atanır",
				"YÖK, üniversitelerin özerkliğini tamamen ortadan kaldıran ve doğrudan bakanlığa bağlayan bir merkezi idare birimidir",
				"Üniversitelerde öğretim elemanları görevlerini serbestçe yapabilirler"
			], 3, "YÖK, üniversitelerin özerkliğini ve kamu tüzel kişiliğini ortadan kaldıran bir birim değil; Anayasa m.130–131 gereğince yükseköğretim sistemini planlamak ve koordine etmek üzere kurulmuş anayasal bir üst kuruldur.", "2709 s. Anayasa m. 130, 131"),
			q2709(22, 15, "Orta", "1982 Anayasası m.129 uyarınca memurlar ve diğer kamu görevlilerinin disiplin soruşturmalarında hangi güvence anayasal olarak zorunludur?", [
				"Savunma hakkı tanınmadıkça disiplin cezası verilemez",
				"Disiplin cezalarına karşı idari yargı yolu kapatılamaz kuralı",
				"Disiplin soruşturmalarının mutlaka başbakanlıkça yürütülmesi",
				"Savunma hakkı tanınması ve disiplin kararlarına karşı yargı yolunun açık olması",
				"Memuriyetten çıkarma cezalarında Cumhurbaşkanı onayı"
			], 0, "Anayasa m.129/2 uyarınca memurlar ve diğer kamu görevlilerine savunma hakkı tanınmadıkça disiplin cezası verilemez.", "2709 s. Anayasa m. 129"),
			q2709(22, 16, "İleri", "1982 Anayasası m.118 uyarınca Milli Güvenlik Kurulu (MGK) yapısı ve tavsiye kararlarının hukuki niteliği nedir?", [
				"MGK kararları hükümet için bağlayıcıdır ve doğrudan kanun hükmü taşır",
				"MGK, Cumhurbaşkanının başkanlığında toplanır; devletin milli güvenlik siyaseti hakkında tavsiye kararları alır ve Cumhurbaşkanınca değerlendirilir",
				"MGK kararları TBMM tarafından onaylanmadıkça yürürlüğe giremez",
				"MGK bir yüksek mahkeme statüsündedir ve askeri kararları onaylar",
				"MGK başbakan ve genelkurmay başkanından oluşur"
			], 1, "Anayasa m.118 uyarınca Millî Güvenlik Kurulu, devletin millî güvenlik siyasetinin tayini, tespiti ve uygulanması ile ilgili alacağı kararları tavsiye niteliğinde Cumhurbaşkanlığına sunar.", "2709 s. Anayasa m. 118"),
			q2709(22, 17, "Orta", "1982 Anayasası m.126 gereğince Türkiye, merkezî idare kuruluşu bakımından coğrafi durumuna, ekonomik şartlarına ve kamu hizmetlerinin gereklerine göre neye ayrılır?", [
				"Bölgelere, ilçelere ve köylere",
				"İllere, iller diğer kademelere (ilçeler, bucaklar)",
				"Valiliklere ve kaymakamlıklara",
				"Bölge valiliklerine ve metropoliten alanlara",
				"Mahalli birliklere ve illere"
			], 1, "Anayasa m.126 gereğince Türkiye, merkezi idare kuruluşu bakımından, illere; iller de diğer kademeli bölümlere ayrılır.", "2709 s. Anayasa m. 126"),
			q2709(22, 18, "İleri", "1982 Anayasası m.125 uyarınca idarenin her türlü eylem ve işlemlerine karşı yargı yolunun açık olduğu ilkesinin anayasal istisnaları arasında aşağıdakilerden hangisi yer alır?", [
				"Yüksek Askerî Şûranın terfi işlemleri ile kadrosuzluk nedeniyle emekliye ayırma kararları",
				"Valilerin çıkardığı il genel yönetmelikleri",
				"Belediye encümeninin verdiği idari para cezaları",
				"Disiplin soruşturmaları sonucu verilen uyarma cezaları",
				"Tapu ve kadastro genel müdürlüğü tescil işlemleri"
			], 0, "Anayasa m.125 uyarınca idarenin her türlü eylem ve işlemine karşı yargı yolu açıktır; ancak Yüksek Askerî Şûranın terfi işlemleri ile kadrosuzluk nedeniyle emekliye ayırma kararları yargı denetimi dışındadır (2017 değişikliği ile Cumhurbaşkanının tek başına yaptığı işlemler istisnası ise yürürlükten kaldırılmıştır).", "2709 s. Anayasa m. 125"),
			q2709(22, 19, "Orta", "1982 Anayasası m.104 gereğince Cumhurbaşkanının uluslararası andlaşmaları onaylaması ve yayımlaması hangi hukuki usulle gerçekleşir?", [
				"Cumhurbaşkanı kararnamesi ile",
				"Milletlerarası andlaşmaların onaylanması TBMM tarafından uygun bulunmasından sonra Cumhurbaşkanınca onaylanıp yayımlanır",
				"Bakanlar kurulu kararıyla",
				"Dışişleri bakanlığı tebliğiyle",
				"Danıştay görüşü alındıktan sonra resen"
			], 1, "Anayasa m.104 ve m.90 uyarınca milletlerarası andlaşmaların onaylanması TBMM’nin uygun bulma kanunu çıkarmasına bağlıdır; ardından Cumhurbaşkanı onaylar ve yayımlar.", "2709 s. Anayasa m. 104, 90"),
			q2709(22, 20, "İleri", "1982 Anayasası m.117 gereğince Başkomutanlık kime aittir ve Millî Savunmanın TBMM’ye karşı sorumluluğu kim tarafından temsil edilir?", [
				"Genelkurmay Başkanına",
				"Milli Savunma Bakanına",
				"Başkomutanlık Türkiye Büyük Millet Meclisinin manevi varlığından ayrılamaz; Cumhurbaşkanlığı tarafından temsil edilir. Milli Savunma Bakanı, Başkomutanlık görevlerinin yerine getirilmesinde TBMM’ye karşı sorumludur",
				"Milli Güvenlik Kurulu Genel Sekreterine",
				"Kuvvet komutanlıklarına müştereken"
			], 2, "Anayasa m.117 uyarınca Başkomutanlık Türkiye Büyük Millet Meclisinin manevi varlığından ayrılamaz ve Cumhurbaşkanı tarafından temsil edilir.", "2709 s. Anayasa m. 117")
		]
	},
	{
		id: "anayasa-2709-test-23",
		testNumber: 23,
		title: "Test 23 · Yargı Erki Genel İlkeleri, Hakimlik Teminatı ve HSK",
		articleRange: "2709 s. Anayasa m. 138–159",
		focusSummary: "Yargı Bağımsızlığı ve Hakimlik Teminatı, Duruşmaların Aleniyeti, Mahkemelerin Kuruluşu, Hâkimler ve Savcılar Kurulu (HSK) Yapısı, Üye Seçimi ve Disiplin Kararlarının Yargı Denetimi.",
		durationMinutes: 25,
		questions: [
			q2709(23, 1, "Temel", "1982 Anayasası m.138 uyarınca hâkimlerin görevlerinde bağımsızlığı ve tarafsızlığı ile ilgili aşağıdakilerden hangisi yanlıştır?", [
				"Hâkimler, görevlerinde bağımsızdır; Anayasaya, kanuna ve hukuka uygun olarak vicdani kanaatlerine göre hüküm verirler",
				"Hiçbir organ, makam, merci veya kişi, yargı yetkisinin kullanılmasında mahkemelere ve hâkimlere emir ve talimat veremez, genelge gönderemez",
				"Görülmekte olan bir dava hakkında Mecliste genel görüşme yapılamaz, soru sorulamaz, yargı yetkisinin kullanılmasıyla ilgili beyanda bulunulamaz",
				"Yasama ve yürütme organları ile idare, mahkeme kararlarına uymak zorundadır; bu organlar ve idare mahkeme kararlarını hiçbir suretle değiştiremez ve bunların yerine getirilmesini geciktiremez",
				"Adalet Bakanı, lüzum gördüğü hallerde görülmekte olan bir davanın hukuki yönü hakkında mahkeme başkanına tavsiye niteliğinde yazılı görüş bildirebilir"
			], 4, "Anayasa m.138 gereğince hiçbir organ, makam, merci veya kişi (Adalet Bakanı dahil) görülmekte olan davalar hakkında mahkemelere veya hâkimlere emir, talimat, genelge veya tavsiyede bulunamaz.", "2709 s. Anayasa m. 138"),
			q2709(23, 2, "Orta", "1982 Anayasası m.139 uyarınca Hâkimlik ve Savcılık Teminatı kapsamında aşağıdakilerden hangisi doğrudur?", [
				"Hâkim ve savcılar idari nitelikteki kararlarla kendi istekleri dışında emekliye sevk edilebilirler",
				"Hâkim ve savcılar azlolunamaz; kendileri istemedikçe Anayasada gösterilen yaştan önce emekliye ayrılamazlar; bir mahkemenin veya kadronun kaldırılması sebebiyle de olsa mahrum bırakılamazlar",
				"Adalet Bakanlığı gerek gördüğünde hâkimlerin görev yerini teminat aramaksızın süresiz değiştirebilir",
				"Hâkimlerin meslekten çıkarılmasına karar verme yetkisi doğrudan HSK İkinci Dairesine ait olup bu kararlara karşı idari yargı dahil her türlü kanun yolu kapalıdır",
				"65 yaşını dolduran hâkimlerin görev süresi HSK kararıyla 5 yıl daha uzatılabilir"
			], 1, "Anayasa m.139 uyarınca hâkimler ve savcılar azlolunamaz, kendileri istemedikçe kanunda gösterilen yaştan önce emekliye ayrılamaz; bir mahkemenin veya kadronun kaldırılması sebebi de olsa aylık, ödenek ve diğer özlük haklarından yoksun kılınamaz.", "2709 s. Anayasa m. 139"),
			q2709(23, 3, "İleri", "1982 Anayasası m.140 uyarınca Hâkimler ve Savcılar ile ilgili meslek içi güvenceler ve savcıların teminatı bakımından aşağıdakilerden hangisi doğrudur?", [
				"Hâkimler ve savcılar adli ve idari meslek olarak ikiye ayrılır; savcıların teminatı hâkimlerle tamamen aynıdır ve savcılar da azlolunamaz",
				"Hâkimler ve savcılar adli ve idari meslekten olurlar; meslek içi atama, nakil, yükselme ve soruşturmalarında özlük işleri mahkemelerin bağımsızlığı esasına göre HSK tarafından yürütülür; savcıların teminatı kanunla düzenlenir",
				"Cumhurbaşkanlığı kararnamesiyle hâkimlerin disiplin cezaları doğrudan verilebilir",
				"Savcılar adalet bakanına karşı idari yönden değil, doğrudan Anayasa Mahkemesine karşı sorumludurlar",
				"Hâkimler siyasi partilere üye olabilirler"
			], 1, "Anayasa m.140 uyarınca hâkimler ve savcılar adli ve idari yargı hâkim ve savcıları olarak görev yaparlar; özlük işleri HSK tarafından yürütülür. Savcıların görevleri ve teminatı kanunla düzenlenir.", "2709 s. Anayasa m. 140"),
			q2709(23, 4, "Temel", "1982 Anayasası m.141 uyarınca mahkemelerin duruşmaları ve kararları ile ilgili aşağıdakilerden hangisi yanlıştır?", [
				"Mahkemelerde duruşmalar herkese açıktır",
				"Duruşmaların bir kısmının veya tamamının gizli yapılmasına ancak genel ahlakın veya kamu güvenliğinin kesin olarak gerekli kıldığı hallerde mahkemece karar verilebilir",
				"Devlet güvenlik mahkemeleri gibi özel yetkili gizli mahkemeler anayasal olarak kurulabilir",
				"Mahkemeler bütün kararlarını gerekçeli olarak yazmak zorundadır",
				"Davaların en az giderle ve mümkün olan süratle sonuçlandırılması yargının görevidir"
			], 2, "Anayasa m.142 gereğince hakimlik ve savcılık teminatı dışında olağanüstü mercii (özel görevli gizli mahkeme/DGM vb.) kurulamaz.", "2709 s. Anayasa m. 141, 142"),
			q2709(23, 5, "İleri", "1982 Anayasası m.159’a göre Hâkimler ve Savcılar Kurulu (HSK) toplam kaç üyeden oluşur ve başkanlığı kim tarafından yürütülür?", [
				"9 üye — Yargıtay Birinci Başkanı başkandır",
				"11 üye — Adalet Bakanı doğal başkandır",
				"13 üye — Adalet Bakanı doğal başkan, Adalet Bakan Yardımcısı doğal üye olup, diğer üyeler Cumhurbaşkanı ve TBMM tarafından seçilir",
				"15 üye — Danıştay Başkanı başkandır",
				"7 üye — Anayasa Mahkemesi Başkanı başkandır"
			], 2, "Anayasa m.159 uyarınca HSK 13 üyeden oluşur ve 2 daire halinde çalışır. Adalet Bakanı Kurulun doğal başkanıdır; Adalet Bakan Yardımcısı da Kurulun doğal üyesidir.", "2709 s. Anayasa m. 159"),
			q2709(23, 6, "İleri", "1982 Anayasası m.159’a göre Hâkimler ve Savcılar Kurulunun (HSK) üyelerinin seçiminde TBMM ve Cumhurbaşkanının yetki dağılımı nasıldır?", [
				"Üyelerin tamamı doğrudan Cumhurbaşkanınca atanır",
				"4 üye Cumhurbaşkanınca, 7 üye TBMM tarafından seçilir (Adalet Bakanı ve Müsteşarı/Bakan Yardımcısı doğal üyedir)",
				"3 üye Cumhurbaşkanınca, 4 üye TBMM tarafından, kalanlar Yargıtay ve Danıştay genel kurullarınca seçilir",
				"Üyelerin tamamı Yargıtay ve Danıştay üyeleri arasından gizli oyla seçilir",
				"7 üye Cumhurbaşkanı, 6 üye TBMM tarafından seçilir"
			], 1, "Anayasa m.159 gereğince HSK’nin 13 üyesinden 4’ü Cumhurbaşkanınca; 3’ü Yargıtay, 1’i Danıştay üyeleri ve 3’ü hukuk fakültesi öğretim üyesi/avukatlar arasından olmak üzere toplam 7 üyesi TBMM tarafından seçilir; Adalet Bakanı Kurulun başkanı, Adalet Bakanlığı Müsteşarı (Bakan Yardımcısı) ise doğal üyesidir (1+1+4+7 = 13 üye).", "2709 s. Anayasa m. 159"),
			q2709(23, 7, "İleri", "1982 Anayasası m.159/son fıkrasına göre Hâkimler ve Savcılar Kurulunun meslekten çıkarma cezası dışındaki disiplin kararlarına karşı yargı denetimi nasıldır?", [
				"Hiçbir kararına karşı yargı yolu açılamaz, kararlar kesindir",
				"Kurulun meslekten çıkarma cezası dışındaki kararlarına karşı yargı mercilerine başvurulamaz (Yargı denetimi dışındadır)",
				"Danıştay İdari Dava Daireleri Kurulunda dava açılabilir",
				"Anayasa Mahkemesine bireysel başvuru yapılabilir ancak iptal davası açılamaz",
				"Yargıtay Ceza Genel Kurulunda temyiz edilebilir"
			], 1, "Anayasa m.159/son fıkrasına göre Hâkimler ve Savcılar Kurulunun meslekten çıkarma cezası dışındaki kararlarına karşı yargı mercilerine başvurulamaz.", "2709 s. Anayasa m. 159"),
			q2709(23, 8, "Orta", "1982 Anayasası m.142 uyarınca mahkemelerin kuruluşu, görev ve yetkileri, işleyişi ve yargılama usulleri hangi düzenleyici işlemle belirlenir?", [
				"Cumhurbaşkanlığı kararnamesiyle",
				"Kanunla",
				"HSK iç yönetmeliğiyle",
				"Yargıtay içtihadı birleştirme kararıyla",
				"Adalet bakanlığı tebliğiyle"
			], 1, "Anayasa m.142 uyarınca mahkemelerin kuruluşu, görev ve yetkileri, işleyişi ve yargılama usulleri ancak \"kanunla\" düzenlenir.", "2709 s. Anayasa m. 142"),
			q2709(23, 9, "Temel", "1982 Anayasası m.143 uyarınca kurulan \"Askeri Yargı\" (Askeri Yargıtay, Ask. Yüksek İdare Mahkemesi) organlarının anayasal durumu 2017 değişikliğiyle nedir?", [
				"Yetkileri genişletilerek doğrudan Anayasa Mahkemesine bağlanmıştır",
				"Askeri yargı tamamen kaldırılmış olup disiplin mahkemeleri hariç askeri yüksek mahkemeler anayasadan çıkarılmıştır",
				"Savaş halinde görev yapmak üzere yeniden yapılandırılmıştır",
				"Yargıtay bünyesinde daire olarak birleştirilmiştir",
				"Hiçbir değişiklik yapılmamış, statüleri korunmuştur"
			], 1, "2017 Anayasa değişikliği ile Askeri Yargıtay ve Askeri Yüksek İdare Mahkemesi (AYİM) kaldırılmış, askeri yargı birliği sağlanmıştır (Disiplin mahkemeleri hariç askeri mahkeme kurulamaz).", "2709 s. Anayasa m. 143 (mülga) / m. 145"),
			q2709(23, 10, "Orta", "1982 Anayasası m.154 uyarınca adliye mahkemelerince verilen karar ve hükümlerin son inceleme merci olan yüksek mahkeme aşağıdakilerden hangisidir?", [
				"Danıştay",
				"Yargıtay",
				"Uyuşmazlık Mahkemesi",
				"Sayıştay",
				"Yargıtay Cumhuriyet Başsavcılığı"
			], 1, "Anayasa m.154 uyarınca Yargıtay, adliye mahkemelerince verilen ve kanunun başka bir adli yargı merciine bırakmadığı karar ve hükümlerin son inceleme merciidir.", "2709 s. Anayasa m. 154"),
			q2709(23, 11, "Temel", "1982 Anayasası m.155 uyarınca idari mahkemelerce verilen karar ve hükümlerin son inceleme merci ve aynı zamanda idari davalarda ilk derece mahkemesi olarak görev yapan yüksek yargı organı aşağıdakilerden hangisidir?", [
				"Yargıtay",
				"Danıştay",
				"Sayıştay",
				"Anayasa Mahkemesi",
				"İdare Mahkemeleri Başkanlığı"
			], 1, "Anayasa m.155 uyarınca Danıştay, idari mahkemelerce verilen ve kanunun başka bir yargı merciine bırakmadığı karar ve hükümlerin son inceleme merciidir; ayrıca kanunla gösterilen belli davalarda ilk ve son derece mahkemesidir.", "2709 s. Anayasa m. 155"),
			q2709(23, 12, "Orta", "1982 Anayasası m.158 uyarınca adli ve idari yargı mercileri arasındaki görev ve hüküm uyuşmazlıklarını kesin olarak çözmeye yetkili yüksek mahkeme aşağıdakilerden hangisidir?", [
				"Yargıtay Büyük Genel Kurulu",
				"Uyuşmazlık Mahkemesi",
				"Danıştay İdari Dava Daireleri Kurulu",
				"Anayasa Mahkemesi",
				"Yüksek Seçim Kurulu"
			], 1, "Anayasa m.158 uyarınca Uyuşmazlık Mahkemesi, adli ve idari yargı mercileri arasındaki görev ve hüküm uyuşmazlıklarını kesin olarak çözümlemeye yetkili yüksek mahkemedir (anayasal yargı bu kapsamda değildir).", "2709 s. Anayasa m. 158"),
			q2709(23, 13, "İleri", "1982 Anayasası m.160 uyarınca Sayıştay’ın hukuki niteliği ve görevleri ile ilgili aşağıdakilerden hangisi yanlıştır?", [
				"Sayıştay, merkezî yönetim bütçesi kapsamındaki kamu idareleri ile sosyal güvenlik kurumlarının bütün gelir ve giderlerini TBMM adına denetler",
				"Sayıştay, adli nitelikte bir yüksek mahkeme olup, mahalli idarelerin hesaplarını kesin hükme bağlar",
				"Sayıştay kararlarına karşı idari yargı yoluna başvurulamaz, kararları kesindir",
				"Sayıştay, mahalli idarelerin mali denetimini yapan ve kesin hükme bağlayan bir anayasal denetim organıdır",
				"Sayıştay üyeleri ve başkanı Yargıtay genel kurulunca seçilir"
			], 4, "Sayıştay başkanı ve üyeleri TBMM tarafından seçilir (Yargıtay tarafından seçilmez). Sayıştay merkezi yönetim bütçesini TBMM adına denetleyen ve mahalli idare hesaplarını kesin hükme bağlayan yüksek denetim organıdır.", "2709 s. Anayasa m. 160"),
			q2709(23, 14, "Orta", "1982 Anayasası m.145 uyarınca askeri yargı birliği çerçevesinde askeri mahkemelerin kurulması hususunda anayasal kural nedir?", [
				"Savaş halinde her ordu için ayrı askeri mahkeme kurulabilir",
				"Disiplin mahkemeleri dışında askeri mahkeme kurulamaz; ancak savaş halinde, askeri suç işleyen asker kişileri yargılamak üzere askeri mahkemeler kurulabilir",
				"Askeri mahkemeler tamamen yasaklanmıştır, hiçbir koşulda kurulamaz",
				"Jandarma ve sahil güvenlik personeli daima askeri mahkemelerde yargılanır",
				"Askeri yüksek idare mahkemesi yeniden ihdas edilmiştir"
			], 1, "Anayasa m.145 uyarınca disiplin mahkemeleri dışında askeri mahkeme kurulamaz. Ancak savaş hali esnasında, askeri suç işleyen asker kişileri yargılamak üzere askeri mahkemeler kurulabilir.", "2709 s. Anayasa m. 145"),
			q2709(23, 15, "İleri", "1982 Anayasası m.158 uyarınca Uyuşmazlık Mahkemesinin başkanlığını yürütmek üzere görevlendirilen üye hangi yüksek mahkeme tarafından kendi üyeleri arasından seçilir?", [
				"Anayasa Mahkemesince kendi üyeleri arasından görevlendirilen üye",
				"Doğrudan Yargıtay Birinci Başkanı",
				"Danıştay Başsavcısı",
				"Adalet Bakanlığı Müsteşarı",
				"Yüksek Seçim Kurulu Başkanı"
			], 0, "Anayasa m.158/2 gereğince Uyuşmazlık Mahkemesinin Başkanlığını Anayasa Mahkemesince, kendi üyeleri arasından görevlendirilen üye yapar.", "2709 s. Anayasa m. 158/2"),
			q2709(23, 16, "Orta", "1982 Anayasası m.138/son fıkrasına göre yasama, yürütme ve idare organları mahkeme kararlarına uymak zorundadır; bu organlar mahkeme kararlarını ne yapamazlar?", [
				"Temyiz edemezler",
				"Hiçbir suretle değiştiremezler ve bunların yerine getirilmesini geciktiremezler",
				"Yeniden yargılama talebinde bulunamazlar",
				"Anayasa Mahkemesine taşıyamazlar",
				"İdari para cezasına çeviremezler"
			], 1, "Anayasa m.138/son fıkrası gereğince yasama, yürütme ve idare organları ile mahkemeler kararlarına uymak zorundadır; bu organlar ve idare mahkeme kararlarını hiçbir suretle değiştiremez ve bunların yerine getirilmesini geciktiremez.", "2709 s. Anayasa m. 138/son"),
			q2709(23, 17, "İleri", "1982 Anayasası m.144 uyarınca Hâkimler ve Savcıların görevlerini adalet anlayışına uygun yapıp yapmadıklarını denetlemek üzere Adalet Bakanlığına bağlı olarak görev yapan birim aşağıdakilerden hangisidir?", [
				"Yargıtay Başsavcılığı",
				"Hâkimler ve Savcılar Kurulu Birinci Dairesi",
				"Adalet Müfettişleri / Adalet Bakanlığı Teftiş Kurulu",
				"Sayıştay Denetim Grubu",
				"Devlet Denetleme Kurulu"
			], 2, "Anayasa m.144 uyarınca adalet hizmetleri ile hâkim ve savcıların görevlerini kanuna göre yapıp yapmadıklarını denetleme yetkisi Adalet Bakanlığına bağlı adalet müfettişleri eliyle yürütülür.", "2709 s. Anayasa m. 144"),
			q2709(23, 18, "Orta", "1982 Anayasası m.141/son fıkrasına göre davaların en az giderle ve mümkün olan süratle sonuçlandırılması kimin görevidir?", [
				"TBMM Adalet Komisyonunun",
				"Yargının",
				"Adalet Bakanlığının",
				"Barolar Birliğinin",
				"Cumhurbaşkanlığı Hukuk Politikaları Kurulunun"
			], 1, "Anayasa m.141/son uyarınca davaların en az giderle ve mümkün olan süratle sonuçlandırılması yargının görevidir.", "2709 s. Anayasa m. 141/son"),
			q2709(23, 19, "İleri", "1982 Anayasası m.159 gereğince HSK’nin iki daire halinde çalışması ve kararlarının denetimi bakımından aşağıdakilerden hangisi doğrudur?", [
				"Kurul iki daire halinde çalışır; dairelerin kararlarına karşı Kurulun diğer dairelerinde itiraz edilebilir",
				"Kurul iki daire halinde çalışır; dairelerin meslekten çıkarma dışındaki kararlarına karşı yargı yolu kapalıdır, meslekten çıkarma kararlarına karşı Danıştayda dava açılabilir",
				"Kurul kararları doğrudan Anayasa Mahkemesinin kesin incelemesine tabidir",
				"Daire kararları TBMM Genel Kurulunca onaylanmadıkça uygulanamaz",
				"Kurulun tüm kararlarına karşı Adalet Bakanı veto hakkına sahiptir"
			], 1, "Anayasa m.159 uyarınca HSK iki daire halinde çalışır; meslekten çıkarma kararlarına karşı Danıştayda dava açılabilir, meslekten çıkarma dışındaki kararlara karşı yargı yolu kapalıdır.", "2709 s. Anayasa m. 159"),
			q2709(23, 20, "Orta", "1982 Anayasası m.139 gereğince hâkimlerin kaç yaşına kadar görev yapabilecekleri Anayasa’da öngörülmüştür?", [
				"60 yaş",
				"65 yaş",
				"67 yaş",
				"70 yaş",
				"Hâkimler için anayasal yaş sınırı yoktur, kanunla belirlenir"
			], 1, "Anayasa m.139 uyarınca hâkimler ve savcılar 65 yaşını bitirinceye kadar hizmet görürler.", "2709 s. Anayasa m. 139")
		]
	},
	{
		id: "anayasa-2709-test-24",
		testNumber: 24,
		title: "Test 24 · Anayasa Mahkemesi ve Norm Denetimi (İptal Davası ve İtiraz Yolu)",
		articleRange: "2709 s. Anayasa m. 146–153",
		focusSummary: "Anayasa Mahkemesinin Kuruluşu ve Üye Seçimi, Görev ve Yetkileri, İptal Davası (Soyut Norm Denetimi), İtiraz Yolu (Somut Norm Denetimi), AYM Kararlarının Bağlayıcılığı ve Resmî Gazete’de Yayımlanması.",
		durationMinutes: 25,
		questions: [
			q2709(24, 1, "Temel", "1982 Anayasası m.146 uyarınca Anayasa Mahkemesi (AYM) toplam kaç üyeden oluşur?", [
				"11 üye",
				"15 üye",
				"17 üye",
				"21 üye",
				"9 üye"
			], 1, "Anayasa m.146 uyarınca Anayasa Mahkemesi 15 üyeden kurulu anayasal yüksek yargı organıdır.", "2709 s. Anayasa m. 146"),
			q2709(24, 2, "İleri", "1982 Anayasası m.146 gereğince Anayasa Mahkemesi üyelerinin seçiminde Cumhurbaşkanı ve TBMM’nin yetki dağılımı nasıldır?", [
				"Üyelerin tamamı doğrudan Cumhurbaşkanınca atanır",
				"3 üye TBMM, 12 üye Cumhurbaşkanı tarafından seçilir",
				"5 üye TBMM, 10 üye Cumhurbaşkanı tarafından seçilir",
				"Üyelerin tamamı Yargıtay ve Danıştay genel kurullarınca seçilir",
				"7 üye TBMM, 8 üye Cumhurbaşkanı tarafından seçilir"
			], 1, "Anayasa m.146 uyarınca AYM’nin 15 üyesinden 3’ü TBMM tarafından (Sayıştay ve baro başkanları adayları arasından); 12’si ise Cumhurbaşkanı tarafından (Yargıtay, Danıştay, YÖK, üst kademe yöneticileri ve avukatlar arasından) seçilir.", "2709 s. Anayasa m. 146"),
			q2709(24, 3, "Orta", "1982 Anayasası m.147 uyarınca Anayasa Mahkemesi üyelerinin görev süresi ne kadardır ve yeniden seçilme durumu nedir?", [
				"7 yıl için seçilirler ve bir daha seçilemezler",
				"12 yıl için seçilirler ve yeniden seçilemezler",
				"10 yıl için seçilirler, bir kez daha seçilebilirler",
				"65 yaşına kadar görev yaparlar",
				"Süresizdir, emeklilik yaşına kadar görevde kalırlar"
			], 1, "Anayasa m.147 uyarınca Anayasa Mahkemesi üyeleri 12 yıl için seçilirler ve yeniden seçilemezler. Üyeler 65 yaşını doldurunca emekliye ayrılırlar.", "2709 s. Anayasa m. 147"),
			q2709(24, 4, "Temel", "1982 Anayasası m.148 uyarınca Anayasa Mahkemesinin görevleri arasında aşağıdakilerden hangisi yer almaz?", [
				"Kanunların, Cumhurbaşkanlığı kararnamelerinin ve TBMM İçtüzüğü’nün Anayasaya şekil ve esas yönünden uygunluğunu denetlemek",
				"Anayasa değişikliklerini sadece şekil bakımından denetlemek",
				"Yüce Divan sıfatıyla yargılama yapmak",
				"Bireysel başvuruları karara bağlamak",
				"Adliye mahkemelerinin kesinleşmiş hukuk davası kararlarını temyizen incelemek"
			], 4, "Anayasa Mahkemesi bir temyiz mercii değildir; adliye mahkemelerinin olağan dava kararlarını temyizen inceleyemez.", "2709 s. Anayasa m. 148"),
			q2709(24, 5, "İleri", "1982 Anayasası m.148 uyarınca Anayasa Mahkemesinde \"İptal Davası\" (Soyut Norm Denetimi) açma hakkına sahip olan kurum ve kişiler kimlerdir?", [
				"Yalnızca Cumhurbaşkanı ve TBMM’deki siyasi parti grupları",
				"Cumhurbaşkanı, iktidar ve ana muhalefet partisi meclis grupları ile TBMM üye tam sayısının en az beşte biri (120 milletvekili)",
				"Cumhurbaşkanı, TBMM üye tam sayısının en az beşte biri (120 milletvekili) tutarındaki üyeler ve TBMM’de en fazla üyeye sahip iki siyasi parti grubu",
				"Yargıtay Birinci Başkanı, Danıştay Başkanı ve Barolar Birliği Başkanı",
				"Herhangi bir vatandaş veya sivil toplum kuruluşu doğrudan iptal davası açabilir"
			], 2, "Anayasa m.150 (2017 değişikliği) gereğince soyut norm denetiminde iptal davası açma hakkı: 1) Cumhurbaşkanı, 2) TBMM’de en fazla üyeye sahip iki siyasi parti grubu, 3) Üye tam sayısının en az beşte biri (600/5 = 120 milletvekili) tutarındaki üyelerdedir.", "2709 s. Anayasa m. 150"),
			q2709(24, 6, "İleri", "1982 Anayasası m.150 gereğince iptal davası (soyut norm denetimi) açma süreleri (kanunlar, CBK ve İçtüzük için) sırasıyla ne kadardır?", [
				"Resmî Gazete’de yayımından itibaren kanunlar için 30 gün, CBK ve İçtüzük için 60 gün",
				"Resmî Gazete’de yayımından itibaren kanun, CBK ve İçtüzük için altmışar (60) gün",
				"Resmî Gazete’de yayımından itibaren her türlü norm için 10 gün",
				"Yürürlüğe girdiği tarihten itibaren 1 yıl",
				"Herhangi bir süre sınırı yoktur, her zaman iptal davası açılabilir"
			], 1, "Anayasa m.150 uyarınca iptal davası açma süresi, kanunların, Cumhurbaşkanlığı kararnamelerinin ve TBMM İçtüzüğü’nün Resmî Gazete’de yayımlandığı günden başlayarak altmış (60) gündür.", "2709 s. Anayasa m. 150"),
			q2709(24, 7, "İleri", "1982 Anayasası m.152 uyarınca \"İtiraz Yolu\" (Somut Norm Denetimi) ile ilgili aşağıdakilerden hangisi doğrudur?", [
				"Bir davaya bakmakta olan mahkeme, uygulanacak bir kanun veya CBK’nin hükümlerini Anayasaya aykırı görürse veya taraflardan birinin bu konudaki ileri sürdüğü aykırılık iddiasını ciddi bulursa, AYM’nin karar vermesine kadar davayı en çok 1 yıl erteler",
				"Bir davaya bakmakta olan mahkeme, uygulanacak bir kanun veya CBK hükmünü Anayasaya aykırı görürse veya tarafların bu yoldaki talebini ciddi bulursa, mahkeme Anayasa Mahkemesine başvurur ve AYM kararına kadar davayı durdurur (en çok 5 ay içinde karar verilmezse mahkemedeki dava yürürlükteki kanunla görülür)",
				"Somut norm denetiminde mahkemeler doğrudan kanunu yürürlükten kaldırabilirler",
				"Her vatandaş mahkemede görülen davasında doğrudan Anayasa Mahkemesine somut norm denetimi için başvurabilir",
				"İtiraz yolu sadece Yargıtay ve Danıştay kararları için geçerlidir"
			], 1, "Anayasa m.152 gereğince somut norm denetiminde (itiraz yolu) mahkeme davayı durdurur ve AYM’ye başvurur; AYM 5 ay içinde karar vermezse mahkemedeki dava mevcut kanunla yürütülür.", "2709 s. Anayasa m. 152"),
			q2709(24, 8, "Orta", "1982 Anayasası m.148/3 kapsamında \"Bireysel Başvuru\" (Anayasa Şikayeti) kurumu Türk hukukuna hangi Anayasa değişikliği ile girmiştir?", [
				"1995 Anayasa Değişikliği",
				"2001 Anayasa Değişikliği",
				"2010 Anayasa Değişikliği",
				"2017 Anayasa Değişikliği",
				"1982 Anayasası orijinal metninde zaten mevcuttu"
			], 2, "Bireysel başvuru kurumu 2010 Anayasa Değişikliği ile m.148’e eklenmiştir ve 2012 yılında uygulamaya geçmiştir.", "2709 s. Anayasa m. 148/3"),
			q2709(24, 9, "İleri", "1982 Anayasası m.148 uyarınca bireysel başvuru yapabilmek için aranan temel anayasal koşul aşağıdakilerden hangisidir?", [
				"Herhangi bir hukuki yola başvurmadan doğrudan AYM’ye gitmek",
				"Kanun yolunda gözetilmesi gereken hususlar dahil her türlü uyuşmazlığı taşımak",
				"Anayasada güvence altına alınmış temel hak ve özgürlüklerden, Avrupa İnsan Hakları Sözleşmesi kapsamındaki kişisel hakların kamu gücü tarafından ihlal edildiği iddiasıyla ve olağan kanun yollarının tüketilmiş olması",
				"Yalnızca yabancı uyruklu kişilerin Anayasa Mahkemesine başvurabilmesi",
				"Yargıtay tarafından onanmış ceza kararlarında savcının onayı ile başvurulması"
			], 2, "Anayasa m.148 gereğince herkes, Anayasada güvence altına alınmış temel hak ve özgürlüklerinden, Avrupa İnsan Hakları Sözleşmesi kapsamındaki herhangi birinin kamu gücü tarafından ihlal edildiği iddiasıyla olağan kanun yollarını tükettikten sonra bireysel başvuruda bulunabilir.", "2709 s. Anayasa m. 148"),
			q2709(24, 10, "Orta", "1982 Anayasası m.153 uyarınca Anayasa Mahkemesinin iptal kararları Resmi Gazete’de yayımlandığı tarihte hangi etkiyi doğurur?", [
				"Geleceğe etkili (prospektif) olarak yürürlükten kalkar; ancak AYM iptal kararının yürürlüğe giriş tarihini geriye yürütmeye yetkilidir",
				"Geçmişe etkili (retroaktif) olarak kanunun kabul tarihinden itibaren hükümsüz olur",
				"Yalnızca davanın taraflarını bağlar, başka davalarda uygulanamaz",
				"TBMM yeniden oylamadıkça iptal kararı yürürlüğe giremez",
				"Cumhurbaşkanının onayı ile Resmi Gazete’de yayımından 1 yıl sonra yürürlüğe girer"
			], 0, "Anayasa m.153 uyarınca AYM iptal kararları Resmi Gazete’de yayımlandığı tarihte yürürlüğe girer (kural olarak ileriye etkilidir); ancak AYM iptal kararının yürürlüğe giriş tarihini karar tarihinden başlayarak en fazla bir yıl sonrasına erteleyebilir.", "2709 s. Anayasa m. 153"),
			q2709(24, 11, "İleri", "1982 Anayasası m.153 son fıkrasına göre Anayasa Mahkemesi kararları (iptal ve red kararları) kimleri bağlar?", [
				"Yalnızca iptal davası açan siyasi parti gruplarını",
				"Yasama, yürütme ve idare organlarını, mahkemeleri, gerçek ve tüzel kişileri bağlar",
				"Sadece ilk derece mahkemelerini ve Danıştayı",
				"Sadece Cumhurbaşkanlığı ve bakanlıkları",
				"Yargıtay ve Danıştay genel kurullarını tavsiye niteliğinde bağlar"
			], 1, "Anayasa m.153 gereğince Anayasa Mahkemesi kararları Resmî Gazete’de hemen yayımlanır ve yasama, yürütme ve idare organları ile mahkemeleri, gerçek ve tüzel kişileri bağlar.", "2709 s. Anayasa m. 153"),
			q2709(24, 12, "Orta", "1982 Anayasası m.153 uyarınca Anayasa Mahkemesinin bir kanun hükmünü \"reddedilmesi\" (iptal talebinin reddi) durumunda aynı hüküm anayasaya aykırılık iddiasıyla tekrar hangi süre içinde AYM’ye taşınabilir?", [
				"Red kararının Resmî Gazete’de yayımından itibaren 1 yıl içinde tekrar dava açılamaz",
				"Red kararının Resmî Gazete’de yayımından başlayarak 10 yıl geçmedikçe aynı hükmün anayasaya aykırılığı iddiasıyla tekrar başvurulamaz",
				"Her zaman ve hemen ertesi gün tekrar dava açılabilir",
				"Yalnızca yeni bir meclis dönemi başladığında",
				"Cumhurbaşkanının özel izniyle"
			], 1, "Anayasa m.153/son uyarınca Anayasa Mahkemesince işin esasına girilerek verilen ret kararının Resmî Gazete’de yayımlandığı tarihten başlayarak on (10) yıl geçmedikçe aynı kanun hükmünün anayasaya aykırılığı iddiasıyla tekrar başvurulamaz.", "2709 s. Anayasa m. 153"),
			q2709(24, 13, "İleri", "1982 Anayasası m.148 uyarınca Anayasa Mahkemesinin \"Yüce Divan\" sıfatıyla yargılayabileceği kişiler arasında aşağıdakilerden hangisi yer almaz?", [
				"Cumhurbaşkanı ve Cumhurbaşkanı yardımcıları",
				"Bakanlar ve TBMM Başkanı",
				"Yargıtay ve Danıştay Birinci Başkanları, Başsavcıları ve yüksek mahkeme başkan ve üyeleri",
				"Genelkurmay Başkanı, Kuvvet Komutanları",
				"Belediye başkanları ve valiler"
			], 4, "Anayasa m.148 uyarınca Yüce Divan sıfatıyla yargılanacak kişiler sınırlı olarak sayılmıştır. Belediye başkanı ve valiler Yüce Divanda yargılanmazlar.", "2709 s. Anayasa m. 148"),
			q2709(24, 14, "Orta", "1982 Anayasası m.148 uyarınca Anayasa Mahkemesinin siyasi partilerin kapatılması davalarına bakması ve karar vermesi için aranan üye oylaması nisabı nedir?", [
				"Toplantıya katılanların salt çoğunluğu",
				"Üye tam sayısının salt çoğunluğu (8 üye)",
				"Toplantıya katılan üyelerin üçte iki oy çokluğu",
				"Oy birliği zorunludur",
				"Üye tam sayısının beşte üçü (9 üye)"
			], 2, "Anayasa m.149 gereğince Anayasa Mahkemesi siyasi parti kapatma davalarında karar verebilmek için toplantıya katılan üyelerin üçte iki (2/3) oy çokluğu şartı aranır.", "2709 s. Anayasa m. 149"),
			q2709(24, 15, "İleri", "1982 Anayasası m.148/7’ye göre siyasi partilerin mali denetimini hangi yüksek mahkeme adına Anayasa Mahkemesi yapar?", [
				"Sayıştay yardımıyla Anayasa Mahkemesi",
				"Yargıtay Cumhuriyet Başsavcılığı",
				"Danıştay Vergi Dava Daireleri",
				"Maliye Bakanlığı Teftiş Kurulu",
				"Yüksek Seçim Kurulu"
			], 0, "Anayasa m.148 gereğince siyasi partilerin mali denetimi Sayıştay’ın yardımıyla Anayasa Mahkemesince yapılır.", "2709 s. Anayasa m. 148"),
			q2709(24, 16, "Orta", "1982 Anayasası m.148 uyarınca Anayasa Mahkemesinin şekil bakımından denetleyebileceği işlemler nelerdir?", [
				"Kanunlar, CBK’ler ve yönetmelikler",
				"Yalnızca Anayasa değişiklikleri ile kanunların teklif ve görüşme yeter sayılarına uyulup uyulmadığı hususu",
				"Sadece uluslararası sözleşmeler",
				"TBMM içtüzüğü ve genelgeler",
				"Tüm idari işlemler"
			], 1, "Anayasa m.148 uyarınca AYM kanunların şekil bakımından denetimini sadece teklif ve görüşme yeter sayılarına uyulup uyulmadığı hususuyla sınırlı olarak; anayasa değişikliklerini ise teklif ve oylama çoğunluğu ile şekil şartlarına uyulup uyulmadığı yönünden denetler.", "2709 s. Anayasa m. 148"),
			q2709(24, 17, "İleri", "1982 Anayasası m.149 uyarınca Anayasa Mahkemesinin toplantı ve karar yeter sayısı (üye tam sayısının salt çoğunluğu olan 8 üye ile toplanma kuralı) bakımından aşağıdakilerden hangisi doğrudur?", [
				"AYM en az 11 üye ile toplanır",
				"AYM mahkeme olarak üye tam sayısının salt çoğunluğu (en az 8 üye) ile toplanır ve kararlarını salt çoğunlukla alır",
				"Kararlar 15 üyenin oy birliğiyle alınır",
				"Bireysel başvurular tek üye tarafından karara bağlanır, genel kurula getirilemez",
				"Toplantı yeter sayısı 5 üyedir"
			], 1, "Anayasa m.149 gereğince Anayasa Mahkemesi mahkeme olarak üye tam sayısının salt çoğunluğu (8 üye) ile toplanır ve kararlarını salt çoğunlukla alır.", "2709 s. Anayasa m. 149"),
			q2709(24, 18, "Orta", "1982 Anayasası m.149/son fıkrasına göre Anayasa Mahkemesinde iptal ve itiraz davalarında işlerin görülmesi ve karara bağlanmasında hangi usul esastır?", [
				"Dosya üzerinden inceleme yapılması esastır; ancak şekil denetimlerinde ve gerekli görülen diğer hallerde sözlü duruşma yapılabilir",
				"Bütün davalarda tarafların katılımıyla açık duruşma yapılması zorunludur",
				"Sadece Yargıtay başsavcısının raporu okunarak karar verilir",
				"Sözlü duruşma hiçbir davada yapılamaz, tamamen gizli dosyalarla yürütülür",
				"Duruşmalar televizyonda canlı yayınlanır"
			], 0, "Anayasa m.149 uyarınca AYM’de iptal ve itiraz davaları dosya üzerinden incelenir; ancak işlerin niteliğine göre gerekli görülen hallerde sözlü duruşma yapılabilir.", "2709 s. Anayasa m. 149"),
			q2709(24, 19, "İleri", "1982 Anayasası m.152 uyarınca somut norm denetiminde (itiraz yolu) yetkili mahkemenin başvurusunu AYM’nin esastan inceleyebilmesi için aranan temel ön şart nedir?", [
				"Başvurunun TBMM başkanı tarafından imzalanmış olması",
				"Mahkemenin bakmakta olduğu davada uygulanacak bir kanun hükmünün bulunması ve bu hükmün Anayasaya aykırılığı konusunda ciddi kanaat getirmesi",
				"Tarafların AYM’ye doğrudan dilekçe vermesi",
				"Danıştay’ın onay kararı vermesi",
				"Uyuşmazlık Mahkemesinin görev uyuşmazlığı kararı vermesi"
			], 1, "Anayasa m.152 uyarınca somut norm denetimi için mahkemenin bakmakta olduğu davada \"uygulanacak\" bir kanun veya CBK hükmünün bulunması ve bu hükmün Anayasaya aykırı olduğu konusunda ciddi bir kanaat edinmesi şarttır.", "2709 s. Anayasa m. 152"),
			q2709(24, 20, "Orta", "1982 Anayasası m.153 uyarınca iptal edilen bir kanun hükmünün, iptal kararının Resmi Gazete’de yayımlanmasından sonra önceki hukuki durumun canlanması hususunda AYM’nin yetkisi nedir?", [
				"İptal kararları geriye yürümez; iptal edilen hükmün yürürlükten kaldırdığı hükümler kendiliğinden yürürlüğe girmez, TBMM yeni yasal düzenleme yapmak zorundadır",
				"İptal edilen kanunun yerine eski kanun otomatik olarak yürürlüğe girer",
				"AYM iptal kararında eski kanunu canlandırmaya yetkilidir",
				"İptal kararı geriye yürür ve kesinleşmiş mahkeme kararları dahi bozulur",
				"Cumhurbaşkanı kararnamesiyle eski kanun yürürlüğe konulur"
			], 0, "Anayasa m.153/son fıkrasına göre Anayasa Mahkemesi iptal kararları geriye yürümez; iptal edilen hükmün yürürlükten kaldırdığı eski hükümler kendiliğinden yürürlüğe girmez.", "2709 s. Anayasa m. 153")
		]
	},
	{
		id: "anayasa-2709-test-25",
		testNumber: 25,
		title: "Test 25 · Mali ve Ekonomik Hükümler, Bütçe ve Sayıştay",
		articleRange: "2709 s. Anayasa m. 161–166",
		focusSummary: "Merkezi Yönetim Bütçe Kanunu, Bütçenin Hazırlanması ve Görüşülmesi, Süreler, Kesinhesap, Vergi Ödevi İlkeleri, Sayıştay ve Ekonomik Sosyal Konsey.",
		durationMinutes: 25,
		questions: [
			q2709(25, 1, "Temel", "1982 Anayasası m.161 uyarınca Merkezi Yönetim Bütçe Kanun teklifi TBMM’ye ne kadar süre önce sunulur?", [
				"Mali yıl başından en az 45 gün önce",
				"Mali yıl başından en az 75 gün önce",
				"Mali yıl başından en az 15 gün önce",
				"Her yıl eylül ayının ilk haftası",
				"Bütçe kanunu teklifi verilmez, doğrudan Cumhurbaşkanınca yürürlüğe konulur"
			], 1, "Anayasa m.161 uyarınca Cumhurbaşkanı, merkezi yönetim bütçe kanun teklifini, malî yıl başından en az yetmiş beş (75) gün önce TBMM’ye sunar.", "2709 s. Anayasa m. 161"),
			q2709(25, 2, "İleri", "1982 Anayasası m.161 gereğince bütçe komisyonunda ve TBMM Genel Kurulunda milletvekillerinin bütçe teklifi üzerine harcama artırıcı veya gelir azaltıcı tekliflerde bulunma kısıtlaması nedir?", [
				"Milletvekilleri bütçe görüşmelerinde diledikleri gibi yeni harcama kalemleri ekleyebilirler",
				"Bütçe komisyonunda, kamu giderlerini artırıcı ve gelirlerini azaltıcı teklifler yapılamaz",
				"Milletvekilleri ancak TBMM Başkanının onayıyla bütçeye ek harcama teklif edebilirler",
				"Bütçe teklifi üzerinde hiçbir değişiklik yapılamaz, aynen kabul edilir",
				"Sadece siyasi parti grup başkanları harcama teklif edebilir"
			], 1, "Anayasa m.161/4 uyarınca Bütçe Komisyonunda, kamu giderlerini artırıcı ve gelirlerini azaltıcı teklifler yapılamaz.", "2709 s. Anayasa m. 161/4"),
			q2709(25, 3, "Orta", "1982 Anayasası m.161 uyarınca merkezi yönetim bütçe kanununun süresinde kabul edilememesi durumunda ne yapılır?", [
				"Hükümet düşer ve erken seçim kararı alınır",
				"Geçici bütçe kanunu çıkarılır; geçici bütçe de çıkarılamazsa, yeni bütçe kanunu kabul edilinceye kadar bir önceki yılın bütçesi yeniden değerleme oranına göre artırılarak uygulanır",
				"Devlet harcamaları tamamen durdurulur ve kamu personeline maaş ödenmez",
				"Cumhurbaşkanlığı kararnamesiyle bütçe kesinleştirilir",
				"Anayasa Mahkemesi bütçeyi kendisi hazırlar"
			], 1, "Anayasa m.161/7 gereğince bütçe kanununun süresinde kabul edilememesi halinde geçici bütçe kanunu çıkarılır; o da çıkarılamazsa bir önceki yılın bütçesi yeniden değerleme oranına göre artırılarak uygulanır.", "2709 s. Anayasa m. 161/7"),
			q2709(25, 4, "Temel", "1982 Anayasası m.73 uyarınca \"Vergi Ödevi\" ilkeleri arasında aşağıdakilerden hangisi yer almaz?", [
				"Vergi ancak kanunla alınır",
				"Vergi yükünün adaletli ve dengeli dağılımı, sosyal devlet ilkesidir",
				"Vergi, resim, harç ve benzeri mali yükümlülükler kanunla konulur, değiştirilir veya kaldırılır",
				"Vergi oranları Bakanlar Kurulu kararnamesiyle dilediği gibi artırılabilir",
				"Vergi ödevinde herkes, mali gücüne göre vergi ödemekle yükümlüdür"
			], 3, "Anayasa m.73 uyarınca vergi, resim, harç ve benzeri mali yükümlülükler ancak \"kanunla\" konulur, değiştirilir veya kaldırılır.", "2709 s. Anayasa m. 73"),
			q2709(25, 5, "İleri", "1982 Anayasası m.162 uyarınca \"Kesinhesap Kanunu\" teklifi merkezi yönetim bütçe kanunuyla ilişkisi bakımından ne zaman TBMM’ye sunulur?", [
				"İlgili malî yılın sonundan başlayarak en geç altı ay sonra Cumhurbaşkanınca TBMM’ye sunulur",
				"Mali yılın bitiminden itibaren 30 gün içinde Sayıştayca doğrudan sunulur",
				"Yeni bütçe kanunuyla birlikte aynı gün TBMM’ye sunulur",
				"Kesinhesap kanunu uygulaması 2017 değişikliğiyle kaldırılmıştır",
				"Mali yıl başından 75 gün önce sunulur"
			], 0, "Anayasa m.162 uyarınca kesinhesap kanunu teklifi, ilgili malî yılın sonundan başlayarak en geç altı ay sonra Cumhurbaşkanınca TBMM’ye sunulur; Sayıştay genel uygunluk bildirimini 75 gün içinde sunar.", "2709 s. Anayasa m. 162"),
			q2709(25, 6, "Orta", "1982 Anayasası m.166 uyarınca Türkiye’nin ekonomik, sosyal ve kültürel kalkınmasını, özellikle sanayileşmeyi ve tarımın gelişmesini planlamakla görevli anayasal kurul aşağıdakilerden hangisidir?", [
				"Devlet Planlama Teşkilatı",
				"Ekonomik ve Sosyal Konsey",
				"Türkiye Kalkınma Bankası",
				"Hazine ve Maliye Bakanlığı",
				"Cumhurbaşkanlığı Strateji ve Bütçe Başkanlığı"
			], 1, "Anayasa m.166 uyarınca ekonomik, sosyal ve kültürel kalkınma planlanır; bu amaçla Ekonomik ve Sosyal Konsey gibi istişari organlar öngörülmüştür.", "2709 s. Anayasa m. 166"),
			q2709(25, 7, "İleri", "1982 Anayasası m.160 uyarınca Sayıştay’ın genel uygunluk bildirimini TBMM’ye sunma süresi kesinhesap kanunu teklifinin verilmesiyle bağlantılı olarak nedir?", [
				"Kesinhesap kanunu teklifinin verilmesinden başlayarak en geç yetmiş beş (75) gün içinde TBMM’ye sunulur",
				"Mali yılın bitiminden itibaren 1 ay içinde",
				"Bütçe kanunundan 3 ay önce",
				"Kesinhesapla birlikte aynı gün",
				"Her yıl aralık ayının son haftası"
			], 0, "Anayasa m.160/son fıkrasına göre Sayıştay, kesinhesap kanunu teklifinin verilmesinden başlayarak en geç yetmiş beş (75) gün içinde genel uygunluk bildirimini TBMM’ye sunar.", "2709 s. Anayasa m. 160"),
			q2709(25, 8, "Orta", "1982 Anayasası m.165 uyarınca \"Dış Borçlanma\" yetkisi hangi kurumun kanun koyma veya onaylama yetkisine tabidir?", [
				"Yalnızca Cumhurbaşkanının kararıyla dış borçlanma yapılabilir",
				"Dış borçlanma yapmak ve milletlerarası antlaşma ile onaylamak yetkisi TBMM’nin kanun veya uygun bulma yetkisine tabidir",
				"Hazine ve Maliye Bakanının imzasıyla doğrudan dış borç alınabilir",
				"Merkez Bankası başkanı dış borçlanma sözleşmesi imzalar",
				"Yargıtay onayı gereklidir"
			], 1, "Anayasa m.165 uyarınca dış borçlanma kural olarak kanunla veya kanunun verdiği yetkiye dayanılarak TBMM denetiminde ve uygun bulmasıyla gerçekleştirilir.", "2709 s. Anayasa m. 165"),
			q2709(25, 9, "Temel", "1982 Anayasası m.163 uyarınca \"Bütçede Değişiklik Yapılabilmesi\" ve Ödenek Aktarımı kuralı nasıldır?", [
				"Bütçe kanununda ödenek eklenmesi veya aktarılması kanunla veya bütçe kanununun verdiği yetkiyle mümkündür",
				"Bakanlar diledikleri kaleme diledikleri kadar ödenek aktarabilirler",
				"Bütçede hiçbir surette ödenek aktarılamaz",
				"Ödenek aktarımları yalnızca mahkeme kararıyla yapılır",
				"Cumhurbaşkanı kararnamesiyle bütçe tamamen değiştirilebilir"
			], 0, "Anayasa m.163 uyarınca merkezi yönetim bütçesinde ödenek aktarılması kanunla veya bütçe kanununun verdiği yetkiye dayanarak yapılır.", "2709 s. Anayasa m. 163"),
			q2709(25, 10, "İleri", "1982 Anayasası m.73 uyarınca vergi ödevinde \"Vergi Usul ve Güvence\" ilkeleri çerçevesinde vergi ertelemesi, muafiyeti ve istisnaları hangi normla konulur?", [
				"Cumhurbaşkanlığı kararnamesiyle",
				"Yalnızca kanunla veya kanunun açıkça yetki vermesi şartıyla çıkarılan düzenleyici işlemlerle",
				"Bakanlık tebliğiyle",
				"Valilik oluruyla",
				"Belediye encümeni kararıyla"
			], 1, "Anayasa m.73 uyarınca vergi, resim, harç ve benzeri mali yükümlülüklerin konulması, değiştirilmesi veya kaldırılması kanunla olur; vergi muafiyetleri ve istisnaları da kanuni düzenlemeye tabidir.", "2709 s. Anayasa m. 73"),
			q2709(25, 11, "Orta", "1982 Anayasası m.166 uyarınca kurulan ve devletin ekonomik ve sosyal politikalarında tarafların uzlaşmasını sağlayan \"Ekonomik ve Sosyal Konsey\" anayasaya hangi yıl eklenmiştir?", [
				"1982 orijinal metninde vardı",
				"2001 Anayasa Değişikliği ile m.166’ya eklenmiştir",
				"2010 Anayasa Değişikliği ile eklenmiştir",
				"2017 Anayasa Değişikliği ile eklenmiştir",
				"1995 Anayasa Değişikliği ile eklenmiştir"
			], 1, "Ekonomik ve Sosyal Konsey 2001 Anayasa Değişikliği ile m.166 fıkrasına eklenmiştir.", "2709 s. Anayasa m. 166"),
			q2709(25, 12, "İleri", "1982 Anayasası m.161 uyarınca bütçenin TBMM’de görüşülmesi sırasında milletvekillerinin teklifleri sonucunda bütçe dengesini bozucu gider artırıcı ödenek talepleri kabul edilebilir mi?", [
				"Evet, meclis salt çoğunluğuyla her türlü gider artırılabilir",
				"Hayır, bütçe denge kuralı gereğince gider artırıcı veya gelir azaltıcı teklifler TBMM Genel Kurulunda da kabul edilemez",
				"Evet, sadece bütçe komisyonunda yasaktır, Genel Kurulda serbesttir",
				"Cumhurbaşkanının onayı ile gider artırılabilir",
				"Sadece ek bütçe kanunu ile artırılabilir"
			], 1, "Anayasa m.161/4 gereğince bütçe komisyonunda kamu giderlerini artırıcı ve gelirlerini azaltıcı teklifler yapılamaz.", "2709 s. Anayasa m. 161"),
			q2709(25, 13, "Orta", "1982 Anayasası m.160 uyarınca Sayıştay denetiminin kapsamı dışında tutulan ve mahalli idareler haricindeki denetim alanı aşağıdakilerden hangisidir?", [
				"Sosyal güvenlik kurumları",
				"Merkezi yönetim bütçesi kapsamındaki kamu idareleri",
				"Siyasi partilerin mal varlığı ve Hazine yardımlarının denetimi",
				"Belediye iktisadi teşebbüsleri",
				"KİT’ler"
			], 2, "Siyasi partilerin mali denetimi doğrudan Sayıştay denetimi olmayıp, Anayasa m.148 uyarınca Sayıştay’ın yardımıyla Anayasa Mahkemesince gerçekleştirilir.", "2709 s. Anayasa m. 148, 160"),
			q2709(25, 14, "İleri", "1982 Anayasası m.161 uyarınca merkezi yönetim bütçe kanunu ile diğer kanunlar arasındaki ilişki bakımından bütçe kanununa \"ekonomik hükümler ve başka kanunlarda değişiklik yapılmasına dair hükümler\" konulabilir mi?", [
				"Evet, bütçe kanunu her türlü kanunu değiştirebilir",
				"Hayır, Anayasa m.161/son fıkrasına göre merkezi yönetim bütçe kanununa bütçeyle ilgili hükümler dışında hiçbir hüküm konulamaz",
				"Evet, sadece vergi indirimleri bütçe kanunuyla yapılabilir",
				"Cumhurbaşkanının kararıyla bütçeye her türlü kanun maddesi eklenebilir",
				"Sadece ekonomik kriz dönemlerinde kanun maddesi eklenebilir"
			], 1, "Anayasa m.161/son fıkrasına göre \"Merkezi yönetim bütçe kanununa, bütçeyle ilgili hükümler dışında hiçbir hüküm konulamaz\".", "2709 s. Anayasa m. 161/son"),
			q2709(25, 15, "Orta", "1982 Anayasası m.73 uyarınca vergi ödevinde \"Vergi Hukukunun Geri Yürümezliği\" ilkesi bakımından vergi kanunlarının geçmişe yürümesi kural olarak mümkün müdür?", [
				"Evet, devlet mali ihtiyaç duyduğunda geriye dönük vergi alabilir",
				"Hayır, vergi kanunları geriye yürümez",
				"Yalnızca dolaylı vergiler geçmişe yürütülebilir",
				"Cumhurbaşkanı kararnamesiyle geçmiş yıla ait vergi tarh edilebilir",
				"Anayasa Mahkemesi onaylarsa geçmişe yürür"
			], 1, "Vergi hukukunda anayasal bir ilke olarak vergi kanunları geriye yürümez.", "2709 s. Anayasa m. 73"),
			q2709(25, 16, "İleri", "1982 Anayasası m.164 uyarınca \"Kesinhesap\" kanun teklifinin TBMM tarafından görüşülmesi ve karara bağlanma süreci nasıl sonuçlanır?", [
				"Kesinhesap kanunu teklifi bütçe kanunuyla birlikte görüşülür ve bütçe yılı takip eden yılın sonuna kadar TBMM’ce kabul edilir",
				"Kesinhesap teklifi sadece bilgi amaçlıdır, TBMM oylamasına sunulmaz",
				"Kesinhesap kanunu kabul edilmezse hükümet istifa etmek zorundadır",
				"Kesinhesap raporu doğrudan Anayasa Mahkemesine sunulur",
				"Yalnızca Sayıştay tarafından onaylanarak kesinleşir"
			], 0, "Kesinhesap kanun teklifi, ilgili malî yılın sonundan başlayarak en geç 6 ay sonra Cumhurbaşkanınca sunulur ve Meclisçe bütçe kanunuyla ilişkili olarak görüşülerek karara bağlanır.", "2709 s. Anayasa m. 161, 162"),
			q2709(25, 17, "Orta", "1982 Anayasası m.166 uyarınca kalkınma planlarının hazırlanması ve onaylanması süreci hangi organ tarafından gerçekleştirilir?", [
				"Kalkınma planları doğrudan Yargıtay tarafından onaylanır",
				"Kalkınma planları TBMM tarafından onaylanarak kabul edilir",
				"Kalkınma planları Cumhurbaşkanınca hazırlanır ve onaylanır",
				"Kalkınma planları Bakanlar Kurulu kararnamesiyle yürürlüğe girer",
				"Kalkınma planları sadece tavsiye niteliğindedir"
			], 1, "Anayasa m.166 gereğince hazırlanan kalkınma planları TBMM tarafından onaylanarak yürürlüğe girer.", "2709 s. Anayasa m. 166"),
			q2709(25, 18, "İleri", "1982 Anayasası m.165 uyarınca sermayesinin yarısından fazlası doğrudan doğruya veya dolaylı olarak Devlete ait olan kamu kuruluş ve ortaklıklarının TBMM tarafından denetlenmesi esasları nasıl belirlenir?", [
				"Cumhurbaşkanlığı kararnamesiyle",
				"Yönetmelikle",
				"Kanunla",
				"Sayıştay genel kurulu içtüzüğüyle",
				"Yalnızca Hazine ve Maliye Bakanlığı genelgesiyle"
			], 2, "Anayasa m.165 gereğince sermayesinin yarısından fazlası doğrudan doğruya veya dolaylı olarak Devlete ait olan kamu kuruluş ve ortaklıklarının Türkiye Büyük Millet Meclisince denetlenmesi esasları kanunla düzenlenir.", "2709 s. Anayasa m. 165"),
			q2709(25, 19, "Orta", "1982 Anayasası m.73 uyarınca vergi yükünün adaletli ve dengeli dağılımı hangi mali ilke ile doğrudan ilişkilidir?", [
				"Sosyal devlet ve mali güce göre vergilendirme ilkesi",
				"Merkeziyetçi bütçe ilkesi",
				"Hukuki güvenlik ilkesi",
				"İdari vesayet ilkesi",
				"Saydamlık ve hesap verebilirlik ilkesi"
			], 0, "Anayasa m.73 uyarınca vergi yükünün adaletli ve dengeli dağılımı, sosyal devlet ilkesinin ve mali güce göre vergilendirme kuralının temel unsurudur.", "2709 s. Anayasa m. 73"),
			q2709(25, 20, "İleri", "1982 Anayasası m.161 uyarınca bütçe kanun teklifinin TBMM’de görüşülmesi süreci bütçe komisyonundan sonra ne şekilde tamamlanır?", [
				"Komisyon raporunun TBMM Genel Kurulunda görüşülmesi ve mali yıl başından önce kabul edilmesi esastır",
				"Genel kurulda bütçe maddeleri üzerinde değişiklik önergeleri sınırsızdır",
				"Bütçe tasarısı Genel Kurulda reddedilirse yeni seçim kararı alınır",
				"Bütçe kanun teklifi Genel Kurula gelmeden doğrudan Resmî Gazete’de yayımlanır",
				"Senato onayından sonra kesinleşir"
			], 0, "Anayasa m.161 uyarınca bütçe teklifi komisyonda görüşüldükten sonra TBMM Genel Kurulunda malî yıl başından önce (yıl sonuna kadar) kabul edilir.", "2709 s. Anayasa m. 161")
		]
	},
	{
		id: "anayasa-2709-test-26",
		testNumber: 26,
		title: "Test 26 · Anayasa Değişikliği Usulü, Referandum ve Temel Haklar Rejimi",
		articleRange: "2709 s. Anayasa m. 2, 13, 14, 15, 174, 175",
		focusSummary: "Anayasa Değişikliği Teklif, Görüşme ve Kabul Nisapları (360 ve 400), Cumhurbaşkanının Halkoylaması (Referandum) Yetkisi, Temel Hak ve Özgürlüklerin Sınırlanması, Durum ve Savaş Hallerinde Hakların Durdurulması, İnkılap Kanunları Korunması.",
		durationMinutes: 25,
		questions: [
			q2709(26, 1, "Temel", "1982 Anayasası m.175 uyarınca Anayasa Değişikliği teklifinde bulunmaya yetkili olan merci kimdir?", [
				"Yalnızca Cumhurbaşkanı",
				"TBMM üye tam sayısının en az üçte biri (200 milletvekili) yazılı teklifle",
				"Anayasa Mahkemesi başkanı",
				"Seçmenlerin %10’unun imzalı dilekçesiyle",
				"Bakanlar Kurulu kararıyla"
			], 1, "Anayasa m.175 uyarınca anayasa değiştirme teklifi en az 200 milletvekilinin (üye tam sayısının üçte birinin) yazılı teklifiyle yapılabilir.", "2709 s. Anayasa m. 175"),
			q2709(26, 2, "İleri", "1982 Anayasası m.175 gereğince TBMM’de anayasa değişikliklerinin kabul edilmesi için aranan karar yeter sayıları (referandum zorunlu / referandum ihtimali / doğrudan kabul) sırasıyla hangi çoğunluklara dayanır?", [
				"300 ile 360 arası referandumlu, 360 üstü doğrudan kabul",
				"360 ile 400 arası kabul edilirse Cumhurbaşkanının halkoylamasına sunması zorunlu; 400 ve üzerinde kabul edilirse Cumhurbaşkanının onayına sunulur",
				"400 ve üzerinde kabul edilirse referandum zorunludur",
				"300 ve altı kabul edilirse doğrudan yürürlüğe girer",
				"Tüm anayasa değişikliklerinde halkoylaması zorunludur"
			], 1, "Anayasa m.175 uyarınca: 360 ile 400 arasında kabul edilen anayasa değişiklikleri Cumhurbaşkanınca referanduma sunulur; 400 ve üzerinde kabul edilen değişiklikler ise Cumhurbaşkanınca onaylanabilir veya isterse referanduma sunulabilir.", "2709 s. Anayasa m. 175"),
			q2709(26, 3, "Orta", "1982 Anayasası m.175 gereğince halkoylamasına sunulan bir anayasa değişikliğinin kabul edilmesi için aranan halkoyu oranı nedir?", [
				"Geçerli oyların salt çoğunluğu (%50 + 1)",
				"Kayıtlı seçmenlerin salt çoğunluğu",
				"Geçerli oyların üçte ikisi",
				"Katılanların üçte biri",
				"Seçmenlerin dörtte üçü"
			], 0, "Anayasa m.175 uyarınca halkoylamasına sunulan anayasa değişikliklerinin kabul edilmesi için geçerli oyların salt çoğunluğunun (%50 + 1) evet oyu vermesi gerekir.", "2709 s. Anayasa m. 175"),
			q2709(26, 4, "Temel", "1982 Anayasası m.2’de belirtilen Cumhuriyetin temel nitelikleri (değiştirilemez ve değiştirilmesi teklif edilemez maddeler) arasında aşağıdakilerden hangisi yer almaz?", [
				"Demokratik, laik ve sosyal bir hukuk Devleti olması",
				"Türkiye Devletinin bir Cumhuriyet olması",
				"Atatürk milliyetçiliğine bağlı olması",
				"Resmi dilinin Türkçe, başkentinin Ankara olması",
				"Üniter devlet yapısının yerel yönetimlere federal olarak devredilebilmesi"
			], 4, "Anayasa m.3 uyarınca Türkiye Devleti, ülkesi ve milletiyle bölünmez bir bütündür; dili Türkçedir. Federal devlet yapısı Anayasa’nın değiştirilemez ilkelerine tamamen aykırıdır.", "2709 s. Anayasa m. 2, 3"),
			q2709(26, 5, "İleri", "1982 Anayasası m.13 uyarınca temel hak ve özgürlüklerin \"Sınırlanması\" rejiminde aranan anayasal güvenceler nelerdir?", [
				"Yalnızca Bakanlar kurulu kararıyla ve milli güvenlik gerekçesiyle sınırlanabilir",
				"Anayasanın ilgili maddelerinde belirtilen sebeplere bağlı olarak ve ancak kanunla sınırlanabilir; bu sınırlamalar Anayasanın ruhuna, demokratik toplum düzeninin ve laik Cumhuriyetin gereklerine ve ölçülülük ilkesine aykırı olamaz",
				"Kanuni sınırlama yeterlidir, ölçülülük ilkesi temel haklarda aranmaz",
				"Temel hak ve özgürlükler Cumhurbaşkanlığı kararnamesiyle dilediği gibi sınırlanabilir",
				"Temel haklar hiçbir şekilde ve hiçbir sebeple sınırlanamaz"
			], 1, "Anayasa m.13 gereğince temel hak ve hürriyetler, özlerine dokunulmaksızın yalnızca Anayasanın ilgili maddelerinde belirtilen sebeplere bağlı olarak ve ancak \"kanunla\" sınırlanabilir.", "2709 s. Anayasa m. 13"),
			q2709(26, 6, "Orta", "1982 Anayasası m.14 uyarınca \"Temel Hak ve Hürriyetlerin Kötüye Kullanılması\" yasağı kapsamında aşağıdakilerden hangisi yasaklanan fiillerden biridir?", [
				"Barışçıl toplantı ve gösteri yürüyüşü düzenlemek",
				"Devletin ülkesi ve milletiyle bölünmez bütünlüğünü bozmayı ve insan haklarına dayanan demokratik ve lâik Cumhuriyeti ortadan kaldırmayı amaçlayan faaliyetler",
				"Sendika kurmak ve grev hakkını kullanmak",
				"Basın hürriyetini kullanarak eleştiri yapmak",
				"Siyasi parti kurarak seçimlere katılmak"
			], 1, "Anayasa m.14 uyarınca Anayasada yer alan hak ve hürriyetlerden hiçbiri, Devletin ülkesi ve milletiyle bölünmez bütünlüğünü bozmayı ve insan haklarına dayanan demokratik ve lâik Cumhuriyeti ortadan kaldırmayı amaçlayan faaliyetler biçiminde kullanılamaz.", "2709 s. Anayasa m. 14"),
			q2709(26, 7, "İleri", "1982 Anayasası m.15 uyarınca \"Savaş, seferberlik, sıkıyönetim veya olağanüstü hallerde temel hak ve hürriyetlerin kullanılması\" (Durdurulması) rejiminde \"Çekirdek Haklar\" (Dokunulamaz haklar) arasında aşağıdakilerden hangisi yer almaz?", [
				"Kişinin maddi ve manevi varlığının bütünlüğü",
				"Kimsenin din, vicdan, düşünce ve kanaatlerini açıklamaya zorlanamaması ve bundan dolayı suçlanamaması",
				"Suç ve cezaların geriye yürütülememesi",
				"Seyahat hürriyetinin hiçbir istisna olmaksızın korunması",
				"Din ve inanç hürriyeti"
			], 3, "Anayasa m.15/2 uyarınca savaş, seferberlik veya OHAL hallerinde bile dokunulamayan çekirdek haklar yaşama hakkı, maddi/manevi bütünlük, din/vicdan hürriyeti ve suç/cezaların geriye yürümezliğidir. Seyahat hürriyeti OHAL dönemlerinde sınırlanabilir.", "2709 s. Anayasa m. 15/2"),
			q2709(26, 8, "Temel", "1982 Anayasası m.174 uyarınca \"İnkılap Kanunlarının Korunması\" hükmüyle Anayasa’ya aykırı olduğu iddia edilemeyecek olan devrim kanunları arasında aşağıdakilerden hangisi yer almaz?", [
				"Tevhid-i Tedrisat Kanunu",
				"Şapka İktisasi Hakkında Kanun",
				"Medeni Kanunla getirilen tek eşlilik ve evlilik hükümleri",
				"Tekke ve Zaviyelerle Türbelerin Seddine Dair Kanun",
				"Türk Parasının Kıymetini Koruma Hakkında Kanun"
			], 4, "Anayasa m.174 uyarınca inkılap kanunları arasında Türk Parasının Kıymetini Koruma Kanunu yer almaz.", "2709 s. Anayasa m. 174"),
			q2709(26, 9, "Orta", "1982 Anayasası m.174’te korunan inkılap kanunlarının Anayasa Mahkemesi tarafından denetlenmesi hukuken mümkün müdür?", [
				"Evet, AYM her kanunu anayasaya aykırılık yönünden denetleyebilir",
				"Hayır, Anayasa m.174’te belirtilen inkılap kanunlarının hiçbir hükmünün Anayasaya aykırı olduğu iddiası ileri sürülemez ve karara bağlanamaz",
				"Yalnızca TBMM üçte iki çoğunlukla bu kanunları iptal edebilir",
				"Cumhurbaşkanı kararnamesiyle bu kanunlar yürürlükten kaldırılabilir",
				"Yalnızca Avrupa İnsan Hakları Mahkemesi bu kanunları iptal edebilir"
			], 1, "Anayasa m.174 uyarınca Anayasa’nın hiçbir maddesi, Anayasa’da yer alan inkılap kanunlarının Anayasaya aykırı olduğu şeklinde yorumlanamaz ve bu kanunların iptali istenemez.", "2709 s. Anayasa m. 174"),
			q2709(26, 10, "İleri", "1982 Anayasası m.175 gereğince Anayasa değişiklik teklifinin TBMM’de görüşülmesi kaç kez ve hangi arayla yapılır?", [
				"Teklif Mecliste bir kez görüşülür ve salt çoğunlukla kabul edilir",
				"Teklif Mecliste iki kez görüşülür; ikinci görüşme ile ilk görüşme arasında en az kırk sekiz saat (iki gün) geçmesi şarttır",
				"Teklif Mecliste iki kez görüşülür; birinci ve ikinci oylamalar arasında en az kırk sekiz saat geçmek zorundadır",
				"Teklif doğrudan referanduma sunulur, Mecliste görüşülmez",
				"Üç kez görüşülmesi zorunludur"
			], 2, "Anayasa m.175 uyarınca anayasa değişiklik teklifleri Mecliste iki defa görüşülür; birinci ve ikinci oylamalar arasında en az kırk sekiz saat (iki gün) geçmesi zorunludur.", "2709 s. Anayasa m. 175"),
			q2709(26, 11, "Orta", "1982 Anayasası m.2’de sayılan \"Sosyal Devlet\" ilkesinin gereği olarak aşağıdakilerden hangisi gösterilemez?", [
				"Güçsüzleri korumak ve sosyal adaleti sağlamak",
				"Herkesin insan onuruna yaraşır bir asgari geçim düzeyine kavuşturulmasını hedeflemek",
				"Devletin ekonomik hayata hiç müdahale etmemesi ve tamamen serbest piyasa ilkelerine bırakması",
				"Sosyal güvenlik hakkını güvence altına almak",
				"Çalışanları korumak ve işsizliği önleyici tedbirler almak"
			], 2, "Devletin ekonomik hayata hiç müdahale etmemesi sosyal devlet ilkesiyle değil, klasik liberal devlet anlayışıyla ilgilidir.", "2709 s. Anayasa m. 2"),
			q2709(26, 12, "İleri", "1982 Anayasası m.13 uyarınca \"Ölçülülük İlkesi\" temel hakların sınırlanmasında hangi alt ilkelerden oluşur?", [
				"Elverişlilik, gereklilik ve orantılılık",
				"Yasallık, aleniyet ve eşitlik",
				"Geriye yürümezlük, kazanılmış hak ve iyiniyet",
				"İdari vesayet ve yetki gaspı yasağı",
				"Mutlaklık ve süresizlik"
			], 0, "Ölçülülük ilkesi elverişlilik, gereklilik ve orantılılık unsurlarından oluşur.", "2709 s. Anayasa m. 13"),
			q2709(26, 13, "Orta", "1982 Anayasası m.15 uyarınca savaş veya OHAL ilan edilmesi durumunda temel hak ve hürriyetlerin durdurulması veya sınırlanmasında uluslararası hukuktan doğan yükümlülüklerle ilgili kural nedir?", [
				"Türkiye uluslararası sözleşmelere uymak zorunda değildir",
				"Alınacak tedbirler milletlerarası hukuktan doğan yükümlülüklere aykırı olamaz",
				"Uluslararası antlaşmalar OHAL döneminde kendiliğinden askıya alınır",
				"AİHS hükümleri OHAL döneminde tamamen yürürlükten kalkar",
				"BM kararları iç hukukta hükümsüzdür"
			], 1, "Anayasa m.15/1 uyarınca savaş, seferberlik veya olağanüstü hallerde, milletlerarası hukuktan doğan yükümlülükler ihlal edilmemek kaydıyla, temel hak ve hürriyetlerin kullanılması kısmen veya tamamen durdurulabilir.", "2709 s. Anayasa m. 15/1"),
			q2709(26, 14, "İleri", "1982 Anayasası m.175 uyarınca TBMM’de kabul edilen bir anayasa değişikliği kanununun kabulü için en az kaç milletvekilinin olumlu oyu gereklidir?", [
				"En az 200 milletvekili",
				"En az 301 milletvekili",
				"En az 360 milletvekili (beşte üç çoğunluk)",
				"En az 400 milletvekili",
				"515 milletvekili"
			], 2, "Anayasa m.175 gereğince bir anayasa değişikliği teklifinin TBMM’de kabul edilebilmesi için en az üye tam sayısının beşte üçü olan 360 milletvekilinin oyu şarttır.", "2709 s. Anayasa m. 175"),
			q2709(26, 15, "Orta", "1982 Anayasası m.2’de yer alan \"Laik Devlet\" ilkesi ile ilgili aşağıdakilerden hangisi yanlıştır?", [
				"Devletin resmi bir dininin olmaması",
				"Din ve vicdan özgürlüğünün devlet teminatı altında bulunması",
				"Kimsenin ibadete, dini ayin ve törenlere katılmaya zorlanamaması",
				"Dini kuralların devlet yönetiminde ve hukuk düzeninde doğrudan bağlayıcı kanun olarak uygulanması",
				"Kimsenin dini inanç ve kanaatlerinden dolayı kınanamaması"
			], 3, "Laik devlet düzeninde dini kurallar devlet yönetiminde ve hukuk kurallarının kaynağı olarak kullanılamaz.", "2709 s. Anayasa m. 2, 24"),
			q2709(26, 16, "İleri", "1982 Anayasası m.148/3 uyarınca Anayasa Mahkemesine bireysel başvuru yapabilmek için tüketilmesi zorunlu olan \"olağan kanun yolları\" arasında aşağıdakilerden hangisi yer almaz?", [
				"İstinaf ve temyiz kanun yolları",
				"İdari yargıda iptal ve tam yargı davaları ile temyiz yolları",
				"Anayasa Mahkemesine doğrudan dava açma yolu (Soyut norm denetimi)",
				"Vergi mahkemesi ve bölge idare mahkemesi kararlarına karşı kanun yolları",
				"Ceza mahkemelerinde istinaf ve temyiz mercii kararları"
			], 2, "Bireysel başvuru için adli ve idari yargıdaki olağan kanun yollarının tüketilmesi gerekir; soyut norm denetimi bireysel başvuru için bir olağan kanun yolu değildir.", "2709 s. Anayasa m. 148"),
			q2709(26, 17, "Orta", "1982 Anayasası m.175 uyarınca Cumhurbaşkanının TBMM tarafından kabul edilen anayasa değişikliğini halkoylamasına (referandum) sunması durumunda halkoylaması ne kadar süre içinde yapılır?", [
				"Halkoylaması kararının Resmî Gazete’de yayımlanmasını takip eden altmışıncı günden sonraki ilk pazar günü yapılır",
				"Kararın yayımından itibaren 15 gün içinde yapılır",
				"En geç 30 gün içinde yapılır",
				"Yıl sonundaki genel seçimlerle birlikte yapılır",
				"Bakanlar kurulu kararıyla belirlenen herhangi bir günde yapılır"
			], 0, "Anayasa m.175 uyarınca halkoylamasına sunulan anayasa değişiklikleri, Resmî Gazete’de yayımlanmasını takip eden altmışıncı günden sonraki ilk pazar günü halkoyuna sunulur.", "2709 s. Anayasa m. 175"),
			q2709(26, 18, "İleri", "1982 Anayasası m.2’de belirtilen \"Hukuk Devleti\" ilkesinin zorunlu unsurları arasında aşağıdakilerden hangisi yer almaz?", [
				"İdarenin her türlü eylem ve işlemine karşı yargı yolunun açık olması",
				"Hakimlik teminatı ve mahkemelerin bağımsızlığı",
				"Suç ve cezaların kanuniliği ile masumiyet karinesi",
				"İdarenin malvarlığının her türlü hacizden muaf tutulması ve yargı denetiminden bağışık olması",
				"Kanunların anayasaya uygunluğunun yargısal denetimi"
			], 3, "Hukuk devletinde idare her türlü eylem ve işleminden dolayı yargı denetimine tabidir; idarenin malvarlığının haczedilememesi kuralı icra hukuku istisnasıdır ancak hiçbir surette yargı denetiminden bağışık olamaz.", "2709 s. Anayasa m. 2, 125"),
			q2709(26, 19, "Orta", "1982 Anayasası m.174’te korunan inkılap kanunlarının anayasaya aykırılık iddialarına karşı koruma kalkanı hangi yıl anayasaya girmiştir?", [
				"1961 Anayasasında vardı, 1982 Anayasası da aynen benimsedi",
				"1982 Anayasasının ilk kabul edilen orijinal metninde m.174 olarak yer almıştır",
				"2001 yılında eklenmiştir",
				"2017 yılında eklenmiştir",
				"1995 yılında eklenmiştir"
			], 1, "İnkılap kanunlarının korunması ilkesi 1982 Anayasası’nın orijinal metninde m.174 olarak doğrudan yer almıştır.", "2709 s. Anayasa m. 174"),
			q2709(26, 20, "İleri", "1982 Anayasası m.175 uyarınca TBMM’de kabul edilen bir anayasa değişikliği kanunu Cumhurbaşkanınca onaylandıktan sonra Resmî Gazete’de yayımlanır; bu değişikliğin yürürlüğe girmesi ve halkoylaması süreciyle ilgili en kapsamlı anayasal kural hangisidir?", [
				"Doğrudan Resmî Gazete’de çıktığı gün yürürlüğe girer",
				"360–400 arası oyla kabul edilenler referanduma sunulur; kabul edilirse Cumhurbaşkanınca yayımlanır; 400 üzeri kabul edilenler Cumhurbaşkanınca onaylanıp yayımlanır veya isterse referanduma sunulur",
				"Referandumda %30 evet oyu yeterlidir",
				"Anayasa değişiklikleri sadece savaş döneminde yapılabilir",
				"Cumhurbaşkanı anayasa değişikliklerini veto edebilir"
			], 1, "Anayasa m.175 uyarınca 360–400 arası oyla kabul edilen değişiklikler referanduma sunulur; 400 ve üzerinde kabul edilenler onaylanır veya referanduma götürülebilir.", "2709 s. Anayasa m. 175")
		]
	},
	{
		id: "anayasa-2709-test-27",
		testNumber: 27,
		title: "Test 27 · Sosyal, Ekonomik ve Siyasi Haklar ve Ödevler",
		articleRange: "2709 s. Anayasa m. 35–65",
		focusSummary: "Mülkiyet Hakkı, Çalışma ve Sözleşme Hürriyeti, Sendika Kurma Hakkı, Toplu İş Sözleşmesi ve Grev Hakkı, Sosyal Güvenlik Hakkı, Eğitim ve Öğrenim Hakkı, Siyasi Haklar ve Ödevler (Seçme, Seçilme, Siyasi Parti Kurma).",
		durationMinutes: 25,
		questions: [
			q2709(27, 1, "Temel", "1982 Anayasası m.35 uyarınca \"Mülkiyet Hakkı\" ile ilgili aşağıdakilerden hangisi yanlıştır?", [
				"Herkes, mülkiyet ve miras haklarına sahiptir",
				"Bu haklar ancak kamu yararı amacıyla, kanunla sınırlanabilir",
				"Mülkiyet hakkının kullanılması toplum yararına aykırı olamaz",
				"Mülkiyet hakkı hiçbir surette ve hiçbir sebeple kamulaştırılamaz",
				"Mülkiyet hakkının kamu yararı amacıyla sınırlandırılması tazminat ilkelerine tabidir"
			], 3, "Anayasa m.35 uyarınca mülkiyet ve miras hakları kanunla sınırlanabilir; ayrıca kamu yararı amacıyla mülkiyet kamulaştırmaya tabi tutulabilir.", "2709 s. Anayasa m. 35"),
			q2709(27, 2, "Orta", "1982 Anayasası m.48 uyarınca \"Çalışma ve Sözleşme Hürriyeti\" kapsamında devletin ekonomik faaliyetleri düzenleme yetkisi nedir?", [
				"Devlet, özel teşebbüslerin faaliyetlerini tamamen yasaklayabilir",
				"Herkes, dilediği alanda çalışma ve sözleşme hürriyetine sahiptir; özel teşebbüs kurmak serbesttir ancak Devlet, özel teşebbüslerin millî ekonominin gereklerine ve sosyal amaçlara uygun yürümesini güvenlik ve kararlılık içinde çalışmasını sağlayıcı tedbirler alır",
				"Devlet hiçbir ekonomik tedbir alamaz, piyasa tamamen kuralsızdır",
				"Sadece devlet şirketleri sözleşme yapabilir, özel şahıslar sözleşme yapamaz",
				"Çalışma hürriyeti sadece devlet memurları için geçerlidir"
			], 1, "Anayasa m.48 gereğince herkes çalışma ve sözleşme hürriyetine sahiptir; devlet, millî ekonominin gereklerine ve sosyal amaçlara uygun olarak özel teşebbüslerin çalışmasını düzenler.", "2709 s. Anayasa m. 48"),
			q2709(27, 3, "İleri", "1982 Anayasası m.51 uyarınca \"Sendika Kurma Hakkı\" ve üyelik güvenceleriyle ilgili aşağıdakilerden hangisi doğrudur?", [
				"Çalışanlar ve işverenler önceden izin almaksızın sendika ve üst kuruluşlar kurma, bunlara serbestçe üye olma ve üyelikten serbestçe ayrılma hakkına sahiptir",
				"Hiç kimse bir sendikaya üye olmaya zorlanabilir",
				"Aynı zamanda ve aynı iş kolunda birden fazla sendikaya üye olmak serbesttir",
				"Memurlar sendika kuramazlar ve grev yapma hakkına sahiptirler",
				"İşçi ve işverenler ancak bakanlar kurulu izniyle sendika kurabilirler"
			], 0, "Anayasa m.51 uyarınca çalışanlar ve işverenler önceden izin almaksızın sendika ve üst kuruluşlar kurabilir, serbestçe üye olabilir ve ayrılabilirler.", "2709 s. Anayasa m. 51"),
			q2709(27, 4, "Orta", "1982 Anayasası m.54 uyarınca \"Grev ve Lokavt Hakkı\" ile ilgili aşağıdakilerden hangisi yanlıştır?", [
				"Toplu iş sözleşmesinin yapılması sırasında uyuşmazlık çıkması halinde işçiler grev hakkına sahiptir",
				"Siyasi amaçlı grev ve lokavt, dayanışma grev ve lokavtı, genel grev ve lokavt yapılamaz",
				"Grev hakkı hiçbir koşulda ve hiçbir iş kolunda yasaklanamaz",
				"Lokavtın yasaklanabileceği veya sınırlandırılabileceği haller kanunla düzenlenir",
				"Grev ve lokavtın kötüye kullanılmasının sonuçları kanunla düzenlenir"
			], 2, "Anayasa m.54 uyarınca can ve mal kurtarma gibi bazı hayati hizmet kollarında ve kanunla belirlenen yerlerde grev ve lokavt yasaklanabilir veya sınırlanabilir.", "2709 s. Anayasa m. 54"),
			q2709(27, 5, "Temel", "1982 Anayasası m.60 uyarınca \"Sosyal Güvenlik Hakkı\" ile ilgili anayasal hüküm nedir?", [
				"Herkes sosyal güvenlik hakkına sahiptir; Devlet, bu güvenliği sağlayacak gerekli tedbirleri alır ve teşkilatı kurar",
				"Sosyal güvenlik sadece sigorta primi ödeyen zengin kesime tanınan bir ayrıcalıktır",
				"Devlet sosyal güvenlik hizmetlerinden ücret almak zorundadır, ücretsiz hizmet veremez",
				"Sosyal güvenlik hakkı anayasal bir hak olmayıp tüzükle düzenlenir",
				"Yalnızca işçi statüsünde çalışanlar sosyal güvenlikten yararlanabilir"
			], 0, "Anayasa m.60 uyarınca herkes sosyal güvenlik hakkına sahiptir; Devlet, bu güvenliği sağlayacak gerekli tedbirleri alır ve teşkilatı kurar.", "2709 s. Anayasa m. 60"),
			q2709(27, 6, "İleri", "1982 Anayasası m.42 uyarınca \"Eğitim ve Öğrenim Hakkı ve Ödevi\" kapsamında devletin okullarla ilgili yükümlülüğü nedir?", [
				"İlköğretim kız ve erkek bütün vatandaşlar için zorunludur ve devlet okullarında parasızdır",
				"Eğitim ve öğretim sadece özel okullarda ücretli olarak yapılır",
				"Devlet ortaöğretimi de tamamen paralı hale getirebilir",
				"Kimse eğitim hakkından mahrum bırakılamaz; ancak devlet okullarında yabancı dilde eğitim zorunludur",
				"Eğitim kurumlarında din kültürü ve ahlak eğitimi zorunlu olmayıp isteğe bağlıdır"
			], 0, "Anayasa m.42 uyarınca ilköğretim, kız ve erkek bütün vatandaşlar için zorunludur ve devlet okullarında parasızdır.", "2709 s. Anayasa m. 42"),
			q2709(27, 7, "Orta", "1982 Anayasası m.67 uyarınca \"Seçme, Seçilme ve Siyasi Faaliyette Bulunma Hakları\" ile ilgili aşağıdakilerden hangisi yanlıştır?", [
				"Vatandaşlar, kanunda gösterilen şartlara uygun olarak seçme, seçilme ve bağımsız olarak veya bir siyasi parti içinde siyasi faaliyette bulunma hakkına sahiptir",
				"On sekiz yaşını dolduran her Türk vatandaşı seçme ve halkoylamasına katılma hakkına sahiptir",
				"Silâh altında bulunan er ve erbaşlar, askeri öğrencilerden taksirli suçlardan mahkum olanlar hariç askeri öğrenciler oy kullanamazlar",
				"Seçim kanunları, yönetimde istikrar ve temsilde adalet ilkelerini bağdaştıracak biçimde düzenlenir",
				"Yurtdışında bulunan Türk vatandaşlarının seçme ve seçilme hakkı Anayasa gereğince kesinlikle yasaklanmıştır"
			], 4, "Anayasa m.67/son fıkrasına göre yurt dışında bulunan Türk vatandaşlarının seçme ve seçilme haklarını kullanabilmeleri için kanun düzenleme yapar (yasaklanmış değildir).", "2709 s. Anayasa m. 67"),
			q2709(27, 8, "İleri", "1982 Anayasası m.68 uyarınca Siyasi Partilerin Uyacağı Esaslar kapsamında aşağıdakilerden hangisi yasaktır?", [
				"Siyasi partilerin tüzük ve programları devletin ülkesi ve milletiyle bölünmez bütünlüğüne, insan haklarına, demokratik ve lâik Cumhuriyet ilkelerine aykırı olamaz",
				"Siyasi partiler tüzüklerinde din veya tarikat esaslarına dayanmak amacıyla kurulabilirler",
				"Siyasi partiler yabancı devletlerden, uluslararası kuruluşlardan maddi yardım alamazlar",
				"Siyasi partilerin tüzük ve programları insan haklarına saygılı olmak zorundadır",
				"Siyasi partiler demokratik hayatın vazgeçilmez unsurlarıdır"
			], 1, "Anayasa m.68 uyarınca siyasi partilerin tüzük ve programlarının din veya tarikat esaslarına dayanması yasaktır.", "2709 s. Anayasa m. 68"),
			q2709(27, 9, "Orta", "1982 Anayasası m.69 gereğince bir siyasi partinin Anayasa Mahkemesince kapatılmasına karar verilebilmesi için hangi halin gerçekleşmesi gerekir?", [
				"Parti başkanının vergi borcunu ödememesi",
				"Siyasi partilerin m.68’de belirtilen odak haline gelmesi veya yabancı devletlerden yardım alması durumunda Yargıtay Cumhuriyet Başsavcısının açacağı dava üzerine Anayasa Mahkemesince temelli kapatılmasına karar verilir",
				"Cumhurbaşkanının doğrudan kararıyla parti kapatılabilir",
				"İçişleri bakanlığının genelgesiyle parti faaliyetten men edilebilir",
				"Parti üyelerinin yarısının istifa etmesiyle parti kendiliğinden kapanır"
			], 1, "Anayasa m.69 uyarınca siyasi partilerin kapatılması, Yargıtay Cumhuriyet Başsavcısının açacağı dava üzerine Anayasa Mahkemesince karara bağlanır.", "2709 s. Anayasa m. 69"),
			q2709(27, 10, "Temel", "1982 Anayasası m.74 uyarınca \"Dilekçe, Bilgi Edinme ve Kamu Denetçiliğine Başvurma Hakkı\" ile ilgili aşağıdakilerden hangisi doğrudur?", [
				"Vatandaşlar ve Türkiye’de ikamet eden yabancılar kendileriyle veya kamu ile ilgili dilek ve şikayetleriyle ilgili yetkili makamlara ve TBMM’ye yazı ile başvurma hakkına sahiptir",
				"Dilekçe hakkı sadece Türk vatandaşlarına tanınmış olup yabancılar bu haktan yararlanamaz",
				"Kamu Denetçiliği Kurumu Yargıtay’a bağlı olarak çalışır",
				"Dilekçelere yetkili makamlarca cevap verilmesi zorunlu değildir",
				"Bilgi edinme hakkı sadece devlet memurlarına tanınmıştır"
			], 0, "Anayasa m.74 uyarınca vatandaşlar ve karşılıklılık esasına gözetilmek kaydıyla Türkiye’de ikamet eden yabancılar dilekçe hakkına ve bilgi edinme hakkına sahiptir.", "2709 s. Anayasa m. 74"),
			q2709(27, 11, "İleri", "1982 Anayasası m.65 uyarınca \"Devletin Sosyal ve Ekonomik Ödevlerinin Sınırı\" ilkesi hangi mali kriterle sınırlandırılmıştır?", [
				"Devlet bu ödevleri ancak mali kaynaklarının yeterliliği ölçüsünde yerine getirir",
				"Devlet sosyal ve ekonomik hakları hiçbir sınır olmaksızın en üst düzeyde karşılamak zorundadır",
				"Sosyal haklar bütçeden bağımsız olarak uluslararası bağışlarla finanse edilir",
				"Devlet bu ödevleri yerine getiremezse mahkemelerce hapis cezası ile cezalandırılır",
				"Bu haklar mutlak haklar olup mali kaynak kuralına tabi değildir"
			], 0, "Anayasa m.65 uyarınca Devlet, sosyal ve ekonomik alanlarda Anayasa ile belirlenen görevlerini, malî kaynaklarının yeterliliği ölçüsünde yerine getirir.", "2709 s. Anayasa m. 65"),
			q2709(27, 12, "Orta", "1982 Anayasası m.56 uyarınca \"Sağlık Hizmetleri ve Çevrenin Korunması\" ile ilgili devletin yükümlülüğü nedir?", [
				"Devlet, herkesin beden ve ruh sağlığı içinde hayatını sürdürmesini sağlayacak tedbirleri alır; sağlıklı ve dengeli bir çevrede yaşama hakkını güvence altına alır",
				"Sağlık hizmetleri tamamen özel hastanelere devredilmiştir",
				"Çevre kirliliğini önlemek belediyelerin isteğe bağlı görevidir",
				"Devlet sadece büyükşehirlerde hastane açmakla yükümlüdür",
				"Sağlık hakkı anayasal bir hak olmayıp yönetmelikle düzenlenir"
			], 0, "Anayasa m.56 uyarınca herkes sağlıklı ve dengeli bir çevrede yaşama hakkına sahiptir; Devlet herkesin beden ve ruh sağlığını korumakla yükümlüdür.", "2709 s. Anayasa m. 56"),
			q2709(27, 13, "İleri", "1982 Anayasası m.50 uyarınca \"Çalışma Şartları ve Dinlenme Hakkı\" kapsamında kimler için özel korunma ve çalışma şartları öngörülmüştür?", [
				"Yalnızca erkek işçiler için",
				"Kimse yaşına, cinsiyetine ve gücüne uymayan işlerde çalıştırılamaz; küçükler, kadınlar ve bedenî ve ruhî yetersizliği olanlar çalışma şartları bakımından özel olarak korunurlar",
				"Yalnızca kamu görevlileri için",
				"Emekli olduktan sonra çalışanlar için",
				"Yabancı uyruklu işçiler için özel kanunlar yasaktır"
			], 1, "Anayasa m.50 gereğince kimse yaşına, cinsiyetine ve gücüne uymayan işlerde çalıştırılamaz; küçükler ve kadınlar ile bedenî ve ruhî yetersizliği olanlar özel olarak korunurlar.", "2709 s. Anayasa m. 50"),
			q2709(27, 14, "Orta", "1982 Anayasası m.53 uyarınca \"Toplu İş Sözleşmesi ve Toplu Sözleşme Hakkı\" çalışanlar açısından nasıl düzenlenmiştir?", [
				"Sadece işçi sendikaları toplu iş sözleşmesi yapabilir",
				"İşçiler ve kamu görevlileri, işverenleriyle toplu iş sözleşmesi yapma hakkına sahiptir; kamu görevlilerinin toplu sözleşme usulleri kanunla düzenlenir",
				"Toplu iş sözleşmesi hakkı 2010 Anayasa değişikliği ile kaldırılmıştır",
				"Sadece özel sektör çalışanları toplu sözleşme yapabilir",
				"Toplu sözleşme sadece bakanlar kurulu onayıyla geçerli olur"
			], 1, "Anayasa m.53 uyarınca işçiler ve kamu görevlileri toplu iş sözleşmesi hakkına sahiptir.", "2709 s. Anayasa m. 53"),
			q2709(27, 15, "İleri", "1982 Anayasası m.70 uyarınca \"Kamu Hizmetlerine Girme Hakkı\" ve hizmete alınma esasları bakımından aşağıdakilerden hangisi doğrudur?", [
				"Her Türk vatandaşı kamu hizmetlerine girme hakkına sahiptir; işe alınmada görevin gerektirdiği niteliklerden başka hiçbir ayrım gözetilemez",
				"Kamu hizmetine girmede siyasi parti üyeliği zorunlu tutulabilir",
				"Devlet memurları diledikleri siyasi partinin yönetim kurulunda görev alabilirler",
				"Yabancılar da Türk kamu hizmetlerinde asıl ve sürekli görevlere atanabilirler",
				"Kamu hizmetine girme hakkı sadece üniversite mezunlarına tanınmıştır"
			], 0, "Anayasa m.70 uyarınca her Türk vatandaşı kamu hizmetlerine girme hakkına sahiptir; hizmete alınmada görevin gerektirdiği niteliklerden başka hiçbir ayrım gözetilemez.", "2709 s. Anayasa m. 70"),
			q2709(27, 16, "Orta", "1982 Anayasası m.72 uyarınca \"Vatan Hizmeti\" her Türk vatandaşının hak ve ödevi olarak nasıl düzenlenmiştir?", [
				"Vatan hizmeti sadece vergi ödemekten ibarettir",
				"Silahlı Kuvvetlerde hizmet veya vatan hizmeti, her Türk’ün hak ve ödevidir; kanuna göre ne suretle yerine getirileceği kanunla düzenlenir",
				"Askerlik hizmeti tamamen isteğe bağlıdır",
				"Kadınlar için vatan hizmeti zorunlu kılınamaz",
				"Yabancılar da Türk vatan hizmetini yerine getirmek zorundadır"
			], 1, "Anayasa m.72 uyarınca vatan hizmeti, her Türk’ün hak ve ödevidir.", "2709 s. Anayasa m. 72"),
			q2709(27, 17, "İleri", "1982 Anayasası m.36 uyarınca \"Hak Arama Hürriyeti\" ve adil yargılanma hakkı kapsamında aşağıdakilerden hangisi doğrudur?", [
				"Herkes, meşru vasıta ve yollardan faydalanmak suretiyle yargı mercileri önünde davacı veya davalı olarak iddia ve savunma ile adil yargılanma hakkına sahiptir",
				"Hiç kimse avukat tutma hakkına sahip değildir",
				"Askeri mahkemelerin kararlarına karşı sivil mahkemelerde dava açılamaz kuralı anayasal bir zorunluluktur",
				"Hak arama hürriyeti olağanüstü hallerde tamamen ortadan kaldırılabilir",
				"Hiçbir mahkeme görev ve yetkisi dışındaki davaya bakamaz"
			], 0, "Anayasa m.36 uyarınca herkes meşru vasıta ve yollardan faydalanmak suretiyle yargı mercileri önünde iddia ve savunma ile adil yargılanma hakkına sahiptir.", "2709 s. Anayasa m. 36"),
			q2709(27, 18, "Orta", "1982 Anayasası m.41 uyarınca \"Ailenin Korunması ve Çocuk Hakları\" ile ilgili devletin sorumluluğu nedir?", [
				"Aile, Türk toplumunun temelidir ve Devlet, eşler arasında eşitliği ve çocukların korunmasını sağlayacak tedbirleri alır",
				"Devlet sadece babanın haklarını korumakla yükümlüdür",
				"Çocuk hakları uluslararası sözleşmelere bırakılmış olup anayasada yer almaz",
				"Aile hukuku tamamen örf ve adet kurallarına göre yürütülür",
				"Devlet aile kurumuna hiçbir mali destekte bulunamaz"
			], 0, "Anayasa m.41 uyarınca aile, Türk toplumunun temelidir ve eşler arasında eşitliğe dayanır. Devlet ailenin huzur ve refahı için gerekli tedbirleri alır.", "2709 s. Anayasa m. 41"),
			q2709(27, 19, "İleri", "1982 Anayasası m.57 uyarınca \"Konut Hakkı\" ile ilgili devletin ödevi nedir?", [
				"Devlet, herkesin konut ihtiyacını karşılayacak hibe binalar inşa etmek zorundadır",
				"Devlet, şehirlerin özelliklerini ve çevre şartlarını gözeten bir planlama çerçevesinde konut ihtiyacını karşılayacak tedbirleri alır, ayrıca toplu konut teşebbüslerini destekler",
				"Konut hakkı anayasal bir hak olmayıp sadece medeni kanun hükmüdür",
				"Devlet konut kiralarına doğrudan üst sınır getirmek zorundadır",
				"Konut hakkı sadece mülk sahibi olanlara tanınmıştır"
			], 1, "Anayasa m.57 uyarınca Devlet, şehirlerin özelliklerini ve çevre şartlarını gözeten bir planlama çerçevesinde konut ihtiyacını karşılayacak tedbirleri alır, toplu konut teşebbüslerini destekler.", "2709 s. Anayasa m. 57"),
			q2709(27, 20, "Orta", "1982 Anayasası m.64 uyarınca \"Sanatın ve Sanatçının Korunması\" devlet açısından nasıl düzenlenmiştir?", [
				"Devlet, sanat faaliyetlerini ve sanatçıyı korur; sanat eserlerinin ve sanatçının korunması için gerekli tedbirleri alır",
				"Sanat ve sanatçı tamamen ticari piyasa kurallarına terk edilmiştir",
				"Devlet sanatçılara maaş bağlamakla yükümlüdür",
				"Sanat eserleri ancak valilik izniyle sergilenebilir",
				"Anayasada sanatla ilgili herhangi bir hüküm bulunmamaktadır"
			], 0, "Anayasa m.64 uyarınca Devlet sanat faaliyetlerini ve sanatçıyı korur.", "2709 s. Anayasa m. 64")
		]
	},
	{
		id: "anayasa-2709-test-28",
		testNumber: 28,
		title: "Test 28 · Kişinin Hakları ve Ödevleri (Negatif Statü Hakları)",
		articleRange: "2709 s. Anayasa m. 17–34",
		focusSummary: "Kişi Dokunulmazlığı, Zorla Çalıştırma Yasağı, Kişi Hürriyeti ve Güvenliği, Özel Hayatın Gizliliği, Konut Dokunulmazlığı, Haberleşme Hürriyeti, Yerleşme ve Seyahat Hürriyeti, Din ve Vicdan Hürriyeti, Düşünce ve Kanaat Hürriyeti, Basın ve Yayın Hürriyeti, Toplantı ve Gösteri Yürüyüşü Düzenleme Hakkı.",
		durationMinutes: 25,
		questions: [
			q2709(28, 1, "Temel", "1982 Anayasası m.17 uyarınca \"Kişi Dokunulmazlığı, Maddi ve Manevi Varlığı\" ile ilgili aşağıdakilerden hangisi yanlıştır?", [
				"Herkes, yaşama hakkına ve maddi ve manevi varlığını koruma ve geliştirme hakkına sahiptir",
				"Meşru müdafaa hali, yakalama ve tutuklama kararlarının yerine getirilmesi hallerinde silah kullanımı sonucu meydana gelen ölümler yaşama hakkının istisnasıdır",
				"Kimseye işkence ve eziyet yapılamaz; kimse insan onuru ile bağdaşmayan bir cezaya veya muameleye tabi tutulamaz",
				"Ölüm cezası (idam) tamamen kaldırılmıştır",
				"Savaş halinde bile devlet istediği vatandaşı tıbbi deneylerde rızası olmadan kullanabilir"
			], 4, "Anayasa m.17/son fıkrasına göre tıbbi deneyler hariç, kimse rızası olmadan bilimsel ve tıbbi deneylere tabi tutulamaz.", "2709 s. Anayasa m. 17"),
			q2709(28, 2, "Orta", "1982 Anayasası m.19 uyarınca \"Kişi Hürriyeti ve Güvenliği\" kapsamında yakalanan veya tutuklanan kişiye haklarının bildirilmesi ve hâkim önüne çıkarılma süresi (normal suçlar için) ne kadardır?", [
				"En geç 12 saat içinde hâkim önüne çıkarılır",
				"Yakalanan veya tutuklanan kişiye, suçlanma sebepleri ve hakları derhal yazılı olarak bildirilir; toplu olarak işlenen suçlarda en geç dört gün içinde hakim önüne çıkarılır",
				"1 hafta içinde savcılığa sevk edilir",
				"24 saat içinde mahkum edilir",
				"Hakim kararı olmadan 1 ay gözetimde tutulabilir"
			], 1, "Anayasa m.19 uyarınca yakalanan veya tutuklanan kişilere sebepler bildirilir; normal suçlarda 48 saat, toplu suçlarda en çok 4 gün içinde hakim önüne çıkarılır.", "2709 s. Anayasa m. 19"),
			q2709(28, 3, "İleri", "1982 Anayasası m.20 uyarınca \"Özel Hayatın Gizliliği ve Korunması\" ile ev araması / üst araması kararı verme yetkisi hangi mercilere aittir?", [
				"Yalnızca polis müdürünün yazılı emriyle her an arama yapılabilir",
				"Usulüne göre verilmiş hakim kararı olmadıkça; gecikmesinde sakınca bulunan hallerde kanunla yetkili kılınmış merciin yazılı emri bulunmadıkça, kimsenin üstü, özel kağıtları ve eşyası aranamaz ve el konulamaz",
				"Belediye zabıtası her konuta dilediği an girebilir",
				"Özel hayatın gizliliği sadece evler için geçerlidir",
				"Cumhurbaşkanı kararnamesiyle herkesin telefonları izinsiz dinlenebilir"
			], 1, "Anayasa m.20 gereğince herkes özel hayatına saygı gösterilmesini isteme hakkına sahiptir; arama ve elkoyma için kural olarak hâkim kararı, gecikmesinde sakınca bulunan hallerde yetkili merciin yazılı emri şarttır.", "2709 s. Anayasa m. 20"),
			q2709(28, 4, "Temel", "1982 Anayasası m.21 uyarınca \"Konut Dokunulmazlığı\" ile ilgili olarak aşağıdakilerden hangisi doğrudur?", [
				"Kimsenin konutuna dokunulamaz; kanunla yetkili kılınmış merciin yazılı emri olmadıkça konuta girilemez, arama yapılamaz",
				"Konut dokunulmazlığı mutlak bir haktır, hiçbir istisnası yoktur",
				"Polis her gece arama emri olmaksızın şüpheli evlere girebilir",
				"Konut dokunulmazlığı sadece mülk sahiplerine tanınmıştır",
				"Konutlarda arama sadece jandarma tarafından yapılabilir"
			], 0, "Anayasa m.21 uyarınca kimsenin konutuna dokunulamaz; kanunla yetkili kılınmış merciin yazılı emri olmadıkça konuta girilemez, arama yapılamaz ve eşyaya el konulamaz.", "2709 s. Anayasa m. 21"),
			q2709(28, 5, "Orta", "1982 Anayasası m.22 uyarınca \"Haberleşme Hürriyeti\" ve haberleşmenin gizliliği ilkesinin istisnası nedir?", [
				"Haberleşme hiçbir şekilde ve hiçbir nedenle dinlenemez",
				"Millî güvenlik, kamu düzeni, suç işlenmesinin önlenmesi sebeplerinden biri veya birkaçına bağlı olarak hâkim kararı veya yetkili merciin yazılı emriyle haberleşme gizliliğine dokunulabilir",
				"Yalnızca Cumhurbaşkanının izniyle mektuplar okunabilir",
				"Sadece savaş zamanında haberleşme hürriyeti durdurulabilir",
				"İşverenler çalışanların tüm telefon görüşmelerini izinsiz dinleyebilir"
			], 1, "Anayasa m.22 uyarınca haberleşme hürriyeti esastır; milli güvenlik, kamu düzeni, suç önleme gibi nedenlerle hakim kararı veya gecikmesinde sakınca bulunan hallerde yetkili merciin yazılı emriyle haberleşmenin gizliliğine dokunulabilir.", "2709 s. Anayasa m. 22"),
			q2709(28, 6, "İleri", "1982 Anayasası m.23 uyarınca \"Yerleşme ve Seyahat Hürriyeti\" hangi şartlarda sınırlanabilir?", [
				"Seyahat hürriyeti hiçbir suretle sınırlanamaz",
				"Vatandaşın yurt dışına çıkma hürriyeti ancak suç soruşturması veya kovuşturması sebebiyle hâkim kararına bağlı olarak sınırlanabilir",
				"Valiler istedikleri zaman il sınırları içine girişleri tamamen yasaklayabilirler",
				"Yerleşme hürriyeti sadece devlet memurları için geçerlidir",
				"Yurtta vatandaşlık hakkından mahrum etme cezası serbesttir"
			], 1, "Anayasa m.23 gereğince yerleşme ve seyahat hürriyeti kanunla sınırlanabilir; vatandaşın yurt dışına çıkma hürriyeti ancak suç soruşturması veya kovuşturması sebebiyle hâkim kararına bağlı olarak sınırlanabilir.", "2709 s. Anayasa m. 23"),
			q2709(28, 7, "Temel", "1982 Anayasası m.24 uyarınca \"Din ve Vicdan Hürriyeti\" kapsamında aşağıdakilerden hangisi doğrudur?", [
				"Herkes, vicdan, dini inanç ve kanaat hürriyetine sahiptir; kimse ibadete, dini ayin ve törenlere katılmaya zorlanamaz, dini inanç ve kanaatlerinden dolayı kınanamaz",
				"Devlet okullarında din kültürü ve ahlak eğitimi dersi seçmeli olup almak zorunlu değildir",
				"Din ve vicdan hürriyeti olağanüstü hallerde tamamen askıya alınabilir",
				"Kimse dini inançlarını açıklayamaz",
				"Dini ibadetler sadece kapalı mekanlarda yapılabilir"
			], 0, "Anayasa m.24 uyarınca herkes vicdan, dini inanç ve kanaat hürriyetine sahiptir; ibadet, dini ayin ve törenler serbesttir.", "2709 s. Anayasa m. 24"),
			q2709(28, 8, "Orta", "1982 Anayasası m.25 uyarınca \"Düşünce ve Kanaat Hürriyeti\" ile ilgili aşağıdakilerden hangisi doğrudur?", [
				"Herkes, düşünce ve kanaat hürriyetine sahiptir; kimse düşünce ve kanaatlerini açıklamaya zorlanamaz, düşüncelerinden dolayı kınanamaz ve suçlanamaz",
				"Düşünceyi açıklama özgürlüğü her durumda sınırsızdır",
				"Devlet vatandaşların düşüncelerini önceden denetlemek zorundadır",
				"Sadece resmi ideolojiyi savunan düşünceler serbesttir",
				"Düşünce ve kanaatler ceza hukuku kapsamına giremez"
			], 0, "Anayasa m.25 uyarınca herkes düşünce ve kanaat hürriyetine sahiptir; kimse düşünce ve kanaatlerini açıklamaya zorlanamaz, düşünce ve kanaatleri nedeniyle kınanamaz.", "2709 s. Anayasa m. 25"),
			q2709(28, 9, "İleri", "1982 Anayasası m.26 uyarınca \"Düşünceyi Açma ve Yayma Hürriyeti\" hangi amaçlarla sınırlanabilir?", [
				"Yalnızca iktidar partisini eleştirmemek amacıyla",
				"Millî güvenlik, kamu düzeni, kamu güvenliği, Cumhuriyetin temel nitelikleri ve devletin ülkesi ve milleti ile bölünmez bütünlüğünün korunması, suç işlenmesinin önlenmesi",
				"Düşünceyi açıklama hürriyeti hiçbir sebeple sınırlanamaz",
				"Yalnızca bakanlar kurulu kararıyla süresiz yasaklanabilir",
				"Basın organlarının kararına bağlı olarak kısıtlanabilir"
			], 1, "Anayasa m.26 uyarınca herkes düşünce ve kanaatlerini açıklama ve yayma hürriyetine sahiptir; bu hürriyet millî güvenlik, kamu düzeni gibi nedenlerle sınırlanabilir.", "2709 s. Anayasa m. 26"),
			q2709(28, 10, "Orta", "1982 Anayasası m.28 uyarınca \"Basın Hürriyetleri\" ve sansür yasağıyla ilgili ilke nedir?", [
				"Basın hürdür, sansür edilemez; basımevi kurmak önceden izin almaya ve mali teminat yatırmaya bağlı tutulamaz",
				"Devlet bütün gazeteleri önceden denetlemek zorundadır",
				"Basımevleri ancak Valilik izniyle faaliyete geçebilir",
				"Basın özgürlüğü sadece devlet televizyonu için geçerlidir",
				"Gazeteciler haber kaynaklarını her durumda mahkemeye açıklamak zorundadır"
			], 0, "Anayasa m.28 uyarınca basın hürdür, sansür edilemez; basımevi kurmak önceden izin almaya ve mali teminat yatırmaya bağlı tutulamaz.", "2709 s. Anayasa m. 28"),
			q2709(28, 11, "İleri", "1982 Anayasası m.32 uyarınca \"Düzeltme ve Cevap Hakkı\" (Tekzip) hangi şartlarda kullanılır?", [
				"Düzeltme ve cevap hakkı ancak mahkeme kararıyla gazeteye gönderilebilir",
				"Düzeltme ve cevap hakkı, ancak kişilerin şeref ve haysiyetine dokunulması veya kendileriyle ilgili gerçeğe aykırı yayınlar yapılması hallerinde tanınır ve kanunla düzenlenir",
				"Herhangi bir köşe yazısını beğenmeyen herkes düzeltme yazısı yayınlatmak zorundadır",
				"Düzeltme hakkı sadece bakanlar kuruluna tanınmıştır",
				"Basın organı tekzip yayınlamayı reddederse kapatılır"
			], 1, "Anayasa m.32 uyarınca düzeltme ve cevap hakkı, ancak kişilerin şeref ve haysiyetine dokunulmuş veya gerçeğe aykırı yayınlar yapılmış olması hallerinde tanınır.", "2709 s. Anayasa m. 32"),
			q2709(28, 12, "Temel", "1982 Anayasası m.33 uyarınca \"Dernek Kurma Hürriyeti\" ile ilgili aşağıdakilerden hangisi doğrudur?", [
				"Herkes, önceden izin almaksızın dernek kurma ve bunlara üye olma ya da üyelikten ayrılma hürriyetine sahiptir",
				"Dernek kurmak için mülki amirden önceden izin almak zorunludur",
				"Dernekler ancak mahkeme kararıyla kurulabilir",
				"Kamu görevlileri dernek kuramazlar",
				"Derneklerin mal varlığına devlet dilediği an el koyabilir"
			], 0, "Anayasa m.33 uyarınca herkes önceden izin almaksızın dernek kurma ve bunlara üye olma ya da üyelikten ayrılma hürriyetine sahiptir.", "2709 s. Anayasa m. 33"),
			q2709(28, 13, "İleri", "1982 Anayasası m.34 uyarınca \"Toplantı ve Gösteri Yürüyüşü Düzenleme Hakkı\" ile ilgili aşağıdakilerden hangisi yanlıştır?", [
				"Herkes, önceden izin almaksızın silahsız ve saldırısız toplantı ve gösteri yürüyüşü düzenleme hakkına sahiptir",
				"Toplantı ve gösteri yürüyüşü hakkı ancak milli güvenlik, kamu düzeni, suç işlenmesinin önlenmesi gibi sebeplerle kanunla sınırlanabilir",
				"Bu hakkın kullanılabilmesi için mülki amire önceden bildirimde bulunulması kanunla şart koşulabilir",
				"Toplantı ve gösteri yürüyüşü düzenlemek için valilikten en az 3 ay önceden ruhsat alınması zorunludur",
				"Silahsız ve saldırısız toplantılar izne bağlı tutulamaz"
			], 3, "Anayasa m.34 uyarınca toplantı ve gösteri yürüyüşü \"önceden izin almaksızın\" düzenlenebilir; valilikten ruhsat alınması şartı anayasaya aykırıdır.", "2709 s. Anayasa m. 34"),
			q2709(28, 14, "Orta", "1982 Anayasası m.38 uyarınca \"Suç ve Cezalara İlişkin Esaslar\" (Ceza Hukukunun Anayasal İlkeleri) arasında aşağıdakilerden hangisi yer almaz?", [
				"Kimse, işlendiği zaman yürürlükte bulunan kanunun suç saymadığı bir fiilden dolayı cezalandırılamaz",
				"Suçluluğu mahkeme kararınca sabit oluncaya kadar kimse suçlu sayılamaz",
				"Hiç kimse kendisini ve kanunda gösterilen yakınlarını suçlayan bir beyanda bulunmaya zorlanamaz",
				"Ölüm cezası ve genel müsadere cezası verilebilir",
				"Ceza ve ceza yerine geçen güvenlik tedbirleri ancak kanunla konulur"
			], 3, "Anayasa m.38 uyarınca ölüm cezası ve genel müsadere cezası verilemez.", "2709 s. Anayasa m. 38"),
			q2709(28, 15, "İleri", "1982 Anayasası m.38 uyarınca cezaların geriye yürümezliği ilkesinin istisnası var mıdır?", [
				"Evet, sıkıyönetim dönemlerinde çıkarılan kararnameler geçmişe yürüyebilir",
				"Hayır, ceza kanunları ve cezalar geçmişe yürümez; ancak suçun işlendiği zaman yürürlükte bulunan kanun ile sonradan yürürlükteki kanun hükümleri farklı ise failin lehine olan kanun uygulanır",
				"Cumhurbaşkanı kararnamesiyle geçmişe dönük suç ihdas edilebilir",
				"Uluslararası suçlarda geriye yürümezlik kuralı uygulanmaz",
				"Vergi cezaları her şartta geriye yürür"
			], 1, "Anayasa m.38/son fıkrasına göre suç işlendikten sonra yürürlüğe giren kanun failin lehine ise lehe olan kanun uygulanır.", "2709 s. Anayasa m. 38"),
			q2709(28, 16, "Orta", "1982 Anayasası m.19/son fıkrasına göre \"Yakalama veya tutuklanma şartlarına aykırı olarak hürriyeti kısıtlanan kişilerin uğradıkları zararlar Devletçe nasıl karşılanır?\"", [
				"Devlet tazminat ödemez",
				"Devlet, genel hükümlere göre uğradıkları maddi ve manevi zararları ödemekle yükümlüdür",
				"Zararlar sadece polis teşkilatının bütçesinden karşılanır",
				"Mahkûm olmamışsa hiçbir hak talep edemez",
				"Uluslararası mahkemelere başvurmadıkça tazminat ödenmez"
			], 1, "Anayasa m.19/son fıkrasına göre bu esaslar dışında bir işlemine tabi tutulan kişilerin uğradıkları zararlar, kanuna göre Devletçe tazmin edilir.", "2709 s. Anayasa m. 19/son"),
			q2709(28, 17, "İleri", "1982 Anayasası m.30 (2004 değişikliği sonrası) uyarınca kanuna uygun şekilde basın işletmesi olarak kurulan basımevi ve eklentileri ile basın araçlarının suç aleti olduğu gerekçesiyle akıbeti hakkında aşağıdakilerden hangisi doğrudur?", [
				"Valiliğin yazılı emriyle her an zapt ve müsadere edilebilir",
				"Suç aleti olduğu gerekçesiyle dahi zapt ve müsadere edilemez ve işletilmekten alıkonulamaz",
				"Savcılığın kararıyla derhal mühürlenebilir",
				"Yalnızca sulh ceza hâkimi kararıyla müsadere edilebilir",
				"Yalnızca sıkıyönetim komutanlığının kararıyla el konulabilir"
			], 1, "2004 Anayasa değişikliği ile m.30 mutlak koruma getirmiştir: Kanuna uygun şekilde basın işletmesi olarak kurulan basımevi ve eklentileri ile basın araçları, suç aleti olduğu gerekçesiyle zapt ve müsadere edilemez veya işletilmekten alıkonulamaz.", "2709 s. Anayasa m. 30"),
			q2709(28, 18, "Orta", "1982 Anayasası m.37 uyarınca \"Kanuni Hakim Güvencesi\" (Doğal Yargıç İlkesi) nasıl tanımlanmıştır?", [
				"Hiç kimse kanunen tabi olduğu mahkemeden başka bir merci önüne çıkarılamaz",
				"Herkes dilediği mahkemede yargılanmayı talep edebilir",
				"Mahkemeler cumhurbaşkanınca dava açılmadan kurulabilir",
				"Olağanüstü hallerde özel askeri mahkemeler sivil vatandaşları yargılayabilir",
				"Hakimler davanın tarafınca seçilebilir"
			], 0, "Anayasa m.37 uyarınca hiçbir kimse kanunen tabi olduğu mahkemeden başka bir merci önüne çıkarılamaz.", "2709 s. Anayasa m. 37"),
			q2709(28, 19, "İleri", "1982 Anayasası m.26 ve m.28 uyarınca yabancı devlet vatandaşlarına veya yabancı yayınlara karşı düşünceyi açıklama ve basın hürriyeti nasıl düzenlenmiştir?", [
				"Yabancıların Türkiye’de basın hürriyeti yoktur",
				"Yabancı devlet vatandaşlarının Türkiye’de yayın yapması kanunla yasaklanabilir",
				"Kanunla yabancı devletlerin basın ve yayım araçlarına ilişkin tedbirler, milli güvenlik ve kamu düzeni gerekçesiyle getirilebilir",
				"Yabancı basın araçları anayasa mahkemesinin özel iznine tabidir",
				"Yabancı basın Türkiye’de her türlü yayını yapma konusunda tam ve sınırsız dokunulmazlığa sahiptir"
			], 2, "Anayasa m.28 uyarınca yabancı devletlerin basım ve yayım araçlarının Türkiye’de faaliyet göstermesi kanunla belirlenen milli güvenlik ve kamu düzeni esaslarına bağlanabilir.", "2709 s. Anayasa m. 28"),
			q2709(28, 20, "Orta", "1982 Anayasası m.35 uyarınca mülkiyet hakkının kamu yararı amacıyla sınırlandırılması durumunda hangi anayasal ilke zorunludur?", [
				"Mülkiyet karşılıksız olarak devlete geçirilir",
				"Kamulaştırma bedeli ve özelleştirme tazminatları nakden ve peşin olarak ödenir",
				"Mülkiyet hakkı ancak cumhurbaşkanı bağışlarsa geri alınır",
				"Tazminat ödenmesi zorunlu değildir",
				"Bedeller taksitle 10 yılda ödenir"
			], 1, "Anayasa m.46 uyarınca kamulaştırma bedeli ve mülkiyetin kamu yararına alınmasında kural olarak bedelin nakden ve peşin ödenmesi esastır.", "2709 s. Anayasa m. 46")
		]
	},
	{
		id: "anayasa-2709-test-29",
		testNumber: 29,
		title: "Test 29 · Başlangıç Hükümleri, Genel Esaslar ve Anayasanın Bağlayıcılığı",
		articleRange: "2709 s. Anayasa Başlangıç ve m. 1–12",
		focusSummary: "Anayasa’nın Başlangıç Kısmının Hukuki Niteliği, Türkiye Devletinin Şekli, Cumhuriyetin Nitelikleri (m.2), Devletin Ülkesi, Milleti, Dili, Bayrağı, Milli Marşı ve Başkenti (m.3), Egemenlik ve Kullanılması (m.6), Kanun Önünde Eşitlik (m.10).",
		durationMinutes: 25,
		questions: [
			q2709(29, 1, "Temel", "1982 Anayasası’nın \"Başlangıç\" kısmı metne dahil midir ve hukuki bağlayıcılığı nedir?", [
				"Başlangıç kısmı sadece siyasi bir beyanname olup hukuki bağlayıcılığı yoktur",
				"Başlangıç kısmı Anayasa metnine dahildir ve Anayasa maddeleri gibi bağlayıcı hukuki niteliğe sahiptir",
				"Başlangıç kısmı sadece mahkemeler için tavsiye niteliğindedir",
				"Yalnızca Anayasa Mahkemesi kararlarında gerekçe olarak kullanılabilir, kanunlarda kullanılamaz",
				"Başlangıç kısmı 2017 değişikliğiyle metinden çıkarılmıştır"
			], 1, "Anayasa Mahkemesi içtihatlarına ve anayasa teorisine göre 1982 Anayasası’nın Başlangıç kısmı Anayasa metnine dahildir ve Anayasa maddeleri gibi tam hukuki bağlayıcılığa sahiptir.", "2709 s. Anayasa Başlangıç"),
			q2709(29, 2, "Orta", "1982 Anayasası m.1 gereğince Türkiye Devletinin şekli nedir?", [
				"Federal bir cumhuriyettir",
				"Türkiye Devleti bir Cumhuriyettir",
				"Parlamenter monarşidir",
				"Konfederasyon devletidir",
				"Başkanlık rejimiyle yönetilen federasyondur"
			], 1, "Anayasa m.1 hükmü şöyledir: \"Türkiye Devleti bir Cumhuriyettir.\"", "2709 s. Anayasa m. 1"),
			q2709(29, 3, "İleri", "1982 Anayasası m.4 gereğince Anayasa’nın hangi maddelerinin değiştirilmesi ve değiştirilmesinin teklif edilmesi dahi yasaklanmıştır?", [
				"Yalnızca m.1 (Devletin şekli)",
				"m.1, m.2 ve m.3 maddeleri",
				"m.1’den m.10’a kadar olan tüm maddeler",
				"Yalnızca m.2’de yer alan laiklik ilkesi",
				"Hiçbir madde değiştirilemezlik koruması altında değildir"
			], 1, "Anayasa m.4 uyarınca Anayasa’nın 1 inci maddesindeki Devletin şeklinin Cumhuriyet olduğu hakkındaki hüküm ile 2 nci maddesindeki Cumhuriyetin nitelikleri ve 3 üncü maddesi hükümleri değiştirilemez ve değiştirilmesi teklif edilemez.", "2709 s. Anayasa m. 4"),
			q2709(29, 4, "Temel", "1982 Anayasası m.6 uyarınca \"Egemenlik\" kime aittir ve nasıl kullanılır?", [
				"Egemenlik kayıtsız şartsız Cumhurbaşkanına aittir",
				"Egemenlik kayıtsız şartsız Milletindir; Türk Milleti, egemenliğini, Anayasanın koyduğu esaslara göre, yetkili organları eliyle kullanır",
				"Egemenlik uluslararası kuruluşlara devredilebilir",
				"Egemenlik doğrudan ordu komutanlarına aittir",
				"Egemenlik mahkemeler eliyle kullanılır"
			], 1, "Anayasa m.6 uyarınca egemenlik kayıtsız şartsız Milletindir.", "2709 s. Anayasa m. 6"),
			q2709(29, 5, "İleri", "1982 Anayasası m.10 uyarınca \"Kanun Önünde Eşitlik\" ilkesi ve \"Pozitif Ayrımcılık\" kuralı ile ilgili aşağıdakilerden hangisi doğrudur?", [
				"Hiç kimseye hiçbir şekilde ayrıcalık tanınamaz, pozitif ayrımcılık anayasaya aykırıdır",
				"Herkes, dil, ırk, renk, cinsiyet, siyasi düşünce vb. sebeplerle ayrım gözetilmeksizin kanun önünde eşittir; ancak çocuklar, yaşlılar, engelliler, harp ve vazife şehitlerinin dul ve yetimleri ile malul ve gaziler için alınacak tedbirler eşitlik ilkesine aykırı sayılmaz",
				"Kadınlar ve erkekler arasında pozitif ayrımcılık sadece özel hukuk sözleşmelerinde uygulanabilir",
				"Eşitlik ilkesi sadece Türk vatandaşları için geçerlidir",
				"Devlet memurları kanun önünde vatandaşlardan üstün statüdedir"
			], 1, "Anayasa m.10 gereğince herkes kanun önünde eşittir; çocuklar, yaşlılar, engelliler, harp ve vazife şehitlerinin dul ve yetimleri ile malul ve gaziler için alınacak tedbirler eşitlik ilkesine aykırı sayılmaz.", "2709 s. Anayasa m. 10"),
			q2709(29, 6, "Orta", "1982 Anayasası m.11 uyarınca \"Anayasanın Bağlayıcılığı ve Üstünlüğü\" ilkesi hangi organları ve kişileri bağlar?", [
				"Yalnızca mahkemeleri ve savcıları bağlar",
				"Anayasa hükümleri, yasama, yürütme ve yargı organlarını, idare makamlarını ve diğer kuruluş ve kişileri bağlayan temel kanundur",
				"Yalnızca idari makamların uyması zorunludur",
				"Cumhurbaşkanlığı kararnamesi anayasadan üstündür",
				"Anayasa hükümleri tavsiye niteliğindedir"
			], 1, "Anayasa m.11 uyarınca Anayasa hükümleri, yasama, yürütme ve yargı organlarını, idare makamlarını ve diğer kuruluş ve kişileri bağlayan temel hukuk kurallarıdır.", "2709 s. Anayasa m. 11"),
			q2709(29, 7, "İleri", "1982 Anayasası m.3 uyarınca Türkiye Devletinin bayrağı, milli marşı, dili ve başkentiyle ilgili anayasal hüküm nasıldır?", [
				"Bayrağı, şekli kanununda belirtilen, beyaz ay yıldızlı al bayraktır; milli marşı İstiklal Marşıdır; dili Türkçedir; başkenti Ankara’dır",
				"Bayrağı kırmızı zemin üzerine beyaz ay yıldızlı bayraktır, başkenti İstanbul’dur",
				"Milli marşı her 10 yılda bir yenilenir",
				"Devletin dili Türkçe olmakla birlikte bölgelerde ikinci resmi dil kullanılabilir",
				"Başkentin Ankara olduğu kanunla değiştirilebilir"
			], 0, "Anayasa m.3 uyarınca Türkiye Devletinin ülkesi ve milletiyle bölünmez bütünlüğü, dili Türkçe, bayrağı şekli kanununda belirtilen beyaz ay yıldızlı al bayrak, millî marşı \"İstiklal Marşı\", başkenti Ankara’dır.", "2709 s. Anayasa m. 3"),
			q2709(29, 8, "Orta", "1982 Anayasası m.5 gereğince \"Devletin Temel Amaç ve Görevleri\" arasında aşağıdakilerden hangisi yer almaz?", [
				"Türk milletinin bağımsızlığını ve bütünlüğünü korumak",
				"Cumhuriyeti ve demokrasiyi korumak",
				"Kişilerin ve toplumun refah, huzur ve mutluluğunu sağlamak",
				"Devletin ekonomik alanda tüm ticari işletmeleri tek başına işletmesini zorunlu kılmak",
				"Kişinin temel hak ve hürriyetlerini, sosyal hukuk devleti ve adalet ilkeleriyle bağdaşmayacak surette sınırlayan engelleri kaldırmak"
			], 3, "Anayasa m.5 uyarınca devletin temel amaç ve görevleri arasında özel ticari işletmelerin yasaklanması yer almaz.", "2709 s. Anayasa m. 5"),
			q2709(29, 9, "İleri", "1982 Anayasası m.7 uyarınca \"Yasama Yetkisi\" nasıl kullanılır ve devredilebilir mi?", [
				"Yasama yetkisi Türk Milleti adına TBMM’nindir ve devredilemez",
				"Yasama yetkisi Cumhurbaşkanlığı kararnamesiyle yürütme organına devredilebilir",
				"Yasama yetkisi Bakanlar Kurulu ile ortaklaşa kullanılır",
				"Yargı organları da kanun çıkarma yetkisine sahiptir",
				"Yasama yetkisi valiliklere devredilebilir"
			], 0, "Anayasa m.7 gereğince yasama yetkisi Türk Milleti adına TBMM’nindir ve devredilemez.", "2709 s. Anayasa m. 7"),
			q2709(29, 10, "Orta", "1982 Anayasası m.8 uyarınca \"Yürütme Yetkisi ve Görevi\" hangi makam tarafından, nasıl kullanılır ve yerine getirilir?", [
				"Yürütme yetkisi ve görevi, Başbakan ve Bakanlar Kurulu tarafından kullanılır",
				"Yürütme yetkisi ve görevi, Cumhurbaşkanı tarafından Anayasaya ve kanunlara uygun olarak kullanılır ve yerine getirilir",
				"Yürütme yetkisi TBMM tarafından doğrudan kullanılır",
				"Yürütme yetkisi Yargıtay başsavcısının denetiminde valiliklerce yürütülür",
				"Yürütme yetkisi özerk kurullar tarafından kullanılır"
			], 1, "Anayasa m.8 uyarınca yürütme yetkisi ve görevi, Cumhurbaşkanı tarafından Anayasaya ve kanunlara uygun olarak kullanılır ve yerine getirilir.", "2709 s. Anayasa m. 8"),
			q2709(29, 11, "İleri", "1982 Anayasası m.9 uyarınca \"Yargı Yetkisi\" Türk Milleti adına hangi organlar tarafından kullanılır?", [
				"Bağımsız ve tarafsız mahkemeler tarafından kullanılır",
				"Cumhurbaşkanı ve Adalet Bakanlığı tarafından kullanılır",
				"TBMM ve Anayasa Mahkemesi tarafından kullanılır",
				"Yalnızca Yargıtay ve Danıştay genel kurullarınca kullanılır",
				"Askeri mahkemeler ve idari kurullarca kullanılır"
			], 0, "Anayasa m.9 uyarınca yargı yetkisi, Türk Milleti adına bağımsız ve tarafsız mahkemeler tarafından kullanılır.", "2709 s. Anayasa m. 9"),
			q2709(29, 12, "Temel", "1982 Anayasası m.6/3 hükmüne göre hiçbir kimse veya organ kaynağını Anayasadan almayan bir devlet yetkisi kullanamaz; bu ilke anayasa hukukunda hangi temel esasla ifade edilir?", [
				"Sınırsız takdir yetkisi ilkesi",
				"Yetki paralelliği ilkesi",
				"Anayasal yetki ilkesi (Kaynağını Anayasadan almayan yetki yasağı)",
				"İdari vesayet ilkesi",
				"Merkezden yönetim ilkesi"
			], 2, "Anayasa m.6/3 gereğince hiçbir kimse veya organ, kaynağını Anayasadan almayan bir devlet yetkisi kullanamaz (Anayasal yetki / sınırlı yetki ilkesi).", "2709 s. Anayasa m. 6/3"),
			q2709(29, 13, "Orta", "1982 Anayasası m.2’de yer alan \"Atatürk Milliyetçiliğine Bağlılık\" kavramı hangi anayasal koruma rejimine tabidir?", [
				"Sadece geçici bir maddedir",
				"Cumhuriyetin nitelikleri arasında m.2’de yer alır ve m.4 gereğince değiştirilmesi teklif dahi edilemez",
				"Yalnızca dış politika belgelerinde geçerlidir",
				"Bakanlar kurulu kararıyla kaldırılabilir",
				"Anayasa mahkemesince değiştirilebilir"
			], 1, "Atatürk milliyetçiliğine bağlı devlet anlayışı Anayasa m.2’de yer alır ve m.4 uyarınca değiştirilemezlik koruması altındadır.", "2709 s. Anayasa m. 2, 4"),
			q2709(29, 14, "İleri", "1982 Anayasası m.10 uyarınca kadınlar ve erkekler eşit haklara sahiptir hükmüne 2004 yılında eklenen cümlenin özü nedir?", [
				"Devlet, bu eşitliğin yaşama geçmesini sağlamakla yükümlüdür. Bu maksatla alınacak tedbirler eşitlik ilkesine aykırı olarak yorumlanamaz",
				"Kadınlar çalışma hayatından tamamen men edilebilir",
				"Erkekler her alanda üstün haklara sahiptir",
				"Eşitlik ilkesi sadece siyasi haklarda geçerlidir",
				"Kadınların seçme seçilme hakkı eşlerinin iznine bağlıdır"
			], 0, "2004 yılında Anayasa m.10’a eklenen fıkra ile pozitif ayrımcılığın eşitlik ilkesine aykırı olmayacağı hükme bağlanmıştır.", "2709 s. Anayasa m. 10"),
			q2709(29, 15, "Orta", "1982 Anayasası Başlangıç kısmında belirtilen \"Milli Egemenlik\" anlayışı ve temel felsefe ile ilgili aşağıdakilerden hangisi yanlıştır?", [
				"Milli egemenliğin yansıması olarak hiç kimseye imtiyaz tanınamaz",
				"Atatürk’ün belirlediği milliyetçilik anlayışı ve medeniyetçilik hedefi esastır",
				"Egemenlik hakkı ilahi bir kaynağa dayanır",
				"Hürriyetçi demokrasi ve insan haklarına saygı esastır",
				"Vatandaşların hak ve hürriyetlerinin korunması vurgulanır"
			], 2, "1982 Anayasası laik ve demokratik bir anayasa olup egemenlik ilahi bir kaynağa değil, kayıtsız şartsız Millete dayanır.", "2709 s. Anayasa Başlangıç"),
			q2709(29, 16, "İleri", "1982 Anayasası m.12 gereğince temel hak ve hürriyetlerin niteliği ve kötüye kullanılamaması bakımından bireyin hakları ne anlama gelir?", [
				"Herkes, kişiliğine bağlı, dokunulmaz, devredilmez, vazgeçilmez temel hak ve hürriyetlere sahiptir",
				"Temel haklar devlet tarafından bireylere bağışlanmış geçici lütuflardır",
				"Temel haklar dilediği zaman devlet başkanı tarafından askıya alınabilir",
				"Birey temel haklarından dilediği gibi sözleşmeyle tamamen vazgeçebilir",
				"Haklar sadece vergi ödeyenler için geçerlidir"
			], 0, "Anayasa m.12 uyarınca herkes, kişiliğine bağlı, dokunulmaz, devredilmez, vazgeçilmez temel hak ve hürriyetlere sahiptir.", "2709 s. Anayasa m. 12"),
			q2709(29, 17, "Orta", "1982 Anayasası m.2’de belirtilen \"Demokratik Devlet\" ilkesinin kurumsal gerekleri arasında aşağıdakilerden hangisi yer almaz?", [
				"Serbest ve adil seçimler",
				"Siyasi pluralizm",
				"Temel hak ve özgürlüklerin güvence altında olması",
				"Siyasi iktidarın tek bir kişi tarafından denetlenmeden ömür boyu kullanılması",
				"Yargı bağımsızlığı ve kuvvetler ayrılığı"
			], 3, "Demokratik devlet ilkesi, iktidarın serbest seçimlerle, kuvvetler ayrılığı ve denetlenebilirlik ilkeleri içinde kullanılmasını zorunlu kılar.", "2709 s. Anayasa m. 2"),
			q2709(29, 18, "İleri", "1982 Anayasası m.3’ün koruduğu başkent, bayrak ve milli marş gibi kurumsal unsurların değiştirilmesi teklif edilebilir mi?", [
				"Evet, referandumla değiştirilebilir",
				"Hayır, m.4 gereğince m.3’te yer alan başkent, bayrak, milli marş ve dil hükümleri değiştirilemez ve değiştirilmesi teklif dahi edilemez",
				"Sadece TBMM üçte iki çoğunlukla değiştirebilir",
				"Bakanlar kurulu kararıyla başkent başka şehre taşınabilir",
				"Anayasa Mahkemesinin izniyle mümkündür"
			], 1, "Anayasa m.4 uyarınca m.3’te yer alan hükümler değiştirilemez ve değiştirilmesi teklif dahi edilemez.", "2709 s. Anayasa m. 3, 4"),
			q2709(29, 19, "Orta", "1982 Anayasası m.6/2 gereğince egemenliğin kullanılması hususunda anayasal kural nasıldır?", [
				"Egemenlik hiçbir surette hiçbir kişiye, zümreye veya sınıfa devredilemez; hiçbir kimse veya organ kaynağını Anayasadan almayan bir devlet yetkisi kullanamaz",
				"Egemenlik padişah soyundan gelenlere devredilebilir",
				"Egemenlik hakkı uluslararası şirketlere ihale edilebilir",
				"Meclis başkanı dilediği zaman egemenlik yetkisini tek başına kullanabilir",
				"Egemenlik askeri konsey tarafından kullanılır"
			], 0, "Anayasa m.6/2 uyarınca egemenlik, hiçbir surette hiçbir kişiye, zümreye veya sınıfa devredilemez.", "2709 s. Anayasa m. 6/2"),
			q2709(29, 20, "İleri", "1982 Anayasası m.2’de sayılan \"İnsan Haklarına Dayanan Devlet\" kavramı ile ilgili anayasal felsefe nedir?", [
				"Devletin temel amacının insan haklarını korumak, kollamak ve haklara saygılı bir hukuk düzeni kurmak olduğu esasıdır",
				"İnsan hakları sadece yabancılara tanınan bir haktır",
				"Devlet dilediği zaman insan haklarını tamamen kaldırabilir",
				"İnsan hakları anayasal metinlerde yer almaz",
				"İnsan hakları sadece ekonomik alanda geçerlidir"
			], 0, "Anayasa m.2 uyarınca Türkiye Cumhuriyeti insan haklarına dayanan bir hukuk devletidir.", "2709 s. Anayasa m. 2")
		]
	},
	{
		id: "anayasa-2709-test-30",
		testNumber: 30,
		title: "Test 30 · 1982 Anayasası Kaymakamlık Sınavı Büyük Sentez ve Genel Tekrar",
		articleRange: "2709 s. Anayasa Tamamı (Kapsamlı Sentez)",
		focusSummary: "Yasama, Yürütme, Yargı, Temel Haklar, Mali Hükümler ve Anayasal Rejimin Tamamını Kapsayan Üst Düzey Kaymakamlık Akademik Soru Sentezi.",
		durationMinutes: 30,
		questions: [
			q2709(30, 1, "İleri", "1982 Anayasası sistematiği bütün olarak ele alındığında, yasama dokunulmazlığı, Cumhurbaşkanı cezai sorumluluğu ve Anayasa Mahkemesi üyelik süreleri bakımından aşağıdakilerden hangisi doğrudur?", [
				"Milletvekili dokunulmazlığı süresizdir; Cumhurbaşkanı Yüce Divanda yargılanamaz; AYM üyeleri ömür boyu görev yapar",
				"Milletvekili dokunulmazlığı geçici olup Meclis kararıyla kaldırılabilir; Cumhurbaşkanı hakkında üye tam sayısının 2/3 oyuyla Yüce Divan kararı alınabilir; AYM üyeleri 12 yıl için seçilir",
				"Cumhurbaşkanı sadece Anayasa Mahkemesi kararıyla görevden alınabilir; AYM üyeleri her 4 yılda bir yenilenir",
				"Yasama dokunulmazlığı sadece bakanlar için geçerlidir",
				"AYM kararlarına karşı AİHS nezdinde itiraz edilemez"
			], 1, "Genel sentez: Yasama dokunulmazlığı geçici ve kaldırılabilir niteliktedir; Cumhurbaşkanı cezai sorumluluğunda Yüce Divana sevk 400 (2/3) oyla olur; AYM üyeleri 12 yıl için seçilir ve yeniden seçilemezler.", "2709 s. Anayasa m. 83, 105, 147"),
			q2709(30, 2, "İleri", "1982 Anayasası uyarınca normlar hiyerarşisinde \"Kanun, Cumhurbaşkanlığı Kararnamesi, Milletlerarası Andlaşma ve Yönetmelik\" arasındaki ilişki dikkate alındığında aşağıdakilerden hangisi yanlıştır?", [
				"Yönetmelikler kanunlara ve CBK’lere aykırı olamaz",
				"Usulüne göre yürürlüğe konulmuş temel haklara ilişkin milletlerarası andlaşmalar ile kanunların çatışmasında milletlerarası andlaşma hükümleri esas alınır",
				"Olağan Cumhurbaşkanlığı kararnameleri kanunlarda açıkça düzenlenen konularda çıkarılabilir",
				"Kanun ile olağan CBK aynı konuyu farklı düzenlediğinde kanun hükümleri uygulanır",
				"Anayasa değişiklikleri normlar hiyerarşisinin en tepesinde yer alan Anayasa hükümlerine tabidir"
			], 2, "Olağan Cumhurbaşkanlığı kararnameleri \"kanunda açıkça düzenlenen konularda çıkarılamaz\" (m.104); dolayısıyla bu ifade yanlıştır.", "2709 s. Anayasa m. 104, 90"),
			q2709(30, 3, "İleri", "1982 Anayasası uyarınca Anayasa Mahkemesinin denetim yetkileri ve başvuru yolları (Soyut norm denetimi, somut norm denetimi ve bireysel başvuru) bakımından aşağıdakilerden hangisi doğrudur?", [
				"Bireysel başvuru yoluyla kanunların iptali doğrudan istenebilir",
				"Somut norm denetimi (itiraz yolu) sadece Yargıtay başsavcısının başvurusuyla yapılabilir",
				"Soyut norm denetiminde (iptal davası) Cumhurbaşkanı, en çok üyeye sahip iki siyasi parti grubu ve üye tam sayısının en az beşte biri milletvekili dava açabilir",
				"Anayasa Mahkemesi ilk derece mahkemesi sıfatıyla tüm ceza davalarına bakabilir",
				"AYM kararları sadece idari makamları bağlar, mahkemeleri bağlamaz"
			], 2, "Soyut norm denetiminde (iptal davası) yetkili özneler m.148/150’de sınırlı olarak sayılmıştır.", "2709 s. Anayasa m. 148, 150"),
			q2709(30, 4, "İleri", "1982 Anayasası m.119 ve m.15 uyarınca Olağanüstü Hal (OHAL) rejiminde çıkarılan kararnameler ve temel hakların durdurulması rejimiyle ilgili aşağıdakilerden hangisi doğrudur?", [
				"OHAL döneminde çıkarılan kararnameler anayasa mahkemesince esastan ve şekilden denetlenebilir",
				"OHAL kararnameleriyle kişinin maddi ve manevi varlığının bütünlüğü tamamen askıya alınabilir",
				"OHAL döneminde çekirdek haklara (yaşama hakkı, maddi/manevi bütünlük, din vicdan hürriyeti, suç ve cezaların geriye yürümezliği) dokunulamaz ve milletlerarası hukuki yükümlülükler ihlal edilemez",
				"OHAL kararnamelerinin TBMM onayına sunulması zorunlu değildir",
				"OHAL ilan etme yetkisi TBMM’ye aittir"
			], 2, "Anayasa m.15 ve m.119 uyarınca OHAL döneminde çıkarılan kararnamelerde çekirdek haklara dokunulamaz.", "2709 s. Anayasa m. 15, 119"),
			q2709(30, 5, "İleri", "1982 Anayasası m.159 uyarınca Hâkimler ve Savcılar Kurulu (HSK) ile ilgili aşağıdakilerden hangisi doğrudur?", [
				"Kurulun başkanı Yargıtay Birinci Başkanıdır ve üyeleri ömür boyu görev yapar",
				"Kurul 13 üyeden oluşur, Adalet Bakanı doğal başkandır, iki daire halinde çalışır ve meslekten çıkarma dışındaki kararlarına karşı yargı yolu kapalıdır",
				"HSK kararlarına karşı Anayasa Mahkemesine bireysel başvuru yapılamaz, tüm kararları yargı denetimine açıktır",
				"Kurul üyelerinin tamamı TBMM tarafından seçilir",
				"Kurul doğrudan başbakana bağlı olarak çalışır"
			], 1, "HSK 13 üyeli, Adalet Bakanı başkanlığında iki daireli anayasal kuruldur; meslekten çıkarma dışındaki kararları yargı denetimi dışındadır.", "2709 s. Anayasa m. 159"),
			q2709(30, 6, "İleri", "1982 Anayasası m.161 ve m.162 uyarınca bütçe ve kesinhesap süreçlerinde Cumhurbaşkanı ile TBMM’nin yetkileri bakımından aşağıdakilerden hangisi doğrudur?", [
				"Bütçe kanun teklifini TBMM hazırlar, Cumhurbaşkanı onaylar",
				"Bütçe kanun teklifi malî yıl başından en az 75 gün önce Cumhurbaşkanınca TBMM’ye sunulur; kesinhesap kanun teklifi ise mali yılın sonundan başlayarak en geç 6 ay sonra sunulur",
				"Kesinhesap raporunu Sayıştay değil, doğrudan Maliye Bakanlığı hazırlar ve TBMM’ye sunar",
				"Bütçe komisyonunda milletvekilleri harcama artırıcı ödenek teklif edebilirler",
				"Bütçenin süresinde kabul edilememesi durumunda hükümet düşer"
			], 1, "Anayasa m.161 ve m.162 uyarınca bütçe teklifi 75 gün önce sunulur; kesinhesap teklifi mali yıl sonundan itibaren en geç 6 ay sonra Cumhurbaşkanınca verilir.", "2709 s. Anayasa m. 161, 162"),
			q2709(30, 7, "İleri", "1982 Anayasası m.175 uyarınca Anayasa Değişikliği kanunlarının kabulü ve halkoylaması (referandum) nisapları açısından aşağıdakilerden hangisi doğrudur?", [
				"300 milletvekilinin oyuyla anayasa değiştirilebilir",
				"360 ile 400 arasında kabul edilen anayasa değişiklikleri Cumhurbaşkanınca halkoylamasına sunulur; 400 ve üzerinde kabul edilenler ise Cumhurbaşkanınca onaylanabilir veya isterse halkoylamasına sunulabilir",
				"Tüm anayasa değişikliklerinde halkoylaması zorunludur",
				"Anayasa değişiklikleri referandumda %30 oyla kabul edilir",
				"Cumhurbaşkanı anayasa değişikliği teklifini TBMM’ye sunabilir"
			], 1, "Anayasa m.175 uyarınca 360–400 arası kabul zorunlu referandum; 400 ve üstü ise Cumhurbaşkanının takdirine bağlı (veya onaya) tabidir.", "2709 s. Anayasa m. 175"),
			q2709(30, 8, "İleri", "1982 Anayasası m.2 ve m.4 hükümleri dikkate alındığında, Cumhuriyetin temel nitelikleri ve değiştirilemezlik ilkesiyle ilgili aşağıdakilerden hangisi doğrudur?", [
				"m.1, m.2 ve m.3 maddeleri değiştirilemez ve değiştirilmesi teklif dahi edilemez",
				"Anayasa Mahkemesi kararıyla m.2’deki laiklik ilkesi değiştirilebilir",
				"TBMM üye tam sayısının dörtte üçüyle anayasanın değiştirilemez maddeleri değiştirilebilir",
				"Sadece 1. madde değiştirilemez koruma altındadır",
				"İnkılap kanunları anayasanın değiştirilemez maddeleriyle aynı statüdedir"
			], 0, "Anayasa m.4 gereğince m.1, m.2 ve m.3 maddeleri değiştirilemez ve değiştirilmesi teklif dahi edilemez.", "2709 s. Anayasa m. 4"),
			q2709(30, 9, "İleri", "1982 Anayasası m.127 kapsamında mahalli idarelerin (il özel idaresi, belediye, köy) statüsü ve merkezi idare ile ilişkileri bakımından aşağıdakilerden hangisi yanlıştır?", [
				"Mahalli idarelerin karar organları seçmenler tarafından seçilerek oluşturulur",
				"Merkezi idare, mahalli idareler üzerinde idari vesayet yetkisine sahiptir",
				"Mahalli idarelerin seçilmiş organlarının organlık sıfatını kaybetmesi kesin mahkeme kararıyla gerçekleşir",
				"Mahalli idarelerin kurulması ancak Cumhurbaşkanlığı kararnamesiyle olur, kanun gerekmez",
				"Mahalli idarelerin görev ve yetkileri kanunla düzenlenir"
			], 3, "Anayasa m.127 uyarınca mahalli idareler ancak \"kanunla\" kurulan kamu tüzel kişileridir.", "2709 s. Anayasa m. 127"),
			q2709(30, 10, "İleri", "1982 Anayasası m.135 kapsamında kamu kurumu niteliğindeki meslek kuruluşları ile ilgili aşağıdakilerden hangisi doğrudur?", [
				"Bu kuruluşlar siyasi partiler kurabilir ve seçimlerde aday gösterebilirler",
				"Kanunla kurulan, organları üyelerince yargı gözetimi altında seçilen kamu tüzel kişileridir; amaçları dışındaki faaliyetlerde bulunamazlar",
				"Üyelik zorunlu olmayıp tamamen isteğe bağlıdır",
				"Denetimleri doğrudan Sayıştay tarafından bütçe hesabı şeklinde yapılır",
				"Bu kuruluşların başkanı Adalet Bakanınca atanır"
			], 1, "Anayasa m.135 gereğince kamu kurumu niteliğindeki meslek kuruluşları kanunla kurulur, organları yargı gözetiminde seçilir ve amaçları dışındaki siyasi faaliyetlerde bulunamazlar.", "2709 s. Anayasa m. 135"),
			q2709(30, 11, "İleri", "1982 Anayasası m.130 ve m.131 uyarınca üniversiteler ve Yükseköğretim Kurulu (YÖK) ile ilgili aşağıdakilerden hangisi doğrudur?", [
				"Üniversiteler devlet idaresine tam bağımlı olup bilimsel özerkliğe sahip değildir",
				"YÖK anayasal bir kurul olup, yükseköğretim kurumlarını planlamak ve koordine etmekle görevlidir; üniversiteler ise bilimsel özerkliğe haiz kamu tüzel kişileridir",
				"Rektörler üniversite öğrencilerinin oylarıyla doğrudan seçilir",
				"YÖK üyelerinin tamamı Yargıtay tarafından seçilir",
				"Üniversiteler kanunla değil, yönetmelikle kurulur"
			], 1, "Anayasa m.130 ve m.131 uyarınca üniversiteler bilimsel ve idari özerkliğe sahip kamu tüzel kişileridir; YÖK ise yükseköğretim sistemini planlayan anayasal üst kuruldur.", "2709 s. Anayasa m. 130, 131"),
			q2709(30, 12, "İleri", "1982 Anayasası m.79 uyarınca Yüksek Seçim Kurulu (YSK) ile ilgili aşağıdakilerden hangisi doğrudur?", [
				"YSK kararlarına karşı Anayasa Mahkemesine bireysel başvuru yapılabilir",
				"YSK, Yargıtay ve Danıştay genel kurullarınca kendi üyeleri arasından gizli oyla seçilen üyelerden oluşur; kararları kesindir, aleyhine başka bir merciye başvurulamaz",
				"YSK üyelerini doğrudan Cumhurbaşkanı atar",
				"YSK kararları TBMM tarafından veto edilebilir",
				"YSK bir idari kurul olup kararlarına karşı Danıştayda iptal davası açılabilir"
			], 1, "Anayasa m.79 uyarınca YSK, Yargıtay ve Danıştay üyeleri arasından seçilen üyelerden oluşur; kararları kesindir, aleyhine hiçbir mercie başvurulamaz.", "2709 s. Anayasa m. 79"),
			q2709(30, 13, "İleri", "1982 Anayasası m.160 uyarınca Sayıştay’ın anayasal konumu ve işlevi nedir?", [
				"Sayıştay, adli yargı alanında temyiz incelemesi yapan yüksek mahkemedir",
				"Sayıştay, merkezi yönetim bütçesini TBMM adına denetleyen ve mahalli idare hesaplarını kesin hükme bağlayan yüksek denetim organıdır",
				"Sayıştay üyelerini Cumhurbaşkanı seçer",
				"Sayıştay raporları doğrudan bağlayıcı olmayıp tavsiye niteliğindedir",
				"Sayıştay sadece siyasi partilerin mali denetimini yapar"
			], 1, "Anayasa m.160 uyarınca Sayıştay, merkezi yönetim bütçesini TBMM adına denetler ve hesapları kesin hükme bağlar.", "2709 s. Anayasa m. 160"),
			q2709(30, 14, "İleri", "1982 Anayasası m.158 uyarınca Uyuşmazlık Mahkemesi hangi yargı kollarındaki görev ve hüküm uyuşmazlıklarını kesin olarak çözer?", [
				"Yalnızca ceza ve hukuk mahkemeleri arasındakileri",
				"Adli ve idari yargı mercileri arasındaki görev ve hüküm uyuşmazlıklarını",
				"Sayıştay ile Danıştay arasındakileri",
				"Yüksek Seçim Kurulu ile Anayasa Mahkemesi arasındakileri",
				"Sadece iş mahkemeleri ile vergi mahkemeleri arasındakileri"
			], 1, "Anayasa m.158 uyarınca Uyuşmazlık Mahkemesi, adli ve idari yargı mercileri arasındaki görev ve hüküm uyuşmazlıklarını kesin olarak çözer.", "2709 s. Anayasa m. 158"),
			q2709(30, 15, "İleri", "1982 Anayasası m.148 uyarınca Anayasa Mahkemesinin Yüce Divan sıfatıyla yargıladığı kişiler arasında aşağıdakilerden hangisi YER ALMAZ?", [
				"Cumhurbaşkanı ve Cumhurbaşkanı yardımcıları",
				"Bakanlar ve TBMM Başkanı",
				"Genelkurmay Başkanı ve Kuvvet Komutanları",
				"Belediye başkanları ve büyükşehir belediye başkanları",
				"Yargıtay Birinci Başkanı"
			], 3, "Belediye başkanları Yüce Divanda yargılanmazlar.", "2709 s. Anayasa m. 148"),
			q2709(30, 16, "İleri", "1982 Anayasası m.148/3 uyarınca bireysel başvuru (anayasa şikayeti) müessesesi Türk hukukuna hangi yıl ve hangi yöntemle girmiştir?", [
				"1982 orijinal anayasa metninde vardı",
				"2010 Anayasa Değişikliği ile m.148’e eklenmiştir",
				"2017 Anayasa Değişikliği ile eklenmiştir",
				"1995 Anayasa Değişikliği ile eklenmiştir",
				"2001 Anayasa Değişikliği ile eklenmiştir"
			], 1, "Bireysel başvuru 2010 Anayasa Değişikliği ile m.148’e eklenmiştir.", "2709 s. Anayasa m. 148/3"),
			q2709(30, 17, "İleri", "1982 Anayasası m.13 gereğince temel hak ve hürriyetlerin sınırlanmasında temel ölçütlerden biri olan \"Ölçülülük İlkesi\" hangi unsurları ihtiva eder?", [
				"Elverişlilik, gereklilik ve orantılılık",
				"Süreklilik, aleniyet ve eşitlik",
				"Kanunilik, idari vesayet ve kesinlik",
				"Geriye yürümezlik ve kazanılmış hak",
				"Mutlaklık ve takdir yetkisi"
			], 0, "Ölçülülük ilkesi elverişlilik, gereklilik ve orantılılık unsurlarından oluşur.", "2709 s. Anayasa m. 13"),
			q2709(30, 18, "İleri", "1982 Anayasası m.74 uyarınca \"Kamu Denetçiliği Kurumu\" (Ombudsmanlık) hangi yüksek organa bağlı olarak görev yapar?", [
				"Cumhurbaşkanlığına bağlıdır",
				"Türkiye Büyük Millet Meclisine (TBMM) bağlı olarak çalışır",
				"Adalet Bakanlığına bağlıdır",
				"Anayasa Mahkemesine bağlıdır",
				"Başbakanlığa bağlıdır"
			], 1, "Anayasa m.74 gereğince Kamu Denetçiliği Kurumu Türkiye Büyük Millet Meclisine bağlı olarak kurulan bir denetim kurumudur.", "2709 s. Anayasa m. 74"),
			q2709(30, 19, "İleri", "1982 Anayasası m.152 uyarınca somut norm denetimi (itiraz yolu) sürecinde mahkemenin AYM’ye başvurması durumunda en çok ne kadar süre içinde karar verilmezse mahkeme davasını yürürlükteki kanuna göre sonuçlandırır?", [
				"1 ay içinde",
				"3 ay içinde",
				"5 ay içinde",
				"6 ay içinde",
				"1 yıl içinde"
			], 2, "Anayasa m.152 gereğince AYM, işin kendisine gelişinden başlamak üzere beş (5) ay içinde karar vermezse mahkeme davayı yürürlükteki kanun hükümlerine göre sonuçlandırır.", "2709 s. Anayasa m. 152"),
			q2709(30, 20, "İleri", "1982 Anayasası bütünüyle değerlendirildiğinde, \"Hukuk Devleti\" ilkesinin en yetkin ve somut anayasal güvenceleri arasında aşağıdakilerden hangisi yer almaz?", [
				"İdarenin her türlü eylem ve işlemine karşı yargı yolunun açık olması",
				"Hakimlik teminatı ve mahkemelerin bağımsızlığı",
				"Suç ve cezaların kanuniliği ile masumiyet karinesi",
				"İdari makamların yargı kararlarını geciktirerek veya değiştirerek uygulama yetkisi",
				"Anayasa Mahkemesi tarafından yapılan soyut ve somut norm denetimi"
			], 3, "Hukuk devletinde idari makamların yargı kararlarını değiştirme veya geciktirme yetkisi kesinlikle yoktur; aksine m.138/son gereği kararlara aynen uymak zorundadırlar.", "2709 s. Anayasa m. 2, 11, 125, 138")
		]
	}
];
var ALL_2709_QUESTIONS = ANAYASA_2709_TEST_PACKS.flatMap((pack) => pack.questions);
export { ANAYASA_2709_TEST_PACKS as n, ALL_2709_QUESTIONS as t };
