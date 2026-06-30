<template>
  <div class="conteiner w-full pb-12 p-2 min-h-screen col-white_black:bg-black">
    <!-- ХЛЕБНЫЕ КРОШКИ -->
    <div class="bc w-full my-12 max-sm:my-8">
      <BreadCrumbs :items="breadcrumbs" />
    </div>

    <div class="news-blok flex flex-col w-9/12 mx-auto">
      <h1
        class="main-heading text-custom-gray text-5xl text-center font-semibold dark:text-white"
      >
        Новости института
      </h1>

      <!-- Состояние загрузки -->
      <div v-if="loading" class="text-center mt-12 text-custom-gray">
        <div
          class="list-news grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full items-center"
        >
          <NewsBlock v-for="i in 4" :key="`skeleton-${i}`" :is-loading="true" />
        </div>
      </div>

      <!-- Состояние ошибки -->
      <StateError v-else-if="error" :message="error" @retry="fetchNews" />

      <!-- ПУСТОЕ СОСТОЯНИЕ -->
      <div v-else-if="news.length === 0" >
        <Empty  title="новостей пока нет"> </Empty>
      </div>

      <div
        v-else
        class="list-news grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-md:flex max-md:flex-col max-md:items-center"
      >
        <NewsBlock
          v-for="item in news"
          :key="item.id"
          :id="item.id"
          :main_image="item.main_image"
          :images="item.images"
          :documents="item.documents"
          :name="item.name"
          :date_public="item.date_public"
          :previous_page="previous_page"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, onUnmounted } from "vue";
import axios from "axios";
import NewsBlock from "./NewsBlock.vue";
import BreadCrumbs from "../BreadCrumbs.vue";
import StateError from "../StateError.vue";
import Empty from "../Empty.vue";
import { getUserErrorMessage } from "@/composables/errorMapper";


const previous_page = "news";
const breadcrumbs = [
  {
    text: "Новости",
    to: { name: "news" },
  },
];

const news = ref([]);
const loading = ref(true);
const error = ref(null);
const showLoader = ref(false);
let loaderTimer = null;

watch(loading, (isLoading) => {
  if (isLoading) {
    loaderTimer = setTimeout(() => {
      if (loading.value) showLoader.value = true;
    }, 1000);
  } else {
    clearTimeout(loaderTimer);
    showLoader.value = false;
  }
});

onUnmounted(() => clearTimeout(loaderTimer));

const fetchNews = async () => {
  try {
    loading.value = true;
    error.value = null;
    const response = await axios.get(`${import.meta.env.VITE_API_URL}/news/`);
    news.value = response.data;
  } catch (err) {
    error.value = getUserErrorMessage(err);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchNews();
});
</script>

<style>
@media (max-width: theme("screens.mg")) {
  .news-blok {
    width: 90%;
  }
}
</style>
