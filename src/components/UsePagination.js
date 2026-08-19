import { useRoute, useRouter } from 'vue-router'
import { ref, computed, watch } from 'vue'

export function UsePagination(data, pageSize) {

    const router = useRouter()
    const route = useRoute()

    const currentPage = ref(
        Number(route.query.page) || 1
    )

    const noOfPages = computed(() => {
        return Math.ceil(data.value.length / pageSize)
    })

    const pages = computed(() => {
        return Array.from(
            { length: noOfPages.value },
            (_, index) => index + 1
        )
    })

    const paginatedPosts = computed(() => {
        const start =(currentPage.value - 1) * pageSize
        const end =start + pageSize
        return data.value.slice(start, end)
    })

    function prevPages() {
        if (currentPage.value > 1) {
            currentPage.value--
            router.push({
                query: {
                    ...route.query,
                    page: currentPage.value
                }
            })
        }
    }

    function nextPages() {
        if (currentPage.value < noOfPages.value) {
            currentPage.value++
            router.push({
                query: {
                    ...route.query,
                    page: currentPage.value
                }
            })
        }
    }

    watch(
        () => route.query.page,
        (newPage) => {
            const page = Number(newPage) || 1
            if (
                page >= 1 &&
                page <= noOfPages.value
            ) {
                currentPage.value = page
            } else {
                currentPage.value = 1
            }
        }
    )

    watch(
        noOfPages,
        (newTotal) => {

            if (newTotal === 0) {
                currentPage.value = 1
                return
            }

            if (currentPage.value > newTotal) {

                currentPage.value = newTotal

                router.push({
                    query: {
                        ...route.query,
                        page: newTotal
                    }
                })

            }

        }
    )

    return {
        paginatedPosts,
        currentPage,
        pages,
        noOfPages,
        prevPages,
        nextPages
    }
}