<template>
  <li class="menu-link relative">
    <button
      class="text w-full text-left px-3 py-4 text-menu text-[#f9f0f0] rounded-lg hover:bg-[#C5383A] focus:outline-none flex items-center dark:hover:bg-custom-gray col-white_black:hover:bg-[#5B5B5B] col-black_white:hover:bg-[#D9D9D9]"
      @click="toggleSubmenu"
    >
      {{ title }}

      <img
        :src="white_treugolnik"
        alt="иконка стрелки"
        class="treugolnik w-[20px] h-[13px] arrow-icon arrow-norm ml-2 transition-transform duration-500"
      />
      <img
        :src="white_treugolnik"
        alt="иконка стрелки"
        class="treugolnik arrow-icon arrow-white w-[20px] h-[13px] ml-2 transition-transform duration-500"
      />

      <img
        :src="black_treugolnik"
        alt="иконка стрелки"
        class="treugolnik arrow-icon arrow-black w-[20px] h-[13px] ml-2 transition-transform duration-500"
      />
    </button>

    <ul v-show="isOpen" class="ml-4 space-y-1">
      <li v-for="(item, index) in items" :key="index">
        <RouterLink
          :to="item.href"
          class="text block text-[#f9f0f0] punct inline-block w-full px-3 py-4 rounded-lg dark:hover:bg-custom-gray hover:bg-[#C5383A] col-white_black:hover:bg-[#5B5B5B] col-black_white:hover:bg-[#D9D9D9]"
          @click="closeSubmenu"
        >
          {{ item.label }}
        </RouterLink>
      </li>
    </ul>
  </li>
</template>

<script setup>
import white_treugolnik from "@/assets/img/statika/treugolnik.png";
import black_treugolnik from "@/assets/img/statika/treugolnik2.png";
import { ref } from "vue";

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  items: {
    type: Array,
    required: true,
    default: () => [],
  },
});

const isOpen = ref(false);

const toggleSubmenu = () => {
  isOpen.value = !isOpen.value;
};

const closeSubmenu = () => {
  isOpen.value = false;
};
</script>

<style>
@media (max-width: theme("screens.mg")) {
  .treugolnik {
    width: 15px;
    height: 10px;
  }
}
</style>
