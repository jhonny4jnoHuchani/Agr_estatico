<template>
    



<!--Banner Section-->
	<div class="banner-area banner-area-1 banner-bg-overlay banner-img">
      <div class="container">
        <div class="row bg-tr">
          <div class="col-10">
            <div class="banner-inner style-white text-center text-lg-left">
              <h1 class="al-animate-2 title pd-top-100">
                {{ Institucion.institucion_nombre }}
              </h1>
              <!-- <p
                class="al-animate-3 pd-top-50"
                v-html="Institucion.institucion_objetivos"
                style="font-size: 15px"
              ></p> -->
              <br /><br /> <br /><br />
              <!-- <a class="btn btn-base al-animate-4" href="#intro-area">
                Ver novedades
              </a> -->
            </div>
          </div>
        </div>
      </div>
    </div>
	<!--End Banner Section-->
	
	<!-- Services Section -->
	<section class="services-section">
		<div class="icon-one wow zoomIn icon1" data-wow-delay="250ms" data-wow-duration="1500ms" ></div>
		<div class="icon-two wow fadeInRight icon2" data-wow-delay="500ms" data-wow-duration="1500ms" ></div>
		<div class="container">
			<div class="row clearfix">
						
				<!-- Services Block -->
				<div class="services-block col-lg-4 col-md-6 col-sm-12">
					<div class="inner-box wow fadeInUp" data-wow-delay="0ms" data-wow-duration="1500ms">
						<div class="border-one"></div>
						<div class="border-two"></div>
						<div class="content">
							<div class="icon-box">
								<span class="icon flaticon-family"></span>
							</div>
							<h6><a href="https://inscripciones.upea.bo/" target="_blank">Inscripciones</a></h6>
							<div class="text">Inscripciones en línea para los estudiantes nuevos y antiguos.</div>
						</div>
					</div>
				</div>
				
				<!-- Services Block -->
				<div class="services-block col-lg-4 col-md-6 col-sm-12">
					<div class="inner-box wow fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
						<div class="border-one"></div>
						<div class="border-two"></div>
						<div class="content">
							<div class="icon-box">
								<span class="icon flaticon-fingerprint-1"></span>
							</div>
							<h6><a :href="
                    url_api +
                    '/InstitucionUpea/' +
                    Institucion.institucion_organigrama
                  "
                  target="_blank">Plan de Estudio</a></h6>
							<div class="text">Aquí puedes descargar el plan de estudios de la carrera de
                {{ Institucion.institucion_nombre }}.</div>
						</div>
					</div>
				</div>
				
				<!-- Services Block -->
				<div class="services-block col-lg-4 col-md-6 col-sm-12">
					<div class="inner-box wow fadeInUp" data-wow-delay="600ms" data-wow-duration="1500ms">
						<div class="border-one"></div>
						<div class="border-two"></div>
						<div class="content">
							<div class="icon-box">
								<span class="icon flaticon-non-stop-call"></span>
							</div>
							<h6><a   href="https://virtualmedicina.upea.bo/"
                target="_blank">Campus virtual</a></h6>
							<div class="text">Formación en línea de los estudiantes de la carrera de
                {{ Institucion.institucion_nombre }}.</div>
						</div>
					</div>
				</div>
			
			</div>
		</div>
	</section>
	<!-- End Services Section -->
	
	<!-- About Section -->
	<section class="about-section style-two">
		<div class="container">
			<div class="row clearfix">
				
				<div class="content-column col-lg-6 col-md-12 col-sm-12">
					<div class="section-title left-aligned">
						<div class="title">UNIVERSIDAD PUBLICA DE EL ALTO</div>
						<h3>Sobre la Carrera de <span>{{ Institucion.institucion_nombre }}</span></h3>
					</div>
					<div class="inner-column left-aligned">
						<div class="text">
							<p v-html="Institucion.institucion_objetivos"></p>
						</div>
						<div class="row clearfix">
							<div class="column col-lg-6 col-md-6 col-sm-12">
								<ul class="list-style-one">
									<li>Sobre la Carrera</li>
								</ul>
							</div>
							<div class="column col-lg-6 col-md-6 col-sm-12">
								<ul class="list-style-one">
									<li>Historia de la carrera</li>
								</ul>
							</div>
						
						</div>
						<br>
						<router-link
						to="/about"
                  class="theme-btn btn-style-two"
                  >Leer mas</router-link>
						<div class="question">  </div>
						
					</div>
				</div>
				
				<div class="image-column col-lg-6 col-md-12 col-sm-12">
					<div class="inner-column">
                        <div class="video-box">
                            <!-- <figure class="video-image">
                                <img src="@/assets/pol/images/resource/video-img.jpg" alt="">
                            </figure> -->
                            <!-- <a href="https://www.youtube.com/watch?v=kxPCFljwJws" class="lightbox-image overlay-box"><span class="flaticon-play-button"></span></a> -->
							<iframe
              :src="Institucion.institucion_link_video_vision"
              frameborder="0"
              style="width: 100%; height: 384px"
              allowfullscreen="allowfullscreen"
            ></iframe>
                        </div>
					</div>
				</div>
			</div>
		</div>
	</section>
	<!-- End About Section -->
	
	<!-- Services Section Two -->
	<section class="services-section-three">
		<div class="icon-one wow fadeInLeft" data-wow-delay="250ms" data-wow-duration="1500ms" >
			<img src="@/assets/pol/images/icons/icon-6.png" /> </div>
		<div class="icon-two wow fadeInRight" data-wow-delay="500ms" data-wow-duration="1500ms" >
			<img src="@/assets/pol/images/icons/icon-7.png" /> </div>
		<div class="container">
			<div class="row clearfix">
				
				<!-- Blocks Column -->
				<div class="blocks-column col-lg-8 col-md-12 col-sm-12">
					<div class="inner-column">
						<div class="row clearfix left-aligned">
							
							<!-- Services Block Three -->
							<div class="services-block-three col-lg-6 col-md-6 col-sm-12" v-for="(conv, id_conv) of MenuConv" :key="id_conv">
								<div class="inner-box wow fadeInUp" data-wow-delay="0ms" data-wow-duration="1500ms">
									<div class="border-one"></div>
									<div class="border-two"></div>
									<div class="content">
										<div class="icon-box">
											<span class="icon fa fa-bullhorn"></span>
										</div>
										<h6>
											<router-link :to="'/convocatorias/' + conv.idtipo_conv_comun" @click="$store.commit('clickLink')"> 
												{{ conv.tipo_conv_comun_titulo }}: {{ contarConv(conv.tipo_conv_comun_titulo) }}
											</router-link>
										
										</h6>
									</div>
								</div>
							</div>
							
							<!-- Services Block -->
							<div class="services-block-three col-lg-6 col-md-6 col-sm-12" v-for="(cur, id_cur) of MenuCur" :key="id_cur">
								<div class="inner-box wow fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
									<div class="border-one"></div>
									<div class="border-two"></div>
									<div class="content">
										<div class="icon-box">
											<span class="icon fa fa-suitcase"></span>
										</div>
										<h6>
											<router-link :to="'/cursos/' + cur.idtipo_curso_otros" @click="$store.commit('clickLink')"> 
												{{ cur.tipo_conv_curso_nombre }}: {{ contarCur(cur.tipo_conv_curso_nombre) }}
											</router-link>
										</h6>
									</div>
								</div>
							</div>
							
							<!-- Services Block -->
							<div class="services-block-three col-lg-6 col-md-6 col-sm-12">
								<div class="inner-box wow fadeInUp" data-wow-delay="0ms" data-wow-duration="1500ms">
									<div class="border-one"></div>
									<div class="border-two"></div>
									<div class="content">
										<div class="icon-box">
											<span class="icon fa fa-area-chart"></span>
										</div>
										<h6>
											<router-link to="/servicios"> 
												SERVICIOS: {{ Serv.length }}
											</router-link>
										</h6>
									</div>
								</div>
							</div>
							
							<!-- Services Block -->
							<div class="services-block-three col-lg-6 col-md-6 col-sm-12">
								<div class="inner-box wow fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
									<div class="border-one"></div>
									<div class="border-two"></div>
									<div class="content">
										<div class="icon-box">
											<span class="icon fa fa-coffee"></span>
										</div>
										<h6>
											<router-link to="/ofertas"> 
												OFERTAS ACADÉMICAS: {{ Ofer.length }}
											</router-link>
										</h6>
									</div>
								</div>
							</div>
							
							<!-- Services Block -->
							<div class="services-block-three col-lg-6 col-md-6 col-sm-12">
								<div class="inner-box wow fadeInUp" data-wow-delay="0ms" data-wow-duration="1500ms">
									<div class="border-one"></div>
									<div class="border-two"></div>
									<div class="content">
										<div class="icon-box">
											<span class="icon fa fa-building"></span>
										</div>
										<h6>
											<router-link to="/publicaciones"> 
												PUBLICACIONES: {{ Publi.length }}
											</router-link>
										</h6>
									</div>
								</div>
							</div>
							
							<!-- Services Block -->
							<div class="services-block-three col-lg-6 col-md-6 col-sm-12">
								<div class="inner-box wow fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
									<div class="border-one"></div>
									<div class="border-two"></div>
									<div class="content">
										<div class="icon-box">
											<span class="icon fa fa-pie-chart"></span>
										</div>
										<h6>
											<router-link to="/gaceta"> 
												GACETA: {{ Gac.length }}
											</router-link>
										</h6>
									</div>
								</div>
							</div>
							<div class="services-block-three col-lg-6 col-md-6 col-sm-12">
								<div class="inner-box wow fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
									<div class="border-one"></div>
									<div class="border-two"></div>
									<div class="content">
										<div class="icon-box">
											<span class="icon fa fa-pie-chart"></span>
										</div>
										<h6>
											<router-link to="/eventos"> 
												EVENTOS: {{ Event.length }}
											</router-link>
										</h6>
									</div>
								</div>
							</div>
							<div class="services-block-three col-lg-6 col-md-6 col-sm-12">
								<div class="inner-box wow fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
									<div class="border-one"></div>
									<div class="border-two"></div>
									<div class="content">
										<div class="icon-box">
											<span class="icon fa fa-pie-chart"></span>
										</div>
										<h6>
											<router-link to="/videos"> 
												VIDEOS: {{ Vid.length }}
											</router-link>
										</h6>
									</div>
								</div>
							</div>
							
						</div>
					</div>
				</div>
				
				<!-- Image Column -->
				<div class="image-column col-lg-4 col-md-12 col-sm-12">
					<div class="inner-column clearfix">
						
						<div class="image">
							<img src="@/assets/pol/images/resource/about-2.jpg" alt=""/>
							<div class="overlay-box">
								<div class="overlay-inner">
									<div class="content">
										<h2>12 <span>Años de Existencia</span></h2>
									</div>
								</div>
							</div>
						</div>
						
					</div>
				</div>
				
			</div>
		</div>
	</section>
	<!-- End Services Section Two -->

	<section class="testimonial-section">
		<div class="container">
			
			<div class="testimonial-carousel row left-aligned">
				<div class="col-md-6"> 
					<div class="testimonial-block-two">
						<div class="inner-box">
							<div class="section-title">
								<h3>Misión </h3>
							</div>
							<div class="text"><p v-html="Institucion.institucion_mision"></p> </div>
						</div>
					</div>
				</div>
						
				<div class="col-md-6"> 
					<div class="testimonial-block-two">
						<div class="inner-box">
							<div class="section-title">
								<h3> <span>Visión</span></h3>
							</div>
							<div class="text"><p v-html="Institucion.institucion_vision"></p></div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>



	<section class="services-section-two service1">
		<div class="container">
			<!-- Sec Title -->
			<div class="section-title light centered">
				<div class="title">GACETA</div>
				<h3><span>Documentos</span> existenetes de la carrera </h3>
			</div>
			<div class="row clearfix">
				
				<!-- Services Block Two -->


				<carousel  :items-to-slide="1"  :autoplay="5000" :wrap-around="true">

				<slide v-for="(gac, id_gac) of Gaceta" :key="id_gac" >
					<div class="services-block-two ">
						<div class="inner-box">
							<div class="icon-box">
								<vue-pdf-embed :source="url_api + '/Gaceta/' + gac.gaceta_documento" :page="1" :disableTextLayer="true" />
								<!-- <span class="icon flaticon-internet"></span> -->
							</div>
							<h3>{{ gac.gaceta_titulo }}</h3>
							<div class="overlay-box" style="background-image: url(images/resource/service-1.jpg);">
								<div class="overlay-inner">
									<div class="content">
										<span class="icon flaticon-internet"></span>
										<h4><a href="services-detail.html">{{ gac.gaceta_titulo }}</a></h4>
										<!-- <a href="services-detail.html" class="theme-btn btn-style-one">consult now</a> -->
										<router-link :to="'/detalleGaceta/' + gac.gaceta_id" @click="$store.commit('clickLink')" class="theme-btn btn-style-one">
											{{ gac.gaceta_titulo }}
										</router-link>
									</div>
								</div>
							</div>
						</div>
					</div>
				</slide>
			<template #addons>
          <navigation />
          <pagination />
        </template>
      </carousel>
				
			
				
			</div>


		
		</div>
	</section>




	<section class="counter-section">
		<div class="icon-one wow zoomIn" data-wow-delay="250ms" data-wow-duration="1500ms" >
			<img src="@/assets/pol/images/icons/icon-3.png"/></div>
		<div class="icon-two wow fadeInRight" data-wow-delay="500ms" data-wow-duration="1500ms" >
			<img src="@/assets/pol/images/icons/icon-4.png"/></div>
		<div class="container">
			<!-- Title Box -->
			<div class="title-box">
				<div class="section-title">
					<div class="row clearfix left-aligned">
						<div class="column col-lg-6 col-md-12 col-sm-12">
							<div class="title">ENLACES EXTERNOS</div>
							<h3>Enlaces de la carrera de <span>{{ Institucion.institucion_nombre }}</span></h3>
						</div>
					</div>
				</div>
			</div>
			
			<!-- Fact Counter -->
			<div class="fact-counter">
				<div class="row clearfix">
				
					<!--Column-->
					<div class="column counter-column col-lg-3 col-md-6 col-sm-12"  v-for="(link, id_link) of Links"
                  :key="id_link"
                 >	
						<a  :href="link.ei_link"
                  target="_blank" >
                  <div
                    class="single-block-inner single-block-inner-1"
                    :style="
                      'background-image: url(' +
                      url_api +
                      '/InstitucionUpea/LinksExternos/' +
                      link.ei_imagen +
                      ');object-fit:cover'
                    "
                  >
                    <div class="cat">{{ link.ei_tipo }}</div>
                    <h4>{{ link.ei_nombre }}</h4>
                  </div>
                </a>
					</div>

				</div>
			</div>
			
		</div>
	</section>

	<section class="news-section">
		<div class="container" v-if="Object.keys(latestCur).length + Object.keys(latestSem).length > 0 ">

			<div class="section-title">
				<div class="clearfix left-aligned">
					<div class="pull-left">
						<div class="title">Lo mas reciente</div>
						<h3>Convocatorias, comunicados, avisos <span>recientes</span></h3>
					</div>
				</div>
			</div>
			
			<div class="row clearfix" >
				<div class="news-block col-lg-4 col-md-6 col-sm-12" v-if="Object.keys(latestCur).length != 0">
					<div class="inner-box wow fadeInLeft" data-wow-delay="0ms" data-wow-duration="1500ms">
						<div class="image">
							<img :src="url_api + '/Cursos/' + latestCur.det_img_portada" alt="" class="imagen"/>
							<div class="overlay-box">
								<a href="@/assets/pol/images/resource/news-1.jpg" data-fancybox="news" data-caption="" class="plus flaticon-plus"></a>
							</div>
						</div>
						<div class="lower-content">
							<ul class="post-meta">
								<li><span class="fa fa-calendar"></span>{{ dmy(latestCur.det_fecha_ini) }}</li>
								<!-- <li><span class="fa fa-br"></span>
									<router-link
                      :to=" '/convocatorias/' + latestConv.tipo_conv_comun.idtipo_conv_comun ">
                        {{ latestConv.tipo_conv_comun.tipo_conv_comun_titulo }}
                    </router-link></li> -->
							</ul>
							<h5><router-link
								:to="'/detalleCurso/' + latestCur.iddetalle_cursos_academicos">
								{{ latestConv.con_titulo }}
							</router-link></h5>
							
							<router-link
							:to="'/detalleCurso/' + latestCur.iddetalle_cursos_academicos"
                  class="theme-btn btn-style-two"
                  >Leer mas</router-link
                >
						</div>
					</div>
				</div>
				
				<!-- News Block -->
				<div class="news-block col-lg-4 col-md-6 col-sm-12" v-if="Object.keys(latestSem).length != 0">
					<div class="inner-box wow fadeInLeft" data-wow-delay="300ms" data-wow-duration="1500ms">
						<div class="image">
							<img :src="url_api + '/Cursos/' + latestSem.det_img_portada" alt="" class="imagen"/>
							<div class="overlay-box">
								<a href="@/assets/pol/images/resource/news-2.jpg" data-fancybox="news" data-caption="" class="plus flaticon-plus"></a>
							</div>
						</div>
						<div class="lower-content">
							<ul class="post-meta">
								<li><span class="fa fa-calendar"></span> {{ dmy(latestSem.det_fecha_ini) }}</li>
								<!-- <li><span class="fa fa-user"></span>Admin</li> -->
							</ul>
							<h5><router-link
								:to="'/detalleCurso/' + latestSem.iddetalle_cursos_academicos">
                    {{ latestComun.con_titulo }}
                  </router-link></h5>
							<router-link
							:to="'/detalleCurso/' + latestSem.iddetalle_cursos_academicos"
                  class="theme-btn btn-style-two"
                  >Leer mas</router-link>
						</div>
					</div>
				</div>
				
			</div>
		</div>
	</section>

	<section class="team-section">
		<div class="container">
		
			<!-- Sec Title -->
			<div class="section-title light">
				<div class="clearfix left-aligned">
					<div class="pull-left">
						<div class="title">Nuestras Autoridades</div>
						<h3>De la carrera de <span>{{ Institucion.institucion_nombre }}</span></h3>
					</div>
				</div>
			</div>
			
			<div class="clearfix">
				
				<!-- Team Block -->
				<div class="team-block col-lg-4 col-md-6 col-sm-12" 
				v-for="(autoridad, id_aut) of Institucion.autoridad" :key="id_aut" v-show=" (pag - 1) * NUM_RESULTS <= id_aut && pag * NUM_RESULTS > id_aut">
					<div class="inner-box wow fadeInUp" data-wow-delay="0ms" data-wow-duration="1500ms">
						<div class="image">
							<a href="#"><img :src="
								url_api + '/InstitucionUpea/Autoridad/' +
								autoridad.foto_autoridad
							" alt="" /></a>
						</div>
						<div class="lower-content">
							<h3><a href="#">{{
                    autoridad.nombre_autoridad
                  }}</a></h3>
							<div class="designation">{{ autoridad.cargo_autoridad }}</div>
							<div class="overlay-box">
								<div class="overlay-content">
									<div class="title">Contacto</div>
									<ul class="social-icons">
										<li><a :href="autoridad.facebook_autoridad" target="_blank"><span class="fa fa-facebook"></span></a></li>
										<li><a :href="autoridad.twiter_autoridad" target="_blank"><span class="fa fa-twitter"></span></a></li>
										<li><a :href="'https://wa.me/+' + autoridad.celular_autoridad" 
                      target="_blank"><span class="fa fa-whatsapp"></span></a></li>
									</ul>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>

	<section class="news-section">
		<div class="container">

			<div class="section-title">
				<div class="clearfix left-aligned">
					<div class="pull-left">
						<div class="title">Lo mas reciente</div>
						<h3>Convocatorias, comunicados, avisos <span>recientes</span></h3>
					</div>
				</div>
			</div>
			
			<div class="row clearfix" 
			v-if=" Object.keys(latestConv).length + Object.keys(latestComun).length + Object.keys(latestAv).length > 0">

				<div class="news-block col-lg-4 col-md-6 col-sm-12" v-if="Object.keys(latestConv).length != 0">
					<div class="inner-box wow fadeInLeft" data-wow-delay="0ms" data-wow-duration="1500ms">
						<div class="image">
							<img :src="url_api + '/Convocatorias/' + latestConv.con_foto_portada" alt="" class="imagen"/>
							<div class="overlay-box">
								<a href="@/assets/pol/images/resource/news-1.jpg" data-fancybox="news" data-caption="" class="plus flaticon-plus"></a>
							</div>
						</div>
						<div class="lower-content">
							<ul class="post-meta">
								<li><span class="fa fa-calendar"></span>{{ dmy(latestConv.con_fecha_inicio) }}</li>
								<!-- <li><span class="fa fa-br"></span>
									<router-link
                      :to=" '/convocatorias/' + latestConv.tipo_conv_comun.idtipo_conv_comun ">
                        {{ latestConv.tipo_conv_comun.tipo_conv_comun_titulo }}
                    </router-link></li> -->
							</ul>
							<h5><router-link
                    :to="'/detalleConvocatoria/' + latestConv.idconvocatorias"
                    >{{ latestConv.con_titulo }}</router-link
                  ></h5>
							
							<router-link
                  :to="'/detalleConvocatoria/' + latestConv.idconvocatorias"
                  class="theme-btn btn-style-two"
                  >Leer mas</router-link
                >
						</div>
					</div>
				</div>
				
				<!-- News Block -->
				<div class="news-block col-lg-4 col-md-6 col-sm-12" v-if="Object.keys(latestComun).length != 0">
					<div class="inner-box wow fadeInLeft" data-wow-delay="300ms" data-wow-duration="1500ms">
						<div class="image">
							<img :src="
                      url_api + '/Convocatorias/' + latestComun.con_foto_portada
                    " alt="" class="imagen"/>
							<div class="overlay-box">
								<a href="@/assets/pol/images/resource/news-2.jpg" data-fancybox="news" data-caption="" class="plus flaticon-plus"></a>
							</div>
						</div>
						<div class="lower-content">
							<ul class="post-meta">
								<li><span class="fa fa-calendar"></span> {{ dmy(latestComun.con_fecha_inicio) }}</li>
								<!-- <li><span class="fa fa-user"></span>Admin</li> -->
							</ul>
							<h5><router-link
                    :to="'/detalleConvocatoria/' + latestComun.idconvocatorias"
                  >
                    {{ latestComun.con_titulo }}
                  </router-link></h5>
							<router-link
                  :to="'/detalleConvocatoria/' + latestComun.idconvocatorias"
                  class="theme-btn btn-style-two"
                  >Leer mas</router-link
                >
						</div>
					</div>
				</div>
				
				<!-- News Block -->
				<div class="news-block col-lg-4 col-md-6 col-sm-12" v-if="Object.keys(latestAv).length != 0">
					<div class="inner-box wow fadeInLeft" data-wow-delay="600ms" data-wow-duration="1500ms">
						<div class="image">
							<img :src="
                      url_api + '/Convocatorias/' + latestAv.con_foto_portada
                    " alt="" />
							<div class="overlay-box">
								<a href="@/assets/pol/images/resource/news-3.jpg" data-fancybox="news" data-caption="" class="plus flaticon-plus"></a>
							</div>
						</div>
						<div class="lower-content">
							<ul class="post-meta">
								<li><span class="fa fa-calendar"></span>{{ dmy(latestAv.con_fecha_inicio) }}</li>
								<!-- <li><span class="fa fa-user"></span>Admin</li> -->
							</ul>
							<h5><router-link
                    :to="'/detalleConvocatoria/' + latestAv.idconvocatorias"
                    >{{ latestAv.con_titulo }}</router-link
                  ></h5>
							<router-link
                  :to="'/detalleConvocatoria/' + latestAv.idconvocatorias"
                  class="theme-btn btn-style-two"
                  >Leer mas</router-link
                >
						</div>
					</div>
				</div>
				
			</div>
		</div>
	</section>

	<section class="subscribe-section">
		<div class="container">
					<iframe
            :src="Institucion.institucion_api_google_map"
            width="100%"
            height="100%"
            frameborder="0"
          ></iframe>
		</div>
	</section>

    
  
   <FooterCustom />
  </template>
  
  <style scoped>


/* @import '../assets/pol/css/main.css'; */



  .imagen {
    width: 368px; 
    height: 264px;
    object-fit: cover; 
}

.service1 {
    background-image: url("../assets/pol/images/background/1.jpg");
  }
.icon1 {
    background-image: url("../assets/pol/images/icons/icon-1.png");
  }

  .icon2 {
    background-image: url("../assets/pol/images/icons/icon-2.png");
  }



  
  
  .left-aligned {
    text-align: left;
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
  import FooterCustom from '../components/FooterCustom.vue'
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
      VuePdfEmbed,
  
      Carousel,
      Slide,
  
       FooterCustom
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
  