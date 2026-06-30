<template>
  <div class="group relative flex flex-row items-center">
    <button class="text font-medium text-[#ffff] flex">
      {{ title }}
    </button>
    <img
      :src="white_treugolnik"
      alt="иконка стрелки"
      class="w-[20px] h-[13px] arrow-icon arrow-norm ml-2 transition-transform duration-500 group-hover:rotate-180"
    />
    <img
      :src="white_treugolnik"
      alt="иконка стрелки"
      class="arrow-icon arrow-white w-[20px] h-[13px] ml-2 transition-transform duration-500 group-hover:rotate-180"
    />

    <img
      :src="black_treugolnik"
      alt="иконка стрелки"
      class="arrow-icon arrow-black w-[20px] h-[13px] ml-2 transition-transform duration-500 group-hover:rotate-180"
    />

    <ul
      class="absolute left-1/2 transform -translate-x-1/2 mt-32 w-60 bg-[#ad282a] shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 dark:bg-[#646464] acc-medium:mt-[148px] acc-large:mt-[148px]"
    >
      <li v-for="(item, index) in items" :key="index">
        <RouterLink
          :to="item.href || '#'"
          class="text block px-4 py-2 font-medium text20 text-[#fff] hover:bg-[#B93E3F] dark:hover:bg-custom-gray col-black_white:bg-white col-black_white:hover:bg-[#D9D9D9] col-white_black:bg-black col-white_black:hover:bg-[#5B5B5B]"
        >
          {{ item.label }}
        </RouterLink>
      </li>
    </ul>
  </div>
</template>

<script setup>
import white_treugolnik from "@/assets/img/statika/treugolnik.png";
import black_treugolnik from "@/assets/img/statika/treugolnik2.png";

defineProps({
  title: {
    type: String,
    required: true,
  },
  items: {
    type: Array,
    required: true,
  },
});
</script>
