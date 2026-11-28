export type Exhibition = { title: string; date: string; year: string; venue: string; description: string; url: string; label?: string }

export const exhibitions: Exhibition[] = [
  { title: "Teachers' Day joint art exhibition", date: 'November 2018', year: '2018', venue: 'Şanlıurfa, Türkiye', description: "A joint art exhibition coordinated by Ayaz for Teachers' Day.", url: 'https://urfaataturk.meb.k12.tr/icerikler/ayaz-hocadan-sergi_5946995.html' },
  { title: 'Painting workshop and exhibition for Victory Day', date: 'July 2018', year: '2018', venue: 'Şanlıurfa, Türkiye', description: 'A painting workshop and exhibition on the 15 July coup attempt.', url: 'https://ilkha.com/kultur/sanliurfada-15-temmuz-darbe-girisimi-konulu-resim-calistayi-53414' },
  { title: 'Göbekli Tepe themed group exhibition', date: 'April 2019', year: '2019', venue: 'Atatürk School, Şanlıurfa', description: 'A student group exhibition for National Sovereignty and Children’s Day, inspired by Göbekli Tepe.', url: 'https://urfaataturk.meb.k12.tr/icerikler/23-nisan-ulusal-egemenlik-ve-cocuk-bayrami-kutlamalari_7225682.html' },
  { title: 'Yeşilay art talk and photography exhibition', date: 'Date not supplied', year: 'Undated', venue: 'Şanlıurfa, Türkiye', description: 'An art talk and photography exhibition hosted with the Yeşilay Şanlıurfa Branch.', url: 'https://www.gaphaberleri.com/mobil/haber/32229/yesilay-sanliurfa-subesinden-sanat-soylesisi-ve-fotograf-sergisi.html' },
  { title: 'Virtual Arts Exhibition', date: '2021', year: '2021', venue: 'Online', description: 'A virtual gallery experience presented during the COVID period.', url: 'https://www.artsteps.com/view/606f367517ca3d8b49aab191', label: 'Enter virtual gallery' },
]
