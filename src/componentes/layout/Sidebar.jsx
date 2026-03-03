import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FiHome, 
  FiUsers, 
  FiPlus, 
  FiSettings, 
  FiHelpCircle,
  FiX,
  FiMenu,
  FiChevronLeft,
  FiChevronRight
} from 'react-icons/fi';
import logo from '../../assets/logo.png';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const location = useLocation();

  const menuItems = [
    { to: '/', icon: FiHome, label: 'Dashboard', info: 'Visão geral do sistema' },
    { to: '/funcionarios', icon: FiUsers, label: 'Funcionários', info: 'Gerenciar funcionários' },
    { to: '/criar', icon: FiPlus, label: 'Criar Cartão', info: 'Adicionar novo cartão' },
    { to: '/configuracoes', icon: FiSettings, label: 'Configurações', info: 'Ajustes do sistema' },
    { to: '/ajuda', icon: FiHelpCircle, label: 'Ajuda', info: 'Suporte e documentação' },
  ];

  return (
    <>
      {/* Overlay para mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-white shadow-2xl z-50 transition-all duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${isOpen ? 'w-64' : 'lg:w-20'}`}
      >
        <div className="flex flex-col h-full">
          {/* Header do Sidebar - Logo centralizado e maior */}
          <div className={`flex items-center ${isOpen ? 'justify-center p-6 relative' : 'justify-center py-6'} border-b border-gray-200`}>
            {isOpen ? (
              <>
                <div className="flex items-center justify-center flex-1">
                  <img src={logo} alt="Alpha Marine" className="w-30 h-30 object-contain" />
                </div>
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                  <button
                    onClick={toggleSidebar}
                    className="hidden lg:flex p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    title="Ocultar Menu"
                  >
                    <FiChevronLeft className="w-5 h-5 text-gray-600" />
                  </button>
                  <button
                    onClick={toggleSidebar}
                    className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    title="Fechar Menu"
                  >
                    <FiX className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              </>
            ) : (
              <>
                <img src={logo} alt="Alpha Marine" className="w-14 h-14 object-contain" />
                <button
                  onClick={toggleSidebar}
                  className="absolute -right-3 top-7 hidden lg:flex items-center justify-center w-6 h-6 bg-white rounded-full border border-gray-300 shadow-md hover:shadow-lg transition-all"
                  title="Mostrar Menu"
                >
                  <FiChevronRight className="w-3 h-3 text-gray-600" />
                </button>
              </>
            )}
          </div>

          {/* Menu Items */}
          <nav className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.to;
                
                // Quando menu fechado, mostrar apenas ícones
                if (!isOpen) {
                  return (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className={`flex items-center justify-center p-3 rounded-lg transition-all group ${
                          isActive
                            ? 'bg-[#ef4607] text-white shadow-lg'
                            : 'text-gray-700 hover:bg-[#ef4607]/10 hover:text-[#ef4607]'
                        }`}
                        title={item.label}
                      >
                        <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-500 group-hover:text-[#ef4607]'}`} />
                      </Link>
                    </li>
                  );
                }

                // Quando menu aberto, mostrar ícone + texto
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      onClick={() => {
                        if (window.innerWidth < 1024) {
                          toggleSidebar();
                        }
                      }}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all group ${
                        isActive
                          ? 'bg-[#ef4607] text-white shadow-lg'
                          : 'text-gray-700 hover:bg-[#ef4607]/10 hover:text-[#ef4607]'
                      }`}
                    >
                      <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-500 group-hover:text-[#ef4607]'}`} />
                      <div className="flex-1">
                        <div className="font-medium">{item.label}</div>
                        {/* Texto da info com cor branca apenas quando ativo */}
                        <div className={`text-xs ${
                          isActive 
                            ? 'text-white/90'  // Cor branca com 90% de opacidade quando ativo
                            : 'text-gray-500'  // Cor cinza quando não ativo
                        }`}>
                          {item.info}
                        </div>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Footer do Sidebar (apenas quando aberto) */}
          {isOpen && (
            <div className="p-4 border-t border-gray-200">
              <div className="bg-[#ef4607]/10 rounded-lg p-4">
                <p className="text-sm font-medium text-gray-800 mb-1">
                  Sistema de Cartão Digital
                </p>
                <p className="text-xs text-gray-600">
                  Versão 1.0.0
                </p>
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Botão para abrir sidebar em mobile */}
      {!isOpen && (
        <button
          onClick={toggleSidebar}
          className="fixed top-4 left-4 z-30 lg:hidden p-3 bg-white rounded-lg shadow-lg hover:shadow-xl transition-all"
        >
          <FiMenu className="w-6 h-6 text-gray-700" />
        </button>
      )}
    </>
  );
};

export default Sidebar;