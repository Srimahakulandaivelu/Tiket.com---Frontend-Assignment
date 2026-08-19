import { ref, watch, onBeforeUnmount } from 'vue'

export function useDebounce(source, delay = 500) {

  const debouncedValue = ref(source.value)

  let timer

  watch(source, (newValue) => {

    clearTimeout(timer)

    timer = setTimeout(() => {
      debouncedValue.value = newValue
    }, delay)

  })

  onBeforeUnmount(() => {
    clearTimeout(timer)
  })

  return debouncedValue
}