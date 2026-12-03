import { sources, type Source } from "./services";

export interface Guide {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  day: string;
  service: string;
  sections: { heading: string; text: string }[];
  checklist: string[];
  source: Source;
}

export const blogPosts: Guide[] = [
  {
    slug: "isparta-cilt-bakimi-rehberi",
    title: "İlk cilt bakımına giderken yanınıza ne almalı?",
    category: "Cilt bakımı",
    day: "2026-05-15",
    service: "cilt-bakimi",
    excerpt:
      "Kullandığınız ürünlerin kısa bir listesi, bakım görüşmesini somutlaştırır. Isparta’daki ilk ziyaretinizden önce rutininizi ve sormak istediklerinizi bir araya getirin.",
    sections: [
      {
        heading: "Banyonuzdaki ürünlerden başlayın",
        text: "Sabah ve akşam kullandığınız ürünleri gerçek kullanım sırasıyla not edin. Dilerseniz ambalajlarının fotoğrafını çekip görüşmede gösterin. Örneğin bir temizleyiciden sonra yanaklarınızda gerginlik hissediyorsanız, ne zaman fark ettiğinizi anlatmanız yalnızca “hassas cildim var” demekten daha fazla bilgi verir.",
      },
      {
        heading: "Görüşme için bir öncelik seçin",
        text: "Sizin için en önemli konuyu öne alın. Bakımın kapsamını anlamak mı, ürün rutininizi konuşmak mı, yoksa belirli bir etkinlikten önce zamanlama yapmak mı istiyorsunuz? Tarihe bağlı bir beklentiniz varsa bunu randevuyu planlarken belirtin.",
      },
      {
        heading: "Randevudan neyle ayrılacağınızı bilin",
        text: "Hangi adımların uygulandığını, kullanılan ürünleri ve eve döndükten sonra nelere dikkat edeceğinizi sorun. Ciltte süren ya da yeni gelişen bir şikâyetiniz varsa bakım seçimi öncesinde dermatoloji değerlendirmesi isteyin. Amerikan Dermatoloji Akademisinin alttaki kaynağı günlük yüz temizliği hakkında genel bilgi verir.",
      },
    ],
    checklist: [
      "Kullandığım ürünlerin adları veya fotoğrafları hazır mı?",
      "Bakımın içeriğini ve toplam ücretini sordum mu?",
      "İlk ziyaretin katını, dairesini ve saatini teyit ettim mi?",
    ],
    source: sources.skin,
  },
  {
    slug: "lazer-epilasyon-oncesi-dikkat-edilmesi-gerekenler",
    title: "İlk lazer epilasyon görüşmesinde ne sormalı?",
    category: "Epilasyon",
    day: "2026-05-18",
    service: "lazer-epilasyon",
    excerpt:
      "İlk görüşmede bölge kapsamını, hazırlık talimatını ve takip planını netleştirin. Tek bölge ve paket seçeneklerini aynı bilgiler üzerinden karşılaştırabilirsiniz.",
    sections: [
      {
        heading: "“Tüm vücut” ifadesinin kapsamını sorun",
        text: "Birden fazla bölgeyle ilgileniyorsanız hangilerinin teklifin içinde olduğunu ayrı ayrı öğrenin. Örneğin yüz veya belirli bir küçük alan ayrıca değerlendiriliyor olabilir. Görüşme ücreti, seans bedeli ve varsa paket koşullarını birlikte sorun.",
      },
      {
        heading: "Hazırlığı kendi durumunuza göre öğrenin",
        text: "Daha önce aynı bölgede yaptırdığınız uygulamaları, son güneşlenme zamanınızı ve kullandığınız ürünleri görüşmede paylaşın. Hazırlık talimatı kişiye ve planlanan uygulamaya göre değişebilir. İlaçlarla ilgili değişiklikleri kendi hekiminizle değerlendirin.",
      },
      {
        heading: "Sonraki randevuyu nasıl planlayacağınızı öğrenin",
        text: "Bir sonraki seansın hangi değerlendirmeye göre belirleneceğini, programınız değişirse nasıl erteleyeceğinizi ve uygulama sonrasında hangi durumda sağlık desteği almanız gerektiğini sorun. Amerikan Dermatoloji Akademisinin soru-cevap kaynağı, sonuçların ve olası etkilerin neden kişiden kişiye değişebildiğini açıklar.",
      },
    ],
    checklist: [
      "Dahil olan bölgeler yazılı mı?",
      "Hazırlık ve sonrasındaki bakım talimatını kim verecek?",
      "Tarih değişikliği ve ödeme koşulları açık mı?",
    ],
    source: sources.laser,
  },
  {
    slug: "dermapen-nedir-kimler-icin-uygundur",
    title: "Dermapen nedir, uygunluk nasıl değerlendirilir?",
    category: "Mikro iğneleme",
    day: "2026-05-20",
    service: "dermapen",
    excerpt:
      "Dermapen adıyla bilinen mikro iğnelemede karar, cildin durumu ve kişisel riskler değerlendirilerek verilir. Görüşmede cihaz, uygulayıcı ve sonrasındaki takip hakkında bilgi isteyin.",
    sections: [
      {
        heading: "Mikro iğnelemenin kapsamı",
        text: "Mikro iğneleme, ince iğnelerin cilde temas ettiği bir işlem grubudur. Aynı isimle anılan cihazlar farklı amaçlarla kullanılabilir. Size önerilen cihazın adını, hangi alan için düşünüldüğünü ve beklentinize nasıl karşılık verdiğini öğrenin.",
      },
      {
        heading: "Uygunluğu kim değerlendirecek?",
        text: "FDA, işlemi uygulayacak sağlık profesyonelinin eğitimini ve deneyimini sormayı önerir. Önceki işlemleriniz, kullandığınız ilaçlar ve ciltle ilgili şikâyetleriniz kişisel değerlendirmede ele alınabilir. Bu bilgileri halka açık bir yorumda paylaşmak yerine yetkin kişiyle doğrudan görüşebilirsiniz.",
      },
      {
        heading: "Takip planını işlem öncesinde konuşun",
        text: "Yeni bir iğne başlığı kullanılıp kullanılmadığını, beklenebilecek tepkileri ve ne zaman sağlık kuruluşuna başvurmanız gerektiğini sorun. Eve döndükten sonra ulaşacağınız kişiyi ve iletişim kanalını önceden öğrenmeniz, bakım talimatlarını yeniden sormayı kolaylaştırır.",
      },
    ],
    checklist: [
      "Uygulayıcının adı ve mesleki unvanı açık mı?",
      "Cihaz ve başlık hakkında sorularımı yanıtladı mı?",
      "Takip görüşmesini kimin yapacağını biliyor muyum?",
    ],
    source: sources.micro,
  },
  {
    slug: "altin-igne-ve-cilt-yenileme",
    title: "Altın iğne ve Dermapen arasındaki fark nedir?",
    category: "Radyofrekans",
    day: "2026-05-22",
    service: "altin-igne",
    excerpt:
      "Klasik mikro iğnelemede ince iğneler kullanılır. Altın iğne adıyla anılan RF mikro iğnelemede buna radyofrekans enerjisi eklenir. Bu fark, risk değerlendirmesini de değiştirir.",
    sections: [
      {
        heading: "İki yöntemi adıyla ayırt edin",
        text: "Bir görüşmede “iğneli uygulama” ifadesini duymak, hangi yöntemin önerildiğini bilmek için yeterli değildir. Cihazın marka ve modelini, radyofrekans kullanılıp kullanılmadığını ve uygulamanın amacını sorun. Böylece araştırdığınız yöntemle size önerilen yöntemi eşleştirebilirsiniz.",
      },
      {
        heading: "Riskleri açıkça konuşun",
        text: "FDA, radyofrekanslı mikro iğnelemenin bazı kullanımlarından sonra yanık, iz ve sinir hasarı gibi ciddi komplikasyon bildirimleri olduğunu duyurdu. Yetkin bir sağlık profesyonelinden bu risklerin sizin durumunuzda nasıl ele alınacağını, alternatifleri ve takibin nasıl yapılacağını açıklamasını isteyin.",
      },
      {
        heading: "Karar vermeden önce",
        text: "Ücret veya seans sayısından önce kim tarafından, nerede ve hangi gerekçeyle işlem önerildiğini netleştirin. Görüşmeden sonra size açıklanan bilgileri değerlendirmek için zaman ayırabilirsiniz. Alttaki güvenlik duyurusunda cihazın nasıl çalıştığını ve bildirimlerin kapsamını okuyabilirsiniz.",
      },
    ],
    checklist: [
      "Önerilen cihaz radyofrekans kullanıyor mu?",
      "Alternatifler ve riskler açıklandı mı?",
      "Uygulama sonrasında kime ulaşacağım?",
    ],
    source: sources.radio,
  },
  {
    slug: "bodyfx-bolgesel-incelme-hakkinda-bilmeniz-gerekenler",
    title: "BodyFX görüşmesinden önce beklentinizi nasıl tarif edersiniz?",
    category: "Vücut bakımı",
    day: "2026-05-25",
    service: "bodyfx",
    excerpt:
      "Bölgesel vücut şekillendirmede görüşme, ilgilendiğiniz alanın görünümüne odaklanır. Beklentiyi, önerilen kapsamı ve değişimin nasıl izleneceğini baştan konuşun.",
    sections: [
      {
        heading: "Görünüm hedefini tarif edin",
        text: "İlgilendiğiniz bölgeyi ve neyi değerlendirmek istediğinizi kendi sözcüklerinizle anlatın. Örneğin “bu bölgenin görünümüyle ilgili hangi seçenekleri konuşabiliriz?” diye sorabilirsiniz. FDA, cerrahi dışı vücut şekillendirme yöntemlerini kilo verme tedavilerinden ayrı değerlendirir.",
      },
      {
        heading: "Teklifte hangi alanlar var?",
        text: "Planlanan alanı, bir randevuya ayrılacak zamanı ve önerinin hangi gerekçeyle yapıldığını sorun. Toplam ücret görüşülüyorsa ek kontrolleri ve tarihlerde değişiklik olması halinde uygulanacak koşulları da öğrenin. Aynı bölgede daha önce işlem yaptırdıysanız bunu değerlendirmede paylaşın.",
      },
      {
        heading: "Değişim nasıl izlenecek?",
        text: "Görüşmeyi yürüten kişiye hangi ölçütün izleneceğini ve tekrar değerlendirmenin ne zaman yapılacağını sorun. Ölçüm veya fotoğraf öneriliyorsa amacını, nerede tutulacağını ve erişimi kimin sağlayacağını öğrenin. Bölgesel uygulamaların olası etkileri ve riskleri hakkında aşağıdaki genel kaynağa başvurabilirsiniz.",
      },
    ],
    checklist: [
      "Hedeflediğim alan belli mi?",
      "Önerilen program ve maliyetin kapsamını öğrendim mi?",
      "Takibi kimin, hangi ölçütle yapacağını sordum mu?",
    ],
    source: sources.body,
  },
];

export const getBlogBySlug = (slug: string) =>
  blogPosts.find((post) => post.slug === slug);
