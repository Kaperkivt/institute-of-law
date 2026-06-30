import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "main",
      component: () => import("@/layers/MainLayer.vue"),
    },
    {
      path: "/about",
      name: "about",
      component: () => import("@/layers/AboutPage.vue"),
    },
    {
      path: "/about/kafedra/:id",
      name: "kafedra-detail",
      component: () => import("@/layers/KafedraDetailPage.vue"),
    },
    {
      path: "/about/laboratory/:id",
      name: "laboratory-detail",
      component: () => import("@/layers/LaboratoryDetailPage.vue"),
    },
    {
      path: "/news",
      name: "news",
      component: () => import("@/layers/NewsPage.vue"),
    },
    {
      path: "/news/:id",
      name: "news-detail",
      component: () => import("@/layers/NewsDetailPage.vue"),
    },
    {
      path: "/events",
      name: "events",
      component: () => import("@/layers/EventsPage.vue"),
    },
    {
      path: "/events/:id",
      name: "event-detail",
      component: () => import("@/layers/EventDetailPage.vue"),
    },
    {
      path: "/dekanat",
      name: "dekanat",
      component: () => import("@/layers/DekanatPage.vue"),
    },
    {
      path: "/ochno",
      name: "ochno",
      component: () => import("@/layers/OchnoPage.vue"),
    },
    {
      path: "/ochno/training",
      name: "trainig",
      component: () => import("@/layers/AboutTrainingPage.vue"),
    },
    {
      path: "/ochno/performance",
      name: "performance",
      component: () => import("@/layers/AboutPerformancePage.vue"),
    },
    {
      path: "/zaochno/performance",
      name: "performance2",
      component: () => import("@/layers/AboutPerformanceZaPage.vue"),
    },
    {
      path: "/ochno/schedule",
      name: "schedule",
      component: () => import("@/layers/SchedulePage.vue"),
    },
    {
      path: "/zaochno",
      name: "zaochno",
      component: () => import("@/layers/ZaochnoPage.vue"),
    },
    {
      path: "/zaochno/training",
      name: "trainigza",
      component: () => import("@/layers/AboutTrainingZAPage.vue"),
    },
    {
      path: "/zaochno/helpcall",
      name: "helpcall",
      component: () => import("@/layers/HelpCallPage.vue"),
    },
    {
      path: "/zaochno/manuals",
      name: "manuals",
      component: () => import("@/layers/ManualsPage.vue"),
    },
    {
      path: "/science",
      name: "science",
      component: () => import("@/layers/SciencePage.vue"),
    },
    {
      path: "/science/contests",
      name: "contests",
      component: () => import("@/layers/ContestsPage.vue"),
    },
    {
      path: "/science/conferences",
      name: "conferences",
      component: () => import("@/layers/ConferencesPage.vue"),
    },
    {
      path: "/science/conferences/:id",
      name: "confernce",
      component: () => import("@/layers/ConferencesDetailPage.vue"),
    },
    {
      path: "/science/achievements",
      name: "achievements",
      component: () => import("@/layers/AchievementsPage.vue"),
    },

    {
      path: "/employee/:id",
      name: "employee",
      component: () => import("@/layers/EmployeeDetailPage.vue"),
    },

    {
      path: "/:pathMatch(.*)*",
      name: "NotFound",
      component: () => import("@/layers/NotFoundPage.vue"),
    },
    {
      path: "/clinic",
      name: "clinic",
      component: () => import("@/layers/LegalClinicPage.vue"),
    },
  ],

  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }

    if (to.hash) {
      return {
        el: to.hash,
        behavior: "smooth",
      };
    }

    return { top: 0, behavior: "smooth" };
  },
});

export default router;
