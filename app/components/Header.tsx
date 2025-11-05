"use client";

import React from "react";
import {
  Navbar,
  NavbarBrand,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
  NavbarContent,
  NavbarItem,
  Link,
  Button,
} from "@heroui/react";

export const StomDentLogo = () => {
  return (
    <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-md">
      <span className="text-white font-bold text-sm">SD</span>
    </div>
  );
};

// Красивая иконка меню (бургер)
const MenuIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-gray-700">
    <path d="M3 12H21M3 6H21M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

// Красивая иконка закрытия (крестик)
const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-gray-700">
    <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

// Медицинские иконки
const MedicalIcons = {
  home: "🦷",
  about: "👨‍⚕️",
  services: "💊",
  contacts: "📞",
  login: "🔐"
};

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  // Блокировка скролла при открытом меню
  React.useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.style.overflow = 'unset';
  };

  return (
    <Navbar 
      isBordered 
      isMenuOpen={isMenuOpen}
      onMenuOpenChange={setIsMenuOpen}
      className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50 py-3"
      shouldHideOnScroll={false}
      maxWidth="2xl"
    >
      {/* Мобильное меню - кастомный бургер с иконками */}
      <NavbarContent className="sm:hidden" justify="start">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label={isMenuOpen ? "Закрыть меню" : "Открыть меню"}
        >
          {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </NavbarContent>

      {/* Логотип для мобильных */}
      <NavbarContent className="sm:hidden" justify="center">
        <NavbarBrand className="max-w-[140px]">
          <StomDentLogo />
          <p className="font-bold text-gray-900 ml-2 text-sm truncate">StomDent</p>
        </NavbarBrand>
      </NavbarContent>

      {/* Десктопное меню */}
      <NavbarContent className="hidden sm:flex" justify="start">
        <NavbarBrand className="lg:mr-12 md:mr-6">
          <StomDentLogo />
          <p className="font-bold text-gray-900 ml-3 lg:text-xl md:text-lg">StomDent</p>
        </NavbarBrand>
      </NavbarContent>

      {/* Центральная навигация для ПК */}
      <NavbarContent className="hidden sm:flex lg:gap-8 md:gap-4" justify="center">
        <NavbarItem>
          <Link 
            color="foreground" 
            href="/" 
            className="text-gray-700 hover:text-cyan-600 transition-colors duration-200 font-medium lg:text-base md:text-sm py-2 lg:px-3 md:px-2 rounded-lg hover:bg-cyan-50"
          >
            Главная
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link 
            color="foreground" 
            href="/about" 
            className="text-gray-700 hover:text-cyan-600 transition-colors duration-200 font-medium lg:text-base md:text-sm py-2 lg:px-3 md:px-2 rounded-lg hover:bg-cyan-50"
          >
            О клинике
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link 
            color="foreground" 
            href="/services" 
            className="text-gray-700 hover:text-cyan-600 transition-colors duration-200 font-medium lg:text-base md:text-sm py-2 lg:px-3 md:px-2 rounded-lg hover:bg-cyan-50"
          >
            Услуги
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link 
            color="foreground" 
            href="/contacts" 
            className="text-gray-700 hover:text-cyan-600 transition-colors duration-200 font-medium lg:text-base md:text-sm py-2 lg:px-3 md:px-2 rounded-lg hover:bg-cyan-50"
          >
            Контакты
          </Link>
        </NavbarItem>
      </NavbarContent>

      {/* Правая часть - кнопка входа (скрыта на мобильных) */}
      <NavbarContent className="hidden sm:flex" justify="end">
        <NavbarItem>
          <Button 
            as={Link} 
            color="primary" 
            href="/login" 
            variant="solid" 
            className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 lg:text-sm md:text-xs lg:px-6 md:px-4 lg:py-2.5 md:py-2 h-auto rounded-xl font-semibold hover:scale-105 transform"
            size="md"
          >
            Записаться
          </Button>
        </NavbarItem>
      </NavbarContent>

      {/* Мобильное выпадающее меню */}
      <NavbarMenu className="bg-white/95 backdrop-blur-md fixed top-0 left-0 w-full h-screen z-50 pt-16 px-4">
        {/* Кнопка закрытия вверху меню */}
        <div className="absolute top-4 left-4">
          <button
            onClick={closeMenu}
            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Закрыть меню"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="flex flex-col h-full">
          <div className="flex-1">
            {[
              { name: "Главная", href: "/", icon: MedicalIcons.home },
              { name: "О клинике", href: "/about", icon: MedicalIcons.about },
              { name: "Услуги", href: "/services", icon: MedicalIcons.services },
              { name: "Контакты", href: "/contacts", icon: MedicalIcons.contacts }
            ].map((item) => (
              <NavbarMenuItem key={item.name} className="border-b border-gray-100 last:border-b-0">
                <Link
                  className="w-full py-4 text-gray-700 hover:text-cyan-600 transition-colors duration-200 text-base font-medium flex items-center gap-3 hover:bg-cyan-50 rounded-lg px-3"
                  href={item.href}
                  onPress={closeMenu}
                >
                  <span className="text-lg">{item.icon}</span>
                  {item.name}
                </Link>
              </NavbarMenuItem>
            ))}
          </div>
          
          {/* Кнопка записи в мобильном меню */}
          <div className="pb-6 pt-4 border-t border-gray-200 px-2">
            <Button 
              as={Link} 
              color="primary" 
              href="/login" 
              variant="solid" 
              className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white w-full py-3 text-base font-semibold rounded-xl shadow-lg transition-all duration-300"
              onPress={closeMenu}
              size="sm"
            >
              {MedicalIcons.login} Записаться
            </Button>
          </div>
        </div>
      </NavbarMenu>
    </Navbar>
  );
}