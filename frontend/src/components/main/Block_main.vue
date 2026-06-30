<template>
  <div class="first_blok flex flex-col w-full relative bottom-4 max-md:my-4">
    <div class="events-blok mx-auto w-8/12 flex flex-col">
      <!--  Состояние загрузки -->
      <div
        v-if="loading"
        class="grid gap-4 grid-cols-1 md:grid-cols-2 w-full mt-12"
      >
        <Block v-for="i in 4" :key="`skeleton-${i}`" :is-loading="true" />
      </div>

      <!--  Состояние ошибки -->
      <div
        v-else-if="error"
        class="w-full mt-4 p-4 rounded-lg text-center col-white_black:bg-black"
      >
        <p class="text text-custom-gray dark:text-white">{{ error }}</p>
        <button
          @click="fetchEvents"
          class="text mt-2 px-4 py-2 text-sm bg-custom-red text-white rounded hover:bg-red-700 transition col-white_black:bg-black col-white_black:border-white col-white_black:border-2 col-black_white:border-black col-black_white:border-2 col-black_white:bg-white dark:bg-custom-gray"
        >
          Повторить
        </button>
      </div>

      <!-- ПУСТОЕ СОСТОЯНИЕ -->
      <div
        v-else-if="events.length === 0"
        class="flex flex-col items-center justify-center w-full gap-8 my-24 text-center max-md:my-4 col-white_black:bg-black py-4"
      >
        <h2 class="main-heading font-bold text-custom-gray max-md:text-lg">
          Мероприятий пока нет
        </h2>
        <p
          class="subtitle text-custom-gray font-medium text-center opacity-[90%] dark:text-white max-md:text-lg"
        >
          Загляните позже — мы обязательно добавим новые события
        </p>
      </div>

      <div v-else class="flex flex-col items-center justify-center w-full">
        <a href="/events">
          <h1
            class="main-heading cursor-pointer font-inter text-custom-gray text-xl font-semibold mt-6 hover:underline dark:text-white col-white_black:bg-black p-2 md:text-5xl"
          >
            Мероприятия
          </h1>
        </a>
        <div
          class="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mt-2 max-sm:mt-0 justify-items-center"
        >
          <Block
            v-for="event in events"
            :key="event.id"
            :id="event.id"
            :name="event.name"
            :description="event.description"
            class="w-full max-w-[500px]"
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
const events = ref([]);
const loading = ref(true);
const error = ref(null);
import { getUserErrorMessage } from "@/composables/errorMapper";

const fetchEvents = async () => {
  try {
    loading.value = true;
    error.value = null;
    const response = await axios.get(`${import.meta.env.VITE_API_URL}/event/`);
    events.value = response.data.slice(0, 4);
    console.log("Мероприятия загружены: ", events.value);
  } catch (err) {
    error.value = getUserErrorMessage(err);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchEvents();
});
</script>

<style>
@media (max-width: theme("screens.mg")) {
  .events-blok {
    width: 90%;
  }
}
</style>
