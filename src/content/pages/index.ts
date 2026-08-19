import type { PageContent } from '../blocks'
import type { PageKey } from '@/lib/routes'

import { marineServicesPage } from './marineServices'
import { escortTowagePage } from './escortTowage'
import { towagePage } from './towage'
import { trialsPage } from './trials'
import { crewingPage } from './crewing'
import { emergencyPage } from './emergency'
import { companyPage } from './company'
import { operatingAreasPage } from './operatingAreas'
import { operationsPage } from './operations'
import { insightsPage } from './insights'

/** Blok motoruyla render edilen sayfalar. Home / contact / formlar ozel bilesenlerdir. */
export const contentPages: Partial<Record<PageKey, PageContent>> = {
  marineServices: marineServicesPage,
  escortTowage: escortTowagePage,
  towage: towagePage,
  trials: trialsPage,
  crewing: crewingPage,
  emergency: emergencyPage,
  company: companyPage,
  operatingAreas: operatingAreasPage,
  operations: operationsPage,
  insights: insightsPage,
}
