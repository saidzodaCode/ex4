import React, { useState } from 'react';
import home1 from '../components/filterimg/home1.png'
import home2 from '../components/filterimg/home2.png'
import home3 from '../components/filterimg/home3.png'
import home4 from '../components/filterimg/home4.png'
import home5 from '../components/filterimg/home5.png'
import home6 from '../components/filterimg/home6.png'
import home7 from '../components/filterimg/home7.png'

const NewsSection = () => {
  const [filterYear, setFilterYear] = useState('all');

  const containerStyle = "w-[80%] mx-auto py-10 font-sans";
  const filterBtnStyle = (value) => `
    px-6 py-2 border transition-all duration-300 uppercase font-medium text-sm
    ${filterYear === value 
      ? 'bg-[#E5A358] text-white border-[#E5A358]' 
      : 'bg-white text-gray-600 border-gray-200 hover:border-[#E5A358]'}
  `;

  const shouldShow = (year) => filterYear === 'all' || filterYear === year;

  return (
    <div className={containerStyle}>
      <h2 className="text-4xl font-bold uppercase mb-8 tracking-tight">Новости</h2>

      <div className="flex flex-wrap gap-2 mb-12">
        <button onClick={() => setFilterYear('all')} className={filterBtnStyle('all')}>Все</button>
        <button onClick={() => setFilterYear('2017')} className={filterBtnStyle('2017')}>2017</button>
        <button onClick={() => setFilterYear('2018')} className={filterBtnStyle('2018')}>2018</button>
        <button onClick={() => setFilterYear('2019')} className={filterBtnStyle('2019')}>2019</button>
        <button onClick={() => setFilterYear('2020')} className={filterBtnStyle('2020')}>2020</button>
        <button onClick={() => setFilterYear('2021')} className={filterBtnStyle('2021')}>2021</button>
        <button onClick={() => setFilterYear('2022')} className={filterBtnStyle('2022')}>2022</button>
        <button onClick={() => setFilterYear('2023')} className={filterBtnStyle('2023')}>2023</button>
      </div>

      <div className="flex flex-col gap-8">
        
        {shouldShow('2023') && (
          <div className="flex flex-col md:flex-row border border-gray-100 shadow-sm overflow-hidden min-h-[300px]">
            <div className="md:w-2/5">
              <img src={home1} alt="img" className="w-full h-full object-cover" />
            </div>
            <div className="md:w-3/5 p-8 flex flex-col justify-center">
              <h3 className="text-2xl font-bold mb-4">10 причин, почему вам нужно поменять квартиру на таунхаус</h3>
              <div className="flex items-center text-gray-500 text-sm mb-4">🕒 01.06.2023</div>
              <p className="text-gray-600 mb-6 leading-relaxed">По данным Всероссийского центра изучения общественного мнения — 68% горожан хотели бы переехать в частный дом.</p>
              <a href="#" className="text-[#E5A358] font-medium hover:underline">Читать далее</a>
            </div>
          </div>
        )}

        {shouldShow('2023') && (
          <div className="flex flex-col md:flex-row border border-gray-100 shadow-sm overflow-hidden min-h-[300px]">
            <div className="md:w-2/5">
              <img src={home2} alt="img" className="w-full h-full object-cover" />
            </div>
            <div className="md:w-3/5 p-8 flex flex-col justify-center">
              <h3 className="text-2xl font-bold mb-4">10 причин, почему вам нужно поменять квартиру на таунхаус</h3>
              <div className="flex items-center text-gray-500 text-sm mb-4">🕒 01.06.2023</div>
              <p className="text-gray-600 mb-6 leading-relaxed">По данным Всероссийского центра изучения общественного мнения — 68% горожан хотели бы переехать в частный дом.</p>
              <a href="#" className="text-[#E5A358] font-medium hover:underline">Читать далее</a>
            </div>
          </div>
        )}

        {shouldShow('2022') && (
          <div className="flex flex-col md:flex-row border border-gray-100 shadow-sm overflow-hidden min-h-[300px]">
            <div className="md:w-2/5">
              <img src={home3} alt="img" className="w-full h-full object-cover" />
            </div>
            <div className="md:w-3/5 p-8 flex flex-col justify-center">
             <h3 className="text-2xl font-bold mb-4">10 причин, почему вам нужно поменять квартиру на таунхаус</h3>
              <div className="flex items-center text-gray-500 text-sm mb-4">🕒 01.06.2022</div>
              <p className="text-gray-600 mb-6 leading-relaxed">По данным Всероссийского центра изучения общественного мнения — 68% горожан хотели бы переехать в частный дом.</p>
              <a href="#" className="text-[#E5A358] font-medium hover:underline">Читать далее</a>
            </div>
          </div>
        )}

        {shouldShow('2021') && (
          <div className="flex flex-col md:flex-row border border-gray-100 shadow-sm overflow-hidden min-h-[300px]">
            <div className="md:w-2/5">
              <img src={home4} alt="img" className="w-full h-full object-cover" />
            </div>
            <div className="md:w-3/5 p-8 flex flex-col justify-center">
              <h3 className="text-2xl font-bold mb-4">10 причин, почему вам нужно поменять квартиру на таунхаус</h3>
              <div className="flex items-center text-gray-500 text-sm mb-4">🕒 01.06.2021</div>
              <p className="text-gray-600 mb-6 leading-relaxed">По данным Всероссийского центра изучения общественного мнения — 68% горожан хотели бы переехать в частный дом.</p>
              <a href="#" className="text-[#E5A358] font-medium hover:underline">Читать далее</a>
            </div>
          </div>
        )}

        {shouldShow('2020') && (
          <div className="flex flex-col md:flex-row border border-gray-100 shadow-sm overflow-hidden min-h-[300px]">
            <div className="md:w-2/5">
              <img src={home5} alt="img" className="w-full h-full object-cover" />
            </div>
            <div className="md:w-3/5 p-8 flex flex-col justify-center">
              <h3 className="text-2xl font-bold mb-4">10 причин, почему вам нужно поменять квартиру на таунхаус</h3>
              <div className="flex items-center text-gray-500 text-sm mb-4">🕒 01.06.2020</div>
              <p className="text-gray-600 mb-6 leading-relaxed">По данным Всероссийского центра изучения общественного мнения — 68% горожан хотели бы переехать в частный дом.</p>
              <a href="#" className="text-[#E5A358] font-medium hover:underline">Читать далее</a>
            </div>
          </div>
        )}

        {shouldShow('2019') && (
          <div className="flex flex-col md:flex-row border border-gray-100 shadow-sm overflow-hidden min-h-[300px]">
            <div className="md:w-2/5">
              <img src={home6} alt="img" className="w-full h-full object-cover" />
            </div>
            <div className="md:w-3/5 p-8 flex flex-col justify-center">
             <h3 className="text-2xl font-bold mb-4">10 причин, почему вам нужно поменять квартиру на таунхаус</h3>
              <div className="flex items-center text-gray-500 text-sm mb-4">🕒 01.06.2019</div>
              <p className="text-gray-600 mb-6 leading-relaxed">По данным Всероссийского центра изучения общественного мнения — 68% горожан хотели бы переехать в частный дом.</p>
              <a href="#" className="text-[#E5A358] font-medium hover:underline">Читать далее</a>
            </div>
          </div>
        )}

        {(shouldShow('2018') || shouldShow('2017')) && (
          <div className="flex flex-col md:flex-row border border-gray-100 shadow-sm overflow-hidden min-h-[300px]">
            <div className="md:w-2/5">
              <img src={home7} alt="img" className="w-full h-full object-cover" />
            </div>
            <div className="md:w-3/5 p-8 flex flex-col justify-center">
              <h3 className="text-2xl font-bold mb-4">10 причин, почему вам нужно поменять квартиру на таунхаус</h3>
              <div className="flex items-center text-gray-500 text-sm mb-4">🕒 01.06.2017</div>
              <p className="text-gray-600 mb-6 leading-relaxed">По данным Всероссийского центра изучения общественного мнения — 68% горожан хотели бы переехать в частный дом.</p>
              <a href="#" className="text-[#E5A358] font-medium hover:underline">Читать далее</a>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default NewsSection;