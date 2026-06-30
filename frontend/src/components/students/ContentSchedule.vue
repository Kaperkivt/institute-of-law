<template>
  <div class="w-full flex justify-center min-h-screen col-white_black:bg-black">
    <div class="w-full flex flex-col items-center">
      <!--ХЛЕБНЫЕ КРОШКИ-->
      <div class="bc w-full my-12 max-sm:my-8">
        <BreadCrumbs :items="breadcrumbs" />
      </div>

      <div
        class="main-heading heading text-custom-gray w-8/12 mx-auto text-center font-semibold dark:text-white"
      >
        Записаться на пересдачу
      </div>
      <div
        class="flex flex-col w-8/12 justify-center mx-auto items-center mt-8 max-md:w-full"
      >
        <div class="flex flex-col w-fit">
          <h2
            class="subtitle text-custom-gray dark:text-white font-medium max-md:px-4"
          >
            Институт права ЧелГУ
          </h2>
          <p class="text text-custom-gray dark:text-white mt-4 max-md:px-4">
            Инструкция по записи на пересдачу: <br />
            <br />
            1. Пожалуйста, заполните все обязательные поля в форме. <br />
            2. Укажите предмет, на который вы хотите записаться на пересдачу.
            <br />
            3. Укажите преподавателя. <br />
            4. После отправки формы вы получите подтверждение по электронной
            почте.<br />
            5. Если возникнут вопросы, обращайтесь в учебный отдел. <br />
            <br />
            Спасибо за внимание и удачи на пересдаче! <br />
          </p>
        </div>
        <div
          class="yandex-form-container w-full max-w-lg flex flex-col bg-white mt-4 py-4"
        >
          <iframe
            src="https://forms.yandex.ru/u/6a3cb93a95add5a6c89389fd?iframe=1"
            frameborder="0"
            name="ya-form-6a00991c068ff0d22d0d5a30"
            width="100%"
            height="600"
            class="yandex-iframe"
          >
          </iframe>
        </div>
      </div>
      <h1
        id="call-schedule"
        class="main-heading mb-8 text-custom-gray text-4xl text-center font-semibold dark:text-white"
      >
        Расписание звонков
      </h1>

      <!-- ТАБЛИЦА ЗВОНКОВ -->
      <table
        class="border1 table w-8/12 border-collapse border border-gray-300"
      >
        <thead>
          <tr class="bg-gray-100">
            <th
              class="text border border-gray-300 text-xl font-semibold text-custom-gray px-4 py-2 col-white_black:bg-black"
            >
              № пары
            </th>
            <th
              class="text border border-gray-300 text-xl font-semibold text-custom-gray px-4 py-2 col-white_black:bg-black"
            >
              Начало занятий
            </th>
            <th
              class="text border border-gray-300 text-xl font-semibold text-custom-gray px-4 py-2 col-white_black:bg-black"
            >
              Окончание занятий
            </th>
            <th
              class="text border border-gray-300 text-xl font-semibold text-custom-gray px-4 py-2 col-white_black:bg-black"
            >
              Перерыв
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(schedule, index) in callSchedules"
            :key="index"
            class="hover:bg-gray-50 dark:hover:bg-custom-gray col-white_black:hover:bg-[#5B5B5B]"
          >
            <td
              class="text border border-gray-300 px-4 py-2 text-center dark:text-white"
            >
              {{ index + 1 }}
            </td>
            <td
              class="text border border-gray-300 px-4 py-2 text-center dark:text-white"
            >
              {{ schedule.start }}
            </td>
            <td
              class="text border border-gray-300 px-4 py-2 text-center dark:text-white"
            >
              {{ schedule.end }}
            </td>
            <td
              class="text border border-gray-300 px-4 py-2 text-center dark:text-white"
            >
              {{ schedule.break || "—" }}
            </td>
          </tr>
        </tbody>
      </table>

      <h1
        id="retake-schedule"
        class="main-heading mt-12 mb-8 text-custom-gray text-4xl text-center font-semibold dark:text-white"
      >
        Расписание пересдач
      </h1>

      <!-- ТАБЛИЦА ПЕРЕСДАЧ -->
      <div
        class="w-8/12 max-[1150px]:w-[90%] max-sm:w-11/12 mb-8 overflow-x-auto"
      >
        <Table :columns="programmsColumns" :data="retakeSchedules" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import BreadCrumbs from "../BreadCrumbs.vue";
import axios from "axios";
import Table from "../Table.vue";

const route = useRoute();
const retakeSchedules = ref([]);
const loading = ref(true);

// Динамические хлебные крошки
const breadcrumbs = computed(() => {
  const from = route.query.from;

  if (from === "zao") {
    return [
      {
        text: "Студентам Заочное",
        to: { name: "zaochno" },
      },
      {
        text: "Расписание занятий и пересдач",
        to: null,
      },
    ];
  }

  return [
    {
      text: "Студентам Очное",
      to: { name: "ochno" },
    },
    {
      text: "Расписание занятий и пересдач",
      to: null,
    },
  ];
});

const programmsColumns = [
  { key: "date", label: "Дата" },
  { key: "time", label: "Время" },
  { key: "name", label: "Преподаватель" },
  { key: "discipline", label: "Дисциплина" },
  { key: "stud_group", label: "Группа" },
  { key: "office", label: "Аудитория" },
];

const callSchedules = ref([
  { start: "8:30", end: "10:00", break: "10 мин" },
  { start: "10:10", end: "11:40", break: "20 мин" },
  { start: "12:00", end: "13:30", break: "10 мин" },
  { start: "13:40", end: "15:10", break: "20 мин" },
  { start: "15:30", end: "17:00", break: "10 мин" },
  { start: "17:10", end: "18:40", break: "10 мин" },
  { start: "18:50", end: "20:20", break: "5 мин" },
  { start: "20:30", end: "22:00", break: "5 мин" },
]);

onMounted(async () => {
  try {
    const response = await axios.get(
      `${import.meta.env.VITE_API_URL}/direction/retake-schedule/`,
    );

    retakeSchedules.value = response.data.map((item) => ({
      ...item,
      name: item.staff?.name || "",
    }));

    console.log("Загружено расписаний:", retakeSchedules.value.length);
  } catch (error) {
    console.error("Ошибка загрузки:", error);
  } finally {
    loading.value = false;
  }

  // Прокрутка к якорю
  if (route.hash) {
    setTimeout(() => {
      const elementId = route.hash.slice(1);
      const element = document.getElementById(elementId);

      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 300);
  }
});
</script>

<style>
@media (max-width: theme("screens.mg")) {
  .table {
    width: 90%;
  }
}
</style>
