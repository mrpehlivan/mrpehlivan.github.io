// All copy on the site lives here. To change any text, edit only this file.
export type Lang = 'tr' | 'en' | 'de';

export const languages = [
  { code: 'tr', name: 'Türkçe', url: '/' },
  { code: 'en', name: 'English', url: '/en/' },
  { code: 'de', name: 'Deutsch', url: '/de/' },
] as const;

export const email = 'm.arifpehlivan@gmail.com';

export const profiles = [
  { name: 'LinkedIn', url: 'https://linkedin.com/in/mrpehlivan' },
  { name: 'GitHub', url: 'https://github.com/mrpehlivan' },
  { name: 'Medium', url: 'https://medium.com/@mrpehlivan' },
  { name: 'X', url: 'https://twitter.com/arifpehlivn' },
];

export const content = {
  tr: {
    title: 'Arif Pehlivan, Senior Software Engineer',
    description: 'Hamburg’da backend geliştirici. Java, Node.js ve AWS.',
    menu: { career: 'Kariyer', contact: 'İletişim' },
    headline: 'Fikirden canlıya.',
    intro: 'Ben Arif, Hamburg’da backend geliştiriciyim. Projeleri sıfırdan alıp bitişe kadar götürüyorum. Yeri geliyor saatlerce kod yazıyorum, yeri geliyor proje yöneticileriyle masaya oturuyorum.',
    emailMe: 'Bana yaz',
    sceneLabel: 'Limanda vinç ve üzerlerinde teknoloji adları yazan konteynerler',
    craneLabel: 'AWS konteynerini indir ya da kaldır',
    about: [
      'Kod yazarım. Yol gösteririm. İşi bitiririm.',
      'Alman haber ajansı dpa’nın IT şirketinde Senior Software Engineer’ım. B2B uygulamalar geliştiriyorum, projeleri yönetiyorum, ekibe yeni katılanlara mentorluk yapıyorum.',
      'Vibe coding’i de aktif kullanıyorum. Fikir ve kontrol bende, klavyede Claude Code.',
    ],
    careerTitle: 'İki liman, yedi şirket',
    jobs: [
      { period: '2021’den beri', company: 'dpa-IT Services', city: 'Hamburg', summary: 'Haber ajansının B2B uygulamaları.' },
      { period: '2019–2021', company: 'troy', city: 'Hamburg', summary: 'Tahsilat sistemlerini birbiriyle konuşturdum.' },
      { period: '2018–2019', company: 'Allianz Türkiye', city: 'İstanbul', summary: 'Sigorta sistemleri için web servisleri.' },
      { period: '2017–2018', company: 'emlakjet.com', city: 'İstanbul', summary: 'Emlak pazaryeri, frontend ve backend.' },
      { period: '2016–2017', company: 'Finartz', city: 'İstanbul', summary: 'Online cüzdanlar ve ödemeler.' },
      { period: '2015–2016', company: 'Etcbase', city: 'İstanbul', summary: 'Bankalar için hukuki takip.' },
      { period: '2013–2015', company: 'Datassist', city: 'İstanbul', summary: 'İnsan kaynakları yazılımı. İlk durak.' },
    ],
    stackTitle: 'Yükte ne var',
    stack: [
      { name: 'Bulut', kind: 'cloud', items: ['AWS Lambda', 'AWS CDK', 'Terraform', 'Docker'] },
      { name: 'Backend', kind: 'code', items: ['Java', 'Spring Boot', 'Node.js', 'TypeScript'] },
      { name: 'Arama', kind: 'search', items: ['Elasticsearch', 'OpenSearch'] },
      { name: 'Veritabanı', kind: 'data', items: ['PostgreSQL', 'MongoDB', 'DynamoDB', 'MySQL'] },
      { name: 'Arayüz', kind: 'frontend', items: ['React', 'Vue.js'] },
      { name: 'Vibe coding', kind: 'vibe', items: ['Claude Code'] },
    ],
    contactTitle: 'Yaz, konuşalım.',
    spokenLanguages: 'Türkçe, İngilizce, Almanca. Java da olur.',
  },
  en: {
    title: 'Arif Pehlivan, Senior Software Engineer',
    description: 'Backend developer in Hamburg. Java, Node.js and AWS.',
    menu: { career: 'Career', contact: 'Contact' },
    headline: 'From idea to production.',
    intro: 'I’m Arif, a backend developer in Hamburg. I take projects from zero to done. Some days I code for hours, some days I sit down with the project managers.',
    emailMe: 'Email me',
    sceneLabel: 'A harbour crane and containers labelled with technologies',
    craneLabel: 'Lower or lift the AWS container',
    about: [
      'I write code. I mentor. I ship.',
      'I’m a Senior Software Engineer at dpa-IT, the IT company of the German press agency dpa. I build B2B applications, manage projects and mentor newcomers.',
      'I also vibe code, actively. Ideas and review are mine, Claude Code is on the keyboard.',
    ],
    careerTitle: 'Two ports, seven companies',
    jobs: [
      { period: 'Since 2021', company: 'dpa-IT Services', city: 'Hamburg', summary: 'B2B apps for a news agency.' },
      { period: '2019–2021', company: 'troy', city: 'Hamburg', summary: 'Got debt collection systems talking to each other.' },
      { period: '2018–2019', company: 'Allianz Türkiye', city: 'Istanbul', summary: 'Web services for insurance systems.' },
      { period: '2017–2018', company: 'emlakjet.com', city: 'Istanbul', summary: 'A property marketplace, frontend and backend.' },
      { period: '2016–2017', company: 'Finartz', city: 'Istanbul', summary: 'Online wallets and payments.' },
      { period: '2015–2016', company: 'Etcbase', city: 'Istanbul', summary: 'Legal case tracking for banks.' },
      { period: '2013–2015', company: 'Datassist', city: 'Istanbul', summary: 'HR software. First stop.' },
    ],
    stackTitle: 'What’s on board',
    stack: [
      { name: 'Cloud', kind: 'cloud', items: ['AWS Lambda', 'AWS CDK', 'Terraform', 'Docker'] },
      { name: 'Backend', kind: 'code', items: ['Java', 'Spring Boot', 'Node.js', 'TypeScript'] },
      { name: 'Search', kind: 'search', items: ['Elasticsearch', 'OpenSearch'] },
      { name: 'Databases', kind: 'data', items: ['PostgreSQL', 'MongoDB', 'DynamoDB', 'MySQL'] },
      { name: 'Frontend', kind: 'frontend', items: ['React', 'Vue.js'] },
      { name: 'Vibe coding', kind: 'vibe', items: ['Claude Code'] },
    ],
    contactTitle: 'Write to me.',
    spokenLanguages: 'English, German, Turkish. Java works too.',
  },
  de: {
    title: 'Arif Pehlivan, Senior Software Engineer',
    description: 'Backend-Entwickler in Hamburg. Java, Node.js und AWS.',
    menu: { career: 'Laufbahn', contact: 'Kontakt' },
    headline: 'Von der Idee zum Go-live.',
    intro: 'Ich bin Arif, Backend-Entwickler in Hamburg. Ich bringe Projekte von null bis ins Ziel. Mal schreibe ich stundenlang Code, mal sitze ich mit den Projektleitern am Tisch.',
    emailMe: 'Schreib mir',
    sceneLabel: 'Hafenkran und Container, auf denen Technologien stehen',
    craneLabel: 'AWS-Container absetzen oder anheben',
    about: [
      'Ich schreibe Code. Ich gebe Wissen weiter. Ich liefere.',
      'Ich bin Senior Software Engineer bei dpa-IT, dem IT-Unternehmen der Deutschen Presse-Agentur. Ich entwickle B2B-Anwendungen, leite Projekte und begleite neue Kolleginnen und Kollegen.',
      'Mein Deutsch ist auf B2-Niveau. Bei dpa-IT arbeite ich seit zwei Jahren überwiegend auf Deutsch.',
      'Auch Vibe Coding nutze ich aktiv. Idee und Kontrolle liegen bei mir, an der Tastatur sitzt Claude Code.',
    ],
    careerTitle: 'Zwei Häfen, sieben Firmen',
    jobs: [
      { period: 'Seit 2021', company: 'dpa-IT Services', city: 'Hamburg', summary: 'B2B-Anwendungen für eine Nachrichtenagentur.' },
      { period: '2019–2021', company: 'troy', city: 'Hamburg', summary: 'Inkassosysteme miteinander ins Gespräch gebracht.' },
      { period: '2018–2019', company: 'Allianz Türkiye', city: 'Istanbul', summary: 'Webservices für Versicherungssysteme.' },
      { period: '2017–2018', company: 'emlakjet.com', city: 'Istanbul', summary: 'Ein Immobilienmarktplatz, Frontend und Backend.' },
      { period: '2016–2017', company: 'Finartz', city: 'Istanbul', summary: 'Online-Wallets und Zahlungen.' },
      { period: '2015–2016', company: 'Etcbase', city: 'Istanbul', summary: 'Software für Rechtsverfahren von Banken.' },
      { period: '2013–2015', company: 'Datassist', city: 'Istanbul', summary: 'HR-Software. Der erste Halt.' },
    ],
    stackTitle: 'Was an Bord ist',
    stack: [
      { name: 'Cloud', kind: 'cloud', items: ['AWS Lambda', 'AWS CDK', 'Terraform', 'Docker'] },
      { name: 'Backend', kind: 'code', items: ['Java', 'Spring Boot', 'Node.js', 'TypeScript'] },
      { name: 'Suche', kind: 'search', items: ['Elasticsearch', 'OpenSearch'] },
      { name: 'Datenbanken', kind: 'data', items: ['PostgreSQL', 'MongoDB', 'DynamoDB', 'MySQL'] },
      { name: 'Frontend', kind: 'frontend', items: ['React', 'Vue.js'] },
      { name: 'Vibe Coding', kind: 'vibe', items: ['Claude Code'] },
    ],
    contactTitle: 'Schreib mir.',
    spokenLanguages: 'Deutsch, Englisch, Türkisch. Java geht auch.',
  },
} as const;
