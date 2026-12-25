import '@testing-library/jest-dom/vitest'                                                    
import { beforeEach, vi } from 'vitest'

beforeEach(() => {
  localStorage.clear()                                                       
  window.scrollTo = vi.fn()                                                         
})
