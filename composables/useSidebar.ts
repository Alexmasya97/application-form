// composables/useSidebar.ts
import { ref } from 'vue'

export interface UseSidebarReturn {
  isExpanded: Ref<boolean>
  toggle: () => void
  expand: () => void
  collapse: () => void
}

export function useSidebar(): UseSidebarReturn {
  const isExpanded = ref(false)
  
  function toggle(): void {
    isExpanded.value = !isExpanded.value
  }
  
  function expand(): void {
    isExpanded.value = true
  }
  
  function collapse(): void {
    isExpanded.value = false
  }
  
  return {
    isExpanded,
    toggle,
    expand,
    collapse
  }
}