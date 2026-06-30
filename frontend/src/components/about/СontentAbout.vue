<template>
  <div class="conteiner w-full pb-12 p-2 col-white_black:bg-black">
    <!-- ХЛЕБНЫЕ КРОШКИ -->
    <div class="bc w-full my-12 max-sm:my-8">
      <BreadCrumbs :items="breadcrumbs" />
    </div>

    <!-- ЗАГОЛОВКИ -->
    <div class="headline w-8/12 mx-auto">
      <h1
        class="main-heading text-custom-gray text-center font-semibold dark:text-white"
      >
        Структура института
      </h1>
    </div>
    <div class="headline flex justify-center w-7/12 mx-auto max-sm:w-full">
      <h1
        class="text text-custom-gray font-medium text-center mt-4 dark:text-white"
      >
        Юридический факультет создан 7 марта 1991 года. <br />27 августа 2013
        года факультет преобразован в Институт права
      </h1>
    </div>

    <!--БЛОК ДИРЕКТОРА -->
    <div
      class="flex bg-custom-red w-full h-80 mt-8 relative justify-center items-center dark:bg-custom-gray col-white_black:bg-black col-black_white:border-2 col-black_white:bg-white max-sm:h-48"
    >
      <!-- Загрузка директора -->
      <div
        v-if="directorLoading"
        class="text-center py-10 text-white/90 dark:text-gray-300 col-white_black:text-gray-300 animate-pulse"
      >
        Загрузка информации о директоре...
      </div>

      <!-- Директор не назначен -->
      <div
        v-else-if="directorEmpty"
        class="text-center py-8 px-4 text-white/90 dark:text-gray-300 col-white_black:text-gray-300"
      >
        <p class="text-lg font-medium">
          Информация о директоре временно отсутствует
        </p>
        <p class="text-sm opacity-80 mt-1">
          Данные будут обновлены в ближайшее время
        </p>
      </div>

      <!-- Директор есть -->
      <div
        v-else-if="director"
        class="container-director w-8/12 mx-auto flex flex-row mt-3 items-center justify-center relative items-center"
      >
        <img
          :src="getFullImageUrl(director.main_photo)"
          class="img_off_on image_border w-auto h-64 items-center rounded-lg max-sm:h-32 object-cover"
          alt="Фото директора"
        />
        <div class="text-container text-left ml-8">
          <p
            class="text text-white font-medium dark:text-white col-white_black:text-gray-200"
          >
            Директор Института права: <br />

            <router-link
              v-if="director?.id"
              :to="{
                name: 'employee',
                params: { id: director.id },
                query: { from: 'director' },
              }"
              class="text name text-white font-bold dark:text-white hover:text-[#F6A634] transition-colors cursor-pointer"
            >
              {{ director.name }}
            </router-link>
            <br />
            <span class="text opacity-90">
              Телефон: {{ director.phone_numb }} <br />
              Email: {{ director.email }}
            </span>
          </p>
        </div>
      </div>
    </div>

    <!-- БЛОК КАФЕДР -->
    <div class="flex flex-col w-full h-full relative">
      <div class="kafedras w-8/12 mx-auto flex flex-col mt-12">
        <div
          class="subtitle text-content text-custom-gray font-medium dark:text-white mb-4"
        >
          Кафедры
        </div>

        <!-- Загрузка кафедр -->
        <div v-if="departmentsLoading" class="flex flex-col gap-4">
          <Kafedra
            v-for="i in 3"
            :key="`skeleton-dept-${i}`"
            :is-loading="true"
            :id="0"
            name=""
            description=""
            additional-text=""
          />
        </div>

        <!-- Пусто: нет кафедр -->
        <div
          v-else-if="departmentsEmpty"
          class="p-6 bg-gray-50 rounded-lg text-center col-white_black:bg-gray-800"
        >
          <p class="text text-custom-gray mt-2">Кафедры пока не добавлены</p>
        </div>

        <!-- Кафедры есть -->
        <Kafedra
          v-else
          v-for="item in allItems"
          :key="item.id"
          :id="item.id"
          :name="item.name"
          :image="item.headPhoto || zaglushka"
          :description="item.description"
          :additionalText="item.additionalText"
          :head="item.head"
        />
      </div>

      <!-- БЛОК ЛАБОРАТОРИЙ -->
      <div
        id="laboratories"
        class="laboratories w-8/12 mx-auto m-4 flex flex-col items-start mt-12"
      >
        <div
          class="subtitle text-content text-custom-gray font-medium dark:text-white mb-4"
        >
          Лаборатории
        </div>

        <!-- Загрузка лабораторий -->
        <div v-if="laboratoriesLoading" class="flex flex-col gap-4 w-full">
          <Laboratory
            v-for="i in 3"
            :key="`skeleton-lab-${i}`"
            :is-loading="true"
            :id="0"
            name=""
            description=""
            additional-text=""
          />
        </div>

        <!-- Пусто: нет лабораторий -->
        <div
          v-else-if="laboratoriesEmpty"
          class="p-6 bg-gray-50 rounded-lg text-center col-white_black:bg-gray-800 w-full"
        >
          <p class="text text-custom-gray mt-2">
            Лаборатории пока не добавлены
          </p>
        </div>

        <!-- Лаборатории есть -->
        <Laboratory
          v-else
          v-for="item in laboratories"
          :key="item.id"
          :id="item.id"
          :name="item.name"
          :image="item.headPhoto || zaglushka"
          :description="item.description"
          :additionalText="item.additionalText"
          :head="item.head"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import axios from "axios";
import Kafedra from "@/components/about/KafedraBlock.vue";
import Laboratory from "./LaboratoryBlock.vue";
import BreadCrumbs from "../BreadCrumbs.vue";
import zaglushka from "@/assets/img/statika/zaglushka.png";

const route = useRoute();

const breadcrumbs = [{ text: "Об институте", to: { name: "about" } }];

//СОСТОЯНИЕ ДЛЯ ДИРЕКТОРА
const director = ref(null);
const directorLoading = ref(true);
const directorEmpty = ref(false);

//СОСТОЯНИЕ ДЛЯ КАФЕДР И ЛАБОРАТОРИЙ
const departmentsLoading = ref(true);
const departmentsEmpty = ref(false);
const laboratoriesLoading = ref(true);
const laboratoriesEmpty = ref(false);

//ДАННЫЕ
const allDepartments = ref([]);
const allItems = ref([]); // кафедры
const laboratories = ref([]);

// Превращает относительный путь с бэкенда в полный URL
const getFullImageUrl = (imagePath) => {
  if (!imagePath) return null;
  return imagePath.startsWith("/")
    ? `${import.meta.env.VITE_API_URL}${imagePath}`
    : imagePath;
};

//ЗАГРУЗКА ДИРЕКТОРА
const fetchDirector = async () => {
  directorLoading.value = true;
  directorEmpty.value = false;

  try {
    const response = await axios.get(
      `${import.meta.env.VITE_API_URL}/staff/?filter=director`,
    );
    const data = response.data;

    if (Array.isArray(data)) {
      if (data.length > 0 && data[0]) {
        director.value = data[0];
      } else {
        directorEmpty.value = true;
      }
    } else if (data && Object.keys(data).length > 0) {
      director.value = data;
    } else {
      directorEmpty.value = true;
    }
  } catch (error) {
    console.error("[Director] Fetch failed:", error);
    directorEmpty.value = true;
  } finally {
    directorLoading.value = false;
  }
};

//ЗАГРУЗКА ЗАВЕДУЮЩИХ
const fetchHeads = async (items) => {
  if (items.length === 0) return [];

  const headPromises = items.map(async (item) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/staff/?department_id=${item.id}`,
      );
      const allStaff = response.data.results || response.data;
      const headEmployee = allStaff.find((emp) =>
        emp.appointments?.some((appt) => appt.head_or_dir === "head"),
      );
      const headPhoto = headEmployee?.main_photo
        ? getFullImageUrl(headEmployee.main_photo)
        : null;

      return {
        itemId: item.id,
        head: headEmployee || null,
        headPhoto: headPhoto,
      };
    } catch (error) {
      console.error(`[Head] Failed to fetch for ${item.name}:`, error);
      return {
        itemId: item.id,
        head: null,
        headPhoto: null,
      };
    }
  });

  return await Promise.all(headPromises);
};

//ЗАГРУЗКА КАФЕДР И ЛАБОРАТОРИЙ
const fetchData = async () => {
  departmentsLoading.value = true;
  laboratoriesLoading.value = true;
  departmentsEmpty.value = false;
  laboratoriesEmpty.value = false;

  try {
    const response = await axios.get(
      `${import.meta.env.VITE_API_URL}/departments/`,
    );
    allDepartments.value = response.data;
    allItems.value = response.data.filter((item) => item.type === "department");
    laboratories.value = response.data.filter(
      (item) => item.type === "laboratory",
    );

    departmentsEmpty.value = allItems.value.length === 0;
    laboratoriesEmpty.value = laboratories.value.length === 0;
    if (allItems.value.length > 0) {
      const departmentHeads = await fetchHeads(allItems.value);
      allItems.value = allItems.value.map((department) => {
        const headData = departmentHeads.find(
          (h) => h.itemId === department.id,
        );
        return {
          ...department,
          head: headData?.head,
          headPhoto: headData?.headPhoto,
        };
      });
    }

    if (laboratories.value.length > 0) {
      const labHeads = await fetchHeads(laboratories.value);
      laboratories.value = laboratories.value.map((lab) => {
        const headData = labHeads.find((h) => h.itemId === lab.id);
        return {
          ...lab,
          head: headData?.head,
          headPhoto: headData?.headPhoto,
        };
      });
    }
  } catch (err) {
    console.error("[Departments] Fetch failed:", err);
    departmentsEmpty.value = true;
    laboratoriesEmpty.value = true;
  } finally {
    departmentsLoading.value = false;
    laboratoriesLoading.value = false;
  }
};

//ИНИЦИАЛИЗАЦИЯ ПРИ МОНТИРОВАНИИ
onMounted(async () => {
  await Promise.all([fetchDirector(), fetchData()]);

  // Прокрутка к якорю, если он есть в URL
  if (route.hash) {
    setTimeout(() => {
      const elementId = route.hash.slice(1);
      const element = document.getElementById(elementId);

      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
        console.log("Прокрутка к:", elementId);
      }
    }, 300);
  }
});
</script>

<style>
@media (max-width: 1200px) {
  .text-headline {
    font-size: 36px;
  }
}
@media (max-width: theme("screens.mg")) {
  .headline,
  .container-director,
  .inf,
  .kafedras,
  .laboratories {
    width: 90%;
  }
}
</style>
