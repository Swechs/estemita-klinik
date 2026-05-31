export interface ServiceData {
  slug: string;
  title: string;
  shortDescription: string;
  heroDescription: string;
  metaTitle: string;
  metaDescription: string;
  icon: string;
  sections: {
    nedir: string;
    kimlerIcin: string;
    nasilUygulanir: string;
    oncesiDikkat: string;
    sonrasiDikkat: string;
    seanslar: string;
    sonuclar: string;
  };
  faqs: Array<{ question: string; answer: string }>;
  relatedBlogSlugs: string[];
  localKeywords: string[];
}

export const services: ServiceData[] = [
  // ───────────────────────────────────────────────
  // 1. Cilt Bakımı
  // ───────────────────────────────────────────────
  {
    slug: "cilt-bakimi",
    title: "Medikal Cilt Bakımı",
    shortDescription:
      "Cildinizin ihtiyacına yönelik kişiye özel değerlendirme ile hazırlanan profesyonel medikal cilt bakımı uygulamaları.",
    heroDescription:
      "Estemita Klinik'te cildiniz uzman değerlendirmesi ile analiz edilir ve ihtiyaçlarınıza uygun medikal cilt bakımı protokolü oluşturulur. Derin temizlik, nemlendirme, leke tedavisi ve anti-aging bakımları ile cildinizin doğal parlaklığını desteklemeyi hedefliyoruz. Sonuçlar kişiden kişiye değişebilir.",
    metaTitle: "Medikal Cilt Bakımı Isparta | Estemita Klinik",
    metaDescription:
      "Isparta'da profesyonel medikal cilt bakımı. Derin temizlik, nemlendirme, leke bakımı ve anti-aging uygulamaları. Kişiye özel cilt analizi ile uzman değerlendirmesi. Estemita Klinik.",
    icon: "Sparkles",
    sections: {
      nedir:
        "Medikal cilt bakımı, dermatolojik açıdan onaylanmış ürün ve cihazlar kullanılarak gerçekleştirilen profesyonel cilt bakım uygulamalarının genel adıdır. Günlük cilt bakımı rutinlerinin ötesine geçerek cildin derinlemesine temizlenmesini, nemlendirilmesini ve yenilenmesini hedefler. Estemita Klinik'te uygulanan medikal cilt bakımları; kimyasal peeling, hydrafacial, cilt analizi ve kişiye özel serum uygulamalarını kapsar. Her işlem öncesinde cildiniz detaylı şekilde değerlendirilir ve bakım protokolü bireysel ihtiyaçlarınıza göre belirlenir.",
      kimlerIcin:
        "Medikal cilt bakımı; cilt lekesi, sivilce izleri, gözenek problemleri, kuruluk, matlaşma ve erken yaşlanma belirtileri yaşayan bireyler için uygundur. Düğün, özel etkinlik gibi önemli günler öncesinde cildinizi hazırlamak isteyenler de bu bakımlardan faydalanabilir. 18 yaş üstü tüm cilt tipleri için uygulanabilir olup, kişiye özel değerlendirme sonucunda en uygun bakım protokolü belirlenir. Hamilelik ve emzirme dönemlerinde bazı uygulamalar için uzman değerlendirmesi gereklidir.",
      nasilUygulanir:
        "Uygulama, cilt analiz cihazı ile detaylı cilt değerlendirmesi yapılarak başlar. Cildinizin tipi, nemi, yağ dengesi ve problemli bölgeleri belirlendikten sonra uygun temizlik ve peeling işlemi uygulanır. Ardından cildin ihtiyacına göre serum infüzyonu, maske uygulaması ve nemlendirme adımları gerçekleştirilir. İşlem, koruyucu krem ve SPF uygulaması ile tamamlanır. Toplam süre bakım türüne göre 45 ile 75 dakika arasında değişir.",
      oncesiDikkat:
        "Uygulama öncesi 3-5 gün boyunca retinol, AHA/BHA içerikli ürünler ve ağda gibi cildi irrite edebilecek işlemlerden kaçınılmalıdır. Uygulama günü makyajsız gelmeniz önerilir. Aktif herpes, yoğun akne ataği veya açık yara bulunan bölgelere uygulama yapılmaz. Kullandığınız ilaçları ve bilinen alerjilerinizi uygulama öncesinde uzmanımıza bildirmeniz önemlidir.",
      sonrasiDikkat:
        "İşlem sonrası 24-48 saat boyunca doğrudan güneş ışığından korunmanız ve en az SPF 50 güneş kremi kullanmanız önerilir. İlk 24 saat makyaj yapılmaması, sıcak su ile yüz yıkanmaması ve sauna, havuz gibi ortamlardan uzak durulması tavsiye edilir. Uzmanınızın önerdiği bakım ürünlerini düzenli kullanmanız sonuçların desteklenmesi açısından önemlidir.",
      seanslar:
        "Seans sayısı cildinizin durumuna ve bakım hedeflerine göre değişir. Genel bakım amaçlı ayda 1 seans önerilirken, leke tedavisi veya akne izleri gibi spesifik problemler için 4-6 seans planlanabilir. Seanslar arası genellikle 2-4 hafta bekleme süresi önerilir. Bakım planı uzman değerlendirmesi ile kişiye özel olarak belirlenir.",
      sonuclar:
        "İlk seanstan sonra ciltte gözle görülür bir tazelenme ve parlaklık hissedilebilir. Leke tedavisi ve akne izi gibi daha kapsamlı problemlerde sonuçlar birden fazla seans sonrasında belirginleşir. Sonuçlar kişiden kişiye değişebilir; düzenli bakım ve doğru ev bakım rutini ile elde edilen sonuçlar desteklenebilir.",
    },
    faqs: [
      {
        question: "Medikal cilt bakımı normal cilt bakımından nasıl farklıdır?",
        answer:
          "Medikal cilt bakımı, dermatolojik olarak onaylanmış profesyonel ürünler ve cihazlar kullanılarak gerçekleştirilir. Normal cilt bakımına kıyasla daha derin etki mekanizmalarına sahiptir ve cildin alt katmanlarına ulaşarak etkin sonuçlar hedefler. Uzman gözetiminde uygulanır.",
      },
      {
        question: "Cilt bakımı sırasında ağrı hissedilir mi?",
        answer:
          "Medikal cilt bakımı uygulamaları genellikle konforlu işlemlerdir. Kimyasal peeling gibi bazı uygulamalarda hafif bir karıncalanma veya ısı hissi olabilir ancak bu durum geçicidir. Cilt hassasiyetinize göre uygulama yoğunluğu ayarlanır.",
      },
      {
        question: "Hangi mevsimde cilt bakımı yaptırmalıyım?",
        answer:
          "Medikal cilt bakımı dört mevsim uygulanabilir. Ancak kimyasal peeling ve leke tedavisi gibi uygulamalar için güneş etkisinin daha az olduğu sonbahar ve kış ayları tercih edilebilir. Yaz aylarında güneş koruma protokolüne dikkat edilmesi gerekir.",
      },
      {
        question: "Cilt bakımı sonrası makyaj yapabilir miyim?",
        answer:
          "İşlem sonrası ilk 24 saat makyaj yapılmaması önerilir. Bu süre zarfında cildin nefes alması ve uygulanan aktif maddelerin etki göstermesi için beklenmesi önemlidir. 24 saat sonra mineral bazlı hafif makyaj ürünleri kullanılabilir.",
      },
    ],
    relatedBlogSlugs: ["isparta-cilt-bakimi-rehberi"],
    localKeywords: [
      "Isparta cilt bakımı",
      "Isparta medikal cilt bakımı",
      "Isparta hydrafacial",
      "cilt bakımı Isparta",
      "profesyonel cilt bakımı Isparta",
    ],
  },

  // ───────────────────────────────────────────────
  // 2. Lazer Epilasyon
  // ───────────────────────────────────────────────
  {
    slug: "lazer-epilasyon",
    title: "Lazer Epilasyon",
    shortDescription:
      "FDA onaylı lazer cihazları ile tüm cilt tiplerine uygun, etkili ve konforlu lazer epilasyon uygulamaları.",
    heroDescription:
      "Estemita Klinik'te lazer epilasyon işlemleri, son teknoloji cihazlar ile kişiye özel değerlendirme sonucunda uygulanır. Tüm cilt tiplerine uygun protokollerle istenmeyen tüylerden uzun süreli arınmayı hedefliyoruz. Sonuçlar kişiden kişiye değişebilir.",
    metaTitle: "Lazer Epilasyon Isparta | Estemita Klinik",
    metaDescription:
      "Isparta'da profesyonel lazer epilasyon. FDA onaylı cihazlarla tüm cilt tiplerine uygun uygulama. Kişiye özel seans planlaması. Estemita Klinik'te uzman değerlendirmesi ile randevu alın.",
    icon: "Zap",
    sections: {
      nedir:
        "Lazer epilasyon, yoğun ışık enerjisi kullanılarak kıl köklerinin hedeflenmesi ve tüy büyüme döngüsünün uzun süreli olarak yavaşlatılması prensibine dayanan medikal bir uygulamadır. Lazer ışını, kıl kökündeki melanin pigmentini hedef alarak folikülü etkiler ve yeni tüy oluşumunu baskılar. Estemita Klinik'te kullanılan cihazlar, farklı dalga boyları ile koyu ve açık cilt tiplerine uyumlu çalışır. Her seansta cildinize ve tüy yapınıza uygun enerji parametreleri belirlenir.",
      kimlerIcin:
        "Lazer epilasyon, yüz, koltuk altı, bikini, bacak, kol, sırt ve tüm vücut bölgelerinde istenmeyen tüylerden uzun süreli olarak arınmak isteyen 18 yaş üstü kadın ve erkek bireyler için uygundur. Ağda, jilet ve epilasyon cihazlarından kaynaklanan cilt tahrişi, batık tüy ve follikülit problemi yaşayan kişiler için de etkili bir çözüm olabilir. Hamilelik ve emzirme döneminde uygulama yapılmamaktadır. Kişiye özel değerlendirme ile uygunluk belirlenir.",
      nasilUygulanir:
        "Uygulama öncesinde tüy ve cilt yapınız değerlendirilir ve cihaz parametreleri kişiye özel olarak ayarlanır. Uygulama bölgesi temizlendikten sonra soğutma jeli uygulanır. Lazer başlığı, bölge üzerinde sistematik şekilde hareket ettirilerek kıl köklerine enerji iletilir. Cihazın entegre soğutma sistemi uygulama sırasında cilt yüzeyini korur ve konforu artırır. İşlem süresi bölgenin büyüklüğüne göre 15 dakikadan 60 dakikaya kadar değişebilir.",
      oncesiDikkat:
        "Uygulama öncesi en az 2 hafta güneşlenme ve solaryumdan kaçınılmalıdır. İşlem bölgesindeki tüyler seanstan 1 gün önce jilet ile alınmalı, ağda, sir ağda veya epilasyon cihazı kullanılmamalıdır. Uygulama bölgesinde aktif cilt enfeksiyonu, yanık veya açık yara bulunmamalıdır. Dövme olan bölgelere uygulama yapılmaz. Kullandığınız ilaçları (özellikle antibiyotik ve retinoid) mutlaka bildirmeniz gerekir.",
      sonrasiDikkat:
        "İşlem sonrası 48 saat boyunca sıcak su, sauna, hamam ve yoğun spordan kaçınılmalıdır. Uygulama bölgesine en az SPF 50 güneş kremi uygulanmalı ve doğrudan güneş ışığından korunulmalıdır. İlk birkaç gün hafif kızarıklık ve ödem normaldir. Seanslar arası dönemde ağda ve cımbız kullanılmamalı, gerekli durumlarda sadece jilet tercih edilmelidir.",
      seanslar:
        "Etkili sonuçlar için genellikle 6-10 seans önerilir. Seanslar arası süre bölgeye ve tüy büyüme döngüsüne göre 4-8 hafta arasında değişir. Yüz bölgesinde 4-6 hafta, vücut bölgelerinde 6-8 hafta arayla uygulanması yaygındır. Seans sayısı; cilt tipi, tüy rengi, hormonal faktörler ve bölgeye göre kişiden kişiye farklılık gösterebilir.",
      sonuclar:
        "İlk birkaç seanstan itibaren tüy yoğunluğunda ve kalınlığında azalma gözlemlenebilir. Her seansla birlikte tüyler daha ince ve seyrek büyümeye başlar. Tam sonuç genellikle seans serisi tamamlandıktan sonra değerlendirilir. Hormonal faktörlere bağlı olarak yılda 1-2 idame seansı gerekebilir. Sonuçlar kişiden kişiye değişebilir.",
    },
    faqs: [
      {
        question: "Lazer epilasyon kaç seans sürer?",
        answer:
          "Bölgeye ve tüy yapısına göre genellikle 6-10 seans önerilir. Seans sayısı cilt tipi, tüy rengi ve hormonal faktörlere göre kişiden kişiye farklılık gösterebilir. Uzman değerlendirmesi ile kişiye özel seans planı oluşturulur.",
      },
      {
        question: "Lazer epilasyon ağrılı mıdır?",
        answer:
          "Modern lazer cihazlarının entegre soğutma sistemleri sayesinde uygulama genellikle tolere edilebilir düzeydedir. Hassas bölgelerde hafif bir çimdikleme hissi olabilir. Ağrı eşiği kişiden kişiye değişir; gerekli durumlarda topikal anestezik krem uygulanabilir.",
      },
      {
        question: "Yazın lazer epilasyon yaptırabilir miyim?",
        answer:
          "Yaz aylarında da lazer epilasyon uygulanabilir, ancak güneşlenme ve bronzlaşmadan kaçınılması gerekir. Uygulama öncesi ve sonrası en az 2 hafta doğrudan güneş ışığından korunmanız ve SPF 50 güneş kremi kullanmanız önerilir.",
      },
      {
        question: "Erkekler de lazer epilasyon yaptırabilir mi?",
        answer:
          "Evet, lazer epilasyon kadın ve erkek bireyler için uygulanabilir. Erkeklerde sırt, omuz, göğüs, boyun ve sakal bölgesi en sık tercih edilen uygulama alanlarıdır. Sakal alanında istenilen şekillendirme de lazer ile yapılabilir.",
      },
    ],
    relatedBlogSlugs: [
      "lazer-epilasyon-oncesi-dikkat-edilmesi-gerekenler",
    ],
    localKeywords: [
      "Isparta lazer epilasyon",
      "lazer epilasyon Isparta",
      "Isparta lazer epilasyon fiyatları",
      "erkek lazer epilasyon Isparta",
      "tüm vücut lazer epilasyon Isparta",
    ],
  },

  // ───────────────────────────────────────────────
  // 3. BodyFX
  // ───────────────────────────────────────────────
  {
    slug: "bodyfx",
    title: "BodyFX Bölgesel İncelme",
    shortDescription:
      "Radyofrekans, vakum ve EMS teknolojilerini birleştiren BodyFX ile ameliyatsız bölgesel incelme ve cilt sıkılaştırma.",
    heroDescription:
      "BodyFX, radyofrekans enerjisi, negatif basınç (vakum) ve kas stimülasyonunu bir arada kullanan, cerrahi olmayan bölgesel incelme ve cilt sıkılaştırma teknolojisidir. Estemita Klinik'te uzman değerlendirmesi ile kişiye özel uygulama protokolü oluşturulur. Sonuçlar kişiden kişiye değişebilir.",
    metaTitle: "BodyFX Bölgesel İncelme Isparta | Estemita Klinik",
    metaDescription:
      "Isparta'da BodyFX ile ameliyatsız bölgesel incelme ve cilt sıkılaştırma. Radyofrekans ve vakum teknolojisi. Kişiye özel değerlendirme ile Estemita Klinik'te randevu alın.",
    icon: "Activity",
    sections: {
      nedir:
        "BodyFX, InMode firması tarafından geliştirilen, FDA onaylı ameliyatsız bölgesel incelme ve cilt sıkılaştırma teknolojisidir. Radyofrekans (RF) enerjisi, negatif basınç (vakum) ve elektrik kas stimülasyonu (EMS) olmak üzere üç farklı teknolojiyi aynı anda uygular. RF enerjisi deri altı yağ hücrelerini hedeflerken, vakum dokuyu yakınlaştırarak enerjinin etkisini artırır. EMS ise kas tonusunu destekler. Bu kombinasyon sayesinde bölgesel yağ azaltımı, cilt sıkılaştırma ve selülit görünümünün iyileştirilmesi hedeflenir.",
      kimlerIcin:
        "BodyFX; karın, bel, kalça, uyluk ve kol bölgelerinde inatçı yağlanma, cilt gevşekliği ve selülit problemi yaşayan bireyler için tasarlanmıştır. Cerrahi yöntemlere alternatif arayan, günlük yaşamına hızla dönmek isteyen kişiler için uygun bir seçenek olabilir. Normal kiloda olup bölgesel yağlanma problemi yaşayan bireylerde daha belirgin sonuçlar hedeflenir. Obezite tedavisi yerine bölgesel şekillendirme amaçlıdır. Hamilelik, emzirme döneminde ve kalp pili olan bireylerde uygulanmaz.",
      nasilUygulanir:
        "Uygulama bölgesi temizlendikten sonra BodyFX başlığı cilt üzerine yerleştirilir. Cihaz otomatik olarak doku kalınlığını ölçerek uygun enerji seviyesini belirler. Vakum sistemi deriyi nazikçe cihaz içine alır, ardından RF enerjisi kontrollü şekilde deri altı dokulara iletilir. Eş zamanlı olarak EMS kasları uyarır. Uygulama sırasında sıcaklık sensörleri cilt yüzey ısısını sürekli izleyerek güvenliği sağlar. Tek seans süresi bölgeye göre 30-60 dakika arasında değişir.",
      oncesiDikkat:
        "Uygulama öncesi özel bir hazırlık gerekmez. Uygulama bölgesinin temiz ve kuru olması yeterlidir. İşlem günü uygulama bölgesine krem, losyon veya yağ sürülmemesi önerilir. Metallik implant veya kalp pili bulunan bireylerin önceden bilgi vermesi zorunludur. Yeterli su tüketimi uygulamanın etkinliğini destekleyebilir.",
      sonrasiDikkat:
        "BodyFX uygulaması sonrası günlük aktivitelere hemen dönülebilir, iyileşme süreci gerektirmez. Uygulama bölgesinde geçici kızarıklık ve ısı hissi normaldir ve kısa sürede geçer. Bol su içilmesi ve hafif fiziksel aktivite önerilir. Düzenli beslenme ve egzersiz alışkanlığının sürdürülmesi sonuçların desteklenmesi açısından önemlidir.",
      seanslar:
        "Standart protokolde haftada 1 seans olmak üzere toplam 6-8 seans önerilir. Seans sayısı bölge, doku kalınlığı ve hedeflenen sonuçlara göre kişiye özel olarak belirlenir. İdame seanları ile uzun vadeli sonuçlar desteklenebilir. Detaylı seans planı uzman değerlendirmesi sonrasında oluşturulur.",
      sonuclar:
        "İlk birkaç seans sonrasında cilt dokusunda sıkılaşma hissedilebilir. Bölgesel incelme ve selülit görünümündeki iyileşme genellikle 4-6 seans sonrasında daha belirgin hale gelir. Sonuçlar seans serisi tamamlandıktan sonra değerlendirilir ve sağlıklı yaşam tarzı ile desteklendiğinde uzun süreli olabilir. Sonuçlar kişiden kişiye değişebilir.",
    },
    faqs: [
      {
        question: "BodyFX uygulaması ağrılı mıdır?",
        answer:
          "BodyFX uygulaması genellikle konforlu bir işlemdir. Uygulama sırasında bölgede sıcaklık hissi, hafif çekme ve kas kasılması hissedilebilir. Bu hisler tolere edilebilir düzeydedir ve işlem boyunca cihaz otomatik olarak güvenli sıcaklık aralığını kontrol eder.",
      },
      {
        question: "BodyFX ile kaç cm incelme sağlanabilir?",
        answer:
          "İncelme miktarı bölgeye, doku kalınlığına ve seans sayısına göre değişir. Sonuçlar kişiden kişiye farklılık gösterir. Uzman değerlendirmesi ile gerçekçi beklenti bilgisi paylaşılır. Düzenli seans takibi ve sağlıklı yaşam tarzı sonuçları destekler.",
      },
      {
        question: "BodyFX sonrası günlük hayata dönebilir miyim?",
        answer:
          "Evet, BodyFX ameliyatsız bir uygulamadır ve sonrasında herhangi bir iyileşme süreci gerektirmez. İşlem sonrası günlük aktivitelerinize ve iş yaşamınıza hemen devam edebilirsiniz.",
      },
      {
        question: "BodyFX liposuction yerine kullanılabilir mi?",
        answer:
          "BodyFX cerrahi bir işlem değildir ve liposuction ile aynı kapsamda değerlendirilmez. Bölgesel yağlanma ve cilt gevşekliği gibi problemlerde cerrahi olmayan bir alternatif olarak tercih edilebilir. Ciddi yağ birikimlerinde cerrah konsültasyonu önerilebilir.",
      },
    ],
    relatedBlogSlugs: [
      "bodyfx-bolgesel-incelme-hakkinda-bilmeniz-gerekenler",
    ],
    localKeywords: [
      "Isparta BodyFX",
      "Isparta bölgesel incelme",
      "BodyFX Isparta",
      "ameliyatsız incelme Isparta",
      "selülit tedavisi Isparta",
    ],
  },

  // ───────────────────────────────────────────────
  // 4. Dermapen
  // ───────────────────────────────────────────────
  {
    slug: "dermapen",
    title: "Dermapen Mikro İğneleme",
    shortDescription:
      "Dermapen ile cildin doğal yenilenme sürecini destekleyen mikro iğneleme uygulaması. Leke, iz ve cilt yenileme tedavilerinde tercih edilir.",
    heroDescription:
      "Dermapen, cildin kendi kolajen üretimini uyararak doğal yenilenme sürecini destekleyen mikro iğneleme teknolojisidir. Estemita Klinik'te kişiye özel değerlendirme ile cilt lekesi, akne izi, gözenek problemleri ve cilt yenileme hedeflerinize uygun Dermapen protokolü oluşturulur. Sonuçlar kişiden kişiye değişebilir.",
    metaTitle: "Dermapen Mikro İğneleme Isparta | Estemita Klinik",
    metaDescription:
      "Isparta'da Dermapen mikro iğneleme uygulaması. Akne izi, cilt lekesi, gözenek ve cilt yenileme tedavisi. Uzman değerlendirmesi ile kişiye özel protokol. Estemita Klinik.",
    icon: "Crosshair",
    sections: {
      nedir:
        "Dermapen, motorlu mikro iğneleme cihazı ile cildin üst tabakasında kontrollü mikro kanallar oluşturarak cildin doğal yenilenme ve kolajen üretim sürecini tetikleyen bir uygulamadır. Bu mikro kanallar aynı zamanda uygulanan serum ve aktif maddelerin cildin derinlerine ulaşmasını sağlar. Dermapen teknolojisi, klasik dermaroller'a kıyasla daha kontrollü iğne penetrasyonu, ayarlanabilir derinlik ve hız ile daha hassas uygulama imkânı sunar. Akne izleri, cilt lekesi, ince çizgiler, gözenek sorunları ve genel cilt yenileme amacıyla yaygın olarak kullanılır.",
      kimlerIcin:
        "Dermapen uygulaması; akne izleri, cerrahi izler, cilt lekeleri, güneş hasarı, ince çizgiler, geniş gözenekler ve cilt doku bozuklukları olan bireyler için uygundur. Ayrıca saç dökülmesi tedavisinde saçlı deri uygulaması olarak da tercih edilebilir. 18 yaş üstü tüm cilt tipleri için uygundur. Aktif akne döneminde, aktif enfeksiyon bölgelerinde, keloid yatkınlığı olan bireylerde ve hamilelik döneminde uygulanmaz. Uygunluk uzman değerlendirmesi ile belirlenir.",
      nasilUygulanir:
        "İşlem öncesinde uygulama bölgesi temizlenir ve topikal anestezik krem uygulanarak 20-30 dakika beklenir. Anestezik etki başladıktan sonra Dermapen cihazı, cildin ihtiyacına göre ayarlanan iğne derinliği (0.5mm - 2.5mm) ve hız ile uygulama bölgesi üzerinde sistematik şekilde gezdirilerek mikro kanallar oluşturulur. İşlem sırasında veya sonrasında cilt tipi ve amaca uygun özel serumlar (hyalüronik asit, peptit, C vitamini gibi) uygulanır. Toplam işlem süresi yüz bölgesi için yaklaşık 30-45 dakikadır.",
      oncesiDikkat:
        "İşlem öncesi 1 hafta boyunca retinol, AHA/BHA, benzoil peroksit içerikli ürünler kullanılmamalıdır. Uygulama öncesi 2 hafta boyunca güneşlenme ve solaryumdan kaçınılmalıdır. Kan sulandırıcı ilaç kullanan bireylerin doktorlarına danışması gerekir. İşlem günü uygulama bölgesi temiz ve makyajsız olmalıdır. Aktif herpes geçmişi varsa önleyici tedavi planlanabilir.",
      sonrasiDikkat:
        "Uygulama sonrası ilk 24-48 saat kızarıklık, hafif şişlik ve gerginlik hissi normaldir. İlk 24 saat makyaj, yüzme ve yoğun egzersizden kaçınılmalıdır. 72 saat boyunca sauna, hamam ve sıcak ortamlardan uzak durulmalıdır. En az 2 hafta boyunca SPF 50 güneş kremi düzenli kullanılmalıdır. Uzmanınızın önerdiği nemlendirici ve bakım ürünleri ile cilt iyileşme süreci desteklenmelidir.",
      seanslar:
        "Genel cilt yenileme için 3-4 seans, akne izleri ve leke tedavisi için 4-6 seans önerilir. Seanslar arası 3-4 hafta bekleme süresi gereklidir. Seans sayısı cildin durumuna ve tedavi hedeflerine göre uzman değerlendirmesi ile belirlenir. Yılda 1-2 idame seansı ile sonuçlar desteklenebilir.",
      sonuclar:
        "Cildin kendi yenilenme süreci tetiklendiği için sonuçlar kademeli olarak ortaya çıkar. İlk seanstan sonra ciltte tazelenme ve parlaklık gözlenebilir. Kolajen üretimi 4-6 hafta içinde artış gösterir ve sonuçlar bu süreçte belirginleşmeye başlar. Akne izleri ve leke tedavisinde tam sonuç değerlendirmesi seans serisi tamamlandıktan 2-3 ay sonra yapılır. Sonuçlar kişiden kişiye değişebilir.",
    },
    faqs: [
      {
        question: "Dermapen uygulaması ağrılı mıdır?",
        answer:
          "İşlem öncesi uygulanan topikal anestezik krem sayesinde uygulama genellikle konforlu şekilde gerçekleştirilir. Hassas bölgelerde hafif batma hissi olabilir ancak tolere edilebilir düzeydedir. Ağrı hissi kişiden kişiye değişebilir.",
      },
      {
        question: "Dermapen ile dermaroller arasındaki fark nedir?",
        answer:
          "Dermapen motorlu bir cihazdır ve iğne derinliği, hızı hassas şekilde ayarlanabilir. İğneler dik açıyla giriş-çıkış yapar, bu da daha az travma ve daha kontrollü uygulama sağlar. Dermaroller ise manuel kullanılır ve iğnelerin açısal hareketi nedeniyle daha fazla yüzeysel hasar oluşturabilir.",
      },
      {
        question: "Dermapen sonrası cilt ne zaman normale döner?",
        answer:
          "Kızarıklık genellikle 24-48 saat içinde büyük ölçüde azalır. Hafif soyulma 3-5 gün sürebilir. Cildin tam olarak iyileşmesi genellikle 7-10 gün içinde tamamlanır. Bu süre uygulama derinliğine ve cildin yenilenme hızına göre değişebilir.",
      },
      {
        question: "Dermapen hangi bölgelere uygulanabilir?",
        answer:
          "Dermapen yüz, boyun, dekolte, eller, bacaklar ve saçlı deri dahil olmak üzere vücudun birçok bölgesine uygulanabilir. En sık tercih edilen bölge yüz olmakla birlikte, çatlak izleri için karın ve uyluk bölgelerine de uygulanmaktadır.",
      },
    ],
    relatedBlogSlugs: ["dermapen-nedir-kimler-icin-uygundur"],
    localKeywords: [
      "Isparta Dermapen",
      "Dermapen Isparta",
      "mikro iğneleme Isparta",
      "akne izi tedavisi Isparta",
      "cilt yenileme Isparta",
    ],
  },

  // ───────────────────────────────────────────────
  // 5. Altın İğne
  // ───────────────────────────────────────────────
  {
    slug: "altin-igne",
    title: "Altın İğne (Fraksiyonel RF)",
    shortDescription:
      "Mikro iğneler aracılığıyla deri altına radyofrekans enerjisi ileterek kolajen üretimini uyaran altın iğne uygulaması.",
    heroDescription:
      "Altın iğne (fraksiyonel radyofrekans mikro iğneleme), mikro iğneler aracılığıyla deri altı dokulara kontrollü RF enerjisi ileterek yoğun kolajen stimülasyonu sağlayan ileri düzey bir cilt yenileme uygulamasıdır. Estemita Klinik'te uzman değerlendirmesi ile kişiye özel protokol oluşturulur. Sonuçlar kişiden kişiye değişebilir.",
    metaTitle: "Altın İğne Fraksiyonel RF Isparta | Estemita Klinik",
    metaDescription:
      "Isparta'da altın iğne (fraksiyonel RF) uygulaması. Cilt sıkılaştırma, akne izi, gözenek ve kırışıklık tedavisi. Uzman değerlendirmesi ile Estemita Klinik'te kişiye özel protokol.",
    icon: "Sun",
    sections: {
      nedir:
        "Altın iğne, tıbbi adıyla fraksiyonel radyofrekans mikro iğneleme, cildin altına mikro iğneler aracılığıyla kontrollü radyofrekans (RF) enerjisi ileten ileri düzey bir cilt yenileme teknolojisidir. İğneler cildin belirlenen derinliğine ulaştıktan sonra RF enerjisi bırakılır ve bu enerji deri altı dokuda kontrollü ısı hasarı oluşturarak yoğun kolajen ve elastin üretimini tetikler. Klasik Dermapen'e kıyasla RF enerjisinin eklenmesiyle daha derinlere etki eder ve daha yoğun yenilenme süreci başlatır. İğne uçları altın kaplama olup biyouyumluluk ve hijyen açısından avantaj sağlar.",
      kimlerIcin:
        "Altın iğne uygulaması; orta ile ileri düzey akne izleri, derin kırışıklıklar, cilt gevşekliği, geniş gözenekler, çene ve boyun bölgesinde sarkma, cerrahi izler ve çatlak izleri olan bireyler için uygundur. Dermapen ile yeterli sonuç alınamayan veya daha yoğun bir tedavi ihtiyacı olan durumlarda tercih edilir. 20 yaş üstü bireyler için uygundur. Hamilelik, emzirme döneminde, kalp pili bulunan, aktif enfeksiyonu olan ve keloid yatkınlığı olan bireylerde uygulanmaz.",
      nasilUygulanir:
        "Uygulama öncesinde yüz temizlenir ve topikal anestezik krem uygulanarak 30-40 dakika beklenir. Yeterli uyuşma sağlandıktan sonra altın iğne cihazı, cildin durumuna göre ayarlanan iğne derinliği (0.5mm - 3.5mm) ve RF enerji seviyesi ile uygulama bölgesi üzerinde sistematik şekilde uygulanır. Cihaz, iğneleri cilde batırdıktan sonra belirlenen derinlikte RF enerjisini bırakır ve geri çekilir. Bu işlem tüm uygulama bölgesinde tekrarlanır. İşlem sonrasında sakinleştirici maske ve serum uygulanır. Toplam işlem süresi yaklaşık 45-60 dakikadır.",
      oncesiDikkat:
        "İşlem öncesi 1-2 hafta boyunca retinol, AHA, BHA ve aktif asit içerikli ürünler bırakılmalıdır. 2 hafta boyunca güneşlenme ve solaryumdan kaçınılmalıdır. Kan sulandırıcı ilaç ve takviye (balık yağı, aspirin vb.) kullanılıyorsa doktora danışılmalıdır. İşlem günü cilt temiz ve makyajsız olmalıdır. Herpes geçmişi varsa profilaktik tedavi başlanabilir.",
      sonrasiDikkat:
        "İşlem sonrası 24-72 saat boyunca yoğun kızarıklık, şişlik ve hafif kabuklanma görülebilir. İlk 48 saat makyaj, yoğun egzersiz, yüzme ve sıcak ortamlardan kaçınılmalıdır. 1 hafta boyunca aktif içerikli ürünler kullanılmamalıdır. En az 4 hafta boyunca SPF 50 güneş kremi düzenli uygulanmalıdır. Uzmanınızın önerdiği bakım protokolüne sadık kalınması iyileşme sürecini destekler.",
      seanslar:
        "Akne izleri ve derin problemler için 3-5 seans, genel cilt sıkılaştırma ve yenileme için 2-3 seans önerilir. Seanslar arası 4-6 hafta bekleme süresi gereklidir. Seans sayısı problemin derinliği ve kapsamına göre uzman değerlendirmesi ile belirlenir. Yılda 1 idame seansı ile uzun vadeli sonuçlar desteklenebilir.",
      sonuclar:
        "RF enerjisinin tetiklediği kolajen üretimi işlem sonrası 4-12 hafta içinde kademeli olarak artar. İlk seanstan sonra cilt dokusunda iyileşme hissedilebilir. Sonuçlar seanslar ilerledikçe belirginleşir ve son seanstan 3-6 ay sonrasına kadar iyileşme devam edebilir. Akne izlerinde belirgin düzelme, cilt sıkılaştırmada ise dokunulabilir bir fark hedeflenir. Sonuçlar kişiden kişiye değişebilir.",
    },
    faqs: [
      {
        question: "Altın iğne ile Dermapen arasındaki fark nedir?",
        answer:
          "Her iki yöntem de mikro iğneleme prensibine dayanır. Altın iğne farkı, iğneler cildin altına ulaştığında radyofrekans (RF) enerjisi bırakmasıdır. Bu sayede daha derin dokularda kolajen stimülasyonu sağlanır. Dermapen mekanik mikro hasar ile yenilenme tetiklerken, altın iğne buna ısı enerjisini ekleyerek daha yoğun bir etki hedefler.",
      },
      {
        question: "Altın iğne sonrası iyileşme süresi ne kadardır?",
        answer:
          "Kızarıklık ve şişlik genellikle 2-4 gün içinde büyük ölçüde geriler. Hafif kabuklanma 5-7 gün sürebilir. Sosyal hayata dönüş genellikle 3-5 gün içinde mümkündür. İyileşme süresi uygulama yoğunluğuna ve kişinin cilt yapısına göre değişebilir.",
      },
      {
        question: "Altın iğne uygulaması hangi bölgelere yapılabilir?",
        answer:
          "En sık yüz, boyun ve dekolte bölgesine uygulanır. Bunun yanı sıra el üstü, karın ve uyluk bölgelerindeki çatlak izleri ve cilt gevşekliği için de tercih edilebilir. Uygulama bölgesi uzman değerlendirmesi ile belirlenir.",
      },
      {
        question: "Altın iğne hangi mevsimde uygulanmalıdır?",
        answer:
          "Güneş etkisinin daha az olduğu sonbahar ve kış ayları tercih edilebilir, ancak yıl boyunca uygulanabilir. Önemli olan uygulama öncesi ve sonrası güneşten korunma protokolüne dikkat edilmesidir.",
      },
    ],
    relatedBlogSlugs: ["altin-igne-ve-cilt-yenileme"],
    localKeywords: [
      "Isparta altın iğne",
      "altın iğne Isparta",
      "fraksiyonel RF Isparta",
      "cilt sıkılaştırma Isparta",
      "akne izi tedavisi altın iğne Isparta",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return services.find((s) => s.slug === slug);
}
