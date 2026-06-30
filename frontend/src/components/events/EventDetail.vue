<template>
  <div class="flex flex-col container-event pb-12 min-h-screen col-white_black:bg-black">
    <!-- ЗАГРУЗКА -->
    <div
      v-if="loading"
      class="flex flex-col items-center justify-center my-auto mt-24 text-center"
    >
      <div class="text-3xl text-custom-gray">Загрузка...</div>
    </div>

    <!--МЕРОПРИЯТИЕ НЕ НАЙДЕНО -->
    <NotFound
      v-else-if="isNotFound"
      code="404"
      title="Мероприятие не найдено"
      message="Возможно, оно было удалено или вы ошиблись в адресе."
      link-to="/evens"
      button-text="← Вернуться к списку мероприятий"
    />
    <!--ОШИБКА ОТ СЕРВЕРА-->

    <div
      v-else-if="error"
      class="flex flex-col items-center justify-center my-auto py-20 text-center mt-24"
    >
      <div class="flex flex-col gap-8 mx-auto justify-center items-center z-10">
        <h2 class="text-3xl font-bold text-custom-gray">Ошибка загрузки</h2>
        <p class="text-custom-gray text-xl opacity-80">{{ error }}</p>
        <button
          @click="fetchEvent"
          class="px-6 py-3 bg-custom-gray text-white rounded-lg hover:opacity-90 transition"
        >
          Повторить попытку
        </button>
        <router-link
          to="/events"
          class="border-2 border-custom-gray rounded-lg px-5 py-2 text-lg text-custom-gray font-semibold bg-[#F6A634] hover:bg-[#FFC26A] transition-colors duration-200"
        >
          ← Вернуться к списку мероприятий
        </router-link>
      </div>
    </div>

    <div
      v-else-if="event"
      class="w-full mx-auto mb-16 justify-center items-center"
    >
      <!--ХЛЕБНЫЕ КРОШКИ-->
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
          {{ event.name }}
        </h1>
      </div>
      <!-- БЛОК С ФОТОГРАФИЯМИ, ЕСЛИ ОНИ БУДУТ-->
      <Carusel v-if="event?.images?.length" :images="event.images" />

      <div
        class="content-event w-8/12 mx-auto mt-8 justify-center items-center"
      >
        <p
          class="text font-inter text-custom-gray text-[20px] mt-4 dark:text-white"
        >
          <strong>Дата и время:</strong> {{ formatDate(event.date) }}
        </p>
        <p
          class="text font-inter text-custom-gray text-[20px] mt-4 dark:text-white"
        >
          <strong>Место проведения:</strong> {{ event?.place }}
        </p>

        <div
          class="text content inf_news w-full mx-auto mt-4 text-2xl font-medium text-custom-gray dark:text-white"
          v-html="event.description"
        ></div>
        <div class="info" v-if="event?.documents?.length > 0">
          <div
            class="text font-inter text-custom-gray text-[20px] mt-4 dark:text-white"
          >
            <strong>Информация для студентов:</strong>
          </div>
          <div class="flex flex-wrap gap-4 mt-8 justify-between">
            <PdfBlock
              v-for="doc in event?.documents"
              :key="doc.id"
              :id="doc.id"
              :fileUrl="doc.fileUrl"
              :infforstudents="doc.infforstudents"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import { useRoute } from "vue-router";
import axios from "axios";
import Carusel from "@/components/CaruselEvents.vue";
import BreadCrumbs from "../BreadCrumbs.vue";
import PdfBlock from "../PdfBlock.vue";
import { getUserErrorMessage } from "@/composables/errorMapper";
import NotFound from "../NotFound.vue";

const route = useRoute();
const event = ref(null);
const loading = ref(true);
const isNotFound = ref(false);
const error = ref(null);
/*const event = computed(() => {
  return events.find((e) => e.id == route.params.id);
});*/

const formatDate = (dateString) => {
  if (!dateString) return "Дата не указана";
  const date = new Date(dateString);
  return date.toLocaleString("ru-RU", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const fetchEvent = async () => {
  try {
    loading.value = true;
    isNotFound.value = false;
    event.value = null;

    const eventId = route.params.id;
    const response = await axios.get(`${import.meta.env.VITE_API_URL}/event/${eventId}/`);

    event.value = response.data;
    console.log("Мероприятие загружено: ", event.value);
  } catch (err) {
    console.error("[EventDetail] Fetch failed:", err);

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
  fetchEvent();
});
watch(
  () => route.params.id,
  () => {
    fetchEvent();
  },
);

const breadcrumbs = [
  {
    text: "Мероприятия",
    to: { name: "events" },
  },
  {
    text: "Страница мероприятия",
    to: { name: "events" },
  },
];
</script>
<style>
@media (max-width: theme("screens.mg")) {
  .content-event {
    width: 90%;
  }
}
</style>
