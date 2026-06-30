<template>
  <div
    class="border1 block h-[400px] w-full min-w-[240px] mt-12 relative overflow-hidden rounded-lg group img-off:border-2 img-off:border-custom-gray"
  >
    <!--ПРЕЛОАДЕР-->
    <div
      v-if="isLoading"
      class="absolute inset-0 animate-pulse rounded-lg overflow-hidden"
    >
      <div
        class="w-full h-full bg-gray-200 dark:bg-gray-700 col-white_black:bg-gray-600"
      ></div>
      <div
        class="absolute bottom-0 left-0 w-full h-[175px] bg-gray-300/80 dark:bg-gray-800/80 col-white_black:bg-gray-700/80 p-6 flex flex-col items-center justify-center gap-4"
      >
        <div
          class="h-6 bg-gray-400 dark:bg-gray-600 rounded w-3/4 col-white_black:bg-gray-600"
        ></div>
        <div
          class="h-10 bg-gray-400 dark:bg-gray-600 rounded w-[140px] col-white_black:bg-gray-600"
        ></div>
      </div>
    </div>

    <div class="flex flex-col newsblock h-full" v-else>
      <img
        :src="getImageUrl"
        :alt="name"
        class="img_off_on h-full object-cover"
      />
      <div
        class="absolute bottom-0 w-full bg-[#4E4D4E]/85 text-white p-6 h-[175px] transition-all duration-500 group-hover:h-full group-hover:bg-[#4E4D4E]/95 col-black_white:bg-white col-black_white:hover:bg-white col-white_black:bg-black col-white_black:hover:bg-black max-sm:bg-[#4E4D4E]"
      >
        <div
          class="flex flex-col h-full items-center text-center transition-all duration-500"
          :class="{
            'justify-center': true,
            'group-hover:justify-center': false,
          }"
        >
          <h3
            class="text mb-16 line-clamp-2 transition-[transform] duration-1000 group-hover:line-clamp-none"
          >
            {{ name }}
          </h3>
          <button
            class="text border1 absolute flex justify-center bottom-4 text-white min-w-[140px] border mx-auto border-white px-6 py-3 rounded-lg group-hover:opacity-100 transition-all duration-500"
          >
            <router-link :to="`/${previous_page}/${id}/`" class="text"
              >подробнее</router-link
            >
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import zagkushka from "@/assets/img/statika/zaglushka.png";

const props = defineProps({
  id: {
    type: Number,
    required: true,
  },

  main_image: {
    type: String,
    required: false,
    default: null,
  },

  image: {
    type: [String, Object],
    required: false,
    default: null,
  },

  images: {
    type: Array,
    required: false,
    default: () => [],
  },
  name: {
    type: String,
    required: true,
  },

  documents: {
    type: Array,
    required: false,
    default: () => [],
  },
  date_public: {
    type: String,
    required: false,
    default: "",
  },
  previous_page: {
    type: String,
    required: true,
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
});

const getImageUrl = computed(() => {
  if (props.main_image) {
    return props.main_image.startsWith("http")
      ? props.main_image
      : `${import.meta.env.VITE_API_URL}${props.main_image}`;
  }

  if (props.image) {
    return props.image;
  }
  return zagkushka;
});
</script>

<style>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-box-orient: vertical;

  overflow: hidden;
}

.no-clamp {
  overflow: visible;
}
</style>
