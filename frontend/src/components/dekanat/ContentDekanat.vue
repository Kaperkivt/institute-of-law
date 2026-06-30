<template>
  <div
    class="conteiner flex flex-col w-full pb-12 min-h-screen col-white_black:bg-black max-md:min-h-fit"
  >
    <!-- ХЛЕБНЫЕ КРОШКИ -->
    <div class="bc w-full my-12 max-sm:my-8">
      <BreadCrumbs :items="breadcrumbs" />
    </div>

    <div class="content-decanat w-8/12 mx-auto mt-8 max-sm:w-full max-md:mt-0">
      <!-- Заголовок -->
      <div class="flex flex-col decanat-block w-full">
        <h1
          class="main-heading text-custom-gray text-center font-semibold dark:text-white"
        >
          Деканат
        </h1>
      </div>

      <div class="employee w-8/12 w-full mx-auto mt-8 max-sm:w-full">
        <!--СОСТОЯНИЕ ЗАГРУЗКИ  -->
        <div v-if="loading" class="flex flex-col gap-8 items-center">
          <Employee v-for="i in 3" :key="`skeleton-${i}`" :is-loading="true" />
        </div>

        <!--СОСТОЯНИЕ ОШИБКИ -->
        <StateError
          v-else-if="error"
          :message="error"
          @retry="fetchDepartments"
        />

        <!--УСПЕШНЫЙ КОНТЕНТ -->
        <template v-else>
          <div
            class="subtitle chart text-custom-gray font-medium mb-8 dark:text-white"
          >
            Сотрудники деканата:
          </div>
          <!-- ПУСТОЕ СОСТОЯНИЕ -->
          <div
            v-if="employees.length === 0"
            class="flex flex-col w-full p-8 gap-6 items-center rounded-lg text-center bg-gray-50 col-white_black:bg-gray-800"
          >
            <h3 class="subtitle font-semibold text-custom-gray">
              Сотрудники пока не добавлены
            </h3>
            <p class="subtitle text-custom-gray opacity-80">
              Информация о деканате появится в ближайшее время
            </p>
          </div>

          <div
            v-else
            class="employees w-full mx-auto flex flex-col gap-8 items-center"
          >
            <Employee
              v-for="employee in employees"
              :key="employee.id"
              :id="employee.id"
              :name="employee.name"
              :image="getFullImageUrl(employee.main_photo)"
              :post="employee.position"
              :email="employee.email"
              :phone="employee.phone_numb"
              :office="employee.office"
              from="dekanat"
            />
          </div>
        </template>

        <!-- График работы-->
        <div
          v-if="!loading && !error && deanData?.schedule?.length"
          class="mt-12"
        >
          <div
            class="subtitle text-custom-gray font-medium mb-8 dark:text-white"
          >
            График работы:
          </div>
          <Table :columns="scheduleColumns" :data="deanData.schedule" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import Employee from "./Employee.vue";
import BreadCrumbs from "../BreadCrumbs.vue";
import Table from "../Table.vue";
import { ref, onMounted, watch, onUnmounted } from "vue";
import { useRoute } from "vue-router";
import axios from "axios";
import StateError from "../StateError.vue";
const scheduleColumns = [
  { key: "day", label: "День недели" },
  { key: "time", label: "Время работы" },
  { key: "lunch", label: "Обед" },
];

const route = useRoute();
const loading = ref(true);
const error = ref(null);
const employees = ref([]);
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

const getFullImageUrl = (imagePath) => {
  if (!imagePath) return null;
  if (imagePath.startsWith("/")) {
    return `${import.meta.env.VITE_API_URL}${imagePath}`;
  }
  return imagePath;
};

const getDayName = (weekday) => {
  const days = {
    monday: "Понедельник",
    tuesday: "Вторник",
    wednesday: "Среда",
    thursday: "Четверг",
    friday: "Пятница",
    saturday: "Суббота",
    sunday: "Воскресенье",
  };
  return days[weekday] || weekday;
};

const deanData = ref(null);

const fetchDepartments = async () => {
  loading.value = true;
  error.value = null;

  try {
    const staffResponse = await axios.get(
      `${import.meta.env.VITE_API_URL}/staff/?filter=dean`,
    );
    employees.value = staffResponse.data.results || staffResponse.data;
    const departmentsResponse = await axios.get(
      `${import.meta.env.VITE_API_URL}/departments/`,
    );
    const allDepts =
      departmentsResponse.data.results || departmentsResponse.data;
    const deanDept = allDepts.find((dept) => dept.type === "dean");

    if (deanDept) {
      const deanDetailResponse = await axios.get(
        `${import.meta.env.VITE_API_URL}/departments/${deanDept.id}/`,
      );
      deanData.value = deanDetailResponse.data;
    }
  } catch (err) {
    error.value = err.response?.data?.detail || "Не удалось загрузить данные";
    console.error("Ошибка:", err);
  } finally {
    loading.value = false;
  }
};

onMounted(async () => {
  await fetchDepartments();
});

const breadcrumbs = [
  {
    text: "Деканат",
    to: { name: "dekanat" },
  },
];
</script>

<style>
@media (max-width: theme("screens.mg")) {
  .content-decanat,
  .employee {
    width: 90%;
  }
}
@media (max-width: theme("screens.sm")) {
  .content-decanat,
  .employee {
    width: 100%;
    padding: 2px;
  }
}
</style>
