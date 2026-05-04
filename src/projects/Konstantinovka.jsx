import React from 'react';

import { School, Bus, ShoppingBag, MapPin } from 'lucide-react';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import kop1 from '../components/imgs/kop11.png';
import kop2 from '../components/imgs/kop22.png';
import homes from '../components/imgs/domes2.png';
import dom from '../components/imgIzumrud/dom.png';
import dom6 from '../components/imgIzumrud/dom4.png';
import dom7 from '../components/imgIzumrud/dom6.png';
import map from '../components/img/map.png';
import doms from '../components/imgs/domes.png';
import ht from '../components/imgs/ht.png';



const EmeraldVillage = () => {
  return (
    <div className="font-sans text-[#333] bg-white">
      
      <section className="relative w-full h-[600px] overflow-hidden">
        <img 
          src={doms}
          alt="Изумрудный Village" 
          className="w-full h-full object-cover"
        />
        
        <div className="absolute inset-0 bg-black/10 flex flex-col justify-end pb-16 px-4 md:px-20">
          <div className="max-w-7xl mx-auto w-full">
            <p className="text-white text-lg md:text-xl font-light mb-2 tracking-wide">
              Построенные “код ключ” дома
            </p>
            <h1 className="text-5xl md:text-8xl font-black uppercase leading-none flex flex-wrap gap-x-6">
              <span className="text-[#E69B51]">Константиновка</span>
              
            </h1>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto py-20 px-4 md:px-20">
        
        <div className="flex items-center gap-4 mb-16">
          <div className="w-4 h-4 rounded-full border-2 border-[#E69B51]"></div>
          <h2 className="text-[#E69B51] text-3xl font-bold uppercase tracking-widest">
            О проекте
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          <div className="relative">
            <div className="absolute top-[-20px] left-[-20px] w-full h-full border border-[#E69B51]/30 -z-10"></div>
            
            <div className="flex gap-4">
              <div className="w-1/2 pt-10">
                <img 
                  src={kop1} 
                  alt="Дом вид 1" 
                  className="w-full h-[400px] object-cover shadow-xl"
                />
              </div>
              <div className="w-1/2">
                <img 
                  src={kop2}
                  alt="Дом вид 2" 
                  className="w-full h-[450px] object-cover shadow-xl"
                />
              </div>
            </div>
          </div>

          <div>
            <p className="text-lg leading-relaxed mb-12">
              Константиновка - это проектное строительство частных домов на территории поселка 
Константиновка (г. Казань)
            </p>

            <div className="space-y-8">
              
              <div className="flex items-center gap-6">
                <div className="text-gray-400">
                  <School size={32} strokeWidth={1.5} />
                </div>
                <p className="text-sm font-semibold uppercase tracking-tight leading-snug">
                  Рядом есть детские сады <br /> и школы
                </p>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-gray-400">
                  <Bus size={32} strokeWidth={1.5} />
                </div>
                <p className="text-sm font-semibold uppercase tracking-tight leading-snug">
                  Доступность общественного <br /> транспорта
                </p>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-gray-400">
                  <ShoppingBag size={32} strokeWidth={1.5} />
                </div>
                <p className="text-sm font-semibold uppercase tracking-tight leading-snug">
                  Большое количество <br /> магазинов и ТЦ
                </p>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-gray-400">
                  <MapPin size={32} strokeWidth={1.5} />
                </div>
                <p className="text-sm font-semibold uppercase tracking-tight leading-snug">
                  Развитая внутренняя инфраструктура - <br /> есть всё на территории клуба
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

<div className="bg-white font-sans text-[#333]">
  






</div>

<div className="bg-white font-sans text-[#333]">
  
  <section className="max-w-7xl mx-auto pt-10 pb-20 px-4">
    <div className="flex items-center gap-4 mb-8 md:px-16">
      <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-widest">
        ГАЛЕРЕЯ <span className="text-[#E69B51] font-light">ПОСТРОЕННЫХ ДОМОВ</span>
      </h2>
    </div>

    <div className="relative group">
      <Swiper
        modules={[Pagination, Navigation]}
        spaceBetween={20}
        slidesPerView={1.2}
        centeredSlides={true}
        loop={true}
        pagination={{
          clickable: true,
          bulletClass: 'swiper-pagination-bullet !bg-gray-300 !opacity-100',
          bulletActiveClass: '!bg-[#E69B51] !w-8 !rounded-full transition-all duration-300',
        }}
        breakpoints={{
          768: { slidesPerView: 1.5, spaceBetween: 30 },
          1024: { slidesPerView: 1.8, spaceBetween: 40 },
        }}
        className="pb-16"
      >
        {[1, 2, 3, 4].map((item) => (
          <SwiperSlide key={item}>
            <div className="relative h-[300px] md:h-[500px] w-full overflow-hidden rounded-sm shadow-lg">
              <img 
                src={homes} 
                className="w-full h-full object-cover" 
                alt="Построенный дом"
              />
              <div className="absolute bottom-6 left-6 bg-white p-6 shadow-xl max-w-[280px]">
                <h4 className="font-bold text-lg uppercase mb-1">Проект WIN20</h4>
                <p className="text-gray-400 text-sm">дом сдан в 2021 году</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  </section>


  <style dangerouslySetInnerHTML={{ __html: `
    .swiper-pagination-bullet { width: 12px; height: 4px; border-radius: 2px; }
  `}} />
</div>


<section className="max-w-7xl mx-auto py-20 px-4 md:px-20">
    <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight mb-12">
      ДРУГИЕ <span className="text-[#E69B51] font-light">ПРОЕКТЫ</span>
    </h2>
<div className="relative group w-full aspect-video overflow-hidden rounded-xl shadow-2xl">
  <video 
    className="w-full h-full object-cover"
    poster={ht}
    muted
    loop
    playsInline
  >
    <source src="https://assets.mixkit.co/videos/preview/mixkit-modern-luxury-house-night-scene-4434-large.mp4" type="video/mp4" />
    Ваш браузер не поддерживает видео.
  </video>

  <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors duration-300">
    <button 
      className="w-20 h-20 md:w-28 md:h-28 flex items-center justify-center rounded-full bg-[#E69B51] text-white shadow-lg transform transition-transform duration-300 group-hover:scale-110 hover:bg-[#d48a43]"
      aria-label="Запустить видео"
    >
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        fill="none" 
        viewBox="0 0 24 24" 
        strokeWidth="1.5" 
        stroke="currentColor" 
        className="w-10 h-10 md:w-14 md:h-14 ml-1"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347c-.75.412-1.667-.13-1.667-.986V5.653Z" />
      </svg>
    </button>
  </div>
</div>

  </section>



<div className="bg-white font-sans text-[#333]">
  
  <section className="max-w-7xl mx-auto py-16 px-4 md:px-20">
  </section>

  <section className="relative w-full h-[450px] flex items-center justify-center overflow-hidden">
    <div 
      className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 hover:scale-105"
      style={{ backgroundImage: `url(${dom})` }}
    >
      <div className="absolute inset-0 bg-black/60"></div>
    </div>

    <div className="relative z-10 text-center px-4 max-w-4xl">
      <h2 className="text-2xl md:text-4xl font-bold text-white uppercase leading-tight mb-4 tracking-wide">
        Спешите забронировать дом <br /> 
        в коттеджном поселке <span className="text-[#E69B51]">Изумрудный Village</span>
      </h2>
      
      <div className="w-48 h-px bg-gray-500 mx-auto mb-6"></div>
      
      <p className="text-white text-lg mb-10">
        Количество свободных участков: <span className="text-[#E69B51] font-bold">12</span>
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button className="bg-[#F2A359] text-white px-10 py-4 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[#e09248] transition-all active:scale-95">
          Связаться с менеджером
        </button>
        <button className="bg-white/20 backdrop-blur-md text-white border border-white/30 px-10 py-4 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white/30 transition-all active:scale-95">
          Оставить заявку
        </button>
      </div>
    </div>
  </section>

  <section className="max-w-7xl mx-auto py-20 px-4 md:px-20">
    <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight mb-12">
      ДРУГИЕ <span className="text-[#E69B51] font-light">ПРОЕКТЫ</span>
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      <div className="group cursor-pointer">
        <div className="overflow-hidden mb-6 rounded-sm">
          <img 
            src={dom6}
            alt="IQ Club" 
            className="w-full h-[350px] object-cover group-hover:scale-105 transition-transform duration-500" 
          />
        </div>
        <h4 className="font-black text-xl uppercase mb-2 tracking-tighter text-[#1A1A1A]">IQ Club</h4>
        <div className="flex items-center gap-2 text-[#E69B51]">
          <span className="text-sm">📍</span>
          <p className="text-[11px] font-medium uppercase text-gray-400">
            Начало строительства <span className="text-[#E69B51]/70">— I квартал 2024 года</span>
          </p>
        </div>
      </div>

      <div className="group cursor-pointer">
        <div className="overflow-hidden mb-6 rounded-sm">
          <img 
            src={dom7} 
            alt="Дома в Зимней Горке" 
            className="w-full h-[350px] object-cover group-hover:scale-105 transition-transform duration-500" 
          />
        </div>
        <h4 className="font-black text-xl uppercase mb-2 tracking-tighter text-[#1A1A1A]">Дома в Зимней Горке</h4>
        <div className="flex items-center gap-2">
          <span className="text-sm text-[#E69B51]">📍</span>
          <p className="text-[11px] font-medium uppercase text-gray-400">
            10 минут от Казанского аэропорта. <span className="text-[#E69B51]/70">Все дома сданы</span>
          </p>
        </div>
      </div>
    </div>
  </section>

</div>

<div className="max-w-[1200px] mx-auto py-16 px-4">
  <div className="flex items-center gap-4 mb-10"><h2 className="text-3xl font-light uppercase tracking-widest text-[#333] whitespace-nowrap"><span className="text-[#D4A373]">Офис</span> продаж</h2><div className="w-full h-[1px] bg-[#F5E1D2]"></div></div>
  <div className="relative w-full h-[500px] bg-cover bg-center bg-no-repeat flex items-center" style={{ backgroundImage: `url(${map})` }}>
    <div className="ml-12 bg-white p-12 shadow-xl max-w-[450px] relative z-10">
      <h3 className="text-2xl font-bold mb-2 text-[#333]">Центральный офис</h3>
      <p className="text-gray-500 mb-10 text-sm leading-relaxed">Вы можете обратиться к нашим менеджерам по любому вопросу</p>
      <div className="space-y-6 mb-10">
        <div className="flex items-center gap-4 text-[#333]"><div className="w-6 h-6 flex items-center justify-center border border-[#D4A373] rounded-full text-[#D4A373] text-[10px]">📍</div><p className="text-sm font-medium uppercase tracking-tight">г.Казань, ул.Яркая 31 Б</p></div>
        <div className="flex items-center gap-4 text-[#333]"><div className="w-6 h-6 flex items-center justify-center border border-[#D4A373] rounded-full text-[#D4A373] text-[10px]">🕒</div><p className="text-sm font-medium uppercase tracking-tight">Пн-Сб: с 9:00 до 18:00</p></div>
        <div className="flex items-center gap-4 text-[#333]"><div className="w-6 h-6 flex items-center justify-center border border-[#D4A373] rounded-full text-[#D4A373] text-[10px]">📞</div><p className="text-sm font-bold">+7 (962) 555-25-25</p></div>
      </div>
      <button className="w-full bg-[#F2A359] text-white py-4 text-xs font-bold uppercase tracking-widest hover:bg-[#e09248] transition-colors">Проложить маршрут</button>
    </div>
    <div className="absolute top-[45%] right-[25%] flex flex-col items-center">
      <div className="bg-[#FF3B30] p-3 rounded-2xl shadow-lg relative"><div className="w-6 h-6 bg-white flex items-center justify-center rounded-md"><span className="text-xs">💼</span></div><div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-[#FF3B30]"></div></div>
      <div className="mt-2 bg-white px-3 py-1 rounded shadow-md border border-gray-100 flex items-center gap-2"><span className="font-bold text-[11px]">Win Dom</span><span className="text-[10px] text-gray-400">★ 3,5</span></div>
    </div>
  </div>
</div>
    </div>
  );
};

export default EmeraldVillage;