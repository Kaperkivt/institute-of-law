<template>
  <div class="conteiner w-full mb-12">
    <div
      class="headline flex flex-col items-center justify-center my-auto py-20 text-center mt-24"
    >
      <div
        class="block404  flex text-custom-gray text-[15vw] justify-center items-center font-seimbold mx-auto leading-none whitespace-nowrap w-1/2 overflow-hidden absolute opacity-5 dark:text-white"
      >
        {{ code }}
      </div>
      <div
        class="messerorr flex flex-col w-full gap-8 mx-auto justify-center items-center z-10"
      >
        <h1
          class="text-custom-gray subtitle font-bold text-4xl text-center mt-4 dark:text-white"
        >
          {{ title }}
        </h1>
        <h2
          class="text-custom-gray subtitle font-medium text-2xl text-center mt-4 opacity-[80%] dark:text-white"
        >
          {{ message }}
        </h2>
        <router-link
          :to="linkTo"
          class="border-2 w-fit border-custom-gray rounded-lg px-5 py-2 text-lg text-custom-gray font-semibold bg-[#F6A634] hover:opacity-80 transition-colors duration-200 dark:bg-custom-black dark:text-white  col-black_white:bg-white col-white_black:bg-black col-white_black:text-white"
        >
          {{ buttonText }}
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  code: {
    type: [String, Number],
    default: "404",
  },

  title: {
    type: String,
    required: true,
  },

  message: {
    type: String,
    required: true,
  },

  linkTo: {
    type: [String, Object],
    required: true,
  },

  buttonText: {
    type: String,
    default: "← Вернуться назад",
  },
});
</script>
