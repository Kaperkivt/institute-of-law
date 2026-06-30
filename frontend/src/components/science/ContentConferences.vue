<template>
  <div class="w-full flex justify-center min-h-screen col-white_black:bg-black">
    <div class="w-full flex flex-col items-center">
      <!-- ХЛЕБНЫЕ КРОШКИ -->
      <div class="bc w-full my-12 max-sm:my-8">
        <BreadCrumbs :items="breadcrumbs" />
      </div>

      <h1
        class="main-heading text-headline mb-12 text-custom-gray text-5xl text-center font-semibold dark:text-white"
      >
        Конференции, семинары, выставки
      </h1>

      <div class="blocks flex flex-col w-9/12">
        <!-- СОСТОЯНИЕ ЗАГРУЗКИ -->
        <div
          v-if="loading"
          class="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mb-12"
        >
          <Block
            v-for="i in 4"
            :key="`skeleton-${i}`"
            :is-loading="true"
            :id="0"
            name=""
            description=""
            base-path="/science/conferences"
          />
        </div>

        <!--СОСТОЯНИЕ ОШИБКИ СЕРВЕРА-->
        <StateError
          v-else-if="error"
          :message="error"
          @retry="fetchConferences"
        />

        <!--ПУСТОЕ СОСТОЯНИЕ-->

        <Empty
          v-else-if="conferences.length === 0"
          title="Конференции, семинары, выставки пока не объявлены"
          link-to="/science"
          link-text="← Другие разделы науки"
        ></Empty>

        <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mb-12">
          <Block
            v-for="c in conferences"
            :key="c.id"
            :id="c.id"
            :name="c.name"
            :description="c.description"
            :file-url="c.linc"
            base-path="/science/conferences"
          />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import Block from "../Block.vue";
import BreadCrumbs from "../BreadCrumbs.vue";
import StateError from "../StateError.vue";
import { getUserErrorMessage } from "@/composables/errorMapper";
import Empty from "../Empty.vue";

const breadcrumbs = [
  { text: "Наука", to: { name: "science" } },
  { text: "Конференции, семинары и выставки", to: { name: "contests" } },
];

// Реактивные состояния
const loading = ref(true);
const error = ref(null);
const conferences = ref([]);

const fetchConferences = async () => {
  loading.value = true;
  error.value = null;

  try {
    const response = await axios.get(
      `${import.meta.env.VITE_API_URL}/conf/?filter=conf_sem_exhib`,
    );
    conferences.value = response.data;
  } catch (err) {
    console.error("[Conferences] Fetch failed:", err);
    error.value = getUserErrorMessage(err);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchConferences();
});
</script>

<style scoped>
@media (max-width: theme("screens.mg")) {
  .blocks {
    width: 90%;
  }
}
</style>
