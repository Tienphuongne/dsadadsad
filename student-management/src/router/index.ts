import { createRouter, createWebHistory } from "vue-router";
import StudentView from "../views/Studentmanager.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "students",
      component: StudentView
    },
    {
      path: "/students",
      redirect: "/"
    }
  ]
});

export default router;