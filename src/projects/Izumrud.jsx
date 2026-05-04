import React from 'react';
import { School, Bus, ShoppingBag, MapPin, Home } from 'lucide-react';

import mainHero from '../components/imgIzumrud/Home.png';
import Home2 from '../components/imgIzumrud/Home2.png';
import Home3 from '../components/imgIzumrud/Home3.png'; 
import Pg1 from '../components/imgIzumrud/Pg1.png'; 
import Pg2 from '../components/imgIzumrud/Pg2.png'; 

import dom from '../components/imgIzumrud/dom.png'; 
import dom1 from '../components/imgIzumrud/dom1.png'; 
import dom2 from '../components/imgIzumrud/dom2.png'; 
import dom3 from '../components/imgIzumrud/dom3.png'; 
import dom4 from '../components/imgIzumrud/dom4.png'; 
import dom5 from '../components/imgIzumrud/dom5.png';
import dom6 from '../components/imgIzumrud/dom6.png';
import dom7 from '../components/imgIzumrud/dom7.png';
import map from '../components/img/map.png';

import iz from '../components/imgIzumrud/iz.png';

import { Check } from 'lucide-react';


import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react'; 

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const EmeraldVillage = () => {
  return (
    <div className="font-sans text-[#333] bg-white">
      
      <section className="relative w-full h-[600px] overflow-hidden">
        <img 
          src={mainHero}
          alt="Изумрудный Village" 
          className="w-full h-full object-cover"
        />
        
        <div className="absolute inset-0 bg-black/10 flex flex-col justify-end pb-16 px-4 md:px-20">
          <div className="max-w-7xl mx-auto w-full">
            <p className="text-white text-lg md:text-xl font-light mb-2 tracking-wide">
              Коттеджный посёлок бизнес-класса
            </p>
            <h1 className="text-5xl md:text-8xl font-black uppercase leading-none flex flex-wrap gap-x-6">
              <span className="text-[#E69B51]">Изумрудный</span>
              <span className="text-white">Village</span>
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
                  src={Home2} 
                  alt="Дом вид 1" 
                  className="w-full h-[400px] object-cover shadow-xl"
                />
              </div>
              <div className="w-1/2">
                <img 
                  src={Home3}
                  alt="Дом вид 2" 
                  className="w-full h-[450px] object-cover shadow-xl"
                />
              </div>
            </div>
          </div>

          <div>
            <p className="text-lg leading-relaxed mb-12">
              <span className="text-[#E69B51] font-bold">ИЗУМРУДНЫЙ VILLAGE</span> — это коттеджный посёлок категории Бизнес. Обособленная охраняемая территория на 40 частных домовладений и 25 таунхаусов в 25 минутах от центра Казани.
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
  
  <section className="max-w-7xl mx-auto pt-10 px-4 md:px-20">
    <div className="flex items-center gap-4 mb-8">
      <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-widest">
        ПЛАН <span className="text-[#E69B51] font-light">ПОСЁЛКА</span>
      </h2>
      <div className="flex-grow h-px bg-[#F5E1D2]"></div>
    </div>
    
    <div className="w-full rounded-sm overflow-hidden shadow-sm">
      <img 
        src={Pg1}
        alt="План посёлка" 
        className="w-full h-auto object-cover"
      />
    </div>
  </section>

  <section className="max-w-7xl mx-auto py-16 px-4 md:px-20">
    <div className="mb-12">
      <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight mb-8">
        ТРАНСПОРТНАЯ <span className="text-[#E69B51] font-light">ДОСТУПНОСТЬ</span>
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-sm md:text-base leading-relaxed text-gray-700">
        <p>
          <span className="text-[#E69B51] font-bold uppercase">ИЗУМРУДНЫЙ VILLAGE</span> расположен в Приволжском районе Казани, по соседству с жилым комплексом Изумрудный. Рядом с поселком есть все для комфортной жизни.
        </p>
        <p>
          Хорошая транспортная и пешеходная доступность, социальная и инженерная инфраструктура: детские сады, школы, административные учреждения.
        </p>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-16">
      <div className="relative pb-4">
        <div className="text-7xl font-bold text-[#E69B51] mb-2">3 мин</div>
        <div className="w-full h-px bg-[#F5E1D2] mb-4"></div>
        <p className="text-lg font-medium">до автобусной остановки</p>
      </div>
      <div className="relative pb-4">
        <div className="text-7xl font-bold text-[#E69B51] mb-2">5 мин</div>
        <div className="w-full h-px bg-[#F5E1D2] mb-4"></div>
        <p className="text-lg font-medium">до детского сада и школы</p>
      </div>
      <div className="relative pb-4">
        <div className="text-7xl font-bold text-[#E69B51] mb-2">8 мин</div>
        <div className="w-full h-px bg-[#F5E1D2] mb-4"></div>
        <p className="text-lg font-medium">до лесопарка Дубрава</p>
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
      {[
        { id: 1, name: 'ТЦ Южный', time: '26 минут' },
        { id: 2, name: 'ТЦ Мега', time: '28 минут' },
        { id: 3, name: 'ТЦ Кольцо', time: '32 минуты' },
        { id: 4, name: 'ТЦ Парк Хаус', time: '45 минут' },
      ].map((item) => (
        <div key={item.id} className="border border-gray-100 p-4 rounded-sm shadow-sm flex items-center gap-4 bg-white hover:shadow-md transition-shadow">
          <div className="w-8 h-8 rounded-full bg-[#E69B51] text-white flex items-center justify-center text-xs font-bold shrink-0">
            {item.id}
          </div>
          <div>
            <div className="text-sm font-bold text-gray-800">{item.name}</div>
            <div className="text-[12px] text-gray-400 flex items-center gap-1">
              <span className="opacity-50">🚗</span> {item.time}
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>

  <section className="max-w-7xl mx-auto pb-20 px-4 md:px-20">
    <div className="relative w-full rounded-sm overflow-hidden shadow-lg border border-gray-100">
      <img 
        src={Pg2} 
        alt="Карта расположения" 
        className="w-full h-auto object-cover"
      />
      
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <button className="bg-white text-black border border-gray-200 px-10 py-3 text-xs font-bold uppercase tracking-widest shadow-xl hover:bg-gray-50 transition-colors">
          Построить маршрут
        </button>
      </div>
    </div>
  </section>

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
                src={dom} 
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

  <section className="max-w-7xl mx-auto py-10 px-4 md:px-16">
    <div className="flex justify-between items-center mb-10">
      <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tighter">
        ПОПУЛЯРНЫЕ <span className="font-light italic">ПРОЕКТЫ</span>
      </h2>
      <div className="flex gap-2">
        <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-[#E69B51] transition-colors">
          <ChevronLeft size={20} />
        </button>
        <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-[#E69B51] transition-colors">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>

   <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
  {[
    { title: 'Таунхаус 130 кв.м.', sub: 'Визуализация', img: dom1 },
    { title: 'Проект WIN10', sub: 'Визуализация', img: dom2 },
    { title: 'Проект WIN16', sub: 'Визуализация', img: dom3 },
  ].map((proj, i) => (
    <div key={i} className="group cursor-pointer">
      <div className="overflow-hidden mb-4 rounded-sm">
        <img 
          src={proj.img} 
          alt={proj.title} 
          className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-500" 
        />
      </div>
      <h4 className="font-bold text-sm uppercase mb-1">{proj.title}</h4>
      <p className="text-gray-400 text-xs italic">{proj.sub}</p>
    </div>
  ))}
</div>
  </section>

  <section className="max-w-7xl mx-auto py-20 px-4 md:px-16">
    <h2 className="text-2xl md:text-3xl font-bold uppercase mb-12">
      В НАСТОЯЩЕЕ ВРЕМЯ <span className="text-[#E69B51]">ДЛЯ ПОКУПКИ</span> ДОСТУПНЫ:
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
      <div>
        <img src={dom4} alt="" className="w-full h-[350px] object-cover mb-6 rounded-sm" />
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h4 className="font-bold text-sm uppercase">Частный дом на участке</h4>
            <p className="text-sm">Цена от <span className="font-bold">15 500 000 ₽</span></p>
          </div>
          <button className="bg-[#8B6E4E] text-white px-8 py-3 text-[10px] font-bold uppercase tracking-wider rounded-sm cursor-not-allowed opacity-90">
            Продажи прекращены
          </button>
        </div>
      </div>

      <div>
        <img src={dom5} alt="" className="w-full h-[350px] object-cover mb-6 rounded-sm" />
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h4 className="font-bold text-sm uppercase">Таунхаус второй очереди</h4>
            <p className="text-sm">Цена от <span className="font-bold">12 500 000 ₽</span></p>
          </div>
          <button className="bg-[#F2A359] text-white px-8 py-3 text-[10px] font-bold uppercase tracking-wider rounded-sm hover:bg-[#e09248] transition-colors shadow-lg shadow-orange-200">
            Узнать подробнее
          </button>
        </div>
      </div>
    </div>
  </section>

  <style dangerouslySetInnerHTML={{ __html: `
    .swiper-pagination-bullet { width: 12px; height: 4px; border-radius: 2px; }
  `}} />
</div>

<div className="bg-white font-sans text-[#333]">
  
  <section className="max-w-7xl mx-auto py-16 px-4 md:px-20">
    <div className="flex flex-col lg:flex-row gap-16">
      
      <div className="flex-1">
        <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight mb-8">
          ПЛАНИРОВКИ <span className="text-[#E69B51] font-light">ТАУНХАУСОВ</span>
        </h2>
        
        <div className="space-y-6 text-sm md:text-base mb-10">
          <p>
            Таунхаусы в коттеджном поселке <span className="font-semibold">Изумрудный Village</span> представлены в двух вариантах планировки.
          </p>
          <p>
            В настоящий момент для продажи доступны площадью в 150 м2.
          </p>
        </div>

        <h4 className="font-black uppercase text-sm tracking-wider mb-6">Каждый таунхаус включает в себя:</h4>
        
        <ul className="space-y-4 mb-10">
          {[
            'Гостиная',
            '2 спальных комнаты',
            '3 ванные комнаты',
            '1 комната свободной планировки',
            'Детская комната'
          ].map((item, idx) => (
            <li key={idx} className="flex items-center gap-3 text-sm font-medium">
              <Check size={18} className="text-[#E69B51]" />
              {item}
            </li>
          ))}
        </ul>

        <div className="flex gap-4">
          <button className="border border-[#E69B51] px-8 py-4 text-center min-w-[160px] hover:bg-orange-50 transition-colors">
            <span className="block text-[10px] font-bold uppercase">Первый этаж</span>
            <span className="block text-xs text-gray-400">75 м2</span>
          </button>
          <button className="bg-[#F2A359] text-white px-8 py-4 text-center min-w-[160px] shadow-lg shadow-orange-100">
            <span className="block text-[10px] font-bold uppercase">Второй этаж</span>
            <span className="block text-xs opacity-80">75 м2</span>
          </button>
        </div>
      </div>

      <div className="flex-1 flex justify-center items-center">
        <div className="relative w-full max-w-md">
          <img 
            src={iz} 
            alt="Планировка" 
            className="w-[300px] h-auto object-contain"
          />
        </div>
      </div>
    </div>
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