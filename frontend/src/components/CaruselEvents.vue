<template>
  <div
    class="img_off_on w-full h-[440px] bg-custom-red flex items-center justify-center dark:bg-custom-gray border1 col-black_white:bg-white col-white_black:bg-black"
  >
    <div
      v-if="props.images && props.images.length > 0"
      class="content w-8/12 flex flex-col overflow-hidden my-auto justify-center"
    >
      <div
        ref="carouselContainer"
        class="flex gap-4 overflow-x-auto hide-scrollbar scroll-smooth snap-mandatory snap-x"
        @scroll.passive="handleScroll"
      >
        <div
          v-for="(image, index) in props.images"
          :key="index"
          class="flex-shrink-0 w-full snap-center md:w-[calc((100%-32px)/3)] h-[300px] md:h-[300px] rounded-lg overflow-hidden"
        >
          <img
            :src="getImageUrl(image)"
            :alt="`Изображение ${index + 1}`"
            class="image_border w-full h-full object-cover"
            @error="handleImageError($event, index)"
          />
        </div>
      </div>

      <!-- Навигация: стрелки + индикаторы -->
      <div class="navigation flex w-full mt-4 z-30  items-center justify-between max-md:justify-center">
        <!-- Стрелки -->
        <div class="w-3/12 flex gap-2 max-sm:hidden">
          <button
            @click="prevSlide"
            :disabled="!canScrollLeft"
            class="p-2 rounded-full w-full transition-all duration-300 hover:opacity-80 col-white_black:bg-black img-off:bg-black"
            :class="{
              'opacity-100 cursor-pointer': canScrollLeft,
              'opacity-30 cursor-not-allowed': !canScrollLeft
            }"
          >
            <img
              :src="strelka_left"
              alt="Стрелка влево"
              class="arrow-icon arrow-norm"
            />
            <img
              :src="strelka_left_black"
              alt="Стрелка влево"
              class="arrow-icon arrow-black"
            />
            <img
              :src="strelka_left"
              alt="Стрелка влево"
              class="arrow-icon arrow-white"
            />
          </button>
          <button
            @click="nextSlide"
            :disabled="!canScrollRight"
            class="p-2 rounded-full w-full transition-all duration-300 hover:opacity-80 col-white_black:bg-black img-off:bg-black"
            :class="{
              'opacity-100 cursor-pointer': canScrollRight,
              'opacity-30 cursor-not-allowed': !canScrollRight
            }"
          >
            <img
              :src="strelka_right"
              alt="Стрелка вправо"
              class="arrow-icon arrow-norm"
            />
            <img
              :src="strelka_right_black"
              alt="Стрелка вправо"
              class="arrow-icon arrow-black"
            />
            <img
              :src="strelka_right"
              alt="Стрелка вправо"
              class="arrow-icon arrow-white"
            />
          </button>
        </div>

        <!-- Индикаторы -->
        <div class="flex gap-4 items-center hidden max-sm:block">
          <button
              v-for="(image, index) in props.images"
              :key="`indicator-${index}`"
              @click="scrollToIndex(index)"
              class="rounded-full transition-all duration-300 hover:scale-125"
              :class="[
                index === currentSlide
                  ? 'bg-white w-8 h-2 indicator-active'
                  : 'bg-white/50 w-2 h-2 hover:bg-white/80 indicator-inactive'
              ]"
              />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import strelka_left from "@/assets/img/statika/strelka_left.png";
import strelka_right from "@/assets/img/statika/strelka_right.png";
import strelka_left_black from "@/assets/img/statika/strelka_left_black.png";
import strelka_right_black from "@/assets/img/statika/strelka_right_black.png";
import { ref, computed, onMounted, onUnmounted, watch } from "vue";
import zaglushka from "@/assets/img/statika/zaglushka.png";

const props = defineProps({
  images: {
    type: Array,
    default: () => [],
  },
  showTitle: {
    type: Boolean,
    default: true,
  },
});



const getImageUrl = (image) => {
  if (!image) return zaglushka;
  const path = image.url || image.fileUrl || image.src;

  if (!path) return zaglushka;
  if (path.startsWith("http")) return path;
  const normalized = path.startsWith("/") ? path : `/${normalized}`;
  return `${import.meta.env.VITE_API_URL}${normalized}`;
};

const carouselContainer = ref(null);
const slideWidth = ref(0);
const scrollPosition = ref(0);
const currentSlide = ref(0);

const calculateSlideWidth = () => {
  if (!carouselContainer.value) return 0;
  const firstSlide = carouselContainer.value.querySelector(".flex-shrink-0");
  slideWidth.value = firstSlide ? firstSlide.offsetWidth : 0;
};

const getSlideWidth = () => slideWidth.value;

const handleResize = () => {
  calculateSlideWidth();
};

// Вычисляемые свойства для проверки возможности прокрутки
const canScrollLeft = computed(() => {
  return scrollPosition.value > 5;
});

const canScrollRight = computed(() => {
  if (!carouselContainer.value || !props.images.length) return false;
  const el = carouselContainer.value;
  const maxScroll = el.scrollWidth - el.clientWidth;
  return scrollPosition.value < maxScroll - 5;
});

// Обработка прокрутки
const handleScroll = () => {
  if (!carouselContainer.value || !props.images.length) return;

  const el = carouselContainer.value;
  const scrollLeft = el.scrollLeft;
  const slideW = getSlideWidth() + 16; // ширина + gap

  // Обновляем позицию прокрутки
  scrollPosition.value = scrollLeft;

  // Определяем текущий индекс слайда
  const newIndex = Math.round(scrollLeft / slideW);
  if (
    newIndex !== currentSlide.value &&
    newIndex >= 0 &&
    newIndex < props.images.length
  ) {
    currentSlide.value = newIndex;
  }
};

// Прокрутка к конкретному индексу
const scrollToIndex = (index) => {
  if (!carouselContainer.value) return;
  const slideW = getSlideWidth() + 16;
  carouselContainer.value.scrollTo({
    left: slideW * index,
    behavior: "smooth",
  });
};

const prevSlide = () => {
  if (!carouselContainer.value) return;
  const scrollAmount = getSlideWidth() + 16;
  const currentScroll = carouselContainer.value.scrollLeft;
  if (currentScroll > 0) {
    carouselContainer.value.scrollBy({
      left: -scrollAmount,
      behavior: "smooth",
    });
  }
};

const nextSlide = () => {
  if (!carouselContainer.value) return;
  const scrollAmount = getSlideWidth() + 16;
  const maxScroll =
    carouselContainer.value.scrollWidth - carouselContainer.value.clientWidth;
  const currentScroll = carouselContainer.value.scrollLeft;
  if (currentScroll < maxScroll) {
    carouselContainer.value.scrollBy({
      left: scrollAmount,
      behavior: "smooth",
    });
  }
};

const handleImageError = (event, index) => {
  console.warn(`Не удалось загрузить изображение #${index + 1}`);
  event.target.src = zaglushka;
  event.target.alt = "Изображение недоступно";
};

// Сброс при изменении изображений
watch(
  () => props.images,
  () => {
    scrollPosition.value = 0;
    currentSlide.value = 0;
    if (carouselContainer.value) {
      carouselContainer.value.scrollLeft = 0;
    }
  }
);

onMounted(() => {
  calculateSlideWidth();
  window.addEventListener("resize", handleResize);
});

onUnmounted(() => {
  window.removeEventListener("resize", handleResize);
});
</script>

<style scoped>
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}


@media (max-width: theme("screens.mg")) {
  .content {
    width: 90%;
  }
}
</style>