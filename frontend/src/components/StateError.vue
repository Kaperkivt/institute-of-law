<template>
  <div
    role="alert"
    aria-live="assertive"
    class="flex flex-col w-full items-center mt-12 p-6 gap-8 rounded-lg text-center col-white_black:bg-black col-black_white:bg-[#F2F2F2] bg-red-50 border-red-200 dark:bg-[#F2F2F2]"
  >
    <h2 class="subtitle font-bold text-red-700 mb-2 dark:text-black">
      Ошибка загрузки
    </h2>
    <p class="text text-red-600 mb-4 dark:text-black">
      {{ message }}
    </p>
    <button
      @click="$emit('retry')"
      class="text px-6 w-fit py-3 bg-custom-red text-white rounded-lg hover:bg-red-700 transition dark:text-white dark:bg-custom-gray col-black_white:bg-white col-white_black:border-2 col-white_black:bg-black"
    >
      Повторить попытку
    </button>
  </div>
</template>

<script setup>
defineProps({
  message: {
    type: String,
    required: true,
    default: "",
  },
});

defineEmits(["retry"]);
</script>
