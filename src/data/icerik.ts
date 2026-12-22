// Sitedeki bütün metinler burada. Bir şeyi değiştirmek için yalnızca bu dosyayı düzenle.
export type Dil = 'tr' | 'en' | 'de';

export const diller = [
  { kod: 'tr', ad: 'Türkçe', url: '/' },
  { kod: 'en', ad: 'English', url: '/en/' },
  { kod: 'de', ad: 'Deutsch', url: '/de/' },
] as const;

export const eposta = 'm.arifpehlivan@gmail.com';

export const hesaplar = [
  { ad: 'LinkedIn', url: 'https://linkedin.com/in/mrpehlivan' },
  { ad: 'GitHub', url: 'https://github.com/mrpehlivan' },
  { ad: 'Medium', url: 'https://medium.com/@mrpehlivan' },
  { ad: 'X', url: 'https://twitter.com/arifpehlivn' },
];

export const icerik = {
  tr: {
    baslik: 'Arif Pehlivan, Senior Software Engineer',
    aciklama: 'Hamburg’da backend geliştirici. Java, Node.js ve AWS.',
    menu: { is: 'Kariyer', iletisim: 'İletişim' },
    h1: 'Fikirden canlıya.',
    giris: 'Ben Arif, Hamburg’da backend geliştiriciyim. Projeleri sıfırdan alıp bitişe kadar götürüyorum. Yeri geliyor saatlerce kod yazıyorum, yeri geliyor proje yöneticileriyle masaya oturuyorum.',
    yaz: 'Bana yaz',
    sahne: 'Limanda vinç ve üzerlerinde teknoloji adları yazan konteynerler',
    vinc: 'AWS konteynerini indir ya da kaldır',
    hakkimda: [
      'Kod yazarım. Yol gösteririm. İşi bitiririm.',
      'Alman haber ajansı dpa’nın IT şirketinde Senior Software Engineer’ım. B2B uygulamalar geliştiriyorum, projeleri yönetiyorum, ekibe yeni katılanlara mentorluk yapıyorum.',
      'Vibe coding’i de aktif kullanıyorum. Fikir ve kontrol bende, klavyede Claude Code.',
    ],
    kariyer: 'İki liman, yedi şirket',
    isler: [
      { yil: '2021’den beri', yer: 'dpa-IT Services', sehir: 'Hamburg', ne: 'Haber ajansının B2B uygulamaları.' },
      { yil: '2019–2021', yer: 'troy', sehir: 'Hamburg', ne: 'Tahsilat sistemlerini birbiriyle konuşturdum.' },
      { yil: '2018–2019', yer: 'Allianz Türkiye', sehir: 'İstanbul', ne: 'Sigorta sistemleri için web servisleri.' },
      { yil: '2017–2018', yer: 'emlakjet.com', sehir: 'İstanbul', ne: 'Emlak pazaryeri, frontend ve backend.' },
      { yil: '2016–2017', yer: 'Finartz', sehir: 'İstanbul', ne: 'Online cüzdanlar ve ödemeler.' },
      { yil: '2015–2016', yer: 'Etcbase', sehir: '', ne: 'Bankalar için hukuki takip.' },
      { yil: '2014–2015', yer: 'Datassist', sehir: 'İstanbul', ne: 'İnsan kaynakları yazılımı. İlk durak.' },
    ],
    teknoloji: 'Yükte ne var',
    katmanlar: [
      { ad: 'Bulut', renk: 'bulut', neler: ['AWS Lambda', 'AWS CDK', 'Terraform', 'Docker'] },
      { ad: 'Backend', renk: 'kod', neler: ['Java', 'Spring Boot', 'Node.js', 'TypeScript'] },
      { ad: 'Arama', renk: 'arama', neler: ['Elasticsearch', 'OpenSearch'] },
      { ad: 'Veritabanı', renk: 'veri', neler: ['PostgreSQL', 'MongoDB', 'DynamoDB', 'MySQL'] },
      { ad: 'Arayüz', renk: 'arayuz', neler: ['React', 'Vue.js'] },
      { ad: 'Vibe coding', renk: 'vibe', neler: ['Claude Code'] },
    ],
    iletisim: 'Yaz, konuşalım.',
    diller: 'Türkçe, İngilizce, Almanca. Java da olur.',
  },
  en: {
    baslik: 'Arif Pehlivan, Senior Software Engineer',
    aciklama: 'Backend developer in Hamburg. Java, Node.js and AWS.',
    menu: { is: 'Career', iletisim: 'Contact' },
    h1: 'From idea to production.',
    giris: 'I’m Arif, a backend developer in Hamburg. I take projects from zero to done. Some days I code for hours, some days I sit down with the project managers.',
    yaz: 'Email me',
    sahne: 'A harbour crane and containers labelled with technologies',
    vinc: 'Lower or lift the AWS container',
    hakkimda: [
      'I write code. I mentor. I ship.',
      'I’m a Senior Software Engineer at dpa-IT, the IT company of the German press agency dpa. I build B2B applications, manage projects and mentor newcomers.',
      'I also vibe code, actively. Ideas and review are mine, Claude Code is on the keyboard.',
    ],
    kariyer: 'Two ports, seven companies',
    isler: [
      { yil: 'Since 2021', yer: 'dpa-IT Services', sehir: 'Hamburg', ne: 'B2B apps for a news agency.' },
      { yil: '2019–2021', yer: 'troy', sehir: 'Hamburg', ne: 'Got debt collection systems talking to each other.' },
      { yil: '2018–2019', yer: 'Allianz Türkiye', sehir: 'Istanbul', ne: 'Web services for insurance systems.' },
      { yil: '2017–2018', yer: 'emlakjet.com', sehir: 'Istanbul', ne: 'A property marketplace, frontend and backend.' },
      { yil: '2016–2017', yer: 'Finartz', sehir: 'Istanbul', ne: 'Online wallets and payments.' },
      { yil: '2015–2016', yer: 'Etcbase', sehir: '', ne: 'Legal case tracking for banks.' },
      { yil: '2014–2015', yer: 'Datassist', sehir: 'Istanbul', ne: 'HR software. First stop.' },
    ],
    teknoloji: 'What’s on board',
    katmanlar: [
      { ad: 'Cloud', renk: 'bulut', neler: ['AWS Lambda', 'AWS CDK', 'Terraform', 'Docker'] },
      { ad: 'Backend', renk: 'kod', neler: ['Java', 'Spring Boot', 'Node.js', 'TypeScript'] },
      { ad: 'Search', renk: 'arama', neler: ['Elasticsearch', 'OpenSearch'] },
      { ad: 'Databases', renk: 'veri', neler: ['PostgreSQL', 'MongoDB', 'DynamoDB', 'MySQL'] },
      { ad: 'Frontend', renk: 'arayuz', neler: ['React', 'Vue.js'] },
      { ad: 'Vibe coding', renk: 'vibe', neler: ['Claude Code'] },
    ],
    iletisim: 'Write to me.',
    diller: 'English, German, Turkish. Java works too.',
  },
  de: {
    baslik: 'Arif Pehlivan, Senior Software Engineer',
    aciklama: 'Backend-Entwickler in Hamburg. Java, Node.js und AWS.',
    menu: { is: 'Laufbahn', iletisim: 'Kontakt' },
    h1: 'Von der Idee zum Go-live.',
    giris: 'Ich bin Arif, Backend-Entwickler in Hamburg. Ich bringe Projekte von null bis ins Ziel. Mal schreibe ich stundenlang Code, mal sitze ich mit den Projektleitern am Tisch.',
    yaz: 'Schreib mir',
    sahne: 'Hafenkran und Container, auf denen Technologien stehen',
    vinc: 'AWS-Container absetzen oder anheben',
    hakkimda: [
      'Ich schreibe Code. Ich gebe Wissen weiter. Ich liefere.',
      'Ich bin Senior Software Engineer bei dpa-IT, dem IT-Unternehmen der Deutschen Presse-Agentur. Ich entwickle B2B-Anwendungen, leite Projekte und begleite neue Kolleginnen und Kollegen.',
      'Mein Deutsch ist auf B2-Niveau. Bei dpa-IT arbeite ich seit zwei Jahren überwiegend auf Deutsch.',
      'Auch Vibe Coding nutze ich aktiv. Idee und Kontrolle liegen bei mir, an der Tastatur sitzt Claude Code.',
    ],
    kariyer: 'Zwei Häfen, sieben Firmen',
    isler: [
      { yil: 'Seit 2021', yer: 'dpa-IT Services', sehir: 'Hamburg', ne: 'B2B-Anwendungen für eine Nachrichtenagentur.' },
      { yil: '2019–2021', yer: 'troy', sehir: 'Hamburg', ne: 'Inkassosysteme miteinander ins Gespräch gebracht.' },
      { yil: '2018–2019', yer: 'Allianz Türkiye', sehir: 'Istanbul', ne: 'Webservices für Versicherungssysteme.' },
      { yil: '2017–2018', yer: 'emlakjet.com', sehir: 'Istanbul', ne: 'Ein Immobilienmarktplatz, Frontend und Backend.' },
      { yil: '2016–2017', yer: 'Finartz', sehir: 'Istanbul', ne: 'Online-Wallets und Zahlungen.' },
      { yil: '2015–2016', yer: 'Etcbase', sehir: '', ne: 'Software für Rechtsverfahren von Banken.' },
      { yil: '2014–2015', yer: 'Datassist', sehir: 'Istanbul', ne: 'HR-Software. Der erste Halt.' },
    ],
    teknoloji: 'Was an Bord ist',
    katmanlar: [
      { ad: 'Cloud', renk: 'bulut', neler: ['AWS Lambda', 'AWS CDK', 'Terraform', 'Docker'] },
      { ad: 'Backend', renk: 'kod', neler: ['Java', 'Spring Boot', 'Node.js', 'TypeScript'] },
      { ad: 'Suche', renk: 'arama', neler: ['Elasticsearch', 'OpenSearch'] },
      { ad: 'Datenbanken', renk: 'veri', neler: ['PostgreSQL', 'MongoDB', 'DynamoDB', 'MySQL'] },
      { ad: 'Frontend', renk: 'arayuz', neler: ['React', 'Vue.js'] },
      { ad: 'Vibe Coding', renk: 'vibe', neler: ['Claude Code'] },
    ],
    iletisim: 'Schreib mir.',
    diller: 'Deutsch, Englisch, Türkisch. Java geht auch.',
  },
} as const;
