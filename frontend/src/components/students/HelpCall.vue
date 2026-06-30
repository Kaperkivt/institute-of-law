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
          Заказать справку вызов
        </div>
        <div
          class="flex flex-col w-8/12 justify-center mx-auto items-center mt-8 max-md:w-full"
        >
          <div class="flex flex-col w-fit">
            <h2
              class="subtitle text-custom-gray dark:text-white font-medium max-md:px-4"
            >
              Институт права ЧелГУ
            </h2>
            <p
              class="text text-custom-gray dark:text-white mt-4 opacity-80 max-md:px-4"
            >
              Справка о том, что вы обучаетесь в институте права.<br />
              Необходима для получения учебного отпуска.
            </p>

            <div
              class="yandex-form-container w-full max-w-lg mt-4 flex flex-col"
            >
              <iframe
                src="https://forms.yandex.ru/u/6a00991249af479d81c1bb79?iframe=1"
                frameborder="0"
                name="ya-form-6a00991249af479d81c1bb79"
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

const breadcrumbs = [
  {
    text: "Студентам Заочное",
    to: { name: "zaochno" },
  },
  {
    text: "Заказать справку вызов",
    to: null,
  },
];
</script>
