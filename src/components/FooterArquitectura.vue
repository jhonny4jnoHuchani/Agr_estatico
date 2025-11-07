<template>
    
<div>

  <footer class="footer-wrapper footer-layout2">
      <div class="widget-area">
          <div class="container">
              <div class="row justify-content-between">
                
                  <div class="col-sm-4 col-lg-auto wow fadeInUp left-aligned" data-wow-delay="0.2s">
                      <div class="widget footer-widget">
                          <h4 class="widget_title">Contacto</h4>
                          <h6 class="footer-info">
                              <a class="link" href="tel:+591{{ Institucion.institucion_celular1 }}">
                              +591 {{ Institucion.institucion_celular1 }}
                              </a>
                              <a class="link" href="tel:+591{{ Institucion.institucion_celular2 }}">
                              +591 {{ Institucion.institucion_celular2 }}
                              </a>
                              <a class="link" href="tel:+591{{ Institucion.institucion_telefono1 }}">       
                              +591 {{ Institucion.institucion_telefono1 }}
                              </a>
                              <a class="link" href="tel:+591{{ Institucion.institucion_telefono2 }}">
                              +591 {{ Institucion.institucion_telefono2 }}
                              </a>
                              <a class="link" href="mailto:{{ Institucion.institucion_correo1 }}" target="_blank">
                              {{ Institucion.institucion_correo1 }}
                              </a>
                              <a class="link" href="mailto:{{ Institucion.institucion_correo2 }}" target="_blank">
                              {{ Institucion.institucion_correo2 }}
                              </a>
                              <a href="#0" class="link">
                              {{ Institucion.institucion_direccion }}
                              </a>
                          </h6>
                      </div>
                  </div>
                  <div class="col-sm-4 col-lg-auto wow fadeInUp" data-wow-delay="0.3s">
                      <div class="widget footer-widget left-aligned">
                          <h4 class="widget_title">INSTITUCIÓN</h4>
                          <h6 class="footer-info">
                     
      
                  <router-link class="link"
                    to="/servicios"
                    @click="$store.commit('clickLink')"
                  >
                    Servicios
                  </router-link>
        
                  <router-link class="link"
                    to="/ofertas"
                    @click="$store.commit('clickLink')"
                  >
                    Ofertas académicas
                  </router-link>
 
                  <router-link class="link"
                    to="/publicaciones"
                    @click="$store.commit('clickLink')"
                  >
                    Publicaciones
                  </router-link>

                  <router-link class="link"
                    to="/gaceta"
                    @click="$store.commit('clickLink')"
                  >
                    Gaceta
                  </router-link>
       
         
                  <router-link class="link"
                    to="/eventos"
                    @click="$store.commit('clickLink')"
                  >
                    Eventos
                  </router-link>
          
             
                  <router-link class="link"
                    to="/videos"
                    @click="$store.commit('clickLink')"
                  >
                    Videos
                  </router-link>
          
       


                          </h6>
                      </div>
                  </div>
                  <div class="col-sm-4 col-lg-auto wow fadeInUp" data-wow-delay="0.4s">
                      <div class="widget footer-widget left-aligned">
                          <h4 class="widget_title">ENLACES</h4>
                          <h6 class="footer-info" >

                             <div v-for="(link, id_link) of Links" :key="id_link">

                                 <a class="link"
                                   :href="link.ei_link"
                                   target="_blank"
                                   :title="link.ei_tipo"
                                 >
                                   {{ link.ei_nombre }}
                                 </a>
                             </div>

                  <a class="link" href="http://administracionpaginas.upea.edu.bo/login" target="_blank" >Iniciar Sesión</a>
               
                          </h6>
                      </div>
                  </div>
              </div>
          </div>
      </div>
      <div class="copyright-wrap">
          <div class="container">
              <div class="row gy-2 align-items-center justify-content-between">
                  <div class="col-auto">
                      <div class="th-social">
                          <a :href="Institucion.institucion_facebook" target="_blank">
                              <i class="fab fa-facebook-f"></i>
                          </a>

                          <a :href="'https://wa.me/+591' + Institucion.institucion_celular1" target="_blank">
                              <i class="fab fa-whatsapp"></i>
                          </a>

                          <a :href="Institucion.institucion_twitter" target="_blank">
                              <i class="fab fa-twitter"></i>
                          </a>

                          <a :href="Institucion.institucion_youtube" target="_blank">
                              <i class="fab fa-youtube"></i>
                          </a>

                      </div>
                  </div>
                  <div class="col-auto">
                      <p class="copyright-text">© Copyright By: <a href="#">Fernando Aguilar</a> - 2023</p>
                  </div>
              </div>

          </div>
      </div>
  </footer>


  <div class="scroll-top">
      <svg class="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102">
          <path d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" style="transition: stroke-dashoffset 10ms linear 0s; stroke-dasharray: 307.919, 307.919; stroke-dashoffset: 307.919;"></path>
      </svg>
  </div>
</div>


</template>


<style scoped>
.left-aligned {
  text-align: left;
}
</style>


<script>
import { mapState } from "vuex";
export default {
  name: "footerView",
  data() {
    return {
      sopen: false,
      Links: [],

      m_link: false,
    };
  },
  computed: {
    ...mapState(["Institucion", "MenuConv", "MenuCur", "url_api"]),
  },
  methods: {

    showSubMenu(id) {
      switch (id) {
       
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