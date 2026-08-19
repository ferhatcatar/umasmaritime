import type { PageContent } from '../blocks'
import type { PageKey } from '@/lib/routes'

import { charteringPage } from './chartering'
import { shipbrokingPage } from './shipbroking'
import { projectCargoPage } from './projectCargo'
import { marineServicesPage } from './marineServices'
import { towagePage } from './towage'
import { escortTowagePage } from './escortTowage'
import { salvagePage } from './salvage'
import { companyPage } from './company'
import { cargoesPage } from './cargoes'
import { operatingAreasPage } from './operatingAreas'
import { operationsPage } from './operations'
import { insightsPage } from './insights'

/** Blok motoruyla render edilen sayfalar. Home / contact / formlar ozel bilesenlerdir. */
export const contentPages: Partial<Record<PageKey, PageContent>> = {
  chartering: charteringPage,
  shipbroking: shipbrokingPage,
  projectCargo: projectCargoPage,
  marineServices: marineServicesPage,
  towage: towagePage,
  escortTowage: escortTowagePage,
  salvage: salvagePage,
  company: companyPage,
  cargoes: cargoesPage,
  operatingAreas: operatingAreasPage,
  operations: operationsPage,
  insights: insightsPage,
}
