import type { PageContent } from '../blocks'
import type { PageKey } from '@/lib/routes'

import { deliveryPage } from './delivery'
import { crewPage } from './crew'
import { maintenancePage } from './maintenance'
import { companyPage } from './company'
import { operationsPage } from './operations'
import { insightsPage } from './insights'

/** Blok motoruyla render edilen sayfalar. Home / contact / form ozel bilesenlerdir. */
export const contentPages: Partial<Record<PageKey, PageContent>> = {
  delivery: deliveryPage,
  crew: crewPage,
  maintenance: maintenancePage,
  company: companyPage,
  operations: operationsPage,
  insights: insightsPage,
}
