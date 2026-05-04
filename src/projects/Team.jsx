import React, { useState } from 'react';

import team1 from '../components/team/team1.png';
import team2 from '../components/team/team2.png';
import team3 from '../components/team/team3.png';
import team4 from '../components/team/team4.png';
import dom1 from '../components/team/dom1.png';
import dom2 from '../components/team/dom2.png';

import photo1 from '../components/team/photo1.png';
import photo2 from '../components/team/photo2.png';
import photo3 from '../components/team/photo3.png';
import photo4 from '../components/team/photo4.png';
import photo5 from '../components/team/photo5.png';
import photo6 from '../components/team/photo6.png';
import photo7 from '../components/team/photo7.png';
import photo8 from '../components/team/photo8.png';
import photo9 from '../components/team/photo9.png';


const initialTeamData = [
  { id: 1, name: 'Анфиса Давыдова', title: 'Руководитель отдела маркетинга', photo: photo1 , 
    phone: '+7 (923) 335-55-83', email: 'sorvatex@windom.com', bio: 'Эльвира Сергеева имеет многолетний опыт в сфере ипотечного кредитования и рефинансирования.' },
  { id: 2, name: 'Евгений Кабаков', title: 'Руководитель отдела продаж', photo: photo2 , 
    phone: '+7 (923) 335-55-83', email: 'sorvatex@windom.com', bio: 'Эльвира Сергеева имеет многолетний опыт в сфере ипотечного кредитования и рефинансирования.'},
  { id: 3, name: 'Эльвира Сергеева', title: 'Руководитель отдела ипотеки', photo: photo3, 
    phone: '+7 (923) 335-55-83', email: 'sorvatex@windom.com', bio: 'Эльвира Сергеева имеет многолетний опыт в сфере ипотечного кредитования и рефинансирования.' },
  { id: 4, name: 'Игорь Смирнов', title: 'Менеджер по сопровождению', photo: photo4 , 
    phone: '+7 (923) 335-55-83', email: 'sorvatex@windom.com', bio: 'Эльвира Сергеева имеет многолетний опыт в сфере ипотечного кредитования и рефинансирования.'},
  { id: 5, name: 'Иван Иванов', title: 'Менеджер по сопровождению', photo: photo5, 
    phone: '+7 (923) 335-55-83', email: 'sorvatex@windom.com', bio: 'Эльвира Сергеева имеет многолетний опыт в сфере ипотечного кредитования и рефинансирования.' },
  { id: 6, name: 'Лариса Федотова', title: 'Ведущий Юрисконсульт', photo: photo6 , 
    phone: '+7 (923) 335-55-83', email: 'sorvatex@windom.com', bio: 'Эльвира Сергеева имеет многолетний опыт в сфере ипотечного кредитования и рефинансирования.'},
  { id: 7, name: 'Алексей Кузин', title: 'Начальник участка', photo: photo7 , 
    phone: '+7 (923) 335-55-83', email: 'sorvatex@windom.com', bio: 'Эльвира Сергеева имеет многолетний опыт в сфере ипотечного кредитования и рефинансирования.'},
  { id: 8, name: 'Николай Елистратов', title: 'Прораб', photo: photo8 , 
    phone: '+7 (923) 335-55-83', email: 'sorvatex@windom.com', bio: 'Эльвира Сергеева имеет многолетний опыт в сфере ипотечного кредитования и рефинансирования.'},
  { id: 9, name: 'Фаниль Саляхиев', title: 'Прораб', photo: photo9, 
    phone: '+7 (923) 335-55-83', email: 'sorvatex@windom.com', bio: 'Эльвира Сергеева имеет многолетний опыт в сфере ипотечного кредитования и рефинансирования.'},
];

const EmployeeCard = ({ employee, onAction }) => {
  return (
    <div className="bg-white border border-gray-100 shadow-sm rounded-lg overflow-hidden group relative flex flex-col items-center p-4">
      <div className="relative w-full aspect-[3/4] mb-4 overflow-hidden rounded-md">
        <img 
          src={employee.photo} 
          alt={employee.name} 
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 rounded-md">
          <button onClick={() => onAction('info', employee)} className="w-full bg-white text-gray-800 px-4 py-2 rounded shadow hover:bg-gray-100 text-sm font-medium">Info</button>
          <button onClick={() => onAction('edit', employee)} className="w-full bg-white text-gray-800 px-4 py-2 rounded shadow hover:bg-gray-100 text-sm font-medium">Edit</button>
          <button onClick={() => onAction('delete', employee)} className="w-full bg-white text-gray-800 px-4 py-2 rounded shadow hover:bg-gray-100 text-sm font-medium">Delete</button>
        </div>
      </div>

      <div className="text-center w-full mb-4">
        <h3 className="font-bold text-lg text-gray-900 leading-tight">{employee.name}</h3>
        <p className="text-sm text-gray-600 mt-1">{employee.title}</p>
      </div>

      <div className="flex gap-2 w-full mt-auto">
        <button className="flex-1 bg-[#F19D5A] hover:bg-[#e08e4a] text-white text-xs py-2 px-3 rounded font-medium transition-colors">Написать</button>
        <button className="flex-1 bg-white hover:bg-gray-50 text-[#F19D5A] border border-[#F19D5A] text-xs py-2 px-3 rounded font-medium transition-colors">Оставить отзыв</button>
      </div>
    </div>
  );
};

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-xl max-w-lg w-full overflow-hidden transform transition-all" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h3 className="text-xl font-bold text-gray-900">{title}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l18 18"></path></svg>
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

const EditEmployeeForm = ({ employee, onSave, onCancel }) => {
  const [name, setName] = useState(employee.name);
  const [title, setTitle] = useState(employee.title);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...employee, name, title });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Имя</label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          required
        />
      </div>
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700">Должность</label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          required
        />
      </div>
      <div className="flex justify-end gap-3 pt-4">
        <button type="button" onClick={onCancel} className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-5 py-2.5 rounded-lg text-sm font-semibold transition">Отмена</button>
        <button type="submit" className="bg-[#F19D5A] hover:bg-[#e08e4a] text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition">Сохранить</button>
      </div>
    </form>
  );
};


const TeamPage = () => {
  const [teamData, setTeamData] = useState(initialTeamData);
  const [activeModal, setActiveModal] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const handleAction = (actionType, employee) => {
    setSelectedEmployee(employee);
    setActiveModal(actionType);
  };

  const closeModal = () => {
    setActiveModal(null);
    setSelectedEmployee(null);
  };

  const confirmDelete = () => {
    console.log(`Сотрудник удален: ${selectedEmployee.name}`);
    setTeamData(prevData => prevData.filter(emp => emp.id !== selectedEmployee.id));
    closeModal();
  };

  const handleSaveEdit = (updatedEmployee) => {
    console.log(`Данные обновлены для: ${updatedEmployee.name}`);
    setTeamData(prevData => 
      prevData.map(emp => emp.id === updatedEmployee.id ? updatedEmployee : emp)
    );
    closeModal();
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans overflow-x-hidden">
      
      <section className="font-sans  text-[#222] bg-white p-8 shadow-lg rounded-2xl border border-gray-100 relative z-10">
          <div className="w-full mx-auto">
            
            <h2 className="text-4xl font-bold mb-6 tracking-tight uppercase">
              НАША <span className="text-[#E69148]">КОМАНДА</span>
            </h2>

            <div className="bg-[#E69148] text-white p-4 mb-10 rounded">
              <p className="text-lg font-medium">
                <span className="font-bold">WIN DOM</span> — это люди, разделяющие красоту и комфорт загородной жизни.
              </p>
            </div>

            <div className="border  border-[#F5D5B8] p-8 relative flex flex-col md:flex-row gap-8 rounded-lg">
              
              <div className="flex-1">
                <p className="text-lg mb-12 leading-relaxed max-w-2xl text-gray-700">
                  Наши менеджеры помогут разобраться, какой дом подойдет именно вам. 
                  Подберут технологию строительства и готовый типовой проект. 
                  Или разработают индивидуальное решение по вашему запросу.
                </p>

                <div className="flex  flex-wrap gap-12">
                  
                  <div className="flex gap-4 items-start w-[320px]">
                    <img 
                      src={team1}
                      alt="Игорь Захаров" 
                      className="w-[140px] h-[180px] object-cover  rounded"
                    />
                    <div className="flex flex-col justify-between h-[180px] py-2">
                      <h3 className="text-xl font-bold leading-tight uppercase text-gray-900">
                        ИГОРЬ<br />ЗАХАРОВ
                      </h3>
                      <div className="bg-[#E69148] text-white text-sm px-3 py-2 w-fit rounded shadow-sm">
                        Руководитель проекта
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start w-[320px]">
                    <img 
                      src={team2}
                      alt="Луиза Назипова" 
                      className="w-[140px] h-[180px] object-cover  rounded"
                    />
                    <div className="flex flex-col justify-between h-[180px] py-2">
                      <h3 className="text-xl font-bold leading-tight uppercase text-gray-900">
                        ЛУИЗА<br />НАЗИПОВА
                      </h3>
                      <div className="bg-[#E69148] text-white text-sm px-3 py-2 w-fit rounded shadow-sm">
                        Главный архитектор
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              <div className="md:w-1/3 flex justify-end">
                <img 
                  src={dom1}
                  alt="House" 
                  className="w-full max-w-[300px] h-auto object-cover rounded-md shadow-md"
                />
              </div>

            </div>
          </div>
        </section>
      <main className="max-w-7xl mx-auto px-6 py-12 md:py-16 relative">
        <div className="absolute inset-y-0 left-0 w-20 bg-[#F19D5A] -z-10 transform -translate-x-full"></div>
        <div className="absolute inset-y-0 right-0 w-20 bg-[#F19D5A] -z-10 transform translate-x-full"></div>

        <div className="bg-white p-8 md:p-12 shadow-lg rounded-2xl border border-gray-100 relative mb-16 z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-950 mb-12 tracking-tight text-center">Наша Команда</h1>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamData.map(employee => (
              <EmployeeCard key={employee.id} employee={employee} onAction={handleAction} />
            ))}
          </div>
        </div>

        <section className="font-sans text-[#222] bg-white p-8 shadow-lg rounded-2xl border border-gray-100 relative z-10">
          <div className="w-full mx-auto">
            
            

            <div className="border items-center border-[#F5D5B8] p-8 relative flex flex-col md:flex-row gap-8 rounded-lg">
              
              <div className="md:w-1/3 flex justify-end">
                <img 
                  src={dom2} 
                  alt="House" 
                  className="w-full max-w-[300px] h-auto object-cover rounded-md shadow-md"
                />
              </div>
              <div className="flex-1">
                <p className="text-lg mb-12 leading-relaxed max-w-2xl text-gray-700">
                  Наши менеджеры помогут разобраться, какой дом подойдет именно вам. 
                  Подберут технологию строительства и готовый типовой проект. 
                  Или разработают индивидуальное решение по вашему запросу.
                </p>

                <div className="flex flex-wrap gap-12">
                  
                  <div className="flex gap-4 items-start w-[320px]">
                    <img 
                      src={team3}
                      alt="Игорь Захаров" 
                      className="w-[140px] h-[180px] object-cover grayscale rounded"
                    />
                    <div className="flex flex-col justify-between h-[180px] py-2">
                      <h3 className="text-xl font-bold leading-tight uppercase text-gray-900">
                        Расул <br></br> мухарямов
                      </h3>
                      <div className="bg-[#E69148] text-white text-sm px-3 py-2 w-fit rounded shadow-sm">
                        Руководитель проекта
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start w-[320px]">
                    <img 
                      src={team4}
                      alt="Луиза Назипова" 
                      className="w-[140px] h-[180px] object-cover grayscale rounded"
                    />
                    <div className="flex flex-col justify-between h-[180px] py-2">
                      <h3 className="text-xl font-bold leading-tight uppercase text-gray-900">
                       дмитрий<br></br> ваганов
                      </h3>
                      <div className="bg-[#E69148] text-white text-sm px-3 py-2 w-fit rounded shadow-sm">
                        Главный архитектор
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              

            </div>
          </div>
        </section>
      </main>

      <Modal 
        isOpen={activeModal === 'info'} 
        onClose={closeModal} 
        title={`Информация о: ${selectedEmployee?.name || ''}`}
      >
        {selectedEmployee && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <img src={selectedEmployee.photo} alt={selectedEmployee.name} className="w-20 h-20 rounded-full object-cover border border-gray-200" />
              <div>
                <p className="font-semibold text-lg">{selectedEmployee.name}</p>
                <p className="text-sm text-gray-600">{selectedEmployee.title}</p>
              </div>
            </div>
            <div className="border-t border-gray-100 pt-4 space-y-2 text-sm">
              <p><strong>Контакты:</strong></p>
              <p className="text-gray-700">{selectedEmployee.phone || 'Телефон не указан'}</p>
              <p className="text-gray-700">{selectedEmployee.email || 'Email не указан'}</p>
              <p className="pt-2"><strong>Био:</strong></p>
              <p className="text-gray-600 leading-relaxed">{selectedEmployee.bio || 'Информация не заполнена.'}</p>
            </div>
            <div className="pt-4 flex justify-end">
              <button onClick={closeModal} className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-5 py-2.5 rounded-lg text-sm font-semibold transition">Закрыть</button>
            </div>
          </div>
        )}
      </Modal>

      <Modal 
        isOpen={activeModal === 'delete'} 
        onClose={closeModal} 
        title="Удалить сотрудника?"
      >
        <div className="space-y-6">
          <div className="flex items-center gap-4 p-4 bg-red-50 text-red-700 rounded-lg border border-red-100">
            <svg className="w-10 h-10 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
            <p className="text-sm">Вы уверены, что хотите удалить <strong>{selectedEmployee?.name}</strong> из списка команды? Это действие необратимо.</p>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button onClick={closeModal} className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-5 py-2.5 rounded-lg text-sm font-semibold transition">Отмена</button>
            <button onClick={confirmDelete} className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition">Удалить</button>
          </div>
        </div>
      </Modal>

      <Modal 
        isOpen={activeModal === 'edit'} 
        onClose={closeModal} 
        title={`Редактирование: ${selectedEmployee?.name || ''}`}
      >
        {selectedEmployee && (
          <EditEmployeeForm 
            employee={selectedEmployee} 
            onSave={handleSaveEdit} 
            onCancel={closeModal} 
          />
        )}
      </Modal>
    </div>
  );
};

export default TeamPage;