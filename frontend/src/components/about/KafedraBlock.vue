<template>
  <div
    class="kafedra w-full relative items-center mt-4 max-sm:mt-2 max-sm:border-t max-sm:border-t-gray-300"
  >
    <div
      class="image-container flex flex-row w-full rounded-lg mt-4 p-4 max-sm:p-0"
    >
      <!--РЕЖИМ ЗАГРУЗКИ -->
      <div v-if="isLoading" class="flex flex-row w-full animate-pulse">
        <div
          class="w-[190px] h-56 flex-shrink-0 bg-gray-300 dark:bg-gray-600 col-white_black:bg-gray-700 rounded-lg max-sm:hidden"
        ></div>

        <div class="rounded-lg w-full flex">
          <div class="flex flex-col ml-4 pr-4 w-full justify-center">
            <div
              class="h-8 bg-gray-300 dark:bg-gray-600 rounded w-3/4 col-white_black:bg-gray-700 mb-3"
            ></div>

            <div class="space-y-2 mb-3">
              <div
                class="h-5 bg-gray-300 dark:bg-gray-600 rounded w-full col-white_black:bg-gray-700"
              ></div>
              <div
                class="h-5 bg-gray-300 dark:bg-gray-600 rounded w-5/6 col-white_black:bg-gray-700"
              ></div>
              <div
                class="h-5 bg-gray-300 dark:bg-gray-600 rounded w-4/6 col-white_black:bg-gray-700"
              ></div>
            </div>

            <div
              class="h-5 bg-gray-300 dark:bg-gray-600 rounded w-1/2 col-white_black:bg-gray-700"
            ></div>
          </div>
        </div>
      </div>

    <!--ЗАГРУЗИЛОСЬ-->
      <template v-else>
        <div
          class="image w-[190px] flex-shrink-0 img-off:bg-custom-gray max-sm:hidden"
        >
          <img
            :src="image || zaglushka"
            class="img_off_on image_border w-auto h-56 object-cover rounded-lg max-sm:h-[160px]"
            alt="Кафедра"
          />
        </div>

        <div class="rounded-lg w-full flex">
          <div class="flex flex-col ml-4 pr-4 w-full">
            <router-link :to="`/about/kafedra/${id}`" class="block mb-2 group">
              <span
                class="text text-content text-custom-gray subtitle2 font-medium group-hover:underline dark:text-white"
              >
                {{ name }}
              </span>
            </router-link>
            <div
              v-if="decodedDescription"
              v-html="decodedDescription"
              class="text text-content2 text-custom-gray text-justify leading-relaxed mt-2 dark:text-white line-clamp-4"
            ></div>
            <div
              class="text text-custom-gray font-medium text-justify mt-2 text-left dark:text-white"
            >
              <span class="text text-content2 text-zav"
                >Заведующий кафедрой: {{ additionalText }}</span
              >
            </div>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import zaglushka from "@/assets/img/statika/zaglushka.png";

const props = defineProps({
  id: { type: Number, required: true },
  name: { type: String, required: true },
  image: { type: String, default: null },
  description: { type: String, default: "" },
  additionalText: { type: String, default: "" },
  head: { type: Object, default: null },
  isLoading: { type: Boolean, default: false },
});

const decodedDescription = computed(() => {
  if (!props.description) return "";
  const txt = document.createElement("textarea");
  txt.innerHTML = props.description;
  return txt.value;
});
</script>

<style>
@media (max-width: 1300px) {
  .text-content {
    font-size: 18px;
  }
  .text-content2 {
    font-size: 16px;
  }
  .text-zav {
    font-size: 18px;
  }
}
</style>
