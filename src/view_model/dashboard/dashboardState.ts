import type { ViewState } from '../../core/const/types'
import type { DashboardResponse } from '../../models/dashboard_stats_model'

export interface DashboardState {
  viewState: ViewState
  viewMessage: string
  dashboard: DashboardResponse | null
}