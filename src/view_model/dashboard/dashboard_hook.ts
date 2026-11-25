import { useState } from "react";
import type { DashboardState } from "./dashboardState";
import { dashboardRepository } from "../../repositories/dashboard_repository";

export function useDashboardHook() {
    const [state, setState] = useState<DashboardState>(
        {
            viewMessage: '',
            viewState: 'busy',
            dashboard: null
        }
    )

    async function getDashboard() {
        setState((current) => ({
            ...current,
            viewState: 'busy',
            viewMessage: '',
        }))
        const result = await dashboardRepository.getData();

        if (result.ok_status === false) {
            setState({
                viewState: 'error',
                viewMessage: result.message,
                dashboard: null,
            })
        } else {
            setState({
                viewState: 'done',
                viewMessage: '',
                dashboard: result.data,
            })
        }

    }




    return { state, getDashboard }
}