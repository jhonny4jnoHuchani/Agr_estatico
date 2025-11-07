<template>
     <HeaderCustom />
     <div class="page-title-area bg-overlay bg-overlay-img banner-img">
      <div class="container">
        <div class="row">
          <div class="col-xl-7 col-lg-8">
            <div class="breadcrumb-inner">
              <h2 class="page-title">HISTORIA DE LA CARRERA DE {{ Institucion.institucion_nombre.toUpperCase() }}</h2>
              <ul class="page-list">
                <li>
                  <router-link to="/">INICIO</router-link>
                </li>
                <li>{{ tipo }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
    <main id="main">

        <!-- About Section Start-->
        <section id="about">
            <div class="container">
                <header class="section-header mx-auto">
                    <h3>Normas & Reglamentos</h3>
                </header>

                <div class="row">
                    <div class=" ">
                        <div class=" text-wrap ">
                            <p class="content" v-html="Institucion.institucion_historia"></p>
                        </div>
                    </div>
                </div>

                
            </div>
        </section>


    </main>
</template>

<style scoped>
.text-wrap {
    text-align: justify;
    padding: 0 70px;
}

h4 {
    margin-top: 5px;
    font-size: 15px;
}

p {
    margin-bottom: 5px;
}

.image-container {
  width: 100%;
  height: 300px;
  overflow: hidden;
}

.thumbnail-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  /* Ajusta la imagen sin distorsionarla */
}

.bg-overlay-img {
  background-image: url("@/assets/Fondo2.jpg");
}

.active-link {
    background: #540000;
  }

</style>


<script>
import { mapState } from "vuex";
import HeaderCustom from "@/components/HeaderCustom.vue";
export default {
  name: "AboutView",
  data() {
    return {
      Conv: [],
      Cur: [],
      Serv: [],
      Ofer: [],

      NUM_RESULTS: 3,
      pag: 1,
      pager: 0,
    };
  },
  computed: {
    ...mapState(["Institucion", "url_api"]),
  },
  components: {
    HeaderCustom,
  },
  methods: {
    async getConvocatoriasAll() {
      try {
        let res = await this.axios.get(
          "/api/convocatoriasAll/" + process.env.VUE_APP_ID_CARRERA
        );
        this.Conv = res.data;
        this.pager = this.Institucion.autoridad.length / this.NUM_RESULTS;
        if (this.pager - Math.trunc(this.pager) > 0) {
          this.pager = Math.trunc(this.pager) + 1;
        }
      } catch (error) {
        console.log(error);
      }
    },
    async getCursosAll() {
      try {
        let res = await this.axios.get(
          "/api/cursosAll/" + process.env.VUE_APP_ID_CARRERA
        );
        this.Cur = res.data;
      } catch (error) {
        console.log(error);
      }
    },
    async getServiciosAll() {
      try {
        let res = await this.axios.get(
          "/api/ServicioAll/" + process.env.VUE_APP_ID_CARRERA
        );
        this.Serv = res.data;
      } catch (error) {
        console.log(error);
      }
    },
    async getOfertasAll() {
      try {
        let res = await this.axios.get(
          "/api/OfertasAcademicasAll/" + process.env.VUE_APP_ID_CARRERA
        );
        this.Ofer = res.data;
        this.$store.commit("loading");
      } catch (error) {
        console.log(error);
      }
    },
  },
  created() {
    this.$store.commit("loadOn");
    this.getConvocatoriasAll();
    this.getCursosAll();
    this.getServiciosAll();
    this.getOfertasAll();
  },
};
</script>
