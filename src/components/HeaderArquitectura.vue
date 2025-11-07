<template>
    <div class="navbar-area">
      <!-- navbar top start -->
      <div class="navbar-top">
        <div class="container">
          <div class="row">
            <div class="col-6 align-self-center text-md-left text-center">
              <ul>
                <!-- <li>
                  <i class="fa fa-envelope-o"></i> 
                  <a href="#0">{{ Institucion.institucion_correo1 }}</a>
                </li> -->
  
                <li class="bor-left ms-4 ps-4">
                  <i class="fa-solid fa-location-dot"></i> 
                  : <a href="#">{{ Institucion.institucion_direccion }}</a>
                 </li>
                
              </ul>
            </div>
            <div class="col-6 d-flex justify-content-end">
      <div class="nav-right-part nav-right-part-desktop style-white">
          <a class="btn btn-red" href="https://administracionpaginas.upea.edu.bo/login" target="_blank">INICIAR SESIÓN</a>
      </div>
  </div>
          </div>
        </div>
      </div>
  
      <nav class="navbar navbar-area-1 navbar-area navbar-expand-lg">
        <div class="container nav-container">
          <div class="responsive-mobile-menu">
            <button
              class="menu toggle-btn d-block d-lg-none"
              data-target="#edumint_main_menu"
              @click="openMenu()"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span class="icon-left"></span>
              <span class="icon-right"></span>
            </button>
          </div>
          <div class="logo">
            <router-link to="/">
              <div class="logo_carrera">
                <img
                  :src="
                    url_api + '/InstitucionUpea/' + Institucion.institucion_logo
                  "
                  alt="img"
                  width="70"
                  height="70"
                />
                &nbsp;
                <h3>{{ Institucion.institucion_nombre }}</h3>
              </div></router-link
            >
          </div>
          &nbsp;
          <div
            class="collapse navbar-collapse"
            :class="[sopen ? 'sopen' : '']"
            id="edumint_main_menu"
          >
            <ul class="navbar-nav menu-open">
              <li>
                <router-link to="/">INICIO</router-link>
              </li>
  
              <li class="menu-item-has-children">
                      <a href="#"
                        >LA INSTITUCIÓN </a>
                      <ul class="sub-menu">
                        <li>
                          <router-link to="/about">SOBRE NOSOTROS</router-link>
                        </li>
                      </ul>
                    </li>
  
              <li
                class="menu-item-has-children"
                @mouseover="showSubMenu('m_conv')"
              >
                <a href="#">CONVOCATORIAS </a>
                <ul
                  class="sub-menu"
                  :style="[m_conv ? 'display:block' : 'display:none']"
                >
                  <li v-for="(mc, id_mc) of MenuConv" :key="id_mc">
                    <router-link
                      :to="'/convocatorias/' + mc.idtipo_conv_comun"
                      @click="click_m()"
                    >
                      {{ mc.tipo_conv_comun_titulo }}
                    </router-link>
                  </li>
                </ul>
              </li>
              <li
                class="menu-item-has-children"
                @mouseover="showSubMenu('m_cur')"
              >
                <!-- @click="showSubMenu('m_cur')" -->
                <a href="#">CURSOS</a>
                <ul
                  class="sub-menu"
                  :style="[m_cur ? 'display:block' : 'display:none']"
                >
                  <li v-for="(mc, id_mc) of MenuCur" :key="id_mc">
                    <router-link
                      :to="'/cursos/' + mc.idtipo_curso_otros"
                      @click="click_m()"
                    >
                      {{ mc.tipo_conv_curso_nombre }}
                    </router-link>
                  </li>
                </ul>
              </li>
              <li
                class="menu-item-has-children"
                @mouseover="showSubMenu('m_mas')"
              >
         
                <a href="#">MAS</a>
                <ul
                  class="sub-menu"
                  :style="[m_mas ? 'display:block' : 'display:none']"
                >
                  <li>
                    <router-link to="/servicios" @click="click_m()"
                      >SERVICIOS</router-link
                    >
                  </li>
                  <li>
                    <router-link to="/ofertas" @click="click_m()"
                      >OFERTAS ACADÉMICAS</router-link
                    >
                  </li>
                  <li>
                    <router-link to="/publicaciones" @click="click_m()"
                      >PUBLICACIONES</router-link
                    >
                  </li>
                  <li>
                    <router-link to="/gaceta" @click="click_m()"
                      >GACETA</router-link
                    >
                  </li>
                  <li>
                    <router-link to="/eventos" @click="click_m()"
                      >EVENTOS</router-link
                    >
                  </li>
                  <li>
                    <router-link to="/videos" @click="click_m()"
                      >VIDEOS</router-link
                    >
                  </li>
                </ul>
              </li>
              <!-- <li
                class="menu-item-has-children"
                @mouseover="showSubMenu('m_link')"
              >
            
                <a href="#">LINKS</a>
                <ul
                  class="sub-menu"
                  :style="[m_link ? 'display:block' : 'display:none']"
                >
                  <li v-for="(link, id_link) of Links" :key="id_link">
                    <a :href="link.ei_link" target="_blank" :title="link.ei_tipo">
                      {{ link.ei_nombre.toUpperCase() }}
                    </a>
                  </li>
                </ul>
              </li> -->
            </ul>
          </div>
       
        </div>
      </nav>
    </div>
  </template>
  
  <style scoped>
.navbar-area-1.sticky-active {
  background: var(--main-color);
}
  .logo_carrera {
    display: flex;
    align-items: center;
  }
  .logo_carrera h3 {
    color: white;
    padding: 5px;
  }
  </style>
  
  <script>
  import { mapState } from "vuex";
  export default {
    data() {
      return {
        sopen: false,
        Links: [],
  
        m_inicio: false,
        m_conv: false,
        m_cur: false,
        m_mas: false,
        m_link: false,
      };
    },
    computed: {
      ...mapState(["url_api", "MenuConv", "MenuCur", "Institucion", "getter"]),
    },
    methods: {
      click_m() {
        this.$store.commit("clickLink");
        this.$store.commit("idEncrypt")
        this.openMenu();
      },
      showSubMenu(id) {
        switch (id) {
          case "m_inicio":
            this.m_inicio = true;
            this.m_conv = false;
            this.m_cur = false;
            this.m_mas = false;
            this.m_link = false;
            break;
          case "m_conv":
            this.m_inicio = false;
            this.m_conv = true;
            this.m_cur = false;
            this.m_mas = false;
            this.m_link = false;
            break;
          case "m_cur":
            this.m_inicio = false;
            this.m_conv = false;
            this.m_cur = true;
            this.m_mas = false;
            this.m_link = false;
            break;
          case "m_mas":
            this.m_inicio = false;
            this.m_conv = false;
            this.m_cur = false;
            this.m_mas = true;
            this.m_link = false;
            break;
          case "m_link":
            this.m_inicio = false;
            this.m_conv = false;
            this.m_cur = false;
            this.m_mas = false;
            this.m_link = true;
            break;
  
          default:
            console.log("");
            break;
        }
      },
      openMenu() {
        this.sopen = !this.sopen;
      },
      async getLinks() {
        try {
          let res = await this.axios.get(
            "/api/linksIntExtAll/" + process.env.VUE_APP_ID_INSTITUCION
          );
          this.Links = res.data;
        } catch (error) {
          console.log(error);
        }
      },
    },
    created() {
      this.getLinks();
    },
    mounted() {
      if (this.getter) {
        this.getLinks();
        this.$store.state.getter = false;
      }
    },
  };
  </script>