<template>
  <div
    class="container-event min-h-screen col-white_black:bg-black col-black_white:bg-white"
  >
    <div class="w-full flex mb-16 justify-center items-center">
      <div class="w-full mx-auto z-10">
        <!--ХЛЕБНЫЕ КРОШКИ-->
        <div class="bc w-full my-12 max-sm:my-8">
          <BreadCrumbs :items="breadcrumbs" />
        </div>

        <div
          class="main-heading heading text-custom-gray text-4xl w-8/12 mx-auto text-center font-semibold dark:text-white"
        >
          Заказать справку об успеваемости
        </div>
        <div class="yandex-form-container">
          <iframe
            src="https://forms.yandex.ru/u/6a15cc671f1eb5170fbc79a9?iframe=1"
            frameborder="0"
            name="ya-form-6a15cc671f1eb5170fbc79a9"
            width="100%"
            height="600"
            class="yandex-iframe"
          >
          </iframe>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import BreadCrumbs from "../BreadCrumbs.vue";

const breadcrumbs = [
  {
    text: "Студентам Заочное",
    to: { name: "zaochno" },
  },
  {
    text: "Заказать спрвку об успеваемости",
    to: null,
  },
];
</script>
