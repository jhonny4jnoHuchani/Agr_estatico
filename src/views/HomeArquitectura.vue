<template>
  <HeaderArquitectura />

  <div class="th-hero-wrapper hero-1">
    <div
      class="hero-slider-1 th-carousel"
      id="heroSlide1"
      data-fade="true"
      data-slide-show="1"
    >
      <div class="th-hero-slide banner-img">
        <div
          class="th-hero-bg"
          data-bg-src="@/assets/img1/bg/hero_bg_1_1.jpg"
          data-overlay="black"
          data-opacity="6"
        ></div>
        <div class="container">
          <div class="hero-style1">
            <span
              class="h4 hero-subtitle"
              data-ani="slideinleft"
              data-ani-delay="0.1s"
              >Universidad Pública de El Alto</span
            >
            <h1 class="hero-title" data-ani="slideinleft" data-ani-delay="0.3s">
              Carrera de
            </h1>
            <!-- <h1 class="hero-title" data-ani="slideinleft" data-ani-delay="0.5s">{{ Institucion.institucion_nombre }}</h1> -->
            <h1
              class="hero-title text-transparent"
              data-ani="slideinleft"
              data-ani-delay="0.7s"
            >
              {{ Institucion.institucion_nombre }}
              <span class="text-theme">.</span>
            </h1>
            <p class="hero-text" data-ani="slideinup" data-ani-delay="0.7s">
              Rumbo a la acreditación Internacional
              <span class="text-theme">/ 2023</span>
            </p>
            <a href="#about-sec" class="scroll-bottom"></a>
          </div>
        </div>
        <div class="hero-shape"></div>
      </div>
    </div>
  </div>

  <div class="space-top" id="about-sec">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-xl-6 mb-5 mb-xl-0 wow fadeInLeft" data-wow-delay="0.2s">
          <div class="img-box1">
            <div class="img1">
              <img src="@/assets/img1/normal/about_1_1.jpg" alt="About" />
            </div>
            <h2 class="big-text">Arq<span class="text-theme">,</span></h2>
          </div>
        </div>
        <div class="col-xl-6 wow fadeInRight" data-wow-delay="0.2s">
          <span class="big-title mb-5">A.</span>
          <p class="sub-title">Universidad Pública de El Alto</p>
          <h2 class="sec-title mb-30">
            Sobre la Carrera de
            <span class="text-theme">{{ Institucion.institucion_nombre }}</span>
          </h2>
          <div class="about-box">
            <div class="content left-content">
              <p class="text" v-html="Institucion.institucion_sobre_ins"></p>
              <router-link to="/about" class="th-btn">
                <span class="line left"></span> Sobre nosotros
                <span class="line"></span>
              </router-link>
            </div>
            <div class="content right-content">
              <p class="text h6" v-html="Institucion.institucion_historia"></p>
              <router-link to="/historia" class="link-btn">
                historia</router-link
              >
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="shape-mockup jump" data-top="0" data-right="0">
      <img src="@/assets/img1/shape/shape_3.png" alt="shape" />
    </div>
  </div>

  <br /><br /><br />
  <div class=" ">
    <div class="container">
      <h2 class="sec-title text-center wow fadeInUp" data-wow-delay="0.2s">
        Misión y Visión <span class="text-transparent">de la Carrera</span>
      </h2>
      <div
        class="row testi-box-slide th-carousel"
        data-slide-show="2"
        data-md-slide-show="1"
      >
        <div class="col-lg-6">
          <div class="testi-box left-aligned">
            <p
              class="testi-box_text"
              v-html="Institucion.institucion_mision"
            ></p>
            <div class="testi-box_profile">
              <div class="testi-box_info">
                <h3 class="testi-box_name">Misión</h3>
              </div>
            </div>
          </div>
        </div>
        <div class="col-lg-6">
          <div class="testi-box left-aligned">
            <p
              class="testi-box_text"
              v-html="Institucion.institucion_vision"
            ></p>
            <div class="testi-box_profile">
              <div class="testi-box_info">
                <h3 class="testi-box_name">Visión</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <section class="space-top">
    <div class="container">
      <div class="row justify-content-md-between align-items-end">
        <div class="col-md-8 wow fadeInUp" data-wow-delay="0.2s">
          <div class="title-area left-aligned">
            <span class="big-title">S.</span>
            <h2 class="sec-title">
              Categorías existentes<br />

              <span class="text-theme">de la carrera</span>
            </h2>
          </div>
        </div>
      </div>
      <div class="row gy-30">
        <div
          class="col-md-6 col-lg-4 wow fadeInUp"
          data-wow-delay="0.1s"
          v-for="(conv, id_conv) of MenuConv"
          :key="id_conv"
        >
          <div class="service-card">
            <div class="service-card_icon">
              <img
                class="svg-img"
                src="@/assets/img1/icon/service_1_1.svg"
                alt="service image"
              />
            </div>
            <h3 class="service-card_title">
              <router-link
                :to="'/convocatorias/' + conv.idtipo_conv_comun"
                @click="$store.commit('clickLink')"
              >
                {{ conv.tipo_conv_comun_titulo }}
              </router-link>
            </h3>
            <div class="project-number">
              {{ contarConv(conv.tipo_conv_comun_titulo) }}
            </div>
          </div>
        </div>

        <div
          class="col-md-6 col-lg-4 wow fadeInUp"
          data-wow-delay="0.2s"
          v-for="(cur, id_cur) of MenuCur"
          :key="id_cur"
        >
          <div class="service-card">
            <div class="service-card_icon">
              <img
                class="svg-img"
                src="@/assets/img1/icon/service_1_2.svg"
                alt="service image"
              />
            </div>
            <h3 class="service-card_title">
              <router-link
                :to="'/cursos/' + cur.idtipo_curso_otros"
                @click="$store.commit('clickLink')"
              >
                {{ cur.tipo_conv_curso_nombre }}
              </router-link>
            </h3>
            <div class="project-number">
              {{ contarCur(cur.tipo_conv_curso_nombre) }}
            </div>
          </div>
        </div>

        <div class="col-md-6 col-lg-4 wow fadeInUp" data-wow-delay="0.3s">
          <div class="service-card">
            <div class="service-card_icon">
              <img
                class="svg-img"
                src="@/assets/img1/icon/service_1_3.svg"
                alt="service image"
              />
            </div>
            <h3 class="service-card_title">
              <router-link to="/servicios"> SERVICIOS </router-link>
            </h3>
            <div class="project-number">{{ Serv.length }}</div>
          </div>
        </div>

        <div class="col-md-6 col-lg-4 wow fadeInUp" data-wow-delay="0.4s">
          <div class="service-card">
            <div class="service-card_icon">
              <img
                class="svg-img"
                src="@/assets/img1/icon/service_1_4.svg"
                alt="service image"
              />
            </div>
            <h3 class="service-card_title">
              <router-link to="/ofertas"> OFERTAS ACADÉMICAS </router-link>
            </h3>
            <div class="project-number">{{ Ofer.length }}</div>
          </div>
        </div>
        <div class="col-md-6 col-lg-4 wow fadeInUp" data-wow-delay="0.4s">
          <div class="service-card">
            <div class="service-card_icon">
              <img
                class="svg-img"
                src="@/assets/img1/icon/service_1_4.svg"
                alt="service image"
              />
            </div>
            <h3 class="service-card_title">
              <router-link to="/videos"> VIDEOS </router-link>
            </h3>
            <div class="project-number">{{ Vid.length }}</div>
          </div>
        </div>
        <div class="col-md-6 col-lg-4 wow fadeInUp" data-wow-delay="0.5s">
          <div class="service-card">
            <div class="service-card_icon">
              <img
                class="svg-img"
                src="@/assets/img1/icon/service_1_5.svg"
                alt="service image"
              />
            </div>
            <h3 class="service-card_title">
              <router-link to="/publicaciones"> PUBLICACIONES </router-link>
            </h3>
            <div class="project-number">{{ Publi.length }}</div>
          </div>
        </div>
        <div class="col-md-6 col-lg-4 wow fadeInUp" data-wow-delay="0.6s">
          <div class="service-card">
            <div class="service-card_icon">
              <img
                class="svg-img"
                src="@/assets/img1/icon/service_1_6.svg"
                alt="service image"
              />
            </div>
            <h3 class="service-card_title">
              <router-link to="/eventos"> EVENTOS </router-link>
            </h3>
            <div class="project-number">{{ Event.length }}</div>
          </div>
        </div>
        <div class="col-md-6 col-lg-4 wow fadeInUp" data-wow-delay="0.6s">
          <div class="service-card">
            <div class="service-card_icon">
              <img
                class="svg-img"
                src="@/assets/img1/icon/service_1_6.svg"
                alt="service image"
              />
            </div>
            <h3 class="service-card_title">
              <router-link to="/gaceta"> GACETA </router-link>
            </h3>
            <div class="project-number">{{ Gac.length }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="space">
    <div class="container">
      <div class="row justify-content-md-between align-items-end">
        <div class="col-md-8 wow fadeInUp" data-wow-delay="0.2s">
          <div class="title-area left-aligned">
            <h2 class="sec-title">
              Documentos
              <span class="text-transparent">De la Carrera</span>
            </h2>
          </div>
        </div>
        <div class="col-auto mt-n4 mt-lg-0 wow fadeInUp" data-wow-delay="0.3s">
          <div class="sec-btn">
            <router-link to="/gaceta" class="link-btn">Ver mas</router-link>
          </div>
        </div>
      </div>
      <div
        class="row th-carousel"
        data-slide-show="3"
        data-lg-slide-show="2"
        data-md-slide-show="2"
        data-sm-slide-show="1"
      >
        <carousel
          class="row"
          :items-to-show="1"
          :items-to-slide="1"
          :snap-align="center"
        >
          <slide v-for="(gac, id_gac) of Gaceta" :key="id_gac">
            <div class="blog-grid">
              <div class="blog-img">
                <vue-pdf-embed
                  :source="url_api + '/Gaceta/' + gac.gaceta_documento"
                  :page="1"
                  :disableTextLayer="true"
                />
              </div>
              <div class="blog-content">
                <div class="blog-meta style2">
                  <router-link
                    :to="'/detalleGaceta/' + gac.gaceta_id"
                    @click="$store.commit('clickLink')"
                  >
                    {{ gac.gaceta_titulo }}
                  </router-link>
                </div>

                <router-link
                  :to="'/detalleGaceta/' + gac.gaceta_id"
                  @click="$store.commit('clickLink')"
                  class="link-btn"
                >
                  Ver Documento
                </router-link>
              </div>
            </div>
          </slide>
        </carousel>
      </div>
    </div>
  </section>

  <section class=" ">
    <div class="container">
      <div class="video-counter">
        <div class="th-video">
          <img src="@/assets/img1/normal/video_1.jpg" alt="video" />
          <a
            :href="Institucion.institucion_link_video_vision"
            target="_blank"
            class="play-btn style2 popup-video"
            ><i class="fas fa-play"></i
          ></a>
        </div>
        <div class="counter-card-video">
          <h2 class="sec-title mb-4 wow fadeInUp" data-wow-delay="0.2s">
            Video visión de la Carrera
            <span class="text-transparent">{{
              Institucion.institucion_nombre
            }}</span>
          </h2>
        </div>
      </div>
    </div>
  </section>

  <br />

  <div class="space">
    <div class="container">
      <div class="row justify-content-lg-between align-items-end">
        <div class="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
          <div class="title-area">
            <span class="big-title">P.</span>
            <h2 class="sec-title">
              Convocatorias, comunicados, aviso
              <span class="text-transparent">recientes</span>
            </h2>
          </div>
        </div>
      </div>
      <div
        class="row project-slide2 th-carousel left-aligned"
        data-slide-show="3"
        v-if="
          Object.keys(latestConv).length +
            Object.keys(latestComun).length +
            Object.keys(latestAv).length >
          0
        "
      >
        <div
          class="col-xxl-auto col-md-6"
          v-if="Object.keys(latestConv).length != 0"
        >
          <div class="project-box">
            <div class="project-img">
              <img
                :src="url_api + '/Convocatorias/' + latestConv.con_foto_portada"
                alt="project image"
              />
            </div>
            <div class="project-content">
              <div class="project-number">
                <router-link
                  :to="'/detalleConvocatoria/' + latestConv.idconvocatorias"
                  >{{ latestConv.con_titulo }}</router-link
                >
              </div>
              <h3 class="h5 project-title">
                <router-link
                  :to="
                    '/convocatorias/' +
                    latestConv.tipo_conv_comun.idtipo_conv_comun
                  "
                >
                  {{ latestConv.tipo_conv_comun.tipo_conv_comun_titulo }}
                </router-link>
              </h3>
              <p class="project-map">
                <i class="fal fa-calendar"></i
                >{{ dmy(latestConv.con_fecha_inicio) }}
              </p>
            </div>
          </div>
        </div>

        <div
          class="col-xxl-auto col-md-6"
          v-if="Object.keys(latestComun).length != 0"
        >
          <div class="project-box">
            <div class="project-img">
              <img
                :src="
                  url_api + '/Convocatorias/' + latestComun.con_foto_portada
                "
                alt="project image"
              />
            </div>
            <div class="project-content">
              <div class="project-number">
                <router-link
                  :to="'/detalleConvocatoria/' + latestComun.idconvocatorias"
                >
                  {{ latestComun.con_titulo }}
                </router-link>
              </div>
              <h3 class="h5 project-title">
                <router-link
                  :to="
                    '/convocatorias/' +
                    latestComun.tipo_conv_comun.idtipo_conv_comun
                  "
                >
                  {{ latestComun.tipo_conv_comun.tipo_conv_comun_titulo }}
                </router-link>
              </h3>
              <p class="project-map">
                <i class="fal fa-calendar"></i
                >{{ dmy(latestComun.con_fecha_inicio) }}
              </p>
            </div>
          </div>
        </div>

        <div
          class="col-xxl-auto col-md-6"
          v-if="Object.keys(latestAv).length != 0"
        >
          <div class="project-box">
            <div class="project-img">
              <img
                :src="url_api + '/Convocatorias/' + latestAv.con_foto_portada"
                alt="project image"
              />
            </div>
            <div class="project-content">
              <div class="project-number">
                <router-link
                  :to="'/detalleConvocatoria/' + latestAv.idconvocatorias"
                  >{{ latestAv.con_titulo }}</router-link
                >
              </div>
              <h3 class="h5 project-title">
                <router-link
                  :to="
                    '/convocatorias/' +
                    latestAv.tipo_conv_comun.idtipo_conv_comun
                  "
                >
                  {{ latestAv.tipo_conv_comun.tipo_conv_comun_titulo }}
                </router-link>
              </h3>
              <p class="project-map">
                <i class="fal fa-calendar"></i
                >{{ dmy(latestAv.con_fecha_inicio) }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <br />
  <br />
  <br />
  <section class=" ">
    <div class="container">
      <h2 class="sec-title text-center mb-4 wow fadeInUp" data-wow-delay="0.2s">
        Autoridades <span class="text-transparent">de la Carrera</span>
      </h2>
      <div
        class="row th-carousel"
        data-slide-show="4"
        data-lg-slide-show="3"
        data-md-slide-show="2"
      >
        <Carousel :autoplay="3000" :items-to-show="3" :wrap-around="true">
          <Slide
            div
            class="col-md-6 col-lg-4 col-xl-3 wow fadeInUp"
            data-wow-delay="0.2s"
            v-for="(autoridad, id_aut) of Institucion.autoridad"
            :key="id_aut"
            v-show="
              (pag - 1) * NUM_RESULTS <= id_aut && pag * NUM_RESULTS > id_aut
            "
          >
            <div class="team-card">
              <p class="team-desig">{{ autoridad.cargo_autoridad }}</p>
              <h3 class="h5 team-title">{{ autoridad.nombre_autoridad }}</h3>
              <div class="th-social">
                <a :href="autoridad.facebook_autoridad" target="_blank"
                  ><i class="fab fa-facebook-f"></i
                ></a>
                <a
                  :href="'https://wa.me/+' + autoridad.celular_autoridad"
                  target="_blank"
                  ><i class="fab fa-whatsapp"></i
                ></a>
                <a :href="autoridad.twiter_autoridad" target="_blank"
                  ><i class="fab fa-twitter"></i
                ></a>
              </div>
              <div class="team-img">
                <img
                  :src="
                    url_api +
                    '/InstitucionUpea/Autoridad/' +
                    autoridad.foto_autoridad
                  "
                  alt="Team"
                />
              </div>
            </div>
          </Slide>
        </Carousel>
      </div>
    </div>
  </section>

  <section class="space position-relative">
    <div class="container">
      <div class="row justify-content-md-between align-items-end">
        <div class="col-md-8 wow fadeInUp" data-wow-delay="0.2s">
          <div class="title-area">
            <span class="big-title">B.</span>
            <h2 class="sec-title">
              Cursos, Seminarios
              <span class="text-theme">Recientes</span>
            </h2>
          </div>
        </div>
      </div>
      <div
        class="blog-card-wrap"
        v-if="Object.keys(latestCur).length + Object.keys(latestSem).length > 0"
      >
        <div
          class="blog-card wow fadeInUp"
          data-wow-delay="0.2s"
          v-if="Object.keys(latestCur).length != 0"
        >
          <div class="blog-img">
            <img
              :src="url_api + '/Cursos/' + latestCur.det_img_portada"
              alt="blog image"
            />
          </div>
          <span class="blog-count h2"
            ><router-link
              :to="'/detalleCurso/' + latestCur.iddetalle_cursos_academicos"
            >
              {{ latestCur.det_titulo }}
            </router-link></span
          >
          <div class="blog-meta style2">
            <router-link :to="'/cursos/' + latestCur.idtipo_curso_otros">
              {{ latestCur.tipo_curso_otro.tipo_conv_curso_nombre }}
            </router-link>
            <a href="blog.html">{{ dmy(latestCur.det_fecha_ini) }}</a>
          </div>
          <p class="blog-text">
            <br />
            <br />
            <br />
            <br />
            <br />
          </p>

          <router-link
            :to="'/detalleCurso/' + latestCur.iddetalle_cursos_academicos"
            class="link-btn"
          >
            Leer más
          </router-link>
        </div>

        <div
          class="blog-card wow fadeInUp"
          data-wow-delay="0.2s"
          v-if="Object.keys(latestSem).length != 0"
        >
          <div class="blog-img">
            <img
              :src="url_api + '/Cursos/' + latestSem.det_img_portada"
              alt="blog image"
            />
          </div>
          <span class="blog-count h2"
            ><router-link
              :to="'/detalleCurso/' + latestSem.iddetalle_cursos_academicos"
            >
              {{ latestSem.det_titulo }}
            </router-link></span
          >
          <div class="blog-meta style2">
            <router-link :to="'/detalleCurso/' + latestSem.idtipo_curso_otros">
              {{ latestSem.tipo_curso_otro.tipo_conv_curso_nombre }}
            </router-link>
            <a href="blog.html">{{ dmy(latestSem.det_fecha_ini) }}</a>
          </div>
          <p class="blog-text">
            <br />
            <br />
            <br /><br />
            <br />
          </p>

          <router-link
            :to="'/detalleCurso/' + latestSem.iddetalle_cursos_academicos"
            class="link-btn"
            >Leer más</router-link
          >
        </div>
      </div>
    </div>
    <div class="body-shape1">
      <img src="@/assets/img1/shape/shape_1.png" alt="shape" />
    </div>
  </section>

  <div class="space-bottom">
    <div class="container">
      <div class="brand-img-wrap">
        <div
          class="row th-carousel justify-content-between align-items-center"
          id="brandSlide1"
          data-slide-show="3"
          data-lg-slide-show="3"
          data-md-slide-show="2"
          data-sm-slide-show="2"
        >
          <div class="col-sm-6 col-lg-auto wow fadeInUp" data-wow-delay="0.2s">
            <div class="brand-img">
              <a href="https://www.upea.bo/" target="_blank">
                <img
                  src="@/assets/upea.png"
                  width="170"
                  height="170"
                  alt="upea"
                />
              </a>
            </div>
          </div>
          <div class="col-sm-6 col-lg-auto wow fadeInUp" data-wow-delay="0.2s">
            <div class="brand-img">
              <a href="index.html" class="our-info__logo mb-4 mb-lg-0">
                <img
                  :src="
                    url_api + '/InstitucionUpea/' + Institucion.institucion_logo
                  "
                  width="170"
                  height="170"
                  alt="logo"
                />
              </a>
            </div>
          </div>
          <div class="col-sm-6 col-lg-auto wow fadeInUp" data-wow-delay="0.2s">
            <div class="brand-img">
              <a href="https://sie.upea.bo" target="_blank">
                <img
                  src="@/assets/sie.png"
                  width="170"
                  height="170"
                  alt="sie"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <FooterArquitectura />

</template>

<style scoped>
@import "../../public/assets/css/style3.css";


.text {
  max-height: 100px; 
  overflow: hidden;
  transition: max-height 0.3s ease;
}

.image-wrapper {
  width: 370px; 
  height: 396px; 
  object-fit: cover; 
}

.work__item p {
  max-height: 250px;
  overflow-y: auto;
}

.left-aligned {
  text-align: left;
}
.column {
  width: 50%;
  padding: 0 10px;
}

.banner-img {
  background-image: url("@/assets/Fondo2.jpg");
}
.fondo-img {
  background-image: url("@/assets/upea_fondo.jpg");
  background-repeat: no-repeat;
  background-attachment: fixed;
  object-fit: cover;
  background-size: 100%;
}
.fondo-img1 {
  background-image: url("@/assets/images/video/01.jpg");
  background-repeat: no-repeat;
  background-attachment: fixed;
  object-fit: cover;
  background-size: 100%;
}
.fondo-img3 {
  background-image: url("@/assets/images/bg/our-info.jpg");
}
.bg-cover-img {
  background-image: url("@/assets/fondo_upea.jpg");
}
.thumb-img {
  filter: drop-shadow(-2px 2px 15px #000000b3);
}
.card-intro:hover h5 {
  color: var(--main-color-1);
  user-select: none;
}
.bg-tr {
  backdrop-filter: blur(5px);
  background-color: rgba(0, 0, 0, 0.25);
  padding-left: 70px;
  padding-bottom: 50px;
  border-radius: 50px;
}
</style>

<script>
import HeaderArquitectura from '@/components/HeaderArquitectura.vue';
import FooterArquitectura from '@/components/FooterArquitectura.vue';
import { mapState } from "vuex";
import VuePdfEmbed from "vue-pdf-embed";

import "vue3-carousel/dist/carousel.css";
import { Carousel, Slide } from "vue3-carousel";

export default {
  name: "HomeCustom",
  data() {
    return {
      Gaceta: [],
      search: "",
      searchGet: false,
      searchValues: [], //

      Conv: 0,
      latestConv: {},
      latestComun: {},
      latestAv: {},

      Cur: 0,
      latestCur: {},
      latestSem: {},

      Serv: [],
      Ofer: [],
      Publi: [],
      Gac: [],
      Event: [],
      Vid: [],

      NUM_RESULTS: 3,
      pag: 1,
      pager: 0,
    };
  },
  computed: {
    ...mapState([
      "url_api",
      "Institucion",
      "MenuConv",
      "MenuCur",
      "Links",
      "getter",
    ]),
  },
  components: {
    HeaderArquitectura,
    FooterArquitectura,
    VuePdfEmbed,

    Carousel,
    Slide,
  },
  methods: {
    async getConvocatoriasAll() {
      try {
        let res = await this.axios.get(
          "/api/convocatoriasAll/" + process.env.VUE_APP_ID_CARRERA
        );
        this.Conv = res.data;
        this.Conv.forEach((conv) => {
          if (
            conv.tipo_conv_comun.tipo_conv_comun_titulo == "CONVOCATORIAS" &&
            conv.con_estado == "1"
          ) {
            if (Object.keys(this.latestConv).length == 0) {
              this.latestConv = conv;
            }
          } else {
            if (
              conv.tipo_conv_comun.tipo_conv_comun_titulo == "COMUNICADOS" &&
              conv.con_estado == "1"
            ) {
              if (Object.keys(this.latestComun).length == 0) {
                this.latestComun = conv;
              }
            } else {
              if (
                conv.tipo_conv_comun.tipo_conv_comun_titulo == "AVISOS" &&
                conv.con_estado == "1"
              ) {
                if (Object.keys(this.latestAv).length == 0) {
                  this.latestAv = conv;
                }
              }
            }
          }
        });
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
        this.Cur.forEach((cur) => {
          if (
            cur.tipo_curso_otro.tipo_conv_curso_nombre == "CURSOS" &&
            cur.det_estado == "1"
          ) {
            if (Object.keys(this.latestCur).length == 0) {
              this.latestCur = cur;
            }
          } else {
            if (
              cur.tipo_curso_otro.tipo_conv_curso_nombre == "SEMINARIOS" &&
              cur.det_estado == "1"
            ) {
              if (Object.keys(this.latestSem).length == 0) {
                this.latestSem = cur;
              }
            }
          }
        });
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
      } catch (error) {
        console.log(error);
      }
    },
    async getPublicaciones() {
      try {
        let res = await this.axios.get(
          "/api/publicacionesAll/" + process.env.VUE_APP_ID_INSTITUCION
        );
        this.Publi = res.data;
      } catch (error) {
        console.log(error);
      }
    },
    async getGacetaAll() {
      try {
        let res = await this.axios.get(
          "/api/gacetaunivAll/" + process.env.VUE_APP_ID_INSTITUCION
        );
        this.Gaceta = [];
        res.data.forEach((gaceta) => {
          if (gaceta.gaceta_estado == "1") {
            this.Gaceta.push(gaceta);
          }
        });
        this.pager = this.Gaceta.length / this.NUM_RESULTS;
        if (this.pager - Math.trunc(this.pager) > 0) {
          this.pager = Math.trunc(this.pager) + 1;
        }
        this.$store.commit("loading");
      } catch (error) {
        console.log(error);
      }
    },
    async getEventos() {
      try {
        let res = await this.axios.get(
          "/api/eventoAll/" + process.env.VUE_APP_ID_INSTITUCION
        );
        this.Event = res.data;
      } catch (error) {
        console.log(error);
      }
    },
    async getVideos() {
      try {
        let res = await this.axios.get(
          "/api/VideosAll/" + process.env.VUE_APP_ID_INSTITUCION
        );
        this.Vid = res.data;
        this.$store.commit("loading");
      } catch (error) {
        console.log(error);
      }
    },
    async setImage(id, img) {
      try {
        await document
          .querySelector("." + id)
          .setAttribute("style", 'background-image: url("' + img + '");');
      } catch (error) {
        console.log(error);
      }
    },
    contarConv(tipo) {
      if (tipo && this.Conv) {
        let count = 0;
        this.Conv.forEach((conv) => {
          if (conv.tipo_conv_comun.tipo_conv_comun_titulo == tipo) {
            count++;
          }
        });
        return count;
      }
    },
    contarCur(tipo) {
      if (tipo && this.Cur) {
        let count = 0;
        this.Cur.forEach((cur) => {
          if (cur.tipo_curso_otro.tipo_conv_curso_nombre == tipo) {
            count++;
          }
        });
        return count;
      }
    },
    dmy(fecha) {
      if (fecha != undefined) {
        const meses = [
          "enero",
          "febrero",
          "marzo",
          "abril",
          "mayo",
          "junio",
          "julio",
          "agosto",
          "septiembre",
          "octubre",
          "noviembre",
          "diciembre",
        ];
        let fechaCadena = fecha.substr(0, 10);
        let fechaArray = fechaCadena.split("-");
        return (
          fechaArray[2] +
          " de " +
          meses[fechaArray[1] - 1] +
          " de " +
          fechaArray[0]
        );
      }
    },

    formatNombreCarrera(nombre) {
      if (!nombre) return "";
      const letras = nombre.split(" ");
      const letrasFormateadas = letras.map(
        (letra) => letra.charAt(0).toUpperCase() + letra.slice(1).toLowerCase()
      );
      return letrasFormateadas.join(" ");
    },
  },
  created() {
    this.$store.commit("loadOn");
    this.getConvocatoriasAll();
    this.getCursosAll();
    this.getServiciosAll();
    this.getOfertasAll();
    this.getPublicaciones();
    this.getGacetaAll();
    this.getEventos();
    this.getVideos();
  },
};
</script>
