<template>
  <!-- Загрузка -->
  <div v-if="departmentsLoading" class="flex justify-center items-center py-20">
    <div class="text-2xl text-custom-gray">Загрузка...</div>
  </div>

  <!-- Юридическая клиника -->
  <div
    v-else-if="lawClinic"
    class="ur_blok bg-custom-red flex-col w-full h-auto relative py-4 min-h-[450px] dark:bg-custom-gray col-black_white:bg-white col-white_black:bg-black max-md:min-h-[350px]"
  >
    <div class="ur-blok mx-auto w-8/12 flex flex-col items-start z-20">
      <div class="w-full">
        <div class="flex m-2 w-full">
          <div class="container_ur relative">
            <div class="flex items-center justify-center w-full">
              <RouterLink to="/clinic">
                <h1
                  class="main-heading cursor-pointer font-inter font-semibold text-white my-6 hover:underline max-md:my-1"
                >
                  Юридическая клиника
                </h1>
              </RouterLink>
            </div>
            <h1
              class="subtitle2 text-center text-white mt-4"
              v-html="lawClinic.description"
            ></h1>
          </div>
        </div>

        <div class="w-full mt-8">
          <div class="flex w-full">
            <div class="cont cursor-pointer w-1/2 relative">
              <h1 class="text text-white mt-2 font-inter text-left text-xl">
                s
                {{ lawClinic.email }}
              </h1>
            </div>
            <div class="cont w-1/2 relative">
              <h1
                v-if="lawClinic.additionalText"
                class="text text-white mt-2 font-inter text-right text-xl"
                v-html="lawClinic.additionalText"
              ></h1>
              <h1
                v-else
                class="text text-white mt-2 font-inter text-right text-xl"
              >
                {{ lawClinic.address }}
              </h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Пустое состояние -->
  <div
    v-else
    class="flex justify-center items-center py-20 px-4 col-white_black:bg-black"
  >
    <div class="subtitle text-2xl text-custom-gray text-center dark:text-white">
      Информация о юридической клинике временно отсутствует
    </div>
  </div>

  <!-- Карта -->
  <div
    class="first_blok bg-custom-white flex-col w-full h-auto relative min-h-[500px]"
  >
    <div class="flex justify-center items-center w-full h-[500px]">
      <iframe
        src="https://yandex.ru/map-widget/v1/?um=constructor%3Aae6fcae01b96a3df2c81ad0b796b665754d738688712d6e51d0b712f18e31a28&amp;source=constructor"
        width="100%"
        height="500"
        frameborder="0"
      ></iframe>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import axios from "axios";

const route = useRoute();

const departmentsLoading = ref(true);
const allDepartments = ref([]);
const lawClinic = ref(null);
const fetchData = async () => {
  departmentsLoading.value = true;

  try {
    const response = await axios.get(
      `${import.meta.env.VITE_API_URL}/departments/`,
    );
    allDepartments.value = response.data;
    lawClinic.value = response.data.find((item) => item.type === "law_clinic");
    console.log("Юрклиника:", lawClinic.value);
  } catch (err) {
    console.error("[Departments] Fetch failed:", err);
  } finally {
    departmentsLoading.value = false;
  }
};

onMounted(() => {
  fetchData();
});
</script>

<style>
@media (max-width: 1300px) {
  .headline-ur {
    font-size: 36px;
  }

  .text-ur {
    font-size: 20px;
  }
}

@media (max-width: theme("screens.mg")) {
  .ur-blok {
    width: 90%;
  }
}
</style>
