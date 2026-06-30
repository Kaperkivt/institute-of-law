<template>
  <div class="container-conf pb-12 min-h-screen col-white_black:bg-black">
    <!-- ЗАГРУЗКА -->
    <div
      v-if="loading"
      class="flex flex-col items-center justify-center my-auto mt-24 text-center"
    >
      <div class="text-3xl text-custom-gray">Загрузка...</div>
    </div>

    <!-- КОНФЕРЕНЦИЯ НЕ НАЙДЕНА -->
    <NotFound
      v-else-if="isNotFound"
      code="404"
      title="Конференция/семинар/выставка не найдена"
      message="Возможно, она была удалена или вы ошиблись в адресе."
      link-to="/science/conferences"
      button-text="← Вернуться к списку"
    />

    <!-- ОШИБКА ОТ СЕРВЕРА -->
    <div
      v-else-if="error"
      class="flex flex-col items-center justify-center my-auto py-20 text-center mt-24"
    >
      <div class="flex flex-col gap-8 mx-auto justify-center items-center z-10">
        <h2 class="text-3xl font-bold text-custom-gray">Ошибка загрузки</h2>
        <p class="text-custom-gray text-xl opacity-80">{{ error }}</p>
        <button
          @click="fetchConf"
          class="px-6 py-3 bg-custom-gray text-white rounded-lg hover:opacity-90 transition"
        >
          Повторить попытку
        </button>
        <router-link
          to="/science/conferences"
          class="border-2 border-custom-gray rounded-lg px-5 py-2 text-lg text-custom-gray font-semibold bg-[#F6A634] hover:bg-[#FFC26A] transition-colors duration-200"
        >
          ← Вернуться к списку
        </router-link>
      </div>
    </div>

    <!-- УСПЕШНЫЙ КОНТЕНТ -->
    <div
      v-else-if="conf"
      class="w-full mx-auto mb-16 justify-center items-center"
    >
      <!-- ХЛЕБНЫЕ КРОШКИ -->
      <div class="bc w-full my-12 max-sm:my-8">
        <BreadCrumbs :items="breadcrumbs" />
      </div>

      <div
        class="flex heading items-center justify-center mx-auto mb-12 w-9/12 max-sm:w-full"
        style="container-type: inline-size"
      >
        <h1
          class="main-heading text-custom-gray text-[clamp(1rem,5cqi,2rem)] text-center font-semibold dark:text-white"
        >
          {{ conf.name }}
        </h1>
      </div>


      <!-- БЛОК С ФОТОГРАФИЯМИ -->
      <Carusel v-if="conf?.images?.length" :images="conf.images" />

      <div
        class="content-conf w-8/12 mx-auto mt-8 justify-center items-center"
      >
        <!-- Даты проведения -->
        <p
          class="text font-inter text-custom-gray text-[20px] mt-4 dark:text-white"
        >
          <strong>Даты проведения:</strong> {{ conf.date }}
        </p>



        <!-- Описание -->
        <div
          class="text content inf_conf w-full mx-auto mt-8 text-2xl font-medium text-custom-gray dark:text-white"
          v-html="conf.description"
        ></div>

        <!-- Файлы  -->
        <div v-if="conf?.file?.length > 0" class="info mt-8">
          <div
            class="text font-inter text-custom-gray text-[20px] mt-4 dark:text-white"
          >
            <strong>Документы и материалы:</strong>
          </div>
          <div class="flex flex-wrap gap-4 mt-8 ">
            <PdfBlock
              v-for="doc in conf.file"
              :key="doc.id"
              :id="doc.id"
              :fileUrl="doc.url"
              :infforstudents="doc.name || 'Документ'"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { useRoute } from "vue-router";
import axios from "axios";
import Carusel from "@/components/CaruselEvents.vue";
import BreadCrumbs from "../BreadCrumbs.vue";
import PdfBlock from "../PdfBlock.vue";
import { getUserErrorMessage } from "@/composables/errorMapper";
import NotFound from "../NotFound.vue";

const route = useRoute();
const conf = ref(null);
const loading = ref(true);
const isNotFound = ref(false);
const error = ref(null);

// Получение названия типа мероприятия
const getTypeLabel = (type) => {
  const types = {
    conference: "Конференция",
    contest: "Конкурс",
    grant: "Грант",
    exhibition: "Выставка",
    seminar: "Семинар",
    achievements: "Достижение",
  };
  return types[type] || type;
};

const fetchConf = async () => {
  try {
    loading.value = true;
    isNotFound.value = false;
    conf.value = null;

    const confId = route.params.id;
    const response = await axios.get(`${import.meta.env.VITE_API_URL}/conf/${confId}/`);

    conf.value = response.data;
        console.log("Полные данные:", conf.value);
    console.log("Файлы:", conf.value.file);
    console.log("Конференция загружена: ", conf.value);
  } catch (err) {
    console.error("[ConfDetail] Fetch failed:", err);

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
  fetchConf();
});

watch(
  () => route.params.id,
  () => {
    fetchConf();
  }
);

const breadcrumbs = computed(() => [
  {
    text: "Наука",
    to: { name: "science" },
  },
  {
    text: "Конференции, семинары и выставки",
    to: { name: "conferences" },
  },
  {
    text: conf.value?.name || "Страница конференции",
    to: {},
  },
]);
</script>

<style>
.inf_conf p {
  margin-bottom: 1.25rem;
  line-height: 1.6;
}

.inf_conf p:last-child {
  margin-bottom: 0;
}

@media (max-width: theme("screens.mg")) {
  .content-conf {
    width: 90%;
  }
}
</style>