<template>
  <div class="w-full flex justify-center min-h-screen col-white_black:bg-black">
    <div class="w-full flex flex-col items-center">
      <!-- ХЛЕБНЫЕ КРОШКИ-->
      <div class="bc w-full my-12 max-sm:my-8">
        <BreadCrumbs :items="breadcrumbs" />
      </div>

      <h1
        class="main-heading text-headline text-custom-gray text-center font-semibold dark:text-white"
      >
        Основные научные достижения
      </h1>

      <div class="blocks flex flex-col w-9/12">
        <!--СОСТОЯНИЕ ЗАГРУЗКИ-->
        <div v-if="loading" class="flex flex-col mt-8 gap-4 w-full mb-12">
          <BkockAchievements
            v-for="i in 4"
            :key="`skeleton-${i}`"
            :is-loading="true"
            image=""
            title=""
            date=""
            description=""
          />
        </div>

        <!--СОСТОЯНИЕ ОШИБКИ СЕРВЕРА-->
        <StateError
          v-else-if="error && !isNotFound"
          :message="error"
          @retry="fetchAchievements"
        />

        <!--СОСТОЯНИЕ 404 -->
        <NotFound
          v-else-if="isNotFound"
          code="404"
          title="Достижения не найдены"
          message="Возможно, раздел временно недоступен или информация ещё не добавлена."
          link-to="/science"
          button-text="← Вернуться к разделу «Наука»"
        />

        <!--ПУСТОЕ СОСТОЯНИЕ-->

        <Empty
          v-else-if="achievementsMock.length === 0"
          title="Достижения пока не добавлены"
          link-to="/science"
          link-text="← Другие разделы науки"
        ></Empty>

        <div v-else class="flex flex-col mt-4 gap-4 w-full mb-12">
          <BkockAchievements
            v-for="achiev in achievementsMock"
            :key="achiev.id"
            :id="achiev.id"
            :title="achiev.name"
            :image="achiev.main_photo"
            :description="achiev.description"
            :date="achiev.date"
          />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import BreadCrumbs from "../BreadCrumbs.vue";
import BkockAchievements from "./BkockAchievements.vue";
import zaglushkaImg from "../../assets/img/statika/zaglushka.png";
import { ref, onMounted } from "vue";
import axios from "axios";
import StateError from "../StateError.vue";
import NotFound from "../NotFound.vue";
import { getUserErrorMessage } from "@/composables/errorMapper";
import Empty from "../Empty.vue";

const breadcrumbs = [
  {
    text: "Наука",
    to: { name: "science" },
  },

  {
    text: "Основные научные достижения",
    to: { name: "achievements" },
  },
];

const loading = ref(true);
const error = ref(null);
const isNotFound = ref(false);
const achievementsMock = ref([]);
const fetchAchievements = async () => {
  loading.value = true;
  error.value = null;
  isNotFound.value = false;
  achievementsMock.value = [];

  try {
    const response = await axios.get(
      `${import.meta.env.VITE_API_URL}/conf/?filter=achievements`,
    );
    if (!response.data || response.data.length === 0) {
      return;
    }

    achievementsMock.value = response.data;
  } catch (err) {
    console.error("[Achievements] Fetch failed:", err);
    if (err.response?.status === 404) {
      isNotFound.value = true;
    } else {
      error.value = getUserErrorMessage(err);
    }
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchAchievements();
});
</script>

<style scoped>
@media (max-width: theme("screens.mg")) {
  .blocks {
    width: 90%;
  }
}
</style>
