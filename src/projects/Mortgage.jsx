import React from 'react';
import zone from '../components/last/zone.png';
import last1 from '../components/last/last1.png';
import last2 from '../components/last/last2.png';
import last3 from '../components/last/last3.png';
import last4 from '../components/last/last4.png';

import AccountBalanceIcon from '@mui/icons-material/AccountBalance'; 
import SavingsIcon from '@mui/icons-material/Savings'; 
import CreditCardIcon from '@mui/icons-material/CreditCard'; 

import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const HERO_BG_URL = zone; 

const BankCard = ({ IconComponent, bankName, rate, payment, program }) => (
  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 space-y-4">
    <div className="flex items-center gap-3">
      <IconComponent className="text-orange-500 h-8 w-8" fontSize="large" /> 
      <h3 className="text-xl font-bold text-gray-900">{bankName}</h3>
     </div>
     <div className="grid grid-cols-2 gap-x-4 gap-y-1">
       <div className="text-sm text-gray-500">Ставка</div>
        <div className="text-sm text-gray-500">Ежемесячный платёж</div>
         <div className="text-3xl font-bold text-gray-900">{rate}</div>
          <div className="text-sm text-gray-900">{payment}</div>
           </div>
            <div>
               <div className="text-sm text-gray-500">Программа</div>
                <div className="text-sm text-gray-900">{program}</div>
                </div>
     <button className="w-full text-center text-orange-500 border border-orange-500 hover:bg-orange-50 font-semibold py-2 px-4 rounded transition duration-150 text-sm">
   Подать заявку
  </button>
 </div>
);

const SelectInput = ({ label, options, defaultValue }) => (
 <div>
  <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
  <select defaultValue={defaultValue} className="w-full p-3 bg-white border border-gray-200 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500 text-gray-900">
   {options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
  </select>
 </div>
);

const RangeInput = ({ label, value, min, max, step, unit }) => (
 <div>
  <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
  <div className="text-lg font-semibold text-gray-900 mb-2">{value.toLocaleString('ru-RU')} {unit}</div>
  <input 
   type="range" 
    min={min} 
   max={max} 
   step={step} 
   value={value} 
   className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
  /> </div>
);

const MortgageCalculator = () => {
 return (
 <div className="bg-gray-50 min-h-screen">
 <div className="relative bg-cover bg-center h-96 md:h-[500px]" style={{ backgroundImage: `url(${HERO_BG_URL})` }}>
<div className="absolute inset-0 bg-black opacity-30"></div> 
 <div className="relative max-w-7xl mx-auto px-4 py-20 text-center text-white flex flex-col items-center h-full justify-center">
 <h1 className="text-4xl md:text-6xl font-extrabold mb-6 flex items-center gap-2">
 ИПОТЕКА ОТ <span className="text-orange-500 bg-white px-3 py-1 rounded">4%</span>
 </h1>
<p className="text-lg md:text-xl max-w-2xl mb-8 font-light">
 Уникальные ипотечные программы на специальных условиях.<br/>
 Просто заполните анкету и получите одобрение...<br/>
 Всего шаг — до дома вашей мечты!
</p>
 <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-10 rounded-md shadow-md transition duration-150">
 Рассчитать платёж
 </button>
</div>
 </div>

 <div className="max-w-7xl mx-auto px-4 py-16 md:py-24">
 <h2 className="text-3xl font-bold text-gray-900 mb-12">ИПОТЕКА</h2>

 <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
 <div className="space-y-8 col-span-1 md:col-span-1">
 <div className="grid grid-cols-2 gap-4">
 <SelectInput label="Вид недвижимости" options={[{value: 'all', label: 'Все'}]} defaultValue="all" />
 <SelectInput label="Проект" options={[{value: 'all', label: 'Все'}]} defaultValue="all" />
 </div>
 <SelectInput label="Вид ипотеки" options={[{value: 'all', label: 'Все'}]} defaultValue="all" />
 
 <RangeInput label="Стоимость" value={3000000} min={1000000} max={20000000} step={100000} unit="₽" />
 <RangeInput label="Первоначальный взнос" value={2000000} min={0} max={10000000} step={50000} unit="₽" />
 <RangeInput label="Ежемесячный платёж" value={60000} min={10000} max={300000} step={1000} unit="₽" />

 <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-md shadow-sm transition duration-150">
 Рассчитать платёж
 </button>
 </div>


 <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 col-span-1 md:col-span-2">
 <BankCard 
   IconComponent={AccountBalanceIcon}
  bankName='АО "Альфа-банк"'
  rate="4,1 %" 
  payment="от 4 000 ₽ / мес"
  program="Семейная"
  />
  <BankCard 
 IconComponent={AccountBalanceIcon}
  bankName="Банк ВТБ (ПАО)"
rate="6 %"
  payment="от 4 000 ₽ / мес"
  program="Господдержка"
 />
 <BankCard 
 IconComponent={SavingsIcon}
bankName="ПАО Сбербанк"
 rate="4 %"
 payment="от 4 000 ₽ / мес"
 program="IT специалистам"
 />
 <BankCard 
 IconComponent={CreditCardIcon}
 bankName='ПАО "Совкомбанк"'
 rate="4 %"
payment="от 4 000 ₽ / мес"
 program="Семейная"
 />
 </div>
 </div>
 </div>

<div className="bg-white py-12 px-4 md:px-0 max-w-7xl mx-auto space-y-6 font-sans">
  
  <div className="flex flex-col md:flex-row bg-[#F3F3F3] overflow-hidden rounded-sm min-h-[350px]">
    <div className="flex-1 p-8 md:p-12 flex flex-col justify-center items-start">
      <h2 className="text-2xl md:text-4xl font-bold text-black mb-6 uppercase tracking-tight">
        Ипотечные кредиты
      </h2>
      <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-8 max-w-xl">
        Выгодная ипотечная программы и специальные условия. Просто заполните анкету и получите одобрение. 
        Всего один шаг, и дом — ваш. Ставка действует весь срок до 30 лет при сумме кредита до 100 млн рублей 
        и первом взносе от 13,7%.
      </p>
      <button className="border border-orange-300 px-6 py-2 text-xs font-semibold hover:bg-orange-50 transition-colors uppercase">
        Рассчитать платёж
      </button>
    </div>
    <div className="flex-1 min-h-[250px]">
      <img 
        src={last1}
        alt="Keys" 
        className="w-full h-full object-cover"
      />
    </div>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    
    <div className="flex bg-[#F3F3F3] min-h-[380px] rounded-sm overflow-hidden">
      <div className="flex-1 p-8 flex flex-col justify-between items-start">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-black mb-4 uppercase leading-tight">
            Семейная<br/>ипотека
          </h2>
          <p className="text-gray-700 text-xs md:text-sm leading-relaxed mb-6">
            Воспользоваться программой «Семейная ипотека» возможно до 1 июля 2024 года при рождении первого ребенка или последующих детей.
          </p>
        </div>
        <button className="border border-orange-300 px-6 py-2 text-[10px] font-semibold hover:bg-orange-50 transition-colors uppercase">
          Рассчитать платёж
        </button>
      </div>
      <div className="w-[40%] md:w-[45%]">
        <img 
          src={last2} 
          alt="Family" 
          className="w-full h-full object-cover"
        />
      </div>
    </div>

    <div className="flex bg-[#F3F3F3] min-h-[380px] rounded-sm overflow-hidden">
      <div className="flex-1 p-8 flex flex-col justify-between items-start">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-black mb-4 uppercase leading-tight">
            Господдержка<br/>2023
          </h2>
          <p className="text-gray-700 text-xs md:text-sm leading-relaxed mb-6">
            Ипотеку с господдержкой могут получить граждане России, у которых есть постоянная регистрация, официальная работа и стабильный доход.
          </p>
        </div>
        <button className="border border-orange-300 px-6 py-2 text-[10px] font-semibold hover:bg-orange-50 transition-colors uppercase">
          Рассчитать платёж
        </button>
      </div>
      <div className="w-[40%] md:w-[45%]">
        <img 
          src={last3} 
          alt="Girl" 
          className="w-full h-full object-cover"
        />
      </div>
    </div>

  </div>

  <div className="flex flex-col md:flex-row bg-[#F3F3F3] overflow-hidden rounded-sm min-h-[350px]">
    <div className="flex-[1.2] p-8 md:p-12 flex flex-col justify-center items-start">
      <h2 className="text-2xl md:text-3xl font-bold text-black mb-6 uppercase tracking-tight">
        IT специалистам
      </h2>
      <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-8">
        Оформить ипотеку по сниженной ставке может гражданин России, трудоустроенный в компании, которая работает в сфере информационных технологий. 
        Возраст — от 18 до 50 лет включительно. Стаж — не менее 3 месяцев на текущем месте работы.
      </p>
      <button className="border border-orange-300 px-6 py-2 text-xs font-semibold hover:bg-orange-50 transition-colors uppercase">
        Рассчитать платёж
      </button>
    </div>
    <div className="flex-1 min-h-[250px]">
      <img 
        src={last4} 
        alt="IT team" 
        className="w-full h-full object-cover"
      />
    </div>
  </div>

</div>


<div className="max-w-7xl mx-auto px-4 py-12 font-sans bg-white">
  <div className="flex justify-between items-center mb-10">
    <h2 className="text-3xl md:text-4xl font-bold tracking-tight uppercase">
      Ответы на <span className="text-orange-400">вопросы</span>
    </h2>
    <button className="hidden md:block bg-orange-400 hover:bg-orange-500 text-black text-xs font-medium py-2 px-6 rounded-sm transition-colors">
      Перезвоните мне
    </button>
  </div>

  <div className="space-y-4">
    {[
      {
        q: "Можно ли использовать материнский капитал для первоначального взноса?",
        a: (
          <div className="space-y-4 text-sm md:text-base leading-relaxed">
            <p>Да, возможно. Если средств материнского капитала не хватает для первоначального взноса, то вы можете добавить собственные средства.</p>
            <p>После рассмотрения пакета документов банк рассчитывает сумму кредита, который он может выдать на данных условиях. После этого возможны два варианта:</p>
            <ul className="list-none space-y-2">
              <li>— увеличение максимальной суммы кредита на величину материнского капитала с автоматическим уменьшением первоначального взноса;</li>
              <li>— использование материнского капитала для первоначального взноса без увеличения суммы кредита.</li>
            </ul>
          </div>
        )
      },
      {
        q: "Нужно ли привозить бумажные документы или все можно отправить электронно?",
        a: "Для подачи заявки на ипотеку достаточно сканов или фото всех документов. Анкету на кредит также можно подписать дистанционно."
      },
      {
        q: "Есть ли требование к гражданству?",
        a: "По стандартным программам требования к гражданству нет. Ипотека с Господдержкой и Семейная ипотека распространяется только на граждан РФ."
      },
      {
        q: "Я работаю неофициально. У меня есть шанс получить ипотеку?",
        a: "Да, ипотеку получить возможно. Практические все наши банки-партнеры могут рассмотреть заявку на ипотечный кредит по двум документам, без предоставления документов о трудоустройстве. Для этого необходимо заполнить анкету, паспорт и СНИЛС."
      }
    ].map((item, index) => (
      <Accordion 
        key={index}
        disableGutters
        elevation={0}
        sx={{
          backgroundColor: '#F3F3F3',
          mb: '16px',
          '&:before': { display: 'none' },
          borderRadius: '2px !important',
        }}
      >
        <AccordionSummary
          expandIcon={
            <div className="bg-white rounded-full p-2 flex items-center justify-center shadow-sm">
              <ExpandMoreIcon sx={{ color: 'black' }} />
            </div>
          }
          sx={{
            padding: { xs: '16px', md: '24px 40px' },
            '& .MuiAccordionSummary-content': { margin: 0 }
          }}
        >
          <Typography sx={{ 
            fontWeight: 700, 
            fontSize: { xs: '1.1rem', md: '1.4rem' },
            fontFamily: 'inherit',
            lineHeight: 1.2
          }}>
            {item.q}
          </Typography>
        </AccordionSummary>
        <AccordionDetails sx={{ 
          padding: { xs: '0 16px 24px', md: '0 40px 40px' },
          color: '#333'
        }}>
          <Typography component="div" sx={{ fontFamily: 'inherit' }}>
            {item.a}
          </Typography>
        </AccordionDetails>
      </Accordion>
    ))}
  </div>
</div>
 </div>
 );
};

export default MortgageCalculator;