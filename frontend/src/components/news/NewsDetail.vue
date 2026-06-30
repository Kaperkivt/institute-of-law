<template>
  <div class="container-event p-2 col-white_black:bg-black min-h-screen">
    <div class="w-full flex mb-16 justify-center items-center">
      <!-- ЗАГРУЗКА -->
      <div v-if="loading" class="text-2xl text-center my-20">
        Загрузка новости...
      </div>

      <!-- НОВОСТЬ НЕ НАЙДЕНА (404)-->
      <NotFound
        v-else-if="isNotFound"
        code="404"
        title="Новость не найдена"
        message="Возможно, она была удалена или вы ошиблись в адресе."
        link-to="/news"
        button-text="← Вернуться к списку новостей"
      />

      <!--СОСТОЯНИЕ ОШИБКИ ОТ СЕРВЕРА-->
      <StateError v-else-if="error" :message="error" @retry="fetchNews" />

      <div v-else-if="newsItem" class="w-full mx-auto z-10">
        <!-- ХЛЕБНЫЕ КРОШКИ -->
        <div class="bc w-full my-12 max-sm:my-8">
          <BreadCrumbs :items="breadcrumbs" />
        </div>

        <!--ЗАГОЛОВОК-->
        <div
        class="flex heading items-center justify-center mx-auto mb-12 w-9/12 max-sm:w-full"
        style="container-type: inline-size"
        >
          <h1
            class="main-heading text-custom-gray text-[clamp(1rem,5cqi,2rem)] text-center font-semibold dark:text-white"
          >
            {{ newsItem.name }}
          </h1>
        </div>



        <div v-if="newsItem.images.length > 0" class="mt-4">
          <Carusel
            v-if="newsItem?.images?.length"
            :images="newsItem.images"
          ></Carusel>
        </div>

        <div
          class="text content inf_news w-8/12 mx-auto mt-4 text-2xl font-medium text-custom-gray dark:text-white"
          v-html="sanitizedDescription"
        ></div>
        <div class="info" v-if="newsItem?.documents?.length > 0">
          <div
            class="text content font-inter text-custom-gray text-[20px] mt-4 w-8/12 flex mx-auto dark:text-white"
          >
            <strong>Информация для студентов:</strong>
          </div>

          <div
            class="content flex flex-wrap gap-4 mt-8 justify-between w-8/12 mx-auto"
          >
            <PdfBlock
              v-for="doc in newsItem.documents"
              :key="doc.id"
              :id="doc.id"
              :fileUrl="getFullUrl(doc.url)"
              :infforstudents="doc.infforstudents"
              :name="doc.name"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from "vue";
import { useRoute } from "vue-router";
import axios from "axios";
import DOMPurify from "dompurify";

import NotFound from "../NotFound.vue";
import Carusel from "@/components/CaruselEvents.vue";
import BreadCrumbs from "../BreadCrumbs.vue";
import PdfBlock from "../PdfBlock.vue";
import StateError from "../StateError.vue";

import { getUserErrorMessage } from "@/composables/errorMapper";

const route = useRoute();

const loading = ref(true);
const isNotFound = ref(false);
const newsItem = ref(null);
const error = ref(null);

const sanitizedDescription = computed(() => {
  const text = newsItem.value?.description || "";
  const decoded = text
    .replace(/&nbsp;/g, " ")
    .replace(/&laquo;/g, "«")
    .replace(/&raquo;/g, "»")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#39;/g, "'");
  return DOMPurify.sanitize(decoded);
});

const getFullUrl = (relativePath) => {
  if (!relativePath) return "";
  const path = relativePath.startsWith("/") ? relativePath : `/${relativePath}`;
  return `${import.meta.env.VITE_API_URL}${path}`;
};

const fetchNews = async () => {
  loading.value = true;
  isNotFound.value = false;
  newsItem.value = null;
  error.value = null;

  try {
    const response = await axios.get(`${import.meta.env.VITE_API_URL}/news/${route.params.id}/`);
    newsItem.value = response.data;
  } catch (err) {
    console.error("[NewsDetail] Fetch failed:", err);
    if (err.response?.status === 404) {
      isNotFound.value = true;
    } else {
      error.value = getUserErrorMessage(err);
    }
  } finally {
    loading.value = false;
  }
};

const breadcrumbs = computed(() => [
  { text: "Новости", to: { name: "news" } },
  { text: "Страница новости", to: null },
]);

onMounted(() => {
  fetchNews();
});

watch(
  () => route.params.id,
  (newId) => {
    if (newId) fetchNews();
  },
);
</script>

<style>
.inf_news p {
  margin-bottom: 1.25rem;
  line-height: 1.6;
}

.inf_news p:last-child {
  margin-bottom: 0;
}

@media (max-width: 1602px) {
  .redline {
    top: 555px;
  }
}
@media (max-width: theme("screens.mg")) {
  .content {
    width: 90%;
  }
}
</style>
