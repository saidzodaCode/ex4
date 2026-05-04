import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import GridViewOutlinedIcon from '@mui/icons-material/GridViewOutlined';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import ApartmentOutlinedIcon from '@mui/icons-material/ApartmentOutlined';
import MeetingRoomOutlinedIcon from '@mui/icons-material/MeetingRoomOutlined';
import home1 from '../components/imgs/dom2.png';
import doms from '../components/imgs/dom2.png';

import dom1 from '../components/filterimg/dom1.png';
import dom2 from '../components/filterimg/dom2.png';
import dom3 from '../components/filterimg/dom3.png';

import dom4 from '../components/filterimg/dom4.png';
import dom5 from '../components/filterimg/dom5.png';
import dom6 from '../components/filterimg/dom6.png';

import dom7 from '../components/filterimg/dom7.png';
import dom8 from '../components/filterimg/dom8.png';
import dom9 from '../components/filterimg/dom9.png';

import dom10 from '../components/filterimg/dom10.png';
import dom11 from '../components/filterimg/dom11.png';
import dom12 from '../components/filterimg/dom12.png';

// Добавьте это к остальным импортам сверху
import map from '../components/img/map.png'; // Укажите правильный путь к вашей картинке карты

export const houses = [
  { id: 1, name: 'Win-1', price: '13 800 000 ₽', area: '139,8 м2', plot: '5,1 сот.', type: 'ИЖС', floors: 2, rooms: 5, category: '2-х этажные', img: dom1 },
  { id: 2, name: 'Win-2', price: '12 500 000 ₽', area: '110,5 м2', plot: '4,0 сот.', type: 'ИЖС', floors: 1, rooms: 3, category: '1-х этажные', img: dom2 },
  { id: 3, name: 'Win-3', price: '15 200 000 ₽', area: '160,0 м2', plot: '6,0 сот.', type: 'ИЖС', floors: 2, rooms: 4, category: 'Таунхаусы', img: dom3 },
  { id: 4, name: 'Win-4', price: '14 100 000 ₽', area: '145,0 м2', plot: '5,5 сот.', type: 'ИЖС', floors: 2, rooms: 5, category: '2-х этажные', img: dom4 },
  { id: 5, name: 'Win-5', price: '11 800 000 ₽', area: '95,0 м2', plot: '4,5 сот.', type: 'ИЖС', floors: 1, rooms: 3, category: '1-х этажные', img: dom5 },
  { id: 6, name: 'Win-6', price: '16 800 000 ₽', area: '180,0 м2', plot: '7,0 сот.', type: 'ИЖС', floors: 2, rooms: 6, category: 'Таунхаусы', img: dom6 },
  { id: 7, name: 'Win-7', price: '13 900 000 ₽', area: '142,0 м2', plot: '5,0 сот.', type: 'ИЖС', floors: 2, rooms: 4, category: '2-х этажные', img: dom7 },
  { id: 8, name: 'Win-8', price: '12 200 000 ₽', area: '105,0 м2', plot: '4,2 сот.', type: 'ИЖС', floors: 1, rooms: 3, category: '1-х этажные', img: dom8 },
  { id: 9, name: 'Win-9', price: '14 900 000 ₽', area: '155,0 м2', plot: '5,8 сот.', type: 'ИЖС', floors: 2, rooms: 5, category: 'Таунхаусы', img: dom9 },
  { id: 10, name: 'Win-10', price: '13 500 000 ₽', area: '130,0 м2', plot: '5,1 сот.', type: 'ИЖС', floors: 2, rooms: 4, category: '2-х этажные', img: dom10 },
  { id: 11, name: 'Win-11', price: '11 500 000 ₽', area: '90,0 м2', plot: '4,0 сот.', type: 'ИЖС', floors: 1, rooms: 2, category: '1-х этажные', img: dom11 },
  { id: 12, name: 'Win-12', price: '17 000 000 ₽', area: '200,0 м2', plot: '8,0 сот.', type: 'ИЖС', floors: 2, rooms: 6, category: 'Таунхаусы', img: dom12 },
];

const Card = ({ item }) => {
  if (!item) return null;
  return (
    <div className="border border-gray-200 p-0 flex flex-col">
      <div className="w-full h-[250px] overflow-hidden">
        <img src={item.img} className="w-full h-full object-cover" alt={item.name} />
      </div>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-gray-800">{item.name}</h3>
          <p className="text-xl font-bold text-orange-400">{item.price}</p>
        </div>
        <div className="flex items-center gap-3 mb-3 text-gray-600">
          <HomeOutlinedIcon className="text-orange-300" />
          <p className="m-0">Площадь дома - {item.area}</p>
        </div>
        <div className="flex items-center gap-3 mb-3 text-gray-600">
          <GridViewOutlinedIcon className="text-orange-300" />
          <p className="m-0">Площадь участка - {item.plot}</p>
        </div>
        <div className="flex items-center gap-3 mb-3 text-gray-600">
          <AssignmentOutlinedIcon className="text-orange-300" />
          <p className="m-0">Тип участка - {item.type}</p>
        </div>
        <div className="flex items-center gap-3 mb-3 text-gray-600">
          <ApartmentOutlinedIcon className="text-orange-300" />
          <p className="m-0">Количество этажей - {item.floors}</p>
        </div>
        <div className="flex items-center gap-3 mb-8 text-gray-600">
          <MeetingRoomOutlinedIcon className="text-orange-300" />
          <p className="m-0">Количество комнат - {item.rooms}</p>
        </div>
        <Link to={`/info/${item.id}`} className="w-full py-3 border border-orange-200 text-gray-800 font-bold uppercase hover:bg-orange-50 transition-colors text-center block">
          Детали проекта
        </Link>
      </div>
    </div>
  );
};

const All = () => {
  const [activeFilter, setActiveFilter] = useState('Все дома');
  const list = activeFilter === 'Все дома' ? houses : houses.filter(h => h.category === activeFilter);

  return (
    <div className="w-full">
      <section className="relative w-full h-[600px] overflow-hidden mb-10">
        <img 
          src={doms}
          alt="Изумрудный Village" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/10 flex flex-col justify-end pb-16 px-4 md:px-20">
          <div className="max-w-7xl mx-auto w-full">
            <p className="text-white text-lg md:text-xl font-light mb-2 tracking-wide">
              НАШИ
            </p>
            <h1 className="text-5xl md:text-8xl font-black uppercase leading-none flex flex-wrap gap-x-6">
              <span className="text-[#E69B51]">ПРОЕКТЫ ДОМОВ</span>
            </h1>
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto p-10">
        <div className="flex justify-center gap-4 mb-12">
          {['1-х этажные', '2-х этажные', 'Таунхаусы', 'Все дома'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`xl:px-8 px-3 py-2 border border-gray-200 ${activeFilter === filter ? 'bg-orange-400 text-white border-orange-400' : 'text-gray-500'}`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {list.map((house) => (
            <Card key={house.id} item={house} />
          ))}
        </div>

        <div className="max-w-[1200px] mx-auto py-16 px-4">
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-3xl font-light uppercase tracking-widest text-[#333] whitespace-nowrap">
              <span className="text-[#D4A373]">Офис</span> продаж
            </h2>
            <div className="w-full h-[1px] bg-[#F5E1D2]"></div>
          </div>
          
          <div className="relative w-full h-[500px] bg-cover bg-center bg-no-repeat flex items-center" style={{ backgroundImage: `url(${map})` }}>
            <div className="ml-0 md:ml-12 bg-white p-6 md:p-12 shadow-xl max-w-[450px] relative z-10">
              <h3 className="text-2xl font-bold mb-2 text-[#333]">Центральный офис</h3>
              <p className="text-gray-500 mb-10 text-sm leading-relaxed">Вы можете обратиться к нашим менеджерам по любому вопросу</p>
              <div className="space-y-6 mb-10">
                <div className="flex items-center gap-4 text-[#333]">
                  <div className="w-6 h-6 flex items-center justify-center border border-[#D4A373] rounded-full text-[#D4A373] text-[10px]">📍</div>
                  <p className="text-sm font-medium uppercase tracking-tight">г.Казань, ул.Яркая 31 Б</p>
                </div>
                <div className="flex items-center gap-4 text-[#333]">
                  <div className="w-6 h-6 flex items-center justify-center border border-[#D4A373] rounded-full text-[#D4A373] text-[10px]">🕒</div>
                  <p className="text-sm font-medium uppercase tracking-tight">Пн-Сб: с 9:00 до 18:00</p>
                </div>
                <div className="flex items-center gap-4 text-[#333]">
                  <div className="w-6 h-6 flex items-center justify-center border border-[#D4A373] rounded-full text-[#D4A373] text-[10px]">📞</div>
                  <p className="text-sm font-bold">+7 (962) 555-25-25</p>
                </div>
              </div>
              <button className="w-full bg-[#F2A359] text-white py-4 text-xs font-bold uppercase tracking-widest hover:bg-[#e09248] transition-colors">Проложить маршрут</button>
            </div>
            <div className="absolute top-[45%] right-[25%] hidden md:flex flex-col items-center">
              <div className="bg-[#FF3B30] p-3 rounded-2xl shadow-lg relative">
                <div className="w-6 h-6 bg-white flex items-center justify-center rounded-md"><span className="text-xs">💼</span></div>
                <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-[#FF3B30]"></div>
              </div>
              <div className="mt-2 bg-white px-3 py-1 rounded shadow-md border border-gray-100 flex items-center gap-2">
                <span className="font-bold text-[11px]">Win Dom</span>
                <span className="text-[10px] text-gray-400">★ 3,5</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default All;