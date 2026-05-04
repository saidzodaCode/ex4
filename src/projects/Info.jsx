import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { houses } from './All';

import map from '../components/img/map.png';


import { 
  Select, 
  MenuItem, 
  Slider, 
  Button, 
  FormControl, 
  InputLabel 
} from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import ArchitectureIcon from '@mui/icons-material/Architecture'; 
import HomeIcon from '@mui/icons-material/Home';
import ConstructionIcon from '@mui/icons-material/Construction';


const Info = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const item = houses.find(h => h.id === parseInt(id));

  if (!item) {
    return (
      <div className="p-20 text-center">
        <h2 className="uppercase font-bold text-2xl mb-4">Проект не найден</h2>
        <button onClick={() => navigate('/')} className="text-orange-400 underline italic">← Назад в каталог</button>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap w-full min-h-screen">
      <div className="w-full md:w-1/2 h-[50vh] md:h-screen">
        <img src={item.img} className="w-full h-full object-cover" alt={item.name} />
      </div>
      <div className="w-full md:w-1/2 p-10 md:p-24 flex flex-col justify-center bg-white">
        <div className="mb-10 flex flex-col items-start">
          <button onClick={() => navigate(-1)} className="text-gray-400 mb-4 hover:text-orange-400 underline italic">
            ← Назад к списку
          </button>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">{item.name}</h1>
          <div className="w-20 h-1 bg-orange-400"></div>
        </div>
        <div className="mb-10">
          <p className="text-3xl font-bold text-orange-400 italic">{item.price}</p>
        </div>
        <div className="space-y-6 max-w-md">
          <div className="flex justify-between border-b border-gray-100 pb-3">
            <p className="text-gray-500 uppercase tracking-widest text-sm">Общая площадь</p>
            <p className="font-bold text-gray-800">{item.area}</p>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-3">
            <p className="text-gray-500 uppercase tracking-widest text-sm">Участок</p>
            <p className="font-bold text-gray-800">{item.plot}</p>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-3">
            <p className="text-gray-500 uppercase tracking-widest text-sm">Назначение</p>
            <p className="font-bold text-gray-800">{item.type}</p>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-3">
            <p className="text-gray-500 uppercase tracking-widest text-sm">Этажность</p>
            <p className="font-bold text-gray-800">{item.floors} этажа</p>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-3">
            <p className="text-gray-500 uppercase tracking-widest text-sm">Кол-во комнат</p>
            <p className="font-bold text-gray-800">{item.rooms} спален</p>
          </div>
        </div>
        <div className="mt-12 flex gap-4">
          <button className="bg-orange-400 text-white px-10 py-4 font-bold uppercase tracking-widest hover:bg-orange-500 transition-all shadow-lg shadow-orange-100">
            Узнать стоимость
          </button>
          <button className="border border-gray-200 text-gray-800 px-10 py-4 font-bold uppercase tracking-widest hover:border-orange-400 transition-all">
            Скачать КП
          </button>
        </div>
      </div>


      <div className="w-full mx-auto bg-[#f8f9fa] p-10 flex flex-col md:flex-row gap-8 font-sans">
      
      <div className="flex-1 bg-white p-8">
        
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <ArchitectureIcon className="text-[#e7a35c] text-3xl" />
            <h2 className="text-2xl font-medium">Типы помещений</h2>
          </div>
          <ul className="space-y-2">
            <li className="flex items-start gap-2 text-[15px]">
              <CheckIcon className="text-xs mt-1" /> 4 просторные спальни
            </li>
            <li className="flex items-start gap-2 text-[15px]">
              <CheckIcon className="text-xs mt-1" /> 2 с/у
            </li>
            <li className="flex items-start gap-2 text-[15px]">
              <CheckIcon className="text-xs mt-1" /> кухня-гостиная
            </li>
            <li className="flex items-start gap-2 text-[15px]">
              <CheckIcon className="text-xs mt-1" /> гардеробная
            </li>
            <li className="flex items-start gap-2 text-[15px]">
              <CheckIcon className="text-xs mt-1" /> терраса
            </li>
            <li className="flex items-start gap-2 text-[15px]">
              <CheckIcon className="text-xs mt-1" /> мансардный этаж
            </li>
            <li className="flex items-start gap-2 text-[15px]">
              <CheckIcon className="text-xs mt-1" /> парковка на 2 машины
            </li>
          </ul>
        </div>

        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <HomeIcon className="text-[#e7a35c] text-3xl" />
            <h2 className="text-2xl font-medium">Общие характеристики</h2>
          </div>
          <ul className="space-y-2">
            <li className="flex items-start gap-2 text-[15px]">
              <CheckIcon className="text-xs mt-1" /> керамоблок не требующий утепления
            </li>
            <li className="flex items-start gap-2 text-[15px]">
              <CheckIcon className="text-xs mt-1" /> толщина стен пол метра
            </li>
            <li className="flex items-start gap-2 text-[15px]">
              <CheckIcon className="text-xs mt-1" /> кровля утеплена
            </li>
            <li className="flex items-start gap-2 text-[15px]">
              <CheckIcon className="text-xs mt-1" /> ж/б меж этажные перекрытия
            </li>
            <li className="flex items-start gap-2 text-[15px]">
              <CheckIcon className="text-xs mt-1" /> лестница входная и межэтажная монолитная
            </li>
            <li className="flex items-start gap-2 text-[15px]">
              <CheckIcon className="text-xs mt-1" /> предчистовая отделка, White Box
            </li>
          </ul>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-4">
            <ConstructionIcon className="text-[#e7a35c] text-3xl" />
            <h2 className="text-2xl font-medium">Коммуникации и удобства</h2>
          </div>
          <ul className="space-y-2">
            <li className="flex items-start gap-2 text-[15px]">
              <CheckIcon className="text-xs mt-1" /> газ
            </li>
            <li className="flex items-start gap-2 text-[15px]">
              <CheckIcon className="text-xs mt-1" /> вода
            </li>
            <li className="flex items-start gap-2 text-[15px]">
              <CheckIcon className="text-xs mt-1" /> электричество
            </li>
            <li className="flex items-start gap-2 text-[15px]">
              <CheckIcon className="text-xs mt-1" /> канализация
            </li>
            <li className="flex items-start gap-2 text-[15px]">
              <CheckIcon className="text-xs mt-1" /> отопление
            </li>
          </ul>
        </div>
      </div>

      <div className="w-full md:w-[400px] bg-white p-8">
        <h2 className="text-3xl font-bold mb-8 tracking-wide">ИПОТЕКА</h2>
        
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="text-sm mb-2 block">Вид недвижимости</label>
              <Select fullWidth size="small" defaultValue="all" className="bg-[#f4f7f9] border-none">
                <MenuItem value="all">Все</MenuItem>
              </Select>
            </div>
            <div className="flex-1">
              <label className="text-sm mb-2 block">Проект</label>
              <Select fullWidth size="small" defaultValue="all" className="bg-[#f4f7f9] border-none">
                <MenuItem value="all">Все</MenuItem>
              </Select>
            </div>
          </div>

          <div>
            <label className="text-sm mb-2 block">Вид ипотеки</label>
            <Select fullWidth size="small" defaultValue="all" className="bg-[#f4f7f9] border-none">
              <MenuItem value="all">Все</MenuItem>
            </Select>
          </div>

          <div className="bg-[#f4f7f9] p-4 rounded">
            <label className="text-sm mb-1 block">Стоимость</label>
            <div className="text-lg font-medium mb-2">3 000 000 ₽</div>
            <Slider 
              defaultValue={3000000} 
              max={10000000} 
              sx={{ color: '#e7a35c', height: 2, '& .MuiSlider-thumb': { backgroundColor: '#fff', border: '1px solid #ccc' } }} 
            />
          </div>

          <div className="bg-[#f4f7f9] p-4 rounded">
            <label className="text-sm mb-1 block">Первоначальный взнос</label>
            <div className="text-lg font-medium mb-2">2 000 000 ₽</div>
            <Slider 
              defaultValue={2000000} 
              max={5000000} 
              sx={{ color: '#e7a35c', height: 2, '& .MuiSlider-thumb': { backgroundColor: '#fff', border: '1px solid #ccc' } }} 
            />
          </div>

          <div className="bg-[#f4f7f9] p-4 rounded">
            <label className="text-sm mb-1 block">Ежемесячный платёж</label>
            <div className="text-lg font-medium mb-2">60 000 ₽</div>
            <Slider 
              defaultValue={60000} 
              max={200000} 
              sx={{ color: '#e7a35c', height: 2, '& .MuiSlider-thumb': { backgroundColor: '#fff', border: '1px solid #ccc' } }} 
            />
          </div>

          <Button 
            fullWidth 
            variant="contained" 
            className="bg-[#e7a35c] hover:bg-[#d6924b] py-3 normal-case text-lg shadow-none rounded-none"
            sx={{ backgroundColor: '#e7a35c' }}
          >
            Рассчитать платёж
          </Button>
        </div>
      </div>

    </div>

    <div className='w-full'>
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

export default Info;