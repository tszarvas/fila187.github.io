import type { Localized } from '../i18n/ui';
import type { Tag } from './projects';

export type Offer = {
  title: Localized;
  description: Localized;
  tags: Tag[];
};

// Tényszerű lista arról, miben tudok segíteni. A címkék a skillek és a projektek
// már létező elnevezései, nyelvfüggetlenek, ezért egyszer vannak megadva.
export const whatIDo: Offer[] = [
  {
    title: {
      hu: 'Symfony webalkalmazások és API-k',
      en: 'Symfony web applications and APIs',
    },
    description: {
      hu: 'Egyedi fejlesztés a nevezési és fizetési folyamatoktól a tartalomplatformokig.',
      en: 'Custom development, from registration and payment flows to content platforms.',
    },
    tags: [{ label: 'Symfony' }, { label: 'API Platform' }, { label: 'Doctrine ORM' }],
  },
  {
    title: {
      hu: 'Legacy modernizálás és adatmigráció',
      en: 'Legacy modernization and data migration',
    },
    description: {
      hu: 'Meglévő rendszerek és adataik átírása, átmigrálása modern Symfony alapokra.',
      en: 'Rewriting and migrating existing systems and their data onto modern Symfony.',
    },
    tags: [{ label: 'Legacy Migration' }, { label: 'Database Refactoring' }],
  },
  {
    title: {
      hu: 'Hosszú távú karbantartás és fejlesztés',
      en: 'Long-term maintenance and development',
    },
    description: {
      hu: 'Élő rendszerek átvétele és továbbfejlesztése, ahogy az üzleti igények változnak.',
      en: 'Taking over and evolving live systems that keep changing with the business.',
    },
    tags: [{ label: 'PHP 5.4–8.5' }, { label: 'Symfony 2.7–8.2' }],
  },
  {
    title: {
      hu: 'Full-stack, ha a projekt igényli',
      en: 'Full-stack when the project needs it',
    },
    description: {
      hu: 'Twig és React frontend, Flutter mobilalkalmazások.',
      en: 'Twig and React frontends, Flutter mobile apps.',
    },
    tags: [{ label: 'Twig' }, { label: 'Webpack (Symfony Encore)' }, { label: 'React' }, { label: 'Flutter' }],
  },
];
