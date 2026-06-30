<template>
  <div
    class="mobile-menu xl:hidden overflow-y-auto fixed top-0 right-0 h-screen w-full max-w-[370px] bg-[#860E10] z-50 pt-12 transition-transform duration-300 ease-in-out dark:bg-[#646464] col-black_white:bg-white col-white_black:bg-black"
    :class="{ 'translate-x-full': !isOpen }"
  >
    <div class="container-menu self-start px-4 mt-4">
      <ul class="menu-list flex flex-wrap gap-x-16 gap-y-2 text-[#f9f0f0]">
        <!-- Абитуриентам-->
        <li class="menu-link relative group">
          <a
            :href="applicantLink"
            target="_blank"
            rel="noopener noreferrer"
            class="punct inline-block w-full px-3 py-4 rounded-lg z-10 hover:bg-[#C5383A] dark:hover:bg-custom-gray col-white_black:hover:bg-[#5B5B5B] col-black_white:hover:bg-[#D9D9D9]"
          >
            <span class="text text-[#ffff]"> Абитуриентам </span>
          </a>
        </li>

        <!-- Новости -->
        <li class="menu-link relative group">
          <RouterLink
            to="/news"
            class="punct inline-block w-full px-3 py-4 rounded-lg z-10 hover:bg-[#C5383A] dark:hover:bg-custom-gray col-white_black:hover:bg-[#5B5B5B] col-black_white:hover:bg-[#D9D9D9]"
            @click="emit('close')"
          >
            <span class="text z-10">Новости</span>
          </RouterLink>
        </li>

        <!-- Деканат -->
        <li class="menu-link relative group">
          <RouterLink
            to="/dekanat"
            class="punct inline-block w-full px-3 py-4 rounded-lg z-10 hover:bg-[#C5383A] dark:hover:bg-custom-gray col-white_black:hover:bg-[#5B5B5B] col-black_white:hover:bg-[#D9D9D9]"
            @click="emit('close')"
          >
            <span class="text z-10">Деканат</span>
          </RouterLink>
        </li>

        <!-- Мероприятия -->
        <li class="menu-link relative group">
          <RouterLink
            to="/events"
            class="punct inline-block w-full px-3 py-4 rounded-lg z-10 hover:bg-[#C5383A] dark:hover:bg-custom-gray col-white_black:hover:bg-[#5B5B5B] col-black_white:hover:bg-[#D9D9D9]"
            @click="emit('close')"
          >
            <span class="text z-10">Мероприятия</span>
          </RouterLink>
        </li>

        <li class="menu-link relative group">
          <MobilePunktMenu title="Об институте" :items="about" />
        </li>

        <!-- Наука -->
        <li class="menu-link relative group">
          <RouterLink
            to="/science"
            class="punct inline-block w-full px-3 py-4 rounded-lg z-10 hover:bg-[#C5383A] dark:hover:bg-custom-gray col-white_black:hover:bg-[#5B5B5B] col-black_white:hover:bg-[#D9D9D9]"
            @click="emit('close')"
          >
            <span class="text z-10">Наука</span>
          </RouterLink>
        </li>

        <li class="menu-link relative group">
          <MobilePunktMenu title="Студентам" :items="students" />
        </li>

        <!-- Юридическая клиника -->
        <li class="menu-link relative group">
          <RouterLink
            to="/clinic"
            class="punct inline-block w-full px-3 py-4 rounded-lg z-10 hover:bg-[#C5383A] dark:hover:bg-custom-gray col-white_black:hover:bg-[#5B5B5B] col-black_white:hover:bg-[#D9D9D9]"
            @click="emit('close')"
          >
            <span class="text z-10">Юридическая клиника</span>
          </RouterLink>
        </li>

        <!-- Moodle КОГДА БУДЕТ ГОТОВА СИСТЕМА КОТОРУЮ МОЖНО ПОДКЛЮЧИТЬ ТО РАСКОММЕНТИРУЙТЕ 
        <li class="menu-link relative group">
          <a
            href=""
            target="_blank"
            rel="noopener noreferrer"
            class="punct inline-block w-full px-3 py-4 rounded-lg z-10 hover:bg-[#C5383A] dark:hover:bg-custom-gray col-white_black:hover:bg-[#5B5B5B] col-black_white:hover:bg-[#D9D9D9]"
          >
            <span class="text z-10">Moodle</span>
        </a>
        </li> 
        -->
      </ul>

      <!-- Кнопки: доступность + тема -->
      <div class="buttons flex flex-col ml-2 gap-4 shrink-0 justify-start mt-8">
        <div class="flex flex-row gap-8">
          <!-- Версия для слабовидящих -->
          <button
            @click="
              emit('toggle:accessibility');
              emit('close');
            "
            class="w-[35px] hover:opacity-70"
            aria-label="Версия для слабовидящих"
          >
            <img
              src="../assets/img/statika/eye.png"
              alt=""
              class="arrow-icon arrow-norm hover:opacity-80"
            />
            <img
              src="../assets/img/statika/eye_black.png"
              alt=""
              class="arrow-icon arrow-black hover:opacity-80"
            />
            <img
              src="../assets/img/statika/eye.png"
              alt=""
              class="arrow-icon arrow-white hover:opacity-80"
            />
          </button>

          <!-- Переключатель темы -->
          <button
            @click="emit('toggle:theme')"
            class="flex flex-row w-[40px] h-[40px] items-center justify-between hover:opacity-80"
            :aria-label="isDark ? 'Светлая тема' : 'Тёмная тема'"
          >
            <img
              :src="moonIconBlack"
              alt=""
              class="arrow-icon arrow-black object-contain"
            />
            <img
              :src="moonIcon"
              alt=""
              class="arrow-icon arrow-white object-contain"
            />
            <img
              :src="isDark ? sunIcon : moonIcon"
              :alt="isDark ? 'Светлая тема' : 'Тёмная тема'"
              class="arrow-icon arrow-norm object-contain"
            />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import moonIcon from "../assets/img/statika/moon.png";
import moonIconBlack from "../assets/img/statika/moon_black.png";
import sunIcon from "../assets/img/statika/sun.png";
import MobilePunktMenu from "./MobilePunktMenu.vue";

const about = [
  { label: "Кафедры", href: "/about" },
  { label: "Лаборатории", href: "/about#laboratories" },
];
const students = [
  { label: "Очное", href: "/ochno" },
  { label: "Заочное", href: "/zaochno" },
];

const props = defineProps({
  isOpen: Boolean,
  isDark: Boolean,
  applicantLink: { type: String, default: "#" },
});

const emit = defineEmits(["close", "toggle:theme", "toggle:accessibility"]);
</script>
