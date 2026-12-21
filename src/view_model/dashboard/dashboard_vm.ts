import { create } from 'zustand'
import { dashboardRepository } from "../../repositories/dashboard_repository";
import type { ViewState } from '../../core/const/types'
import type { DashboardResponse } from '../../models/dashboard_stats_model'

interface DashboardViewModelState {
    viewState: ViewState
    viewMessage: string
    dashboard: DashboardResponse | null
}

interface DashboardViewModelStore {
    state: DashboardViewModelState
    getDashboard: () => Promise<void>
}

export const useDashboardViewModelStore = create<DashboardViewModelStore>((set) => ({
    state: {
        viewMessage: '',
        viewState: 'busy',
        dashboard: null,
    },

    getDashboard: async () => {
        set(({ state }) => ({
            state: { ...state, viewState: 'busy', viewMessage: '' },
        }))
        const result = await dashboardRepository.getData()

        if (!result.ok_status) {
            set({
                state: {
                    viewState: 'error',
                    viewMessage: result.message,
                    dashboard: null,
                },
            })
            return
        }

        set({
            state: {
                viewState: 'done',
                viewMessage: '',
                dashboard: result.data,
            },
        })
    },
}))

export function useDashboardVm() {
    const state = useDashboardViewModelStore((store) => store.state)
    const getDashboard = useDashboardViewModelStore((store) => store.getDashboard)
    return { state, getDashboard }
}