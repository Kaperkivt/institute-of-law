<template>
  <div class="flex flex-row w-full justify-center">
    <div class="bread-crumbs flex w-8/12">
      <ol class="flex flex-row flex-wrap items-center">
        <li class="flex flex-row">
          <div
            class="text first-link font-medium text-custom-gray/60 duration-300 hover:text-custom-gray dark:text-white"
          >
         

            <router-link
                :to="{ name: 'main' }"
                class="inline-block object-contain"

              >
                Главная
              </router-link>
          </div>

          <span
            class="text mx-2 font-medium text-custom-gray/60 dark:text-white"
            >—</span
          >
        </li>
        <li v-for="(item, index) in items" :key="index" class="flex flex-row">
          <div v-if="index < items.length - 1">
            <router-link
              v-if="item.to"
              :to="item.to"
              class="text first-link font-medium text-custom-gray/60 duration-300 hover:text-custom-gray dark:text-white"
            >
              {{ item.text }}
            </router-link>

            <span
              v-else
              class="text font-medium  text-custom-gray/60 duration-300 hover:text-custom-gray dark:text-white"
            >
              {{ item.text }}
            </span>
          </div>

          <div v-else>
            <span
              class="text  font-medium text-custom-gray/60 dark:text-white"
            >
              {{ item.text }}
            </span>
          </div>
          <span
            v-if="index < items.length - 1"
            class="text mx-2 font-medium text-custom-gray/60 dark:text-white"
          >
            —
          </span>
        </li>
      </ol>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  items: {
    type: Array,
    required: true,
  },
});
</script>
<style>
@media (max-width: 1150px) {
  .bread-crumbs {
    width: 90%;
  }
}
</style>
