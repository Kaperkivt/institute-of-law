<template>
  <div class="flex flex-col laboratori min-h-screen col-white_black:bg-black">
    <!-- ХЛЕБНЫЕ КРОШКИ -->
    <BreadCrumbs :items="breadcrumbs" class="my-12 max-sm:my-8"></BreadCrumbs>

    <!-- СОСТОЯНИЕ ЗАГРУЗКИ -->
    <div v-if="loading" class="flex justify-center items-center py-20">
      <div class="text-xl text-custom-gray animate-pulse">
        Загрузка информации о лаборатории...
      </div>
    </div>

    <!-- СОСТОЯНИЕ ОШИБКИ -->
    <div v-else-if="error" class="flex justify-center items-center py-20">
      <div class="text-xl text-red-500 text-center px-4">
        {{ error }}<br />
        <button
          @click="fetchLaboratory"
          class="mt-2 underline hover:opacity-80"
        >
          Повторить
        </button>
      </div>
    </div>

    <!-- СОСТОЯНИЕ: (404) -->
    <div
      v-else-if="notFound"
      class="flex flex-col justify-center items-center py-20 text-center"
    >
      <h2 class="text-2xl font-bold text-custom-gray dark:text-white mb-2">
        Лаборатория не найдена
      </h2>
      <p class="text-custom-gray opacity-80 mb-4">
        Возможно, она была переименована или вы ошиблись в адресе.
      </p>
      <router-link
        to="/about"
        class="px-6 py-3 bg-custom-gray text-white rounded-lg hover:opacity-90 transition"
      >
        ← Вернуться к структуре института
      </router-link>
    </div>

    <!-- УСПЕШНЫЙ КОНТЕНТ -->
    <template v-else-if="laboratory">
      <div class="box flex flex-col items-center w-full mb-24">
        <!-- Заголовок -->
        <div
          class="main-heading title w-8/12 content-lab font-medium text-custom-gray my-4 dark:text-white"
        >
          {{ title }}
        </div>

        <div class="flex w-8/12 content-lab">
          <div v-if="headInfo?.name" class="zavkaf mt-8 w-full">
            <Employee
              :id="headInfo.id"
              :name="headInfo.name"
              :image="getFullImageUrl(headInfo.image)"
              :post="headInfo.post"
              :email="headInfo.email"
              :is-head="true"
              from="laboratory"
              :department-id="laboratory.id"
            />
          </div>
        </div>

        <!-- Ссылка на паспорт/приказ -->
        <div v-if="passport" class="passport content-lab flex w-8/12">
          <div class="passport my-4 w-full">
            <a
              :href="passport"
              target="_blank"
              rel="noopener noreferrer"
              class="text text-[#8E1315] underline dark:text-white col-white_black:text-white col-black_white:text-black"
            >
              {{ passportText }}
            </a>
          </div>
        </div>

        <!-- Карусель изображений -->
        <CaruselEvents
          v-if="images.length > 0"
          :images="images"
          :showTitle="false"
        />

        <div
          class="text w-8/12 whitespace-pre-line my-4 flex mx-auto font-medium text-custom-gray dark:text-white max-md:w-[90%]"
          v-html="sanitizedContent"
        ></div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { useRoute } from "vue-router";
import { ref, computed, onMounted } from "vue";
import axios from "axios";
import DOMPurify from "dompurify";
import BreadCrumbs from "../BreadCrumbs.vue";
import CaruselEvents from "@/components/CaruselEvents.vue";
import Employee from "../dekanat/Employee.vue";

const route = useRoute();

const loading = ref(true);
const error = ref(null);
const notFound = ref(false);
const laboratory = ref(null);
const headEmployee = ref(null);

const breadcrumbs = [
  { text: "Об институте", to: { name: "about" } },
  { text: "Страница лаборатории", to: { name: "laboratory" } },
];

const title = computed(() => laboratory.value?.name || "");

// Заведующий
const headInfo = computed(() => {
  if (!laboratory.value) return null;
  return {
    id: headEmployee.value?.id || null,
    name: headEmployee.value?.name || laboratory.value.additionalText || "",
    image:
      headEmployee.value?.main_photo ||
      headEmployee.value?.image ||
      laboratory.value.image ||
      "",
    post: headEmployee.value?.position || "Заведующий лабораторией",
    email: headEmployee.value?.email || laboratory.value.head_email || "",
  };
});

// Функция для полного URL изображения
const getFullImageUrl = (imagePath) => {
  if (!imagePath) return null;
  return imagePath.startsWith("/")
    ? `${import.meta.env.VITE_API_URL}${imagePath}`
    : imagePath;
};

const documents = computed(() => laboratory.value?.documents || []);
const backendImages = computed(() => laboratory.value?.images || []);

const passport = computed(() => {
  return documents.value[0]?.fileUrl || null;
});

const passportText = computed(() => {
  return documents.value[0]?.title || "Паспорт лаборатории";
});

const images = computed(() => {
  const result = [];

  if (laboratory.value?.image) {
    result.push({
      id: `head_${laboratory.value.id}`,
      src: laboratory.value.image,
      alt: `Руководитель: ${laboratory.value.additionalText || ""}`,
    });
  }

  backendImages.value.forEach((img, index) => {
    result.push({
      id: img.id,
      src: img.url,
      alt: img.title || `Изображение ${index + 1}`,
    });
  });

  return result;
});

const sanitizedContent = computed(() => {
  const raw = laboratory.value?.description || "";
  const decoded = raw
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

const fetchLaboratory = async () => {
  loading.value = true;
  error.value = null;
  notFound.value = false;
  laboratory.value = null;
  headEmployee.value = null;

  try {
    const labId = route.params.id;
    const [labResponse, staffResponse] = await Promise.all([
      axios.get(`${import.meta.env.VITE_API_URL}/departments/${labId}/`),
      axios.get(
        `${import.meta.env.VITE_API_URL}/staff/?department_id=${labId}`,
      ),
    ]);

    const data = labResponse.data;

    if (data.type !== "laboratory") {
      notFound.value = true;
      return;
    }

    laboratory.value = data;
    const allStaff = Array.isArray(staffResponse.data)
      ? staffResponse.data
      : staffResponse.data.results || [];

    console.log("Все сотрудники:", allStaff);

    headEmployee.value = allStaff.find((emp) =>
      emp.appointments?.some((appt) => appt.head_or_dir === "head"),
    );

    console.log("Заведующий:", headEmployee.value);
  } catch (err) {
    console.error("[Laboratory] Fetch failed:", err);

    if (err.response?.status === 404) {
      notFound.value = true;
    } else {
      error.value =
        "Не удалось загрузить данные. Проверьте соединение и попробуйте снова.";
    }
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchLaboratory();
});
</script>
<style>
@media (max-width: theme("screens.mg")) {
  .content-lab {
    width: 90%;
  }
}
</style>
