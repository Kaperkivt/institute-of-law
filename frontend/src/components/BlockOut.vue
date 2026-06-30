<template>
  <div
    class="border1 container w-full rounded-lg py-4 max-sm:border min-h-[140px]"
  >
    <!-- прелоудер -->
    <div v-if="isLoading" class="animate-pulse w-full">
      <div class="p-3">
        <div
          class="h-8 bg-gray-300 dark:bg-gray-600 rounded w-3/4 col-white_black:bg-gray-700"
        ></div>
      </div>

      <div class="ml-3 px-2 space-y-3 mt-2">
        <div
          class="h-6 bg-gray-300 dark:bg-gray-600 rounded w-full col-white_black:bg-gray-700"
        ></div>
        <div
          class="h-6 bg-gray-300 dark:bg-gray-600 rounded w-5/6 col-white_black:bg-gray-700"
        ></div>
        <div
          class="h-6 bg-gray-300 dark:bg-gray-600 rounded w-4/6 col-white_black:bg-gray-700"
        ></div>
      </div>
    </div>

    <template v-else>
      <a
        v-if="fileUrl"
        :href="fileUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="block hover:opacity-90 transition-opacity"
      >
        <h2
          class="subtitle text-name  text-[#525052] font-bold p-3 dark:text-white"
        >
          {{ name }}
        </h2>
        <div
          class="text text-description text-container px-2 text-custom-gray font-inter ml-3 dark:text-white line-clamp-5"
          v-html="description"
        ></div>
      </a>

      <router-link v-else :to="linkPath">
        <h2
          class="text2 text-name text-[30px] text-[#525052] font-bold p-3 dark:text-white"
        >
          {{ name }}
        </h2>
        <div
          class="text text-description text-container px-2 text-[24px] text-custom-gray font-inter ml-3 dark:text-white line-clamp-5"
          v-html="description"
        ></div>
      </router-link>
    </template>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  id: { type: Number, required: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  basePath: { type: String, default: "/events" },
  fileUrl: { type: String, required: false },
  isLoading: { type: Boolean, default: false },
});

const linkPath = computed(() => `${props.basePath}/${props.id}`);
</script>
