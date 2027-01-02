import { n as ANAYASA_2709_TEST_PACKS, t as ALL_2709_QUESTIONS } from "./data-q-anayasa2709-PjnkdHpB.js";
import { n as ANAYASA_KARMA_TEST_PACKS, t as ALL_ANAYASA_KARMA_QUESTIONS } from "./data-q-anayasaKarma-CD-2NW05.js";
import { a as ALL_SOSYO_EKONOMIK_QUESTIONS, c as IL_IDARESI_5442_TEST_PACKS, i as INKILAP_TEST_PACKS, n as TURKCE_TEST_PACKS, o as SOSYO_EKONOMIK_TEST_PACKS, r as ALL_INKILAP_QUESTIONS, s as ALL_5442_QUESTIONS, t as ALL_TURKCE_QUESTIONS } from "./data-q-gygk-C2gP7fHn.js";
import { n as ALL_IDARE13_TEST_PACKS, r as IDARE_LAW_TEST_PACKS_BY_CODE, t as ALL_IDARE13_QUESTIONS } from "./data-q-idare-c-sK-KVnca.js";
import { n as ALL_MAHALLI7_TEST_PACKS, r as MAHALLI_LAW_TEST_PACKS_BY_CODE, t as ALL_MAHALLI7_QUESTIONS } from "./data-q-mahalli-b-CzKlGx_R.js";
import { n as ALL_ANAYASA10_TEST_PACKS, r as ANAYASA_LAW_TEST_PACKS_BY_CODE, t as ALL_ANAYASA10_QUESTIONS } from "./data-q-anayasa10-DmlcqvUg.js";
import { n as ALL_IDARI_YAPI_TEST_PACKS, r as IDARI_YAPI_LAW_TEST_PACKS_BY_CODE, t as ALL_IDARI_YAPI_QUESTIONS } from "./data-q-idariyapi-b-DT0oIXxi.js";
import { i as DEMOKRATIKLESME_KARMA_TEST_PACKS, n as ALL_DEMOKRATIKLESME_TEST_PACKS, r as DEMOKRATIKLESME_LAW_TEST_PACKS_BY_CODE, t as ALL_DEMOKRATIKLESME_QUESTIONS } from "./data-q-demokratiklesme-D4FGcK7i.js";
import { n as ALL_EKONOMI_TEST_PACKS, r as EKONOMI_LAW_TEST_PACKS_BY_CODE, t as ALL_EKONOMI_QUESTIONS } from "./data-q-ekonomi-qx1WgaTl.js";
import { n as BASE_GENEL_DENEME_PACKS, r as GENEL_DENEME_PACKS, t as ALL_GENEL_DENEME_QUESTIONS } from "./data-q-deneme-2-BqKnJpBL.js";
// src/utils/packDifficulty.ts
/**
* Classifies any test pack into either 'kolay' (Kolay Seviye) or 'kaymakamlik' (Kaymakamlık / İleri Düzey).
*
* - For 2709 Anayasa: Tests 21–29 are the only packs containing 'Temel' level recall questions (temel > 0),
*   whereas Tests 01–20 and Test 30 consist exclusively of 'Orta' and 'İleri' level academic questions.
* - For all other laws: A pack is classified as 'kolay' only when 'Temel' questions outnumber 'İleri'
*   questions, make up at least 35% of the pack, and have concise introductory justifications (<= 180 chars avg).
*   Balanced or case-study heavy packs remain in 'kaymakamlik'.
*/
function getPackDifficultyStats(pack, lawCode) {
	const total = pack.questions.length;
	let temel = 0;
	let orta = 0;
	let ileri = 0;
	let explanationLenSum = 0;
	for (const q of pack.questions) {
		if (q.difficulty === "Temel") temel += 1;
		else if (q.difficulty === "Orta") orta += 1;
		else if (q.difficulty === "İleri") ileri += 1;
		explanationLenSum += q.explanation.length;
	}
	const avgExplanationLength = total > 0 ? Math.round(explanationLenSum / total) : 0;
	const isEasyTier = (lawCode ?? (pack.id.startsWith("anayasa-2709-") ? "2709" : "")) === "2709" ? temel > 0 : total > 0 && temel > ileri && temel / total >= .35 && avgExplanationLength <= 180;
	return {
		temel,
		orta,
		ileri,
		total,
		avgExplanationLength,
		tier: isEasyTier ? "kolay" : "kaymakamlik",
		isEasyTier,
		tierLabel: isEasyTier ? "Kolay Seviye" : "Kaymakamlık Düzeyi"
	};
}
function splitPacksByDifficulty(packs, lawCode) {
	const advancedPacks = [];
	const easyPacks = [];
	for (const pack of packs) if (getPackDifficultyStats(pack, lawCode).isEasyTier) easyPacks.push(pack);
	else advancedPacks.push(pack);
	return {
		advancedPacks,
		easyPacks
	};
}
// src/data/questions/gygk.ts
var GYGK_QUESTIONS = [
	{
		id: "turkce-01",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 1,
		difficulty: "İleri",
		stem: "Kamu yönetiminde kalıcı reformlar, yalnızca mevzuat metinlerini değiştirmekle değil; kurum içi alışkanlıkların \"kalıplarını kırmakla\" ve sahadaki uygulayıcıların \"elini taşın altına koymasıyla\" hayata geçirilebilir. Bu cümledeki tırnak içinde verilen sözlerin cümleye kattığı anlamlar aşağıdakilerin hangisinde sırasıyla doğru verilmiştir?",
		options: [
			"Yürürlükteki kanunları iptal etmek – hukuki yaptırıma katlanmak",
			"Yerleşik ve katılaşmış tutumları aşmak – sorumluluk ve risk üstlenerek harekete geçmek",
			"Bürokratik hiyerarşiyi ortadan kaldırmak – yetki devrini reddetmek",
			"Kurumsal belleği sıfırlamak – mali yükümlülükleri paylaşmak",
			"Klasik denetim yöntemlerini sertleştirmek – görev paylaşımından kaçınmak"
		],
		correctIndex: 1,
		explanation: "\"Kalıplarını kırmak\" yerleşik, alışılmış ve değişime direnen davranış biçimlerini aşmak anlamına gelir; \"elini taşın altına koymak\" ise zor bir süreçte bizzat sorumluluk ve risk üstlenerek katkı sunmayı ifade eder."
	},
	{
		id: "turkce-02",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 2,
		difficulty: "İleri",
		stem: "Aşağıdaki cümlelerin hangisinde yazım yanlışı vardır?",
		options: [
			"Valilikçe yayımlanan genelgedeki hükümler yarınki koordinasyon toplantısında ele alınacak.",
			"Mademki komisyon raporu tamamlandı, öyleyse teklifi encümene sevk edebiliriz.",
			"Bölgedeki altyapı eksikliklerini giderebilmek için olağanüstü ödenek talep edildi.",
			"Yönetmelik değişikliği pekçok taşra biriminin çalışma usulünü doğrudan etkilemektedir.",
			"Cumhurbaşkanlığı kararnamesiyle kurulan ofislerin görev dağılımı yeniden belirlendi."
		],
		correctIndex: 3,
		explanation: "\"Pek çok\" belgisiz sıfatı TDK Yazım Kılavuzu uyarınca daima ayrı yazılır (\"pekçok\" bitişik yazımı yanlıştır); \"mademki\" kalıplaşmış bağlaç olduğu için bitişik, \"altyapı\" birleşik isim olarak bitişik yazılır.",
		legalBasis: "TDK Yazım Kılavuzu"
	},
	{
		id: "turkce-03",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 3,
		difficulty: "İleri",
		stem: "Aşağıdaki cümlelerin hangisinde büyük harflerin yazımı veya kesme işaretinin kullanımıyla ilgili bir yanlışlık yapılmıştır?",
		options: [
			"5442 sayılı İl İdaresi Kanunu’nun 11. maddesi valiye kolluk konusunda geniş yetkiler tanır.",
			"İçişleri Bakanlığına sunulan teftiş raporu ilgili daire başkanlığınca incelendi.",
			"Türkiye Büyük Millet Meclisinin 1 Ekim tarihli birleşiminde bütçe takvimi açıklandı.",
			"Resmi Gazete’de yayımlanan yönetmeliğin yürürlük tarihi ayrıca belirtilmemiştir.",
			"Danıştay İdari Dava Daireleri Kurulu’nun son içtihadı uygulamada birlik sağladı."
		],
		correctIndex: 4,
		explanation: "TDK Yazım Kılavuzu uyarınca kurum, kuruluş, kurul, birleşim, oturum ve iş yeri adlarına gelen ekler kesme işaretiyle ayrılmaz; \"Danıştay İdari Dava Daireleri Kurulunun\" şeklinde bitişik yazılmalıdır; kanun adlarına gelen ekler ise özel ad kapsamında kesme işaretiyle ayrılır (\"İl İdaresi Kanunu’nun\" doğrudur).",
		legalBasis: "TDK Yazım Kılavuzu"
	},
	{
		id: "turkce-04",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 4,
		difficulty: "İleri",
		stem: "Aşağıdaki cümlelerin hangisinde noktalama işaretlerinin kullanımıyla ilgili bir yanlışlık vardır?",
		options: [
			"Yeni düzenleme; belediyelerin imar yetkilerini, mali disiplin esaslarını ve denetim süreçlerini yeniden tanımladı.",
			"İlçe idare kurulu üyeleri şunlardır: Kaymakam, Yazı İşleri Müdürü, Malmüdürü ve diğer şube başkanları.",
			"Yönetim kurulu başkanın önerisini tartıştı, ancak oylamayı bir sonraki oturuma bıraktı.",
			"Anayasa Mahkemesi, Danıştay ve Sayıştay; kamu hukukunda farklı denetim işlevleri üstlenen organlardır.",
			"Mevzuat metinleri açık, anlaşılır ve tutarlı olursa; idari uygulamadaki tereddütler de kendiliğinden ortadan kalkar."
		],
		correctIndex: 4,
		explanation: "Şart ekinden (-sa/-se) sonra virgül veya noktalı virgül konmaz (\"olursa;\" kullanımı yanlıştır); diğer seçeneklerde sıralı cümleleri ayırmak için bağlaç öncesi virgül ve açıklama öncesi iki nokta doğru kullanılmıştır.",
		legalBasis: "TDK Noktalama İşaretleri"
	},
	{
		id: "turkce-05",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 5,
		difficulty: "İleri",
		stem: "Aşağıdaki cümlelerin hangisinde dil bilgisi (bağlaşıklık) kaynaklı bir anlatım bozukluğu vardır?",
		options: [
			"Toplantıda alınan kararların sahada eksiksiz uygulanması için tüm birimlere genelge gönderildi.",
			"Yeni düzenlemeyle hem merkezi idarenin denetim gücü artırıldı hem de yerel yönetimlerin mali özerkliği korundu.",
			"Müfettişlerin hazırladığı kapsamlı rapor, kurumdaki aksaklıkları açıkça ortaya koydu ve giderilmesini sağladı.",
			"Yatırım izleme birimi, projelerin ödenek durumunu aylık dönemler halinde düzenli olarak takip etmektedir.",
			"Kaymakamlık makamına yapılan başvuruların büyük bölümü yasal süresi içinde sonuçlandırıldı."
		],
		correctIndex: 2,
		explanation: "C seçeneğinde \"aksaklıkları açıkça ortaya koydu ve (aksaklıkların) giderilmesini sağladı\" biçiminde tamlayan eksikliği vardır; \"aksaklıkları\" nesnesi ikinci yüklemin isim tamlamasına tamlayan olamadığından anlatım bozukluğu oluşmuştur."
	},
	{
		id: "turkce-06",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 6,
		difficulty: "İleri",
		stem: "(I) Normlar hiyerarşisi yalnızca kuralların şekli üstünlüğünü gösteren soyut bir piramit değildir. (II) Aynı zamanda idarenin takdir yetkisinin hukuki sınırlarını belirleyen somut bir güvence mekanizmasıdır. (III) Nitekim alt düzeydeki bir düzenleyici işlem, dayandığı kanunun amacını aşan yeni bir sınırlama getiremez. (IV) Cumhuriyet döneminde idari teşkilatın modernleştirilmesi amacıyla yabancı uzmanlara çok sayıda rapor hazırlatılmıştır. (V) Bu çerçevede yönetmeliklerin kanuna uygunluğu, hukuk devleti ilkesinin ayrılmaz bir parçası olarak yargısal denetime tabidir.\nNumaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?",
		options: [
			"I",
			"II",
			"III",
			"IV",
			"V"
		],
		correctIndex: 3,
		explanation: "I, II, III ve V numaralı cümleler normlar hiyerarşisinin idari işlemler üzerindeki bağlayıcılığını ve yargısal denetimini işlemektedir; IV numaralı cümle ise tarihsel idari reform raporlarına geçerek paragrafın bütünlüğünü bozmaktadır."
	},
	{
		id: "turkce-07",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 7,
		difficulty: "İleri",
		stem: "\"İdari istikrarın sağlanamadığı bir sistemde, en kusursuz hazırlanmış kanun metinleri bile uygulayıcıların yorum farklılıkları arasında işlevini yitirmeye mahkûmdur.\" Bu cümleden kesin olarak çıkarılabilecek yargı aşağıdakilerden hangisidir?",
		options: [
			"Kanunların teknik açıdan mükemmel olması, uygulamada ortaya çıkacak sorunları tek başına önleyemez.",
			"Uygulayıcıların yorum yetkisi tamamen kaldırılmadıkça idari istikrar tesis edilemez.",
			"İdari istikrar, yalnızca mevzuat metinlerinin sadeleştirilmesi yoluyla güçlendirilebilir.",
			"Yorum farklılıklarının ortaya çıkmasının tek nedeni kanun yapım tekniğindeki hatalardır.",
			"Mevzuat değişikliklerinin sıklığı, yargı kararlarının tutarlılığını doğrudan ortadan kaldırır."
		],
		correctIndex: 0,
		explanation: "Cümlede idari istikrar olmadığında \"en kusursuz hazırlanmış kanun metinlerinin bile\" yorum farkları arasında işlevini yitireceği vurgulanmaktadır; dolayısıyla iyi bir kanun metni tek başına uygulama başarısını garanti etmez."
	},
	{
		id: "turkce-08",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 8,
		difficulty: "İleri",
		stem: "Kamu görevlilerinin karar alma süreçlerinde yalnızca şekli hukuka uymaları yetmez; aynı zamanda hakkaniyet duygusunu gözetmeleri, yerel koşulların özgünlüğünü hesaba katmaları ve alınan kararın toplumsal maliyetini öngörmeleri beklenir. Zira kâğıt üzerinde hukuka uygun görünen bir tedbir, zamanlaması yanlış seçildiğinde telafisi güç mağduriyetlere yol açabilir. Bu parçada nitelikli bir kamu yöneticisiyle ilgili aşağıdakilerden hangisine değinilmemiştir?",
		options: [
			"Mevzuata biçimsel uygunlukla yetinmemesi gerektiğine",
			"Görev yaptığı bölgenin kendine özgü şartlarını değerlendirmesine",
			"Uygulanacak kararın doğuracağı toplumsal sonuçları önceden hesaplamasına",
			"Doğru kararı uygun zamanlama ile hayata geçirmesinin önemine",
			"Kurum içi hiyerarşik denetim raporlarını kamuya açık biçimde yayımlamasına"
		],
		correctIndex: 4,
		explanation: "Metinde şekli hukukla yetinmeme (A), yerel koşulları gözetme (B), toplumsal maliyeti öngörme (C) ve zamanlamanın önemi (D) vurgulanmıştır; denetim raporlarının kamuya yayımlanmasına dair bir ifade yer almamaktadır."
	},
	{
		id: "turkce-09",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 9,
		difficulty: "İleri",
		stem: "\"Taşra teşkilatındaki koordinasyon eksikliklerini gidermek amacıyla hazırlanan kapsamlı yönerge, ilgili bakanlık birimlerinin görüşleri alındıktan sonra valiliklere ivedilikle gönderildi.\"\nBu cümlenin ögeleri aşağıdakilerin hangisinde sırasıyla doğru verilmiştir?",
		options: [
			"Zarf tümleci – Özne – Dolaylı tümleç – Zarf tümleci – Yüklem",
			"Özne – Zarf tümleci – Dolaylı tümleç – Zarf tümleci – Yüklem",
			"Belirtisiz nesne – Zarf tümleci – Dolaylı tümleç – Yüklem",
			"Özne – Dolaylı tümleç – Zarf tümleci – Belirtili nesne – Yüklem",
			"Zarf tümleci – Özne – Zarf tümleci – Dolaylı tümleç – Yüklem"
		],
		correctIndex: 1,
		explanation: "Edilgen yüklem \"gönderildi\"; gönderilen ne? \"Taşra teşkilatındaki koordinasyon eksikliklerini gidermek amacıyla hazırlanan kapsamlı yönerge\" (sözde özne); ne zaman? \"ilgili bakanlık birimlerinin görüşleri alındıktan sonra\" (zarf tümleci); nereye? \"valiliklere\" (dolaylı tümleç); nasıl? \"ivedilikle\" (zarf tümleci)."
	},
	{
		id: "turkce-10",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 10,
		difficulty: "İleri",
		stem: "Aşağıdaki cümlelerin hangisinde \"ünlü düşmesi\", \"ünsüz benzeşmesi\" ve \"ünsüz yumuşaması\" ses olaylarının üçü de bir arada görülmektedir?",
		options: [
			"Kaymakamlık binasının girişindeki danışma masası vatandaşların işlerini kolaylaştırıyor.",
			"Kanun tasarısındaki ayrıntılar incelendikten sonra komisyon kararını açıklayacağız.",
			"İlçe merkezinden ayrılmadan önce muhtarlarla son durumu değerlendirdik.",
			"Sözleşmenin feshine ilişkin karar tebliğ edildiğinde itiraz süreci başlayacaktır.",
			"Yönetmelik hükmünün uygulanmasında ortaya çıkan tereddütler kısa sürede giderildi."
		],
		correctIndex: 1,
		explanation: "B seçeneğinde \"ayır-ıntı -> ayrıntı\" sözcüğünde ünlü düşmesi; \"incele-n-dik-ten\" sözcüğünde d -> t ünsüz benzeşmesi; \"açıkla-y-acak-ız -> açıklayacağız\" sözcüğünde k -> ğ ünsüz yumuşaması yer almaktadır."
	},
	{
		id: "turkce-11",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 11,
		difficulty: "İleri",
		stem: "\"Yürürlüğe giren yeni düzenleme, taşradaki yetki karmaşasını ortadan kaldırarak hizmetlerin daha hızlı sunulmasını hedefliyor.\"\nBu cümleyle ilgili aşağıdaki yargılardan hangisi yanlıştır?",
		options: [
			"Yapısı bakımından içinde fiilimsi bulunan girişik birleşik cümledir.",
			"Üç farklı fiilimsi türünün (isim-fiil, sıfat-fiil, zarf-fiil) tamamı kullanılmıştır.",
			"Yüklemi geçişli ve etken çatılı bir fiildir.",
			"\"Yürürlüğe\" sözcüğü yapım eki almış türemiş bir isimdir.",
			"Cümlede dolaylı tümleç (yer tamlayıcısı) bulunmaktadır."
		],
		correctIndex: 4,
		explanation: "\"giren\" sıfat-fiil, \"kaldırarak\" zarf-fiil, \"sunulmasını\" isim-fiildir (girişik birleşik cümle); yüklem \"hedefliyor\" etken ve geçişlidir (neyi hedefliyor? hizmetlerin daha hızlı sunulmasını -> belirtili nesne); cümlede -e/-de/-den hal ekli bir yer tamlayıcısı yoktur.",
		legalBasis: "Cümle Yapısı ve Fiilimsiler"
	},
	{
		id: "turkce-12",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 12,
		difficulty: "İleri",
		stem: "Bir kavramı tanımlamak, yalnızca onun sınırlarını daraltmak değil; onu benzerlerinden ayıran kurucu unsuru görünür kılmaktır. Ne var ki idari uygulamada kavramlar çoğu kez günlük dildeki gevşek çağrışımlarıyla kullanıldığından, yetki alanları birbirine karışmakta ve hukuki öngörülebilirlik zedelenmektedir. Bu parçadan aşağıdakilerden hangisine ulaşılamaz?",
		options: [
			"Doğru bir tanım, kavramın ayırt edici temel niteliğini ortaya çıkarır.",
			"İdari metinlerde terimlerin gündelik anlam kaymalarıyla kullanılması karmaşaya yol açar.",
			"Kavram belirsizliği, hukuki güvenlik ve öngörülebilirlik ilkesini olumsuz etkiler.",
			"Tanım yapmak, kavramı diğerlerinden ayırarak yetki sınırlarının netleşmesine katkı sağlar.",
			"Gündelik dildeki sözcüklerin tamamının mevzuat dilinden çıkarılması zorunludur."
		],
		correctIndex: 4,
		explanation: "Parçada kavramların gündelik dildeki gevşek çağrışımlarıyla kullanılmasının sorun doğurduğu belirtilmiştir; ancak gündelik dildeki tüm sözcüklerin mevzuattan çıkarılması gerektiği gibi mutlak bir yargı yer almamaktadır."
	},
	{
		id: "turkce-13",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 13,
		difficulty: "Orta",
		stem: "(I) Yerel demokrasinin güçlenmesi, yalnızca sandık dönemlerindeki seçmen katılımıyla ölçülemez. (II) Seçim aralıklarında kent sakinlerinin bütçe önceliklerine ve imar kararlarına söz söyleyebilmesi de demokratik meşruiyetin temelidir. (III) .... (IV) Aksi halde temsil mekanizması, yurttaşların gündelik ihtiyaçlarından koparak yalnızca teknik bir prosedüre dönüşür.\nBu parçada III numaralı yere düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?",
		options: [
			"Bu nedenle merkezi idarenin yerel yönetimler üzerindeki vesayet yetkisi tamamen kaldırılmalıdır.",
			"Katılımcı mekanizmaların süreklilik kazanması, yerel kararların toplumsal kabulünü de artırır.",
			"Belediyelerin gelir kaynaklarının artırılması yalnızca merkezi bütçe transferleriyle mümkündür.",
			"Nüfusu belirli bir sınırın altında kalan yerleşimlerde seçim süreleri uzatılmalıdır.",
			"Kentsel dönüşüm projeleri yürütülürken müteahhit firmalara mali destek sağlanmalıdır."
		],
		correctIndex: 1,
		explanation: "II. cümlede seçim aralıklarındaki yurttaş katılımı vurgulanmış, IV. cümlede ise \"Aksi halde temsil mekanizması yurttaş ihtiyaçlarından kopar\" denmiştir; dolayısıyla III. cümlede katılımcı mekanizmaların sürekliliğinin önemini vurgulayan B seçeneği akışı tamamlar."
	},
	{
		id: "turkce-14",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 14,
		difficulty: "İleri",
		stem: "Aşağıdaki cümlelerin hangisinde \"ki\" ekinin veya bağlacının yazımıyla ilgili bir yanlışlık yapılmıştır?",
		options: [
			"Tüzükteki eski ibareler yürürlükten kaldırıldığı halde uygulamadaki tereddütler sürmektedir.",
			"Öyle bir idari karar tesis edildi ki emsal dosyaların tamamı yeniden incelendi.",
			"Oysaki taşra birimlerinden gelen raporlar bu ihtimale aylar öncesinden işaret etmişti.",
			"Meclis tutanaklarında ki bu ayrıntı, hükmün amacını yorumlamada belirleyici oldu.",
			"Sizin sunumunuzdaki veriler güncel; yarınki oturumda bizimki de değerlendirilecektir."
		],
		correctIndex: 3,
		explanation: "\"Meclis tutanaklarındaki\" ifadesinde \"-ki\" bulunma hal ekinden (-da) sonra gelerek sıfat türeten ektir ve bitişik yazılmalıdır; D seçeneğinde ayrı yazılması yazım yanlışıdır.",
		legalBasis: "TDK Yazım Kılavuzu"
	},
	{
		id: "turkce-15",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 15,
		difficulty: "İleri",
		stem: "I. Ne var ki her dijitalleşme hamlesi, otomatik olarak şeffaflık ve hesap verebilirlik üretmez.\nII. Kamu kurumlarının elektronik ortama geçişi, işlem sürelerini kısaltarak yurttaş memnuniyetini belirgin biçimde artırmıştır.\nIII. Bu nedenle teknolojik dönüşümün, açık veri standartları ve bağımsız denetim mekanizmalarıyla desteklenmesi zorunludur.\nIV. Çünkü yalnızca basılı formların ekrana taşınması, arka plandaki takdir yetkisi keyfiliğini ortadan kaldırmaz.\nV. Aksine, algoritmik süreçler denetlenemediğinde karar mekanizmaları daha da görünmez hale gelebilir.\nYukarıdaki cümleler anlamlı bir bütün oluşturacak biçimde sıralandığında baştan dördüncü cümle hangisi olur?",
		options: [
			"I",
			"II",
			"III",
			"IV",
			"V"
		],
		correctIndex: 4,
		explanation: "Doğru sıralama II - I - IV - V - III şeklindedir: II olumlu giriş yapar; I \"Ne var ki\" ile sınırlılığı belirtir; IV \"Çünkü\" ile gerekçesini açıklar; V \"Aksine\" ile riski derinleştirir; III \"Bu nedenle\" ile sonucu bağlar. Baştan dördüncü cümle V olur."
	},
	{
		id: "turkce-16",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 16,
		difficulty: "Orta",
		stem: "Aşağıdaki cümlelerin hangisinde \"de/da\" bağlacı veya hal ekinin yazımıyla ilgili yanlışlık yapılmıştır?",
		options: [
			"İdare kurulu toplantısında bu husus da ayrıntılı biçimde tutanağa geçirildi.",
			"Yeni düzenleme, merkezde olduğu gibi ilçelerde de uygulama birliği sağlamayı amaçlıyor.",
			"Karşı oy yazısında belirtilen gerekçelerin çoğu nihai kararda yer almadı.",
			"Yönetmeliğin ek maddelerin de yer alan istisna hükümleri ayrıca incelendi.",
			"Bakanlık müfettişi denetim sırasında mali kayıtları da yerinde inceledi."
		],
		correctIndex: 3,
		explanation: "D seçeneğinde \"ek maddelerinde\" sözcüğündeki \"-de\" bulunma hal ekidir ve sözcüğe bitişik yazılmalıdır; ayrı yazılarak bağlaç gibi gösterilmesi yazım yanlışıdır.",
		legalBasis: "TDK Yazım Kılavuzu"
	},
	{
		id: "turkce-17",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 17,
		difficulty: "İleri",
		stem: "Bir ilde görev yapan beş kaymakam adayı (Arda, Beste, Can, Deniz, Emre) beş farklı birimde (Nüfus, Yazı İşleri, Malmüdürlüğü, Sosyal Yardımlaşma, KHGB) pazartesiden cumaya ardışık günlerde staj yapmaktadır.\n• Arda, Nüfus biriminde değildir ve Can’dan hemen sonraki gün staj yapmaktadır.\n• KHGB stajı Çarşamba günü gerçekleşmektedir.\n• Deniz, Malmüdürlüğünde Pazartesi günü staj yapmaktadır.\n• Beste, Yazı İşleri stajını Emre’den sonraki bir günde yapmaktadır.\n• Emre, KHGB biriminde staj yapmamaktadır.\nBuna göre Arda hangi birimde ve hangi gün staj yapmaktadır?",
		options: [
			"Nüfus – Salı",
			"KHGB – Çarşamba",
			"Sosyal Yardımlaşma – Çarşamba",
			"KHGB – Perşembe",
			"Sosyal Yardımlaşma – Salı"
		],
		correctIndex: 1,
		explanation: "Pazartesi Deniz (Malmüdürlüğü). Çarşamba KHGB. Arda Can’dan hemen sonraki gün olduğundan ikili ya Salı-Çarşamba ya Perşembe-Cuma olmalıdır. Emre KHGB’de değilse ve Beste Emre’den sonraki günde (Yazı İşleri) staj yapıyorsa: Beste Cuma günü olamazsa Perşembe/Cuma olabilir; eğer Can Salı, Arda Çarşamba (KHGB) olursa; kalan Emre Perşembe (Nüfus/Sosyal) ve Beste Cuma (Yazı İşleri) olur! Eğer Can Perşembe, Arda Cuma olsaydı Emre Salı, Beste Çarşamba olması gerekirdi ki Çarşamba KHGB’dir (Yazı İşleri olamaz). Dolayısıyla Arda kesinlikle Çarşamba günü KHGB birimindedir."
	},
	{
		id: "turkce-18",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 18,
		difficulty: "İleri",
		stem: "\"Hukuk devleti, yöneticilerin kişisel erdemine güvenmek yerine yetki kullanımını önceden bilinen ve denetlenebilen kurallara bağlayarak keyfiliği kurumsal olarak imkânsız kılar.\" Bu cümleyle anlatılmak istenen temel düşünce aşağıdakilerden hangisidir?",
		options: [
			"Kamu yöneticilerinin ahlaki nitelikleri hukuki düzenlemelerden daha belirleyicidir.",
			"Hukuk devleti, iyi niyete değil, öngörülebilir ve denetlenebilir kurumsal sınırlandırmalara dayanır.",
			"Yetki kullanımındaki esneklik, kriz dönemlerinde idari kararların etkinliğini artırır.",
			"Kurumsal denetim mekanizmaları yalnızca yargı organlarının iç işleyişini düzenler.",
			"Kanunların sık değiştirilmesi yöneticilerin sorumluluk duygusunu zayıflatır."
		],
		correctIndex: 1,
		explanation: "Cümle, kişisel erdeme (iyi niyete) güvenmek yerine önceden bilinen ve denetlenebilen kurallarla yetkinin sınırlandırılmasının hukuk devletinin temel güvencesi olduğunu vurgulamaktadır."
	},
	{
		id: "turkce-19",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 19,
		difficulty: "Orta",
		stem: "Aşağıdaki cümlelerin hangisinde \"hem nesnel yargı hem öznel değerlendirme\" bir arada yer almaktadır?",
		options: [
			"5393 sayılı Belediye Kanunu, 2005 yılında Resmi Gazete’de yayımlanarak yürürlüğe girmiştir.",
			"İl Özel İdaresi Kanunu’nda yapılan son değişiklikler, toplam on iki maddede düzenlenmiştir.",
			"On sekiz maddeden oluşan bu kapsamlı yönetmelik, taşradaki yetki belirsizliğini son derece başarılı biçimde çözmüştür.",
			"Toplantıya il merkezindeki tüm şube müdürleri ile yedi ilçe kaymakamı katılmıştır.",
			"Cumhurbaşkanlığı Teşkilatı Hakkında 1 No’lu Kararname 10 Temmuz 2018 tarihinde yayımlanmıştır."
		],
		correctIndex: 2,
		explanation: "C seçeneğinde yönetmeliğin \"on sekiz maddeden oluşması\" kanıtlanabilir nesnel bir veri iken, yetki belirsizliğini \"son derece başarılı biçimde çözmesi\" kişisel yargıya dayalı öznel bir değerlendirmedir."
	},
	{
		id: "turkce-20",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 20,
		difficulty: "İleri",
		stem: "Aşağıdaki cümlelerin hangisinde altı çizili / tırnak içindeki sözcüğün aldığı ek işlevce diğerlerinden farklıdır?",
		options: [
			"İdari yargıda \"süre\" aşımı ilk inceleme aşamasında re’sen gözetilir.",
			"Bölgedeki \"yazı\" işleri müdürlükleri yeni sisteme entegre edildi.",
			"Komisyonun hazırladığı \"seçim\" takvimi ilan tahtasına asıldı.",
			"Denetim raporundaki \"soru\" işaretleri ek açıklamayla giderildi.",
			"Kanun metnindeki \"dava\" kavramı geniş yorumlanmaya elverişlidir."
		],
		correctIndex: 4,
		explanation: "\"sür-e\", \"yaz-ı\", \"seç-im\" ve \"sor-u\" sözcükleri fiil kökünden türemiş (fiilden isim yapım eki almış) kelimelerdir; \"dava\" ise kök halinde basit bir isimdir."
	},
	{
		id: "inkilap-01",
		subjectId: "inkilap",
		category: "GYGK",
		numberInSubject: 1,
		difficulty: "İleri",
		stem: "Milli Mücadele hazırlık döneminde alınan aşağıdaki kararlardan hangisi ilk kez Erzurum Kongresi’nde benimsenmiş olup Sivas Kongresi’nde tüm yurdu kapsayacak şekilde genişletilmiştir?\nI. Manda ve himaye kabul olunamaz.\nII. Milli sınırlar içinde vatan bir bütündür, parçalanamaz.\nIII. Temsil Heyeti bütün vatanı temsil eder.\nYukarıdakilerden hangileri Erzurum’da yalnızca Doğu illeri adına oluşturulup Sivas Kongresi’nde ulusallaştırılan unsurlar arasında yer alır?",
		options: [
			"Yalnız I",
			"Yalnız II",
			"Yalnız III",
			"I ve II",
			"I, II ve III"
		],
		correctIndex: 2,
		explanation: "Erzurum Kongresi’nde \"manda ve himaye kabul olunamaz\" ve \"milli sınırlar içinde vatan bir bütündür\" ilkeleri zaten ulusal nitelikte kabul edilmişti; ancak Temsil Heyeti Erzurum’da yalnızca Doğu Anadolu adına 9 kişi olarak seçilmiş, Sivas Kongresi’nde üye sayısı artırılarak \"bütün vatanı temsil eder\" hale getirilmiştir."
	},
	{
		id: "inkilap-02",
		subjectId: "inkilap",
		category: "GYGK",
		numberInSubject: 2,
		difficulty: "İleri",
		stem: "1923–1930 yılları arasındaki çok partili hayata geçiş denemeleri ve siyasi gelişmelerle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Terakkiperver Cumhuriyet Fırkası, Cumhuriyet döneminin ilk muhalefet partisi olup programında \"ekonomide liberalizm\" ve \"dini inançlara saygı\" ilkelerine yer vermiştir.",
			"Şeyh Sait İsyanı sonrasında çıkarılan Takrir-i Sükun Kanunu ile İstiklal Mahkemeleri yeniden faaliyete geçirilmiştir.",
			"Serbest Cumhuriyet Fırkası, 1929 Dünya Ekonomik Bunalımı’nın etkileri sürerken ekonomide devletçiliği savunmak amacıyla Ali Fethi Okyar tarafından kurulmuştur.",
			"Terakkiperver Cumhuriyet Fırkası Bakanlar Kurulu kararıyla kapatılmıştır.",
			"Serbest Cumhuriyet Fırkası, rejime karşı unsurların parti içinde yoğunlaşması üzerine kurucusu tarafından feshedilmiştir."
		],
		correctIndex: 2,
		explanation: "Serbest Cumhuriyet Fırkası (1930) devletçiliği değil, serbest teşebbüsü ve ekonomik liberalizmi savunmuştur; Halk Fırkasının ekonomi politikalarını eleştirmek üzere kurulmuştur."
	},
	{
		id: "inkilap-03",
		subjectId: "inkilap",
		category: "GYGK",
		numberInSubject: 3,
		difficulty: "İleri",
		stem: "Lozan Barış Antlaşması’nda (24 Temmuz 1923) çözümlenen konularla ilgili aşağıdaki hükümlerden hangisi hatalıdır?",
		options: [
			"Kapitülasyonlar tüm mali, adli ve idari sonuçlarıyla birlikte kesin olarak kaldırılmıştır.",
			"İstanbul’daki Rumlar ile Batı Trakya’daki Türkler dışındaki Anadolu Rumları ve Yunanistan Türklerinin mübadelesi kararlaştırılmıştır.",
			"Boğazların her iki yakası askerden arındırılmış ve başkanı Türk olan Uluslararası Boğazlar Komisyonu kurulmuştur.",
			"Osmanlı dış borçları, Osmanlı Devleti’nden ayrılan devletler arasında paylaştırılmış; Türkiye payına düşen borcu taksitler halinde ödemeyi kabul etmiştir.",
			"Fener Rum Patrikhanesi’nin siyasi ve ekümenik yetkileri korunarak İstanbul dışına çıkarılmasına karar verilmiştir."
		],
		correctIndex: 4,
		explanation: "Lozan’da Fener Rum Patrikhanesi’nin İstanbul’da kalması kabul edilmiş, ancak tüm siyasi ve idari yetkileri kaldırılarak yalnızca dini işlerle sınırlı bir kurum statüsüne indirilmiştir.",
		legalBasis: "Lozan Barış Antlaşması (1923)"
	},
	{
		id: "inkilap-04",
		subjectId: "inkilap",
		category: "GYGK",
		numberInSubject: 4,
		difficulty: "Orta",
		stem: "Aşağıdaki hukuki ve idari düzenlemelerden hangisi I. TBMM (1920–1923) döneminde kabul edilmemiştir?",
		options: [
			"1921 Teşkilat-ı Esasiye Kanunu",
			"Saltanatın kaldırılmasına dair TBMM kararı",
			"İstiklal Marşı’nın Milli Marş olarak kabulü",
			"Hıyanet-i Vataniye Kanunu",
			"Cumhuriyetin ilanı"
		],
		correctIndex: 4,
		explanation: "I. TBMM 23 Nisan 1920 – 11 Ağustos 1923 tarihleri arasında görev yapmıştır; Cumhuriyetin ilanı (29 Ekim 1923) ise II. TBMM döneminde gerçekleştirilmiştir."
	},
	{
		id: "inkilap-05",
		subjectId: "inkilap",
		category: "GYGK",
		numberInSubject: 5,
		difficulty: "İleri",
		stem: "Atatürk dönemi (1923–1938) Türk dış politikası gelişmelerinin kronolojik sıralaması aşağıdakilerin hangisinde doğru verilmiştir?\nI. Türkiye’nin Milletler Cemiyetine üye olması\nII. Balkan Antantı’nın imzalanması\nIII. Montrö Boğazlar Sözleşmesi’nin imzalanması\nIV. Sadabat Paktı’nın imzalanması",
		options: [
			"I – II – III – IV",
			"II – I – III – IV",
			"I – III – II – IV",
			"III – I – II – IV",
			"I – II – IV – III"
		],
		correctIndex: 0,
		explanation: "Kronoloji: Türkiye’nin Milletler Cemiyetine üyeliği Temmuz 1932; Balkan Antantı 9 Şubat 1934; Montrö Boğazlar Sözleşmesi 20 Temmuz 1936; Sadabat Paktı 8 Temmuz 1937’dir."
	},
	{
		id: "sosyo_ekonomik-01",
		subjectId: "sosyo_ekonomik",
		category: "GYGK",
		numberInSubject: 1,
		difficulty: "İleri",
		stem: "TÜİK işgücü istatistiklerinde 2021 yılından itibaren uluslararası standartlara uyum kapsamında öne çıkarılan \"atıl işgücü (geniş tanımlı işsizlik)\" göstergesi aşağıdaki bileşenlerden hangilerinin toplamının genişletilmiş işgücüne oranlanmasıyla elde edilir?",
		options: [
			"Dar tanımlı işsizler + kayıt dışı çalışanlar + emekliler",
			"Zamana bağlı eksik istihdam + işsizler + potansiyel işgücü",
			"Genç işsizler + ücretsiz aile işçileri + mevsimlik tarım işçileri",
			"Dar tanımlı işsizler + 15 yaş altı çalışanlar + kendi hesabına çalışanlar",
			"Kamu çalışanları + kısa çalışma ödeneği alanlar + iş aramayı bırakanlar"
		],
		correctIndex: 1,
		explanation: "TÜİK ve ILO tanımlarına göre atıl işgücü (bileşik işgücü atıllığı oranı); zamana bağlı eksik istihdamda bulunanlar, dar tanımlı işsizler ve potansiyel işgücünün (iş aramayıp çalışmaya hazır olanlar ile arayıp hemen başlayamayacak olanlar) toplamından hesaplanır.",
		legalBasis: "TÜİK Hanehalkı İşgücü Araştırması Metodolojisi"
	},
	{
		id: "sosyo_ekonomik-02",
		subjectId: "sosyo_ekonomik",
		category: "GYGK",
		numberInSubject: 2,
		difficulty: "İleri",
		stem: "5449 sayılı Kanun ve 4 No’lu Cumhurbaşkanlığı Kararnamesi uyarınca kurulan Kalkınma Ajanslarının organları ve yapısıyla ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Ajansların karar organı Yönetim Kurulu, danışma organı Kalkınma Kurulu, yürütme organı ise Genel Sekreterliktir.",
			"Tek ilden oluşan Düzey-2 bölgelerinde Yönetim Kurulu; vali, büyükşehir belediye başkanı (yoksa il belediye başkanı), il genel meclisi başkanı (büyükşehir olmayan illerde), sanayi/ticaret odası başkanları ve Kalkınma Kurulunca seçilecek özel kesim/STK temsilcilerinden oluşur.",
			"Birden fazla ilden oluşan bölgelerde Yönetim Kurulu başkanlığı ilk yıl valiler arasında alfabetik sırayla yapılır ve her yıl döner.",
			"Kalkınma Ajansları doğrudan kendi adlarına vergi ve resim koyma yetkisine sahiptir.",
			"Ajansların ulusal düzeydeki koordinasyonu Sanayi ve Teknoloji Bakanlığı tarafından yürütülür."
		],
		correctIndex: 3,
		explanation: "Kalkınma Ajansları kamu tüzel kişiliğini haiz olmakla birlikte vergi ve resim ihdas etme yetkisine sahip değildir; gelirleri merkezi bütçe aktarımları, AB/uluslararası fonlar ve il özel idaresi/belediye/oda bütçe paylarından oluşur.",
		legalBasis: "5449 Sayılı Kanun · 4 No’lu CBK"
	},
	{
		id: "sosyo_ekonomik-03",
		subjectId: "sosyo_ekonomik",
		category: "GYGK",
		numberInSubject: 3,
		difficulty: "İleri",
		stem: "TÜİK tarafından 2023 yılında yayımlanmaya başlanan ve 6360 sayılı Kanun kaynaklı idari sınır değişiminin yarattığı kır-kent ayrımı sapmasını gidermek amacıyla Avrupa Birliği (DEGURBA) metodolojisine göre oluşturulan yeni Kent-Kır sınıflandırması hangi üç kategoriden oluşmaktadır?",
		options: [
			"Metropol – İl Merkezi – Köy",
			"Yoğun Kent – Orta Yoğun Kent – Kır",
			"Büyükşehir – Kasaba – Mezra",
			"Kentsel Mahalle – Yarı Kentsel Mahalle – Kırsal Mahalle",
			"Merkez İlçe – Taşra İlçe – Belde"
		],
		correctIndex: 1,
		explanation: "6360 sayılı Kanun sonrası 30 büyükşehirdeki köylerin mahalleye dönüşmesi idari kent oranını %93’ün üzerine çıkarmıştı. TÜİK, 1 km²’lik grid bazlı nüfus yoğunluğu esaslı DEGURBA metodolojisine geçerek yerleşimleri \"Yoğun Kent\", \"Orta Yoğun Kent\" ve \"Kır\" olarak üç sınıfta yayımlamaya başlamıştır.",
		legalBasis: "TÜİK Kent-Kır Nüfus İstatistikleri (DEGURBA)"
	},
	{
		id: "sosyo_ekonomik-04",
		subjectId: "sosyo_ekonomik",
		category: "GYGK",
		numberInSubject: 4,
		difficulty: "İleri",
		stem: "Gelir dağılımı ve insani kalkınma göstergeleriyle ilgili aşağıdaki eşleştirmelerden hangisi yanlıştır?",
		options: [
			"Lorenz Eğrisi: Nüfusun kümülatif yüzdeleri ile gelirin kümülatif yüzdeleri arasındaki ilişkiyi gösterir; 45 derecelik mutlak eşitlik doğrusundan uzaklaştıkça eşitsizlik artar.",
			"Gini Katsayısı: Lorenz eğrisi ile mutlak eşitlik doğrusu arasındaki alanın, mutlak eşitlik doğrusunun altında kalan toplam alana oranıdır.",
			"İnsani Gelişme Endeksi (İGE): Uzun ve sağlıklı yaşam (doğuşta yaşam beklentisi), bilgiye erişim (ortalama ve beklenen eğitim süresi) ve insanca yaşam standardı (satın alma gücü paritesine göre kişi başına GSYH/GSG) boyutlarını ölçer.",
			"P80/P20 Oranı: En yüksek gelire sahip %20’lik dilimin gelirinin en düşük gelire sahip %20’lik dilimin gelirine oranıdır.",
			"Engel Yasası: Hane geliri arttıkça gıda harcamalarının toplam bütçe içindeki mutlak tutarının azaldığını ve oranının yükseldiğini ifade eder."
		],
		correctIndex: 4,
		explanation: "Engel Yasası’na göre hane geliri arttıkça gıda harcamalarının mutlak tutarı artsa bile toplam harcamalar (gelir) içindeki oransal payı azalır."
	},
	{
		id: "sosyo_ekonomik-05",
		subjectId: "sosyo_ekonomik",
		category: "GYGK",
		numberInSubject: 5,
		difficulty: "İleri",
		stem: "Türkiye’de bölgesel gelişmişlik farklarını azaltmak amacıyla 1 No’lu ve 4 No’lu Cumhurbaşkanlığı Kararnameleri çerçevesinde Sanayi ve Teknoloji Bakanlığına bağlı olarak faaliyet gösteren Bölge Kalkınma İdareleri ile kapsadıkları illere ilişkin aşağıdaki eşleştirmelerden hangisi yanlıştır?",
		options: [
			"GAP Bölge Kalkınma İdaresi — Adıyaman, Batman, Diyarbakır, Gaziantep, Kilis, Mardin, Siirt, Şanlıurfa, Şırnak",
			"KOP Bölge Kalkınma İdaresi — Aksaray, Karaman, Konya, Niğde, Nevşehir, Yozgat, Kırıkkale, Kırşehir",
			"DOKAP Bölge Kalkınma İdaresi — Artvin, Bayburt, Giresun, Gümüşhane, Ordu, Rize, Samsun, Tokat, Trabzon, Amasya, Çorum",
			"DAP Bölge Kalkınma İdaresi — Ağrı, Ardahan, Bingöl, Bitlis, Elazığ, Erzincan, Erzurum, Hakkari, Iğdır, Kars, Malatya, Muş, Tunceli, Van, Sivas",
			"GAP Bölge Kalkınma İdaresi merkezi Ankara’dadır ve yalnızca tarımsal sulama projeleriyle yetkilidir."
		],
		correctIndex: 4,
		explanation: "GAP Bölge Kalkınma İdaresi Başkanlığı merkezi Şanlıurfa’dadır ve yalnızca tarımsal sulamayla sınırlı olmayıp enerji, sanayi, ulaştırma, eğitim ve sağlık gibi çok sektörlü entegre bölgesel kalkınma projelerini koordine eder.",
		legalBasis: "4 No’lu CBK Bölge Kalkınma İdareleri"
	},
	{
		id: "sosyo_ekonomik-06",
		subjectId: "sosyo_ekonomik",
		category: "GYGK",
		numberInSubject: 6,
		difficulty: "Orta",
		stem: "Demografik dönüşüm kuramına göre Türkiye’nin mevcut nüfus yapısı ve \"demografik fırsat penceresi\" kavramıyla ilgili aşağıdaki ifadelerden hangisi doğrudur?",
		options: [
			"Çalışma çağındaki (15–64 yaş) nüfus oranının toplam nüfus içinde en yüksek seviyelerde seyrettiği ve toplam yaş bağımlılık oranının görece düşük olduğu dönem demografik fırsat penceresi olarak adlandırılır.",
			"Toplam doğurganlık hızının 2,10’un üzerine çıkması demografik fırsat penceresini sonsuza kadar açık tutar.",
			"Türkiye’de ortanca yaş son yirmi yılda düzenli olarak düşüş eğilimi göstermektedir.",
			"65 yaş ve üzeri nüfusun toplam nüfus içindeki oranı %4’ün altına inmiştir.",
			"Net göç hızı tüm illerde daima negatif yönde gerçekleşmektedir."
		],
		correctIndex: 0,
		explanation: "Doğurganlık hızındaki düşüşle çocuk bağımlılığı azalırken yaşlı nüfus payının henüz zirve yapmadığı ara evrede 15–64 yaş grubunun toplam nüfustaki payı yükselir; bu döneme \"demografik fırsat penceresi\" denir."
	},
	{
		id: "sosyo_ekonomik-07",
		subjectId: "sosyo_ekonomik",
		category: "GYGK",
		numberInSubject: 7,
		difficulty: "İleri",
		stem: "Türkiye’nin dış ticaret ve cari işlemler dengesinin yapısal özellikleri incelendiğinde, imalat sanayi ihracatının sürdürülebilir yüksek katma değer üretebilmesinin önündeki temel yapısal kısıt aşağıdakilerden hangisidir?",
		options: [
			"İhracatın tamamının yalnızca tarım ürünlerinden oluşması",
			"Üretim ve ihracat yapısının yüksek oranda ara malı ve enerji ithalatına bağımlı olması",
			"Türkiye’nin hiçbir gümrük birliği veya serbest ticaret anlaşmasına taraf olmaması",
			"Hizmetler dengesinin sürekli büyük tutarlı açık vermesi",
			"İhracatta Avrupa Birliği ülkelerinin payının %5’in altında kalması"
		],
		correctIndex: 1,
		explanation: "Türkiye ekonomisinde sanayi üretimi ve ihracat arttıkça ara malı, hammadde ve enerji ithalatı da paralel biçimde yükselmektedir; yüksek ithal girdi bağımlılığı ve orta-düşük teknoloji yoğunluğu cari açığın yapısal nedenidir."
	},
	{
		id: "sosyo_ekonomik-08",
		subjectId: "sosyo_ekonomik",
		category: "GYGK",
		numberInSubject: 8,
		difficulty: "İleri",
		stem: "5510 sayılı Sosyal Sigortalar ve Genel Sağlık Sigortası Kanunu çerçevesinde Türkiye’deki zorunlu sigortalılık statüleri (4/a, 4/b, 4/c) ile ilgili aşağıdaki eşleştirmelerden hangisi yanlıştır?",
		options: [
			"4/a: Hizmet akdi ile bir veya birden fazla işveren tarafından çalıştırılanlar (eski SSK kapsamı)",
			"4/b: Köy ve mahalle muhtarları ile hizmet akdine bağlı olmaksızın kendi adına ve hesabına bağımsız çalışanlar (eski Bağ-Kur kapsamı)",
			"4/c: Kamu idarelerinde memur ve diğer kamu görevlisi statüsünde çalışanlar (eski Emekli Sandığı kapsamı)",
			"Genel Sağlık Sigortası (GSS): Türkiye’de ikamet eden vatandaşların belirli istisnalar dışında sağlık güvencesi şemsiyesine alınmasını öngörür.",
			"4/c kapsamındaki devlet memurları işsizlik sigortası primi öder ve işsizlik ödeneğinden yararlanır."
		],
		correctIndex: 4,
		explanation: "4447 sayılı İşsizlik Sigortası Kanunu kapsamı 4/a (işçi) sigortalılarını kapsar; 657 DMK’ya tabi devlet memurları (4/c) işsizlik sigortası kapsamı dışındadır ve işsizlik sigortası primi ödemezler.",
		legalBasis: "5510 Sayılı Kanun · 4447 Sayılı Kanun"
	},
	{
		id: "demokratiklesme-01",
		subjectId: "demokratiklesme",
		category: "GYGK",
		numberInSubject: 1,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 15. maddesi uyarınca savaş, seferberlik veya olağanüstü hallerde temel hak ve hürriyetlerin kullanılması kısmen veya tamamen durdurulabilse bile, aşağıdaki hak ve ilkelerden hangisine kesinlikle dokunulamaz (çekirdek alan)?\nI. Yaşama hakkı ve maddi/manevi varlığın bütünlüğü (savaş hukukuna uygun fiiller dışında)\nII. Kimsenin din, vicdan, düşünce ve kanaatlerini açıklamaya zorlanamaması\nIII. Suç ve cezaların geçmişe yürütülememesi ile masumiyet karinesi\nIV. Konut dokunulmazlığı ve yerleşme hürriyeti",
		options: [
			"I ve II",
			"I, II ve III",
			"II, III ve IV",
			"I, III ve IV",
			"I, II, III ve IV"
		],
		correctIndex: 1,
		explanation: "Anayasa m.15/2’deki çekirdek haklar: yaşama hakkı ve maddi/manevi varlığın bütünlüğü; din, vicdan, düşünce ve kanaatlerini açıklamaya zorlanamama ve suçlanamama; suç ve cezaların geçmişe yürütülememesi; suçluluğu mahkeme kararıyla saptanıncaya kadar kimsenin suçlu sayılamamasıdır. Konut dokunulmazlığı ve yerleşme hürriyeti çekirdek alanda değildir.",
		legalBasis: "1982 Anayasası m.15"
	},
	{
		id: "demokratiklesme-02",
		subjectId: "demokratiklesme",
		category: "GYGK",
		numberInSubject: 2,
		difficulty: "İleri",
		stem: "6328 sayılı Kamu Denetçiliği Kurumu (KDK) Kanunu’na göre aşağıdakilerden hangisi Kurumun görev alanı içine girer?",
		options: [
			"Cumhurbaşkanının tek başına yaptığı işlemler ile re’sen imzaladığı kararlar ve emirler",
			"Yasama yetkisinin kullanılmasına ilişkin işlemler",
			"Yargı yetkisinin kullanılmasına ilişkin kararlar",
			"Türk Silahlı Kuvvetlerinin sırf askeri nitelikteki faaliyetleri",
			"Merkezi idareye ve mahalli idarelere bağlı kurumların işlem, eylem ile tutum ve davranışlarının hukuka ve hakkaniyete uygunluğu"
		],
		correctIndex: 4,
		explanation: "6328 sayılı Kanun m.5 gereği KDK, idarenin her türlü eylem ve işlemleri ile tutum ve davranışlarını insan haklarına dayalı adalet anlayışı içinde hukuka ve hakkaniyete uygunluk yönünden inceler; ancak Cumhurbaşkanının tek başına yaptığı işlemler, yasama, yargı ve TSK’nın sırf askeri faaliyetleri görev alanı dışındadır.",
		legalBasis: "6328 Sayılı KDK Kanunu m.5"
	},
	{
		id: "demokratiklesme-03",
		subjectId: "demokratiklesme",
		category: "GYGK",
		numberInSubject: 3,
		difficulty: "İleri",
		stem: "6216 sayılı Kanun ve 1982 Anayasası m.148 uyarınca Anayasa Mahkemesine bireysel başvuru usulüyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Bireysel başvuru hakkı, Anayasada güvence altına alınmış temel hak ve özgürlüklerden AİHS ve Türkiye’nin taraf olduğu ek protokoller kapsamındaki herhangi birinin kamu gücü tarafından ihlal edildiği iddiasıyla kullanılabilir.",
			"Başvurunun incelenebilmesi için olağan idari ve yargısal kanun yollarının tamamının tüketilmiş olması gerekir.",
			"Yasama işlemleri ile düzenleyici idari işlemler aleyhine doğrudan bireysel başvuru yapılamaz.",
			"Bireysel başvuru, başvuru yollarının tüketildiği tarihten; başvuru yolu öngörülmemişse ihlalin öğrenildiği tarihten itibaren 30 gün içinde yapılır.",
			"AYM bireysel başvuru incelemesi sonunda ihlal tespit ederse, ihlale yol açan kanun hükmünü doğrudan iptal ederek Resmi Gazete’de yayımlar."
		],
		correctIndex: 4,
		explanation: "6216 sayılı Kanun m.50 uyarınca bireysel başvuru incelemesinde Bölüm, ihlalin mahkeme kararından kaynaklanması halinde yeniden yargılama yapılması için dosyayı ilgili mahkemeye gönderir veya tazminata hükmeder; bireysel başvuru yoluyla kanun iptali kararı verilmez.",
		legalBasis: "6216 Sayılı Kanun m.45, m.47, m.50"
	},
	{
		id: "demokratiklesme-04",
		subjectId: "demokratiklesme",
		category: "GYGK",
		numberInSubject: 4,
		difficulty: "İleri",
		stem: "4982 sayılı Bilgi Edinme Hakkı Kanunu ve 3071 sayılı Dilekçe Hakkının Kullanılmasına Dair Kanun hükümleri birlikte değerlendirildiğinde aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"4982 sayılı Kanuna göre kurumlar başvuruya kural olarak 15 iş günü içinde cevap verir; bilgi başka birimden sağlanacak veya görüş alınacaksa süre 30 iş gününe uzar ve durum ilk 15 iş günü içinde başvurana bildirilir.",
			"4982 sayılı Kanuna göre bilgi edinme istemi reddedilen başvuru sahibi, yargı yoluna başvurmadan önce kararın tebliğinden itibaren 15 gün içinde Bilgi Edinme Değerlendirme Kuruluna (BEDK) itiraz edebilir.",
			"3071 sayılı Kanuna göre yetkili makamlara verilen dilekçelerin sonucu hakkında dilekçe sahiplerine en geç 30 gün içinde gerekçeli olarak cevap verilir.",
			"3071 sayılı Kanuna göre Türkiye Büyük Millet Meclisine gönderilen dilekçelerin Dilekçe Komisyonunda incelenmesi ve karara bağlanması 60 gün içinde sonuçlandırılır.",
			"Yargı denetimi dışında kalan idari işlemler, 4982 sayılı Bilgi Edinme Hakkı Kanununun kapsamı içinde yer alır ve bilgiye açık tutulur."
		],
		correctIndex: 4,
		explanation: "4982 sayılı Kanun m.15 uyarınca yargı denetimi dışında kalan idari işlemlerden kişinin çalışma hayatını ve mesleki onurunu etkileyecek nitelikte olanlar kapsama dahil edilmiş olsa da, yargı denetimi dışındaki genel işlemler kural olarak bilgi edinme hakkı kapsamı dışındadır; özellikle devlet sırrı, istihbarat, idari ve adli soruşturma gizlilikleri kapsam dışıdır.",
		legalBasis: "4982 Sayılı Kanun m.11, m.14, m.15 · 3071 Sayılı Kanun m.7, m.8"
	},
	{
		id: "demokratiklesme-05",
		subjectId: "demokratiklesme",
		category: "GYGK",
		numberInSubject: 5,
		difficulty: "İleri",
		stem: "6701 sayılı Türkiye İnsan Hakları ve Eşitlik Kurumu (TİHEK) Kanunu ve Avrupa İnsan Hakları Sözleşmesi (AİHS) mekanizmalarına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"TİHEK, işkence ve kötü muameleye karşı \"Ulusal Önleme Mekanizması\" görevini de yürütür ve alıkonulma yerlerini habersiz ziyaret edebilir.",
			"TİHEK bünyesinde insan hakları veya ayrımcılık yasağı ihlalleri kapsamında başvuruculara ve ihlali gerçekleştiren kamu kurumlarına idari para cezası uygulayabilir.",
			"15 No’lu Ek Protokol değişikliği sonrasında Avrupa İnsan Hakları Mahkemesine (AİHM) bireysel başvuru süresi, nihai iç hukuk kararının kesinleştiği tarihten itibaren 4 aydır.",
			"AİHM, başvurucunun önemli bir zarar görmediği (de minimis) başvuruları, insan haklarına saygı esası incelemeyi gerektirmedikçe kabul edilemez bulabilir.",
			"TİHEK Kurulunun 11 üyesinin tamamı Türkiye Büyük Millet Meclisi tarafından gizli oyla seçilir."
		],
		correctIndex: 4,
		explanation: "6701 sayılı Kanun m.10 (ve 703 s. KHK değişikliği) uyarınca TİHEK İnsan Hakları ve Eşitlik Kurulu üyeleri Cumhurbaşkanı tarafından atanır (TBMM tarafından seçilmez).",
		legalBasis: "6701 Sayılı TİHEK Kanunu m.9–10 · AİHS m.35"
	}
];
// src/data/questions/anayasa_idare.ts
var ANAYASA_IDARE_QUESTIONS = [
	{
		id: "anayasa-01",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 1,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 148. maddesi uyarınca Anayasa değişikliklerinin şekil bakımından Anayasa Mahkemesince denetlenmesine ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Anayasa değişikliklerinin şekil bakımından denetimi; teklif ve oylama çoğunluğuna ve ivedilikle görüşülemeyeceği şartına uyulup uyulmadığı hususlarıyla sınırlıdır.",
			"Şekil bozukluğuna dayalı iptal davası yalnızca Cumhurbaşkanı veya Türkiye Büyük Millet Meclisi üyelerinin beşte biri (120 milletvekili) tarafından açılabilir.",
			"Anayasa değişikliğinin şekil bakımından iptali istemiyle dava açma süresi, değişikliğin Resmi Gazete’de yayımlandığı tarihten itibaren 10 gündür.",
			"Anayasa değişikliklerinin şekil bakımından denetimi somut norm denetimi (itiraz yolu) ile de ileri sürülebilir.",
			"Anayasa değişikliğinin şekil bakımından iptaline karar verilebilmesi için Anayasa Mahkemesi toplantısına katılan üyelerin üçte iki (2/3) oy çokluğu şarttır."
		],
		correctIndex: 3,
		explanation: "Anayasa m.148/2 uyarınca Anayasa değişiklikleri yalnızca soyut norm denetimi (iptal davası) yoluyla ve sadece şekil bakımından denetlenebilir; Anayasa değişikliklerine karşı somut norm denetimi (itiraz yolu) kapalıdır; ayrıca m.149 gereği iptal için toplantıya katılanların 2/3 oy çokluğu gerekir.",
		legalBasis: "1982 Anayasası m.148, m.149"
	},
	{
		id: "anayasa-02",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 2,
		difficulty: "İleri",
		stem: "1982 Anayasası’nda yer alan TBMM karar yeter sayılarıyla ilgili aşağıdaki eşleştirmelerden hangisi yanlıştır?",
		options: [
			"Genel ve özel af ilanı: TBMM üye tamsayısının beşte üç (360) çoğunluğu",
			"Cumhurbaşkanı yardımcıları hakkında Yüce Divana sevk kararı: TBMM üye tamsayısının üçte iki (400) çoğunluğunun gizli oyu",
			"Cumhurbaşkanınca geri gönderilen bir kanunun TBMM tarafından aynen kabulü: Toplantıya katılanların salt çoğunluğu",
			"TBMM tarafından seçimlerin yenilenmesine karar verilmesi: TBMM üye tamsayısının beşte üç (360) çoğunluğu",
			"Olağan kanunların Genel Kurulda kabulü: Toplantıya katılanların salt çoğunluğu (ancak hiçbir halde 151’den az olamaz)"
		],
		correctIndex: 2,
		explanation: "2017 Anayasa değişikliği ile m.89 yeniden düzenlenmiştir; Cumhurbaşkanınca kısmen veya tamamen geri gönderilen kanunun TBMM tarafından aynen kabul edilebilmesi için toplantıya katılanların değil, TBMM üye tamsayısının salt çoğunluğu (301) gereklidir.",
		legalBasis: "1982 Anayasası m.87, m.89, m.96, m.106, m.116"
	},
	{
		id: "anayasa-03",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 3,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 84. ve 85. maddelerine göre milletvekilliğinin düşmesi usulüyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"İstifa eden milletvekilinin milletvekilliğinin düşmesi, istifanın geçerli olduğu TBMM Başkanlık Divanınca tespit edildikten sonra Genel Kurulca kararlaştırılır.",
			"Milletvekilliğinin kesin hüküm giyme veya kısıtlanma halinde düşmesi, bu husustaki kesin mahkeme kararının Genel Kurula bildirilmesiyle gerçekleşir; ayrıca oylama yapılmaz.",
			"Milletvekilliğiyle bağdaşmayan bir görev veya hizmeti sürdürmekte ısrar eden milletvekilinin milletvekilliğinin düşmesine, yetkili komisyonun durumu belirten raporu üzerine Genel Kurul gizli oyla karar verir.",
			"Meclis çalışmalarına özürsüz veya izinsiz olarak bir ay içinde toplam beş birleşim günü katılmayan milletvekilinin düşmesine üye tamsayısının salt çoğunluğuyla (301) karar verilir.",
			"Devamsızlık nedeniyle düşme kararına karşı yalnızca ilgili milletvekili, kararın Resmi Gazete’de yayımlandığı tarihten itibaren 15 gün içinde Anayasa Mahkemesine iptal başvurusu yapabilir."
		],
		correctIndex: 4,
		explanation: "Anayasa m.85 uyarınca yasama dokunulmazlığının kaldırılmasına veya milletvekilliğinin düşmesine (m.84/1,3,4) karşı ilgili milletvekili veya bir diğer milletvekili, kararın alındığı tarihten itibaren 7 gün içinde Anayasa Mahkemesine başvurabilir; AYM ise bu iptal istemini 15 gün içinde kesin karara bağlar.",
		legalBasis: "1982 Anayasası m.84, m.85"
	},
	{
		id: "anayasa-04",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 4,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 175. maddesinde düzenlenen Anayasa değişikliği yapım sürecine ilişkin aşağıdaki ifadelerden hangisi doğrudur?",
		options: [
			"Anayasa değişikliği teklifleri TBMM Genel Kurulunda bir kez görüşülür ve görüşme sonunda gizli oylama yapılır.",
			"Genel Kurulda ikinci görüşmeye geçilebilmesi için birinci görüşmenin bitiminden itibaren en az 48 saatlik serinleme süresinin geçmesi zorunludur.",
			"TBMM’de üye tamsayısının beşte üçü (360) ile üçte ikisi (400) arasında oyla kabul edilen değişikliği Cumhurbaşkanı onaylarsa halkoylamasına gidilmeden yürürlüğe girer.",
			"Cumhurbaşkanı, 400 milletvekili oyuyla kabul edilen Anayasa değişikliğini geri göndermeden halkoylamasına sunamaz.",
			"Cumhurbaşkanı tarafından TBMM’ye geri gönderilen Anayasa değişikliği teklifinin Meclisçe tekrar 360 oyla kabul edilmesi halinde Cumhurbaşkanı değişikliği onaylamak zorundadır."
		],
		correctIndex: 1,
		explanation: "Anayasa m.175 gereği değişiklik teklifleri Genel Kurulda iki defa görüşülür ve iki görüşme arasında en az 48 saat geçer; 360–399 arası oyla kabul edilen değişiklik Cumhurbaşkanınca geri gönderilmezse zorunlu halkoylamasına sunulur; 400 ve üzeri oyla kabul edilen değişikliği ise Cumhurbaşkanı onaylayabilir veya ihtiyari halkoylamasına sunabilir.",
		legalBasis: "1982 Anayasası m.175"
	},
	{
		id: "anayasa-05",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 5,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 89. maddesine göre Cumhurbaşkanının kanunları yayımlama ve geri gönderme yetkisiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Cumhurbaşkanı, TBMM tarafından kabul edilen kanunları on beş gün içinde yayımlar; yayımlanmasını kısmen veya tamamen uygun bulmadığı kanunları aynı süre içinde TBMM’ye geri gönderir.",
			"Bütçe kanunları, Cumhurbaşkanının bir daha görüşülmek üzere TBMM’ye geri gönderme yetkisi kapsamında değildir.",
			"Cumhurbaşkanınca kısmen uygun bulunmama durumunda TBMM, yalnızca uygun bulunmayan maddeleri görüşebileceği gibi kanunun tamamını da görüşebilir.",
			"Geri gönderilen kanun TBMM üye tamsayısının salt çoğunluğu (301) ile aynen kabul edilirse Cumhurbaşkanınca yayımlanır.",
			"TBMM geri gönderilen kanunda yeni bir değişiklik yaparsa, Cumhurbaşkanı değiştirilen bu metni bir daha TBMM’ye geri gönderemez."
		],
		correctIndex: 4,
		explanation: "Anayasa m.89/3 son cümlesi uyarınca Meclis, geri gönderilen kanunda yeni bir değişiklik yaparsa Cumhurbaşkanı değiştirilen kanunu tekrar Meclise geri gönderebilir.",
		legalBasis: "1982 Anayasası m.89"
	},
	{
		id: "anayasa-06",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 6,
		difficulty: "İleri",
		stem: "1982 Anayasası m.104 ve m.119 çerçevesinde \"Olağan Dönem Cumhurbaşkanlığı Kararnamesi (CBK)\" ile \"Olağanüstü Hal (OHAL) Cumhurbaşkanlığı Kararnamesi\" arasındaki farklara ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Olağan CBK yalnızca yürütme yetkisine ilişkin konularda çıkarılabilirken, OHAL CBK olağanüstü halin gerekli kıldığı her konuda (sosyal ve siyasi haklar dahil, çekirdek haklar hariç) düzenleme yapabilir.",
			"Olağan CBK ile kanunlarda farklı hükümler bulunması halinde kanun hükümleri uygulanır; OHAL CBK ise kanun hükmündedir.",
			"Olağan CBK’ların şekil ve esas bakımından Anayasaya uygunluğu Anayasa Mahkemesince denetlenir; OHAL CBK’lara karşı ise şekil ve esas bakımından Anayasa Mahkemesinde iptal davası açılamaz.",
			"OHAL CBK’lar yayımlandıkları gün TBMM onayına sunulur ve savaş ile mücbir sebepler dışında 3 ay içinde TBMM’de görüşülüp karara bağlanmazsa kendiliğinden yürürlükten kalkar.",
			"Anayasada münhasıran kanunla düzenlenmesi öngörülen konularda Olağan CBK çıkarılamaz ancak kanunda açıkça düzenlenen konularda mevcut kanuna aykırı olmamak şartıyla Olağan CBK çıkarılabilir."
		],
		correctIndex: 4,
		explanation: "Anayasa m.104/17’nin açık hükmüne göre \"Kanunda açıkça düzenlenen konularda Cumhurbaşkanlığı kararnamesi çıkarılamaz\"; dolayısıyla mevcut kanuna aykırı olmasa dahi kanunla açıkça düzenlenmiş bir alanda olağan CBK çıkarılması yasaktır.",
		legalBasis: "1982 Anayasası m.104/17, m.119, m.148"
	},
	{
		id: "anayasa-07",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 7,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 119. maddesi uyarınca Cumhurbaşkanı tarafından ilan edilen Olağanüstü Hal (OHAL) rejimiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Cumhurbaşkanı; savaş, savaşı gerektirecek bir durumun baş göstermesi, seferberlik, ayaklanma, şiddet olayları, tabii afet, tehlikeli salgın hastalık veya ağır ekonomik bunalım hallerinde OHAL ilan edebilir.",
			"OHAL ilanı süresi altı ayı geçemez; karar verildiği gün Resmi Gazete’de yayımlanır ve aynı gün TBMM’nin onayına sunulur.",
			"TBMM tatilde ise derhal toplantıya çağrılır; Meclis gerekli gördüğü takdirde olağanüstü halin süresini kısaltabilir, uzatabilir veya olağanüstü hali kaldırabilir.",
			"Cumhurbaşkanının talebiyle TBMM her defasında dört ayı geçmemek üzere süreyi uzatabilir; savaş hallerinde bu dört aylık süre şartı aranmaz.",
			"OHAL döneminde vatandaşlara getirilecek para, mal ve çalışma yükümlülüklerinin kapsamı ile hakların sınırlandırılma usulü yalnızca Cumhurbaşkanlığı yönetmeliğiyle düzenlenir."
		],
		correctIndex: 4,
		explanation: "Anayasa m.119/5 uyarınca olağanüstü hallerde vatandaşlar için getirilecek para, mal ve çalışma yükümlülükleri ile 15. maddedeki ilkeler doğrultusunda temel hak ve hürriyetlerin nasıl sınırlanacağı veya geçici olarak durdurulacağı kanunla (2935 sayılı OHAL Kanunu) düzenlenir.",
		legalBasis: "1982 Anayasası m.119 · 2935 Sayılı OHAL Kanunu"
	},
	{
		id: "anayasa-08",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 8,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 146. maddesine göre 15 üyeden oluşan Anayasa Mahkemesinin üye seçilme kaynağı ve dağılımı aşağıdakilerin hangisinde doğru verilmiştir?",
		options: [
			"TBMM: 2 Sayıştay + 1 Baro Başkanı (3 üye); Cumhurbaşkanı: 3 Yargıtay + 2 Danıştay + 3 YÖK + 4 üst kademe yönetici/avukat/hakim-savcı/raportör (12 üye)",
			"TBMM: 3 Sayıştay + 2 Baro Başkanı (5 üye); Cumhurbaşkanı: 4 Yargıtay + 3 Danıştay + 3 YÖK (10 üye)",
			"TBMM: 1 Sayıştay + 2 Yargıtay (3 üye); Cumhurbaşkanı: 4 Danıştay + 4 YÖK + 4 yönetici (12 üye)",
			"TBMM: 3 doğrudan hukukçu (3 üye); Cumhurbaşkanı: 5 Yargıtay + 4 Danıştay + 3 YÖK (12 üye)",
			"TBMM: 2 Sayıştay + 1 Baro Başkanı (3 üye); Cumhurbaşkanı: 4 Yargıtay + 3 Danıştay + 2 YÖK + 3 serbest avukat (12 üye)"
		],
		correctIndex: 0,
		explanation: "Anayasa m.146 uyarınca TBMM 3 üye seçer (2’si Sayıştay genel kurulunca gösterilen üçer adaydan, 1’i baro başkanlarının serbest avukatlar arasından göstereceği 3 adaydan); Cumhurbaşkanı ise 12 üye seçer (3’ü Yargıtay’dan, 2’si Danıştay’dan, 3’ü YÖK’ün göstereceği öğretim üyelerinden, 4’ü ise üst kademe yöneticileri, serbest avukatlar, birinci sınıf hakim-savcılar veya en az 5 yıl raportörlük yapmış AYM raportörleri arasından).",
		legalBasis: "1982 Anayasası m.146"
	},
	{
		id: "anayasa-09",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 9,
		difficulty: "İleri",
		stem: "1982 Anayasası’na göre kanunların şekil bakımından Anayasaya aykırılığı iddiasıyla açılacak iptal davası (soyut norm denetimi) ile ilgili aşağıdaki kurallardan hangisi yanlıştır?",
		options: [
			"Şekil bozukluğuna dayalı iptal davası kanunun Resmi Gazete’de yayımlanmasından itibaren 10 gün içinde açılabilir.",
			"Kanunların şekil bakımından denetlenmesi, son oylamanın öngörülen çoğunlukla yapılıp yapılmadığı hususu ile sınırlıdır.",
			"TBMM’de en fazla üyeye sahip iki siyasi parti grubu, kanunların şekil bakımından iptali için dava açabilir.",
			"Kanunların şekil bakımından Anayasaya aykırılığı somut norm denetimi (itiraz yolu) ile ileri sürülemez.",
			"Anayasa Mahkemesi tarafından şekil bakımından iptal edilen bir kanun, şekil eksiklikleri giderilerek TBMM tarafından yeniden yasalaştırılabilir."
		],
		correctIndex: 2,
		explanation: "Anayasa m.148/2 ve m.150 uyarınca kanunların şekil bakımından iptali davasını yalnızca Cumhurbaşkanı veya TBMM üyelerinin beşte biri (120 milletvekili) açabilir; TBMM’de en fazla üyeye sahip iki siyasi parti grubu yalnızca esas bakımından iptal davası açabilir, şekil bakımından açamaz.",
		legalBasis: "1982 Anayasası m.148, m.150, m.151"
	},
	{
		id: "anayasa-10",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 10,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 152. ve 153. maddelerine göre somut norm denetimi (itiraz yolu) ve iptal kararlarının etkileriyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Bir davaya bakmakta olan mahkeme, uygulanacak bir kanun veya CBK hükmünü Anayasaya aykırı görürse veya taraflardan birinin aykırılık iddiasının ciddi olduğu kanısına varırsa Anayasa Mahkemesinin bu konuda vereceği karara kadar davayı geri bırakır.",
			"Anayasa Mahkemesi, işin kendisine gelişinden başlamak üzere 5 ay içinde kararını verir ve açıklar; bu süre içinde karar verilmezse mahkeme davayı yürürlükteki kanun hükümlerine göre sonuçlandırır.",
			"Anayasa Mahkemesinin işin esasına girerek verdiği ret kararının Resmi Gazete’de yayımlanmasından sonra 10 yıl geçmedikçe aynı kanun hükmünün Anayasaya aykırılığı iddiasıyla tekrar itiraz başvurusu yapılamaz.",
			"Anayasa Mahkemesince Anayasaya aykırı bulunarak iptal edilen kanun hükmünün, daha önce yürürlükten kaldırdığı eski kanun hükmü iptal kararıyla birlikte kendiliğinden yeniden yürürlüğe girer.",
			"Anayasa Mahkemesi gerekli gördüğü hallerde, iptal hükmünün yürürlüğe gireceği tarihi kararın Resmi Gazete’de yayımlandığı günden başlayarak bir yılı geçmemek üzere ayrıca kararlaştırabilir."
		],
		correctIndex: 3,
		explanation: "Anayasa Mahkemesi kanun koyucu gibi hareketle yeni bir uygulamaya yol açacak biçimde hüküm tesis edemez; iptal edilen bir kanunun ilga ettiği önceki kanun hükümleri iptal kararıyla kendiliğinden yürürlüğe girmez (yasama organı doğan boşluğu doldurur).",
		legalBasis: "1982 Anayasası m.152, m.153"
	},
	{
		id: "anayasa-11",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 11,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 159. maddesine göre Hakimler ve Savcılar Kurulu (HSK) üyelerinin seçimi ve çalışma esaslarıyla ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Kurul 13 üyeden oluşur, iki daire halinde çalışır ve görev süresi 4 yıldır; süresi biten üyeler bir kez daha seçilebilir.",
			"Adalet Bakanı Kurulun Başkanıdır; Adalet Bakanlığı ilgili bakan yardımcısı Kurulun tabii üyesidir.",
			"Cumhurbaşkanı Kurulun 4 üyesini seçer: 3’ünü adli yargı hakim ve savcıları arasından, 1’ini idari yargı hakim ve savcıları arasından atar.",
			"TBMM Kurulun 7 üyesini seçer: 3’ünü Yargıtay üyeleri, 1’ini Danıştay üyeleri, 3’ünü ise yükseköğretim kurumlarının hukuk dallarında görev yapan öğretim üyeleri ile avukatlar arasından seçer.",
			"TBMM’nin HSK üye seçiminde adaylar Anayasa ve Adalet Komisyonlarından kurulu Karma Komisyonda 2/3 ve 3/5 oyla belirlenir; Genel Kurulda ilk iki oylamada 2/3 ve 3/5 sağlanamazsa son oylamada salt çoğunlukla (301) seçim tamamlanır."
		],
		correctIndex: 4,
		explanation: "Anayasa m.159/4 uyarınca TBMM Genel Kurulunda HSK üye seçiminde birinci oylamada üye tamsayısının 2/3 (400), ikinci oylamada 3/5 (360) çoğunluk aranır; ikinci oylamada da üye seçilemezse bu oylamada en çok oy alan iki aday arasında ad çekme (kura) usulü ile üye seçimi tamamlanır (salt çoğunluk oylaması yapılmaz).",
		legalBasis: "1982 Anayasası m.159"
	},
	{
		id: "anayasa-12",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 12,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 67. ve 76. maddeleri çerçevesinde oy kullanma ve milletvekili seçilme yeterliliğiyle ilgili aşağıdaki ifadelerden hangisi doğrudur?",
		options: [
			"Taksirli suçlardan hüküm giyenler dahil ceza infaz kurumlarında bulunan tüm hükümlüler oy kullanamaz.",
			"Ceza infaz kurumlarında bulunan tutuklular oy kullanamaz.",
			"Yüz kızartıcı suçlardan (zimmet, irtikap, rüşvet, hırsızlık vb.) mahkum olanlar affa uğramış olsalar bile milletvekili seçilemezler.",
			"Taksirli suçlar dahil toplam bir yıl veya daha fazla hapis cezasına mahkum olanlar milletvekili seçilemezler.",
			"Seçim kanunlarında yapılan değişiklikler, yürürlüğe girdiği tarihten itibaren 6 ay içinde yapılacak seçimlerde uygulanmaz."
		],
		correctIndex: 2,
		explanation: "Anayasa m.76/2 gereği taksirli suçlar hariç toplam bir yıl veya daha fazla hapis cezası ile zimmet, ihtilas, irtikap, rüşvet, hırsızlık, dolandırıcılık, sahtecilik, inancı kötüye kullanma, dolanlı iflas gibi yüz kızartıcı suçlardan hüküm giymiş olanlar affa uğramış olsalar bile milletvekili seçilemezler. Taksirli suçtan hükümlüler ile tutuklular oy kullanabilir; seçim kanunu değişiklikleri 1 yıl içinde uygulanmaz.",
		legalBasis: "1982 Anayasası m.67, m.76"
	},
	{
		id: "anayasa-13",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 13,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 101., 106. ve 116. maddeleri çerçevesinde Cumhurbaşkanlığı seçimi, vekalet ve seçimlerin yenilenmesiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Cumhurbaşkanı makamının herhangi bir nedenle boşalması halinde 45 gün içinde Cumhurbaşkanı seçimi yapılır; yenisi seçilene kadar en yaşlı Cumhurbaşkanı yardımcısı Cumhurbaşkanlığına vekalet eder.",
			"Cumhurbaşkanının hastalık veya yurt dışına çıkma gibi sebeplerle geçici olarak görevinden ayrılması hallerinde, Cumhurbaşkanının görevlendireceği Cumhurbaşkanı yardımcısı vekalet eder.",
			"Cumhurbaşkanının ikinci döneminde TBMM tarafından üye tamsayısının beşte üç (360) çoğunluğuyla seçimlerin yenilenmesine karar verilmesi halinde, Cumhurbaşkanı bir defa daha aday olabilir.",
			"Cumhurbaşkanının kendisinin seçimlerin yenilenmesine karar vermesi halinde de Cumhurbaşkanının ikinci döneminde ise bir kez daha aday olabilme hakkı doğar.",
			"Genel seçime bir yıl veya daha az kalmışken Cumhurbaşkanlığı makamı boşalırsa, TBMM seçimi de Cumhurbaşkanı seçimiyle birlikte yenilenir ve 60 gün içinde birlikte yapılır."
		],
		correctIndex: 3,
		explanation: "Anayasa m.116/3’e göre yalnızca Cumhurbaşkanının ikinci döneminde TBMM tarafından seçimlerin yenilenmesine karar verilmesi halinde Cumhurbaşkanı bir defa daha aday olabilir; Cumhurbaşkanının kendi kararıyla seçimleri yenilemesi halinde üçüncü dönem adaylık imkanı doğmaz.",
		legalBasis: "1982 Anayasası m.101, m.106, m.116"
	},
	{
		id: "anayasa-14",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 14,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 83. maddesinde düzenlenen \"yasama sorumsuzluğu\" ve \"yasama dokunulmazlığı\" arasındaki farklara ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Yasama sorumsuzluğu mutlak ve sürekli olup milletvekilliği sona erdikten sonra da devam eder; TBMM tarafından kaldırılamaz.",
			"Milletvekilinin Meclis çalışmalarındaki söz ve düşüncelerini Meclis dışında tekrarlaması da TBMM Başkanlık Divanınca yasaklanmamışsa sorumsuzluk kapsamındadır.",
			"Seçimden önce soruşturmasına başlanılmış olmak kaydıyla Anayasa’nın 14. maddesindeki durumlar ile ağır cezayı gerektiren suçüstü hali dokunulmazlık kapsamı dışındadır.",
			"Yasama dokunulmazlığı bulunan milletvekili aleyhine hukuk davası (tazminat davası) açılamaz ve icra takibi yapılamaz.",
			"Dokunulmazlığın kaldırılması milletvekilini tutuklama/yargılama engelini kaldırır ancak milletvekilliğini sona erdirmez."
		],
		correctIndex: 3,
		explanation: "Yasama dokunulmazlığı (m.83/2) yalnızca ceza soruşturması ve kovuşturması bakımından \"tutulamama, sorguya çekilememe, tutuklanamama ve yargılanamama\" güvencesi sağlar; milletvekili aleyhine özel hukuk (tazminat/alacak) davaları açılabilir ve icra takibi yapılabilir.",
		legalBasis: "1982 Anayasası m.83"
	},
	{
		id: "anayasa-15",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 15,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 94. ve 98. maddelerine göre TBMM’nin iç işleyişi ve denetim araçlarıyla ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"TBMM Başkanlık Divanı için bir yasama döneminde iki seçim yapılır; ilk seçilenlerin görev süresi 2 yıl, ikinci devre için seçilenlerin süresi o yasama döneminin sonuna kadardır.",
			"TBMM Başkanı seçiminin 1. ve 2. oylamalarında üye tamsayısının 2/3’ü (400), 3. oylamada salt çoğunluğu (301) aranır; 4. oylamada en çok oy alan aday seçilir.",
			"TBMM Başkanı ve oturumu yöneten Başkanvekili, Genel Kurulda yapılan oylamalarda oy kullanamazlar.",
			"Yazılı soru, en geç on beş gün içinde cevaplandırılmak üzere milletvekillerinin yalnızca Cumhurbaşkanına, Cumhurbaşkanı yardımcılarına ve bakanlara yazılı olarak soru sormalarından ibarettir.",
			"2017 Anayasa değişikliği ile gensoru ve sözlü soru kaldırılmıştır."
		],
		correctIndex: 3,
		explanation: "Anayasa m.98/son uyarınca yazılı soru, en geç on beş gün içinde cevaplandırılmak üzere milletvekillerinin Cumhurbaşkanı yardımcılarına ve bakanlara yazılı olarak soru sormalarından ibarettir (Cumhurbaşkanının kendisine doğrudan yazılı soru yöneltilemez).",
		legalBasis: "1982 Anayasası m.94, m.98"
	},
	{
		id: "anayasa-16",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 16,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 161. maddesi uyarınca Merkezi Yönetim Bütçe Kanunu’nun hazırlanması, görüşülmesi ve süresinde yürürlüğe girememesi halinde uygulanacak geçici rejime ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Cumhurbaşkanı merkezi yönetim bütçe kanunu teklifini mali yılbaşından en az 75 gün önce TBMM’ye sunar.",
			"Bütçe teklifi TBMM Bütçe Komisyonunda (Plan ve Bütçe Komisyonu) 55 gün içinde görüşülüp kabul edilir; ardından Genel Kurulda yeni mali yılbaşına kadar karara bağlanır.",
			"TBMM üyeleri bütçe kanunu teklifinin Genel Kurulda görüşülmesi sırasında gider artırıcı veya gelirleri azaltıcı önerilerde bulunamazlar.",
			"Bütçe kanununun süresinde yürürlüğe konulamaması halinde geçici bütçe kanunu çıkarılır; geçici bütçe kanununun da çıkarılamaması durumunda yeni bütçe kabul edilinceye kadar bir önceki yılın bütçesi yeniden değerleme oranına göre artırılarak uygulanır.",
			"Kesin hesap kanunu teklifi, ilgili olduğu mali yılın sonundan başlayarak en geç üç ay içinde Cumhurbaşkanı tarafından TBMM’ye sunulur."
		],
		correctIndex: 4,
		explanation: "Anayasa m.161/son uyarınca kesin hesap kanunu teklifi, ilgili olduğu mali yılın sonundan başlayarak en geç 6 ay içinde Cumhurbaşkanı tarafından TBMM’ye sunulur; Sayıştay genel uygunluk bildirimini sunulmasından başlayarak en geç 75 gün içinde Meclise verir.",
		legalBasis: "1982 Anayasası m.161"
	},
	{
		id: "anayasa-17",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 17,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 90. maddesi uyarınca milletlerarası antlaşmaların onaylanması ve iç hukuktaki değeri hakkında aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Milletlerarası antlaşmaların onaylanması kural olarak Türkiye Büyük Millet Meclisinin onaylamayı bir kanunla uygun bulmasına bağlıdır.",
			"Ekonomik, ticari veya teknik ilişkileri düzenleyen ve süresi bir yılı aşmayan antlaşmalar, Devlet maliyesi bakımından yüklenme getirmemek ve kişi hallerine/mülkiyet haklarına dokunmamak şartıyla yayımlanma ile yürürlüğe konulabilir ve iki ay içinde TBMM’nin bilgisine sunulur.",
			"Usulüne göre yürürlüğe konulmuş milletlerarası antlaşmalar kanun hükmündedir ve bunlar hakkında Anayasaya aykırılık iddiası ile Anayasa Mahkemesine başvurulamaz.",
			"Temel hak ve özgürlüklere ilişkin milletlerarası antlaşmalarla kanunların aynı konuda farklı hükümler içermesi nedeniyle çıkabilecek uyuşmazlıklarda milletlerarası antlaşma hükümleri esas alınır.",
			"Usulüne göre yürürlüğe konulmuş milletlerarası antlaşmalara karşı Danıştay’da iptal davası açılabilir."
		],
		correctIndex: 4,
		explanation: "Milletlerarası antlaşmalar kanun hükmünde olup Anayasa m.90/son gereği bunlar hakkında Anayasaya aykırılık iddiasıyla AYM’ye başvurulamayacağı gibi idari yargıda (Danıştay’da) da iptal davasına konu edilemezler.",
		legalBasis: "1982 Anayasası m.90"
	},
	{
		id: "anayasa-18",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 18,
		difficulty: "İleri",
		stem: "1982 Anayasası m.68–69 ve 2820 sayılı Siyasi Partiler Kanunu uyarınca siyasi partilerin kuruluşu, mali denetimi ve kapatılmasına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Siyasi partiler önceden izin almaksızın kurulur; en az 30 Türk vatandaşı tarafından kurulabilir ve partilere üye olabilmek için 18 yaşını doldurmak gerekir.",
			"Siyasi partilerin gelir ve giderlerinin amaçlarına uygunluğunun denetimi Sayıştayın yardımını alarak Anayasa Mahkemesi tarafından yapılır.",
			"Bir siyasi partinin kapatılmasına, Yargıtay Cumhuriyet Başsavcısının açacağı dava üzerine Anayasa Mahkemesi tarafından dosya üzerinden veya sözlü açıklamalar dinlenerek kesin olarak karar verilir.",
			"Anayasa Mahkemesi, temelli kapatma yerine, dava konusu fiillerin ağırlığına göre ilgili siyasi partinin Devlet yardımından kısmen veya tamamen yoksun bırakılmasına da karar verebilir.",
			"Temelli kapatılan bir siyasi partinin beyan ve eylemleriyle kapatılmaya neden olan kurucu ve üyeleri, kapatma kararının Resmi Gazete’de yayımlanmasından itibaren 10 yıl süreyle başka bir partinin kurucusu, yöneticisi, denetçisi veya üyesi olamaz."
		],
		correctIndex: 4,
		explanation: "Anayasa m.69/9 gereği temelli kapatılmasına beyan veya faaliyetleriyle sebep olan kurucular dahil üyeler, Anayasa Mahkemesinin temelli kapatmaya ilişkin kesin kararının Resmi Gazete’de gerekçeli olarak yayımlanmasından başlayarak 5 yıl süreyle bir başka partinin kurucusu, üyesi, yöneticisi ve deneticisi olamazlar.",
		legalBasis: "1982 Anayasası m.68, m.69 · 2820 Sayılı Siyasi Partiler Kanunu"
	},
	{
		id: "anayasa-19",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 19,
		difficulty: "İleri",
		stem: "Türk anayasacılık tarihinde yürürlüğe giren anayasalar ve kurumsal yenilikleriyle ilgili aşağıdaki eşleştirmelerden hangisi yanlıştır?",
		options: [
			"1876 Kanun-i Esasi (1909 değişiklikleri sonrası): Padişahın sürgün yetkisi kaldırıldı, hükümetin meclise karşı sorumluluğu benimsendi ve meclisi fesih yetkisi zorlaştırıldı.",
			"1921 Teşkilat-ı Esasiye Kanunu: Meclis hükümeti sistemi benimsendi, yumuşak ve çerçeve anayasa niteliği taşıdı, ayrı bir yargı bölümü düzenlemedi.",
			"1924 Teşkilat-ı Esasiye Kanunu: Çoğunlukçu demokrasi anlayışını benimsedi; ancak 1928’de \"Devletin dini İslam’dır\" ibaresi çıkarıldı ve 1937’de Atatürk ilkeleri Anayasaya girdi.",
			"1961 Anayasası: Çift meclisli yasama (Millet Meclisi ve Cumhuriyet Senatosu), Anayasa Mahkemesi, Milli Güvenlik Kurulu ve Devlet Planlama Teşkilatını kurdu.",
			"1982 Anayasası: Başlangıçtan itibaren tek dereceli seçim, yüzde 10 ülke barajı ve Başbakanın Yüce Divanda yargılanması usulünü doğrudan Anayasa metninde düzenledi."
		],
		correctIndex: 4,
		explanation: "Yüzde 10 (günümüzde 2022 değişikliğiyle %7) seçim barajı Anayasa metninde değil, 2839 sayılı Milletvekili Seçimi Kanunu’nda düzenlenmiştir; 1982 Anayasasında seçim barajına dair bir oran yer almaz."
	},
	{
		id: "anayasa-20",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 20,
		difficulty: "İleri",
		stem: "1982 Anayasası m.149 ve 6216 sayılı Anayasa Mahkemesinin Kuruluşu ve Yargılama Usulleri Hakkında Kanun uyarınca Anayasa Mahkemesinin çalışma düzeniyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Anayasa Mahkemesi iki bölüm ve Genel Kurul halinde çalışır; bölümler başkanvekili başkanlığında dört üyenin katılımıyla toplanır ve bireysel başvuruları karara bağlar.",
			"Genel Kurul, Mahkeme Başkanının veya Başkanın belirleyeceği başkanvekilinin başkanlığında en az on üye ile toplanır.",
			"Siyasi partilere ilişkin dava ve başvurular, iptal ve itiraz davaları ile Yüce Divan sıfatıyla yürütülecek yargılamalara Genel Kurul bakar.",
			"Bireysel başvurularda kabul edilebilirlik incelemesi yapmak üzere komisyonlar oluşturulabilir.",
			"Anayasa Mahkemesi üyeleri görev süresi olan 12 yılın dolmasının ardından TBMM veya Cumhurbaşkanı tarafından bir dönem daha yeniden seçilebilirler."
		],
		correctIndex: 4,
		explanation: "Anayasa m.147 uyarınca Anayasa Mahkemesi üyeleri 12 yıl için seçilirler ve bir kimse iki defa Anayasa Mahkemesi üyesi seçilemez (üyeler 65 yaşını doldurunca emekliye ayrılırlar).",
		legalBasis: "1982 Anayasası m.147, m.149 · 6216 Sayılı Kanun"
	},
	{
		id: "idare-01",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 1,
		difficulty: "İleri",
		stem: "İdare hukukunda \"yetki devri\", \"imza devri\" ve \"vekalet\" kurumlarının hukuki sonuçlarıyla ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Yetki devri, kanunda açıkça öngörülmesi şartıyla yapılır; karar alma yetkisi ve buna bağlı sorumluluk devralan makama geçer.",
			"İmza devri kişiye yönelik olduğundan devreden veya devralan kamu görevlisinin görevi değiştiğinde imza devri kendiliğinden sona erer.",
			"Yetki devrinde yetkiyi devreden amir, devrettiği konuda artık kendi adına bizzat işlem yapma yetkisini kural olarak koruyamaz (yetkiyi geri almadıkça); imza devrinde ise devreden makam dilediği an bizzat imza atabilir.",
			"Yetkiyi devralan makam, devreden makamın yazılı talimat vermesi halinde kanuni dayanak aranmaksızın bu yetkiyi bir alt makama yeniden devredebilir (alt yetki devri).",
			"Vekalet, asıl makam sahibinin yokluğu veya boşalması halinde geçici olarak görev ve yetkilerin başka bir görevli tarafından yürütülmesidir; vekil asılın tüm yetkilerini kullanır."
		],
		correctIndex: 3,
		explanation: "Yetki devrinde \"alt yetki devri yasağı\" geçerlidir; kanunda açıkça izin verilmedikçe yetkiyi devralan makam devreden amirin yazılı izniyle dahi yetkiyi üçüncü bir makama devredemez."
	},
	{
		id: "idare-02",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 2,
		difficulty: "İleri",
		stem: "İdari işlemlerdeki \"yetki sakatlığı\" halleri ile yaptırımları eşleştirildiğinde aşağıdakilerden hangisi \"yokluk\" yaptırımına tabi olan bir örnek değildir?",
		options: [
			"Hiçbir memuriyet sıfatı bulunmayan bir vatandaşın kendisini kaymakam yerine koyarak yıkım kararı vermesi (yetki gasbı)",
			"Bir ilçe belediye meclisinin, adli yargı alanına giren bir boşanma davasını karara bağlaması (fonksiyon gasbı)",
			"Bir bakanlığın, tamamen başka bir bakanlığın görev ve yetki alanına giren bir konuda açık ve ağır biçimde işlem tesis etmesi (ağır yetki tecavüzü)",
			"Valinin imzalaması gereken bir atama onayının, yetkisi olmadığı halde vali yardımcısı tarafından imzalanması (basit yetki tecavüzü)",
			"İdareye tamamen yabancı ve olağanüstü koşullarda dahi meşruiyet kazandırılamayan fiili memur teorisi dışı işlemler"
		],
		correctIndex: 3,
		explanation: "Aynı idari teşkilat içinde hiyerarşik/yatay makamlar arasındaki yetki kayması niteliğindeki \"basit yetki tecavüzü\" (ve yer/zaman bakımından yetkisizlik) idari işlemin iptal edilebilirlik yaptırımına yol açar; yetki gasbı, fonksiyon gasbı ve ağır-bariz yetki tecavüzü ise yokluk doğurur."
	},
	{
		id: "idare-03",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 3,
		difficulty: "İleri",
		stem: "İdari işlemin \"şekil\" ve \"usul\" unsurlarına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"İdari işlemler kural olarak yazılı şekle tabidir; ancak acil kolluk emirleri gibi istisnai hallerde sözlü veya işaretlerle de tesis edilebilir.",
			"İşlemin sonucunu etkileme potansiyeli bulunan danışma görüşü alınmaması veya savunma hakkının kullandırılmaması \"asli şekil sakatlığı\" sayılır ve işlemin iptalini gerektirir.",
			"İşlemin esasını ve sonucunu etkilemeyen önemsiz usul eksiklikleri \"tali şekil sakatlığı\" olarak değerlendirilir ve tek başına iptal sebebi yapılmaz.",
			"İdari yargı mercileri, idari işlemin yetki unsurundaki sakatlığı re’sen gözetmekle birlikte, şekil ve sebep sakatlıklarını yalnızca davacı ileri sürdüğünde inceleyebilir.",
			"\"Usulde paralellik ilkesi\" uyarınca, aksi mevzuatta öngörülmedikçe bir idari işlem hangi makam ve usulle tesis edilmişse aynı makam ve usulle geri alınır veya kaldırılır."
		],
		correctIndex: 3,
		explanation: "İdari yargıda re’sen araştırma ilkesi geçerlidir; hakim yalnızca yetki unsurunu değil, işlemin sebep, konu, şekil ve amaç unsurlarındaki hukuka aykırılıkları da dosya kapsamından re’sen inceleyebilir."
	},
	{
		id: "idare-04",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 4,
		difficulty: "İleri",
		stem: "İdarenin tesis ettiği bireysel bir idari işlemin hukuka aykırı olduğunun sonradan anlaşılması üzerine idarece geri alınması ve kaldırılması (ilga) konusunda Danıştay İBK (E.1968/8, K.1973/14) uyarınca aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Yükümlendirici (kişi aleyhine hak daraltıcı) hukuka aykırı bireysel işlemler, idare tarafından süre sınırına bağlı olmaksızın geri alınabilir.",
			"Yararlandırıcı (hak doğurucu) hukuka aykırı bireysel işlemler, ilgilinin hilesi veya açık hata bulunmadıkça ancak dava açma süresi (60 gün) içinde geri alınabilir.",
			"İlgilinin idareyi aldatması (hilesi) veya yokluk/açık hata hallerinde yararlandırıcı işlem dava açma süresi geçtikten sonra dahi geri alınabilir.",
			"Hukuka uygun olarak tesis edilmiş hak doğurucu bir bireysel işlem, idarenin takdir yetkisine dayanılarak geçmişe etkili olarak geri alınabilir.",
			"İdari işlemin geleceğe etkili olarak ortadan kaldırılmasına \"ilga (kaldırma)\" adı verilir."
		],
		correctIndex: 3,
		explanation: "Hukuka uygun olarak tesis edilmiş ve kazanılmış hak doğurmuş bir bireysel idari işlem, hukuki güvenlik ve kazanılmış hakların korunması ilkesi gereği kural olarak geçmişe etkili biçimde geri alınamaz; yalnızca kanunda öngörülen koşullarda geleceğe etkili olarak kaldırılabilir.",
		legalBasis: "Danıştay İBK E.1968/8, K.1973/14"
	},
	{
		id: "idare-05",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 5,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 124. maddesi ve 2575 sayılı Danıştay Kanunu m.24 çerçevesinde yönetmeliklerle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Cumhurbaşkanı, bakanlıklar ve kamu tüzel kişileri, kendi görev alanlarını ilgilendiren kanunların ve Cumhurbaşkanlığı kararnamelerinin uygulanmasını sağlamak üzere ve bunlara aykırı olmamak şartıyla yönetmelik çıkarabilirler.",
			"Hangi yönetmeliklerin Resmi Gazete’de yayımlanacağı kanunla belirlenir.",
			"Cumhurbaşkanı, bakanlıklar ile kamu kurum ve kuruluşlarınca çıkarılan ve ülke çapında uygulanacak yönetmeliklerin iptali davalarına ilk derece mahkemesi olarak Danıştay bakar.",
			"Bir belediye meclisi tarafından çıkarılan ve yalnızca o belediye sınırları içinde uygulanacak yönetmeliğe karşı açılacak iptal davasına ilk derece mahkemesi olarak idare mahkemesi bakar.",
			"Tüzük çıkarma yetkisi 2017 Anayasa değişikliği sonrasında yalnızca bakanlıklara devredilmiştir."
		],
		correctIndex: 4,
		explanation: "2017 Anayasa değişikliği ile m.115 yürürlükten kaldırılarak \"Tüzük\" çıkarma yetkisi Türk hukuk sisteminden tamamen çıkarılmıştır (daha önce çıkarılmış mevcut tüzükler ise yürürlükte kalmaya devam eder).",
		legalBasis: "1982 Anayasası m.124 · 2575 Sayılı Danıştay Kanunu m.24"
	},
	{
		id: "idare-06",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 6,
		difficulty: "İleri",
		stem: "İdari sözleşmeler ve kamu hizmetlerinin görülme usulleriyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Bir sözleşmenin idari sözleşme sayılabilmesi için taraflardan en az birinin kamu idaresi/kamu tüzel kişisi olması, konusunun kamu hizmeti olması ve idareye özel hukuku aşan ayrıcalıklı yetkiler tanıması gerekir.",
			"Yap-İşlet-Devret (3996 s.K.) sözleşmeleri ile 4734/4735 sayılı kanunlara göre imzalanan kamu ihale sözleşmeleri kural olarak özel hukuk hükümlerine tabi olup uyuşmazlıkları adli yargıda görülür.",
			"Kamu hizmeti imtiyaz sözleşmelerinde sermaye, kâr ve zarar tamamen özel hukuk kişisine aittir; imtiyaz şartlaşma ve sözleşmeleri hakkında Danıştay iki ay içinde düşüncesini bildirir.",
			"Müşterek emanet usulünde kamu hizmetinin yürütülmesinde kâr ve zarar idareye ait olmakla birlikte hizmeti işleten özel kişiye elde edilen hasılat üzerinden pay verilir.",
			"İdari sözleşmelerin uygulanmasından doğan uyuşmazlıkların tamamı, tahkim şartı bulunsa dahi yalnızca idari yargıda çözümlenebilir."
		],
		correctIndex: 4,
		explanation: "1999 Anayasa değişikliği (m.125/1) uyarınca kamu hizmetleri ile ilgili imtiyaz şartlaşma ve sözleşmelerinde bunlardan doğan uyuşmazlıkların milli veya milletlerarası tahkim yoluyla çözülmesi öngörülebilir.",
		legalBasis: "1982 Anayasası m.125, m.155"
	},
	{
		id: "idare-07",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 7,
		difficulty: "İleri",
		stem: "\"İdari kolluk\" ve \"adli kolluk\" arasındaki ayrıma ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"İdari kolluk suç işlenmeden önce kamu düzenini korumaya yönelik önleyici nitelikte iken, adli kolluk suç işlendikten sonra delil toplama ve failleri yakalamaya yönelik bastırıcı niteliktedir.",
			"İdari kolluk işlemlerinden doğan uyuşmazlıklara idari yargıda, adli kolluk faaliyetlerinden doğan uyuşmazlıklara ise kural olarak adli yargıda bakılır.",
			"İdari kolluk yetkileri kural olarak düzenleyici işlem ve bireysel işlem yapma yetkilerini içerir; adli kolluk ise düzenleyici işlem yapamaz.",
			"Genel idari kolluk makamları merkezde Cumhurbaşkanı ve İçişleri Bakanı, illerde Vali, ilçelerde Kaymakamdır.",
			"Belediye zabıtası ve köy korucusu gibi özel idari kolluk birimleri hiçbir koşulda adli kolluk görevi ifa edemez."
		],
		correctIndex: 4,
		explanation: "Aynı personel/teşkilat somut olayın niteliğine göre hem idari kolluk hem adli kolluk görevi yürütebilir (fonksiyonel ayrım); örneğin suç işlenmesine tanık olan polis, jandarma veya özel kolluk görevlileri CMK kapsamında adli kolluk sıfatıyla suçüstü müdahalesinde bulunup Cumhuriyet savcısına bildirim yapar."
	},
	{
		id: "idare-08",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 8,
		difficulty: "İleri",
		stem: "İdarenin mali sorumluluğunu kaldıran veya azaltan nedenlerle ilgili aşağıdaki eşleştirmelerden hangisi hukuken doğrudur?",
		options: [
			"Mücbir sebep (deprem, sel vb. dışsal ve önlenemez olay), yalnızca hizmet kusuru sorumluluğunu kaldırır; kusursuz sorumluluğu etkilemez.",
			"Beklenmeyen (umulmayan) hal (ör. kamu hizmetinin iç bünyesindeki araç arızası), hizmet kusuru sorumluluğunu kaldırırken tehlike (risk) ilkesine dayalı kusursuz sorumluluğu ortadan kaldırmaz.",
			"Zarar görenin kendi ağır kusuru idarenin tazminat sorumluluğunu hiçbir durumda azaltamaz.",
			"Üçüncü kişinin kusuru, idarenin kusursuz sorumluluk hallerinde dahi tam tazminat ödemesini gerektirir.",
			"Hizmet kusuru ile idare ajanının kişisel kusurunun birleştiği görev kusurlarında zarar gören yalnızca memurun kendisine adli yargıda dava açabilir."
		],
		correctIndex: 1,
		explanation: "Mücbir sebep idarenin faaliyetinin dışından gelen, öngörülemez ve önlenemez olay olup illiyet bağını kestiğinden hem kusur hem de kusursuz sorumluluğu kaldırır; buna karşılık beklenmeyen hal (kaza) idarenin faaliyeti içinde doğduğundan yalnız kusur sorumluluğunu kaldırır, risk ilkesine dayalı kusursuz sorumluluğu kaldırmaz; görev kusurunda ise Anayasa m.129/5 uyarınca dava idare aleyhine açılır, idare rücu eder.",
		legalBasis: "1982 Anayasası m.125, m.129"
	},
	{
		id: "idare-09",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 9,
		difficulty: "İleri",
		stem: "657 sayılı Devlet Memurları Kanunu’nun 126., 127. ve 135. maddeleri uyarınca memur disiplin hukuku süreleri hakkında aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Uyarma, kınama ve aylıktan kesme cezaları disiplin amirleri tarafından; kademe ilerlemesinin durdurulması cezası disiplin kurulunun kararı alındıktan sonra atamaya yetkili amirler tarafından verilir.",
			"Devlet memurluğundan çıkarma cezası amirlerin bu yoldaki isteği üzerine, memurun bağlı bulunduğu kurumun yüksek disiplin kurulu kararı ile verilir.",
			"Uyarma, kınama, aylıktan kesme ve kademe ilerlemesinin durdurulması cezalarında fiilin öğrenildiği tarihten itibaren 1 ay içinde, Devlet memurluğundan çıkarma cezasında ise 6 ay içinde disiplin soruşturmasına başlanmalıdır.",
			"Disiplin cezasını gerektiren fiil ve hallerin işlendiği tarihten itibaren nihayet 2 yıl içinde disiplin cezası verilmediği takdirde ceza verme yetkisi zamanaşımına uğrar.",
			"Disiplin cezalarına karşı memurların itiraz süresi kararın tebliğinden itibaren 15 gün olup, itiraz yoluna başvurulmadan doğrudan idari yargıda dava açılamaz."
		],
		correctIndex: 4,
		explanation: "657 DMK m.135 uyarınca disiplin amirleri tarafından verilen uyarma, kınama ve aylıktan kesme cezalarına karşı disiplin kuruluna, kademe ilerlemesinin durdurulması cezasına karşı yüksek disiplin kuruluna kararın tebliğinden itibaren 7 gün içinde itiraz edilebilir (15 gün değil); ayrıca Anayasa m.129/3 gereği tüm disiplin cezalarına karşı doğrudan yargı yolu açıktır (itiraz zorunlu ön şart değildir).",
		legalBasis: "657 Sayılı DMK m.126, m.127, m.135"
	},
	{
		id: "idare-10",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 10,
		difficulty: "İleri",
		stem: "657 sayılı Devlet Memurları Kanunu’nun 137–145. maddelerinde düzenlenen \"görevden uzaklaştırma\" tedbirine ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Atamaya yetkili amirler, bakanlık ve genel müdürlük müfettişleri, illerde valiler ve ilçelerde kaymakamlar (ilçe idare şube başkanları hakkında valinin muvafakatiyle) görevden uzaklaştırmaya yetkilidir.",
			"Görevden uzaklaştırılan memur hakkında görevden uzaklaştırmayı izleyen 10 iş günü içinde soruşturmaya başlanması şarttır.",
			"Görevden uzaklaştırma tedbiri, ceza kovuşturması nedeniyle uygulandığı haller dışında en çok 3 ay devam edebilir; bu süre sonunda karar verilmezse memur görevine başlatılır.",
			"Görevden uzaklaştırılan ve görevi ile ilgili olsun veya olmasın herhangi bir suçtan tutuklanan veya gözaltına alınan memurlara bu süre içinde aylıklarının üçte ikisi (2/3) ödenir.",
			"Görevden uzaklaştırma bir disiplin cezası niteliğinde olduğundan, tedbir kararından önce memurun yazılı savunmasının alınması zorunludur."
		],
		correctIndex: 4,
		explanation: "657 DMK m.137 uyarınca görevden uzaklaştırma bir disiplin cezası değil, kamu hizmetinin gerektirdiği hallerde görevi başında kalmasında sakınca görülen memurlar hakkında alınan ihtiyati bir tedbirdir; bu nedenle savunma alma şartı aranmaz.",
		legalBasis: "657 Sayılı DMK m.137–145"
	},
	{
		id: "idare-11",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 11,
		difficulty: "İleri",
		stem: "657 sayılı Devlet Memurları Kanunu m.94–97 uyarınca memurluktan çekilme (istifa) ve yeniden atanma yasaklarıyla ilgili aşağıdaki eşleştirmelerden hangisi doğrudur?",
		options: [
			"Usulüne uygun çekilenler (yerine atanan gelene kadar veya 1 ay bekleyenler) 1 yıl; usulüne uymadan çekilenler 2 yıl geçmeden dönemezler.",
			"Usulüne uygun çekilenler 6 ay; yerine atananın gelmesini veya 1 aylık süreyi beklemeden çekilenler 1 yıl; devir ve teslim ile yükümlü olup bu işlemi tamamlamadan çekilenler 3 yıl geçmeden Devlet memurluğuna alınamazlar.",
			"Olağanüstü hal, seferberlik ve savaş hallerinde yerine atanacaklar gelip işe başlamadıkça görevini bırakanlar 5 yıl geçtikten sonra yeniden atanabilirler.",
			"Mezuniyetsiz ve mazeretsiz olarak kesintisiz 5 gün göreve gelmeyen memur müstafi sayılır ve 6 ay süreyle memurluğa dönemez.",
			"Çekilme isteğini yazılı olarak bildiren memur, amiri kabul etmese dahi aynı gün görevini terk edebilir ve bekleme süresine tabi değildir."
		],
		correctIndex: 1,
		explanation: "657 DMK m.94 ve m.97 uyarınca: usulüne uygun çekilenler 6 ay, bekleme süresine (yerine atanan gelene kadar en fazla 1 ay) uymadan çekilenler 1 yıl, devir-teslim yapmadan çekilenler 3 yıl geçmeden memuriyete alınamazlar; OHAL/seferberlik/savaş halinde izinsiz görev bırakanlar ise hiçbir surette Devlet memurluğuna alınamazlar; müstafi sayılma süresi ise kesintisiz 10 gündür.",
		legalBasis: "657 Sayılı DMK m.94, m.96, m.97"
	},
	{
		id: "idare-12",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 12,
		difficulty: "İleri",
		stem: "2577 sayılı İdari Yargılama Usulü Kanunu’nun (İYUK) 14. maddesine göre dava dilekçeleri üzerinde yapılacak \"ilk inceleme\" hususlarının kanundaki inceleme sırası aşağıdakilerin hangisinde doğru verilmiştir?",
		options: [
			"Ehliyet – Süre aşımı – Görev ve yetki – Husumet – İdari merci tecavüzü",
			"Görev ve yetki – İdari merci tecavüzü – Ehliyet – İdari davaya konu olacak kesin ve yürütülmesi gereken işlem olup olmadığı – Süre aşımı – Husumet – m.3 ve m.5’e uygunluk",
			"Süre aşımı – Görev ve yetki – Husumet – Ehliyet – İdari merci tecavüzü",
			"İdari merci tecavüzü – Süre aşımı – Görev ve yetki – Ehliyet – Kesin ve yürütülmesi gereken işlem",
			"m.3 ve m.5’e uygunluk – Görev ve yetki – Ehliyet – Süre aşımı – Husumet"
		],
		correctIndex: 1,
		explanation: "2577 sayılı İYUK m.14/3 uyarınca dilekçeler şu sırayla incelenir: a) Görev ve yetki, b) İdari merci tecavüzü, c) Ehliyet, d) İdari davaya konu olacak kesin ve yürütülmesi gereken bir işlem olup olmadığı, e) Süre aşımı, f) Husumet, g) 3. ve 5. maddelere uygun olup olmadıkları.",
		legalBasis: "2577 Sayılı İYUK m.14"
	},
	{
		id: "idare-13",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 13,
		difficulty: "İleri",
		stem: "2577 sayılı İYUK m.11’e göre kendisine bir idari işlem tebliğ edilen ilgili, tebliğden sonraki 20. günde bir üst makama (yoksa işlemi yapmış olan makama) başvurarak işlemin kaldırılmasını istemiştir. İdarenin 30 gün boyunca hiçbir cevap vermemesi halinde, ilgilinin (genel 60 günlük dava açma süresine tabi idare mahkemesinde) kalan dava açma süresi ve zımni ret tarihi hakkında aşağıdakilerden hangisi doğrudur?",
		options: [
			"İstek 60. günün sonunda zımnen reddedilmiş sayılır ve yeni baştan 60 gün dava açma süresi başlar.",
			"Başvurunun yapıldığı tarihten itibaren 30 gün geçmesiyle istek reddedilmiş sayılır; başvuru öncesinde 20 gün geçtiği için 30 günlük zımni ret süresinin bitimini izleyen günden itibaren kalan 40 gün içinde dava açılabilir.",
			"Üst makama başvuru dava açma süresini keser; zımni ret tarihinden itibaren yeniden 60 gün süre işler.",
			"İdare 30 gün içinde cevap vermese bile ilgili 6 ay daha cevap beklemek zorundadır.",
			"Zımni ret tarihinden itibaren yalnızca 15 gün içinde dava açılabilir."
		],
		correctIndex: 1,
		explanation: "7331 sayılı Kanun değişikliği sonrası İYUK m.11 uyarınca üst makama başvuru, işlemeye başlamış olan dava açma süresini durdurur (kesmez). 30 gün içinde cevap verilmezse istek reddedilmiş sayılır ve durmuş olan dava açma süresi (60 - 20 = 40 gün) kaldığı yerden işlemeye devam eder.",
		legalBasis: "2577 Sayılı İYUK m.11 (7331 s.K. değ.)"
	},
	{
		id: "idare-14",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 14,
		difficulty: "İleri",
		stem: "2577 sayılı İYUK m.27 uyarınca \"yürütmenin durdurulması\" (YD) kurumuna ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Danıştay veya idari mahkemeler, idari işlemin uygulanması halinde telafisi güç veya imkansız zararların doğması ve idari işlemin açıkça hukuka aykırı olması şartlarının birlikte gerçekleşmesi durumunda, davalı idarenin savunması alındıktan veya savunma süresi geçtikten sonra gerekçe göstererek yürütmenin durdurulmasına karar verebilir.",
			"Uygulanmakla etkisi tükenecek olan idari işlemlerin yürütülmesi, savunma alındıktan sonra yeniden karar verilmek üzere, idarenin savunması alınmaksızın da durdurulabilir.",
			"Yürütmenin durdurulması istemleri hakkında verilen kararlara karşı, kararın tebliğini izleyen günden itibaren 7 gün içinde bir defaya mahsus olmak üzere itiraz edilebilir.",
			"Aynı sebeplere dayanılarak ikinci kez yürütmenin durdurulması isteminde bulunulamaz.",
			"Kamu görevlileri hakkında tesis edilen atama, naklen atama, görev ve unvan değişikliği işlemleri hiçbir koşulda uygulanmakla etkisi tükenecek işlem sayılmaz ve savunma alınmadan YD kararı verilebilir."
		],
		correctIndex: 4,
		explanation: "İYUK m.27/2’nin açık düzenlemesine göre kamu görevlileri hakkında tesis edilen atama, naklen atama, görev ve unvan değişikliği, geçici veya sürekli görevlendirmelere ilişkin idari işlemler \"uygulanmakla etkisi tükenecek işlemlerden sayılmaz\"; dolayısıyla bu işlemlerde davalı idarenin savunması alınmadan (veya savunma süresi geçmeden) yürütmenin durdurulması kararı verilemez.",
		legalBasis: "2577 Sayılı İYUK m.27"
	},
	{
		id: "idare-15",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 15,
		difficulty: "İleri",
		stem: "2577 sayılı İYUK m.12 ve m.13 uyarınca tam yargı davalarının açılma usulüne ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"İdari işlemlerden hakları ihlal edilenler doğrudan tam yargı davası açabilecekleri gibi, iptal ve tam yargı davalarını birlikte de açabilirler.",
			"İdari işlem nedeniyle önce iptal davası açanlar, bu davanın karara bağlanması üzerine (veya kararın kesinleşmesiyle) kanun yollarına göre tebliğden itibaren 60 günlük dava açma süresi içinde tam yargı davası açabilirler.",
			"İdari eylemlerden hakları ihlal edilenlerin idari dava açmadan önce, eylemi öğrendikleri tarihten itibaren 1 yıl ve her halde eylem tarihinden itibaren 5 yıl içinde ilgili idareye başvurup haklarının yerine getirilmesini istemeleri zorunludur.",
			"İdareye m.13 kapsamında yapılan ön başvuru 30 gün içinde cevap verilmemek suretiyle zımnen reddedilirse, bu 30 günlük sürenin bitimini izleyen günden itibaren 60 gün içinde tam yargı davası açılabilir.",
			"Adli yargıda yanlışlıkla açılan tam yargı davasının görev yönünden reddi kararının kesinleşmesinden itibaren idari yargıda açılacak davalarda 30 günlük genel ek süre içinde dahi ön karar (m.13) başvurusu yapılmamışsa dava doğrudan reddedilir."
		],
		correctIndex: 4,
		explanation: "İYUK m.13/2 uyarınca görevli olmayan adli yargı mercilerine açılan tam yargı davasının görev yönünden reddi halinde, sonradan idari yargı mercilerine açılacak davalarda idareye başvurma (ön karar) şartı aranmaz; İYUK m.9 gereği adli yargının görevsizlik kararının kesinleşmesini izleyen günden itibaren 30 gün içinde idari yargıda dava açılır.",
		legalBasis: "2577 Sayılı İYUK m.9, m.12, m.13"
	},
	{
		id: "idare-16",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 16,
		difficulty: "İleri",
		stem: "2942 sayılı Kamulaştırma Kanunu hükümlerine göre kamulaştırma süreci ve dava yollarıyla ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Belediye encümeninin kamu yararı kararı ilçelerde kaymakam, il merkezlerinde vali tarafından; köy ihtiyar meclisinin kamu yararı kararı ise ilçelerde kaymakam, merkez ilçede vali tarafından onaylanır.",
			"İdare, kamulaştırma bedelinin tespiti ve taşınmazın idare adına tescili için taşınmazın bulunduğu yer Asliye Hukuk Mahkemesine başvurur.",
			"Malik, kamulaştırma işleminin iptali için tebligat tarihinden itibaren 30 gün içinde idari yargıda iptal davası açabilir.",
			"Taşınmaz malın kamulaştırma bedelinin kesinleşmesinden itibaren 5 yıl içinde kamulaştırma amacına uygun hiçbir işlem veya tesisat yapılmazsa, eski malik bedeli yasal faiziyle ödeyerek 1 yıl içinde taşınmazını geri alabilir.",
			"2942 sayılı Kanun m.27 kapsamındaki acele kamulaştırma kararları, ilgili belediye meclisinin talebi üzerine doğrudan Çevre, Şehircilik ve İklim Değişikliği Bakanı tarafından verilir."
		],
		correctIndex: 4,
		explanation: "2942 sayılı Kanun m.27 uyarınca acele kamulaştırma; yurt savunması ihtiyacına veya aceleliğine Cumhurbaşkanınca karar alınacak hallerde ya da özel kanunlarda öngörülen olağanüstü durumlarda Cumhurbaşkanı kararı ile (kıymet takdiri dışındaki işlemler sonradan tamamlanmak üzere) gerçekleştirilir.",
		legalBasis: "2942 Sayılı Kamulaştırma Kanunu m.6, m.10, m.14, m.23, m.27"
	},
	{
		id: "idare-17",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 17,
		difficulty: "İleri",
		stem: "Kamu mallarının türleri ve hukuki rejimine ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Sahipsiz mallar (kıyılar, kayalar, tepeler, dağlar ve onlardan çıkan kaynaklar) ile orta malları (meralar, yaylaklar, kışlaklar, yollar, meydanlar) herkesin doğrudan ortak yararlanmasına açık kamusal mallardır.",
			"Hizmet malları (hükümet konakları, okullar, devlet hastaneleri), kamu hizmetinin görülmesine tahsis edilmiş olup tahsis kararı kaldırılmadıkça özel mala dönüşmezler.",
			"Kamu malları devir ve ferağ edilemez, zamanaşımı yoluyla iktisap edilemez, haczedilemez ve kamulaştırılamaz.",
			"Kamu mallarının özel kişilerce izinsiz işgali (fuzuli şagil) halinde, 2886 sayılı Devlet İhale Kanunu m.75 uyarınca ecrimisil talep edilir ve taşınmaz mülki idare amirince en geç 15 gün içinde tahliye ettirilir.",
			"Kamu mallarının tahsis amacına aykırı biçimde belediye encümeni kararıyla icra takibine konu edilerek haczedilmesi mümkündür."
		],
		correctIndex: 4,
		explanation: "Kamu malları haczedilemez ve cebri icraya konu edilemez; 5393 sayılı Belediye Kanunu m.15/son ve İİK m.82 uyarınca da belediyelerin kamu hizmetinde fiilen kullanılan malları haczedilemez.",
		legalBasis: "2886 Sayılı Kanun m.75 · 5393 Sayılı Kanun m.15 · 3621 Sayılı Kıyı Kanunu"
	},
	{
		id: "idare-18",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 18,
		difficulty: "İleri",
		stem: "657 sayılı Devlet Memurları Kanunu’nda düzenlenen izin hakları ve adaylık statüsüyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Hizmet süresi 1 yıldan 10 yıla kadar (10 yıl dahil) olan devlet memurlarının yıllık izin süresi 20 gün, 10 yıldan fazla olanların ise 30 gündür.",
			"Memura eşinin doğum yapması halinde isteği üzerine 10 gün babalık izni; kendisinin veya çocuğunun evlenmesi ya da eş, çocuk, anne, baba veya kardeşinin ölümü halinde isteği üzerine 7 gün mazeret izni verilir.",
			"Adaylık süresi 1 yıldan az, 2 yıldan çok olamaz ve adaylık süresi içinde aday memurun başka kurumlara nakli yapılamaz.",
			"Adaylık devresi içinde veya sonunda başarısız olanların memurlukla ilişkileri kesilir ve sağlık nedenleri hariç 3 yıl süreyle Devlet memurluğuna alınmazlar.",
			"Bir önceki yıl kullanılmayan yıllık izinler memurun talebi halinde takip eden beş yıl boyunca biriktirilerek topluca kullanılabilir."
		],
		correctIndex: 4,
		explanation: "657 DMK m.103 uyarınca birbirini izleyen iki yılın izni bir arada verilebilir; cari yıl ile bir önceki yıl hariç, önceki yıllara ait kullanılmayan izin hakları düşer (5 yıl biriktirilemez).",
		legalBasis: "657 Sayılı DMK m.54, m.56–57, m.102–104"
	},
	{
		id: "idare-19",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 19,
		difficulty: "İleri",
		stem: "4734 sayılı Kamu İhale Kanunu ve 2886 sayılı Devlet İhale Kanunu arasındaki temel farklar ve idari başvuru yollarıyla ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"4734 sayılı Kanun idarelerin mal/hizmet alımları ile yapım işlerini (gider ihalelerini); 2886 sayılı Kanun ise satım, kiraya verme, trampa ve mülkiyetin gayri ayni hak tesisi gibi gelir getirici işlemleri düzenler.",
			"4734 sayılı Kanunda temel ihale usulleri açık ihale, belli istekliler arasında ihale ve pazarlık usulüdür; doğrudan temin bir ihale usulü değil istisnai bir alım yöntemidir.",
			"4734 sayılı Kanun kapsamındaki ihale sürecine ilişkin hukuka aykırılık iddialarında ilgililer öncelikle ihaleyi yapan idareye şikayet, ardından Kamu İhale Kurumuna (KİK) itirazen şikayet başvurusunda bulunmak zorundadır.",
			"Şikayet ve itirazen şikayet başvuruları, dava açılması öncesi tüketilmesi gereken zorunlu idari başvuru yollarıdır.",
			"4734 sayılı Kanuna göre ihaleyi kazanan yükleniciyle imzalanan ihale sözleşmesinin uygulanmasından doğan uyuşmazlıklar idari yargıda görülür."
		],
		correctIndex: 4,
		explanation: "4734 sayılı Kanun kapsamındaki ihale sürecinde sözleşme imzalanana kadar yapılan işlemler idari işlem olup idari yargının (itirazen şikayet sonrası KİK kararına karşı idare mahkemesi) görev alanına girer; ancak sözleşme imzalandıktan sonra sözleşmenin uygulanmasından doğan uyuşmazlıklar 4735 sayılı Kanun gereği özel hukuk hükümlerine tabi olduğundan adli yargıda görülür.",
		legalBasis: "4734 Sayılı KİK m.18, m.22, m.54–56 · 4735 Sayılı Kanun · 2886 Sayılı DİK"
	},
	{
		id: "idare-20",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 20,
		difficulty: "İleri",
		stem: "2577 sayılı İYUK’ta (6545 sayılı Kanun sonrası) düzenlenen kanun yolları (istinaf, temyiz ve kararların uygulanması) ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"İdare ve vergi mahkemelerinin kararlarına karşı, başka kanunlarda farklı süre öngörülse dahi kararın tebliğinden itibaren 30 gün içinde Bölge İdare Mahkemesine (BİM) istinaf yoluna başvurulabilir.",
			"Bölge İdare Mahkemesi kararları kural olarak kesindir; ancak İYUK m.46’da sayılan davalara (düzenleyici işlemler, parasal sınırı aşan tam yargı ve vergi davaları, meslekten çıkarma, imar/kamulaştırma/ihale vb.) ilişkin BİM kararlarına karşı 30 gün içinde Danıştay’da temyiz yoluna başvurulabilir.",
			"2577 sayılı İYUK’ta olağan kanun yolu olarak \"kararın düzeltilmesi\" yolu 2014 yılında (6545 s.K.) yürürlükten kaldırılmıştır.",
			"İdari yargı mercilerince verilen esasa ve yürütmenin durdurulmasına ilişkin kararların icaplarına göre idare, gecikmeksizin ve kararın tebliğinden itibaren en geç 30 gün içinde işlem tesis etmeye veya eylemde bulunmaya mecburdur.",
			"İstinaf incelemesi sırasında Bölge İdare Mahkemesi, ilk derece mahkemesi kararını hukuka uygun bulmazsa dosyayı her halde yeniden karar verilmek üzere ilk derece mahkemesine geri göndermek zorundadır."
		],
		correctIndex: 4,
		explanation: "İYUK m.45/4 uyarınca BİM, ilk derece mahkemesi kararını hukuka uygun bulmadığı takdirde istinaf başvurusunun kabulü ile ilk derece mahkemesi kararının kaldırılmasına karar vererek işin esası hakkında kendisi yeniden hüküm kurar (sadece ilk inceleme üzerine verilen kararlara karşı vb. istisnai hallerde geri gönderir).",
		legalBasis: "2577 Sayılı İYUK m.28, m.45, m.46"
	},
	{
		id: "idare-21",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 21,
		difficulty: "İleri",
		stem: "5326 sayılı Kabahatler Kanunu uyarınca idari yaptırımlara karşı başvuru ve yargı yoluyla ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"İdari para cezası ve mülkiyetin kamuya geçirilmesine ilişkin idari yaptırım kararlarına karşı, kanunda aksine hüküm yoksa kararın tebliği veya tefhimi tarihinden itibaren en geç 15 gün içinde Sulh Ceza Hakimliğine başvurulabilir.",
			"Kanunda açıkça idari yargı yoluna gidileceği öngörülen özel haller (ör. SPK, EPDK, Rekabet Kurulu, RTÜK cezaları) ile idari yargının görev alanına giren bir işlemle birlikte verilen idari yaptırımlara karşı idare mahkemesinde dava açılır.",
			"İdari yaptırım kararına karşı sulh ceza hakimliğine başvuruda bulunulması kararın yerine getirilmesini kendiliğinden durdurmaz.",
			"Kabahatler Kanunu kapsamındaki idari para cezaları maktu veya nispi olarak kanunla öngörülür; ancak Cumhurbaşkanı ve valiler de genel emirle doğrudan yeni kabahat türü ve idari para cezası miktarı ihdas edebilir.",
			"İdari para cezasını kanun yoluna başvurmadan önce ödeyen kişiden cezanın dörtte üçü (3/4) tahsil edilir (peşin ödeme indirimi)."
		],
		correctIndex: 3,
		explanation: "5326 sayılı Kabahatler Kanunu m.4’te düzenlenen kanunilik ilkesi uyarınca hangi fiillerin kabahat oluşturduğu ancak kanunla belirlenir (yürütme veya mülki idare amirleri yalnızca kanunun açıkça yetki verdiği çerçevede emir/yasak kapsamını belirleyebilir; kendi başına yeni kabahat veya ceza miktarı ihdas edemezler).",
		legalBasis: "5326 Sayılı Kabahatler Kanunu m.4, m.17, m.27"
	},
	{
		id: "idare-22",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 22,
		difficulty: "İleri",
		stem: "2247 sayılı Uyuşmazlık Mahkemesinin Kuruluş ve İşleyişi Hakkında Kanun ve 1982 Anayasası m.158 uyarınca Uyuşmazlık Mahkemesiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Adli ve idari yargı mercileri arasındaki görev ve hüküm uyuşmazlıklarını kesin olarak çözümlemeye yetkilidir.",
			"Uyuşmazlık Mahkemesinin başkanlığını Anayasa Mahkemesince kendi üyeleri arasından görevlendirilen üye yapar.",
			"Diğer mahkemelerle Anayasa Mahkemesi arasındaki görev uyuşmazlıklarında Anayasa Mahkemesinin kararı esas alınır.",
			"Adli yargıda açılan bir davada davalı idare tarafından görev itirazında bulunulması ve itirazın reddedilmesi üzerine, ilgili Başsavcı tarafından olumlu görev uyuşmazlığı çıkarılabilir.",
			"Hüküm uyuşmazlığının doğabilmesi için adli ve idari yargı mercilerince verilen çelişkili kararların kesinleşmiş olması şart değildir; istinaf aşamasındaki kararlar için de hüküm uyuşmazlığı başvurusu yapılabilir."
		],
		correctIndex: 4,
		explanation: "2247 sayılı Kanun m.24 uyarınca hüküm uyuşmazlığının doğabilmesi için adli ve idari yargı mercilerinden en az ikisi tarafından, görevle ilgili olmaksızın kesin olarak verilmiş veya kesinleşmiş, aynı konuya ve sebebe ilişkin, taraflarından en az biri aynı olan ve kararlar arasındaki çelişki yüzünden hakkın yerine getirilmesi olanaksız bulunan haller gereklidir.",
		legalBasis: "1982 Anayasası m.158 · 2247 Sayılı Kanun m.17, m.24"
	}
];
// src/data/questions/idari_mahalli_ekonomi.ts
var IDARI_MAHALLI_EKONOMI_QUESTIONS = [
	{
		id: "idari_yapi-01",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 1,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 123. maddesinde düzenlenen \"idarenin bütünlüğü\" ilkesini sağlayan \"hiyerarşi\" ve \"idari vesayet\" denetimleri arasındaki hukuki farklara ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Hiyerarşi aynı kamu tüzel kişiliği içinde geçerliyken, idari vesayet merkezi idare ile ayrı kamu tüzel kişiliğine sahip yerinden yönetim kuruluşları arasında uygulanır.",
			"Hiyerarşi yetkisi kanunda açıkça yazılmasa dahi idarenin doğasından doğan olağan bir yetkidir; idari vesayet yetkisi ise istisnai olup ancak kanunla öngörülen hallerde kullanılabilir.",
			"Hem hiyerarşik denetim hem de idari vesayet denetimi kural olarak yalnızca hukukilik denetimini kapsar; yerindelik denetimi hiçbir şekilde idari vesayette uygulanamaz.",
			"Hiyerarşik amir, kanunda özel olarak yasaklanmadıkça astın işlemlerini iptal edebilir, geri alabilir, değiştirebilir veya düzeltilmesini isteyebilir; ancak kanunda açık yetki olmadıkça astın yerine geçip doğrudan işlem tesis edemez.",
			"İdari vesayet makamı, kanunda açıkça istisna öngörülmedikçe yerinden yönetim organının yerine geçerek onun adına doğrudan idari işlem tesis edemez (ikame yasağı)."
		],
		correctIndex: 2,
		explanation: "Hiyerarşi denetimi hem hukuka uygunluk hem de yerindelik denetimini içerir; idari vesayet de kural olarak hukukilik denetimi olmakla birlikte kanunda açıkça öngörülen hallerde (ör. onay yetkilerinde) yerindelik denetimini de kapsayabilir.",
		legalBasis: "1982 Anayasası m.123, m.127/5"
	},
	{
		id: "idari_yapi-02",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 2,
		difficulty: "İleri",
		stem: "5442 sayılı İl İdaresi Kanunu’nun 2. maddesi uyarınca mülki idare bölümlerinin kurulması ve değiştirilmesine ilişkin aşağıdaki yetki eşleştirmelerinden hangisi doğrudur?",
		options: [
			"Yeni il ve ilçe kurulması, kaldırılması, merkezlerinin belirtilmesi, adlarının değiştirilmesi ve bir ilçenin başka bir ile bağlanması Cumhurbaşkanı kararıyla yapılır.",
			"Bir köy veya kasabanın aynı il içinde bir ilçeden diğerine bağlanması, yeniden köy kurulması ve köy adlarının değiştirilmesi doğrudan Valinin kararıyla kesinleşir.",
			"Bir köy veya kasabanın aynı il içinde bir ilçeden diğerine bağlanması, İçişleri Bakanlığının kararı ve Cumhurbaşkanının tasdiki (onayı) ile yapılır.",
			"Yeniden köy kurulması ve yerinin değiştirilmesi İçişleri Bakanlığı kararıyla kesinleşir; Cumhurbaşkanı onayına sunulmaz.",
			"İl ve ilçe sınırlarının değiştirilmesi için yalnızca İl Genel Meclisi kararının Resmi Gazete’de yayımlanması yeterlidir."
		],
		correctIndex: 2,
		explanation: "5442 sayılı Kanun m.2’ye göre: il ve ilçe kurulması, kaldırılması, merkez ve adlarının değiştirilmesi, bir ilçenin başka ile bağlanması kanun ile; bucak kurulması/kaldırılması ile bir köy veya kasabanın aynı il içinde başka ilçeye bağlanması İçişleri Bakanlığının kararı ve Cumhurbaşkanının tasdiki ile; yeniden köy kurulması, yerinin ve adının değiştirilmesi, aynı ilçe içinde bağlanması ise Çevre/İçişleri mevzuatı gereği İçişleri Bakanlığının tasvibi/tasdiki ile yapılır.",
		legalBasis: "5442 Sayılı İl İdaresi Kanunu m.2"
	},
	{
		id: "idari_yapi-03",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 3,
		difficulty: "İleri",
		stem: "5442 sayılı İl İdaresi Kanunu’na göre \"Vali\" ve \"Kaymakam\"ın hukuki statüsü ve yetkileri karşılaştırıldığında aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Vali ilde Devletin ve Cumhurbaşkanının temsilcisi ve idari yürütme vasıtasıdır; Kaymakam ise ilçede yalnızca Cumhurbaşkanının idari yürütme vasıtasıdır (Devleti temsil etmez).",
			"Vali 3 No’lu CBK I sayılı cetvel kapsamında doğrudan Cumhurbaşkanı kararıyla atanan istisnai memurdur; Kaymakam ise güvenceli meslek memurudur.",
			"Vali kanunların ve CBK’ların verdiği yetkiye dayanarak genel emir çıkarabilir ve aykırı davrananlara Kabahatler Kanunu m.32 uyarınca idari para cezası uygulanmasını sağlayabilir; Kaymakam genel emir çıkaramaz.",
			"Vali ilde yabancı konsolosluklarla ve komşu devletlerin sınır makamlarıyla doğrudan yazışabilir; Kaymakam yalnızca valilik aracılığıyla yazışma yapabilir.",
			"Hem Vali hem de Kaymakam, 1982 Anayasası m.126 uyarınca doğrudan \"yetki genişliği\" ilkesine dayanarak merkezi idare adına merkeze danışmadan karar alma yetkisine sahiptir."
		],
		correctIndex: 4,
		explanation: "1982 Anayasası m.126/2’de \"İllerin idaresi yetki genişliği esasına dayanır\" hükmü yer alır; dolayısıyla yetki genişliği ilkesi yalnızca il idaresinin başı olan Valiye tanınmıştır, Kaymakam yetki genişliğine sahip değildir.",
		legalBasis: "1982 Anayasası m.126 · 5442 Sayılı Kanun m.9, m.11/C, m.27"
	},
	{
		id: "idari_yapi-04",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 4,
		difficulty: "İleri",
		stem: "5442 sayılı İl İdaresi Kanunu m.11 ve m.32 uyarınca Valinin ve Kaymakamın kolluk ve olağanüstü durum yetkileriyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Vali, il sınırları içinde bulunan genel ve özel bütün kolluk kuvvet ve teşkilatının amiridir.",
			"Vali, il içinde çıkabilecek toplumsal olayları elindeki kolluk kuvvetleriyle bastıramayacağını anlarsa, en yakın askeri birlik komutanlığından yardım isteyebilir; askeri komutanlık bu talebi gecikmeksizin yerine getirmek zorundadır.",
			"Vali, kamu düzeni ve güvenliğinin olağan hayatı durduracak şekilde bozulması halinde belirli kişilerin il sınırlarına giriş-çıkışını 15 günü geçmemek üzere sınırlayabilir ve belirli yerlere girişi yasaklayabilir.",
			"Kaymakam, ilçe sınırları içindeki genel ve özel kolluk kuvvetlerinin amiridir; suç işlenmesini önlemek ve kamu düzenini korumak için gereken tedbirleri alır.",
			"Kaymakam, ilçede asayişin bozulması durumunda kolluk kuvvetlerinin yetersiz kalması halinde ilçedeki askeri birliklerin komutanına doğrudan harekat emri vererek birlikleri sevk ve idare eder."
		],
		correctIndex: 4,
		explanation: "5442 sayılı Kanun m.32 ve m.11/D uyarınca Kaymakam olağanüstü ve acele hallerde en yakın askeri komutanlığa bildirimde bulunup yardım isteyebilir ancak askeri birliklerin komuta, sevk ve idaresi askeri komutanlığa aittir; mülki amir askeri birliklere harekat emri veremez.",
		legalBasis: "5442 Sayılı İl İdaresi Kanunu m.11, m.32"
	},
	{
		id: "idari_yapi-05",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 5,
		difficulty: "İleri",
		stem: "5442 sayılı İl İdaresi Kanunu m.57 ve m.58’de düzenlenen \"İl İdare Kurulu\" ve \"İlçe İdare Kurulu\"nun oluşumuyla ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"İl İdare Kurulu; Valinin başkanlığında Hukuk İşleri Müdürü, Defterdar, Milli Eğitim Müdürü, Çevre-Şehircilik/Bayındırlık Müdürü, Sağlık Müdürü ve Tarım-Orman Müdüründen oluşur.",
			"İlçe İdare Kurulu; Kaymakamın başkanlığında Yazı İşleri Müdürü, Malmüdürü, İlçe Sağlık Müdürü (Hükümet Tabibi), İlçe Milli Eğitim Müdürü ve İlçe Tarım/Orman Müdüründen (Veteriner/Ziraat temsilcisi) oluşur.",
			"Vali ve Kaymakam gerekli gördükleri hallerde diğer idare şube başkanlarını da bilgi almak üzere kurul toplantılarına çağırabilirler; ancak bu kişilerin oy hakkı yoktur.",
			"İl ve İlçe İdare Kurullarının adli ve idari yargı yetkileri bugün tümüyle kaldırılmış olup yalnızca idari ve istişari kararlar alırlar.",
			"İl ve İlçe İdare Kurullarında oyların eşitliği halinde toplantıya katılan en kıdemli müdürün oyu iki oy sayılır."
		],
		correctIndex: 4,
		explanation: "5442 sayılı Kanun m.61 uyarınca İl ve İlçe İdare Kurullarında oyların eşitliği halinde Kurul Başkanının (Vali veya Kaymakamın) bulunduğu tarafın oyu üstün sayılır.",
		legalBasis: "5442 Sayılı İl İdaresi Kanunu m.57–61"
	},
	{
		id: "idari_yapi-06",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 6,
		difficulty: "İleri",
		stem: "5442 sayılı İl İdaresi Kanunu uyarınca Kaymakamın ilçedeki kamu görevlileri ve adli/askeri makamlarla ilişkilerine dair aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Kaymakam, ilçedeki genel idare memurları (adli ve askeri makamlar hariç) hakkında 657 DMK uyarınca uyarma ve kınama cezası verebilir; daha ağır disiplin cezaları için teklifte bulunabilir.",
			"Kaymakam, ilçe idare şube başkanları hakkındaki görevden uzaklaştırma tedbirini ancak valinin muvafakati ile uygulayabilir; diğer ilçe memurları için doğrudan uygulayıp valiye bildirir.",
			"Kaymakam, ilçedeki adli ve askeri daireler dışındaki bütün devlet daire ve müesseselerini bizzat veya vasıtasıyla denetleyebilir.",
			"İlçe idare şube başkanlarının yıllık izinleri kaymakamın görüşü alınarak vali veya ilgili amirlerce; diğer ilçe memurlarının izinleri ise ilgili şube başkanının inhası üzerine kaymakam tarafından verilir.",
			"Kaymakam, ilçedeki adli işlerin gecikmesini önlemek amacıyla Cumhuriyet başsavcılığı ve mahkeme kalemlerindeki derdest dosyaları bizzat teftiş edip talimat verebilir."
		],
		correctIndex: 4,
		explanation: "5442 sayılı Kanun m.29 ve Anayasa m.138 gereği Kaymakam, hakimlerin ve Cumhuriyet savcılarının yargısal görevlerine müdahale edemez; adliyeyi ve cezaevlerinin yargısal işleyişini teftiş edemez (yalnızca cezaevlerinin sağlık ve koruma şartlarını genel idari gözetim kapsamında inceleyebilir).",
		legalBasis: "5442 Sayılı İl İdaresi Kanunu m.29–34"
	},
	{
		id: "idari_yapi-07",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 7,
		difficulty: "İleri",
		stem: "1 No’lu Cumhurbaşkanlığı Kararnamesi uyarınca Cumhurbaşkanlığı Merkez Teşkilatı içinde yer alan \"Politika Kurulları\" ve \"Ofisler\" arasındaki yapısal farklara ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Cumhurbaşkanlığı Ofisleri (Dijital Dönüşüm, Finans, İnsan Kaynakları, Yatırım Ofisleri) kamu tüzel kişiliğini haiz, idari ve mali özerkliğe sahip özel bütçeli kuruluşlardır.",
			"Cumhurbaşkanlığı Politika Kurulları doğrudan Cumhurbaşkanına bağlı danışma ve politika geliştirme organları olup ayrı bir kamu tüzel kişilikleri yoktur.",
			"Cumhurbaşkanı, Politika Kurullarının başkanıdır ve kurul üyeleri en az üç kişiden oluşur.",
			"Cumhurbaşkanlığı Politika Kurulları, bakanlıkların ve kamu kurumlarının uyguladığı projelere karşı doğrudan iptal veya yürütmeyi durdurma kararı alma yetkisine sahiptir.",
			"1 No’lu CBK kapsamında İdari İşler Başkanı, en yüksek devlet memuru sıfatını taşır."
		],
		correctIndex: 3,
		explanation: "1 No’lu CBK uyarınca Politika Kurulları Cumhurbaşkanına politika önerileri sunan ve uygulamaları izleyip raporlayan istişari/politika organlarıdır; bakanlıkların idari işlemlerini iptal veya yürütmesini durdurma gibi icrai/yargısal yetkileri yoktur.",
		legalBasis: "1 No’lu Cumhurbaşkanlığı Kararnamesi"
	},
	{
		id: "idari_yapi-08",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 8,
		difficulty: "İleri",
		stem: "1 No’lu Cumhurbaşkanlığı Kararnamesi ve 1982 Anayasası m.106 çerçevesinde Bakanlık teşkilat yapısıyla ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Bakanlıkların kurulması, kaldırılması, görev ve yetkileri, teşkilat yapısı ile merkez ve taşra teşkilatlarının kurulması Cumhurbaşkanlığı kararnamesiyle düzenlenir.",
			"Bakanlar, Türkiye Büyük Millet Meclisi üyeleri veya milletvekili seçilme yeterliğine sahip olanlar arasından Cumhurbaşkanı tarafından atanır ve görevden alınır; milletvekili olanlar bakan atanırsa TBMM üyelikleri sona erer.",
			"Bakan yardımcıları, bakanın emrinde ve ona bağlı olarak görev yapar; bakanlıklarda teşkilat hiyerarşisi içinde bakandan sonra gelen en üst amirlerdir.",
			"Jandarma Genel Komutanlığı, Sahil Güvenlik Komutanlığı ve Emniyet Genel Müdürlüğü, İçişleri Bakanlığının \"bağlı kuruluşları\" arasında yer alır.",
			"Bakanlıkların taşra teşkilatları yalnızca bölge müdürlükleri şeklinde kurulabilir; il ve ilçe teşkilatları ancak kanunla ihdas edilebilir."
		],
		correctIndex: 4,
		explanation: "Anayasa m.106/son ve 1 No’lu CBK uyarınca bakanlıkların merkez ve taşra teşkilatlarının (bölge, il ve ilçe birimleri dahil) kurulması Cumhurbaşkanlığı kararnamesiyle düzenlenir.",
		legalBasis: "1982 Anayasası m.106 · 1 No’lu CBK"
	},
	{
		id: "idari_yapi-09",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 9,
		difficulty: "İleri",
		stem: "3 No’lu Üst Kademe Kamu Yöneticileri ile Kamu Kurum ve Kuruluşlarında Atama Usullerine Dair Cumhurbaşkanlığı Kararnamesi uyarınca I ve II sayılı cetvellerdeki atamalar karşılaştırıldığında aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Valiler ve Bakan Yardımcıları 3 No’lu CBK eki (I) sayılı cetvelde yer alır ve Cumhurbaşkanı kararıyla atanır.",
			"Kaymakamlar, Vali Yardımcıları ve İl Emniyet Müdürleri 3 No’lu CBK eki (II) sayılı cetvelde yer alır ve Cumhurbaşkanı onayı ile atanır.",
			"(I) sayılı cetvelde yer alan yöneticilerin görev süresi, atandıkları tarihte görevde bulunan Cumhurbaşkanının görev süresini geçemez; Cumhurbaşkanının görevi sona erdiğinde bunların görevi de kendiliğinden sona erer (yenisi atanıncaya kadar göreve devam ederler).",
			"Vali atanabilmek için kamuda en az 5 yıl çalışmış olma ve 4 yıllık yükseköğrenim mezunu olma gibi genel şartlar aranır; meslek memuru (mülki idare amiri) olma şartı mutlak değildir.",
			"(II) sayılı cetvelde yer alan Kaymakam ve Vali Yardımcılarının görev süreleri de her halükarda Cumhurbaşkanının görev süresinin bitimiyle birlikte kendiliğinden sona erer."
		],
		correctIndex: 4,
		explanation: "3 No’lu CBK m.4 gereği görev süresinin Cumhurbaşkanının görev süresiyle sınırlı olması kuralı yalnızca (I) sayılı cetveldeki üst kademe yöneticiler (Valiler, Bakan Yardımcıları vb.) için geçerlidir; (II) sayılı cetveldeki Kaymakam ve Vali Yardımcıları gibi meslek memurlarının görevi CB değişimiyle kendiliğinden sona ermez.",
		legalBasis: "3 No’lu CBK m.2–4, I ve II Sayılı Cetveller"
	},
	{
		id: "idari_yapi-10",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 10,
		difficulty: "İleri",
		stem: "3152 sayılı Kanun m.28/A (ve ilgili CBK düzenlemeleri) uyarınca büyükşehir belediyesi bulunan 30 ilde kurulan Yatırım İzleme ve Koordinasyon Başkanlıkları (YİKOB) ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Valiye bağlı olarak görev yapar ve kamu tüzel kişiliğine sahiptir.",
			"Genel bütçe kapsamındaki kamu idarelerinin ildeki yatırım ve hizmetlerinin etkin biçimde yapılmasını, izlenmesini ve koordine edilmesini sağlar.",
			"112 Acil Çağrı Merkezi hizmetleri, temsil-tören-ağırlama işleri ve valiliklerce yürütülecek afete hazırlık hizmetlerini koordine eder.",
			"YİKOB, seçimle oluşan bir yerel yönetim birimi olup karar organı İl Genel Meclisidir.",
			"Merkezi idarenin taşrada yapacağı ancak kapasite eksikliği nedeniyle yürütemediği yatırım, yapım ve bakım işlerini gerektiğinde üstlenebilir."
		],
		correctIndex: 3,
		explanation: "YİKOB mahalli idare (yerel yönetim) değil, merkezi idarenin taşra teşkilatına bağlı kamu tüzel kişiliğini haiz özel bir taşra birimidir; seçimle gelen bir meclisi yoktur ve başkanı Vali, yürütme amiri ise Vali Yardımcısı/Başkandır.",
		legalBasis: "3152 Sayılı Kanun m.28/A · 6360 Sayılı Kanun"
	},
	{
		id: "idari_yapi-11",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 11,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 118. ve 160. maddeleri çerçevesinde merkezi idarenin yardımcı kuruluşları (MGK ve Sayıştay) ile ilgili aşağıdaki ifadelerden hangisi doğrudur?",
		options: [
			"Jandarma Genel Komutanı ve Emniyet Genel Müdürü Milli Güvenlik Kurulunun tabii üyeleridir.",
			"Milli Güvenlik Kurulu kararları yürütme organı bakımından hukuken bağlayıcı olup Cumhurbaşkanı kararlarına üstün tutulur.",
			"Sayıştay Başkan ve üyeleri Cumhurbaşkanı tarafından 12 yıllığına atanır.",
			"Sayıştayın kesin hükümleri hakkında ilgililer yazılı bildirim tarihinden itibaren 15 gün içinde bir kereye mahsus olmak üzere karar düzeltilmesi isteminde bulunabilirler; bu kararlar dolayısıyla idari yargı yoluna başvurulamaz.",
			"Sayıştay, mahalli idarelerin hesaplarını denetleyemez; bu denetim yalnızca İçişleri Bakanlığı mülkiye müfettişlerine aittir."
		],
		correctIndex: 3,
		explanation: "Anayasa m.160 uyarınca Sayıştay hem merkezi yönetim bütçesi kapsamındaki idareleri hem sosyal güvenlik kurumlarını hem de mahalli idareleri TBMM adına denetler ve kesin hükümlerine karşı 15 gün içinde karar düzeltme yolu açıktır (idari yargı kapalıdır); Başkan ve üyeleri TBMM tarafından seçilir; MGK’da Jandarma Genel Komutanı 2017’de çıkarılmıştır.",
		legalBasis: "1982 Anayasası m.118, m.160"
	},
	{
		id: "idari_yapi-12",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 12,
		difficulty: "İleri",
		stem: "1982 Anayasası m.108 ve 5 No’lu Cumhurbaşkanlığı Kararnamesi uyarınca Devlet Denetleme Kurulu (DDK) ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Cumhurbaşkanlığına bağlı olup Başkan ve 8 üye olmak üzere toplam 9 üyeden oluşur; Başkan ve üyeleri Cumhurbaşkanı tarafından atanır.",
			"2017 Anayasa değişikliği ile Silahlı Kuvvetler de DDK’nın inceleme, araştırma ve denetleme kapsamına dahil edilmiştir.",
			"2017 Anayasa değişikliği ile DDK’ya, denetleme ve incelemenin yanı sıra doğrudan \"idari soruşturma\" yapma yetkisi de tanınmıştır.",
			"DDK, yargı organları hariç tüm kamu kurum ve kuruluşlarında, sermayesinin yarısından fazlasına bu kuruluşların katıldığı her türlü kuruluşta, kamu kurumu niteliğindeki meslek kuruluşlarında, işçi-işveren kuruluşlarında ve kamuya yararlı derneklerle vakıflarda denetim yapabilir.",
			"DDK, Cumhurbaşkanının talebine gerek olmaksızın kendi re’sen aldığı kararla tüm bakanlıklarda idari soruşturma başlatıp memurları görevden alabilir."
		],
		correctIndex: 4,
		explanation: "Anayasa m.108 uyarınca DDK inceleme, araştırma, denetleme ve idari soruşturma faaliyetlerini \"Cumhurbaşkanının isteği üzerine\" gerçekleştirir ve doğrudan memur görevden alma/atama yetkisine sahip değildir (tedbir önerir veya yetkili mercie bildirir).",
		legalBasis: "1982 Anayasası m.108 · 5 No’lu CBK"
	},
	{
		id: "idari_yapi-13",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 13,
		difficulty: "İleri",
		stem: "4483 sayılı Memurlar ve Diğer Kamu Görevlilerinin Yargılanması Hakkında Kanun uyarınca görevleri sebebiyle işledikleri suçlardan dolayı haklarında soruşturma izni vermeye yetkili mercilerle ilgili aşağıdaki eşleştirmelerden hangisi yanlıştır?",
		options: [
			"İlçede görevli memurlar ve diğer kamu görevlileri hakkında: Kaymakam",
			"İlde ve merkez ilçede görevli memurlar ve diğer kamu görevlileri hakkında: Vali",
			"Bölge düzeyinde teşkilatlanan kurum ve kuruluşlarda görev yapan memurlar hakkında: Görev yaptıkları ilin Valisi",
			"Kaymakamlar ve Valiler hakkında: İçişleri Bakanı",
			"Cumhurbaşkanı kararıyla atanan merkez ve il teşkilatı memurları hakkında: İlgili Bakan (veya Cumhurbaşkanınca atananlarda Cumhurbaşkanı/yetkili organ)"
		],
		correctIndex: 3,
		explanation: "4483 sayılı Kanun m.3 uyarınca ilçede görevli memurlar için Kaymakam, il ve merkez ilçede görevliler ile Kaymakamlar hakkında Vali soruşturma izni verir; İçişleri Bakanı ise Valiler, büyükşehir belediye başkanları ile il ve merkez ilçe belediye başkanları hakkında soruşturma izni vermeye yetkilidir.",
		legalBasis: "4483 Sayılı Kanun m.3"
	},
	{
		id: "idari_yapi-14",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 14,
		difficulty: "İleri",
		stem: "4483 sayılı Memurlar ve Diğer Kamu Görevlilerinin Yargılanması Hakkında Kanun uyarınca ön inceleme süresi, soruşturma izni kararına itiraz süresi ve itirazı inceleyecek merci hakkında aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Yetkili merci, soruşturma izni konusundaki kararını suçun öğrenilmesinden itibaren ön inceleme dahil en geç 30 gün içinde verir; bu süre zorunlu hallerde 15 günü geçmemek üzere bir defa uzatılabilir.",
			"Soruşturma izni verilmesine ilişkin karara karşı hakkında inceleme yapılan memur, izin verilmemesine ilişkin karara karşı ise Cumhuriyet başsavcılığı veya şikayetçi itiraz yoluna gidebilir.",
			"İtiraz süresi, yetkili merciin kararının tebliğinden itibaren 10 gündür.",
			"Kaymakamın verdiği soruşturma izni veya izinsizlik kararlarına karşı itirazlar, yargı çevresindeki Bölge İdare Mahkemesine yapılır.",
			"İtiraz üzerine Bölge İdare Mahkemesi veya Danıştay Birinci Dairesi tarafından verilen kararlara karşı bir üst mahkemede temyiz yoluna başvurulabilir."
		],
		correctIndex: 4,
		explanation: "4483 sayılı Kanun m.9/son uyarınca itirazlar öncelikle incelenir ve en geç üç ay içinde karara bağlanır; itiraz üzerine Danıştay Birinci Dairesi veya Bölge İdare Mahkemesi tarafından verilen kararlar kesindir (temyiz yolu yoktur).",
		legalBasis: "4483 Sayılı Kanun m.7, m.9"
	},
	{
		id: "idari_yapi-15",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 15,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 135. maddesinde düzenlenen kamu kurumu niteliğindeki meslek kuruluşları (Barolar, TOBB, TMMOB, TTB vb.) ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Kanunla kurulurlar ve organları kendi üyeleri tarafından kanunda gösterilen usullere göre yargı gözetimi altında gizli oyla seçilir.",
			"Kamu tüzel kişiliğine sahip olan hizmet yerinden yönetim kuruluşlarıdır.",
			"Meslek icra edebilmek için üyelik zorunludur; ancak kamu kurum ve kuruluşları ile kamu iktisadi teşebbüslerinde asli ve sürekli görevlerde çalışanların meslek kuruluşlarına girme mecburiyeti yoktur.",
			"Amaçları dışında faaliyet gösteren meslek kuruluşlarının sorumlu organlarının görevine, adalet bakanlığı veya ilgili bakanlığın istemi üzerine mahkeme kararıyla son verilir ve yerlerine yenileri seçilir.",
			"Milli güvenliğin, kamu düzeninin gerektirdiği hallerde gecikmesinde sakınca varsa Vali bir meslek kuruluşu organını görevden uzaklaştırırsa, bu kararını 7 gün içinde görevli hakimin onayına sunmak zorundadır."
		],
		correctIndex: 4,
		explanation: "Anayasa m.135/7 uyarınca milli güvenliğin, kamu düzeninin, suç işlenmesini veya suçun devamını önlemenin yahut yakalamanın gerektirdiği hallerde gecikmede sakınca varsa kanunla bir merci (Vali/İçişleri) meslek kuruluşunu faaliyetten men ile yetkilendirilebilir; ancak bu merciin kararı 24 saat içinde görevli hakimin onayına sunulur ve hakim kararını 48 saat içinde açıklar, aksi halde bu idari karar kendiliğinden yürürlükten kalkar.",
		legalBasis: "1982 Anayasası m.135"
	},
	{
		id: "idari_yapi-16",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 16,
		difficulty: "İleri",
		stem: "Düzenleyici ve Denetleyici Kurumlar (DDK’lar hariç; RTÜK, BDDK, SPK, EPDK, Rekabet Kurumu, KİK, BTK, KVKK vb.) ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Kamu tüzel kişiliğine, idari ve mali özerkliğe sahip hizmet yerinden yönetim kuruluşlarıdır.",
			"Bütçeleri 5018 sayılı Kamu Mali Yönetimi ve Kontrol Kanunu eki (III) sayılı cetvelde yer alır ve Sayıştay denetimine tabidir.",
			"Kendi görev alanlarında yönetmelik ve tebliğ gibi düzenleyici işlemler çıkarabilir ve idari yaptırım (para cezası, lisans iptali vb.) uygulayabilirler.",
			"Kurul üyelerinin bağımsızlığını güvence altına almak amacıyla kararları ilgili bakanlığın yerindelik onayına veya hiyerarşik emrine tabi değildir.",
			"RTÜK üyelerinin tamamı Cumhurbaşkanı tarafından, diğer düzenleyici kurul üyelerinin tamamı ise TBMM tarafından seçilir."
		],
		correctIndex: 4,
		explanation: "Anayasa m.133 uyarınca RTÜK’ün 9 üyesi TBMM Genel Kurulunca (siyasi parti gruplarının üye sayısı oranında) seçilirken; BDDK, SPK, EPDK, Rekabet Kurumu, KİK, BTK gibi kurulların üyeleri 3 No’lu CBK kapsamında Cumhurbaşkanı tarafından atanır.",
		legalBasis: "1982 Anayasası m.133 · 5018 Sayılı Kanun (III) Sayılı Cetvel · 3 No’lu CBK"
	},
	{
		id: "mahalli_idareler-01",
		subjectId: "mahalli_idareler",
		category: "ALAN",
		numberInSubject: 1,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 127. maddesinde düzenlenen mahalli idareler rejimiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Mahalli idareler il, belediye veya köy halkının mahalli müşterek ihtiyaçlarını karşılamak üzere kuruluş esasları kanunla belirtilen ve karar organları seçmenler tarafından seçilerek oluşturulan kamu tüzel kişileridir.",
			"Mahalli idarelerin seçimleri beş yılda bir yapılır; ancak milletvekili genel veya ara seçiminden önceki veya sonraki bir yıl içinde yapılması gereken mahalli idareler organlarına veya bu organların üyelerine ilişkin genel veya ara seçimler milletvekili genel veya ara seçimleriyle birlikte yapılır.",
			"Mahalli idarelerin seçilmiş organlarının, organlık sıfatını kazanmalarına ilişkin itirazların çözümü ve kaybetmeleri konusundaki denetim yargı yolu ile olur.",
			"Görevleri ile ilgili bir suç sebebi ile hakkında soruşturma veya kovuşturma açılan mahalli idare organları veya bu organların üyelerini İçişleri Bakanı geçici bir tedbir olarak kesin hükme kadar görevden uzaklaştırabilir.",
			"Mahalli idarelerin kendi aralarında birlik kurmaları, birlik kurma kararını alan belediye ve il genel meclislerinin ortak onayıyla doğrudan gerçekleşir; merkezi idarenin iznine tabi değildir."
		],
		correctIndex: 4,
		explanation: "Anayasa m.127/son uyarınca \"Mahalli idarelerin belirli kamu hizmetlerinin görülmesi amacı ile kendi aralarında Cumhurbaşkanının izni ile birlik kurmaları, görevleri, yetkileri, maliye ve kolluk işleri ve merkezi idare ile karşılıklı bağ ve ilgileri kanunla düzenlenir.\" (2017 öncesi Bakanlar Kurulu izniydi, 2017 ile Cumhurbaşkanı izni oldu.)",
		legalBasis: "1982 Anayasası m.127"
	},
	{
		id: "mahalli_idareler-02",
		subjectId: "mahalli_idareler",
		category: "ALAN",
		numberInSubject: 2,
		difficulty: "İleri",
		stem: "5393 sayılı Belediye Kanunu m.4–9 uyarınca belediye ve mahalle kurulmasına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"İl ve ilçe merkezlerinde nüfus şartı aranmaksızın belediye kurulması zorunludur.",
			"İl ve ilçe merkezleri dışında nüfusu 5.000 ve üzerinde olan yerleşim birimlerinde, Çevre-Şehircilik/İçişleri süreçleri ve Danıştayın görüşü üzerine Cumhurbaşkanı kararı ile belediye kurulabilir.",
			"İçme ve kullanma suyu havzaları ile sit ve diğer koruma alanlarında ve meskun sahası bağlı olduğu il veya ilçe belediyesi ile nüfusu 50.000 ve üzerinde olan bir belediyenin sınırına 5.000 metreden daha yakın olan yerlerde yeni belediye kurulamaz.",
			"Belediye sınırları içinde mahalle kurulması, kaldırılması, birleştirilmesi, bölünmesi, adlarıyla sınırlarının tespiti ve değiştirilmesi belediye meclisinin kararı ve kaymakamın görüşü üzerine valinin onayı ile olur.",
			"Bir veya birden fazla köyün, sınırları bitişik belediyeye katılabilmesi için yalnızca ilgili belediye meclisinin salt çoğunlukla karar alması yeterlidir; köy seçmenlerinin oyuna başvurulmaz."
		],
		correctIndex: 4,
		explanation: "5393 sayılı Kanun m.8 uyarınca belde, köy veya bunların bazı kısımlarının bir başka beldeye katılabilmesi için o yerin sakinlerinin oylamaya katılıp yarısından fazlasının olumlu oy vermesi (plebisit) ve ardından katılınacak belediye meclisinin kabulü gerekir.",
		legalBasis: "5393 Sayılı Belediye Kanunu m.4, m.8, m.9"
	},
	{
		id: "mahalli_idareler-03",
		subjectId: "mahalli_idareler",
		category: "ALAN",
		numberInSubject: 3,
		difficulty: "İleri",
		stem: "5393 sayılı Belediye Kanunu m.20–23 uyarınca belediye meclisinin toplanması ve meclis kararlarının kesinleşmesiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Belediye meclisi, her ayın ilk haftası, önceden kararlaştırdığı günde toplanır ve meclisin bir yıl içinde en fazla bir ay tatil yapma hakkı vardır.",
			"Belediye başkanı hukuka aykırı gördüğü meclis kararlarını, gerekçesini de belirterek yeniden görüşülmek üzere 5 gün içinde meclise iade edebilir.",
			"Yeniden görüşülmesi istenilmeyen kararlar ile yeniden görüşülmesi istenip de belediye meclisi üye tamsayısının salt çoğunluğuyla ısrar edilen kararlar kesinleşir.",
			"Kesinleşen belediye meclisi kararları en geç 7 gün içinde mahallin en büyük mülki idare amirine gönderilir; mülki idare amirine gönderilmeyen kararlar yürürlüğe girmez.",
			"Mülki idare amiri hukuka aykırı gördüğü kesinleşmiş belediye meclisi kararlarını doğrudan iptal ederek yürürlükten kaldırabilir."
		],
		correctIndex: 4,
		explanation: "5393 sayılı Kanun m.23/son gereği mülki idare amiri (kaymakam veya vali) hukuka aykırı gördüğü belediye meclisi kararlarını doğrudan iptal edemez; ancak 10 gün içinde idari yargıya başvurabilir (Anayasa m.127 gereği yerindelik ve iptal yetkisi kaldırılmıştır).",
		legalBasis: "5393 Sayılı Belediye Kanunu m.20, m.23"
	},
	{
		id: "mahalli_idareler-04",
		subjectId: "mahalli_idareler",
		category: "ALAN",
		numberInSubject: 4,
		difficulty: "İleri",
		stem: "5393 sayılı Belediye Kanunu m.26’ya göre belediye meclisinin bilgi edinme ve denetim yolları arasında yer alan \"faaliyet raporunun yetersiz görülmesi\" ve \"gensoru\" mekanizmaları hakkında aşağıdaki ifadelerden hangisi doğrudur?",
		options: [
			"2017 Anayasa değişikliğiyle birlikte 5393 sayılı Belediye Kanunu’ndaki gensoru ve soru mekanizmaları da yürürlükten kaldırılmıştır.",
			"Belediye başkanı tarafından meclise sunulan bir önceki yıla ait faaliyet raporundaki açıklamalar, meclis üye tamsayısının dörtte üç (3/4) çoğunluğuyla yeterli görülmezse, yetersizlik kararıyla görüşmeleri kapsayan tutanak meclis başkan vekili tarafından mahallin mülki idare amirine gönderilir ve Vali dosyayı gerekçeli görüşüyle birlikte Danıştay’a gönderir.",
			"Yetersizlik kararı belediye meclisi üyelerinin salt çoğunluğu (1/2+1) ile alınırsa belediye başkanının görevi otomatik olarak sona erer.",
			"Gensoru önergesinin meclis gündemine alınabilmesi için meclis üye tamsayısının yarısından bir fazlasının önerge vermesi ve belediye başkanının 1 ay içinde düşürülmesi şarttır.",
			"Denetim komisyonu yalnızca belediye encümeni üyeleri arasından seçilir ve meclis üyeleri komisyonda yer alamaz."
		],
		correctIndex: 1,
		explanation: "5393 sayılı Kanun m.26 uyarınca belediye meclisi bilgi edinme ve denetim yetkisini faaliyet raporunu değerlendirme, denetim komisyonu, soru, genel görüşme ve gensoru yoluyla kullanır; faaliyet raporu üye tamsayısının 3/4 çoğunluğuyla yetersiz görülürse dosya Vali tarafından gerekçeli görüşle Danıştay’a gönderilir ve Danıştay’ca yetersizlik kararı verilirse belediye başkanı düşer.",
		legalBasis: "5393 Sayılı Belediye Kanunu m.26"
	},
	{
		id: "mahalli_idareler-05",
		subjectId: "mahalli_idareler",
		category: "ALAN",
		numberInSubject: 5,
		difficulty: "İleri",
		stem: "5393 sayılı Belediye Kanunu m.33 uyarınca il belediyeleri ve nüfusu 100.000’in üzerindeki belediyeler ile diğer belediyelerde \"Belediye Encümeni\"nin üye sayısı ve bileşimi aşağıdakilerin hangisinde doğru verilmiştir?",
		options: [
			"İl ve 100.000+ belediyelerde 7 üye (Başkan + 3 meclis üyesi + 3 birim amiri [biri mali hizmetler]); diğer belediyelerde 5 üye (Başkan + 2 meclis üyesi + 2 birim amiri [biri mali hizmetler])",
			"Tüm belediyelerde sabit 5 üye (Başkan + 2 meclis üyesi + 2 birim amiri)",
			"İl belediyelerinde 9 üye (Başkan + 4 meclis + 4 memur); ilçe belediyelerinde 5 üye",
			"İl ve 100.000+ belediyelerde 7 üye (Başkan + 4 meclis üyesi + 2 birim amiri); diğerlerinde 5 üye (Başkan + 3 meclis üyesi + 1 birim amiri)",
			"Belediye encümeni üyelerinin tamamı her yıl Belediye Başkanı tarafından memurlar arasından atanır."
		],
		correctIndex: 0,
		explanation: "5393 sayılı Kanun m.33’e göre Belediye Encümeni; il belediyelerinde ve nüfusu 100.000’in üzerindeki belediyelerde belediye başkanının başkanlığında, belediye meclisinin seçeceği 3 üye ile belediye başkanının birim amirleri arasından seçeceği biri mali hizmetler birim amiri olmak üzere 3 üyeden (toplam 7 kişi); diğer belediyelerde ise 2 meclis üyesi + 2 birim amirinden (toplam 5 kişi) oluşur.",
		legalBasis: "5393 Sayılı Belediye Kanunu m.33"
	},
	{
		id: "mahalli_idareler-06",
		subjectId: "mahalli_idareler",
		category: "ALAN",
		numberInSubject: 6,
		difficulty: "İleri",
		stem: "5393 sayılı Belediye Kanunu m.45 ve m.46 uyarınca belediye başkanlığının boşalması veya belediye başkanının görevden uzaklaştırılması hallerinde uygulanacak usule ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Belediye başkanlığının herhangi bir nedenle boşalması halinde vali tarafından belediye meclisinin 10 gün içinde toplanması sağlanır.",
			"Meclis, başkanlığın boşalması durumunda yeni belediye başkanı seçer; belediye başkanının görevden uzaklaştırılması, tutuklanması veya kamu hizmetinden yasaklanması halinde ise başkan vekili seçer.",
			"Belediye meclisi ilk iki oylamada üye tamsayısının üçte iki (2/3), üçüncü oylamada salt çoğunluk oyuyla başkan veya başkan vekili seçer; üçüncü oylamada da salt çoğunluk sağlanamazsa en çok oy alan iki aday arasında dördüncü oylama yapılır ve en fazla oy alan seçilir.",
			"Belediye başkanının terör veya terör örgütlerine yardım ve yataklık suçları sebebiyle görevden uzaklaştırılması veya tutuklanması halinde, büyükşehir ve il belediyelerinde İçişleri Bakanı, diğer belediyelerde ise Vali tarafından belediye başkanı görevlendirilir.",
			"Belediye meclisi yeni belediye başkanını seçtiğinde, seçilen yeni belediye başkanının görev süresi sıfırdan 5 yıl olarak yeniden başlar."
		],
		correctIndex: 4,
		explanation: "5393 sayılı Kanun m.45 uyarınca boşalma üzerine meclis tarafından seçilen yeni belediye başkanının görev süresi, yerine seçildiği başkanın görev süresinin kalan kısmı ile sınırlıdır (sıfırdan 5 yıl başlamaz).",
		legalBasis: "5393 Sayılı Belediye Kanunu m.45, m.46"
	},
	{
		id: "mahalli_idareler-07",
		subjectId: "mahalli_idareler",
		category: "ALAN",
		numberInSubject: 7,
		difficulty: "İleri",
		stem: "5216 sayılı Büyükşehir Belediyesi Kanunu’na göre büyükşehir belediye meclisinin oluşumu ve kararlarının kesinleşmesiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Büyükşehir belediye meclisi doğrudan ayrı bir oy pusulasıyla seçilmez; büyükşehir kapsamındaki ilçe belediye başkanları ile ilçe belediye meclislerinin her birinin kendi üyeleri arasından beşte bir oranında seçeceği üyelerden oluşur.",
			"Büyükşehir belediye başkanı, büyükşehir belediye meclisinin ve büyükşehir belediye encümeninin başkanıdır.",
			"Büyükşehir belediye başkanı, hukuka aykırı gördüğü meclis kararlarını 7 gün içinde gerekçesini belirterek yeniden görüşülmek üzere belediye meclisine iade edebilir.",
			"Yeniden görüşülmesi istenip de büyükşehir belediye meclisi üye tamsayısının salt çoğunluğuyla ısrar edilen kararlar kesinleşir.",
			"Büyükşehir kapsamındaki ilçe belediye meclislerinin aldığı imara ilişkin kararlar, büyükşehir belediye meclisine gönderilmeden ilçe belediye başkanının imzasıyla doğrudan yürürlüğe girer."
		],
		correctIndex: 4,
		explanation: "5216 sayılı Kanun m.14 uyarınca ilçe belediye meclisleri tarafından alınan imara ilişkin kararlar, kararın gelişinden itibaren üç ay içinde büyükşehir belediye meclisi tarafından nazım imar planına uygunluğu yönünden incelenerek aynen veya değiştirilerek kabul edildikten sonra büyükşehir belediye başkanına gönderilir.",
		legalBasis: "5216 Sayılı Büyükşehir Belediyesi Kanunu m.12, m.14"
	},
	{
		id: "mahalli_idareler-08",
		subjectId: "mahalli_idareler",
		category: "ALAN",
		numberInSubject: 8,
		difficulty: "İleri",
		stem: "5216 sayılı Büyükşehir Belediyesi Kanunu m.7 uyarınca büyükşehir belediyesi ile büyükşehir ilçe belediyeleri arasındaki görev ve yetki paylaşımına ilişkin aşağıdaki eşleştirmelerden hangisi yanlıştır?",
		options: [
			"1/5.000 ile 1/25.000 arasındaki nazım imar planlarını yapmak: Büyükşehir Belediyesi",
			"Nazım imar planına uygun 1/1.000 ölçekli uygulama imar planlarını yapmak: İlçe Belediyesi",
			"İtfaiye, acil yardım, kurtarma, mezarlıklar, toptancı haller ve yolcu/yük terminalleri hizmetleri: Büyükşehir Belediyesi",
			"Katı atıkların toplanması ve aktarma istasyonuna taşınması: İlçe Belediyesi; aktarma istasyonundan bertaraf/düzenli depolama tesislerine taşınması ve bertarafı: Büyükşehir Belediyesi",
			"Büyükşehir sınırları içindeki tüm gayrisıhhi müesseseler ile sıhhi işyerlerinin tamamının ruhsatlandırılması ve denetlenmesi yalnızca İlçe Belediyesine aittir; Büyükşehir Belediyesinin ruhsat yetkisi yoktur."
		],
		correctIndex: 4,
		explanation: "5216 sayılı Kanun m.7/d ve m.7/j uyarınca birinci sınıf gayrisıhhi müesseseleri ruhsatlandırmak ve denetlemek ile büyükşehir belediyesi tarafından yapılan/işletilen alanlardaki işyerlerine ruhsat vermek Büyükşehir Belediyesinin görevidir; 2. ve 3. sınıf GSM ile sıhhi müesseseler ilçe belediyelerine aittir.",
		legalBasis: "5216 Sayılı Büyükşehir Belediyesi Kanunu m.7"
	},
	{
		id: "mahalli_idareler-09",
		subjectId: "mahalli_idareler",
		category: "ALAN",
		numberInSubject: 9,
		difficulty: "İleri",
		stem: "6360 sayılı Kanun ve 5216 sayılı Kanun ek madde 3 (7254 sayılı Kanunla eklenen \"kırsal mahalle\" düzenlemesi) çerçevesinde aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"6360 sayılı Kanunla büyükşehir olan 30 ildeki il özel idareleri ile bu iller sınırları içindeki belde belediyeleri ve köylerin tüzel kişilikleri kaldırılmıştır.",
			"Köylere veya belediyelere ait olup tüzel kişiliği kaldırılarak mahalleye dönüşen yerleşim yerleri, kırsal yerleşim özelliği taşıyorsa \"kırsal mahalle\" veya \"kırsal yerleşik alan\" olarak belirlenebilir.",
			"Bir mahallenin kırsal mahalle olarak belirlenebilmesi için ilgili ilçe belediye meclisinin kararı ve teklifi üzerine büyükşehir belediye meclisinin (en geç 90 gün içinde) karar alması gerekir.",
			"Kırsal mahalle veya kırsal yerleşik alan statüsü verilen yerlerde gelir vergisinden muaf esnaf ile basit usulde mükelleflerce bizzat işyeri olarak kullanılan binalar, mesken amaçlı binalar ve zirai istihsalde kullanılan binalar emlak vergisinden muaftır.",
			"Kırsal mahalle statüsü verilen yerleşim yerleri yeniden eski köy tüzel kişiliğini kazanarak 442 sayılı Köy Kanunu uyarınca Köy Derneği ve Köy Bütçesi oluştururlar."
		],
		correctIndex: 4,
		explanation: "5216 sayılı Kanun Ek m.3 ile getirilen \"kırsal mahalle\" statüsü, mahalleye emlak vergisi muafiyeti ve %50’ye varan su/harç indirimleri gibi mali kolaylıklar tanır ancak köy tüzel kişiliğini geri getirmez; yerleşim yeri belediye mahallesi statüsünde kalmaya devam eder.",
		legalBasis: "6360 Sayılı Kanun · 5216 Sayılı Kanun Ek m.3"
	},
	{
		id: "mahalli_idareler-10",
		subjectId: "mahalli_idareler",
		category: "ALAN",
		numberInSubject: 10,
		difficulty: "İleri",
		stem: "5302 sayılı İl Özel İdaresi Kanunu uyarınca il özel idaresinin organları ve işleyişiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"İl özel idaresinin organları; İl Genel Meclisi, İl Encümeni ve Vali’dir.",
			"İl Genel Meclisi kendi üyeleri arasından en az iki yıl için başkanını seçer (ilk seçim 2 yıl, sonraki seçim dönem sonuna kadardır); Vali İl Genel Meclisinin başkanı değildir.",
			"İl Encümeni; Valinin başkanlığında, genel sekreter ile il genel meclisinin kendi üyeleri arasından seçeceği 3 üye ve valinin her yıl birim amirleri arasından seçeceği 2 üyeden (biri mali hizmetler birim amiri) oluşur.",
			"Vali, hukuka aykırı gördüğü il genel meclisi kararlarını 7 gün içinde gerekçesini belirterek yeniden görüşülmek üzere meclise iade edebilir; yeniden görüşülmesi istenip üye tamsayısının salt çoğunluğuyla ısrar edilen kararlar kesinleşir.",
			"İl Özel İdaresinin bütçesi ve kesin hesabı üzerinde son karar yetkisi her ilde İl Özel İdaresi Genel Sekreterine aittir."
		],
		correctIndex: 4,
		explanation: "5302 sayılı Kanun m.10 uyarınca İl Özel İdaresinin stratejik planını, bütçesini ve kesin hesabını görüşmek ve kabul etmek İl Genel Meclisinin görev ve yetkisidir.",
		legalBasis: "5302 Sayılı İl Özel İdaresi Kanunu m.10–25"
	},
	{
		id: "mahalli_idareler-11",
		subjectId: "mahalli_idareler",
		category: "ALAN",
		numberInSubject: 11,
		difficulty: "İleri",
		stem: "442 sayılı Köy Kanunu uyarınca köy yönetiminin işleyişi ve kaymakamın köy kararları üzerindeki vesayet yetkisiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"442 sayılı Kanuna göre nüfusu 150’den aşağı olan yurtlar köy olmayıp, nüfusu 2.000’den aşağı olan yurtlara köy, 2.000 ile 20.000 arasında olanlara kasaba denir.",
			"Köyün organları Köy Derneği (köydeki bütün seçmenler), Köy Muhtarı ve İhtiyar Meclisidir; köy öğretmeni ve köy imamı ihtiyar meclisinin tabii üyeleridir.",
			"Köy muhtarının görevleri \"Devlet işleri\" ve \"Köy işleri\" olarak ikiye ayrılır; muhtarın köy faydasına olmayan kararlarını kaymakam bozabilir ancak onun yerine kendi karar alıp uygulayamaz (ikame yasağı).",
			"Köy bütçesinin uygulanması ve harcamaları köy ihtiyar meclisinin kararıyla yapılır ve Kaymakamın veya Valinin onayına tabi değildir.",
			"İmece köy işlerinin köylünün bedenen çalışmasıyla görülmesi, salma ise köy giderleri için köylüden gelir/durumuna göre salınan mali yükümlülüktür."
		],
		correctIndex: 3,
		explanation: "442 sayılı Köy Kanunu ve 5442 sayılı Kanun uyarınca köy bütçesi ilçelerde kaymakamın, merkez ilçelerde valinin tasdiki (onayı) ile yürürlüğe girer; ayrıca muhtar köy işlerinde kaymakamın gözetim ve vesayeti altındadır.",
		legalBasis: "442 Sayılı Köy Kanunu m.1, m.13–16, m.24, m.40"
	},
	{
		id: "mahalli_idareler-12",
		subjectId: "mahalli_idareler",
		category: "ALAN",
		numberInSubject: 12,
		difficulty: "İleri",
		stem: "5355 sayılı Mahalli İdare Birlikleri Kanunu m.18 uyarınca kurulan \"Köylere Hizmet Götürme Birlikleri (KHGB)\" ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"İlçelerde köylere yönelik altyapı ve kamu hizmetlerini yürütmek üzere Cumhurbaşkanının izniyle kurulur ve kamu tüzel kişiliğini haizdir.",
			"Birliğin başkanı ilçelerde Kaymakam, merkez ilçede Vali veya görevlendireceği Vali Yardımcısıdır.",
			"Birlik Meclisi; birlik başkanı (Kaymakam), ilçedeki il genel meclisi üyeleri ve üye köylerin muhtarlarından oluşur.",
			"Birlik Encümeni; birlik başkanının başkanlığında, meclisin kendi üyeleri arasından bir yıl için seçeceği iki il genel meclisi üyesi ve iki köy muhtarı olmak üzere toplam 5 üyeden oluşur.",
			"Köylere Hizmet Götürme Birliklerinin yaptığı tüm yapım ve mal alım ihaleleri eksiksiz biçimde 4734 sayılı Kamu İhale Kanunu’nun genel hükümlerine tabidir; istisna uygulanmaz."
		],
		correctIndex: 4,
		explanation: "5355 sayılı Kanun m.18 ve 4734 sayılı Kanun uyarınca Köylere Hizmet Götürme Birliklerinin yapım, mal ve hizmet alımı ihaleleri kendi özel yönetmeliğindeki (KHGB İhale Yönetmeliği) basitleştirilmiş ihale usullerine göre yürütülür ve 4734’ten istisnadır (4734 Yasaklar/Ceza hükümleri hariç).",
		legalBasis: "5355 Sayılı Mahalli İdare Birlikleri Kanunu m.18"
	},
	{
		id: "mahalli_idareler-13",
		subjectId: "mahalli_idareler",
		category: "ALAN",
		numberInSubject: 13,
		difficulty: "İleri",
		stem: "5393 sayılı Belediye Kanunu m.28 ve m.30 uyarınca belediye meclisi üyeliğinin sona ermesi ve belediye meclisinin feshi süreçleriyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Belediye meclisi üyeliği ölüm ve istifa durumunda kendiliğinden sona erer; özürsüz veya izinsiz olarak arka arkaya üç birleşim günü veya bir yıl içinde yapılan toplantıların yarısına katılmayan üyenin üyeliğinin düşmesine meclis üye tamsayısının salt çoğunluğuyla karar verilir.",
			"Belediye meclisi, kendisine kanunla verilen görevleri süresi içinde yapmayı ihmal eder ve bu durum belediyeye ait işleri sekteye uğratırsa veya belediyeye verilen görevlerle ilgisi olmayan siyasi konularda karar alırsa İçişleri Bakanlığının bildirimi üzerine Danıştay kararı ile feshedilir.",
			"İçişleri Bakanlığı, belediye meclisinin feshine dair bildirim ile birlikte, karar verilinceye kadar meclis toplantılarının ertelenmesini de isteyebilir; Danıştay bu hususu en geç bir ay içinde karara bağlar.",
			"Feshedilen belediye meclisinin yerine yeni meclis seçilinceye kadar, meclis görevi belediye encümeninin memur üyeleri tarafından yürütülür.",
			"Meclis üyeleriyle ilgili ihale yasağı kapsamı yalnız belediye başkanı için geçerlidir; belediye meclisi üyeleri belediyeye karşı doğrudan veya dolaylı olarak taahhüt ve ihaleye girebilirler."
		],
		correctIndex: 4,
		explanation: "5393 sayılı Kanun m.28 uyarınca belediye başkanı ve meclis üyeleri, görevleri süresince ve görevlerinin sona ermesinden itibaren belirli sürelerde (başkan 2 yıl, meclis üyesi 1 yıl) belediye ve bağlı kuruluşlarına karşı doğrudan doğruya veya dolaylı olarak taahhüde giremez, komisyonculuk ve temsilcilik yapamaz.",
		legalBasis: "5393 Sayılı Belediye Kanunu m.28–31"
	},
	{
		id: "ekonomi-01",
		subjectId: "ekonomi",
		category: "ALAN",
		numberInSubject: 1,
		difficulty: "İleri",
		stem: "Tüketici teorisinde bir malın fiyatının düşmesi durumunda ortaya çıkan \"ikame etkisi\" ve \"gelir etkisi\" arasındaki ilişki dikkate alındığında, aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Normal mallarda fiyat düştüğünde hem ikame etkisi hem de gelir etkisi aynı yönde çalışarak talep edilen miktarı artırır.",
			"Düşük (fakir) mallarda fiyat düştüğünde ikame etkisi talep edilen miktarı artırırken, gelir etkisi talep edilen miktarı azaltıcı yönde çalışır.",
			"Giffen malında fiyat düştüğünde negatif gelir etkisi mutlak değerce pozitif ikame etkisinden büyük olduğu için talep miktarı azalır ve talep eğrisi pozitif eğimli olur.",
			"Hicksgil ikame etkisi hesaplanırken tüketicinin satın alma gücü sabit tutulur (bütçe doğrusu başlangıç tüketim demetinden geçirilir); Slutsky yönteminde ise fayda düzeyi sabit tutulur.",
			"Tüm Giffen malları aynı zamanda düşük maldır; ancak her düşük mal Giffen malı değildir."
		],
		correctIndex: 3,
		explanation: "Ayrıştırmada tam tersi geçerlidir: Hicks yönteminde tüketicinin ilk fayda (kayıtsızlık eğrisi) düzeyi sabit tutulurken, Slutsky yönteminde tüketicinin ilk tüketim demetini alabilecek reel satın alma gücü sabit tutulur."
	},
	{
		id: "ekonomi-02",
		subjectId: "ekonomi",
		category: "ALAN",
		numberInSubject: 2,
		difficulty: "İleri",
		stem: "Tam rekabet, monopol ve monopolcü rekabet piyasalarının uzun dönem denge özellikleriyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Tam rekabette uzun dönemde P = MC = min ATC gerçekleşir; ekonomik kâr sıfırdır ve tam kapasitede üretim yapılır.",
			"Monopolde talep fiyat esnekliğinin mutlak değerinin 1’den küçük olduğu (inelastik) bölgede marjinal hasılat (MR) negatiftir; kâr maksimizasyonu yapan monopolcü daima talebin esnek olduğu (|e_d| > 1) bölgede üretim yapar.",
			"Monopolde piyasa gücünü ölçen Lerner Endeksi L = (P - MC) / P = 1 / |e_d| formülüyle hesaplanır ve tam rekabette sıfıra eşittir.",
			"Monopolcü rekabette uzun dönemde firmaların talep eğrisi ortalama toplam maliyet (ATC) eğrisinin minimum noktasının solunda teğet olur; bu durum \"aşırı (fazla) kapasite\" yaratır.",
			"Monopolcü rekabet piyasasında uzun dönemde firmalar giriş engelleri bulunduğu için daima pozitif aşırı kâr elde etmeye devam ederler."
		],
		correctIndex: 4,
		explanation: "Monopolcü rekabet piyasasında uzun dönemde piyasaya giriş ve çıkış serbest olduğundan mevcut aşırı kârlar yeni firmaları piyasaya çeker ve uzun dönem dengesinde ekonomik kâr sıfırlanır (P = ATC); ancak teğetlik min ATC’nin solunda gerçekleştiği için fazla kapasite oluşur."
	},
	{
		id: "ekonomi-03",
		subjectId: "ekonomi",
		category: "ALAN",
		numberInSubject: 3,
		difficulty: "İleri",
		stem: "Dışsallıklar ve kamusal mallar teorisiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Negatif dışsallık yayan bir üretim faaliyetinde marjinal sosyal maliyet (MSC), marjinal özel maliyetten (MPC) büyüktür ve piyasa sosyal optimumdan daha fazla üretim gerçekleştirir.",
			"Pigou vergisi, negatif dışsallığı içselleştirmek amacıyla sosyal optimum çıktı düzeyindeki marjinal dışsal maliyete eşit birim vergi konulmasını öngörür.",
			"Coase Teoremi’ne göre mülkiyet hakları açıkça tanımlanmış ve işlem maliyetleri sıfırsa, taraflar aralarında pazarlık yaparak mülkiyet hakkının ilk kime verildiğinden bağımsız olarak aynı etkin çıktı düzeyine ulaşabilir.",
			"Tam kamusal mallarda (tüketimde rakipsiz ve dışlanamaz) piyasa talep eğrisi, bireysel talep eğrilerinin miktar ekseninde yatay olarak toplanmasıyla elde edilir.",
			"Kamusal mallarda bireylerin faydalarını gizleyerek maliyetlere katılmaktan kaçınması \"bedavacılık (free-rider) sorunu\" olarak adlandırılır ve piyasa başarısızlığına yol açar."
		],
		correctIndex: 3,
		explanation: "Özel mallarda piyasa talep eğrisi bireysel talep eğrilerinin yatay (miktar) toplamı ile elde edilirken; tüketimde rekabet olmayan tam kamusal mallarda aynı miktar herkesçe eşanlı tüketildiğinden toplam talep (marjinal sosyal fayda) bireysel talep eğrilerinin dikey (fiyat/marjinal ödeme istekliliği) toplamıyla elde edilir (Samuelson koşulu)."
	},
	{
		id: "ekonomi-04",
		subjectId: "ekonomi",
		category: "ALAN",
		numberInSubject: 4,
		difficulty: "İleri",
		stem: "Dışa açık bir Keynesyen ekonomide marjinal tüketim eğilimi (c) = 0,80, marjinal gelir vergisi oranı (t) = 0,25 ve marjinal ithalat eğilimi (m) = 0,20 olarak verilmiştir.\nBuna göre otonom kamu harcamalarının (ΔG) 120 milyar TL artırılması halinde denge milli gelirdeki (ΔY) artış kaç milyar TL olur?",
		options: [
			"150 milyar TL",
			"200 milyar TL",
			"250 milyar TL",
			"300 milyar TL",
			"600 milyar TL"
		],
		correctIndex: 1,
		explanation: "Dışa açık ve gelir vergili ekonomide harcama çarpanı k = 1 / [1 - c(1 - t) + m] formülüyle hesaplanır. Değerler yerine konursa: c(1 - t) = 0,80 × (1 - 0,25) = 0,80 × 0,75 = 0,60. Payda = 1 - 0,60 + 0,20 = 0,60. Çarpan k = 1 / 0,60 = 5/3. Dolayısıyla ΔY = (5/3) × 120 = 200 milyar TL olur."
	},
	{
		id: "ekonomi-05",
		subjectId: "ekonomi",
		category: "ALAN",
		numberInSubject: 5,
		difficulty: "İleri",
		stem: "Tam sermaye hareketliliğinin geçerli olduğu Mundell-Fleming (küçük açık ekonomi) modelinde döviz kuru rejimine göre para ve maliye politikalarının etkinliğiyle ilgili aşağıdaki ifadelerden hangisi doğrudur?",
		options: [
			"Sabit döviz kuru rejiminde para politikası tam etkindir; maliye politikası ise tamamen etkisizdir.",
			"Sabit döviz kuru rejiminde maliye politikası tam etkindir; para politikası ise Merkez Bankasının kuru savunma zorunluluğu nedeniyle etkisizdir.",
			"Esnek (dalgalı) döviz kuru rejiminde genişletici maliye politikası ulusal parayı değer kaybettirerek ihracatı artırır ve tam etkinlik sağlar.",
			"Esnek döviz kuru rejiminde para politikası tamamen etkisizdir.",
			"Tam sermaye hareketliliği altında hem sabit kur, hem bağımsız para politikası hem de serbest sermaye dolaşımı aynı anda sürdürülebilir."
		],
		correctIndex: 1,
		explanation: "Mundell-Fleming modelinde tam sermaye hareketliliği varken: Sabit kurda genişletici maliye politikası faiz baskısı -> sermaye girişi -> CB döviz alıp TL basar (LM sağa kayar) ve maliye politikası tam etkin olur, para politikası ise rezervi erittiğinden etkisizdir. Esnek kurda ise para politikası tam etkin, maliye politikası ulusal parayı değerlendirip net ihracatı düşürdüğünden etkisizdir (İmkansız Üçlü / Trilemma)."
	},
	{
		id: "ekonomi-06",
		subjectId: "ekonomi",
		category: "ALAN",
		numberInSubject: 6,
		difficulty: "İleri",
		stem: "IS-LM analizinde \"tam dışlama (complete crowding-out)\" etkisinin ortaya çıktığı durum ve bunun klasik iktisattaki karşılığı aşağıdakilerden hangisidir?",
		options: [
			"LM eğrisinin yatay eksene paralel olduğu likidite tuzağı bölgesinde maliye politikası tam dışlamaya yol açar.",
			"LM eğrisinin dikey eksene paralel olduğu Klasik bölgede (para talebinin faiz esnekliği sıfır iken) genişletici maliye politikası faizleri yükselterek özel yatırımları kamu harcaması artışı kadar azaltır ve milli geliri artıramaz.",
			"IS eğrisinin dikey olduğu durumda para politikası tam etkindir.",
			"Yatırımların faiz esnekliğinin sıfır olduğu durumda genişletici maliye politikası tam dışlama yaratır.",
			"Tam dışlama yalnızca deflasyonist açık dönemlerinde ortaya çıkar."
		],
		correctIndex: 1,
		explanation: "LM eğrisi dikey olduğunda (para talebinin faiz duyarlılığı sıfır -> Klasik bölge), genişletici maliye politikası IS eğrisini sağa kaydırsa bile hasıla artamaz; faiz oranı yükselir ve yükselen faiz özel yatırımları kamu harcaması artışı kadar dışlar (tam dışlama)."
	},
	{
		id: "ekonomi-07",
		subjectId: "ekonomi",
		category: "ALAN",
		numberInSubject: 7,
		difficulty: "İleri",
		stem: "Enflasyon, işsizlik ve Phillips eğrisi yaklaşımlarına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Kısa dönem Phillips eğrisi negatif eğimli olup işsizlik ile enflasyon arasında bir ödünleşim (trade-off) bulunduğunu gösterir.",
			"Uzun dönemde beklenen enflasyon gerçekleşen enflasyona eşitlendiğinden Phillips eğrisi doğal işsizlik oranı (NAIRU) düzeyinde dikey hale gelir ve kalıcı bir enflasyon-işsizlik değiş tokuşu kalmaz.",
			"Rasyonel beklentiler hipotezine göre öngörülen (beklenen) para politikası değişiklikleri kısa dönemde dahi reel üretim ve işsizlik üzerinde etkili olamaz.",
			"Okun Yasası, reel GSYH’nin potansiyel düzeyinin altında kalması (hasıla açığı) ile işsizlik oranının doğal işsizlik oranının üzerine çıkması arasında negatif doğrusal bir ilişki tanımlar.",
			"Talep çekişli enflasyon, ekonomideki toplam arzın olumsuz şoklarla (petrol/hammadde fiyat artışı) daralması sonucunda ortaya çıkar."
		],
		correctIndex: 4,
		explanation: "Olumsuz arz şokları (enerji, hammadde, kur veya ücret maliyetlerindeki sıçramalar) nedeniyle toplam arz eğrisinin (SRAS) sola kaymasıyla oluşan enflasyon \"maliyet itişli enflasyon\"dur ve durgunlukla birleştiğinde stagflasyona yol açar."
	},
	{
		id: "ekonomi-08",
		subjectId: "ekonomi",
		category: "ALAN",
		numberInSubject: 8,
		difficulty: "İleri",
		stem: "Döviz kuru değişiminin dış ticaret dengesini iyileştirebilmesi için (başlangıçta ticaret dengesi sıfıra yakınken) ihracat ve ithalat talep esnekliklerinin mutlak değerleri toplamının 1’den büyük olması gerektiğini belirten koşul ve devalüasyon sonrası dış ticaret dengesinin önce bozulup zamanla iyileşmesini açıklayan etki aşağıdakilerin hangisinde sırasıyla verilmiştir?",
		options: [
			"Mundell-Fleming Koşulu – Fisher Etkisi",
			"Marshall-Lerner Koşulu – J Eğrisi Etkisi",
			"Ricardo Eşitliği – Olivera-Tanzi Etkisi",
			"Satın Alma Gücü Paritesi – Tobin Etkisi",
			"Baumol-Tobin Koşulu – Pigou Etkisi"
		],
		correctIndex: 1,
		explanation: "Marshall-Lerner koşuluna (|e_x| + |e_m| > 1) göre devalüasyonun dış ticaret dengesini iyileştirmesi için esneklikler toplamı 1’den büyük olmalıdır; kısa dönemde sözleşmeler nedeniyle esneklikler düşük olduğundan denge önce bozulur, orta vadede miktar uyumlarıyla iyileşir (J eğrisi etkisi)."
	},
	{
		id: "ekonomi-09",
		subjectId: "ekonomi",
		category: "ALAN",
		numberInSubject: 9,
		difficulty: "İleri",
		stem: "5018 sayılı Kamu Mali Yönetimi ve Kontrol Kanunu’nda yer alan merkezi yönetim bütçesi kapsamı (cetveller) ve bütçe ilkeleriyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Merkezi yönetim bütçesi; (I) sayılı cetvelde Genel Bütçe kapsamındaki kamu idarelerini, (II) sayılı cetvelde Özel Bütçeli idareleri ve (III) sayılı cetvelde Düzenleyici ve Denetleyici Kurumları kapsar.",
			"Sosyal Güvenlik Kurumları (SGK ve İŞKUR) 5018 sayılı Kanuna ekli (IV) sayılı cetvelde yer alır ve merkezi yönetim bütçesi kapsamında yer almazlar (kendi bütçeleri vardır).",
			"Mahalli idareler 5018 sayılı Kanun kapsamında genel yönetim mali istatistiklerine dahil olmakla birlikte kendi meclisleri tarafından kabul edilen bütçelere sahiptir.",
			"Adem-i tahsis (tahsis edilmeme) ilkesi gereği belirli gelirlerin belirli giderlere tahsis edilmemesi esastır; tüm gelirler Hazine birliğinde toplanır.",
			"5018 sayılı Kanuna göre Cumhurbaşkanı, merkezi yönetim bütçe kanunu teklifini mali yılbaşından en az 60 gün önce TBMM’ye sunar; Kesin Hesap Kanunu teklifini ise ilgili mali yılın sonundan itibaren en geç 3 ay içinde TBMM’ye sunar."
		],
		correctIndex: 4,
		explanation: "Anayasa m.161 ve 5018 sayılı Kanun m.18, m.42 uyarınca Cumhurbaşkanı merkezi yönetim bütçe kanunu teklifini mali yılbaşından en az 75 gün önce, kesin hesap kanunu teklifini ise ilgili olduğu mali yılın sonundan başlayarak en geç 6 ay içinde TBMM’ye sunar.",
		legalBasis: "1982 Anayasası m.161 · 5018 Sayılı KMYKK m.12, m.18, m.42"
	},
	{
		id: "ekonomi-10",
		subjectId: "ekonomi",
		category: "ALAN",
		numberInSubject: 10,
		difficulty: "İleri",
		stem: "5018 sayılı Kamu Mali Yönetimi ve Kontrol Kanunu’na göre kamu harcama sürecindeki aktörlerin görev ve yetkileriyle ilgili aşağıdaki eşleştirmelerden hangisi yanlıştır?",
		options: [
			"Üst Yönetici (bakanlıklarda bakan, diğer kamu idarelerinde en üst yönetici; il özel idaresinde vali, belediyede belediye başkanı): İdarenin stratejik plan ve bütçe hedeflerinin gerçekleştirilmesi ile iç kontrol sisteminin kurulmasından sorumludur.",
			"Harcama Yetkilisi: Bütçeyle ödenek tahsis edilen her bir harcama biriminin en üst yöneticisidir; harcama talimatı verme ve bütçe ödeneklerinin etkili, ekonomik ve verimli kullanılmasından sorumludur.",
			"Gerçekleştirme Görevlisi: Harcama talimatı üzerine işin yaptırılması, mal veya hizmetin alınması, teslim almaya ilişkin işlemlerin yapılması, belgelendirilmesi ve ödeme emri belgesinin düzenlenmesi görevlerini yürütür.",
			"Muhasebe Yetkilisi: Gelir ve alacakların tahsili, giderlerin hak sahiplerine ödenmesi ile muhasebe kayıtlarının tutulmasından sorumludur; ödeme aşamasında ön mali kontrolün ötesinde giderin yerindeliğini denetleme yetkisine sahiptir.",
			"Harcama yetkilisi ile muhasebe yetkilisi görevi aynı kişide birleşemez."
		],
		correctIndex: 3,
		explanation: "5018 sayılı Kanun m.61 uyarınca muhasebe yetkilisi ödeme aşamasında yalnızca yetkililerin imzasını, ödemeye ilişkin belgelerin tamamlığını, maddi hata bulunup bulunmadığını ve hak sahibinin kimliğini kontrol etmekle yükümlüdür; harcamanın yerindeliğini veya kamu yararına uygunluğunu denetleyemez.",
		legalBasis: "5018 Sayılı KMYKK m.11, m.31–33, m.61"
	},
	{
		id: "ekonomi-11",
		subjectId: "ekonomi",
		category: "ALAN",
		numberInSubject: 11,
		difficulty: "İleri",
		stem: "Parasal aktarım ve kaydi para yaratma sürecinde, bankacılık sisteminde zorunlu karşılık oranının (r_r) %15, nakit tercih oranının (c) %10 ve serbest rezerv oranının (e) %5 olduğu bir ekonomide basit/genişletilmiş para çarpanı (m) aşağıdakilerden hangisine eşittir?",
		options: [
			"3,00",
			"3,33",
			"3,67",
			"4,00",
			"5,00"
		],
		correctIndex: 2,
		explanation: "Genişletilmiş para çarpanı formülü m = (1 + c) / (r_r + e + c) şeklindedir. Değerler yerine konulursa: m = (1 + 0,10) / (0,15 + 0,05 + 0,10) = 1,10 / 0,30 = 11 / 3 ≈ 3,67 olur."
	}
];
// src/data/questions/index.ts
var CORE_EXAM_QUESTIONS = [
	...GYGK_QUESTIONS,
	...ANAYASA_IDARE_QUESTIONS,
	...IDARI_MAHALLI_EKONOMI_QUESTIONS
];
var ALL_QUESTIONS = [
	...CORE_EXAM_QUESTIONS,
	...ALL_2709_QUESTIONS,
	...ALL_ANAYASA_KARMA_QUESTIONS,
	...ALL_5442_QUESTIONS,
	...ALL_IDARE13_QUESTIONS,
	...ALL_MAHALLI7_QUESTIONS,
	...ALL_ANAYASA10_QUESTIONS,
	...ALL_IDARI_YAPI_QUESTIONS,
	...ALL_DEMOKRATIKLESME_QUESTIONS,
	...ALL_EKONOMI_QUESTIONS,
	...ALL_SOSYO_EKONOMIK_QUESTIONS,
	...ALL_INKILAP_QUESTIONS,
	...ALL_TURKCE_QUESTIONS,
	...ALL_GENEL_DENEME_QUESTIONS
];
var QUESTION_MAP = ALL_QUESTIONS.reduce((acc, q) => {
	acc[q.id] = q;
	return acc;
}, {});
var SUBJECT_QUESTION_COUNTS = ALL_QUESTIONS.reduce((acc, q) => {
	acc[q.subjectId] = (acc[q.subjectId] ?? 0) + 1;
	return acc;
}, {
	turkce: 0,
	inkilap: 0,
	sosyo_ekonomik: 0,
	demokratiklesme: 0,
	anayasa: 0,
	idare: 0,
	idari_yapi: 0,
	mahalli_idareler: 0,
	ekonomi: 0
});
function getQuestionsForMode(mode, subjectId, reviewQuestionIds, testPackId) {
	if (testPackId) {
		const packKarma = ANAYASA_KARMA_TEST_PACKS.find((p) => p.id === testPackId);
		if (packKarma) return packKarma.questions;
		const pack2709 = ANAYASA_2709_TEST_PACKS.find((p) => p.id === testPackId);
		if (pack2709) return pack2709.questions;
		const pack5442 = IL_IDARESI_5442_TEST_PACKS.find((p) => p.id === testPackId);
		if (pack5442) return pack5442.questions;
		const packIdare = ALL_IDARE13_TEST_PACKS.find((p) => p.id === testPackId);
		if (packIdare) return packIdare.questions;
		const packMahalli = ALL_MAHALLI7_TEST_PACKS.find((p) => p.id === testPackId);
		if (packMahalli) return packMahalli.questions;
		const packAnayasa10 = ALL_ANAYASA10_TEST_PACKS.find((p) => p.id === testPackId);
		if (packAnayasa10) return packAnayasa10.questions;
		const packIdariYapi = ALL_IDARI_YAPI_TEST_PACKS.find((p) => p.id === testPackId);
		if (packIdariYapi) return packIdariYapi.questions;
		const packDemokratiklesme = ALL_DEMOKRATIKLESME_TEST_PACKS.find((p) => p.id === testPackId);
		if (packDemokratiklesme) return packDemokratiklesme.questions;
		const packEkonomi = ALL_EKONOMI_TEST_PACKS.find((p) => p.id === testPackId);
		if (packEkonomi) return packEkonomi.questions;
		const packSosyo = SOSYO_EKONOMIK_TEST_PACKS.find((p) => p.id === testPackId);
		if (packSosyo) return packSosyo.questions;
		const packInkilap = INKILAP_TEST_PACKS.find((p) => p.id === testPackId);
		if (packInkilap) return packInkilap.questions;
		const packTurkce = TURKCE_TEST_PACKS.find((p) => p.id === testPackId);
		if (packTurkce) return packTurkce.questions;
		const packGenelDeneme = GENEL_DENEME_PACKS.find((p) => p.id === testPackId);
		if (packGenelDeneme) return packGenelDeneme.questions;
	}
	if (mode === "full") return CORE_EXAM_QUESTIONS;
	if (mode === "gygk") return CORE_EXAM_QUESTIONS.filter((q) => q.category === "GYGK");
	if (mode === "alan") return CORE_EXAM_QUESTIONS.filter((q) => q.category === "ALAN");
	if (mode === "subject" && subjectId) return CORE_EXAM_QUESTIONS.filter((q) => q.subjectId === subjectId);
	if (mode === "review" && reviewQuestionIds) return reviewQuestionIds.map((id) => QUESTION_MAP[id]).filter((q) => Boolean(q));
	return CORE_EXAM_QUESTIONS;
}
var TEST_PACK_GROUPS = [
	{
		lawCode: "anayasa-karma",
		packs: ANAYASA_KARMA_TEST_PACKS
	},
	{
		lawCode: "2709",
		packs: ANAYASA_2709_TEST_PACKS
	},
	{
		lawCode: "5442",
		packs: IL_IDARESI_5442_TEST_PACKS
	},
	...Object.entries(IDARE_LAW_TEST_PACKS_BY_CODE).map(([lawCode, packs]) => ({
		lawCode,
		packs
	})),
	...Object.entries(MAHALLI_LAW_TEST_PACKS_BY_CODE).map(([lawCode, packs]) => ({
		lawCode,
		packs
	})),
	...Object.entries(ANAYASA_LAW_TEST_PACKS_BY_CODE).map(([lawCode, packs]) => ({
		lawCode,
		packs
	})),
	...Object.entries(IDARI_YAPI_LAW_TEST_PACKS_BY_CODE).map(([lawCode, packs]) => ({
		lawCode,
		packs
	})),
	...Object.entries(DEMOKRATIKLESME_LAW_TEST_PACKS_BY_CODE).map(([lawCode, packs]) => ({
		lawCode,
		packs
	})),
	{
		lawCode: "demokratiklesme-karma",
		packs: DEMOKRATIKLESME_KARMA_TEST_PACKS
	},
	...Object.entries(EKONOMI_LAW_TEST_PACKS_BY_CODE).map(([lawCode, packs]) => ({
		lawCode,
		packs
	})),
	{
		lawCode: "sosyo_ekonomik",
		packs: SOSYO_EKONOMIK_TEST_PACKS
	},
	{
		lawCode: "inkilap",
		packs: INKILAP_TEST_PACKS
	},
	{
		lawCode: "turkce",
		packs: TURKCE_TEST_PACKS
	},
	{
		lawCode: "genel-deneme",
		packs: BASE_GENEL_DENEME_PACKS
	}
];
function isFreePreviewPackId(testPackId) {
	for (const group of TEST_PACK_GROUPS) if (group.packs[0]?.id === testPackId) return true;
	return false;
}
function getNextTestPack(testPackId) {
	for (const group of TEST_PACK_GROUPS) {
		if (group.packs.findIndex((p) => p.id === testPackId) === -1) continue;
		const { advancedPacks, easyPacks } = splitPacksByDifficulty(group.packs, group.lawCode);
		const tierPacks = easyPacks.some((p) => p.id === testPackId) ? easyPacks : advancedPacks;
		const tierIdx = tierPacks.findIndex((p) => p.id === testPackId);
		if (tierIdx !== -1 && tierIdx + 1 < tierPacks.length) return {
			nextPack: tierPacks[tierIdx + 1],
			currentIndex: tierIdx,
			totalInTier: tierPacks.length
		};
		return null;
	}
	return null;
}
export { ALL_QUESTIONS, QUESTION_MAP, SUBJECT_QUESTION_COUNTS, getNextTestPack, getQuestionsForMode, isFreePreviewPackId, splitPacksByDifficulty as n, getPackDifficultyStats as t };
