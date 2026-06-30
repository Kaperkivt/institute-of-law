<script setup>
const props = defineProps({
  columns: { type: Array, required: true },
  data: { type: Array, required: true, default: () => [] },
});
</script>

<template>
  <div class="overflow-x-auto w-full">
    <table
      class="min-w-full w-full border-collapse border border-gray-300 border1"
    >
      <thead class="bg-gray-50">
        <tr>
          <th
            v-for="col in props.columns"
            :key="col.key"
            class="text border border-gray-300 text-xl font-semibold text-custom-gray px-4 py-2 col-white_black:bg-black"
          >
            {{ col.label }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="row in props.data"
          :key="row.id || row._id || Math.random().toString(36).slice(2, 10)"
          class="hover:bg-gray-50 col-white_black:hover:bg-[#5B5B5B]"
        >
          <td
            v-for="col in props.columns"
            :key="col.key"
            class="text border border-gray-300 px-4 py-2 text-center dark:text-white"
          >
            {{ row[col.key] }}
          </td>
        </tr>
      </tbody>
    </table>

    <div
      v-if="props.data.length === 0"
      class="flex justify-center py-8 text-gray-500"
    >
      Нет данных для отображения
    </div>
  </div>
</template>
