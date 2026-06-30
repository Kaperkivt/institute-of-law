<template>
  <li class="menu-link relative group">
    <RouterLink
      :to="link"
      class="punct inline-block w-full px-3 py-4 rounded-lg z-10 hover:bg-[#C5383A] dark:hover:bg-custom-gray col-white_black:hover:bg-[#5B5B5B] col-black_white:hover:bg-[#D9D9D9]"
    >
      <span class="text text-menu text20 z-10"> {{ title }} </span>
    </RouterLink>
  </li>
</template>

<script setup>
const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  link: {
    type: String,
    required: true,
  },
});
</script>
