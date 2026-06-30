<template>
  <div class="employee-page w-full min-h-screen col-white_black:bg-black">
    <!-- ХЛЕБНЫЕ КРОШКИ -->
    <div class="bc w-full my-12 max-sm:my-8">
      <BreadCrumbs :items="breadcrumbs" />
    </div>
    <div class="block w-8/12 mx-auto py-12">
      <!-- СОСТОЯНИЕ ЗАГРУЗКИ -->
      <div
        v-if="loading"
        class="flex flex-col items-center justify-center py-20"
      >
        <div class="text-2xl text-custom-gray animate-pulse">
          Загрузка информации о сотруднике...
        </div>
      </div>

      <!-- СОСТОЯНИЕ 404 -->
      <NotFound
        v-else-if="isNotFound"
        code="404"
        title="Сотрудник не найден"
        message="Возможно, он был удалён или вы ошиблись в адресе."
        link-to="/about"
        button-text="← Вернуться к структуре института"
      />

      <!-- СОСТОЯНИЕ ОШИБКИ -->
      <StateError v-else-if="error" :message="error" @retry="fetchEmployee" />

      <!-- УСПЕШНЫЙ КОНТЕНТ -->
      <div v-else-if="employee" class="employee-content flex flex-col gap-8">
        <!-- ШАПКА: Фото + Основная информация -->
        <div
          class="header-block flex gap-8 max-md:flex-col max-md:items-center"
        >
          <!-- Фото -->
          <div class="photo-block flex-shrink-0">
            <img
              v-if="employee.main_photo"
              :src="employee.main_photo"
              :alt="employee.name"
              class="w-[300px] h-[400px] object-cover rounded-lg shadow-lg max-md:w-[250px] max-md:h-[330px] img-off:hidden"
            />
            <img
              v-else
              :src="zaglushka"
              alt="фотография"
              class="w-[300px] h-[400px] object-cover rounded-lg shadow-lg max-md:w-[250px] max-md:h-[330px] img-off:hidden"
            />
          </div>

          <!-- Основная информация -->
          <div class="info-block flex flex-col gap-4 flex-1">
            <h1
              class="subtitle font-bold text-custom-gray dark:text-white max-md:text-center"
            >
              {{ employee.name }}
            </h1>

            <!-- Должности -->
            <div
              v-if="employee.appointments?.length"
              class="flex flex-col gap-2"
            >
              <div
                v-for="(appt, index) in employee.appointments"
                :key="index"
                class="text text-custom-gray dark:text-white"
              >
                <span class="text font-semibold">{{ appt.position }}</span>
                <span
                  v-if="appt.department && appt.department !== appt.position"
                  class="text opacity-80"
                >
                  — {{ appt.department }}
                </span>
              </div>
            </div>

            <!-- Учёная степень и звание -->
            <div class="flex flex-col gap-1 mt-2">
              <p
                v-if="employee.academic_degree"
                class="text text-custom-gray dark:text-white"
              >
                <span class="text font-semibold">Учёная степень:</span>
                {{ employee.academic_degree }}
              </p>
              <p
                v-if="employee.academic_title"
                class="text text-custom-gray dark:text-white"
              >
                <span class="text font-semibold">Учёное звание:</span>
                {{ employee.academic_title }}
              </p>
            </div>

            <!-- Стаж -->
            <div class="flex gap-8 mt-4 max-md:flex-col max-md:gap-2">
              <div class="stat-block flex flex-col">
                <span class="main-heading font-bold text-custom-gray">
                  {{ employee.experience }}
                </span>
                <span class="text text-custom-gray dark:text-white">
                  лет общего стажа
                </span>
              </div>
              <div class="stat-block flex flex-col">
                <span class="main-heading font-bold text-custom-gray">
                  {{ employee.experience_prof }}
                </span>
                <span class="text text-custom-gray dark:text-white">
                  лет по специальности
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- КОНТАКТЫ -->
        <div
          class="contacts-block bg-[#F3F3F3] dark:bg-custom-gray rounded-lg p-6 col-white_black:bg-black"
        >
          <h2 class="subtitle2 font-bold text-custom-gray dark:text-white mb-4">
            Контакты
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a
              v-if="employee.email"
              :href="`mailto:${employee.email}`"
              class="text flex items-center gap-2 text-custom-gray dark:text-white hover:text-[#F6A634] transition-colors"
            >
              <span>{{ employee.email }}</span>
            </a>
            <a
              v-if="employee.phone_numb"
              :href="`tel:${employee.phone_numb}`"
              class="text flex items-center gap-2 text-custom-gray dark:text-white hover:text-[#F6A634] transition-colors"
            >
              <span>{{ employee.phone_numb }}</span>
            </a>
            <div
              v-if="employee.office"
              class="text flex items-center gap-2 text-custom-gray dark:text-white"
            >
              <span>Кабинет: {{ employee.office }}</span>
            </div>
          </div>
        </div>

        <!-- ОБРАЗОВАНИЕ -->
        <div v-if="employee.education" class="education-block">
          <h2 class="subtitle2 font-bold text-custom-gray dark:text-white mb-4">
            Образование
          </h2>
          <div
            class="text prose max-w-none text-custom-gray dark:text-white"
            v-html="employee.education"
          ></div>
        </div>

        <!-- ПРЕПОДАВАЕМЫЕ ДИСЦИПЛИНЫ -->
        <div v-if="employee.disciplines" class="disciplines-block">
          <h2 class="subtitle2 font-bold text-custom-gray dark:text-white mb-4">
            Преподаваемые дисциплины
          </h2>
          <div
            class="text prose max-w-none text-custom-gray dark:text-white"
            v-html="employee.disciplines"
          ></div>
        </div>

        <!-- НАПРАВЛЕНИЯ ПОДГОТОВКИ -->
        <div v-if="employee.direction?.length" class="directions-block">
          <h2 class="subtitle2 font-bold text-custom-gray dark:text-white mb-4">
            Направления подготовки
          </h2>
          <ul class="list-disc list-inside flex flex-col gap-2">
            <li
              v-for="dir in employee.direction"
              :key="dir.id"
              class="text text-custom-gray dark:text-white"
            >
              {{ dir.name }}
            </li>
          </ul>
        </div>

        <!-- ПОВЫШЕНИЕ КВАЛИФИКАЦИИ -->
        <div v-if="employee.advanced_training" class="training-block">
          <h2 class="subtitle2 font-bold text-custom-gray dark:text-white mb-4">
            Повышение квалификации
          </h2>
          <div
            class="text prose max-w-none text-custom-gray dark:text-white"
            v-html="employee.advanced_training"
          ></div>
        </div>

        <!-- ПРОФЕССИОНАЛЬНАЯ ПЕРЕПОДГОТОВКА -->
        <div v-if="employee.prof_retraining" class="retraining-block">
          <h2 class="subtitle2 font-bold text-custom-gray dark:text-white mb-4">
            Профессиональная переподготовка
          </h2>
          <div
            class="text prose max-w-none text-custom-gray dark:text-white"
            v-html="employee.prof_retraining"
          ></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { useRoute } from "vue-router";
import axios from "axios";
import BreadCrumbs from "@/components/BreadCrumbs.vue";
import NotFound from "@/components/NotFound.vue";
import StateError from "@/components/StateError.vue";
import { getUserErrorMessage } from "@/composables/errorMapper";
import zaglushka from "@/assets/img/statika/zaglushka.png";

const route = useRoute();

const loading = ref(true);
const error = ref(null);
const isNotFound = ref(false);
const employee = ref(null);

//Умные хлебные крошки
const breadcrumbs = computed(() => {
  const from = route.query.from || "default";
  const departmentId = route.query.departmentId;
  const employeeName = employee.value?.name || "Сотрудник";

  const crumbs = [];

  // Пришли от директора
  if (from === "director") {
    crumbs.push(
      { text: "Об институте", to: { name: "about" } },
      { text: employeeName, to: {} },
    );
  }
  // Пришли со страницы кафедры
  else if (from === "kafedra" && departmentId) {
    crumbs.push(
      { text: "Об институте", to: { name: "about" } },
      {
        text: "Страница кафедры",
        to: { name: "kafedra-detail", params: { id: departmentId } },
      },
      { text: employeeName, to: {} },
    );
  }
  // Пришли со страницы лаборатории
  else if (from === "laboratory" && departmentId) {
    crumbs.push(
      { text: "Об институте", to: { name: "about" } },
      {
        text: "Страница лаборатории",
        to: { name: "laboratory-detail", params: { id: departmentId } },
      },
      { text: employeeName, to: {} },
    );
  }
  // Пришли из деканата
  else if (from === "dekanat") {
    crumbs.push(
      { text: "Деканат", to: { name: "dekanat" } },
      { text: employeeName, to: {} },
    );
  }
  // По умолчанию
  else {
    const appt = employee.value?.appointments?.[0];

    if (appt?.head_or_dir === "director") {
      crumbs.push(
        { text: "Об институте", to: { name: "about" } },
        { text: employeeName, to: {} },
      );
    } else if (appt?.head_or_dir === "dean") {
      crumbs.push(
        { text: "Деканат", to: { name: "dekanat" } },
        { text: employeeName, to: {} },
      );
    } else if (appt?.department_id) {
      crumbs.push(
        { text: "Об институте", to: { name: "about" } },
        {
          text: "Страница кафедры",
          to: { name: "kafedra-detail", params: { id: appt.department_id } },
        },
        { text: employeeName, to: {} },
      );
    } else {
      crumbs.push(
        { text: "Об институте", to: { name: "about" } },
        { text: employeeName, to: {} },
      );
    }
  }

  return crumbs;
});

const getRoleLabel = (role) => {
  const roles = {
    head: "Заведующий",
    director: "Директор",
    dean: "Деканат",
  };
  return roles[role] || role;
};

const fetchEmployee = async () => {
  loading.value = true;
  error.value = null;
  isNotFound.value = false;
  employee.value = null;

  try {
    const staffId = route.params.id;
    const response = await axios.get(
      `${import.meta.env.VITE_API_URL}/staff/${staffId}/`,
    );
    employee.value = response.data;
  } catch (err) {
    console.error("[EmployeePage] Fetch failed:", err);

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
  fetchEmployee();
});

watch(
  () => route.params.id,
  (newId) => {
    if (newId) fetchEmployee();
  },
);
</script>

<style scoped>
.prose :deep(p) {
  margin-bottom: 1rem;
  line-height: 1.6;
}

.prose :deep(ul),
.prose :deep(ol) {
  margin-left: 1.5rem;
  margin-bottom: 1rem;
}

.prose :deep(li) {
  margin-bottom: 0.5rem;
}

@media (max-width: theme("screens.md")) {
  .block {
    width: 90%;
  }
}
</style>
