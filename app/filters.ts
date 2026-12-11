export const DATE_FILTER = {
  DEFAULT: 'DEFAULT',
  TODAY: 'TODAY',
  THIS_WEEK: 'THIS_WEEK',
  NEXT_WEEK: 'NEXT_WEEK',
} as const
export type DATE_FILTER = (typeof DATE_FILTER)[keyof typeof DATE_FILTER]

export const DATE_FILTER_LABELS: Record<DATE_FILTER, string> = {
  [DATE_FILTER.DEFAULT]: 'Peu importe quand',
  [DATE_FILTER.TODAY]: "Aujourd'hui",
  [DATE_FILTER.THIS_WEEK]: 'Cette semaine',
  [DATE_FILTER.NEXT_WEEK]: 'Semaine prochaine',
}

export const CUSTOM_TAG = {
  NEW_RELEASE: 'NEW_RELEASE',
  NEXT_RELEASE: 'NEXT_RELEASE',
  SCRAPED_RECENTLY: 'SCRAPED_RECENTLY',
} as const
export type CUSTOM_TAG = (typeof CUSTOM_TAG)[keyof typeof CUSTOM_TAG]

export const CUSTOM_TAG_LABELS: Record<CUSTOM_TAG, string> = {
  [CUSTOM_TAG.NEW_RELEASE]: 'Sorties récentes',
  [CUSTOM_TAG.NEXT_RELEASE]: 'Prochainement',
  [CUSTOM_TAG.SCRAPED_RECENTLY]: 'Récemment ajouté',
}

export const AFTER_WORK_LABEL = 'Hors période de travail'

export const STARTS_AROUND_LABEL = 'Commence vers'

/** The time the "Commence vers" input shows until one is picked */
export const STARTS_AROUND_DEFAULT = '18:00'

/** "HH:MM", as a time input gives it */
export function isTime(value: string) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value)
}
