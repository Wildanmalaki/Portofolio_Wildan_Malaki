export const projects = [
  {
    type: 'app',
    name: 'MyField',
    description: 'Aplikasi booking lapangan olahraga dengan fitur login dan register.',
    stack: 'Flutter, Dart, SQLite',
    links: [
      { label: 'Lihat di GitHub', url: 'https://github.com/Wildanmalaki/myfieldapps' },
    ],
    screens: ['/projects/myfield-1.png', '/projects/myfield-2.png'],
    theme: 'yellow',
  },
  {
    type: 'app',
    name: 'Presensia',
    description: 'Aplikasi absensi siswa PPKD dengan GPS attendance dan login Google.',
    stack: 'Flutter, GPS, Google Auth',
    links: [
      { label: 'Lihat di GitHub', url: 'https://github.com/Wildanmalaki/presensia' },
    ],
    screens: ['/projects/presensia-1.png', '/projects/presensia-2.png'],
    theme: 'blue',
  },
  {
    type: 'web',
    name: 'BookBase',
    domain: 'kelompok2.irfdesign.id',
    links: [
      { label: 'Buka website', url: 'https://kelompok2.irfdesign.id/beranda/' },
      { label: 'Lihat di GitHub', url: 'https://github.com/irfandiirf-ai/kelompok2' },
    ],
    shot: '/projects/bookcase-1.webp',
    shotAlt: 'Tampilan beranda website BookBase',
    theme: 'white',
  },
  {
    type: 'web',
    name: 'TechInsight UHAMKA',
    domain: 'techinsight-uhamka-2026.web.app',
    links: [
      { label: 'Buka website', url: 'https://techinsight-uhamka-2026.web.app/' },
      { label: 'Lihat di GitHub', url: 'https://github.com/Wildanmalaki/techinsight_uhamka' },
    ],
    shot: '/projects/techinsight-1.webp',
    shotAlt: 'Tampilan beranda website TechInsight UHAMKA',
    theme: 'yellow',
  },
  {
    type: 'web',
    name: 'WMfilms',
    domain: null,
    status: 'Dalam proses',
    links: [
      { label: 'Lihat di GitHub', url: 'https://github.com/Wildanmalaki/WMfilms_react' },
    ],
    shot: null,
    logo: '/projects/wmfilms-logo.webp',
    theme: 'blue',
  },
]
