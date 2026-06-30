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
          class="main-heading text-custom-gray text-5xl text-center font-semibold dark:text-white"
        >
          Очная форма обучения
        </h1>
      </div>
    </div>
    <div class="spravki w-8/12 mt-12">
      <!--РАСПИСАНИЕ ЗАНЯТИЙ-->
      <div
        class="grafiks flex w-fit py-8 col-black_white:bg-white col-white_black:bg-black max-md:py-0"
      >
        <div class="grafik flex flex-col">
          <div class="list flex flex-col gap-6 mt-8 max-md:mt-0 max-md:p-2">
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
          <Button v-for="i in 5" :key="i" :loading="true" />
        </template>

        <!-- Реальный контент после загрузки -->
        <template v-else>
          <!-- Ряд 1 -->
          <img
            v-if="distanceImages.length > 0"
            :src="getFullImageUrl(distanceImages[0].image_url) || zaglushka"
            class="w-full h-[200px] object-cover rounded-lg border-2 border-custom-gray img-off:hidden"
          />

          <router-link :to="{ name: 'trainig' }" class="inline-block">
            <Button :id="0" infforstudents="Заказать справку об обучении" />
          </router-link>
          <router-link :to="{ name: 'performance' }" class="inline-block">
            <Button :id="1" infforstudents="Заказать справку об успеваемости" />
          </router-link>

          <!-- Ряд 2 -->
          <router-link
            :to="{ name: 'schedule', query: { from: 'och' } }"
            class="inline-block"
          >
            <Button :id="2" infforstudents="Записаться на пересдачу" />
          </router-link>
          <router-link
            :to="{
              name: 'schedule',
              query: { from: 'och' },
              hash: '#retake-schedule',
            }"
            class="inline-block"
          >
            <Button :id="3" infforstudents="Расписание пересдач" />
          </router-link>
          <router-link
            :to="{
              name: 'schedule',
              query: { from: 'och' },
              hash: '#call-schedule',
            }"
            class="inline-block"
          >
            <Button :id="4" infforstudents="Расписание звонков" />
          </router-link>
        </template>
      </div>
    </div>
    <!--КАЛЕНДАРНЫЕ ГРАФИКИ-->
    <div
      v-if="grafs.length > 0"
      class="grafiks flex w-full bg-custom-red justify-center py-8 dark:bg-custom-gray col-black_white:bg-white border1 col-white_black:bg-black"
    >
      <div class="grafik w-8/12 flex flex-col">
        <div class="subtitle flex mx-auto text-white font-semibold">
          Календарные графики 
        </div>
        <div class="list flex flex-col gap-6 mt-8 mx-auto">
          <a
            v-for="graf in grafs"
            :key="graf.id"
            target="_blank"
            :href="getFullFileUrl(graf.file)"
            class="subtitle2 text-white tracking-wide hover:underline"
          >
            {{ graf.name }}
          </a>
        </div>
      </div>
    </div>

    <!--КУРСОВЫЕ-->
    <div
      v-if="kursovs.length > 0"
      class="kursov flex w-full justify-center py-8"
    >
      <div class="grafik w-8/12 flex flex-col">
        <div
          class="subtitle flex text-custom-gray mx-auto font-semibold dark:text-white"
        >
          Курсовые работы
        </div>
        <div
          v-if="kursovs.length === 0"
          class="text-gray-500 dark:text-gray-400"
        >
          Файлы отсутствуют
        </div>
        <div v-else class="list flex flex-col gap-6 mt-8 mx-auto">
          <a
            v-for="k in kursovs"
            :key="k.id"
            target="_blank"
            :href="getFullFileUrl(k.file)"
            class="subtitle2 tracking-wide text-custom-gray hover:underline dark:text-white"
          >
            {{ k.name }}
          </a>
        </div>
      </div>
    </div>

    <!--ИТОГОВАЯ ГОС АТТЕСТАЦИЯ-->
    <div
      v-if="gias.length > 0"
      class="iga flex w-full justify-center py-8 border1"
    >
      <div class="grafik w-8/12 flex flex-col">
        <div
          class="subtitle flex mx-auto text-custom-gray font-semibold dark:text-white"
        >
          Итоговая государственная аттестация
        </div>
        <div class="list flex flex-col gap-6 mt-8 mx-auto">
          <a
            v-for="g in gias"
            :key="g.id"
            target="_blank"
            :href="getFullFileUrl(g.file)"
            class="subtitle2 tracking-wide text-custom-gray hover:underline dark:text-white"
          >
            {{ g.name }}
          </a>
        </div>
      </div>
    </div>

    <!--ЭЛЕКТРОННЫЕ БИБЛИОТЕКИ-->
    <div
      v-if="libraries.length > 0"
      class="libraries flex w-full justify-center py-8"
    >
      <div class="grafik w-8/12 flex flex-col">
        <div
          class="subtitle flex mx-auto text-custom-gray font-semibold dark:text-white"
        >
          Электронные библиотеки
        </div>
        <div class="list flex flex-col gap-6 mt-8 mx-auto">
          <a
            v-for="l in libraries"
            :key="l.id"
            target="_blank"
            :href="getFullFileUrl(g.file)"
            class="subtitle2 tracking-wide text-custom-gray hover:underline dark:text-white"
          >
            {{ l.name }}
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import BreadCrumbs from "../BreadCrumbs.vue";
import axios from "axios";
import Button from "./Button.vue";
import zaglushka from "@/assets/img/statika/zaglushka.png";

const distanceImages = ref([]);

const getFullImageUrl = (filePath) => {
  if (!filePath) return "";
  if (filePath.startsWith("http")) return filePath;
  return `${import.meta.env.VITE_API_URL}${filePath}`;
};

const breadcrumbs = [
  {
    text: "Студентам Очное",
    to: { name: "students" },
  },
];

const getFullFileUrl = (filePath) => {
  if (!filePath) return "";
  if (filePath.startsWith("http")) return filePath;
  return `${import.meta.env.VITE_API_URL}${filePath}`;
};
const loading = ref(true);
const error = ref(null);
const filesPDF = ref(null);
const grafs = ref([]);
const kursovs = ref([]);
const gias = ref([]);
const libraries = ref([]);

const fetchFiles = async () => {
  try {
    loading.value = true;
    error.value = null;

    const response1 = await axios.get(
      `${import.meta.env.VITE_API_URL}/files/other-full-time/`,
    );
    filesPDF.value = response1.data;

    const response2 = await axios.get(
      `${import.meta.env.VITE_API_URL}/files/?filter=calendar_schedule`,
    );
    grafs.value = response2.data;

    const response3 = await axios.get(
      `${import.meta.env.VITE_API_URL}/files/course-work/`,
    );
    kursovs.value = response3.data;

    const response4 = await axios.get(
      `${import.meta.env.VITE_API_URL}/files/iga/`,
    );
    gias.value = response4.data;

    const response5 = await axios.get(
      `${import.meta.env.VITE_API_URL}/files/biblio/`,
    );
    libraries.value = response5.data;
  } catch (err) {
    error.value =
      err.response?.data?.detail ||
      err.message ||
      "Не удалось загрузить информацию";
  } finally {
    loading.value = false;
  }
};

onMounted(async () => {
  fetchFiles();
});

onMounted(async () => {
  try {
    const response = await axios.get(
      `${import.meta.env.VITE_API_URL}/files/images_distance/`,
    );
    distanceImages.value = response.data;
    console.log("Загружено изображений:", distanceImages.value.length);
  } catch (error) {
    console.error("Ошибка загрузки изображений:", error);
  }
});
</script>

<style>
@media (max-width: theme("screens.mg")) {
  .spravki,
  .flags,
  .grafik {
    width: 90%;
  }
}
</style>
