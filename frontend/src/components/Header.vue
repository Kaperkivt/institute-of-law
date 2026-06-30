<template>
  <div class="main flex flex-col w-full pt-[230px] max-sm:pt-[80px]">
    <div
      class="header h-[230px] max-sm:h-[80px] justify-center flex flex-row fixed top-0 left-0 w-full transition-transform duration-300 ease-in-out z-50 bg-white dark:bg-custom-black max-md:justify-start"
      :class="{ '-translate-y-full': !headerVisible }"
    >
      <div
        class="custom-divider w-full z-0 absolute bg-[#ad282a] dark:bg-[#646464] col-black_white:bg-white col-black_white:border-2 col-white_black:bg-black"
      ></div>
      <!--ЛОГОТИПЫ-->
      <div class="blockl flex sm:absolute sm:w-[17%] left-0 max-md:ml-4">
        <div class="logo w-full flex justify-end max-md:justify-start">
          <div
            class="block-logo mt-10 flex max-md:items-center max-md:gap-4 max-sm:mt-1"
          >
            <!-- Логотип института -->
            <div
              class="logotip opacity-100 w-[136px] cursor-pointer flex z-10 max-sm:w-[70px]"
            >
              <router-link
                :to="{ name: 'main' }"
                class="inline-block object-contain"
                data-tooltip="На главную"
              >
                <img
                  src="../assets/img/statika/logotip.png"
                  alt="Логотип"
                  class="opacity-100 hover:opacity-80 dark:hidden col-black_white:hidden col-white_black:hidden"
                />
                <img
                  src="../assets/img/statika/logotip_black.png"
                  alt="Логотип"
                  class="opacity-100 hover:opacity-80 dark:hidden arrow-icon arrow-black arrow-white"
                />
                <img
                  src="../assets/img/statika/logotip_dark.png"
                  alt="Логотип"
                  class="opacity-100 hover:opacity-80 hidden dark:block"
                />
              </router-link>
            </div>
          </div>
        </div>
      </div>
      <div class="institut-prava sm:absolute left-[17%] z-10 max-sm:hidden">
        <img
          src="../assets/img/statika/institut_prava.png"
          alt="Институт права"
          class="arrow-icon arrow-norm flex ml-8 mt-20 dark:hidden max-sm:ml-0 max-sm:w-9/12"
        />
        <img
          src="../assets/img/statika/institut_prava_black.png"
          alt="Институт права"
          class="arrow-icon arrow-black flex ml-8 mt-20 dark:hidden max-sm:ml-0 max-sm:w-9/12"
        />
        <img
          src="../assets/img/statika/institut_prava_black.png"
          alt="Институт права"
          class="arrow-icon arrow-white flex ml-8 mt-20 dark:hidden max-sm:ml-0 max-sm:w-9/12"
        />
        <img
          src="../assets/img/statika/institut_prava_dark.png"
          alt="Институт права"
          class="flex ml-8 mt-20 hidden dark:block max-sm:ml-0 max-sm:w-9/12"
        />
        <div class="institut_prava_2 flex max-sm:block">
          <a
            href="https://www.csu.ru/"
            target="_blank"
            class=""
            data-tooltip="Сайт ЧелГУ"
          >
            <img
              src="../assets/img/statika/chelgu.png"
              alt="Логотип ЧелГУ"
              class="arrow-icon arrow-norm opacity-100 h-[32px] mt-2 ml-8 hover:opacity-80 dark:hidden max-sm:h-[20px] max-sm:ml-0 max-sm:w-11/12"
            />
            <img
              src="../assets/img/statika/chelgu_black.png"
              alt="Логотип ЧелГУ"
              class="arrow-icon arrow-black opacity-100 h-[32px] mt-2 ml-8 hover:opacity-80 dark:hidden"
            />
            <img
              src="../assets/img/statika/chelgu_black.png"
              alt="Логотип ЧелГУ"
              class="arrow-icon arrow-white opacity-100 h-[32px] mt-2 ml-8 hover:opacity-80 dark:hidden"
            />
            <img
              src="../assets/img/statika/chelgu_dark.png"
              alt="Логотип ЧелГУ"
              class="opacity-100 h-[32px] mt-2 ml-8 hover:opacity-80 hidden dark:block"
            />
          </a>
        </div>
      </div>

      <!--МЕНЮ КОГДА ЭКРАН МЕНЬШЕ 1150px-->
      <div
        v-if="isMenuOpen"
        class="fixed inset-0 bg-black bg-opacity-50 z-40 min-[1150px]:hidden acc-large:min-[1250px]:hidden"
        @click="closeMenu"
      ></div>

      <MobileMenu
        :is-open="isMenuOpen"
        :is-dark="isDark"
        :applicant-link="applicant"
        @close="closeMenu"
        @toggle:theme="toggleTheme"
        @toggle:accessibility="panelOpen = !panelOpen"
      />

      <!--БУРГЕР МЕНЮ-->
      <button
        class="min-[1150px]:hidden burger absolute right-12 top-6 z-50 w-10 h-10 flex items-center justify-center max-md:mt-2"
        @click="toggleMenu"
        :class="{ active: isMenuOpen }"
      >
        <span
          class="col-black_white:bg-black col-white_black:bg-black max-md:bg-[#ad282a]"
        ></span>
      </button>

      <div
        class="max-[1150px]:hidden menu w-full flex flex-rows relative justify-end z-80 acc-large:max-[1250px]:hidden"
      >
        <div class="grid grid-cols-5 items-center w-10/12 relative pt-2">
          <div
            class="menu-link flex flex-1 items-center justify-center relative group"
          >
            <a
              href="https://abit.csu.ru/"
              target="_blank"
              rel="noopener noreferrer"
              class="punct inline-block px-3 py-1 rounded-lg z-10"
            >
              <span
                class="text text20 font-medium text-[22px] z-10 hover:opacity-70 text-[#ffff]"
              >
                Абитуриентам
              </span>
            </a>
          </div>

          <div
            class="menu-link flex flex-1 items-center justify-center relative group"
          >
            <RouterLink
              to="/news"
              class="punct inline-block px-3 py-1 rounded-lg z-10"
            >
              <span
                class="text text20 font-medium text-[22px] z-10 hover:opacity-70 text-[#ffff]"
              >
                Новости
              </span>
            </RouterLink>
          </div>
          <div
            class="menu-link flex flex-1 items-center justify-center relative group"
          >
            <RouterLink
              to="/dekanat"
              class="punct inline-block px-3 py-1 rounded-lg z-10"
            >
              <span
                class="text text20 font-medium z-10 hover:opacity-70 text-[#ffff]"
              >
                Деканат
              </span>
            </RouterLink>
          </div>
          <div
            class="menu-link flex flex-1 items-center justify-center relative group"
          >
            <RouterLink
              to="/events"
              class="punct inline-block px-3 py-1 rounded-lg z-10"
            >
              <span
                class="text text20 font-medium z-10 hover:opacity-70 text-[#ffff]"
              >
                Мероприятия
              </span>
            </RouterLink>
          </div>

          <div class="buttons flex ml-16">
            <div class="flex flex-row gap-12 z-20">
              <div
                class="flex flex-row items-center justify-between border-[2px] border-[#4E4D4E] rounded-lg bg-[#FFB74F] dark:bg-custom-black dark:border-[#ffff] col-black_white:border-black col-black_white:rounded-none col-white_black:hover:bg-[#5B5B5B]"
              >
                <a
                  class="text inline-block text20 px-8 w-full h-full flex items-center w-full justify-center font-medium z-10 text-[#4E4D4E] dark:text-[#ffff] col-black_white:bg-white col-white_black:bg-black col-white_black:border-2 col-white_black:text-white"
                >
                  Moodle
                </a>
              </div>
            </div>
          </div>
          <Punkt_menu
            class="punct2 punct mt-32 z-30 pt-2 justify-center"
            title="Об институте"
            :items="aboutme"
          ></Punkt_menu>
          <RouterLink
            to="/science"
            class="punct2 inline-block text-center font-medium mt-32 pt-2 justify-center rounded-lg z-30"
          >
            <span class="text hover:opacity-70 text-[#ffff]"> Наука </span>
          </RouterLink>
          <Punkt_menu
            class="punct2 punct mt-32 z-30 pt-2 justify-center"
            title="Студентам"
            :items="students"
          ></Punkt_menu>
          <RouterLink
            to="/clinic"
            class="punct2 inline-block text-center font-medium mt-32 pt-2 justify-center rounded-lg z-30"
          >
            <span class="text hover:opacity-70 text-[#ffff]">
              Юр. клиника
            </span>
          </RouterLink>
          <div class="flex flex-row gap-12 mt-32 z-20 ml-16">
            <button
              @click="togglePanel"
              class="w-[35px] h-[38px] rounded-md flex flex-row items-center mr-2 justify-between"
              data-tooltip="Версия для слабовидящих"
            >
              <img
                src="../assets/img/statika/eye.png"
                alt="Для слабовидящих"
                class="arrow-icon arrow-norm hover:opacity-80"
              />
              <img
                src="../assets/img/statika/eye_black.png"
                alt="Для слабовидящих"
                class="arrow-icon arrow-black hover:opacity-80"
              />
              <img
                src="../assets/img/statika/eye.png"
                alt="Для слабовидящих"
                class="arrow-icon arrow-white hover:opacity-80"
              />
            </button>
            <button
              @click="toggleTheme"
              class="flex flex-row w-[40px] h-[40px] items-center justify-between hover:opacity-80"
              :data-tooltip="isDark ? 'Светлая тема' : 'Тёмная тема'"
            >
              <img
                :src="moonIconBlack"
                alt="Тёмная тема"
                class="arrow-icon arrow-black object-contain"
              />
              <img
                :src="moonIcon"
                alt="Тёмная тема"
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

      <div
        class="bottom-header absolute bottom-0 flex items-center bg-[#ad282a] dark:bg-[#646464] col-black_white:bg-white col-black_white:border-2 col-white_black:bg-black"
      ></div>
    </div>
    <div class="w-8/12 flex mx-auto max-md:w-[90%]">
      <AccessibilityPanel
        v-if="panelOpen"
        id="accessibility-panel"
        v-model:open="panelOpen"
        v-model:size="activeSize"
        v-model:color="activeColor"
        v-model:images="activeImg"
        :is-dark="isDark"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from "vue";
import Punkt_menu from "./PunktMenu.vue";

import moonIcon from "../assets/img/statika/moon.png";
import moonIconBlack from "../assets/img/statika/moon_black.png";
import sunIcon from "../assets/img/statika/sun.png";

import AccessibilityPanel from "@/components/AccessibilityPanel.vue";
import MobileMenu from "@/components/MobileMenu.vue";

const panelOpen = ref(false);

//ДЛЯ ПУНКТОВ С ПОДПУНКТАМИ
const aboutme = [
  { label: "Кафедры", href: "/about" },
  { label: "Лабаратории", href: "/about#laboratories" },
];
const students = [
  { label: "Очное", href: "/ochno" },
  { label: "Заочное", href: "/zaochno" },
];

const puncts = [
  { title: "Новости", link: "/news" },
  { title: "Деканат", link: "/dekanat" },
  { title: "Мероприятия", link: "/events" },
];

// ДОСТУПНЫЕ РАЗМЕРЫ ШРИФТА ДЛЯ ВЕРСИИ ДЛЯ СЛАБОВИДЯЩИХ
const sizes = [
  { value: "normal", label: "Обычный" },
  { value: "medium", label: "Средний" },
  { value: "large", label: "Большой" },
];
const activeSize = ref("normal");

const colors_shem = [
  { value: "normal_color", label: "Обычный" },
  { value: "black_white", label: "Чёрный на белом" },
  { value: "white_black", label: "Белый на чёрном" },
];
const activeColor = ref("normal_color");

const imf_off_on = [
  { value: "off", label: "Выключить" },
  { value: "on", label: "Включить" },
];
const activeImg = ref("on");

// ВНЕШНИЕ ССЫЛКИ
const applicant = "https://abit.csu.ru/";

// МРБИЛЬНОЕ МЕНЮ
const isMenuOpen = ref(false);

const togglePanel = () => {
  const wasOpen = panelOpen.value;
  panelOpen.value = !panelOpen.value;

  if (!wasOpen) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};

//ШАПКА ПОЯВЛЯЕТСЯ ПРИ ПРОКРУТКЕ НАВЕРХ И ИСЧЕЗАЕТ ПРИ ПРОКРУТКЕ ВНИЗ
const lastScrollY = ref(0);
const headerVisible = ref(true);

const handleScroll = () => {
  const currentScrollY = window.scrollY;
  const scrollThreshold = 80;

  if (currentScrollY < 50 || currentScrollY < lastScrollY.value) {
    headerVisible.value = true;
    lastScrollY.value = currentScrollY;
    return;
  }
  const scrollDiff = Math.abs(currentScrollY - lastScrollY.value);
  if (scrollDiff < scrollThreshold) {
    return;
  }
  if (currentScrollY > lastScrollY.value) {
    headerVisible.value = false;
  } else {
    headerVisible.value = true;
  }
  lastScrollY.value = currentScrollY;
};
onMounted(() => {
  lastScrollY.value = window.scrollY;
  window.addEventListener("scroll", handleScroll, { passive: true });
  initTheme();
});

//ТЁМНАЯ ТЕМА
const isDark = ref(false);
const toggleTheme = () => {
  const html = document.documentElement;
  isDark.value = !isDark.value;

  if (isDark.value) {
    // При включении тёмной темы — сбрасываем цветовую схему
    if (activeColor.value !== "normal_color") {
      html.classList.remove(`col-${activeColor.value}`);
      activeColor.value = "normal_color";
      localStorage.setItem("col-color-scheme", "normal_color");
    }
    html.classList.add("dark");
    localStorage.setItem("theme", "dark");
  } else {
    html.classList.remove("dark");
    localStorage.setItem("theme", "light");
  }
};
const initTheme = () => {
  const savedTheme = localStorage.getItem("theme");
  const savedColor = localStorage.getItem("col-color-scheme");

  // Тёмная тема работает только с normal_color
  if (savedTheme === "dark" && savedColor === "normal_color") {
    isDark.value = true;
    document.documentElement.classList.add("dark");
  } else {
    isDark.value = false;
  }
};

//ДЛЯ БУРГЕР МЕНЮ
const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
  if (isMenuOpen.value) {
    document.body.classList.add("no-scroll");
  } else {
    document.body.classList.remove("no-scroll");
  }
};

const closeMenu = () => {
  isMenuOpen.value = false;
  document.body.classList.remove("no-scroll");
};

//ДЛЯ ВЕРСИИ ДЛЯ СЛАБОВИДЯЩИХ
const applyFontSize = () => {
  const html = document.documentElement;

  html.classList.remove("acc-normal", "acc-medium", "acc-large");
  html.classList.add(`acc-${activeSize.value}`);
  localStorage.setItem("acc-font-size", activeSize.value);
};
watch(activeSize, applyFontSize);

const applyColorShem = () => {
  const html = document.documentElement;

  // Удаляем все цветовые схемы
  html.classList.remove(
    "col-normal_color",
    "col-black_white",
    "col-white_black",
  );

  // Если выбрана НЕ обычная схема
  if (activeColor.value !== "normal_color") {
    html.classList.add(`col-${activeColor.value}`);

    //Отключаем тёмную тему
    html.classList.remove("dark");
    isDark.value = false;
    localStorage.setItem("theme", "light");
  }

  localStorage.setItem("col-color-scheme", activeColor.value);
};
watch(activeColor, applyColorShem);

onMounted(() => {
  // Восстанавливаем цветовую схему
  const savedColor = localStorage.getItem("col-color-scheme");
  if (savedColor && colors_shem.find((s) => s.value === savedColor)) {
    activeColor.value = savedColor;
  }

  // Восстанавливаем размер шрифта
  const savedSize = localStorage.getItem("acc-font-size");
  if (savedSize && ["normal", "medium", "large"].includes(savedSize)) {
    activeSize.value = savedSize;
  }

  // Применяем настройки
  applyColorShem();
  applyFontSize();

  // Инициализируем тёмную тему
  initTheme();
});

onMounted(() => {
  const saved = localStorage.getItem("acc-font-size");
  if (saved && sizes.find((s) => s.value === saved)) {
    activeSize.value = saved;
  }
  applyFontSize();
});

const applyImg = () => {
  const html = document.documentElement;
  html.classList.remove("img-off", "img-on", "col-off", "col-on");
  if (activeImg.value) {
    html.classList.add(`img-${activeImg.value}`);
  }
  localStorage.setItem("img-condition", activeImg.value);
};
watch(activeImg, applyImg);

onMounted(() => {
  const saved = localStorage.getItem("img-condition");

  if (saved && imf_off_on.find((s) => s.value === saved)) {
    activeImg.value = saved;
  }

  applyImg();
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
  document.body.classList.remove("no-scroll");
});
</script>

<style>
html[class*="col-black"] .custom-divider::before {
  display: none !important;
}
.no-scroll {
  overflow: hidden;
  position: fixed;
  width: 100%;
  height: 100%;
}
.custom-divider {
  height: 58px;
}

:root {
  --divider-color: #ffffff;
}

.dark {
  --divider-color: #252525;
}

.custom-divider::before {
  content: "";
  position: absolute;
  width: 20%;
  margin-top: 22px;
  border-bottom: 80px solid var(--divider-color);
  border-right: 50px solid transparent;
}

.bottom-header {
  width: 100%;
  height: 45px;
}

@media (max-width: 1150px) {
  html[class*="col-black"] .burger::before,
  html[class*="col-black"] .burger::after {
    background-color: black;
  }

  .blockl {
    width: 194px;
  }
  .custom-divider::before {
    width: 227px;
  }
  .institut-prava {
    left: 194px;
  }
  .menu-list {
    display: block;
  }

  .burger {
    display: flex;
    z-index: 50;
    align-items: center;
    justify-content: flex-end;
    width: 30px;
    height: 18px;
  }

  .burger span {
    height: 2px;
    width: 100%;
    transform: scale(1);
    background-color: #faf6f2;
  }

  .burger::before,
  .burger::after {
    content: "";
    position: absolute;
    height: 2px;
    width: 100%;
    background-color: #faf6f2;
    transition: all 0.3s ease 0s;
  }

  .burger::before {
    top: 0;
  }

  .burger::after {
    bottom: 0;
  }

  .burger.active:before {
    top: 50%;
    transform: translateY(-50%) rotate(45deg);
  }

  .burger.active:after {
    bottom: 50%;
    transform: translateY(50%) rotate(-45deg);
  }

  .burger.active span {
    opacity: 0;
  }
}

@media (max-width: 1250px) {
  html.acc-large .blockl {
    width: 194px;
  }
  html.acc-large .custom-divider::before {
    width: 227px;
  }
  html.acc-large .institut-prava {
    left: 194px;
  }
  html.acc-large .menu-list {
    display: block;
  }

  html.acc-large .burger {
    display: flex;
    z-index: 50;
    align-items: center;
    justify-content: flex-end;
    width: 30px;
    height: 18px;
  }

  html.acc-large .burger span {
    height: 2px;
    width: 100%;
    transform: scale(1);
  }

  html.acc-large .burger::before,
  html.acc-large .burger::after {
    content: "";
    position: absolute;
    height: 2px;
    width: 100%;
    transition: all 0.3s ease 0s;
  }

  html.col-white_black .burger span,
  html.col-white_black .burger::before,
  html.col-white_black .burger::after {
    background-color: white !important;
  }
  html.acc-large .burger::before {
    top: 0;
  }

  html.acc-large .burger::after {
    bottom: 0;
  }

  html.acc-large .burger.active:before {
    top: 50%;
    transform: translateY(-50%) rotate(45deg);
  }

  html.acc-large .burger.active:after {
    bottom: 50%;
    transform: translateY(50%) rotate(-45deg);
  }

  html.acc-large .burger.active span {
    opacity: 0;
  }
}
@media (max-width: 640px) {
  .custom-divider::before {
    display: none;
  }
  .custom-divider,
  .bottom-header {
    height: 3px;
  }

  .burger span {
    background-color: #ad282a;
  }
  .burger::before,
  .burger::after {
    background-color: #ad282a;
  }

  html.col-white_black .burger span,
  html.col-white_black .burger::before,
  html.col-white_black .burger::after {
    background-color: #000000 !important;
  }

  html.dark .burger span,
  html.dark .burger::before,
  html.dark .burger::after {
    background-color: #ffffff !important;
  }

  .burger.active::before,
  .burger.active::after,
  .burger.active span {
    background-color: #ffffff !important;
  }

  html.col-white_black .burger.active::before,
  html.col-white_black .burger.active::after,
  html.col-white_black .burger.active span {
    background-color: #ffffff !important;
  }

  html.col-black_white .burger.active::before,
  html.col-black_white .burger.active::after,
  html.col-black-white .burger.active span {
    background-color: #000000 !important;
  }
}
</style>
