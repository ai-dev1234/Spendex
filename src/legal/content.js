// Texts of the legal and support pages. Keep them in step with what the app really does.
export const ISSUES_URL = 'https://github.com/ai-dev1234/Spendex/issues'
export const APPLE_SUBSCRIPTIONS_URL = 'https://support.apple.com/118428'
export const APPLE_REFUND_URL = 'https://reportaproblem.apple.com'
export const APPLE_EULA_URL = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/'
export const MS_PRIVACY_URL = 'https://learn.microsoft.com/azure/ai-foundry/responsible-ai/openai/data-privacy'
export const REVENUECAT_URL = 'https://www.revenuecat.com/privacy'
export const VERCEL_URL = 'https://vercel.com/legal/privacy-policy'

const link = (text, href) => ({ text, href })

export const privacy = {
  en: {
    title: 'Privacy Policy',
    updated: 'Last updated: December 17, 2026',
    intro: 'Finance (previously called Spendex) is a personal finance app for iPhone and iPad. You do not create an account, and the app does not connect to your bank. Your records stay on your device unless you use an AI feature or share a file yourself.',
    sections: [
      { title: 'What stays on your device', body: [
        'Your transactions, accounts, budgets, recurring payments, categories, notes and the name you enter in the app are stored on your device. We do not have a copy and cannot see them.',
        ['Receipt scanning reads the text of the receipt on your device. The photo is not sent to us.',
         'Face ID and Touch ID are handled by iOS. The app only learns whether the check succeeded.',
         'Reminders are scheduled on your device.',
         'The app keeps up to five recent backups in its own storage on your device.'],
        'If you back up your iPhone or iPad with iCloud or a computer, Apple may include the app’s data in that backup. Your Apple settings control this.',
      ]},
      { title: 'What is sent when you use AI', body: [
        'Smart analysis and the chat helper are optional. Before the first use the app explains what will be sent and asks for your permission. Without it, nothing is sent.',
        'If you allow it, the following is sent to prepare the answer:',
        ['your total balance and the number of transactions',
         'income and expense totals for the selected period, and in chat also for this month and last month',
         'category names and the total for each category',
         'in chat, your question and the latest messages of the conversation'],
        'Single transactions, notes, account names and receipt photos are not sent. Anything you type into the chat yourself is sent, so please leave out details you do not want to share.',
        'The request passes through our server, hosted by Vercel, to the Azure OpenAI service of Microsoft, which writes the answer. Our server does not save the content. Vercel may process technical data such as the IP address and time of the request. Microsoft may keep content for a limited time to detect abuse, according to its own terms. Microsoft states that it does not use this content to train AI models.',
        'You can withdraw your permission at any time in the app: More > Security > Data sharing with AI.',
      ]},
      { title: 'Purchases', body: [
        'Apple takes the payment. We never see your card or bank details. RevenueCat checks for us whether Premium is active. It processes a random app user ID, your purchase history for the app, and technical data such as the device type, system version and country.',
      ]},
      { title: 'What we do not do', body: [
        ['We do not sell your data.',
         'We do not show ads.',
         'We do not track you across other apps or websites.',
         'The app contains no advertising or analytics SDK. RevenueCat is used only for purchases.'],
      ]},
      { title: 'Files you share', body: [
        'When you export a CSV or PDF report, or share a backup, the file goes where you send it. These files contain your financial records, so share them with care.',
      ]},
      { title: 'Deleting your data', body: [
        'More > Data & backups > Clear All Data removes your transactions, accounts, budgets and recurring payments. Backups stay so that you can undo a mistake. Deleting the app removes everything the app stored on the device, including its backups. Files you shared and device backups made by Apple are not affected.',
        'Deleting the app does not cancel a subscription. You can do that in your Apple account settings.',
      ]},
      { title: 'Your rights', body: [
        'Depending on where you live, for example under the GDPR or the Turkish KVKK, you may have the right to ask about, correct or delete personal data and to object to its use. Because your records are on your device, you can do most of this yourself in the app. For anything else, contact us through the support page.',
      ]},
      { title: 'Children', body: [
        'This is a general finance app and is not directed at children. We do not knowingly collect personal data from children.',
      ]},
      { title: 'This website', body: [
        'These pages are hosted on GitHub Pages and load fonts from Google Fonts. Both may process your IP address to deliver the page. We do not use cookies or analytics here. Your language choice is kept in your browser.',
      ]},
      { title: 'Service providers', body: [
        [link('Microsoft: data and privacy for Azure OpenAI', MS_PRIVACY_URL),
         link('Vercel privacy policy', VERCEL_URL),
         link('RevenueCat privacy policy', REVENUECAT_URL)],
      ]},
      { title: 'Changes and contact', body: [
        'If the app starts handling data differently, we will update this page and the date above. Finance is published by the developer named on its App Store page.',
        link('Contact us on the support page on GitHub', ISSUES_URL),
        'Messages there are public. Please do not include financial or personal details. If your request is private, just ask for a private way to reach us.',
      ]},
    ],
  },
  tr: {
    title: 'Gizlilik Politikası',
    updated: 'Son güncelleme: 17 Aralık 2026',
    intro: 'Finans (önceki adıyla Spendex), iPhone ve iPad için bir kişisel finans uygulamasıdır. Üyelik açmazsın ve uygulama bankana bağlanmaz. Bir yapay zekâ özelliğini kullanmadığın ya da bir dosyayı kendin paylaşmadığın sürece kayıtların cihazında kalır.',
    sections: [
      { title: 'Cihazında kalanlar', body: [
        'İşlemlerin, hesapların, bütçelerin, düzenli ödemelerin, kategorilerin, notların ve uygulamaya yazdığın ad cihazında saklanır. Bizde kopyası yoktur, bunları göremeyiz.',
        ['Fiş tarama, fişteki yazıyı cihazında okur. Fotoğraf bize gönderilmez.',
         'Face ID ve Touch ID’yi iOS yönetir. Uygulama yalnızca doğrulamanın başarılı olup olmadığını öğrenir.',
         'Hatırlatmalar cihazında planlanır.',
         'Uygulama, son yedeklerden en fazla beşini cihazındaki kendi alanında tutar.'],
        'iPhone ya da iPad’ini iCloud veya bilgisayarla yedekliyorsan Apple, uygulamanın verilerini de bu yedeğe ekleyebilir. Bunu Apple ayarlarından yönetirsin.',
      ]},
      { title: 'Yapay zekâyı kullanınca gönderilenler', body: [
        'Akıllı analiz ve sohbet isteğe bağlıdır. İlk kullanımdan önce uygulama neyin gönderileceğini anlatır ve iznini ister. İzin vermezsen hiçbir şey gönderilmez.',
        'İzin verirsen yanıtı hazırlamak için şunlar gönderilir:',
        ['toplam bakiyen ve işlem sayın',
         'seçilen dönemin gelir ve gider toplamları, sohbette ayrıca bu ayın ve geçen ayın toplamları',
         'kategori adların ve her kategorinin toplamı',
         'sohbette yazdığın soru ve konuşmanın son mesajları'],
        'Tek tek işlemler, notlar, hesap adları ve fiş fotoğrafları gönderilmez. Sohbete kendin yazdığın her şey gönderilir, bu yüzden paylaşmak istemediğin ayrıntıları yazma.',
        'İstek, Vercel üzerinde çalışan sunucumuzdan geçip yanıtı yazan Microsoft Azure OpenAI hizmetine ulaşır. Sunucumuz içeriği kaydetmez. Vercel, IP adresi ve istek zamanı gibi teknik verileri işleyebilir. Microsoft, kendi koşullarına göre içeriği kötüye kullanımı tespit etmek için sınırlı bir süre saklayabilir. Microsoft, bu içeriği yapay zekâ modellerini eğitmek için kullanmadığını belirtir.',
        'İznini istediğin an uygulamadan geri alabilirsin: Daha Fazla > Güvenlik > Yapay zekâ ile veri paylaşımı.',
      ]},
      { title: 'Satın almalar', body: [
        'Ödemeyi Apple alır. Kart ya da banka bilgilerini hiçbir zaman görmeyiz. Premium’un açık olup olmadığını bizim için RevenueCat kontrol eder. RevenueCat rastgele bir uygulama kullanıcı kimliğini, uygulamadaki satın alma geçmişini ve cihaz türü, sistem sürümü, ülke gibi teknik verileri işler.',
      ]},
      { title: 'Yapmadıklarımız', body: [
        ['Verilerini satmayız.',
         'Reklam göstermeyiz.',
         'Seni başka uygulama ve sitelerde takip etmeyiz.',
         'Uygulamada reklam ya da analiz SDK’sı yoktur. RevenueCat yalnızca satın almalar için kullanılır.'],
      ]},
      { title: 'Paylaştığın dosyalar', body: [
        'CSV ya da PDF raporu dışa aktardığında veya yedeğini paylaştığında dosya, gönderdiğin yere gider. Bu dosyalarda finans kayıtların bulunur, paylaşırken dikkatli ol.',
      ]},
      { title: 'Verilerini silme', body: [
        'Daha Fazla > Veri ve yedekleme > Tüm Verileri Temizle; işlemlerini, hesaplarını, bütçelerini ve düzenli ödemelerini siler. Yanlışlıkla yapılan bir silmeyi geri alabilmen için yedekler kalır. Uygulamayı silersen yedekler dahil cihazda sakladığı her şey silinir. Paylaştığın dosyalar ve Apple’ın aldığı cihaz yedekleri bundan etkilenmez.',
        'Uygulamayı silmek aboneliği iptal etmez. Aboneliği Apple hesap ayarlarından iptal edebilirsin.',
      ]},
      { title: 'Hakların', body: [
        'Yaşadığın yere göre, örneğin KVKK ya da GDPR kapsamında, kişisel verilerin hakkında bilgi alma, düzeltme, silme ve kullanımına itiraz etme hakların olabilir. Kayıtların cihazında olduğu için bunların çoğunu uygulamada kendin yapabilirsin. Diğer konular için destek sayfasından bize ulaş.',
      ]},
      { title: 'Çocuklar', body: [
        'Bu, genel bir finans uygulamasıdır ve çocuklara yönelik değildir. Çocuklardan bilerek kişisel veri toplamayız.',
      ]},
      { title: 'Bu site', body: [
        'Bu sayfalar GitHub Pages üzerinde barınır ve yazı tiplerini Google Fonts’tan yükler. İkisi de sayfayı iletmek için IP adresini işleyebilir. Burada çerez ya da analiz aracı kullanmayız. Dil seçimin tarayıcında saklanır.',
      ]},
      { title: 'Hizmet sağlayıcılar', body: [
        [link('Microsoft: Azure OpenAI veri ve gizlilik bilgisi', MS_PRIVACY_URL),
         link('Vercel gizlilik politikası', VERCEL_URL),
         link('RevenueCat gizlilik politikası', REVENUECAT_URL)],
      ]},
      { title: 'Değişiklikler ve iletişim', body: [
        'Uygulama verileri farklı işlemeye başlarsa bu sayfayı ve üstteki tarihi güncelleriz. Finans’ı, App Store sayfasında adı yazan geliştirici yayımlar.',
        link('GitHub’daki destek sayfasından bize ulaş', ISSUES_URL),
        'Oradaki mesajlar herkese açıktır. Finansal ya da kişisel bilgi yazma. Konun özelse yalnızca özel bir iletişim yolu istediğini yaz.',
      ]},
    ],
  },
}

export const terms = {
  en: {
    title: 'Terms of Service',
    updated: 'Last updated: December 17, 2026',
    intro: 'These terms apply when you use the Finance app, previously called Spendex. By using the app you accept them.',
    sections: [
      { title: 'What Finance does', body: [
        'Finance helps you record income and expenses, follow budgets and recurring payments, and see reports. You enter the records yourself. The app does not connect to your bank, hold money or make payments.',
      ]},
      { title: 'Not financial advice', body: [
        'Totals, reports and AI answers are for information only. They are not financial, investment, tax or legal advice. AI answers can be wrong or incomplete, so check them against your records before you decide anything. Check scanned receipts before saving too.',
      ]},
      { title: 'Free use and Premium', body: [
        'The basic features are free. Premium opens the full report history, more than two accounts, receipt scanning, smart analysis, the chat helper, app lock, hidden amounts and advanced export. AI features have usage limits, which the app shows, and need an internet connection.',
      ]},
      { title: 'Subscriptions and payment', body: [
        ['Premium is offered as a monthly subscription, a yearly subscription or a single lifetime purchase. The app shows the price in your currency before you buy.',
         'Payment is charged to your Apple account when you confirm the purchase.',
         'Monthly and yearly subscriptions renew automatically unless you cancel at least 24 hours before the current period ends. The renewal is charged within the last 24 hours of the period.',
         'You can manage or cancel a subscription in your Apple account settings. Premium stays active until the paid period ends.',
         'The lifetime purchase does not renew. It is valid for as long as Finance is available.',
         'Buying the lifetime option does not cancel an existing subscription. Cancel it yourself in your Apple account settings.'],
        'Apple handles refunds under its own rules.',
        link('Ask Apple for a refund', APPLE_REFUND_URL),
      ]},
      { title: 'Your data and backups', body: [
        'Your records are on your device and we cannot recover them for you. Please also back up your iPhone or iPad with iCloud or a computer, because the app’s own backups are deleted together with the app. The Privacy Policy explains how data is handled.',
      ]},
      { title: 'Fair use', body: [
        'Please do not try to break the app or its services, get around usage limits or purchases, or use the AI features for anything unlawful.',
      ]},
      { title: 'Licence', body: [
        'You may use the app under Apple’s standard licence agreement for apps. The app, its name and its design belong to the developer.',
        link('Apple standard licence agreement (EULA)', APPLE_EULA_URL),
      ]},
      { title: 'Availability and liability', body: [
        'We work to keep the app correct and available, but we cannot promise that it will always be free of errors or interruptions. As far as the law allows, we are not liable for losses that result from decisions based on the app or from lost records. Your rights as a consumer under the law of your country are not affected.',
      ]},
      { title: 'Changes and contact', body: [
        'We may update these terms when the app changes. The date above shows the latest version.',
        link('Contact us on the support page on GitHub', ISSUES_URL),
      ]},
    ],
  },
  tr: {
    title: 'Kullanım Koşulları',
    updated: 'Son güncelleme: 17 Aralık 2026',
    intro: 'Bu koşullar, önceki adı Spendex olan Finans uygulamasını kullanırken geçerlidir. Uygulamayı kullanarak bunları kabul edersin.',
    sections: [
      { title: 'Finans ne yapar?', body: [
        'Finans, gelir ve giderlerini kaydetmene, bütçelerini ve düzenli ödemelerini takip etmene ve rapor görmene yardım eder. Kayıtları sen girersin. Uygulama bankana bağlanmaz, para tutmaz ve ödeme yapmaz.',
      ]},
      { title: 'Finansal tavsiye değildir', body: [
        'Toplamlar, raporlar ve yapay zekâ yanıtları yalnızca bilgi içindir. Finans, yatırım, vergi ya da hukuk tavsiyesi değildir. Yapay zekâ yanıtları yanlış ya da eksik olabilir, karar vermeden önce kayıtlarınla karşılaştır. Taranan fişleri de kaydetmeden önce kontrol et.',
      ]},
      { title: 'Ücretsiz kullanım ve Premium', body: [
        'Temel özellikler ücretsizdir. Premium; tüm rapor geçmişini, ikiden fazla hesabı, fiş taramayı, akıllı analizi, sohbeti, uygulama kilidini, tutarları gizlemeyi ve gelişmiş dışa aktarmayı açar. Yapay zekâ özelliklerinin uygulamada gösterilen kullanım sınırları vardır ve internet bağlantısı gerekir.',
      ]},
      { title: 'Abonelik ve ödeme', body: [
        ['Premium aylık abonelik, yıllık abonelik ya da tek seferlik ömür boyu satın alma olarak sunulur. Uygulama, satın almadan önce fiyatı kendi para biriminde gösterir.',
         'Ödeme, satın almayı onayladığında Apple hesabından alınır.',
         'Aylık ve yıllık abonelikler, dönem bitmeden en az 24 saat önce iptal etmezsen otomatik yenilenir. Yenileme ücreti dönemin son 24 saati içinde alınır.',
         'Aboneliğini Apple hesap ayarlarından yönetebilir ya da iptal edebilirsin. Premium, ödediğin dönem bitene kadar açık kalır.',
         'Ömür boyu satın alma yenilenmez. Finans yayında olduğu sürece geçerlidir.',
         'Ömür boyu seçeneği almak var olan aboneliğini iptal etmez. Aboneliği Apple hesap ayarlarından kendin iptal etmelisin.'],
        'Para iadelerini Apple kendi kurallarına göre yürütür.',
        link('Apple’dan iade iste', APPLE_REFUND_URL),
      ]},
      { title: 'Verilerin ve yedekler', body: [
        'Kayıtların cihazındadır, senin yerine kurtaramayız. Lütfen iPhone ya da iPad’ini iCloud veya bilgisayarla da yedekle, çünkü uygulamanın kendi yedekleri uygulamayla birlikte silinir. Verilerin nasıl işlendiğini Gizlilik Politikası anlatır.',
      ]},
      { title: 'Adil kullanım', body: [
        'Uygulamaya ya da hizmetlerine zarar vermeye, kullanım sınırlarını veya satın almaları aşmaya çalışma. Yapay zekâ özelliklerini yasa dışı işler için kullanma.',
      ]},
      { title: 'Lisans', body: [
        'Uygulamayı Apple’ın standart uygulama lisans sözleşmesi kapsamında kullanabilirsin. Uygulama, adı ve tasarımı geliştiriciye aittir.',
        link('Apple standart lisans sözleşmesi (EULA)', APPLE_EULA_URL),
      ]},
      { title: 'Erişim ve sorumluluk', body: [
        'Uygulamanın doğru ve erişilebilir olması için çalışırız, ama her zaman hatasız ya da kesintisiz olacağına söz veremeyiz. Yasanın izin verdiği ölçüde, uygulamaya dayanarak verilen kararlardan ya da kaybolan kayıtlardan doğan zararlardan sorumlu değiliz. Ülkendeki tüketici hakların bundan etkilenmez.',
      ]},
      { title: 'Değişiklikler ve iletişim', body: [
        'Uygulama değiştikçe bu koşulları güncelleyebiliriz. Üstteki tarih son sürümü gösterir.',
        link('GitHub’daki destek sayfasından bize ulaş', ISSUES_URL),
      ]},
    ],
  },
}

export const support = {
  en: {
    title: 'Support',
    intro: 'Answers to common questions. If yours is not here, write to us on GitHub.',
    contact: {
      title: 'Contact us',
      text: 'Open a new issue and describe what happened, your iPhone or iPad model and the iOS version. You need a free GitHub account. Messages are public, so do not include financial or personal details.',
      button: 'Write on GitHub',
    },
    sections: [
      { title: 'I bought Premium but it is not active', body: [
        'Open the Premium screen and choose Restore Purchases. Use the same Apple account you paid with and check your internet connection.',
      ]},
      { title: 'How do I cancel my subscription?', body: [
        'Open Settings on your iPhone, tap your name, then Subscriptions, and choose Finance. It can still be listed as Spendex, its earlier name. Deleting the app does not cancel the subscription.',
        link('Apple’s instructions', APPLE_SUBSCRIPTIONS_URL),
      ]},
      { title: 'How do I get a refund?', body: [
        'Apple takes the payment, so Apple also handles refunds.',
        link('Ask Apple for a refund', APPLE_REFUND_URL),
      ]},
      { title: 'How do I move my records to a new device?', body: [
        'Use Apple’s device transfer, or restore the new device from an iCloud or computer backup of the old one. The app’s records come with it. Finance cannot open a backup file from another device yet, so do not rely on a shared backup file for this.',
      ]},
      { title: 'I deleted something by mistake', body: [
        'Open More > Data & backups > Restore Backup and choose a backup. Restoring replaces all current records.',
      ]},
      { title: 'Does Finance connect to my bank?', body: [
        'No. You add records yourself or scan a receipt. The app never asks for bank passwords.',
      ]},
      { title: 'A scanned receipt is wrong', body: [
        'Lay the receipt flat in good light and scan again. You can correct the amount, date and category before saving.',
      ]},
      { title: 'What does the AI see?', body: [
        'Only totals, category names and your chat messages, and only after you allow it. You can turn it off in More > Security > Data sharing with AI.',
      ]},
      { title: 'How do I delete my data?', body: [
        'Use More > Data & backups > Clear All Data. To remove the backups as well, delete the app.',
      ]},
    ],
  },
  tr: {
    title: 'Destek',
    intro: 'Sık sorulan soruların yanıtları burada. Aradığın yoksa GitHub’dan bize yaz.',
    contact: {
      title: 'Bize ulaş',
      text: 'Yeni bir kayıt aç; ne olduğunu, iPhone ya da iPad modelini ve iOS sürümünü yaz. Ücretsiz bir GitHub hesabı gerekir. Mesajlar herkese açıktır, finansal ya da kişisel bilgi yazma.',
      button: 'GitHub’da yaz',
    },
    sections: [
      { title: 'Premium aldım ama açılmadı', body: [
        'Premium ekranını açıp Satın Alımları Geri Yükle’ye dokun. Ödemeyi yaptığın Apple hesabını kullan ve internet bağlantını kontrol et.',
      ]},
      { title: 'Aboneliğimi nasıl iptal ederim?', body: [
        'iPhone’unda Ayarlar’ı aç, adına dokun, Abonelikler’e gir ve Finans’ı seç. Orada önceki adı Spendex ile de görünebilir. Uygulamayı silmek aboneliği iptal etmez.',
        link('Apple’ın anlatımı', APPLE_SUBSCRIPTIONS_URL),
      ]},
      { title: 'Nasıl para iadesi alırım?', body: [
        'Ödemeyi Apple aldığı için iadeyi de Apple yürütür.',
        link('Apple’dan iade iste', APPLE_REFUND_URL),
      ]},
      { title: 'Kayıtlarımı yeni cihaza nasıl taşırım?', body: [
        'Apple’ın cihaz aktarımını kullan ya da yeni cihazı eskisinin iCloud veya bilgisayar yedeğinden kur. Uygulamadaki kayıtlar da birlikte gelir. Finans başka cihazdan gelen bir yedek dosyasını henüz açamıyor, bu iş için paylaştığın yedek dosyasına güvenme.',
      ]},
      { title: 'Yanlışlıkla bir şey sildim', body: [
        'Daha Fazla > Veri ve yedekleme > Yedeği Geri Yükle’den bir yedek seç. Geri yükleme, şu anki tüm kayıtların yerine geçer.',
      ]},
      { title: 'Finans bankama bağlanır mı?', body: [
        'Hayır. Kayıtları sen eklersin ya da fiş taratırsın. Uygulama banka şifreni hiçbir zaman istemez.',
      ]},
      { title: 'Taranan fiş yanlış çıktı', body: [
        'Fişi iyi ışıkta düz bir yere koyup yeniden tara. Tutarı, tarihi ve kategoriyi kaydetmeden önce düzeltebilirsin.',
      ]},
      { title: 'Yapay zekâ neyi görür?', body: [
        'Yalnızca toplamları, kategori adlarını ve sohbet mesajlarını, o da sen izin verirsen. Daha Fazla > Güvenlik > Yapay zekâ ile veri paylaşımı’ndan kapatabilirsin.',
      ]},
      { title: 'Verilerimi nasıl silerim?', body: [
        'Daha Fazla > Veri ve yedekleme > Tüm Verileri Temizle’yi kullan. Yedekleri de silmek için uygulamayı sil.',
      ]},
    ],
  },
}
