<template>
  <div
    class="border1 container w-full rounded-lg py-4 col-white_black:bg-black max-md:p-0 max-md:border max-md:m-0"
  >
    <!--ПРЕЛОАДЕР-->
    <div v-if="isLoading" class="animate-pulse bg-gray-100 w-full">
      <div class="p-3">
        <div
          class="h-4 bg-gray-500 dark:bg-gray-600 rounded w-3/4 col-white_black:bg-gray-600"
        ></div>
      </div>
      <div class="ml-3 px-2 space-y-3 gap-8">
        <div
          class="h-6 bg-gray-300 dark:bg-gray-600 rounded w-full col-white_black:bg-gray-600"
        ></div>
        <div
          class="h-6 bg-gray-300 dark:bg-gray-600 rounded w-5/6 col-white_black:bg-gray-600"
        ></div>
        <div
          class="h-6 bg-gray-300 dark:bg-gray-600 rounded w-4/6 col-white_black:bg-gray-600"
        ></div>
      </div>
    </div>

    <div class="div flex" v-else>
      <router-link :to="linkPath">
        <h2
          class="subtitle   text-[#525052] font-bold p-3 dark:text-white"
        >
          {{ name }}
        </h2>
        <div
          class="text  text-container px-2  text-custom-gray font-inter ml-3 dark:text-white line-clamp-5"
          v-html="description"
        ></div>
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
const props = defineProps({
  id: {
    type: [Number, String],
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  basePath: {
    type: String,
    default: "/events",
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
});
const linkPath = computed(() => `${props.basePath}/${props.id}`);

console.log("Block props:", {
  id: props.id,
  basePath: props.basePath,
  linkPath: `${props.basePath}/${props.id}`,
});
</script>

<style>
.container {
  cursor: pointer;
  width: 100%;
  margin: 0;
  position: relative;
  transition: box-shadow 0.3s;
}
.container:hover {
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

@media (max-width: 1300px) {
  .text-name {
    font-size: 24px;
  }

  .text-description {
    font-size: 20px;
  }
}

@media (max-width: 639px) {
  .text {
    font-size: 14px;
    line-height: 1.4;
  }
}
</style>
