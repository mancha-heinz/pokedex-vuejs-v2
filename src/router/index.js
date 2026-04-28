import { createRouter, createWebHistory } from "vue-router";
import AppLayout from "../layouts/AppLayout.vue";
import HomeView from "../views/HomeView.vue";
import PokemonView from "../views/PokemonView.vue";

const routes = [
  {
    path: "/",
    component: AppLayout,
    children: [
      {
        path: "",
        name: "home",
        component: HomeView,
      },
      {
        path: "pokemon/:name",
        name: "pokemon",
        component: PokemonView,
      },
    ],
  },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
