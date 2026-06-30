<template>
  <div
    class="employee_block w-full bg-[#F3F3F3] rounded-lg flex flex-row dark:bg-custom-gray col-white_black:bg-black border1 min-h-[266px] max-md:min-h-fit"
  >
    <!-- прелоудер-->
    <div v-if="isLoading" class="flex flex-row w-full p-4 animate-pulse">
      <div
        class="w-[210px] h-[266px] bg-gray-300 dark:bg-gray-600 rounded-lg col-white_black:bg-gray-700 flex-shrink-0"
      ></div>

      <div class="ml-8 mt-4 flex-1 flex items-center">
        <div
          class="w-full h-12 bg-gray-300 dark:bg-gray-600 rounded col-white_black:bg-gray-700"
        ></div>
      </div>
    </div>

    <template v-else>

<div class="img flex w-[210px] h-[266px] max-md:w-[120px] max-md:h-[160px] my-auto  max-md:my-0 flex-shrink-0">
    
    <!-- Фотография -->
    <div
      v-if="image"
      class="border2 employee_img flex w-full h-full overflow-hidden img-off:hidden"
    >
      <img
        :src="image"
        alt="фотография"
        class="w-full h-full object-cover rounded-lg"
      />
    </div>
    
    <!-- Заглушка -->
    <div
      v-else
      class="border2 employee_img flex w-full h-full overflow-hidden bg-gray-200 img-off:hidden"
    >
      <img
        :src="zaglushka"
        alt="фотография"
        class="w-full h-full object-cover rounded-lg"
      />
    </div>
  </div>

      <div class="emplo flex flex-col mt-8 yee_inf mt-4 pl-4 pr-2 max-md:items-start max-md:mt-2">
        <router-link
          v-if="id"
          :to="employeeLink"
          class="text name text-custom-gray font-bold text-2xl dark:text-white hover:text-[#F6A634] transition-colors cursor-pointer"
        >
          {{ name }}
        </router-link>
        <div
          v-else
          class="text name text-custom-gray font-bold  dark:text-white"
        >
          {{ name }}
        </div>

        <div
          class="text post text-custom-gray font-medium  mt-2 dark:text-white"
        >
          Должность: {{ post }}
        </div>
        <div
          v-if="email"
          class="text email text-custom-gray font-medium  mt-2 dark:text-white"
        >
          Почта: {{ email }}
        </div>
        <div
          v-if="phone"
          class="text email text-custom-gray font-medium  mt-2 dark:text-white"
        >
          Телефон: {{ phone }}
        </div>
        <div
          v-if="office"
          class="text email text-custom-gray font-medium mt-2 dark:text-white"
        >
          Кабинет: {{ office }}
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed } from "vue";
import zaglushka from "@/assets/img/statika/zaglushka.png";

const props = defineProps({
  id: { type: [Number, String], required: false },
  image: { type: String, default: "" },
  name: { type: String, default: "" },
  post: { type: String, default: "" },
  email: { type: String, default: "" },
  phone: { type: String, default: "" },
  office: { type: String, default: "" },
  isLoading: { type: Boolean, default: false },
  departmentId: { type: [Number, String], required: false },
  from: { type: String, required: false, default: 'default' }
});

const employeeLink = computed(() => {
  const query = { from: props.from };
  

  if (props.departmentId) {
    query.departmentId = props.departmentId;
  }
  
  return {
    name: 'employee',
    params: { id: props.id },
    query: query
  };
});
</script>