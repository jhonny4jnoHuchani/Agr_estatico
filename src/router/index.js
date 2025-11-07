import { createRouter, createWebHistory } from 'vue-router'

const idInstitucion = process.env.VUE_APP_ID_INSTITUCION;
const idCarrera = process.env.VUE_APP_ID_CARRERA;


const routes = [
  {
    path: "/",
    name: "appWrapper",
    component: () => import("@/pages/AppWrapper.vue"),
    children: [
      {
        path: "/",
        name: "homeApp",
        // component: () => import('@/views/HomeCustom.vue')
        component: () => {
          if (idInstitucion === "19" && idCarrera === "2") {
            return import("@/views/HomeCustom.vue");
          } else if (idInstitucion === "21" && idCarrera === "3") {
            return import("@/views/HomeArquitectura.vue");
          } else {
            return import("@/views/HomeCiencias.vue");
          }
        },
      },

      // {
      //   path: '/',
      //   name: 'homeApp',
      //   component: () => import('@/views/HomeArquitectura.vue')
      // },

      // {
      //   path: '/',
      //   name: 'homeApp',
      //   component: () => import('@/views/HomeCiencias.vue')
      // },
      {
        path: "/convocatorias/:tipo_conv",
        name: "convocatorias",
        component: () => import("@/views/Convocatorias/ConvocatoriasView.vue"),
      },
      {
        path: "/detalleConvocatoria/:idConv",
        name: "detalleConvocatoria",
        component: () =>
          import("@/views/Convocatorias/DetalleConvocatoria.vue"),
      },

      {
        path: "/convocatoria-agronomia/:idConv",
        name: "convocatoriaAgronomia",
        component: () =>
        import("@/views/Convocatorias/DetalleConvocatoriaEstatica.vue"),
      },

      {
        path: "/detalleConvocatoria/:idConv",
        name: "DetalleConvocatoria",
        component: () =>
          import("@/views/Convocatorias/DetalleConvocatoriaEstatica.vue"),
      },

      {
        path: "/cursos/:tipo_cur",
        name: "cursos",
        component: () => import("@/views/Cursos/CursosView.vue"),
      },
      {
        path: "/detalleCurso/:idCur",
        name: "detalleCurso",
        component: () => import("@/views/Cursos/DetalleCurso.vue"),
      },
      {
        path: "/servicios",
        name: "servicios",
        component: () => import("@/views/Servicios/ServiciosView.vue"),
      },
      {
        path: "/DetalleServicio/:idServ",
        name: "detalleServicio",
        component: () => import("@/views/Servicios/DetalleServicio.vue"),
      },
      {
        path: "/ofertas",
        name: "ofertas",
        component: () => import("@/views/Ofertas/OfertasView.vue"),
      },
      {
        path: "/detalleOferta/:idOfer",
        name: "detalleOfeta",
        component: () => import("@/views/Ofertas/DetalleOferta.vue"),
      },
      {
        path: "/publicaciones",
        name: "publicacionesView",
        component: () => import("@/views/Publicaciones/PublicacionesView.vue"),
      },
      {
        path: "/detallePublicacion/:idPub",
        name: "detallePublicacion",
        component: () => import("@/views/Publicaciones/DetallePublicacion.vue"),
      },
      {
        path: "/gaceta",
        name: "GacetaView",
        component: () => import("@/views/Gaceta/GacetaView.vue"),
      },
      {
        path: "/DetalleGaceta/:idGac",
        name: "detalleGaceta",
        component: () => import("@/views/Gaceta/DetalleGaceta.vue"),
      },
      {
        path: "/eventos",
        name: "eventosView",
        component: () => import("@/views/Eventos/EventosView.vue"),
      },
      {
        path: "/detalleEvento/:idEv",
        name: "detalleEvento",
        component: () => import("@/views/Eventos/DetalleEvento.vue"),
      },
      {
        path: "/videos",
        name: "videosView",
        component: () => import("@/views/Videos/VideosView.vue"),
      },
      {
        path: "/detalleVideo/:idVid",
        name: "detalleVideo",
        component: () => import("@/views/Videos/DetalleVideo.vue"),
      },
      {
        path: "/about",
        name: "aboutView",
        component: () => import("@/views/AboutView.vue"),
      },
      {
        path: "/contact",
        name: "contactView",
        component: () => import("@/views/ContactView.vue"),
      },
      {
        path: "/historia",
        name: "historiaView",
        component: () => import("@/views/HistoriaView.vue"),
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    name: "404Page",
    component: () => import("@/pages/404Page.vue"),
  },
  {
    path: "/error_network",
    name: "error_network",
    component: () => import("@/pages/ErrorNetwork.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
