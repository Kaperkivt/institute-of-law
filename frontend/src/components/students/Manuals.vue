<template>
  <div class="container-event min-h-screen col-white_black:bg-black">
    <div class="w-full flex mb-16 justify-center items-center">
      <div class="w-full mx-auto z-10">
        <!--ХЛЕБНЫЕ КРОШКИ-->
        <div class="bc w-full my-12 max-sm:my-8">
          <BreadCrumbs :items="breadcrumbs" />
        </div>

        <div
          class="main-heading heading text-custom-gray text-4xl w-8/12 mx-auto text-center font-semibold dark:text-white"
        >
          Методические пособия
        </div>
    <div v-if="grafs.length > 0"
        class="grafiks flex w-full justify-center py-8 dark:bg-custom-gray col-black_white:bg-white  col-white_black:bg-black"
      >
        <div class="grafik w-8/12 flex flex-col max-md:w-[90%] ">
          <div class="list flex flex-col gap-6 mt-8 max-md:mt-0">
            <a
              v-for="graf in grafs"
              :key="graf.id"
              target="_blank"
              :href="getFullFileUrl(graf.file)"
              class="subtitle2 text-custom-gray tracking-wide hover:underline"
            >
              {{ graf.name }}
            </a>
          </div>
        </div>
      </div>
      <div v-else class="empty">
      <Empty title="Методических пособий пока нет"></Empty>
      </div>
      </div>
    </div>
  </div>
</template>Ы

<script setup>
import { ref, onMounted } from "vue";  
import BreadCrumbs from "../BreadCrumbs.vue";
import axios from "axios";
import Empty from "../Empty.vue";

const breadcrumbs = [
  {
    text: "Студентам Заочное",
    to: { name: "zaochno" },
  },
  {
    text: "Методические пособия",
    to: null,
  },
];


const getFullFileUrl = (filePath) => {
  if (!filePath) return "";
  if (filePath.startsWith("http")) return filePath;
  return `${import.meta.env.VITE_API_URL}${filePath}`;
};

const loading = ref(true);
const error = ref(null);
const grafs = ref([]);

const fetchFiles = async () => {
  try {
    loading.value = true;
    error.value = null;
    const response2 = await axios.get(
      `${import.meta.env.VITE_API_URL}/files/?filter=method_pos`,
    );
    grafs.value = response2.data;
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
</script>

<style>
@media (max-width: theme("screens.mg")) {

  .grafik {
    width: 90%;
  }
}


</style>