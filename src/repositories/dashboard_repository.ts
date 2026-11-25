import type { ApiResult } from "../core/api/apiResult"
import type { DashboardResponse } from "../models/dashboard_stats_model"
import { DashboardService } from "../services/dashboard_service"

export const dashboardRepository = {
    async getData(): Promise<ApiResult<DashboardResponse>> {
        return DashboardService.getDashboard()
      }
}