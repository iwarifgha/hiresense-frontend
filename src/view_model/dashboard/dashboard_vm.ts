import { create } from 'zustand'
import { dashboardRepository } from "../../repositories/dashboard_repository";
import type { ViewState } from '../../core/const/types'
import type { DashboardResponse } from '../../models/dashboard_stats_model'

interface DashboardViewModelState {
    viewState: ViewState
    viewMessage: string
    dashboard: DashboardResponse | null
}

interface DashBoardActions{
    getDashboard: () => Promise<void>
}

// interface DashboardViewModelStore {
//     state: DashboardViewModelState
//     getDashboard: () => Promise<void>
// }

export const useDashboardVmStore = create<DashboardViewModelState & DashBoardActions>((set) => ({

    viewMessage: '',
    viewState: 'busy',
    dashboard: null,

    getDashboard: async () => {
        set({viewState: 'none', viewMessage: ''})
        const result = await dashboardRepository.getData()

        if (!result.ok_status) {
            set({             
                viewState: 'error',
                viewMessage: result.message,
                dashboard: null,           
            })
            return
        }

        set({             
            viewState: 'done',
            viewMessage: '',
            dashboard: result.data,            
        })
    },
}))

// export function useDashboardVm() {
//     const state = useDashboardViewModelStore((store) => store.state)
//     const getDashboard = useDashboardViewModelStore((store) => store.getDashboard)
//     return { state, getDashboard }
// }