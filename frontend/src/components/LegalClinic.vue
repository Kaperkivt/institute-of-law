<template>
  <div class="container-event min-h-screen col-white_black:bg-black">
    <div class="w-full flex mb-16 justify-center items-center">
      <div class="flex flex-col justify-center w-full mx-auto z-10">
        <!--ХЛЕБНЫЕ КРОШКИ-->
        <div class="bc w-full my-12 max-sm:my-8">
          <BreadCrumbs :items="breadcrumbs" />
        </div>

        <div
          class="clinic flex flex-col w-8/12 justify-center mx-auto items-center mt-8 max-md:w-full"
        >
          <div class="flex flex-col w-full">
            <div class="subtitle2 text-custom-gray">Страница в разработке</div>
            <p class="text text-custom-gray mb-8 dark:text-white">
              Мы работаем над улучшением сервиса юридической клиники. Но вы уже
              можете получить консультацию — заполните форму ниже, и мы свяжемся
              с вами в ближайшее время.
            </p>
          </div>

          <!-- ЯНДЕКС ФОРМА -->
          <div
            class="yandex-form-wrapper w-full flex justify-center bg-white p-2"
          >
            <iframe
              ref="yandexForm"
              src="https://forms.yandex.ru/u/6a3ca466902902a43c9d9302?iframe=1"
              frameborder="0"
              name="ya-form-6a3ca466902902a43c9d9302"
              class="yandex-form-iframe"
              allow="clipboard-write"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import BreadCrumbs from "./BreadCrumbs.vue";

const breadcrumbs = [
  {
    text: "Юридическая клиника",
    to: null,
  },
];

const yandexForm = ref(null);

onMounted(() => {
  if (
    !document.querySelector(
      'script[src="https://forms.yandex.ru/_static/embed.js"]',
    )
  ) {
    const script = document.createElement("script");
    script.src = "https://forms.yandex.ru/_static/embed.js";
    script.async = true;
    document.body.appendChild(script);
  }
});
</script>

<style scoped>
.yandex-form-wrapper {
  margin-top: 2rem;
}

.yandex-form-iframe {
  width: 100%;
  max-width: 650px;
  height: 600px;
  border: none;
}

@media (max-width: theme("screens.mg")) {
  .clinic {
    width: 90%;
  }

  .yandex-form-iframe {
    height: 700px;
  }
}
</style>
