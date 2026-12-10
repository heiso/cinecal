import { db } from '../prisma/db.ts'

async function main() {
  // Skips the rows that already exist, so it can run after every migration
  await db.orm.public.Theater.createAndCount(
    [
      {
        name: 'Le Brady',
        allocineId: 'C0023',
        address: '39 Bd de Strasbourg, 75010 Paris',
        website: 'https://www.lebrady.fr',
      },
      {
        name: 'Max Linder Panorama',
        allocineId: 'C0089',
        address: '24 Bd Poissonnière, 75009 Paris',
        website: 'https://maxlinder.com',
      },
      {
        name: 'Le Grand Rex',
        allocineId: 'C0065',
        address: '1 Bd Poissonnière, 75002 Paris',
        website: 'https://www.legrandrex.com/cinema',
      },
      {
        name: 'Forum des images',
        allocineId: 'C0119',
        address: 'Forum des Halles, 2 rue du Cinéma 75001 Paris',
        website: 'https://www.forumdesimages.fr',
      },
      {
        name: "L'Archipel",
        allocineId: 'C0134',
        address: '17 bd de Strasbourg 75010 Paris',
        website: 'https://www.larchipelcinema.com',
      },
      {
        name: 'Le Louxor',
        allocineId: 'W7510',
        address: '170 boulevard de Magenta 75010 Paris',
        website: 'https://www.cinemalouxor.fr',
      },
      {
        name: 'mk2 Quai de Seine',
        allocineId: 'C0003',
        address: '14 quai de la seine 75019 Paris 19e arrondissement',
        website: 'https://www.mk2.com/salle/mk2-quai-seine-quai-loire',
      },
      {
        name: 'mk2 Quai de Loire',
        allocineId: 'C1621',
        address: '7 quai de Loire 75019 Paris',
        website: 'https://www.mk2.com/salle/mk2-quai-seine-quai-loire',
      },
      {
        name: 'mk2 Nation',
        allocineId: 'C0144',
        address: '133 boulevard Diderot, 75012 Paris',
        website: 'https://www.mk2.com/salle/mk2-nation',
      },
    ],
    { onConflict: 'skip' },
  )

  await db.orm.public.ShowtimeTag.createAndCount(
    [
      {
        name: 'Grand Large',
        regExp: 'grand large|grand-large|tag_grex_slarge',
        isFilterEnabled: true,
        featured: true,
      },
      {
        name: 'Marathon',
        regExp: 'marathon',
        isFilterEnabled: true,
        featured: true,
      },
      {
        name: 'Avant-première',
        regExp: 'avant-premi',
        isFilterEnabled: true,
        featured: true,
      },
    ],
    { onConflict: 'skip' },
  )

  await db.orm.public.MovieTag.createAndCount(
    [
      {
        name: 'Oscar',
        regExp: 'oscar',
        isFilterEnabled: true,
        category: 'AWARD',
        featured: true,
      },
      {
        name: 'César',
        regExp: 'c&eacute;sar',
        isFilterEnabled: true,
        category: 'AWARD',
        featured: true,
      },
    ],
    { onConflict: 'skip' },
  )
}

try {
  await main()
} finally {
  await db.close()
}
