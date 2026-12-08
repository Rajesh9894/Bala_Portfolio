import { createContext, useContext } from 'react'

export const ResumeContext = createContext({ downloadResume: () => {} })

export function useResume() {
  return useContext(ResumeContext)
}
