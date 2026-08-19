<script setup>
    import { ref } from "vue"

    const searchText = ref("")
    const emit = defineEmits(["update:modelValue"])

    let timer

    function handleInput(){
        console.log("Timer has been called")
        clearTimeout(timer)

        timer = setTimeout(() => {
            emit("update:modelValue", searchText.value)
        }, 500)
    }
</script>

<template>
    <input type="text" placeholder="Search here" v-model="searchText" @input="handleInput"/>
</template>

<style scoped>
input {
  width: 300px;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  font-size: 16px;
}
</style>



