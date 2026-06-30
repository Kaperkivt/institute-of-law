<template>
  <div class="w-full flex justify-center col-white_black:bg-black">
    <div class="w-full flex flex-col justify-center items-center">
      <!--ХЛЕБНЫЕ КРОШКИ-->
      <div class="bc w-full my-12 max-sm:my-8">
        <BreadCrumbs :items="breadcrumbs" />
      </div>
      <h1
        class="main-heading text-custom-gray text-center font-semibold dark:text-white"
      >
        Наука
      </h1>

      <div
        class="block-science grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-8/12 max-md:flex max-md:flex-col max-md:items-center"
      >
        <ScienceBlock
          v-for="item in sections"
          :key="item.title"
          :id="item.id"
          :image="item.image"
          :name="item.name"
          :previous_page="previous_page"
        />
      </div>

      <div
        class="border1 vestniik w-full bg-custom-red mt-24 dark:bg-custom-black col-white_black:bg-black col-black_white:bg-white"
      >
        <div
          class="main-heading heading text-white  text-center font-semibold py-8"
        >
          <a
            :href="vestnikChelgu"
            rel="noopener noreferrer"
            class="external-link cursor-pointer font-inter hover:underline"
            target="_blanck"
          >
            Вестник ЧелГУ
          </a>
        </div>
        <div
          class="text inf w-8/12 mx-auto mb-12  text-white text-left leading-10 font-light s"
        >
          {{ infVestnik }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import ScienceBlock from "../news/NewsBlock.vue";
import BreadCrumbs from "../BreadCrumbs.vue";
import { ref, computed, onMounted } from "vue";
import { useRoute } from "vue-router";

import axios from "axios";
import sections1 from "@/assets/img/news1.jpg";
import sections2 from "@/assets/img/news2.jpg";
import sections3 from "@/assets/img/news4.jpg";



const breadcrumbs = [
  {
    text: "Наука",
    to: { name: "science" },
  },
];

const distanceImages = ref([]);

const loading = ref(false);
const error = ref(null);

const getFullImageUrl = (filePath) => {
  if (!filePath) return '';
  if (filePath.startsWith('http')) return filePath;
  return `${import.meta.env.VITE_API_URL}${filePath}`;
};
const fetchFiles = async () => {
  try {
    loading.value = true;
    error.value = null;

    const [imagesResponse] = await Promise.all([
      // Изображения
      axios.get(`${import.meta.env.VITE_API_URL}/files/images_distance/`)
    ]);


    distanceImages.value = imagesResponse.data || [];
    
  } catch (err) {

    error.value = err.response?.data?.detail || err.message || "Не удалось загрузить информацию";
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchFiles();
});
const vestnikChelgu = "https://journals.csu.ru/index.php/BulletinCSU";

const previous_page = "science";
const infVestnik = `Журнал публикует результаты исследований известных и молодых учёных, научные статьи, рецензии на монографии и отзывы на диссертации.
Принимаются статьи по актуальным вопросам истории и теории государства и права, частному праву, гражданскому и арбитражному процессу, уголовному праву и процессу и криминологии. Периодичность: 4 раза в год Полные тексты журналов Вы можете увидеть на сайте библиотеки"
Челябинского государственного университета, а также на сайте журнала Дополнительную информацию следует уточнять у ответственного секретаря журнала - Кузнецовой Ольги Валерьевны (каб. 315 - кафедра гражданского права и процесса, г. Челябинск, ул. Братьев Кашириных 129. тел. 799-71-84).`;
const sections = computed(() => {
  const fallbackImages = [sections1, sections2, sections3];
  
  return [
    {
      id: "contests",
      image: distanceImages.value[0] 
        ? getFullImageUrl(distanceImages.value[0].image_url) 
        : fallbackImages[0],
      name: "Конкурсы и гранты",
    },
    {
      id: "conferences",
      image: distanceImages.value[1] 
        ? getFullImageUrl(distanceImages.value[1].image_url) 
        : fallbackImages[1],
      name: "Конференции и семинары",
    },
    {
      id: "achievements",
      image: distanceImages.value[2] 
        ? getFullImageUrl(distanceImages.value[2].image_url) 
        : fallbackImages[2],
      name: "Основные научные достижения",
    },
  ];
});

</script>

<style>
@media (max-width: 1150px) {
  .block-science,
  .inf {
    width: 90%;
  }
}
</style>
