<template>
  <div
    class="flex flex-col w-full justify-center items-center col-white_black:bg-black"
  >
    <!-- ХЛЕБНЫЕ КРОШКИ -->
    <div class="bc w-full my-12 max-sm:my-8">
      <BreadCrumbs :items="breadcrumbs" />
    </div>
    <div class="flex flex-col w-8/12">
      <!-- ЗАГОЛОВКИ -->
      <div class="headline w-8/12 mx-auto">
        <h1
          class="main-heading text-custom-gray text-center font-semibold dark:text-white"
        >
          Заочная форма обучения
        </h1>
      </div>
    </div>
    <div class="spravki w-8/12 mt-12">
      <!--РАСПИСАНИЕ ЗАНЯТИЙ-->
      <div
        class="grafiks flex w-fit py-8 col-black_white:bg-white col-white_black:bg-black max-md:py-0"
      >
        <div class="grafik flex flex-col">
          <div class="list flex flex-col gap-6 mt-8 max-md:mt-0">
            <a
              v-for="graf in filesPDF"
              :key="graf.id"
              target="_blank"
              :href="getFullFileUrl(graf.file)"
              class="subtitle text-custom-gray font-medium tracking-wide hover:underline dark:text-white"
            >
              {{ graf.name }}
            </a>
          </div>
        </div>
      </div>
    </div>
    <div class="flags flex w-8/12 mb-20 z-30 justify-center mt-12">
      <div class="grid grid-cols-3 gap-2 max-md:grid-cols-2">
        <!-- Скелетоны во время загрузки -->
        <template v-if="loading">
          <!-- Скелетон для изображения -->
          <div
            class="w-full h-[200px] bg-gray-200 rounded-lg border-2 border-gray-300 animate-pulse dark:bg-gray-700 dark:border-gray-600"
          ></div>

          <!-- Скелетоны для кнопок -->
          <Button v-for="i in 7" :key="i" :loading="true" />
          <!-- Скелетон для изображения -->
          <div
            class="w-full h-[200px] bg-gray-200 rounded-lg border-2 border-gray-300 animate-pulse dark:bg-gray-700 dark:border-gray-600"
          ></div>
        </template>
        <template v-else>
          <!-- Ряд 1 -->
          <img
            v-if="distanceImages.length > 0"
            :src="getFullImageUrl(distanceImages[0].image_url) || zaglushka"
            class="w-full h-[200px] object-cover rounded-lg border-2 border-custom-gray img-off:hidden"
          />

          <router-link
            :to="{ name: 'trainig', query: { from: 'zao' } }"
            class="inline-block"
          >
            <Button :id="0" infforstudents="Заказать справку об обучении" />
          </router-link>
          <router-link
            :to="{ name: 'performance', query: { from: 'zao' } }"
            class="inline-block"
          >
            <Button :id="1" infforstudents="Заказать справку об успеваемости" />
          </router-link>

          <!-- Ряд 2 -->
          <router-link :to="{ name: 'helpcall' }" class="inline-block">
            <Button :id="2" infforstudents="Заказать справку вызов" />
          </router-link>
          <router-link
            :to="{ name: 'schedule', query: { from: 'zao' } }"
            class="inline-block"
          >
            <Button :id="3" infforstudents="Записаться на пересдачу" />
          </router-link>
          <router-link
            :to="{ name: 'manuals', query: { from: 'zao' } }"
            class="inline-block"
          >
            <Button :id="4" infforstudents="Методические пособия" />
          </router-link>

          <!-- Ряд 3 -->
          <router-link
            :to="{
              name: 'schedule',
              query: { from: 'zao' },
              hash: '#retake-schedule',
            }"
            class="inline-block"
          >
            <Button :id="5" infforstudents="Расписание пересдач" />
          </router-link>
          <router-link
            :to="{
              name: 'schedule',
              query: { from: 'zao' },
              hash: '#call-schedule',
            }"
            class="inline-block"
          >
            <Button :id="6" infforstudents="Расписание звонков" />
          </router-link>
          <img
            v-if="distanceImages.length > 0"
            :src="getFullImageUrl(distanceImages[1].image_url) || zaglushka"
            class="w-full h-[200px] object-cover rounded-lg border-2 border-custom-gray max-md:col-span-2 img-off:hidden"
          />
        </template>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import axios from "axios";
import Button from "./Button.vue";
import BreadCrumbs from "../BreadCrumbs.vue";
import zaglushka from "@/assets/img/statika/zaglushka.png";

const breadcrumbs = [
  {
    text: "Студентам Заочное",
    to: { name: "students" },
  },
];

const getFullFileUrl = (filePath) => {
  if (!filePath) return "";
  if (filePath.startsWith("http")) return filePath;
  return `${import.meta.env.VITE_API_URL}${filePath}`;
};

const getFullImageUrl = (filePath) => {
  if (!filePath) return "";
  if (filePath.startsWith("http")) return filePath;
  return `${import.meta.env.VITE_API_URL}${filePath}`;
};

const loading = ref(true);
const error = ref(null);
const zaochnoFile1 = ref(null);
const zaochnoFile2 = ref(null);
const filesPDF = ref([]);
const distanceImages = ref([]);

const fetchFiles = async () => {
  try {
    loading.value = true;
    error.value = null;

    const [pdfResponse, imagesResponse] = await Promise.all([
      // PDF файлы
      axios.get(`${import.meta.env.VITE_API_URL}/files/other-distance/`),

      // Изображения
      axios.get(`${import.meta.env.VITE_API_URL}/files/images_distance/`),
    ]);

    filesPDF.value = pdfResponse.data || [];
    distanceImages.value = imagesResponse.data || [];
  } catch (err) {
    error.value =
      err.response?.data?.detail ||
      err.message ||
      "Не удалось загрузить информацию";
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchFiles();
});
</script>

<style>
@media (max-width: theme("screens.mg")) {
  .spravki,
  .flags {
    width: 90%;
  }
}
</style>
