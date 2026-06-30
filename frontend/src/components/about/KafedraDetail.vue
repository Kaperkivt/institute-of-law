<template>
  <div
    class="all w-full flex flex-col min-h-screen items-center col-white_black:bg-black"
  >
    <!-- ХЛЕБНЫЕ КРОШКИ -->
    <div class="bc w-full my-12 max-sm:my-8">
      <BreadCrumbs :items="breadcrumbs" />
    </div>

    <!--СОСТОЯНИЕ ЗАГРУЗКИ -->
    <div
      v-if="loading"
      class="flex flex-col items-center justify-center py-20 text-center"
    >
      <div class="text-2xl text-custom-gray animate-pulse">
        Загрузка информации о кафедре...
      </div>
    </div>

    <!-- СОСТОЯНИЕ 404 -->
    <NotFound
      v-else-if="isNotFound"
      code="404"
      title="Кафедра не найдена"
      message="Возможно, она была переименована, объединена с другой или вы ошиблись в адресе."
      link-to="/about"
      button-text="← Вернуться к структуре института"
    />

    <!--СОСТОЯНИЕ ОШИБКИ СЕРВЕРА-->
    <StateError v-else-if="error" :message="error" @retry="fetchDepartment" />

    <!--УСПЕШНЫЙ КОНТЕНТ -->
    <div
      v-else-if="department"
      class="content-block w-8/12 flex flex-col min-h-screen"
    >
      <!-- Заголовок -->
      <div class="block-headline flex justify-center mx-auto w-10/12">
        <div
          class="main-heading text-custom-gray my-8 text-center font-semibold dark:text-white"
        >
          {{ department?.name }}
        </div>
      </div>

      <!-- Описание -->
      <div
        class="text inf_kafedra text-custom-gray dark:text-white"
        v-html="sanitizedDescription"
      ></div>

      <!-- Приказ -->
      <div class="prikaz my-4 w-full">
        <a
          href=""
          target="_blank"
          rel="noopener noreferrer"
          class="text prikaz-link text-[#8E1315] underline dark:text-white"
        >
          ПРИКАЗ
        </a>
      </div>

      <!-- Сотрудники -->
      <div class="employees w-full flex flex-col mt-8 font-semibold">
        <div
          class="subtitle list font-medium text-custom-gray flex justify-start dark:text-white"
        >
          Кадровый состав:
        </div>

        <!-- Зав. кафедрой -->
        <div v-if="headInfo?.name" class="zavkaf mt-8">
          <Employee
            :id="headInfo.id"
            :name="headInfo.name"
            :image="headInfo.image"
            :post="headInfo.post"
            :email="headInfo.email"
            :department-id="department.id"
            from="kafedra"
            is-head
          />
        </div>

        <!-- Две колонки (десктоп) -->
        <div class="list-employees flex gap-8 max-sm:hidden">
          <div class="col1 flex-1">
            <Employee
              v-for="employee in col1"
              :key="employee.id"
              :id="employee.id"
              :name="employee.name"
              :image="getFullImageUrl(employee.main_photo)"
              :post="employee.position"
              :email="employee.email"
              :department-id="department.id"
              from="kafedra"
              class="my-8"
            />
          </div>
          <div class="col2 flex-1">
            <Employee
              v-for="employee in col2"
              :key="employee.id"
              :id="employee.id"
              :name="employee.name"
              :image="getFullImageUrl(employee.main_photo)"
              :post="employee.position"
              :email="employee.email"
              :department-id="department.id"
              from="kafedra"
              class="my-8"
            />
          </div>
        </div>

        <!-- Одна колонка (мобильные) -->
        <div class="list-employees hidden flex-col gap-0 mt-2 max-sm:flex">
          <Employee
            v-for="employee in employees"
            :key="employee.id"
            :id="employee.id"
            :name="employee.name"
            :image="getFullImageUrl(employee.main_photo)"
            :post="employee.position"
            :department-id="department.id"
            from="kafedra"
            class="my-4"
          />
        </div>

        <!--
                <div
          class="text text-2xl font-medium text-custom-gray underline cursor-pointer mt-8 dark:text-white"
        >
          <a href="/">Приглашённые преподаватели</a>
        </div>
        -->
      </div>

      <!-- Документы -->
      <div
        v-if="documents.length > 0"
        class="for-studets text-[20px] text-custom-gray flex flex-col my-12 justify-start dark:text-white"
      >
        <div class="subtitle font-medium">Информация для студентов:</div>
        <div class="flex flex-wrap gap-4 mt-8 justify-between">
          <DocumentBlock
            v-for="(doc, index) in documents"
            :key="doc.id || index"
            :id="index"
            :infforstudents="doc.title"
            :file-url="doc.fileUrl"
          />
        </div>
      </div>
      <div class="subtitle font-medium text-custom-gray dark:text-white">
        Образовательные программы:
      </div>

      <!-- Программы -->
      <div class="programms mb-8">
        <Table :columns="programmsColumns" :data="direction" />
      </div>

      <!-- Контакты -->
      <div class="contacts mt-8">
        <div class="subtitle font-medium text-custom-gray dark:text-white">
          Контакты:
        </div>
        <div
          class="text pochta font-bold text-custom-gray mt-2 dark:text-white"
        >
          Почтовый адрес:
          <span class="font-medium">{{ department?.pochta }}</span>
        </div>
        <div class="text phone font-bold text-custom-gray mt-2 dark:text-white">
          Телефон кафедры:
          <span class="text font-medium">{{ department?.phone }}</span>
        </div>
        <div class="text email font-bold text-custom-gray mt-2 dark:text-white">
          E-mail: <span class="font-medium">{{ department?.email }}</span>
        </div>
        <div
          class="text grafik font-bold text-custom-gray mt-2 dark:text-white"
        >
          График работы кафедры:
        </div>
        <Table
          :columns="scheduleColumns"
          :data="department?.schedule || []"
          class="my-4"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from "vue-router";
import { ref, computed, onMounted, watch } from "vue";
import axios from "axios";
import DOMPurify from "dompurify";

import DocumentBlock from "@/components/PdfBlock.vue";
import Employee from "@/components/dekanat/Employee.vue";

import BreadCrumbs from "../BreadCrumbs.vue";
import Table from "../Table.vue";
import NotFound from "../NotFound.vue";
import StateError from "../StateError.vue";
import { getUserErrorMessage } from "@/composables/errorMapper";

const programmsColumns = [
  { key: "index", label: "№" },
  { key: "level_edu", label: "Уровень высшего образования" },
  { key: "code", label: "Код образовательной программы" },
  { key: "name", label: "Наименование образовательной программы" },
  { key: "name_prog", label: "Направленность/профиль/магистерская программа" },
];
const scheduleColumns = [
  { key: "day", label: "День недели" },
  { key: "time", label: "Время работы" },
  { key: "lunch", label: "Обед" },
];

// Санитизация описания
const sanitizedDescription = computed(() => {
  const text = department.value?.description || "";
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

const breadcrumbs = [
  { text: "Об институте", to: { name: "about" } },
  { text: "Страница кафедры", to: { name: "kafedra" } },
];

const route = useRoute();

const loading = ref(true);
const error = ref(null);
const isNotFound = ref(false);
const department = ref(null);
const employees = ref([]);
const direction = ref([]);
const headEmployee = ref(null);

const getFullImageUrl = (imagePath) => {
  if (!imagePath) return null;
  return imagePath.startsWith("/")
    ? `${import.meta.env.VITE_API_URL}${imagePath}`
    : imagePath;
};

const headInfo = computed(() => {
  if (!department.value) return null;
  return {
    id: headEmployee.value?.id || null,
    name: department.value.additionalText || "",
    image: department.value.image || "",
    post: "Заведующий кафедрой",
    email: department.value.head_email || "",
  };
});

//ФУНКЦИЯ ЗАГРУЗКИ
const fetchDepartment = async () => {
  loading.value = true;
  error.value = null;
  isNotFound.value = false;
  department.value = null;
  employees.value = [];
  direction.value = [];
  headEmployee.value = null;
  try {
    const departmentId = route.params.id;
    const response = await axios.get(
      `${import.meta.env.VITE_API_URL}/departments/${departmentId}/`,
    );
    department.value = response.data;
    const [staffResponse, directionsResponse] = await Promise.all([
      axios.get(
        `${import.meta.env.VITE_API_URL}/staff/?department_id=${departmentId}`,
      ),
      axios.get(
        `${import.meta.env.VITE_API_URL}/direction/?department=${departmentId}`,
      ),
    ]);
    const allStaff = Array.isArray(staffResponse.data)
      ? staffResponse.data
      : staffResponse.data.results || [];
    headEmployee.value = allStaff.find((emp) =>
      emp.appointments?.some((appt) => appt.head_or_dir === "head"),
    );

    employees.value = allStaff.filter(
      (emp) => !emp.appointments?.some((appt) => appt.head_or_dir === "head"),
    );

    direction.value = Array.isArray(directionsResponse.data)
      ? directionsResponse.data
      : directionsResponse.data.results || [];
  } catch (err) {
    console.error("[Department] Fetch failed:", err);

    if (err.response?.status === 404) {
      isNotFound.value = true;
    } else {
      error.value = getUserErrorMessage(err);
    }
  } finally {
    loading.value = false;
  }
};

const documents = computed(() => department.value?.documents || []);

const members = computed(() => employees.value.filter((emp) => !emp.isHead));
const col1 = computed(() => {
  const mid = Math.ceil(members.value.length / 2);
  return members.value.slice(0, mid);
});
const col2 = computed(() => {
  const mid = Math.ceil(members.value.length / 2);
  return members.value.slice(mid);
});

onMounted(() => {
  fetchDepartment();
});

watch(
  () => route.params.id,
  (newId) => {
    if (newId) fetchDepartment();
  },
);
</script>

<style>
.inf_kafedra p {
  margin-bottom: 1.25rem;
  line-height: 1.6;
}

.inf_kafedra p:last-child {
  margin-bottom: 0;
}
@media (max-width: theme("screens.mg")) {
  .content-block {
    width: 90%;
  }
}
</style>
