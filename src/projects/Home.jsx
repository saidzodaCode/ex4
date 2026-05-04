import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, FreeMode } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/free-mode';

import home1 from '../components/img/home1.png'; 
import aboutImg2 from '../components/img/home2.png';
import ночь from '../components/img/ночь.png';
import mainImg2 from '../components/img/re.png';

import dom1 from '../components/img/dom1.png';
import dom2 from '../components/img/dom2.png';
import dom3 from '../components/img/dom3.png';
import dom4 from '../components/img/dom4.png';

import ob1 from '../components/img/ob1.png';
import ob2 from '../components/img/ob2.png';
import ob3 from '../components/img/ob3.png';
import ob4 from '../components/img/ob4.png';

import t1 from '../components/img/t1.png';
import t2 from '../components/img/t2.png';
import t3 from '../components/img/t3.png';
import t4 from '../components/img/t4.png';
import t5 from '../components/img/t5.png';

import map from '../components/img/map.png';

import team1 from '../components/img/coms1.png';
import team2 from '../components/img/coms2.png';
import team3 from '../components/img/coms3.png';
import team4 from '../components/img/coms4.png';
import smiBg from '../components/img/coms5.png';
import bizonlinelogo from '../components/img/coms5.png';

import { 
  IconButton,
  Dialog,
  DialogContent,
  TextField,
  Button
} from '@mui/material';

import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

const HeroSection = () => {

  const [activeTab, setActiveTab] = useState("Все дома");

  const [openDialog, setOpenDialog] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    question: ""
  });

  const handleSubmit = () => {
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setOpenDialog(false);
      setForm({ name: "", phone: "", question: "" });
    }, 2000);
  };

  const projectsData = [
    { id: 1, title: "Изумрудный Village", location: "8 минут от метро Дубравная", status: "Дома сдаются", category: "1-этажные", image: dom1 },
    { id: 2, title: "IQ CLUB", location: "Начало строительства", status: "1 квартал 2024 года", category: "Таунхаусы", image: dom2 },
    { id: 3, title: "Дома в Зимней Горке", location: "10 минут от Казанского аэропорта", status: "Все дома сданы", category: "2-этажные", image: dom3 },
    { id: 4, title: "Усады Village", location: "Посёлок в черте города", status: "Все дома сданы", category: "1-этажные", image: dom4 },
  ];

  const categories = ["Все дома", "1-этажные", "2-этажные", "Таунхаусы"];
  const filteredProjects = activeTab === "Все дома" ? projectsData : projectsData.filter(item => item.category === activeTab);

  const mortgagePrograms = [
    { title: "ИПОТЕЧНЫЕ КРЕДИТЫ", desc: "Бесплатно подберем базовую ипотечную программу", rate: "13,7%", deposit: "10%", img: ob1 },
    { title: "СЕМЕЙНАЯ ИПОТЕКА", desc: "Используем материнский капитал в качестве первоначального взноса", rate: "4%", deposit: "15%", img: ob3 },
    { title: "IT СПЕЦИАЛИСТАМ", desc: "В рамках данной программы сотрудники IT-компаний могут построить дом", rate: "4%", deposit: "15%", img: ob2 },
    { title: "ГОСПОДДЕРЖКА 2023", desc: "Используем материнский капитал в качестве первоначального взноса", rate: "6%", deposit: "15%", img: ob4 },
  ];

  const team = [
    { id: 1, name: "Игорь Захаров", post: "Руководитель проекта", img: team1 },
    { id: 2, name: "Луиза Назипова", post: "Главный архитектор", img: team2 },
    { id: 3, name: "Мухарямов Расул", post: "Заместитель руководителя проекта", img: team3 },
    { id: 4, name: "Ваганов Дмитрий", post: "Заместитель руководителя проекта", img: team4 },
  ];

  return (
    <div className="w-full overflow-hidden">

      <section className="relative min-h-screen w-full flex items-center bg-cover bg-center bg-no-repeat px-6 md:px-16" style={{ backgroundImage: `url(${home1})` }}>
        <div className="absolute inset-0 bg-black/40 z-0"></div>
        <div className="relative z-10 max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center mx-auto">
          <div className="text-white">
            <h4 className="text-lg md:text-xl font-light tracking-[0.2em] mb-2 uppercase">Строительная компания</h4>
            <h1 className="text-7xl md:text-9xl font-black text-[#EFA359] leading-none mb-8 tracking-tighter">WIN</h1>
            <p className="text-lg md:text-xl max-w-md mb-10 font-light leading-relaxed">Мы строим дома, коттеджные поселки и таунхаусы в Казани</p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-[#EFA359] px-8 py-4 text-white">Подробнее</button>

              <button
                onClick={() => setOpenDialog(true)}
                className="border border-white/50 bg-white/5 text-white px-8 py-4"
              >
                Задать вопрос
              </button>
            </div>
          </div>
        </div>
      </section>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogContent className="w-[400px]">
          {!sent ? (
            <div className="flex flex-col gap-4">
              <h2 className="text-xl font-bold">Задать вопрос</h2>

              <TextField
                label="Имя"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />

              <TextField
                label="Телефон"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />

              <TextField
                label="Ваш вопрос"
                multiline
                rows={3}
                value={form.question}
                onChange={(e) => setForm({ ...form, question: e.target.value })}
              />

              <Button variant="contained" onClick={handleSubmit}>
                Отправить
              </Button>
            </div>
          ) : (
            <div className="flex flex-col items-center py-10 gap-4">
              <div className="text-4xl text-green-500">✓</div>
              <p>Запрос отправлен</p>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <div className="w-full overflow-hidden">
      

      <div className="bg-white py-20 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            <div className="flex flex-col">
              <span className="text-6xl md:text-7xl font-bold text-[#EFA359] mb-4">10</span>
              <div className="h-[1px] w-full bg-gray-200 mb-4"></div>
              <p className="text-gray-600 text-sm md:text-base leading-snug">Лет успешного опыта продаж загородной недвижимости</p>
            </div>
            <div className="flex flex-col">
              <span className="text-6xl md:text-7xl font-bold text-[#EFA359] mb-4">1051</span>
              <div className="h-[1px] w-full bg-gray-200 mb-4"></div>
              <p className="text-gray-600 text-sm md:text-base leading-snug">Га - площадь наших комфортных поселков европейского класса</p>
            </div>
            <div className="flex flex-col">
              <span className="text-6xl md:text-7xl font-bold text-[#EFA359] mb-4">5063</span>
              <div className="h-[1px] w-full bg-gray-200 mb-4"></div>
              <p className="text-gray-600 text-sm md:text-base leading-snug">Счастливых владельцев загородных домов</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-wider mb-8"><span className="text-[#EFA359]">О</span> КОМПАНИИ</h2>
              <div className="space-y-6 text-gray-700 text-lg leading-relaxed font-light">
                <p className="m-0">Компания <span className="text-[#EFA359] font-normal">Win Dom</span> основана в 2012 году.</p>
                <p className="m-0">Основным направлением девелопера является строительство загородных домов и таунхаусов "под ключ".</p>
                <p className="m-0">Более 11 лет Win Dom работает на строительном рынке недвижимости Казани и Республики Татарстан и как подрядная организация и, как самостоятельный застройщик.</p>
              </div>
              <div className="flex gap-4 mt-10">
                {['yt', 'vk', 'in', 'tg'].map(social => (
                  <div key={social} className="w-10 h-10 border border-gray-300 flex items-center justify-center grayscale hover:grayscale-0 transition-all cursor-pointer">
                    <span className="text-[10px] font-bold uppercase">{social}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 relative">
              <div className="absolute -top-4 -right-4 w-full h-full border border-[#EFA359]/30 z-0"></div>
              <div className="relative z-10 overflow-hidden shadow-xl">
                <img src={aboutImg2} alt="About" className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700" />
              </div>
            </div> 
          </div>
        </div>
      </div>

      <div className="bg-white py-16 px-4 md:px-8 max-w-7xl mx-auto font-sans">
        <div className="relative mb-12 flex items-center">
          <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-wider whitespace-nowrap">
            УНИКАЛЬНАЯ <span className="text-[#EFA359] font-light">АРХИТЕКТУРА</span>
          </h2>
          <div className="ml-8 h-[1px] w-full bg-gray-200"></div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-20">
          <div className="lg:col-span-8 relative">
            <div className="absolute -top-4 -left-4 w-full h-full border border-[#EFA359]/20 z-0"></div>
            <div className="relative z-10 overflow-hidden shadow-lg">
              <img src={ночь} alt="Architecture" className="w-full h-auto object-cover transition-transform duration-1000 hover:scale-105" />
              <div className="absolute inset-y-0 left-1/2 w-[2px] bg-white/70 z-20 shadow-[0_0_15px_rgba(0,0,0,0.3)]">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center">
                  <span className="text-gray-400 text-xs">↔</span>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-4 lg:pt-10">
            <div className="space-y-6 text-gray-700 text-lg leading-relaxed font-light">
              <p className="m-0">Мы не строим однотипных коробочных решений: дома из желтого или красного кирпича.</p>
              <p className="m-0">Мы создаём <span className="text-[#EFA359] border-b border-[#EFA359]/20">уникальные</span>, ни на что не похожие, <span className="text-[#EFA359] font-normal"> запоминающиеся проекты</span>.</p>
            </div>
          </div>
        </div>
        <div className="relative">
          <Swiper
            modules={[Pagination, Autoplay, FreeMode]}
            spaceBetween={25}
            slidesPerView={1.2}
            grabCursor={true}
            freeMode={true}
            loop={true}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            pagination={{ clickable: true, bulletActiveClass: '!bg-[#EFA359] !opacity-100', bulletClass: 'swiper-pagination-bullet !bg-gray-300 !w-10 !h-1 !rounded-none transition-all duration-300' }}
            breakpoints={{ 640: { slidesPerView: 2, freeMode: false }, 1024: { slidesPerView: 3, freeMode: false } }}
            className="pb-16"
          >
            {[1, 2, 3, 4].map((i) => (
              <SwiperSlide key={i}>
                <div className="overflow-hidden bg-gray-100 aspect-[16/10] shadow-sm">
                  <img src={mainImg2} alt={`Project ${i}`} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div className="w-1/4 h-[1px] bg-gray-200"></div>
      </div>

      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto font-sans bg-white">
        <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-wider mb-10">НАШИ <span className="text-[#EFA359]">ПРОЕКТЫ</span></h2>
        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveTab(cat)} className={`px-6 py-2 text-sm transition-all border ${activeTab === cat ? "bg-[#EFA359] text-white border-[#EFA359]" : "bg-white text-gray-600 border-gray-200 hover:border-[#EFA359]"}`}>{cat}</button>
          ))}
          <button className="px-6 py-2 text-sm border border-gray-800 flex items-center gap-2 hover:bg-gray-50">На карте <span className="text-xs">🗺️</span></button>
        </div>
        <div className="flex items-center gap-2 mb-8 border-b border-gray-100 pb-4">
          <h3 className="text-xl font-medium">Коттеджные поселки и дома</h3>
          <span className="text-gray-400 text-xl">в Казани</span>
          <button className="text-[#EFA359] ml-1">▼</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
          {filteredProjects.map((project) => (
            <div key={project.id} className="group cursor-pointer">
              <div className="mb-4">
                <h4 className="text-2xl font-semibold mb-1">{project.title}</h4>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-[#EFA359]">📍</span>
                  <span className="text-gray-500">{project.location}.</span>
                  <span className="text-[#EFA359]">{project.status}</span>
                </div>
              </div>
              <div className="relative overflow-hidden aspect-[16/9]">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16 flex justify-center">
          <button className="px-12 py-3 border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors uppercase text-sm tracking-widest">Смотреть всё</button>
        </div>
      </section>

      <section className="relative py-20 px-6 bg-cover bg-fixed bg-center" style={{ backgroundImage: `url(${ночь})` }}>
        <div className="absolute inset-0 bg-black/60 z-0"></div>
        <div className="relative z-10 max-w-7xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-widest mb-10">СКАЧАТЬ <span className="text-[#EFA359]">КАТАЛОГ</span> НАШИХ ПРОЕКТОВ</h2>
          <form className="flex flex-col md:flex-row gap-4 justify-center max-w-4xl mx-auto">
            <input type="text" placeholder="Имя" className="flex-1 bg-transparent border border-white/30 px-6 py-4 outline-none focus:border-[#EFA359] transition-all" />
            <input type="email" placeholder="Ваш E-mail" className="flex-1 bg-transparent border border-white/30 px-6 py-4 outline-none focus:border-[#EFA359] transition-all" />
            <button className="bg-[#EFA359] hover:bg-[#d98f4a] text-white px-12 py-4 font-bold transition-all uppercase tracking-widest">Скачать</button>
          </form>
        </div>
      </section>

      <section className="py-20 px-6 md:px-16 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-wider mb-2">ПОДБЕРЁМ РЕШЕНИЯ <span className="text-[#EFA359]">ПО ИПОТЕКЕ</span> УЖЕ СЕГОДНЯ</h2>
        <p className="text-gray-500 mb-12">Выберите подходящий вариант и наши специалисты подготовят для вас актуальные предложения</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {mortgagePrograms.map((item, idx) => (
            <div key={idx} className="flex flex-col md:flex-row border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div className="flex-1 p-8">
                <h4 className="text-xl font-bold mb-4">{item.title}</h4>
                <p className="text-sm text-gray-500 mb-6 leading-relaxed">{item.desc}</p>
                <div className="flex gap-8 mb-8">
                  <div>
                    <span className="block text-gray-400 text-xs uppercase mb-1">от {item.rate}</span>
                    <span className="text-[10px] text-gray-400 uppercase">Ставка по ипотеке</span>
                  </div>
                  <div>
                    <span className="block text-gray-400 text-xs uppercase mb-1">от {item.deposit}</span>
                    <span className="text-[10px] text-gray-400 uppercase">Первоначальный взнос</span>
                  </div>
                </div>
                <button className="bg-[#EFA359] text-white px-6 py-2 text-sm uppercase font-bold hover:bg-[#d98f4a] transition-colors">Получить расчёт</button>
              </div>
              <div className="md:w-1/3 h-48 md:h-auto">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="w-full bg-white">
      <section className="max-w-7xl mx-auto py-20 px-6 md:px-16">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-4xl font-light uppercase tracking-widest">
            Наша <span className="text-[#EFA359] font-bold">Команда</span>
          </h2>
          <div className="hidden md:block">
            <svg width="60" height="20" viewBox="0 0 60 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 10H58M58 10L50 2M58 10L50 18" stroke="#EFA359" strokeWidth="2"/>
            </svg>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
          <p className="text-gray-600 leading-relaxed">
            Сотрудники WinDom - это профессионалы, сочетающие в себе энтузиазм и опыт, энергичные, творческие и увлеченные люди.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Наша команда состоит из молодых профессионалов, готовых преодолевать сложности любого уровня. Успех отдельно взятого сотрудника - это составляющая часть успеха всей компании.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member) => (
            <div key={member.id} className="flex flex-col">
              <div className="aspect-[3/4] mb-4 overflow-hidden bg-gray-100">
                <img src={member.img} alt={member.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
              </div>
              <h3 className="font-bold text-sm uppercase">{member.name}</h3>
              <p className="text-xs text-gray-500 mt-1 max-w-[150px]">{member.post}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative w-full bg-[#1a1a1a] text-white overflow-hidden min-h-[600px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img src={smiBg} className="w-full h-full object-cover opacity-40" alt="background" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-16 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-[#EFA359] text-3xl font-bold uppercase tracking-wider mb-12">СМИ о нас</h2>
              
              <div className="max-w-lg">
                <h3 className="text-2xl font-medium mb-6 leading-tight">
                  Деловая электронная газета <br /> «Бизнес Online»
                </h3>
                <blockquote className="text-gray-300 text-lg italic leading-relaxed mb-10 border-l-2 border-[#EFA359] pl-6">
                  “По-прежнему актуально предложение застройщиков "дом по цене казанской квартиры" в 20-30 км от границ Казани. Стоимость дома в границах нашего города, конечно будет дороже, но все же имеется возможность значительно улучшить жилищные условия, обменяв квартиру на дом”
                </blockquote>
                <button className="bg-[#EFA359] hover:bg-[#d98f4a] text-white px-10 py-3 font-bold transition-colors text-sm uppercase">
                  Читать статью
                </button>
              </div>
            </div>

            <div className="hidden lg:flex flex-col bg-white text-black p-1 shadow-2xl transform rotate-1 scale-105">
                <div className="border border-gray-200 p-4">
                    <div className="flex justify-between items-center border-bottom pb-2 mb-4 border-b">
                        <img src={bizonlinelogo} alt="Бизнес Online" className="h-6" />
                        <div className="flex gap-4 text-gray-400">
                             <span className="text-xs">🔍</span>
                             <span className="text-xs">👤</span>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        <div className="bg-gray-100 h-32 w-full"></div>
                        <div className="bg-gray-100 h-32 w-full"></div>
                    </div>
                    <div className="mt-4">
                        <div className="h-4 bg-gray-200 w-3/4 mb-2"></div>
                        <div className="h-4 bg-gray-200 w-full mb-2"></div>
                        <div className="h-4 bg-gray-200 w-1/2"></div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>
    </div>

<div className="w-full bg-white font-sans text-[#333]">
  <section className="max-w-[1200px] mx-auto py-16 px-4">
    <h2 className="text-3xl font-light mb-10 uppercase tracking-widest">Отзывы <span className="text-[#D4A373] font-normal">клиентов</span></h2>
    <div className="relative group">
      <button onClick={() => {const el = document.getElementById('slider'); el.scrollLeft -= 400;}} className="absolute left-[-20px] top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 hidden md:block hover:bg-[#D4A373] hover:text-white transition-all"><ArrowBackIosNewIcon fontSize="small" /></button>
      
      <div id="slider" className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        <div className="min-w-[100%] md:min-w-[48%] lg:min-w-[380px] snap-center p-10 border border-[#F5E1D2] bg-white">
          <div className="flex items-center gap-5 mb-6"><img src="https://i.pravatar.cc/100?u=1" alt="" className="w-20 h-20 rounded-full object-cover" /><div><p className="font-bold text-lg">Максим Иванов</p><p className="text-sm text-gray-400">Приобрел дом 150кв м</p></div></div>
          <p className="text-[15px] leading-[1.6] text-gray-600">Заказывал в этой компании постройку загородного дома... Сделали все качественно и как было задумано изначально.</p>
        </div>
        <div className="min-w-[100%] md:min-w-[48%] lg:min-w-[380px] snap-center p-10 border border-[#F5E1D2] bg-white">
          <div className="flex items-center gap-5 mb-6"><img src="https://i.pravatar.cc/100?u=2" alt="" className="w-20 h-20 rounded-full object-cover" /><div><p className="font-bold text-lg">Семья Петровых</p><p className="text-sm text-gray-400">Приобрели двухэтажный дом 300кв м</p></div></div>
          <p className="text-[15px] leading-[1.6] text-gray-600">Мы в восторге от нашего нового дома! Выбирали вместе с родителями - папа особенно оценил изоляцию стен.</p>
        </div>
        <div className="min-w-[100%] md:min-w-[48%] lg:min-w-[380px] snap-center p-10 border border-[#F5E1D2] bg-white">
          <div className="flex items-center gap-5 mb-6"><img src="https://i.pravatar.cc/100?u=3" alt="" className="w-20 h-20 rounded-full object-cover" /><div><p className="font-bold text-lg">Семья Муратовых</p><p className="text-sm text-gray-400">Приобрели двухэтажный дом 240кв м</p></div></div>
          <p className="text-[15px] leading-[1.6] text-gray-600">В данном проекте просторные комнаты и у каждого есть свое личное пространство. Все под ключ, очень удобно.</p>
        </div>
      </div>

      <button onClick={() => {const el = document.getElementById('slider'); el.scrollLeft += 400;}} className="absolute right-[-20px] top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 hidden md:block hover:bg-[#D4A373] hover:text-white transition-all"><ArrowForwardIosIcon fontSize="small" /></button>
    </div>
  </section>

  <section className="max-w-[1200px] mx-auto py-16 px-4">
    <div className="flex justify-between items-end mb-10"><h2 className="text-4xl font-light uppercase tracking-tighter">Новости <span className="italic font-serif normal-case tracking-normal">компании</span></h2><button className="px-8 py-3 border border-gray-200 text-sm font-medium hover:bg-gray-50 flex items-center gap-3 transition-all">Все новости <span className="text-lg">→</span></button></div>
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 md:col-span-8 relative group h-[450px] overflow-hidden cursor-pointer"><img src={t1} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" /><div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent p-10 flex flex-col justify-end text-white"><p className="text-2xl font-semibold mb-3">Интерьерные решения от наших дизайнеров</p><p className="text-sm opacity-60">01.06.2023</p></div></div>
      <div className="col-span-12 md:col-span-4 relative group h-[450px] overflow-hidden cursor-pointer"><img src={t2} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" /><div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent p-10 flex flex-col justify-end text-white"><p className="text-xl font-semibold mb-3">Предложения в Изумрудный Village</p><p className="text-sm opacity-60">26.05.2023</p></div></div>
      <div className="col-span-12 md:col-span-4 relative group h-[320px] overflow-hidden cursor-pointer"><img src={t3} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" /><div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent p-8 flex flex-col justify-end text-white"><p className="text-lg font-semibold mb-2">Таун 150 м2 по цене двушки</p><p className="text-sm opacity-60">21.05.2023</p></div></div>
      <div className="col-span-12 md:col-span-4 relative group h-[320px] overflow-hidden cursor-pointer"><img src={t4} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" /><div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent p-8 flex flex-col justify-end text-white"><p className="text-lg font-semibold mb-2">Карта посёлка</p><p className="text-sm opacity-60">12.05.2023</p></div></div>
      <div className="col-span-12 md:col-span-4 relative group h-[320px] overflow-hidden cursor-pointer"><img src={t5} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" /><div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent p-8 flex flex-col justify-end text-white"><p className="text-lg font-semibold mb-2">Открытие тенисного корта</p><p className="text-sm opacity-60">02.05.2023</p></div></div>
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
    </div>
  );
};

export default HeroSection;