<template>
  <div
    class="box-achievements w-full flex flex-row bg-red my-4 img-off:border-2 rounded-lg overflow-hidden"
  >
    <div v-if="isLoading" class="flex flex-row w-full animate-pulse">
      <div
        class="w-1/4 min-w-[120px] h-[180px] bg-gray-300 dark:bg-gray-600 col-white_black:bg-gray-700 flex-shrink-0"
      ></div>

      <div class="flex flex-col ml-4 w-3/4 justify-center py-4 gap-3">
        <div
          class="h-6 bg-gray-300 dark:bg-gray-600 rounded w-3/4 col-white_black:bg-gray-700"
        ></div>

        <div
          class="h-5 bg-gray-300 dark:bg-gray-600 rounded w-1/3 col-white_black:bg-gray-700"
        ></div>

        <div class="space-y-2 mt-2">
          <div
            class="h-4 bg-gray-300 dark:bg-gray-600 rounded w-full col-white_black:bg-gray-700"
          ></div>
          <div
            class="h-4 bg-gray-300 dark:bg-gray-600 rounded w-5/6 col-white_black:bg-gray-700"
          ></div>
        </div>
      </div>
    </div>

    <template v-else>
      <div class="image_border img_off_on image flex w-1/4">
        <img :src="image" alt="достижение" class="w-full h-full object-cover" />
      </div>
      <div class="flex flex-col ml-4 w-3/4 py-4">
        <div
          class="text title text-custom-gray font-medium text-justify  mt-2 text-left dark:text-white"
        >
          {{ title }}
        </div>
        <div
          class="text date text-custom-gray font-medium text-justify mt-2 text-left dark:text-white"
        >
          {{ date }}
        </div>
        <div
          v-html="description"
          class="text namesparticipants text-custom-gray font-medium mt-2 text-left dark:text-white"
        ></div>
      </div>
    </template>
  </div>
</template>

<script setup>
defineProps({
  image: { type: String, required: true },
  title: { type: String, required: true },
  date: { type: String, required: true },
  description: { type: String, required: true },
  isLoading: { type: Boolean, default: false },
});
</script>
