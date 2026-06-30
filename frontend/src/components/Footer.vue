<template>
  <footer
    v-if="footerData"
    class="footer w-full bg-[#4E4D4E] py-8 flex h-full items-center justify-center top-0 left-0 z-40 border1 col-white_black:bg-black col-black_white:bg-white"
  >
    <div class="block w-8/12">
      <div class="footer-line"></div>
      <div class="footer-content flex flex-row justify-between max-sm:flex-col acc-large:flex-col acc-large:gap-4">
        <div class="left-section">
          <ul class="links max-sm:my-4">
            <li v-for="link in links_social" :key="link.id">
              <a
                :href="link.url"
                target="_blank"
                rel="noopener noreferrer"
                class="text-footer text-white text"
                >{{ link.label }}</a
              >
            </li>
          </ul>
        </div>

        <div class="right-section max-sm:mb-4">
          <div class="flex flex-col address max-md:gap-2">
            <h1 class="text-footer fotterfont text-white text">
              ФГБОУ ВО «Челябинский государственный университет»
            </h1>
            <h1 class="text-footer fotterfont text-white text">
              {{ footerData.location.address }}
            </h1>
            <a
              v-if="footerData.contacts.phone.display"
              :href="footerData.contacts.phone.href"
              class="text-footer text-white text"
            >
              {{ footerData.contacts.phone.display }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import axios from "axios";


const footerData = ref(null);

const fetchFooterData = async () => {
  try {
    const response = await axios.get(`${import.meta.env.VITE_API_URL}/departments/footer-info/`);
    const data = response.data;
    
    footerData.value = {
      university: {
        name: "ФГБОУ ВО «Челябинский государственный университет»",
      },
      location: {
        address: data.address || "",
      },
      contacts: {
        phone: {
          display: data.phone_numb || "",
          href: data.phone_numb ? `tel:${data.phone_numb.replace(/\s/g, "")}` : "",
        },
        emails: [
          ...(data.email ? [{ label: data.email, href: `mailto:${data.email}` }] : []),
          ...(data.email_2 ? [{ label: data.email_2, href: `mailto:${data.email_2}` }] : []),
        ],
      },
      social: {
        vk: data.vk_link || null,
      },
    };
  } catch (error) {
    console.error("Ошибка загрузки данных футера:", error);
    footerData.value = null;
  }
};

const links_social = computed(() => {
  if (!footerData.value) return [];
  
  const links = [];
  
  if (footerData.value.social.vk) {
    links.push({
      id: 1,
      label: "vk.com/csu_law",
      url: footerData.value.social.vk,
      type: "social",
    });
  }
  
  if (footerData.value.contacts.emails) {
    footerData.value.contacts.emails.forEach((email, index) => {
      links.push({
        id: 2 + index,
        label: email.label,
        url: email.href,
        type: "email",
      });
    });
  }
  
  return links;
});

onMounted(() => {
  fetchFooterData();
});
</script>

<style>
@media (max-width: theme("screens.mg")) {
  .block {
    width: 90%;
  }
}
</style>