<template>
  <div>
    <section class="banner-three banner-img banner-area banner-area-1 banner-bg-overlay">
      <div class="banner-three__line-left d-none d-sm-block wow slideInLeft" data-wow-duration="1.4s"
        data-wow-delay="1s">
        <img src="@/assets/images/banner/banner-line-left.png" alt="line-shape" />
      </div>
      <div class="banner-three__line-right d-none d-sm-block wow slideInRight" data-wow-duration="1.4s"
        data-wow-delay="1.4s">
        <img src="@/assets/images/banner/banner-line-right.png" alt="line-shape" />
      </div>
      <div class="swiper banner-three__slider">
        <div class="swiper-wrapper">
          <div class="swiper-slide">
            <div class="slide-bg" data-background="@/assets/images/banner/banner-three-bg.jpg"></div>
            <div class="container">
              <div class="banner-three__content">
                <h4 data-animation="fadeInUp" data-delay="1s">
                  UNIVERSIDAD PUBLICA DE EL ALTO
                </h4>
                <h1 data-animation="fadeInUp" data-delay="1.3s">
                  CARRERA DE <br />
                  {{ Institucion.institucion_nombre }}
                </h1>
                <!-- <a
                  href="about.html"
                  class="btn-one-white mt-50"
                  data-animation="fadeInUp"
                  data-delay="1.8s"
                  ><span>Discover with us</span>
                  <i class="fa-solid fa-angles-right"></i
                ></a> -->
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="work work-three pb-130">
      <div class="container">
        <div class="row g-4">
          <div class="col-xxl-4 col-xl-4 col-lg-6 col-md-6 wow fadeInDown" data-wow-duration="1.2s"
            data-wow-delay=".2s">
            <div class="work__item bg-white">
              <div class="work__item-icon">
                <img src="@/assets/images/icon/work1.svg" alt="icon" />
                <span>01</span>
              </div>
              <h3>
                <a href="https://inscripciones.upea.bo/" target="_blank">Inscripciones</a>
              </h3>
              <p>
                Inscripciones en línea para los estudiantes nuevos y antiguos.
              </p>
              <a class="work__item-arrow" href="https://inscripciones.upea.bo/" target="_blank"><i
                  class="fa-solid fa-arrow-right"></i></a>
              <div class="work__item-leaf">
                <img src="@/assets/images/shape/work-leaf.png" alt="" />
              </div>
            </div>
          </div>
          <div class="col-xxl-4 col-xl-4 col-lg-6 col-md-6 wow fadeInDown" data-wow-duration="1.4s"
            data-wow-delay=".4s">
            <div class="work__item bg-white">
              <div class="work__item-icon">
                <img src="@/assets/images/icon/work4.svg" alt="icon" />
                <span>02</span>
              </div>
              <h3>
                <a :href="
                    url_api +
                    '/InstitucionUpea/' +
                    Institucion.institucion_organigrama
                  " target="_blank">Plan de Estudio</a>
              </h3>
              <p>
                Aquí puedes descargar el plan de estudios de la carrera de
                {{ Institucion.institucion_nombre }}.
              </p>
              <a class="work__item-arrow" :href="
                  url_api +
                  '/InstitucionUpea/' +
                  Institucion.institucion_organigrama
                " target="_blank"><i class="fa-solid fa-arrow-right"></i></a>
              <div class="work__item-leaf">
                <img src="@/assets/images/shape/work-leaf.png" alt="" />
              </div>
            </div>
          </div>

          <div class="col-xxl-4 col-xl-4 col-lg-6 col-md-6 wow fadeInDown" data-wow-duration="1.8s"
            data-wow-delay=".8s">
            <div class="work__item bg-white">
              <div class="work__item-icon">
                <img src="@/assets/images/icon/work2.svg" alt="icon" />
                <span>03</span>
              </div>
              <h3>
                <a href="https://virtualmedicina.upea.bo/" target="_blank">Campus virtual</a>
              </h3>
              <p>
                Formación en línea de los estudiantes de la carrera de
                {{ Institucion.institucion_nombre }}.
              </p>
              <a class="work__item-arrow" href="https://virtualmedicina.upea.bo/" target="_blank"><i
                  class="fa-solid fa-arrow-right"></i></a>
              <div class="work__item-leaf">
                <img src="@/assets/images/shape/work-leaf.png" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="involve-two help-area mt-130 mb-130">
      <div class="service-two__shape-left wow slideInLeft d-none d-xl-block" data-wow-duration="1.4s"
        data-wow-delay="1.4s">
        <img src="@/assets/images/shape/service-left.png" alt="shape" />
      </div>
      <div class="container">
        <div class="row g-4">
          <div class="col-lg-6">
            <div class="about-two__right-item">
              <div class="section-header mb-4 left-aligned">
                <h5 class="wow fadeInUp" data-wow-duration="1.2s" data-wow-delay=".2s">
                  <img src="@/assets/images/icon/leaf.svg" alt="image" />Categorías
                </h5>
                <h2 class="wow fadeInUp" data-wow-duration="1.4s" data-wow-delay=".4s">
                  Explorar contenido
                </h2>
              </div>

              <div class="d-flex align-items-center justify-content-between flex-wrap mb-10 left-aligned">
                <div class="column">
                  <ul class="wow fadeInDown" data-wow-duration="1.2s" data-wow-delay=".2s">
                    <router-link v-for="(conv, id_conv) of MenuConv" :key="id_conv"
                      :to="'/convocatorias/' + conv.idtipo_conv_comun" @click="$store.commit('clickLink')">
                      <li class="mb-30">
                        <img class="pe-2" src="@/assets/images/icon/leaf.svg" alt="icon" />
                        {{ conv.tipo_conv_comun_titulo }}:
                        {{ contarConv(conv.tipo_conv_comun_titulo) }}
                      </li>
                    </router-link>

                    <router-link to="/publicaciones">
                      <li class="mb-30">
                        <img class="pe-2" src="@/assets/images/icon/leaf.svg" alt="icon" />
                        PUBLICACIONES: {{ Publi.length }}
                      </li>
                    </router-link>

                    <router-link to="/gaceta">
                      <li class="mb-30">
                        <img class="pe-2" src="@/assets/images/icon/leaf.svg" alt="icon" />
                        GACETA: {{ Gac.length }}
                      </li>
                    </router-link>

                    <router-link to="/eventos">
                      <li class="mb-30">
                        <img class="pe-2" src="@/assets/images/icon/leaf.svg" alt="icon" />
                        EVENTOS: {{ Event.length }}
                      </li>
                    </router-link>
                  </ul>
                </div>
                <div class="column">
                  <ul class="wow fadeInDown" data-wow-duration="1.4s" data-wow-delay=".4s">
                    <router-link v-for="(cur, id_cur) of MenuCur" :key="id_cur"
                      :to="'/cursos/' + cur.idtipo_curso_otros" @click="$store.commit('clickLink')">
                      <li class="mb-30">
                        <img class="pe-2" src="@/assets/images/icon/leaf.svg" alt="icon" />
                        {{ cur.tipo_conv_curso_nombre }}:
                        {{ contarCur(cur.tipo_conv_curso_nombre) }}
                      </li>
                    </router-link>

                    <router-link to="/servicios">
                      <li class="mb-30">
                        <img class="pe-2" src="@/assets/images/icon/leaf.svg" alt="icon" />
                        SERVICIOS: {{ Serv.length }}
                      </li>
                    </router-link>

                    <router-link to="/ofertas">
                      <li class="mb-30">
                        <img class="pe-2" src="@/assets/images/icon/leaf.svg" alt="icon" />
                        OFERTAS ACADÉMICAS: {{ Ofer.length }}
                      </li>
                    </router-link>

                    <router-link to="/videos">
                      <li class="mb-30">
                        <img class="pe-2" src="@/assets/images/icon/leaf.svg" alt="icon" />
                        VIDEOS: {{ Vid.length }}
                      </li>
                    </router-link>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div class="col-lg-6">
            <div class="involve-two__item help-area__item left-aligned">
              <div class="section-header mb-4">
                <h5 class="wow fadeInUp" data-wow-duration="1.2s" data-wow-delay=".2s">
                  <img src="@/assets/images/icon/leaf.svg" alt="image" />
                  UNIVERSIDAD PÚBLICA DE EL ALTO
                </h5>
                <h2 class="wow fadeInUp" data-wow-duration="1.4s" data-wow-delay=".4s">
                  {{ Institucion.institucion_nombre }}
                </h2>
              </div>
              <div class="accordion" id="accordionExample-two">
                <div class="accordion-item wow fadeInDown" data-wow-duration="1.2s" data-wow-delay=".2s">
                  <h2 class="accordion-header" id="heading1">
                    <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapse1"
                      aria-expanded="true" aria-controls="collapse1">
                      Misión
                    </button>
                  </h2>
                  <div id="collapse1" class="accordion-collapse collapse show" aria-labelledby="heading1"
                    data-bs-parent="#accordionExample-two">
                    <div class="accordion-body">
                      <p v-html="Institucion.institucion_mision"></p>
                    </div>
                  </div>
                </div>
                <div class="accordion-item bor-top wow fadeInDown" data-wow-duration="1.4s" data-wow-delay=".4s">
                  <h2 class="accordion-header" id="heading2">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                      data-bs-target="#collapse2" aria-expanded="false" aria-controls="collapse2">
                      Visión
                    </button>
                  </h2>
                  <div id="collapse2" class="accordion-collapse collapse" aria-labelledby="heading2"
                    data-bs-parent="#accordionExample-two">
                    <div class="accordion-body">
                      <p v-html="Institucion.institucion_vision"></p>
                    </div>
                  </div>
                </div>
                <div class="accordion-item wow fadeInDown" data-wow-duration="1.6s" data-wow-delay=".6s">
                  <h2 class="accordion-header" id="heading3">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                      data-bs-target="#collapse3" aria-expanded="false" aria-controls="collapse3">
                      Objetivos
                    </button>
                  </h2>
                  <div id="collapse3" class="accordion-collapse collapse" aria-labelledby="heading3"
                    data-bs-parent="#accordionExample-two">
                    <div class="accordion-body work__item">
                      <p v-html="Institucion.institucion_objetivos"></p>
                    </div>
                  </div>
                </div>
              </div>
              <router-link to="/about" class="btn-one mt-35"><span>Leer sobre la Carrera</span>
                <i class="fa-solid fa-angles-right"></i></router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="service pb-130">
      <div class="service__shape wow slideInRight d-none d-xl-block" data-wow-duration="1s" data-wow-delay="1s">
        <img src="@/assets/images/shape/service1.png" alt="shape" />
      </div>

      <div class="marquee-wrapper text-slider">
        <div class="marquee-inner to-left">
          <ul class="marqee-list d-flex">
            <li class="marquee-item">
              {{ Institucion.institucion_nombre }}
              <img src="@/assets/images/icon/text-slider-leaf.svg" alt="icon" />
              <span class="stroke-text">UNIVERSIDAD PÚBLICA DE EL ALTO</span>
              <img src="@/assets/images/icon/text-slider-leaf.svg" alt="icon" />
              {{ Institucion.institucion_nombre }}
              <img src="@/assets/images/icon/text-slider-leaf.svg" alt="icon" />
              <span class="stroke-text">UNIVERSIDAD PÚBLICA DE EL ALTO</span>
              <img src="@/assets/images/icon/text-slider-leaf.svg" alt="icon" />
              {{ Institucion.institucion_nombre }}
              <img src="@/assets/images/icon/text-slider-leaf.svg" alt="icon" />
              <span class="stroke-text">UNIVERSIDAD PÚBLICA DE EL ALTO</span>
              <img src="@/assets/images/icon/text-slider-leaf.svg" alt="icon" />
              {{ Institucion.institucion_nombre }}
              <img src="@/assets/images/icon/text-slider-leaf.svg" alt="icon" />
              <span class="stroke-text">UNIVERSIDAD PÚBLICA DE EL ALTO</span>
              <img src="@/assets/images/icon/text-slider-leaf.svg" alt="icon" />
              {{ Institucion.institucion_nombre }}
              <img src="@/assets/images/icon/text-slider-leaf.svg" alt="icon" />
              <span class="stroke-text">UNIVERSIDAD PÚBLICA DE EL ALTO</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <div class="call-to-action-area bg-cover pd-top-110 pd-bottom-120 fondo-img1">
      <div class="container">
        <div class="row">
          <div class="col-12 col-lg-4">
            <div class="section-title mb-0 style-white d-flex align-items-center">
              <h2 class="title">
                VIDEO VISIÓN DE LA CARRERA DE
                {{ Institucion.institucion_nombre }}
              </h2>
              <!-- <a class="btn btn-black" href="course.html">Find Out More</a> -->
            </div>
          </div>
          <div class="col-12 col-lg-8">
            <iframe :src="Institucion.institucion_link_video_vision" frameborder="0"
              style="width: 100%; min-height: 400px" allowfullscreen="allowfullscreen"></iframe>
          </div>
        </div>
      </div>
    </div>



    <section class="blog-two blog-three pt-130 pb-130">
      <div class="container">
        <div class="blog__head-wrp mb-65">
          <div class="section-header m-0 left-aligned">
            <h5 class="wow fadeInUp" data-wow-duration="1.2s" data-wow-delay=".2s">
              <img src="@/assets/images/icon/leaf.svg" alt="image" /> LO MÁS RECIENTE
            </h5>
            <h2 class="wow fadeInUp" data-wow-duration="1.4s" data-wow-delay=".4s">
              Convocatorias, Comunicados, Avisos
            </h2>
          </div>
        </div>

        <!-- CONDICIÓN PRINCIPAL - Mostrar si hay contenido -->
        <div class="row g-4" v-if="tieneContenidoParaMostrar">

          <!-- CONVOCATORIA ESTÁTICA PARA AGRONOMÍA -->
          <div class="col-xl-4 col-lg-6 col-md-6 wow fadeInDown" data-wow-duration="1.2s" data-wow-delay=".2s"
            v-if="mostrarConvocatoriaEstatica">
            <div class="donation__item blog-two__item blog-three__item bor">
              <div class="blog-two__image blog-three__image">
                <div class="image">
                  <img :src="convocatoriaEstaticaAgronomia.imagen" alt="Convocatoria Agronomía" />
                  <div class="blog-two__info comnt bg-base">
                    <router-link to="/convocatorias/1">
                      CONVOCATORIA
                    </router-link>
                  </div>
                </div>
              </div>
              <div class="blog-three__content left-aligned">
                <h3>
                  <router-link :to="convocatoriaEstaticaAgronomia.ruta">
                    {{ convocatoriaEstaticaAgronomia.titulo }}
                  </router-link>
                </h3>
                <router-link :to="convocatoriaEstaticaAgronomia.ruta" class="blog-two__item-arrow">
                  <i class="fa-solid fa-arrow-right"></i>
                </router-link>
              </div>
            </div>
          </div>

          <!-- CONVOCATORIA DINÁMICA (para otras carreras) -->
          <div class="col-xl-4 col-lg-6 col-md-6 wow fadeInDown" data-wow-duration="1.2s" data-wow-delay=".2s"
            v-else-if="Object.keys(latestConv).length != 0">
            <div class="donation__item blog-two__item blog-three__item bor">
              <div class="blog-two__image blog-three__image">
                <div class="image">
                  <img :src="url_api + '/Convocatorias/' + latestConv.con_foto_portada" alt="Convocatoria" />
                  <div class="blog-two__info comnt bg-base">
                    <router-link :to="'/convocatorias/' + latestConv.tipo_conv_comun.idtipo_conv_comun">
                      {{ latestConv.tipo_conv_comun.tipo_conv_comun_titulo }}
                    </router-link>
                  </div>
                </div>
              </div>
              <div class="blog-three__content left-aligned">
                <h3>
                  <router-link :to="'/detalleConvocatoria/' + latestConv.idconvocatorias">
                    {{ latestConv.con_titulo }}
                  </router-link>
                </h3>
                <router-link :to="'/detalleConvocatoria/' + latestConv.idconvocatorias" class="blog-two__item-arrow">
                  <i class="fa-solid fa-arrow-right"></i>
                </router-link>
              </div>
            </div>
          </div>

          <!-- COMUNICADOS (SIEMPRE DINÁMICO - todas las carreras) -->
          <div class="col-xl-4 col-lg-6 col-md-6 wow fadeInDown" data-wow-duration="1.2s" data-wow-delay=".2s"
            v-if="Object.keys(latestComun).length != 0">
            <div class="donation__item blog-two__item blog-three__item bor">
              <div class="blog-two__image blog-three__image">
                <div class="image">
                  <img :src="url_api + '/Convocatorias/' + latestComun.con_foto_portada" alt="Comunicado" />
                  <div class="blog-two__info comnt bg-base">
                    <router-link :to="'/convocatorias/' + latestComun.tipo_conv_comun.idtipo_conv_comun">
                      {{ latestComun.tipo_conv_comun.tipo_conv_comun_titulo }}
                    </router-link>
                  </div>
                </div>
              </div>
              <div class="blog-three__content left-aligned">
                <h3>
                  <router-link :to="'/detalleConvocatoria/' + latestComun.idconvocatorias">
                    {{ latestComun.con_titulo }}
                  </router-link>
                </h3>
                <router-link :to="'/detalleConvocatoria/' + latestComun.idconvocatorias" class="blog-two__item-arrow">
                  <i class="fa-solid fa-arrow-right"></i>
                </router-link>
              </div>
            </div>
          </div>

          <!-- AVISOS (SIEMPRE DINÁMICO - todas las carreras) -->
          <div class="col-xl-4 col-lg-6 col-md-6 wow fadeInDown" data-wow-duration="1.2s" data-wow-delay=".2s"
            v-if="Object.keys(latestAv).length != 0">
            <div class="donation__item blog-two__item blog-three__item bor">
              <div class="blog-two__image blog-three__image">
                <div class="image">
                  <img :src="url_api + '/Convocatorias/' + latestAv.con_foto_portada" alt="Aviso" />
                  <div class="blog-two__info comnt bg-base">
                    <router-link :to="'/convocatorias/' + latestAv.tipo_conv_comun.idtipo_conv_comun">
                      {{ latestAv.tipo_conv_comun.tipo_conv_comun_titulo }}
                    </router-link>
                  </div>
                </div>
              </div>
              <div class="blog-three__content left-aligned">
                <h3>
                  <router-link :to="'/detalleConvocatoria/' + latestAv.idconvocatorias">
                    {{ latestAv.con_titulo }}
                  </router-link>
                </h3>
                <router-link :to="'/detalleConvocatoria/' + latestAv.idconvocatorias" class="blog-two__item-arrow">
                  <i class="fa-solid fa-arrow-right"></i>
                </router-link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>















    <section class="team team-two pt-130 pb-130 sub-bg">
      <div class="team-two__shape sway__animation d-none d-lg-block">
        <img class="wow slideInLeft" data-wow-duration="2s" data-wow-delay="1s" src="@/assets/images/shape/team2.png"
          alt="shape" />
      </div>
      <div class="container">
        <div class="section-header text-center">
          <h5 class="wow fadeInUp" data-wow-duration="1.2s" data-wow-delay=".2s">
            <img src="@/assets/images/icon/leaf.svg" alt="image" /> AUTORIDADES
          </h5>
          <h2 class="wow fadeInUp" data-wow-duration="1.4s" data-wow-delay=".4s">
            Nuestras autoridades
          </h2>
        </div>
        <div class="row g-4">
          <!-- CONTENIDO ESTÁTICO PARA ECONOMÍA -->
          <template v-if="isEconomiaPage">
            <div class="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-duration="1.2s" data-wow-delay=".2s"
              v-for="(autoridad, index) in staticAutoridades" :key="'static-aut-' + index">
              <div class="team__item team-two__item">
                <div class="team__item-image">
                  <img :src="autoridad.imagen" class="image-wrapper" alt="image" />
                  <div class="team__item-image-icon social-icon">
                    <a :href="autoridad.facebook" target="_blank" v-if="autoridad.facebook"><i
                        class="fa-brands fa-facebook-f"></i></a>
                    <a :href="autoridad.twitter" target="_blank" v-if="autoridad.twitter"><i
                        class="fa-brands fa-twitter"></i></a>
                    <a :href="'https://wa.me/+' + autoridad.whatsapp" target="_blank" v-if="autoridad.whatsapp"><i
                        class="fa-brands fa-whatsapp"></i></a>
                  </div>
                </div>
                <h3>
                  <a href="#">{{ autoridad.nombre }}</a>
                </h3>
                <span>{{ autoridad.cargo }}</span>
              </div>
            </div>
          </template>
          <!-- CONTENIDO DINÁMICO PARA OTRAS CARRERAS -->
          <template v-else>
            <div class="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-duration="1.2s" data-wow-delay=".2s"
              v-for="(autoridad, id_aut) of Institucion.autoridad" :key="id_aut" v-show="
                (pag - 1) * NUM_RESULTS <= id_aut && pag * NUM_RESULTS > id_aut
              ">
              <div class="team__item team-two__item">
                <div class="team__item-image">
                  <img :src="
                      url_api +
                      '/InstitucionUpea/Autoridad/' +
                      autoridad.foto_autoridad
                    " class="image-wrapper" alt="image" />
                  <div class="team__item-image-icon social-icon">
                    <a :href="autoridad.facebook_autoridad" target="_blank"><i class="fa-brands fa-facebook-f"></i></a>
                    <a :href="autoridad.twiter_autoridad" target="_blank"><i class="fa-brands fa-twitter"></i></a>
                    <a :href="'https://wa.me/+' + autoridad.celular_autoridad" target="_blank"><i
                        class="fa-brands fa-whatsapp"></i></a>
                  </div>
                </div>
                <h3>
                  <a href="team-single.html">{{
                    autoridad.nombre_autoridad
                    }}</a>
                </h3>
                <span>{{ autoridad.cargo_autoridad }}</span>
              </div>
            </div>
          </template>
        </div>
      </div>
    </section>

    <section class="project project-right sub-bg pt-130 pb-130">
      <div class="project__wrp">
        <div class="project-right__shape sway_Y__animation d-none d-sm-block">
          <img src="@/assets/images/shape/hand-leaf-left.png" alt="shape" />
        </div>

        <div class="container">
          <div class="row justify-content-start">
            <div class="section-header pr-20">
              <h5 class="wow fadeInUp" data-wow-duration="1.2s" data-wow-delay=".2s">
                <img src="@/assets/images/icon/leaf.svg" alt="image" /> GACETA
              </h5>
              <h2 class="wow fadeInUp" data-wow-duration="1.4s" data-wow-delay=".4s">
                Documentos de la Carrera
              </h2>
            </div>

            <div v-if="Gaceta.length === 0">
              <h2>SIN GACETA</h2>
            </div>

            <carousel class="row" :items-to-show="1" :items-to-slide="1" :snap-align="center">
              <slide v-for="(gac, id_gac) of Gaceta" :key="id_gac">
                <div class="card">
                  <div class="card-image">
                    <vue-pdf-embed :source="url_api + '/Gaceta/' + gac.gaceta_documento" :page="1"
                      :disableTextLayer="true" />
                  </div>

                  <router-link :to="'/detalleGaceta/' + gac.gaceta_id" @click="$store.commit('clickLink')"
                    class="heading">
                    {{ gac.gaceta_titulo }}
                  </router-link>
                </div>
              </slide>
            </carousel>
          </div>
        </div>
      </div>
    </section>

    <section class="blog-two pt-130 pb-130">
      <div class="container">
        <div class="blog__head-wrp mb-65">
          <div class="section-header m-0 left-aligned">
            <h5 class="wow fadeInUp" data-wow-duration="1.2s" data-wow-delay=".2s">
              <img src="@/assets/images/icon/leaf.svg" alt="image" /> RECIENTES
            </h5>
            <h2 class="wow fadeInUp" data-wow-duration="1.4s" data-wow-delay=".4s">
              Cursos, Seminarios
            </h2>
          </div>
        </div>
      </div>
      <div class="container">
        <div class="row g-4 left-aligned">
          <div class="col-lg-6 col-md-6 wow fadeInDown" data-wow-duration="1.2s" data-wow-delay=".2s"
            v-if="Object.keys(latestCur).length != 0">
            <div class="donation__item blog-two__item bor">
              <div class="blog-two__image mb-85">
                <div class="image">
                  <img :src="url_api + '/Cursos/' + latestCur.det_img_portada" alt="image" />
                  <div class="blog-two__info comnt bg-base">
                    <!-- <h4>15 <br> JUNE</h4>
                                        <span>2023</span> -->

                    <router-link :to="'/cursos/' + latestCur.idtipo_curso_otros">
                      {{ latestCur.tipo_curso_otro.tipo_conv_curso_nombre }}
                    </router-link>
                  </div>
                </div>
              </div>
              <h3>
                <router-link :to="'/detalleCurso/' + latestCur.iddetalle_cursos_academicos">
                  {{ latestCur.det_titulo }}
                </router-link>
              </h3>
              <router-link class="blog-two__item-arrow" :to="'/detalleCurso/' + latestCur.iddetalle_cursos_academicos">
                <i class="fa-solid fa-arrow-right"></i>
              </router-link>
            </div>
          </div>

          <div class="col-lg-6 col-md-6 wow fadeInDown" data-wow-duration="1.2s" data-wow-delay=".2s"
            v-if="Object.keys(latestSem).length != 0">
            <div class="donation__item blog-two__item bor">
              <div class="blog-two__image mb-85">
                <div class="image">
                  <img :src="url_api + '/Cursos/' + latestSem.det_img_portada" alt="image" />
                  <div class="blog-two__info comnt bg-base">
                    <!-- <h4>15 <br> JUNE</h4>
                                        <span>2023</span> -->

                    <router-link :to="'/detalleCurso/' + latestSem.idtipo_curso_otros">
                      {{ latestSem.tipo_curso_otro.tipo_conv_curso_nombre }}
                    </router-link>
                  </div>
                </div>
              </div>
              <h3>
                <router-link :to="'/detalleCurso/' + latestSem.iddetalle_cursos_academicos">
                  {{ latestSem.det_titulo }}
                </router-link>
              </h3>
              <router-link class="blog-two__item-arrow" :to="'/detalleCurso/' + latestSem.iddetalle_cursos_academicos">
                <i class="fa-solid fa-arrow-right"></i>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="our-info fondo-img3">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-3 wow fadeInUp thumb about-thumb wow animated zoomIn" data-wow-duration="1.4s"
            data-wow-delay=".4s">
            <a href="https://www.upea.bo/" target="_blank">
              <img src="@/assets/upea.png" width="170" height="170" alt="upea" />
            </a>
          </div>
          <div class="col-lg-5 wow fadeInDown thumb about-thumb wow animated zoomIn" data-wow-duration="1.6s"
            data-wow-delay=".6s">
            <a href="index.html" class="our-info__logo mb-4 mb-lg-0">
              <img :src="
                  url_api + '/InstitucionUpea/' + Institucion.institucion_logo
                " width="170" height="170" alt="logo" />
            </a>
          </div>

          <div class="col-lg-4 thumb about-thumb wow animated zoomIn">
            <a href="https://sie.upea.bo" target="_blank">
              <img src="@/assets/sie.png" width="170" height="170" alt="sie" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>

  <FooterCustom />
</template>

<style scoped>
/* @import '../assets/css/style2.css'; */
@import "../../public/assets/css/style2.css";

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
/* .bg-tr {
  backdrop-filter: blur(5px);
  background-color: rgba(0, 0, 0, 0.25);
  padding-left: 70px;
  padding-bottom: 50px;
  border-radius: 50px;
} */
</style>
<script>
import FooterCustom from "../components/FooterCustom.vue";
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

      idInstitucion: process.env.VUE_APP_ID_INSTITUCION,
      idCarrera: process.env.VUE_APP_ID_CARRERA,

      //autoridades estáticos para agronomia Jah
      staticAutoridades: [
        {
          nombre: "M. Sc. Ing. Luis Carvajal Paco",
          cargo: "Director de Carrera",
          imagen: "/assets/imgAgronomia/autoridades/fondo.png",
          whatsapp: "59177774020",
        },
        {
          nombre: "Ing. Freddy Ayala Huaraca",
          cargo: "Strio. Ejecutivo Asociacion de docentes",
          imagen: "/assets/imgAgronomia/autoridades/fondo.png",
          whatsapp: "59171973926",
        },
        {
          nombre: "Univ. Jhonny Javier Pacari Calderon",
          cargo: "Strio. Ejecutivo Centro de Estudiantes",
          imagen: "/assets/imgAgronomia/autoridades/strioCentro.jpeg",
          whatsapp: "59167327105",
        }
      ],

      // CONVOCATORIA ESTÁTICA PARA AGRONOMÍA EN "LO MÁS RECIENTE"
      convocatoriaEstaticaAgronomia: {
        titulo: "Convocatoria para Admisión de Estudiantes 2025-2026",
        imagen: "/assets/imgAgronomia/convocatoria/convocatoria_doc.jpeg",
        ruta: "/convocatoria-agronomia/admision-2025"
      }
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
    isEconomiaPage() {
      const isCorrectDomain =
        typeof window !== "undefined" &&
        window.location.hostname === "agronomia.upea.edu.bo";
      const isCorrectEnv =
        process.env.VUE_APP_ID_CARRERA == 2 &&
        process.env.VUE_APP_ID_INSTITUCION == 19;
      return isCorrectDomain || isCorrectEnv;
    },

    // DETECTAR SI ES AGRONOMÍA
    esAgronomia() {
      return this.idCarrera === '2' && this.idInstitucion === '19';
    },

    // MOSTRAR CONVOCATORIA ESTÁTICA EN LUGAR DE DINÁMICA
    mostrarConvocatoriaEstatica() {
      return this.esAgronomia;
    },

    // VERIFICAR SI HAY CONTENIDO PARA MOSTRAR EN "LO MÁS RECIENTE"
    tieneContenidoParaMostrar() {
      // Para Agronomía, siempre mostrar (tiene estática + dinámicos)
      if (this.esAgronomia) {
        return true;
      }
      // Para otras carreras, solo mostrar si hay contenido dinámico
      return Object.keys(this.latestConv).length +
        Object.keys(this.latestComun).length +
        Object.keys(this.latestAv).length > 0;
    }
  },
  components: {
    VuePdfEmbed,

    Carousel,
    Slide,

    FooterCustom,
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