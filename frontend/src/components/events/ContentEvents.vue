<template>
  <div class="allcontent w-full col-white_black:bg-black">
    <!--ХЛЕБНЫЕ КРОШКИ-->
    <div class="bc w-full my-12 max-sm:my-8">
      <BreadCrumbs :items="breadcrumbs" />
    </div>

    <div
      class="content-events w-8/12 min-h-screen mx-auto mt-8 mb-12 max-md:min-h-fit"
    >
      <!--ЗАГОЛОВОК-->
      <div class="flex items-center justify-center w-full">
        <h1
          class="main-heading text-custom-gray text-5xl text-center font-semibold dark:text-white"
        >
          Мероприятия института
        </h1>
      </div>

      <!--СОСТОЯНИЕ ЗАГРУЗКИ-->
      <div
        v-if="loading"
        class="grid gap-4 grid-cols-1 md:grid-cols-2 w-full mt-12"
      >
        <Block v-for="i in 4" :key="`skeleton-${i}`" :is-loading="true" />
      </div>

      <!--СОСТОЯНИЕ ОШИБКИ -->
      <StateError v-else-if="error" :message="error" @retry="fetchEvents" />

      <!-- ПУСТОЕ СОСТОЯНИЕ -->
      <div v-else-if="events.length === 0">
        <Empty title="Мероприятий пока нет"></Empty>
      </div>

      <div v-else class="grid gap-4 grid-cols-1 md:grid-cols-2 w-full mt-12">
        <Block
          v-for="event in events"
          :key="event.id"
          :id="event.id"
          :name="event.name"
          :description="event.description"
          base-path="/events"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import Block from "../Block.vue";
import BreadCrumbs from "../BreadCrumbs.vue";
import { getUserErrorMessage } from "@/composables/errorMapper";
import StateError from "../StateError.vue";
import Empty from "../Empty.vue";

const breadcrumbs = [{ text: "Мероприятия", to: { name: "events" } }];

const events = ref([]);
const error = ref(null);
const loading = ref(true);

const fetchEvents = async () => {
  loading.value = true;
  error.value = null;

  try {
    const response = await axios.get(`${import.meta.env.VITE_API_URL}/event/`);
    events.value = response.data;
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
  .content-events {
    width: 90%;
  }
}
</style>
