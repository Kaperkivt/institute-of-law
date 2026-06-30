<template>
  <div class="w-full">
    <div
      class="bg-white p-4 my-2 rounded-lg shadow-lg col-white_black:bg-black col-black_white:bg-white col-black_white:border-2 relative dark:bg-custom-gray"
    >
      <!-- Кнопка закрытия -->
      <button
        @click="emit('update:open', false)"
        class="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 col-white_black:hover:bg-gray-800 col-black_white:hover:bg-gray-300 transition-colors z-10"
        aria-label="Закрыть панель"
      >
        <svg
          class="w-5 h-5 text-gray-600 dark:text-gray-300 col-white_black:text-white col-black_white:text-black"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>

      <div class="flex flex-row justify-between gap-4 max-md:flex-col pt-6">
        <!-- Размер шрифта -->
        <div class="flex-1 min-w-[140px] flex flex-col max-md:hidden">
          <p class="text-[22px] text font-medium mb-2 text-[#333333] col-white_black:text-white col-black_white:text-black dark:text-white">
            Размер шрифта
          </p>
          <label
            v-for="opt in fontSizes"
            :key="opt.value"
            class="flex items-center gap-3 cursor-pointer"
          >
            <input
              type="radio"
              name="font-size"
              :value="opt.value"
              v-model="sizeModel"
              class="peer sr-only"
            />
            <span
              class="w-5 h-5 rounded-full border-2 border-gray-400  peer-checked:bg-black transition-all duration-200 col-white_black:peer-checked:bg-white dark:peer-checked:bg-white"
            ></span>
            <span
              class="text text-gray-700 peer-checked:text-black peer-checked:font-medium transition-colors text-[22px] col-white_black:text-white col-white_black:peer-checked:text-white dark:peer-checked:text-white dark:text-white"
            >
              {{ opt.label }}
            </span>
          </label>
        </div>

        <!-- Цветовая схема -->
        <div class="flex-1 min-w-[140px] flex flex-col">
          <p class="text-[22px] text font-medium mb-2 text-[#333333] col-white_black:text-white col-black_white:text-black dark:text-white">
            Цветовая схема
          </p>
          <label
            v-for="opt in colorSchemes"
            :key="opt.value"
            class="flex items-center gap-3 cursor-pointer"
          >
            <input
              type="radio"
              name="color-scheme"
              :value="opt.value"
              v-model="colorModel"
              class="peer sr-only"
            />
            <span
              class="w-5 h-5 rounded-full border-2 border-gray-400  peer-checked:bg-black transition-all duration-200 col-white_black:peer-checked:bg-white dark:peer-checked:bg-white"
            ></span>
            <span
              class="text text-gray-700 peer-checked:text-black peer-checked:font-medium transition-colors text-[22px] col-white_black:text-white col-white_black:peer-checked:text-white dark:peer-checked:text-white dark:text-white"
            >
              {{ opt.label }}
            </span>
          </label>
        </div>

        <!-- Изображения -->
        <div class="flex-1 min-w-[140px] flex flex-col">
          <p class="text-[22px] text font-medium mb-2 text-[#333333] col-white_black:text-white col-black_white:text-black dark:text-white">
            Изображения
          </p>
          <label
            v-for="opt in imageOptions"
            :key="opt.value"
            class="flex items-center gap-3 cursor-pointer"
          >
            <input
              type="radio"
              name="images-toggle"
              :value="opt.value"
              v-model="imagesModel"
              class="peer sr-only"
            />
            <span
              class="w-5 h-5 rounded-full border-2 border-gray-400  peer-checked:bg-black transition-all duration-200 col-white_black:peer-checked:bg-white dark:text-white dark:peer-checked:bg-white"
            ></span>
            <span
              class="text text-gray-700 peer-checked:text-black peer-checked:font-medium transition-colors text-[22px] col-white_black:text-white col-white_black:peer-checked:text-white dark:peer-checked:text-white dark:text-white"
            >
              {{ opt.label }}
            </span>
          </label>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, watch, onMounted } from "vue";

//Что принимает от родителя
const props = defineProps({
  open: Boolean,
  size: String,
  color: String,
  images: String,
  isDark: Boolean,
});

//Что отправляет родителю
const emit = defineEmits([
  "update:open",
  "update:size",
  "update:color",
  "update:images",
]);

const sizeModel = computed({
  get: () => props.size,
  set: (val) => emit("update:size", val),
});
const colorModel = computed({
  get: () => props.color,
  set: (val) => emit("update:color", val),
});
const imagesModel = computed({
  get: () => props.images,
  set: (val) => emit("update:images", val),
});

const fontSizes = [
  { value: "normal", label: "Обычный" },
  { value: "medium", label: "Средний" },
  { value: "large", label: "Большой" },
];
const colorSchemes = [
  { value: "normal_color", label: "Обычный" },
  { value: "black_white", label: "Чёрный на белом" },
  { value: "white_black", label: "Белый на чёрном" },
];
const imageOptions = [
  { value: "on", label: "Включить" },
  { value: "off", label: "Выключить" },
];

// Применение размера шрифта
const applyFontSize = (size) => {
  const html = document.documentElement;
  html.classList.remove("acc-normal", "acc-medium", "acc-large");
  html.classList.add(`acc-${size}`);
  localStorage.setItem("acc-font-size", size);
};

// Применение цветовой схемы
const applyColorScheme = (color, isDarkMode) => {
  const html = document.documentElement;
  html.classList.remove(
    "col-normal_color",
    "col-black_white", 
    "col-white_black",
  );
  
  
  if (isDarkMode) {
    html.classList.add("dark");
    localStorage.setItem("col-color-scheme", "normal_color");
    return;
  }
  

  html.classList.remove("dark");
  if (color !== "normal_color") {
    html.classList.add(`col-${color}`);
  }
  localStorage.setItem("col-color-scheme", color);
};

// Применение настройки изображений
const applyImages = (images) => {
  const html = document.documentElement;
  html.classList.remove("img-on", "img-off");
  html.classList.add(`img-${images}`);
  localStorage.setItem("img-condition", images);
};

watch(sizeModel, (newVal) => applyFontSize(newVal));
watch(colorModel, (newVal) => applyColorScheme(newVal, props.isDark));
watch(imagesModel, (newVal) => applyImages(newVal));



onMounted(() => {
  const savedSize = localStorage.getItem("acc-font-size");
  const savedColor = localStorage.getItem("col-color-scheme");
  const savedImg = localStorage.getItem("img-condition");

  if (savedSize && fontSizes.find((f) => f.value === savedSize)) {
    emit("update:size", savedSize);
  }
  if (
    savedColor &&
    colorSchemes.find((c) => c.value === savedColor) &&
    !props.isDark
  ) {
    emit("update:color", savedColor);
  }
  if (savedImg && imageOptions.find((i) => i.value === savedImg)) {
    emit("update:images", savedImg);
  }
  applyFontSize(sizeModel.value);
  applyColorScheme(colorModel.value, props.isDark);
  applyImages(imagesModel.value);
});
</script>
