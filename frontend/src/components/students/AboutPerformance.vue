<template>
  <div class="container-event min-h-screen col-white_black:bg-black">
    <div class="w-full flex mb-16 justify-center items-center">
      <div class="flex flex-col justify-center w-full mx-auto z-10">
        <!--ХЛЕБНЫЕ КРОШКИ-->
        <div class="bc w-full my-12 max-sm:my-8">
          <BreadCrumbs :items="breadcrumbs" />
        </div>

        <div
          class="main-heading heading text-custom-gray text-4xl w-8/12 mx-auto text-center font-semibold dark:text-white"
        >
          Заказать справку об успеваемости
        </div>
        <div
          class="flex flex-col w-8/12 justify-center mx-auto items-center mt-8 max-md:w-full"
        >
          <div class="flex flex-col w-fit">
            <div class="yandex-form-container w-full max-w-lg flex flex-col">
              <iframe
                src="https://forms.yandex.ru/u/6a15cc671f1eb5170fbc79a9?iframe=1"
                frameborder="0"
                name="ya-form-69ff4aad84227c5bd91c22b3"
                width="100%"
                height="600"
                class="yandex-iframe"
              >
              </iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import BreadCrumbs from "../BreadCrumbs.vue";
import { computed } from "vue";
import { useRoute } from "vue-router";
const route = useRoute();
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
        text: "Заказать справку об успеваемости",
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
      text: "Заказать справку об успеваемости",
      to: null,
    },
  ];
});
</script>
