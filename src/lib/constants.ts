export const SITE_NAME = "minimelts";
export const SITE_DESCRIPTION =
  "Mutluluk avucunun içinde! Yeni nesil ferahlık anlayışıyla hazırlanan minimelts, rengarenk tatlarıyla her tanesinde bir mutluluk sunuyor.";

// GitHub Pages alt dizininde yayınlanıyor (https://istedinoldu.github.io/mnmlts/)
// Görsel yolları imagePath ile basePath'e göre düzeltilir (src/lib/basePath.ts).
import { imagePath } from "@/lib/basePath";

export const CONTACT = {
  company: "minimelts Gıda",
  phone1: "(0 312) 473 22 92",
  phone2: "0 542 325 56 42",
  email: "info@minimelts.com.tr",
  address: "Ümit Mahallesi 2483. Caddesi, Ümit, Ümitköy - Alacaatlı Köyü Yolu no:59, 06810 Çankaya/Ankara",
};

export const SOCIAL = {
  facebook: "https://facebook.com/minimelts",
  twitter: "https://twitter.com/minimelts",
  youtube: "https://youtube.com/minimelts",
  instagram: "https://www.instagram.com/minimelts_turkiye/",
  whatsapp: "https://wa.me/905423255642",
};

export const NAV_LINKS = [
  { name: "Anasayfa", href: "/" },
  { name: "Ürünler", href: "/urunler" },
  { name: "Hikayemiz", href: "/hikayemiz" },
  { name: "Dünyada / Bayilik", href: "/bayilik" },
  { name: "İletişim", href: "/iletisim" },
];

export const FLAVORS = [
  {
    id: "cikolata",
    name: "Çikolata",
    image: imagePath("/images/flavors/cikolata.jpg"),
    color: "bg-brown-600",
    description: "Klasik lezzetin yoğun hali, her boncukta gerçek kakao aroması.",
  },
  {
    id: "vanilya",
    name: "Vanilya",
    image: imagePath("/images/flavors/vanilya.jpg"),
    color: "bg-yellow-100",
    description: "Yumuşaçık ve kremalı vanilya tatlısının ferah hali.",
  },
  {
    id: "cilek",
    name: "Çilek",
    image: imagePath("/images/flavors/cilek.jpg"),
    color: "bg-red-500",
    description: "Taze çileğin tatlı ve ekşi dengelemesiyle canlı bir tat.",
  },
  {
    id: "mango",
    name: "Mango",
    image: imagePath("/images/flavors/mango.jpg"),
    color: "bg-orange-400",
    description: "Egzotik mango tadının keyfini her kaşıkta yaşayın.",
  },
  {
    id: "muzlu-split",
    name: "Muzlu Split",
    image: imagePath("/images/flavors/muz-karisim.jpg"),
    color: "bg-yellow-300",
    description: "Muzun kremalı yapısı ile uyuşan bir tat deneyimi.",
  },
  {
    id: "bubble-sakiz",
    name: "Bubble Sakız",
    image: imagePath("/images/flavors/bubble-sakizli.jpg"),
    color: "bg-pink-400",
    description: "Çocukluk anılarını canlılatan sakız tadında ferahlık.",
  },
  {
    id: "yaban-mersini",
    name: "Yaban Mersini",
    image: imagePath("/images/flavors/yabanmersini.jpg"),
    color: "bg-brand-melts-600",
    description: "Dağ meyvelerinin lezzetini derinlemesine hissedin.",
  },
  {
    id: "pamuk-sekeri",
    name: "Pamuk Şekeri",
    image: imagePath("/images/flavors/pamukseker.jpg"),
    color: "bg-pink-200",
    description: "Peyzajınızı pembe bir bulut gibi kaplayan tatlı bir heyecan.",
  },
  {
    id: "limon-lime",
    name: "Limonlu Lime",
    image: imagePath("/images/flavors/limon-lime.jpg"),
    color: "bg-lime-400",
    description: "Limon ve lime'nin ferah birleşimiyle soluk alan bir tat.",
  },
  {
    id: "kurabiye-kremali",
    name: "Kurabiye Kremalı",
    image: imagePath("/images/flavors/kurabiye-krema.jpg"),
    color: "bg-orange-200",
    description: "Kurabiye parçasının kıyısıyla zenginleştirilmiş kremalı tat.",
  },
  {
    id: "nane-cikolata",
    name: "Nane & Çikolata",
    image: imagePath("/images/flavors/cikolata-nane.jpg"),
    color: "bg-emerald-400",
    description: "Nene'nin ferahlığı ile çikolatanın yoğunluğu buluştu.",
  },
];

export const SERVINGS = [
  {
    id: "bardak",
    name: "Bardak",
    weight: "60 g",
    image: imagePath("/images/servings/minimelts_buyuk.png"),
    description: "Tek kişilik keyif için ideal boyut.",
  },
  {
    id: "sapka-bardak",
    name: "Şapka Bardak",
    weight: "80 g",
    image: imagePath("/images/servings/minimelts_sapka.png"),
    description: "Şapka şeklinde eğlenceli sunum, 80 g keyif.",
  },
  {
    id: "kasikli-paket",
    name: "Kaşıkla Kapatılmış Paket",
    weight: "70 g",
    image: imagePath("/images/servings/minimelts_kas_kap_urun.png"),
    description: "Taşınabilir ve pratik paketleme, her yerde tüketilebilir.",
  },
  {
    id: "buyuk",
    name: "minimelts büyük",
    weight: "72 g",
    image: imagePath("/images/servings/mimimelts-buyuk.webp"),
    description: "Standart boncuklardan 50 kat daha büyük, büyüleyici tat deneyimi.",
  },
];

export const STORY_SECTIONS = [
  {
    title: "Her Boncukta Yeni Bir Deneyim",
    content:
      "Dondurmayı alışılmış kalıpların dışına çıkaran bir fikirle yola çıktık. Klasik külah ve kalıp dondurmaların ötesinde; eğlenceli, paylaşılabilir, canlı ve her kaşıkta sürpriz sunan bir tat deneyimi yaratmak istedik.",
  },
  {
    title: "Bilimle Buluşan Lezzet: Kriyojenik Dokunuş",
    content:
      "minimelts'i benzersiz kılan şey yalnızca görüntüsü değil, arkasındaki üretim anlayışıdır. Sıvı nitrojen kullanılarak gerçekleştirilen kriyojenik dondurma teknolojisi sayesinde dondurma karışımı çok düşük sıcaklıklarda hızla dondurulur. Bu özel süreç: dondurmaya kendine özgü minik boncuk formunu kazandırır, yoğun aroma ve doğal renklerin canlılığını korumasını sağlar, her lokmada ferahlatıcı ve keyifli bir doku sunar.",
    benefits: [
      "Kendine özgü minik boncuk formu",
      "Yoğun aroma ve doğal renklerin canlılığı",
      "Ferahlatıcı ve keyifli doku",
    ],
  },
  {
    title: "Rengarenk Tatlar, Her An Yanınızda",
    content:
      "İster alışveriş merkezinde keyifli bir mola verin, ister sinema öncesinde tatlı bir heyecan arayın, ister arkadaşlarınızla açık havada vakit geçirin; minimelts her anın enerjisine eşlik eder. Farklı damak zevklerine hitap eden çeşitlerimizle her yaşta mutluluk paylaşan bir lezzet dünyası sunuyoruz.",
  },
  {
    title: "Global Miras, Yerel Heyecan",
    content:
      "Dünyanın pek çok noktasında milyonlarca kişinin severek tükettiği bu yenilikçi dondurma anlayışını Türkiye'de de dondurma severlerle buluşturan gurur yaşıyoruz. Kalite standartlarımızdan ödün vermeden; ürün çeşitliliğimizi, sunumlarımızı ve erişilebilirliğimizi sürekli geliştirmeye devam ediyoruz.",
  },
];

export const BAYILIK_CONTENT = {
  title: "Dünyada / Franchise Bayilik",
  intro:
    "Müşterileriniz için harika ve benzersiz bir ürünümüz var. minimelts, doğal içeriği, lezzetli tadı, benzersiz formu (topları) ve birçok servis şekli, onu yüksek satış potansiyeline sahip, yüksek kaliteli, sağlıklı bir ürün haline getiriyor.",
  seasonal:
    "minimelts'in keyfini yalnızca yaz mevsiminde değil, tüm yıl boyunca çıkarabilirsiniz: İster bir dağ yolu, ister sahil veya gezinti yolu, çocuklar için bir oyun merkezi, bir hayvanat bahçesi, bir eğlence parkı veya bir perakende mağazası olsun.",
  stats: [
    { label: "50", text: "ülkede bulunabilir" },
    { label: "25+", text: "yıl deneyim" },
  ],
  global:
    "Marka gerçekten küreseldir. minimelts dünya çapında 50 ülkede bulunabilir: Avrupa, Orta Doğu, Asya, Avustralya ve Amerika. Bu nedenle uluslararası pazarlarda satış zincirini geliştirme konusunda geniş bir deneyime sahibiz. 25 yılı aşkın deneyimimiz sayesinde, iyi düşünülmüş, çeşitli seçeneklere sahip bir iş modeli oluşturduk. Tedarik ağımız tüm Avrupa’da faaliyet göstermemizi sağlar.",
  advantages: [
    "Güçlü ve güvenilir iş ortağı",
    "Kanıtlanmış iş modeli",
    "İyi gelişmiş tedarik tabanı",
    "Pek çok pazarda kazanılan deneyime dayanan gelişmiş bilgi birikimi",
  ],
  models:
    "Çeşitli operasyonel modeller (ortaklık, franchise, perakende zincirleri ve büyük eğlence parklarındaki stantlar, telefonla satışlar, yalnızca tıklamalar, otomatlar).",
  supportTitle: "Başarılı olmanızı istiyoruz",
  supportIntro:
    "Birçok satış ortağımız zaten bize güvendi ancak biz elimizdekilerle yetinmiyoruz. minimelts’in Avrupa’nın her yerinde daha da popüler olmasını istiyoruz. Bu nedenle zinciri sürekli geliştiriyor, yeni pazarlar için ana franchise sahipleri ve mevcut lokasyonlarımızda yeni distribütörler arıyoruz. Ve işinizi başlatmak için ihtiyacınız olan her şeye sahibiz: ekipman, malzeme, mükemmel büyüme ortamı ve çok daha fazlası.",
  support: [
    "Daha kolay başlangıç",
    "Tam donanımlı satış noktaları ve aksesuarlar",
    "Lojistik ve ekipman alanında kullanıma hazır çözümler",
    "Kapsamlı pazarlama desteği (görsel kimlik, tanıtım ve teşhir malzemeleri)",
    "Deneyimli iş ortağının bilgi birikimi ve desteği",
    "Dünyanın her yerinden ortaklarla deneyimlerin paylaşıldığı yıllık toplantılar",
  ],
};