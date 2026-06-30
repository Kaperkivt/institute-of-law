<template>
  <Teleport to="body">
    <div v-if="isVisible" class="preloader">
      <div class="item-2">
        <div
          class="w-full h-full flex gap-4 flex-row justify-center items-center"
        >
          <div class="dot dot-1"></div>
          <div class="dot dot-2"></div>
          <div class="dot dot-3"></div>
          <div class="dot dot-4"></div>
        </div>
      </div>
      <div class="item-3"></div>
      <div class="item-4"></div>
      <div class="item-5"></div>
    </div>
  </Teleport>
</template>

<style>
.preloader {
  position: fixed;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
  z-index: 9999;
}

.dot {
  height: 9px;
  width: 9px;
  border-radius: 100%;
  transition: opacity 0.5s ease;
}

.dot.hidden {
  opacity: 0;
}

@keyframes dot-light {
  100% {
    background-color: #f6a634;
    box-shadow:
      0 0 10px #f6a634,
      0 0 10px #f6a634;
  }
}

.item-2 {
  position: absolute;
  top: 0;
  height: 100%;
  width: 100%;
  background-color: #4d2e7b;
  z-index: 9997;
  transition: 1s;
}
.item-3 {
  position: absolute;
  top: 0;
  height: 100%;
  width: 100%;
  background-color: #f6a634;
  z-index: 9996;
  transition: 1s;
}
.item-4 {
  position: absolute;
  top: 0;
  height: 100%;
  width: 100%;
  background-color: #ad282a;
  z-index: 9995;
  transition: 1s;
}
</style>

<script setup>
import { onMounted, ref } from "vue";
import { watch } from "vue";
const isVisible = ref(true);

const props = defineProps({
  isVisible: {
    type: Boolean,
    default: false,
  },
});


watch(
  () => props.isVisible,
  (newVal) => {
    if (newVal) {
      // Сохраняем текущую позицию скролла
      const scrollY = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      // Восстанавливаем скролл
      const scrollY = document.body.style.top;
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      window.scrollTo(0, parseInt(scrollY || "0") * -1);
    }
  },
  { immediate: true }
);


onMounted(() => {
  setTimeout(() => {
    document
      .querySelector(".dot-1")
      ?.style.setProperty("animation", "dot-light 1.5s 0s forwards");
  }, 0);

  setTimeout(() => {
    document
      .querySelector(".dot-2")
      ?.style.setProperty("animation", "dot-light 1.5s 0.5s forwards");
  }, 0);

  setTimeout(() => {
    document
      .querySelector(".dot-3")
      ?.style.setProperty("animation", "dot-light 1.5s 1.0s forwards");
  }, 0);

  setTimeout(() => {
    document
      .querySelector(".dot-4")
      ?.style.setProperty("animation", "dot-light 1.5s 1.5s forwards");
  }, 0);
  setTimeout(() => {
    const dots = document.querySelectorAll(".dot");
    dots.forEach((dot) => dot.classList.add("hidden"));
  }, 3000);

  setTimeout(() => {
    const item2 = document.querySelector(".item-2");
    if (item2) item2.style.height = "0";
  }, 3000);
  setTimeout(() => {
    const item3 = document.querySelector(".item-3");
    if (item3) item3.style.height = "0";
  }, 3200);
  setTimeout(() => {
    const item4 = document.querySelector(".item-4");
    if (item4) item4.style.height = "0";
  }, 3400);

  setTimeout(() => {
    const preloader = document.querySelector(".preloader");
    if (preloader) {
      preloader.style.visibility = "hidden";
    }
  }, 3600);
  setTimeout(() => {
    isVisible.value = false;
  }, 4200);
});
</script>
