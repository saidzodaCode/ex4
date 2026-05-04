import React from 'react';
import map from '../components/img/map.png';
import { TextField, IconButton } from '@mui/material';

import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import EmailIcon from '@mui/icons-material/Email';
import YouTubeIcon from '@mui/icons-material/YouTube';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

export default function Contacts() {
  return (
    <div className="bg-[#f9f9f9] min-h-screen font-sans">
      <div className="max-w-7xl mx-auto px-4 py-10 lg:py-20">
        <div className="flex flex-col lg:flex-row justify-between gap-12">
          
          <div className="flex-1">
            <h1 className="text-3xl md:text-5xl font-bold uppercase leading-tight mb-2">
              Центральный офис
            </h1>
            <h2 className="text-3xl md:text-5xl font-bold uppercase mb-8">
              продаж <span className="text-[#eb9f5d]">Win Dom</span>
            </h2>
            
            <p className="text-lg md:text-xl mb-8 text-gray-700">
              Республика Татарстан, г. Казань ул. Яркая, д.31Б
            </p>

            <div className="flex flex-col sm:flex-row gap-6 mb-8">
              <div className="flex items-center gap-3">
                <PhoneIphoneIcon className="text-[#eb9f5d]" />
                <span className="font-bold text-lg">+7 (962) 555-25-25</span>
              </div>
              <div className="flex items-center gap-3">
                <PhoneIphoneIcon className="text-[#eb9f5d]" />
                <span className="font-bold text-lg">+7 (962) 591-79-60</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mb-10">
              {[
                { icon: <YouTubeIcon />, label: "" },
                { icon: <span className="font-bold text-sm">VK</span>, label: "" },
                { icon: <LinkedInIcon className="text-[#eb9f5d]" />, label: "" },
                { icon: <WhatsAppIcon />, label: "" },
              ].map((item, idx) => (
                <IconButton 
                  key={idx} 
                  className="border border-gray-300 rounded-md hover:bg-gray-100 p-3"
                  sx={{ borderRadius: '4px', border: '1px solid #ccc' }}
                >
                  {item.icon}
                </IconButton>
              ))}
            </div>

            <div className="inline-flex items-center gap-4 border border-[#eb9f5d] bg-white px-6 py-4 shadow-sm">
              <EmailIcon className="text-[#eb9f5d]" />
              <span className="font-medium">windom.kazan@gmail.com</span>
            </div>
          </div>

          <div className="w-full lg:w-[450px] bg-white p-8 md:p-12 shadow-2xl rounded-sm text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-2">Консультация</h3>
            <p className="text-gray-500 mb-8">Наш менеджер свяжется с вами в ближайшее время</p>
            
            <div className="space-y-4">
              <TextField 
                fullWidth 
                placeholder="Ваше имя" 
                variant="filled" 
                sx={{ '& .MuiFilledInput-root': { backgroundColor: '#f4f4f4' } }} 
              />
              <TextField 
                fullWidth 
                placeholder="Телефон" 
                variant="filled" 
                sx={{ '& .MuiFilledInput-root': { backgroundColor: '#f4f4f4' } }} 
              />
              <button className="w-full bg-[#eb9f5d] text-white py-4 rounded-sm font-bold text-lg hover:bg-[#d88e4c] transition-all shadow-lg active:scale-95">
                Получить консультацию
              </button>
            </div>
            
            <p className="text-[11px] text-gray-400 mt-6 leading-relaxed">
              Нажимая кнопку «Получить консультацию», вы подтверждаете свое{' '}
              <span className="text-[#eb9f5d] underline cursor-pointer">согласие на обработку персональных данных</span>
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-10 px-4">
        <div className="flex items-center gap-4 mb-10">
          <h2 className="text-2xl md:text-3xl font-light uppercase tracking-widest text-gray-800 whitespace-nowrap">
            <span className="text-[#D4A373]">Офис</span> продаж
          </h2>
          <div className="w-full h-px bg-[#F5E1D2]"></div>
        </div>
        
        <div 
          className="relative w-full min-h-[500px] bg-cover bg-center rounded-sm overflow-hidden flex items-center justify-center lg:justify-start" 
          style={{ backgroundImage: `url(${map})` }}
        >
          <div className="absolute inset-0 bg-black/5 lg:hidden"></div>

          <div className="mx-4 lg:ml-12 bg-white p-8 md:p-12 shadow-2xl max-w-[450px] relative z-10">
            <h3 className="text-2xl font-bold mb-2 text-gray-800">Центральный офис</h3>
            <p className="text-gray-500 mb-8 text-sm">Вы можете обратиться к нашим менеджерам по любому вопросу</p>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <LocationOnIcon className="text-[#D4A373] mt-1" />
                <p className="text-sm font-semibold uppercase">г. Казань, ул. Яркая 31 Б</p>
              </div>
              <div className="flex items-center gap-4">
                <AccessTimeIcon className="text-[#D4A373]" />
                <p className="text-sm font-semibold uppercase">Пн-Сб: с 9:00 до 18:00</p>
              </div>
              <div className="flex items-center gap-4">
                <PhoneIphoneIcon className="text-[#D4A373]" />
                <p className="text-base font-bold">+7 (962) 555-25-25</p>
              </div>
            </div>
            
            <button className="w-full bg-[#F2A359] text-white py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#e09248] transition-colors">
              Проложить маршрут
            </button>
          </div>

          <div className="hidden md:flex absolute top-[40%] right-[20%] flex-col items-center">
            <div className="bg-[#FF3B30] p-3 rounded-2xl shadow-lg relative">
              <div className="w-6 h-6 bg-white flex items-center justify-center rounded-md">
                <LocationOnIcon sx={{ fontSize: 14, color: '#FF3B30' }} />
              </div>
              <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-[#FF3B30]"></div>
            </div>
            <div className="mt-2 bg-white px-3 py-1 rounded shadow-md border border-gray-100 flex items-center gap-2">
              <span className="font-bold text-[11px]">Win Dom</span>
              <span className="text-[10px] text-gray-400">★ 3,5</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}