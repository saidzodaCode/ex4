import React from 'react'
import bizonlinelogo from '../components/img/coms5.png';
import smiBg from '../components/img/coms5.png';


import kay1 from '../components/filterimg/kay1.png'
import kay2 from '../components/filterimg/kay2.png'
import kay3 from '../components/filterimg/kay3.png'
import kay4 from '../components/filterimg/kay4.png'




export default function Media() {
  return (
    <div>
           <section className="relative w-full bg-black-gray-200 text-white overflow-hidden min-h-[600px] flex items-center">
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

           <div className="w-[80%] mx-auto py-12 font-sans">
  <div className="flex flex-col md:flex-row border border-gray-200 overflow-hidden mb-8 min-h-[350px]">
    <div className="md:w-2/5 w-full">
      <img 
        src={kay1}
        alt="keys" 
        className="w-full h-full object-cover"
      />
    </div>
    <div className="md:w-3/5 w-full p-8 flex flex-col justify-center bg-white">
      <h3 className="text-2xl font-bold mb-4">Где лежат ключи от «рая»?</h3>
      <p className="text-gray-600 leading-relaxed">
        Тенденции в загородной недвижимости Казани устремляются в цивилизованное русло: времена «Шанхая» с хаотичной застройкой прошли, отмечают эксперты.
      </p>
      <button className="mt-6 border border-gray-300 px-6 py-2 w-fit text-sm hover:bg-gray-50 transition-colors">
        Читать статью
      </button>
    </div>
  </div>

  <div className="flex flex-col md:flex-row border border-gray-200 overflow-hidden mb-8 min-h-[350px]">
    <div className="md:w-2/5 w-full">
      <img 
        src={kay2}
        alt="modern house" 
        className="w-full h-full object-cover"
      />
    </div>
    <div className="md:w-3/5 w-full p-8 flex flex-col justify-center bg-white">
      <h3 className="text-2xl font-bold mb-4">На рынке новый тренд — свой дом в черте города</h3>
      <p className="text-gray-600 leading-relaxed">
        Сегодня покупатель готов переплатить и 30% выше рынка, лишь бы поселиться в коттеджном поселке со своей философией и развитой инфраструктурой.
      </p>
      <button className="mt-6 border border-gray-300 px-6 py-2 w-fit text-sm hover:bg-gray-50 transition-colors">
        Читать статью
      </button>
    </div>
  </div>

  <div className="flex flex-col md:flex-row border border-gray-200 overflow-hidden mb-8 min-h-[350px]">
    <div className="md:w-2/5 w-full">
      <img 
        src={kay3}
        alt="meeting" 
        className="w-full h-full object-cover"
      />
    </div>
    <div className="md:w-3/5 w-full p-8 flex flex-col justify-center bg-white">
      <h3 className="text-2xl font-bold mb-4">На пути к расцвету субурбии: что ждет рынок ИЖС в 2026 году?</h3>
      <p className="text-gray-600 leading-relaxed">
        Продажи земельных участков и домов в пригороде без господдержки, доступной ипотеки и программ комплексного развития — курс в никуда.
      </p>
      <button className="mt-6 border border-gray-300 px-6 py-2 w-fit text-sm hover:bg-gray-50 transition-colors">
        Читать статью
      </button>
    </div>
  </div>

  <div className="flex flex-col md:flex-row border border-gray-200 overflow-hidden mb-8 min-h-[350px]">
    <div className="md:w-2/5 w-full">
      <img 
        src={kay4}
        alt="interior" 
        className="w-full h-full object-cover"
      />
    </div>
    <div className="md:w-3/5 w-full p-8 flex flex-col justify-center bg-white">
      <h3 className="text-2xl font-bold mb-4">Жилье для счастливой жизни: успех кроется в мелочах</h3>
      <p className="text-gray-600 leading-relaxed">
        Комфортная среда и развитая инфраструктура — одно из главных отличий современного жилья от «вторички» прошлого века.
      </p>
      <button className="mt-6 border border-gray-300 px-6 py-2 w-fit text-sm hover:bg-gray-50 transition-colors">
        Читать статью
      </button>
    </div>
  </div>
</div>
    </div>
  )
}
