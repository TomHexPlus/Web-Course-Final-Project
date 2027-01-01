import { mockAuth } from './mockAuth'
import type { AuthService } from './types'

// Single point of integration for the Phase 2 HTTP adapter.
export const auth: AuthService = mockAuth
