<template>
  <!-- ПУСТОЕ СОСТОЯНИЕ -->
  <div
    class="flex flex-col w-full mt-12 p-8 gap-8 items-center rounded-lg text-center col-white_black:bg-black"
  >
    <h2 class="subtitle font-bold text-custom-gray dark:text-white">
      {{ title }}
    </h2>
    <p
      class="subtitle text-custom-gray font-medium text-center opacity-[80%] dark:text-white"
    >
      {{ subtitle }}
    </p>
    <router-link
      v-if="linkTo"
      :to="linkTo"
      class="border-2 text w-fit border-custom-gray rounded-lg px-5 py-2 text-custom-gray font-semibold bg-[#F6A634] hover:opacity-80 transition-colors duration-200 dark:bg-custom-black dark:text-white col-black_white:bg-white col-white_black:bg-black col-white_black:text-white"
    >
      {{ linkText }}
    </router-link>
  </div>
</template>

<script setup>
const props = defineProps({
  title: {
    type: String,
    default: "",
  },
  subtitle: {
    type: String,
    default: "Загляните позже — мы обязательно добавим новые события",
  },
  linkTo: {
    type: String,
    default: "/",
  },
  linkText: {
    type: String,
    default: "← На главную страницу",
  },
});
</script>
