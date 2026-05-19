import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { AuditStore, ToolId, UseCase, AuditResult, SelectedTool } from '@/types'

export const useAuditStore = create<AuditStore>()(
  persist(
    (set, get) => ({
      // Step
      currentStep: 1,
      setStep: (step) => set({ currentStep: step }),

      // Tools
      selectedTools: [],
      toolDetails: {} as Record<ToolId, Partial<SelectedTool>>,
      teamSize: 5,
      useCase: 'mixed' as UseCase,

      toggleTool: (id: ToolId) => {
        const { selectedTools } = get()
        if (selectedTools.includes(id)) {
          set({
            selectedTools: selectedTools.filter((t) => t !== id),
          })
        } else {
          set({ selectedTools: [...selectedTools, id] })
        }
      },

      updateToolDetail: (toolId: ToolId, detail: Partial<SelectedTool>) => {
        const { toolDetails } = get()
        set({
          toolDetails: {
            ...toolDetails,
            [toolId]: { ...(toolDetails[toolId] || {}), ...detail },
          },
        })
      },

      setTeamSize: (size: number) => set({ teamSize: size }),
      setUseCase: (useCase: UseCase) => set({ useCase }),

      resetAudit: () =>
        set({
          currentStep: 1,
          selectedTools: [],
          toolDetails: {} as Record<ToolId, Partial<SelectedTool>>,
          teamSize: 5,
          useCase: 'mixed',
          auditResult: null,
          isLoading: false,
        }),

      // Results
      auditResult: null,
      setAuditResult: (result: AuditResult) => set({ auditResult: result }),
      isLoading: false,
      setLoading: (loading: boolean) => set({ isLoading: loading }),
    }),
    {
      name: 'spendpilot-audit',
      storage: createJSONStorage(() =>
        typeof window !== 'undefined' ? localStorage : {
          getItem: () => null,
          setItem: () => {},
          removeItem: () => {},
        }
      ),
      partialize: (state) => ({
        selectedTools: state.selectedTools,
        toolDetails: state.toolDetails,
        teamSize: state.teamSize,
        useCase: state.useCase,
        currentStep: state.currentStep,
      }),
    }
  )
)
