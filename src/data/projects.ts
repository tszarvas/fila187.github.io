import type { Localized, Text } from '../i18n/ui';

export type Tag = { label: Text; variant?: 'core' | 'beta' };
export type Project = {
  title: Text;
  // Megbízás típusa és év, a cím fölött jelenik meg (pl. „egyéni megbízás · 2022 óta”).
  context: Localized;
  featured?: boolean;
  description: Localized;
  tags: Tag[];
};

export const projects: Project[] = [
  {
    title: { hu: 'Futóverseny nevezési platform', en: 'Race registration platform' },
    context: { hu: 'egyéni megbízás · 2022 óta', en: 'independent contract · since 2022' },
    featured: true,
    description: {
      hu: 'A platform 2022 óta működik, és évről évre új üzleti igényekkel bővül. Fejlesztettem a nevezési felületet, az online fizetést és a háttérfolyamatokat támogató backoffice-t. Mivel évek óta élesben fut és folyamatosan változik, a hosszú távú karbantarthatóság a tervezés része.',
      en: 'The platform has been running since 2022 and grows with new business requirements every year. I built the registration portal, the online payment integration and the backoffice that supports the processes behind it. Because it has been live for years and keeps changing, long-term maintainability is part of the design.',
    },
    tags: [
      { label: 'PHP', variant: 'core' },
      { label: 'Symfony', variant: 'core' },
      { label: { hu: 'online fizetés', en: 'online payment' } },
    ],
  },
  {
    title: 'Saudipedia — Enterprise Content Platform',
    context: { hu: 'ügyfélprojekt', en: 'client project' },
    featured: true,
    description: {
      hu: 'Többrétegű nagyvállalati projekt: egyedi Ibexa DXP-alapú CMS platform fejlesztése, valamint több mint 30 000 többnyelvű cikk (a teljes fordításokkal együtt) migrálása egy dokumentáció nélküli, legacy adatbázis-dumpból. A feladat során a nulláról rekonstruáltam az adatszerkezetet és a tartalmi kapcsolatokat. A platformhoz egy React/Flutter alapú mobil companion app is fejlesztés alatt áll.',
      en: 'A multi-layered enterprise project involving custom Ibexa DXP-based CMS development and the complex migration of 30,000+ multilingual articles from an undocumented legacy database dump. Successfully reconstructed the entire data structure and content relationships from scratch. The platform also includes a React/Flutter-based mobile companion app currently in beta.',
    },
    tags: [
      { label: 'PHP', variant: 'core' },
      { label: 'Symfony', variant: 'core' },
      { label: 'Ibexa DXP', variant: 'core' },
      { label: 'n8n' },
      { label: 'React / Flutter · beta', variant: 'beta' },
    ],
  },
  {
    title: {
      hu: 'Hallgatói sportteljesítmény-nyilvántartó',
      en: 'Student Sports Performance Tracking Platform',
    },
    context: {
      hu: 'egyetemi megbízás · modernizálás 2019',
      en: 'university contract · modernized 2019',
    },
    description: {
      hu: 'Eredetileg natív PHP-ban írt egyetemi sportteljesítmény-követő alkalmazás, amelyet egy későbbi, egyedi megbízás keretében teljesen modernizáltam. A projekt legfőbb mérföldköve a legacy kódbázis szisztematikus átmigrálása és teljes újraírása volt modern Symfony architektúrára, garantálva a meglévő adatok folytonosságát és a rendszer stabilitását.',
      en: 'A student sports-performance tracking application originally written in native PHP, later fully modernized under a dedicated contract. The core milestone of the project was systematically migrating and rewriting the legacy codebase into a modern Symfony architecture, ensuring data continuity and system stability.',
    },
    tags: [
      { label: 'PHP', variant: 'core' },
      { label: 'Symfony', variant: 'core' },
      { label: 'Legacy Migration' },
      { label: 'Database Refactoring' },
    ],
  },
];
