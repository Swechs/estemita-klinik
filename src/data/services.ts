export type Source = { name: string; url: string };
export type Question = { question: string; answer: string };
export type Category = "Cilt" | "Epilasyon" | "Vücut";

export interface Service {
  slug: string;
  title: string;
  category: Category;
  short: string;
  summary: string;
  factTitle: string;
  facts: [string, string][];
  questions: Question[];
  guide: string;
  image?: "care" | "laser";
  art: string;
  source: Source;
}

export const sources = {
  skin: {
    name: "American Academy of Dermatology · Yüz temizliği",
    url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
  },
  laser: {
    name: "American Academy of Dermatology · Lazer epilasyon",
    url: "https://www.aad.org/public/cosmetic/hair-removal/laser-hair-removal-faqs",
  },
  micro: {
    name: "FDA · Mikro iğneleme cihazları",
    url: "https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/microneedling-devices",
  },
  radio: {
    name: "FDA · Radyofrekanslı mikro iğneleme hakkında güvenlik bilgisi",
    url: "https://www.fda.gov/medical-devices/safety-communications/potential-risks-certain-uses-radiofrequency-rf-microneedling-fda-safety-communication",
  },
  body: {
    name: "FDA · Cerrahi dışı vücut şekillendirme yöntemleri",
    url: "https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/non-invasive-body-contouring-technologies",
  },
} satisfies Record<string, Source>;

export const services: Service[] = [
  {
    slug: "cilt-bakimi",
    title: "Cilt bakımı",
    category: "Cilt",
    art: "care",
    image: "care",
    short: "Temizlik ve nem bakımı için cildinizin ihtiyaçlarından yola çıkın.",
    summary:
      "Profesyonel cilt bakımında temizleme ve nemlendirme adımları, cildinizin verdiği tepkiler ve kullandığınız ürünler konuşularak seçilir. Isparta’daki ilk görüşmede bakımın içeriğini, süresini ve ücretini birlikte netleştirebilirsiniz.",
    factTitle: "Bakımın içeriğini nasıl seçeriz?",
    facts: [
      [
        "Günlük rutininiz",
        "Her gün kullandığınız temizleyiciyi ve nemlendiriciyi not edin. Daha önce rahatsızlık veren bir ürün olduysa adını görüşmede paylaşın.",
      ],
      [
        "Bakım adımları",
        "Hangi ürünlerin ve başlıkların kullanılacağını, seçilen adımların amacını sorun. Beklediğiniz bakım ile önerilen seansın kapsamını karşılaştırın.",
      ],
      [
        "Eve dönüş",
        "Görüşmeden ayrılmadan önce, aynı akşam alıştığınız ürünlerden hangilerini kullanabileceğinizi ve sonraki bakım için kime ulaşacağınızı öğrenin.",
      ],
    ],
    questions: [
      {
        question: "İlk görüşmeye ne getirebilirim?",
        answer:
          "Kullandığınız ürünlerin adları veya ambalaj fotoğrafları, rutininizi anlatmayı kolaylaştırır. Merkeze gelirken bunları yanınızda bulundurabilirsiniz.",
      },
      {
        question: "Bakımın süresi ve ücreti neye göre belirlenir?",
        answer:
          "Seçilen uygulama adımları ve varsa ek bakım kalemleri görüşmede belirlenir. Randevuyu kesinleştirmeden önce toplam süreyi ve ücreti sorun.",
      },
    ],
    guide: "isparta-cilt-bakimi-rehberi",
    source: sources.skin,
  },
  {
    slug: "lazer-epilasyon",
    title: "Lazer epilasyon",
    category: "Epilasyon",
    art: "laser",
    image: "laser",
    short: "Bölge seçimi, seans planı ve ilk randevu için hazırlık.",
    summary:
      "Lazer epilasyon, istenmeyen tüylerin azaltılmasına yönelik ışık temelli bir uygulamadır. Bölge, cilt tonu, kıl yapısı ve önceki uygulamalar planı etkiler. Estemita’da bilgi isterken tek bölge veya birden fazla bölgeyle ilgilendiğinizi belirtebilirsiniz.",
    factTitle: "İlk seansı planlarken",
    facts: [
      [
        "Bölgeyi netleştirin",
        "İlgilendiğiniz bölgeleri ayrı ayrı belirtin. Bir paket konuşuluyorsa hangi bölgeleri ve kaç randevuyu kapsadığını yazılı olarak sorun.",
      ],
      [
        "Kişisel hazırlık",
        "Yakın tarihli güneşlenme, kullandığınız ürünler ve ilaçlar değerlendirmeyi etkileyebilir. Hazırlık talimatını işlemi değerlendiren yetkin kişiden alın.",
      ],
      [
        "Takip ve ücret",
        "Seans aralığı ve beklenen değişim kişiye göre belirlenir. Tek randevu, paket, erteleme ve kontrol görüşmesinin koşullarını birlikte değerlendirin.",
      ],
    ],
    questions: [
      {
        question: "Tüm vücut paketinde hangi bölgeler var?",
        answer:
          "Paket kapsamı dönem ve plana göre değişebilir. İlgilendiğiniz bölgeleri yazıp dahil olanları ve toplam ücreti merkezden teyit edebilirsiniz.",
      },
      {
        question: "Seans sayısı baştan kesinleşir mi?",
        answer:
          "Yanıt, bölge ve kıl özelliklerine göre değişir. İlk görüşmede tahmini planı, seans aralıklarını ve planın hangi aşamada gözden geçirileceğini sorun.",
      },
    ],
    guide: "lazer-epilasyon-oncesi-dikkat-edilmesi-gerekenler",
    source: sources.laser,
  },
  {
    slug: "bodyfx",
    title: "BodyFX",
    category: "Vücut",
    art: "body",
    short: "Bölgesel vücut bakımı için kapsamı ve beklentileri konuşun.",
    summary:
      "BodyFX, Estemita’nın hizmet listesinde bölgesel vücut şekillendirme başlığı altında yer alır. Görüşmenin odağı, belirli bir bölgenin görünümü ve kişisel beklentinizdir. Uygulanabilecek alanı ve önerilen planı merkezden öğrenebilirsiniz.",
    factTitle: "Bölgesel bakım görüşmesi",
    facts: [
      [
        "Hedef bölge",
        "Görünümü hakkında konuşmak istediğiniz alanı tarif edin. Aynı uygulama adının her bölge için aynı planı ifade ettiğini varsaymadan kapsamı sorun.",
      ],
      [
        "Beklentiniz",
        "Vücut şekillendirme uygulamalarının amacı kilo kaybı sağlamak değildir. Görüşmede görünüm değişikliğinin nasıl izleneceğini ve sonuçların hangi koşullarda değişebileceğini konuşun.",
      ],
      [
        "Günlük planınız",
        "Randevu süresi, tekrar ziyaret gereksinimi ve sonrasındaki günlük aktiviteyi size özel değerlendirmeyle netleştirin.",
      ],
    ],
    questions: [
      {
        question: "BodyFX görüşmesinde hangi konuya odaklanılır?",
        answer:
          "İlgilendiğiniz uygulama alanı, beklentiniz ve o bölge için değerlendirilen seçenekler konuşulur. Kullanılan cihaz ve önerilen plan hakkında ayrıntı isteyebilirsiniz.",
      },
      {
        question: "Belirli bir santimetre değişimi söylenebilir mi?",
        answer:
          "Bölgesel değişim kişiye göre farklılık gösterir. Başlangıçta hangi ölçütün kullanılacağını ve sonraki değerlendirmeyi kimin yapacağını sorabilirsiniz.",
      },
    ],
    guide: "bodyfx-bolgesel-incelme-hakkinda-bilmeniz-gerekenler",
    source: sources.body,
  },
  {
    slug: "dermapen",
    title: "Dermapen",
    category: "Cilt",
    art: "micro",
    short: "Mikro iğneleme hakkında bilgi ve uygulayıcıya sorulacak sorular.",
    summary:
      "Dermapen adıyla anılan mikro iğneleme, ince iğnelerle cilde müdahale edilen bir yöntemdir. Karar vermeden önce bir sağlık profesyoneliyle uygunluğu, olası riskleri, uygulayıcının eğitimini ve takip planını görüşün.",
    factTitle: "Değerlendirmede konuşulacaklar",
    facts: [
      [
        "Uygunluk",
        "Görünümünü değiştirmek istediğiniz alanı ve beklentinizi tarif edin. Sağlık durumunuzun işleme uygunluğunu değerlendirmesini yetkin sağlık profesyonelinden isteyin.",
      ],
      [
        "Uygulayıcı ve cihaz",
        "Kullanılacak cihazı, başlığın tek kullanımlık olup olmadığını ve uygulayıcının bu işlemdeki eğitimini sorun.",
      ],
      [
        "Sonraki günler",
        "Beklenen tepkilerin süresini, günlük rutine dönüşü ve endişe verici bir belirti yaşarsanız kiminle görüşeceğinizi önceden öğrenin.",
      ],
    ],
    questions: [
      {
        question: "Dermapen ile altın iğne arasında ne fark var?",
        answer:
          "Klasik mikro iğneleme iğnelerin mekanik etkisine dayanır. Altın iğne olarak bilinen RF mikro iğnelemede buna radyofrekans enerjisi eklenir. Her yöntemin ayrı bir risk ve uygunluk değerlendirmesi vardır.",
      },
      {
        question: "İlk görüşmede uygulama kararı vermem gerekiyor mu?",
        answer:
          "Önce uygulayıcı, alternatifler, riskler ve takip hakkında bilgi isteyebilirsiniz. Kararınızı bu bilgileri değerlendirdikten sonra verebilirsiniz.",
      },
    ],
    guide: "dermapen-nedir-kimler-icin-uygundur",
    source: sources.micro,
  },
  {
    slug: "altin-igne",
    title: "Altın iğne",
    category: "Cilt",
    art: "rf",
    short: "Radyofrekanslı mikro iğnelemeye dair yöntem ve güvenlik bilgisi.",
    summary:
      "Altın iğne olarak bilinen RF mikro iğneleme, ince iğneler aracılığıyla dokuya radyofrekans enerjisi iletir. FDA bazı kullanımlarda ciddi komplikasyonlar bildirildiğini belirtir. Uygunluğu ve olası riskleri yetkin bir sağlık profesyoneli değerlendirmelidir.",
    factTitle: "Karar öncesi üç konu",
    facts: [
      [
        "Yöntemin adı",
        "Cihazın adını, önerilen yöntemi ve hangi amaçla değerlendirildiğini sorun. Radyofrekanslı ve klasik mikro iğneleme farklı yöntemlerdir.",
      ],
      [
        "Riskler ve alternatifler",
        "Yanık ve iz kalması gibi olası etkileri, sizin için alternatifleri ve işlemi erteleme seçeneğini değerlendiren kişiyle konuşun.",
      ],
      [
        "Takip iletişimi",
        "Kontrolü kimin yapacağını, takip için hangi numaradan ulaşabileceğinizi ve hangi durumda tıbbi yardım almanız gerektiğini önceden öğrenin.",
      ],
    ],
    questions: [
      {
        question: "Altın iğne randevusundan önce kiminle görüşmeliyim?",
        answer:
          "Yöntem ve cihaz konusunda eğitimli, yetkili bir sağlık profesyoneliyle görüşün. Merkezden uygulayıcının unvanı, takip düzeni ve değerlendirme koşulları hakkında bilgi isteyebilirsiniz.",
      },
      {
        question: "Olası etkiler hakkında nereden bilgi alabilirim?",
        answer:
          "Aşağıdaki FDA güvenlik duyurusu genel bilgi sağlar. Kişisel riskler ve uygunluk, sağlık profesyoneliyle yapılacak değerlendirmede ele alınır.",
      },
    ],
    guide: "altin-igne-ve-cilt-yenileme",
    source: sources.radio,
  },
];

export const getServiceBySlug = (slug: string) =>
  services.find((service) => service.slug === slug);
