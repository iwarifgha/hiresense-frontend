import type { ApiResult } from "../core/api/apiResult"
import api from "../core/api/httpClient"
import type { DashboardResponse } from "../models/dashboard_stats_model"
import { toFailure } from "../util/functions"


export const DashboardService = {
    async getDashboard(): Promise<ApiResult<DashboardResponse>> {
        try {
            const response = await api.get<DashboardResponse>('/dashboard/')
            return { ok_status: true, data: response.data }
        } catch (error) {
            return toFailure(error)
        }
    },
}