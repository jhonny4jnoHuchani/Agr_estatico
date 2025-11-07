<template>
  <div>
    <div class="page-title-area bg-overlay bg-overlay-img banner-img">
      <div class="container">
        <div class="row">
          <div class="col-xl-7 col-lg-8">
            <div class="breadcrumb-inner">
              <h2 class="page-title">
                {{ convocatoriaEstatica.titulo }}
              </h2>
              <ul class="page-list">
                <li>
                  <router-link to="/">INICIO</router-link>
                </li>
                <li>
                  <a style="cursor: pointer" @click="clickBack()">CONVOCATORIAS</a>
                </li>
                <li>{{ convocatoriaEstatica.titulo }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="main-blog-area pd-top-120 pd-bottom-120">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-lg-8 col-12" v-if="!convocatoriaEstatica">
            <h1>Convocatoria no encontrada</h1>
          </div>
          <div class="col-lg-8 col-12" v-else>
            <div class="single-blog-inner mb-0">
              <div class="thumb">
                <img :src="convocatoriaEstatica.imagen" :alt="convocatoriaEstatica.titulo"
                  style="cursor: zoom-in; width: 100%;" />
              </div>
              <div class="details">
                <div class="blog-meta border-0 mt-0 pt-0">
                  <ul>
                    <li class="comnt bg-base">CONVOCATORIA</li>
                    <li class="date">
                      {{ convocatoriaEstatica.fecha }}
                    </li>
                  </ul>
                </div>
                <h4 class="mb-0">{{ convocatoriaEstatica.titulo }}</h4>
              </div>
            </div>
            <div class="blog-content-inner">
              <div v-html="convocatoriaEstatica.contenido"></div>

              <!-- Documentos para descargar -->
              <div class="mt-4" v-if="convocatoriaEstatica.documentos && convocatoriaEstatica.documentos.length > 0">
                <h5>Documentos:</h5>
                <div v-for="(doc, index) in convocatoriaEstatica.documentos" :key="index" class="mb-2">
                  <a :href="doc.url" target="_blank" class="text-primary">
                    <i class="fa fa-download"></i> {{ doc.nombre }}
                  </a>
                </div>
              </div>
            </div>
          </div>
          <!-- sidebar -->
          <div class="col-lg-4 col-12">
            <div class="td-sidebar">
              <SidebarCustom></SidebarCustom>
            </div>
          </div>
          <!-- /.sidebar -->
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bg-overlay-img {
  background-image: url("@/assets/Fondo2.jpg");
}
</style>

<script>
import { mapState } from "vuex";
import SidebarCustom from "@/components/SidebarCustom.vue";

export default {
  name: "DetalleConvocatoriaEstatica",
  data() {
    return {
      convocatoriaEstatica: null,
      // CONVOCATORIAS ESTÁTICAS SIMPLIFICADAS
      convocatoriasEstaticas: {
          'admision-2025': {  // ← ID MÁS DESCRIPTIVO
          id: 'admision-2025',
          titulo: "Convocatoria para Admisión de Estudiantes 2025-2026",
          fecha: "22 de Septiembre de 2025 - 19 de Diciembre de 2025",
          imagen: "/assets/imgAgronomia/convocatoria/convocatoria_doc.jpeg",
          
        },
        'suficiencia-2025': {  // ← ID MÁS DESCRIPTIVO
          id: 'suficiencia-2025', 
          titulo: "Conovocatoria para Prueba de Suficiencia Academica y curso Preuniversitario",
          fecha: "22 de Septiembre de 2025 - 19 de Diciembre de 2025",
          imagen: "/assets/imgAgronomia/convocatoria/convo.jpeg",
          contenido: `
            <p><strong>Dirigido a:</strong> Estudiantes Bachilleres </p>
            <p><strong>Duración:</strong> 3 meses.</p>
          `,
        },
      }
    };
  },
  components: { SidebarCustom },
  computed: {
    ...mapState(["url_api"]),
  },
  methods: {
    cargarConvocatoriaEstatica() {
      const idConv = this.$route.params.idConv;
      this.convocatoriaEstatica = this.convocatoriasEstaticas[idConv];

      if (!this.convocatoriaEstatica) {
        console.warn('Convocatoria estática no encontrada:', idConv);
      }

      this.$store.commit("loading");
    },
    clickBack() {
      this.$store.commit("clickLink");
      this.$router.go(-1);
    },
  },
  mounted() {
    this.$store.commit("loadOn");
    this.cargarConvocatoriaEstatica();
  },
  created() {
    this.$store.commit("loadOn");
    this.cargarConvocatoriaEstatica();
  },
  watch: {
    '$route.params.idConv': {
      handler() {
        this.cargarConvocatoriaEstatica();
      }
    }
  }
};
</script>