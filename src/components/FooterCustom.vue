<template>
  
<div>

  <footer class="footer footer-three bg-image" data-background="assets/images/bg/footer-bg.jpg">
        <div class="footer-three__wrp">
            <div class="container">
                <div class="pt-65 pb-65">
                    <div class="row g-4 left-aligned">
                      <div class="col-xl-4 col-md-6 wow fadeInUp" data-wow-duration="1.4s" data-wow-delay=".4s">
                            <div class="footer__item">
                                <div class="footer__item-title">
                                    <h4>INSTITUCIÓN</h4>
                                    <span class="footer__item-title-line"></span><span
                                        class="footer__item-title-line2"></span>
                                </div>
                              
  
                                <ul>
                  <li class="pb-3">
                    <router-link
                      to="/servicios"
                      @click="$store.commit('clickLink')"
                    >
                      Servicios
                    </router-link>
                  </li>
                  <li class="pb-3">
                    <router-link
                      to="/ofertas"
                      @click="$store.commit('clickLink')"
                    >
                      Ofertas académicas
                    </router-link>
                  </li >
                  <li class="pb-3">
                    <router-link
                      to="/publicaciones"
                      @click="$store.commit('clickLink')"
                    >
                      Publicaciones
                    </router-link>
                  </li>
                  <li class="pb-3">
                    <router-link
                      to="/gaceta"
                      @click="$store.commit('clickLink')"
                    >
                      Gaceta
                    </router-link>
                  </li>
                  <li class="pb-3">
                    <router-link
                      to="/eventos"
                      @click="$store.commit('clickLink')"
                    >
                      Eventos
                    </router-link>
                  </li>
                  <li class="pb-3">
                    <router-link
                      to="/videos"
                      @click="$store.commit('clickLink')"
                    >
                      Videos
                    </router-link>
                  </li>
                </ul>
                            </div>
                        </div>
                        <div class="col-xl-4 col-md-6 wow fadeInUp" data-wow-duration="1.4s" data-wow-delay=".4s">
                            <div class="footer__item">
                                <div class="footer__item-title">
                                    <h4>CONTACTO</h4>
                                    <span class="footer__item-title-line"></span><span
                                        class="footer__item-title-line2"></span>
                                </div>
                                <ul>
                                    <li class="pb-3">
                                      <a href="#0">
                                        <i class="fa-solid fa-location-dot pe-1 primary-color"></i>
                                        {{ Institucion.institucion_direccion }}
                                      </a>
                                    </li>
  
                                    <li class="pb-3" v-if="Institucion.institucion_celular1">
                                      <a href="tel:+591{{ Institucion.institucion_celular1 }}">
                                        <i class="fa-solid fa-phone-volume pe-1 primary-color"></i>
                                        +591 {{ Institucion.institucion_celular1 }}
                                      </a>
                                    </li>
  
                                    <li class="pb-3" v-if="Institucion.institucion_celular2">
                                      <a href="tel:+591{{ Institucion.institucion_celular2 }}">
                                        <i class="fa-solid fa-phone-volume pe-1 primary-color"></i>
                                        +591 {{ Institucion.institucion_celular2 }}
                                      </a>
                                    </li>
  
                                    <li class="pb-3" v-if="Institucion.institucion_telefono1">
                                      <a href="tel:+591{{ Institucion.institucion_telefono1 }}">
                                        <i class="fa-solid fa-phone pe-1 primary-color"></i>
                                        +591 {{ Institucion.institucion_telefono1 }}
                                      </a>
                                    </li>
  
                                    <li class="pb-3" v-if="Institucion.institucion_telefono2">
                                      <a href="tel:+591{{ Institucion.institucion_telefono2 }}">
                                        <i class="fa-solid fa-phone pe-1 primary-color"></i>
                                        +591 {{ Institucion.institucion_telefono2 }}
                                      </a>
                                    </li>
  
                                    <li v-if="Institucion.institucion_correo1">
                                      <a href="mailto:{{ Institucion.institucion_correo1 }}" target="_blank">
                                        <i class="fa-solid fa-envelope pe-1 primary-color"></i>
                                        {{ Institucion.institucion_correo1 }}
                                      </a>
                                    </li>
  
                                    <li v-if="Institucion.institucion_correo2">
                                      <a href="mailto:{{ Institucion.institucion_correo2 }}" target="_blank">
                                        <i class="fa-solid fa-envelope pe-1 primary-color"></i>
                                        {{ Institucion.institucion_correo2 }}
                                      </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div class="col-xl-4 col-md-6 wow fadeInUp" data-wow-duration="1.6s" data-wow-delay=".6s">
                            <div class="footer__item">
                                <div class="footer__item-title">
                                    <h4>ENLACES</h4>
                                    <span class="footer__item-title-line"></span><span
                                        class="footer__item-title-line2"></span>
                                </div>
                                
  
  
                                <ul>
                                
  
                                <li v-for="(link, id_link) of Links" :key="id_link" class="pb-1">
                    <a
                      :href="link.ei_link"
                      target="_blank"
                      :title="link.ei_tipo"
                    ><i class="ti-angle-right"></i>
                      {{ link.ei_nombre }}
                    </a>
                  </li>
                  
  
                  <li>
                    <a href="http://administracionpaginas.upea.edu.bo/login" target="_blank" ><i class="ti-angle-right"></i>Iniciar Sesión
            </a></li>
                            </ul>
                            </div>
                        </div>
                        
                    </div>
                </div>
            </div>
        </div>
        <div class="footer__copyright py-3">
            <div class="container">
                <div
                    class="d-flex align-items-center justify-content-center justify-content-md-between flex-wrap text-center">
                    <p>&copy; Copyright 2023 - By: Fernando Aguilar</p>
                    <div class="our-info__social-icon mt-3 mt-md-0">
                        <a v-if="Institucion.institucion_facebook" 
                        class="wow fadeInUp" data-wow-duration="1.2s" 
                        data-wow-delay=".2s" 
                        :href="Institucion.institucion_facebook" target="_blank">
                          <i class="fa-brands fa-facebook-f"></i>
                        </a>
  
                        <a v-if="Institucion.institucion_twitter"
                        class="wow fadeInUp" data-wow-duration="1.3s" 
                        data-wow-delay=".3s" 
                        :href="Institucion.institucion_twitter" target="_blank">
                          <i class="fa-brands fa-twitter"></i>
                        </a>
  
                        <a v-if="Institucion.institucion_celular1" 
                        class="wow fadeInUp" data-wow-duration="1.4s" 
                        data-wow-delay=".4s" 
                        :href="'https://wa.me/+591' + Institucion.institucion_celular1" target="_blank">
                          <i class="fa-brands fa-whatsapp"></i>
                        </a>
  
                        <a v-if="Institucion.institucion_youtube" 
                        class="wow fadeInUp" data-wow-duration="1.5s" 
                        data-wow-delay=".5s" 
                        :href="Institucion.institucion_youtube" target="_blank">
                          <i class="fa-brands fa-youtube"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </footer>
  
    <div class="back-to-top">
      <span class="back-top"><i class="fa fa-angle-up"></i></span>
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