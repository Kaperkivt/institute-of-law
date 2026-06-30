<template>
  <!-- Загрузка -->
  <div
    v-if="loading"
    class="w-full aspect-[2.8/1] bg-gray-200 animate-pulse rounded-lg max-md:aspect-[1.87/1]"
  ></div>

  <!-- Ошибка -->
  <div
    v-else-if="error"
    class="text w-full aspect-[2.7/1] flex items-center justify-center text-custom-gray bg-gray-100 rounded-lg max-md:aspect-[1.87/1] px-4 col-white_black:bg-black"
  >
    {{ error }}
  </div>

  <!-- Карусель -->
  <div
    v-else-if="slides.length > 0"
    class="carouselka relative w-full overflow-hidden aspect-[2.7/1] col-black_white:border-2 max-md:aspect-[1.87/1]"
  >
    <!-- Контейнер слайдов -->
    <div
      ref="carouselRef"
      class="flex overflow-x-auto snap-x snap-mandatory scroll-smooth hide-scrollbar h-full w-full"
      @scroll.passive="handleScroll"
    >
      <div
        v-for="slide in slides"
        :key="slide.id"
        class="flex-shrink-0 w-full h-full snap-center relative"
      >
        <!-- Картинка -->
        <img
          :src="getFullImageUrl(slide.main_image)"
          :alt="slide.alt || slide.name"
          class="w-full h-full object-cover img-off:hidden"
          loading="eager"
        />

        <!-- Градиент -->
        <div
          class="bg-gradient-to-b from-black/70 to-black/20 absolute top-0 left-0 w-full h-full z-10 pointer-events-none object-cover img-off:hidden"
        ></div>
        <!-- Заголовок -->
        <div
          class="absolute top-8 left-0 w-full z-10 text-white px-4 max-md:top-1"
        >
          <div
            class="w-8/12 content mx-auto p-4 max-sm:w-full cursor-pointer col-black_white:bg-white col-white_black:bg-black img-off:text-black img-off:dark:text-white"
          >
            <RouterLink
              :to="`/news/${slide.id}`"
              class="text-[clamp(1rem,5vw,2.5rem)] font-semibold leading-tight hover:opacity-80 transition-opacity col-black_white:text-black acc-medium:text-[clamp(1.25rem,6.25vw,3.125rem)] acc-large:text-[clamp(1.5rem,7.5vw,3.75rem)]"
            >
              <h2>{{ slide.name }}</h2>
            </RouterLink>
          </div>
        </div>
      </div>
    </div>

    <!-- Кнопки навигации -->
    <div
      class="absolute bottom-10 left-0 w-full z-20 pointer-events-auto max-sm:hidden"
    >
      <div class="w-8/12 content flex mx-auto max-sm:justify-end gap-4">
        <button
          @click="prevSlide"
          :disabled="currentSlide === 0"
          class="p-2 w-[100px] max-sm:w-[70px] disabled:opacity-30 transition-opacity hover:opacity-80 col-white_black:bg-black col-black_white:bg-white img-off:bg-black"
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
          :disabled="currentSlide === slides.length - 1"
          class="p-2 w-[100px] max-sm:w-[70px] disabled:opacity-30 transition-opacity hover:opacity-80 col-white_black:bg-black col-black_white:bg-white img-off:bg-black"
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
    </div>

    <!-- Индикаторы -->
    <div class="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
      <button
        v-for="(slide, index) in slides"
        :key="slide.id"
        @click="
          currentSlide = index;
          scrollToSlide();
        "
        class="w-2 h-2 rounded-full transition-all"
        :class="index === currentSlide ? 'bg-white w-6' : 'bg-white/50'"
      />
    </div>
  </div>

  <!-- ПУСТОЕ СОСТОЯНИЕ -->
  <div
    v-else
    class="w-full aspect-[2.87/1] flex items-center justify-center relative overflow-hidden col-white_black:bg-black"
  >
    <div
      class="bg-gradient-to-b from-black/90 to-black/30 absolute top-0 left-0 w-full h-full z-10 pointer-events-none object-cover img-off:hidden"
    ></div>
    <img
      :src="zaglushka"
      alt="Заглушка"
      class="absolute inset-0 w-full h-full object-cover z-5 opacity-80 col-white_black:hidden"
    />

    <div
      class="flex flex-col w-full z-30 mt-12 p-8 gap-8 items-center rounded-lg text-center max-md:gap-2 max-md:mt-2"
    >
      <h2 class="main-heading font-bold text-white max-md:text-lg dark-white">
        Новостей пока нет
      </h2>
      <p
        class="text-white subtitle font-medium text-center opacity-[90%] dark:opacity-[100%] dark:text-white max-md:text-lg"
      >
        Загляните позже — мы обязательно добавим новые события
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import strelka_left from "@/assets/img/statika/strelka_left.png";
import strelka_right from "@/assets/img/statika/strelka_right.png";
import strelka_left_black from "@/assets/img/statika/strelka_left_black.png";
import strelka_right_black from "@/assets/img/statika/strelka_right_black.png";
import axios from "axios";
import zaglushka from "@/assets/img/statika/zaglushka-gorizont.png";

import { getUserErrorMessage } from "@/composables/errorMapper";

const currentSlide = ref(0);
const carouselRef = ref(null);

const getFullImageUrl = (imagePath) => {
  if (!imagePath || imagePath.trim() === "") {
    return zaglushka;
  }
  if (imagePath.startsWith("/")) {
    const fullUrl = `${import.meta.env.VITE_API_URL}${imagePath}`;
    return fullUrl;
  }
  console.log("Возвращаю как есть:", imagePath);
  return imagePath;
};

const slides = ref([]);
const loading = ref(true);
const error = ref(null);

const fetchNews = async () => {
  try {
    loading.value = true;
    error.value = null;
    const response = await axios.get(`${import.meta.env.VITE_API_URL}/news/`);
    slides.value = response.data.slice(0, 4);
  } catch (err) {
    error.value = getUserErrorMessage(err);
  } finally {
    loading.value = false;
  }
};

const nextSlide = () => {
  if (currentSlide.value < slides.value.length - 1) {
    currentSlide.value++;
    scrollToSlide();
  }
};

const prevSlide = () => {
  if (currentSlide.value > 0) {
    currentSlide.value--;
    scrollToSlide();
  }
};

const scrollToSlide = () => {
  if (carouselRef.value) {
    const slideWidth = carouselRef.value.clientWidth;
    carouselRef.value.scrollTo({
      left: slideWidth * currentSlide.value,
      behavior: "smooth",
    });
  }
};

const handleScroll = () => {
  if (!carouselRef.value || slides.value.length === 0) return;
  const scrollLeft = carouselRef.value.scrollLeft;
  const slideWidth = carouselRef.value.clientWidth;
  const newIndex = Math.round(scrollLeft / slideWidth);

  if (
    newIndex !== currentSlide.value &&
    newIndex >= 0 &&
    newIndex < slides.value.length
  ) {
    currentSlide.value = newIndex;
  }
};

onMounted(() => {
  fetchNews();
  setTimeout(() => {
    if (carouselRef.value) {
      carouselRef.value.addEventListener("scroll", handleScroll);
    }
  }, 100);
});

onUnmounted(() => {
  if (carouselRef.value) {
    carouselRef.value.removeEventListener("scroll", handleScroll);
  }
});
</script>

<style scoped>
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}

.hide-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

@media (max-width: theme("screens.mg")) {
  .content {
    width: 90%;
  }
}
</style>
