import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Home,
  Gamepad2,
  Map,
  Shirt,
  BookOpen,
  BarChart3,
  Award,
  Settings,
  LogIn,
  UserPlus,
  Pencil,
  Lock,
  PanelLeft
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { AppPage } from '../types/game';
import { ExplorerAvatar } from './ExplorerAvatar';
import { BrandLogoBadge } from './BrandLogo';
import { BrandEditorModal } from './BrandEditorModal';
import { getThemePalette } from '../utils/themePalettes';
import { soundManager } from '../utils/sound';

export const Navbar: React.FC = () => {
  const {
    profile,
    mistakes,
    currentPage,
    isGuest,
    customBrandAvatar,
    navigateTo,
    openAuthPage,
    updateGameBranding
  } = useGame();
  const [isBrandModalOpen, setIsBrandModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const isAuthScreen = currentPage === 'auth';
  const brandName = isAuthScreen ? 'Mathquiz' : profile.gameName?.trim() || 'Mathquiz';
  const activeLogoId = isAuthScreen ? 'calculator' : profile.gameLogoId || 'calculator';
  const activeCustomAvatar = isAuthScreen
    ? null
    : customBrandAvatar || profile.customBrandAvatar || null;
  const palette = getThemePalette(profile.theme);

  const unmasteredCount = Object.values(mistakes).filter((m) => !m.mastered).length;
  const showMenuToggle = currentPage !== 'welcome' && currentPage !== 'auth';

  const navItems: {
    id: AppPage;
    label: string;
    icon: React.ReactNode;
    badge?: number;
    guestLocked?: boolean;
  }[] = [
    { id: 'home', label: 'Trang chủ', icon: <Home className="w-4 h-4" /> },
    { id: 'games', label: 'Trò chơi', icon: <Gamepad2 className="w-4 h-4" /> },
    { id: 'map', label: 'Ôn tập', icon: <Map className="w-4 h-4" /> },
    { id: 'wardrobe', label: 'Trang phục', icon: <Shirt className="w-4 h-4" /> },
    {
      id: 'mistakes',
      label: 'Sổ tay',
      icon: <BookOpen className="w-4 h-4" />,
      badge: unmasteredCount > 0 ? unmasteredCount : undefined
    },
    { id: 'analytics', label: 'Thống kê', icon: <BarChart3 className="w-4 h-4" />, guestLocked: true }
  ];

  const handleDrawerNav = (page: AppPage) => {
    setIsDrawerOpen(false);
    navigateTo(page);
  };

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen]);

  const toggleBtnClass = isDrawerOpen
    ? palette.navActive
    : profile.theme === 'light'
    ? 'bg-slate-100 hover:bg-slate-200/90 text-slate-700 border border-slate-200/80'
    : 'bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700';

  return (
    <>
      <header className={`sticky top-0 z-40 ${palette.navbar} backdrop-blur-md transition-colors`}>
        <div className={`h-1.5 w-full bg-gradient-to-r ${palette.topStripe}`} />
        <div className="w-full h-16 px-2.5 sm:px-4 flex items-center justify-between gap-4">
          {/* Left Zone: Circular PanelLeft Sidebar Toggle Icon + Brand */}
          <div className="flex items-center gap-2 shrink-0">
            {showMenuToggle && (
              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  setIsDrawerOpen((prev) => !prev);
                }}
                aria-label={isDrawerOpen ? 'Đóng thanh điều hướng' : 'Mở thanh điều hướng'}
                aria-expanded={isDrawerOpen}
                title={isDrawerOpen ? 'Thu gọn thanh bên' : 'Mở rộng thanh bên'}
                className={`w-9 h-9 rounded-full inline-flex items-center justify-center transition-all cursor-pointer shrink-0 ${toggleBtnClass}`}
              >
                <PanelLeft className="w-[18px] h-[18px]" strokeWidth={1.9} />
              </button>
            )}

            {isAuthScreen ? (
              <div className="w-9 h-9 rounded-xl overflow-hidden shrink-0">
                <BrandLogoBadge logoId="calculator" customImage={null} />
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setIsBrandModalOpen(true)}
                title="Bấm để sửa ảnh đại diện / logo"
                aria-label="Sửa ảnh đại diện / logo"
                className="group relative w-9 h-9 rounded-xl overflow-hidden shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <BrandLogoBadge
                  logoId={activeLogoId}
                  customImage={activeCustomAvatar}
                  className="transition-transform duration-200 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-slate-950/55 backdrop-blur-[1px] flex items-center justify-center text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150">
                  <Pencil className="w-4 h-4" strokeWidth={2.3} />
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                if (!isAuthScreen) {
                  navigateTo(currentPage === 'welcome' ? 'welcome' : 'home');
                }
              }}
              title={isAuthScreen ? 'Mathquiz' : 'Về trang chủ'}
              className={`text-left focus:outline-none whitespace-nowrap ${
                isAuthScreen ? 'cursor-default' : 'cursor-pointer'
              }`}
            >
              <span
                className={`font-display font-extrabold text-lg tracking-tight ${palette.headingText} max-w-[155px] sm:max-w-[205px] truncate leading-none block ${
                  isAuthScreen ? '' : 'hover:text-rose-500 transition-colors'
                }`}
              >
                {brandName}
              </span>
            </button>
          </div>

          {/* Right Zone: Player Actions & Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {showMenuToggle && (
              <button
                onClick={() => navigateTo('badges')}
                title={isGuest ? 'Huy hiệu & Danh hiệu (Đăng nhập để mở khóa)' : 'Huy hiệu & Danh hiệu'}
                className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-colors cursor-pointer whitespace-nowrap ${
                  isGuest ? `${palette.subCard} opacity-80 hover:border-rose-400` : palette.badgeBg
                }`}
              >
                {isGuest ? <Lock className="w-3.5 h-3.5 text-rose-500" /> : <Award className="w-3.5 h-3.5" />}
                <span className="text-xs font-bold font-mono-num">
                  {profile.xp.toLocaleString('vi-VN')} XP
                </span>
              </button>
            )}

            {showMenuToggle ? (
              <div className="flex items-center gap-1.5">
                {isGuest && (
                  <button
                    type="button"
                    onClick={() => openAuthPage('login')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 hover:brightness-105 text-white font-bold text-xs shadow-xs transition-all cursor-pointer whitespace-nowrap"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>Đăng nhập</span>
                  </button>
                )}
                <button
                  onClick={() => navigateTo('profile')}
                  title="Hồ sơ cá nhân"
                  className={`flex items-center gap-2 px-2 py-1 rounded-xl border transition-colors cursor-pointer ${
                    currentPage === 'profile'
                      ? 'border-rose-400 bg-rose-500/15 text-rose-500'
                      : palette.subCard
                  }`}
                >
                  <ExplorerAvatar
                    gender={profile.characterGender}
                    hat={profile.wardrobeHat}
                    outfit={profile.wardrobeOutfit}
                    accessory="none"
                    hairColor={profile.wardrobeHairColor}
                    size="sm"
                    className="!w-7 !h-7"
                  />
                  <span className={`text-xs font-bold hidden sm:inline max-w-[90px] truncate ${palette.headingText}`}>
                    {profile.displayName}
                  </span>
                </button>

                <button
                  onClick={() => navigateTo('settings')}
                  title="Cài đặt"
                  className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                    currentPage === 'settings'
                      ? 'border-rose-400 bg-rose-500/15 text-rose-500'
                      : palette.subCard
                  }`}
                >
                  <Settings className="w-4 h-4" />
                </button>
              </div>
            ) : isGuest ? (
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() => openAuthPage('login')}
                  className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-500 hover:brightness-105 text-slate-950 font-bold text-xs sm:text-sm shadow-sm shadow-teal-500/25 transition-all cursor-pointer whitespace-nowrap"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Đăng nhập</span>
                </button>
                <button
                  type="button"
                  onClick={() => openAuthPage('register')}
                  className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 hover:brightness-105 text-white font-bold text-xs sm:text-sm shadow-sm shadow-rose-500/25 transition-all cursor-pointer whitespace-nowrap"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Đăng ký</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 sm:gap-2">
                {currentPage === 'welcome' && (
                  <button
                    type="button"
                    onClick={() => openAuthPage('login')}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer whitespace-nowrap ${palette.subCard}`}
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Đăng nhập</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => navigateTo('home')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 hover:brightness-105 text-slate-950 font-bold text-xs sm:text-sm transition-all cursor-pointer whitespace-nowrap"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Vào game</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Left Collapsible Sidebar Drawer (slides smoothly in & out via the PanelLeft icon) */}
      <AnimatePresence>
        {showMenuToggle && isDrawerOpen && (
          <div
            className="fixed inset-x-0 top-[70px] bottom-0 z-30 flex"
            role="dialog"
            aria-modal="true"
            aria-label="Bảng chọn mục Mathquiz"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: profile.reducedMotion ? 0 : 0.2 }}
              className="fixed inset-x-0 top-[70px] bottom-0 bg-slate-950/45 backdrop-blur-[2px]"
              onClick={() => setIsDrawerOpen(false)}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={
                profile.reducedMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 360, damping: 34 }
              }
              className={`relative z-10 w-68 max-w-[82vw] h-full ${palette.drawerBg} backdrop-blur-xl shadow-2xl flex flex-col justify-between overflow-y-auto`}
            >
              <div>
                <div className="p-3 space-y-1.5">
                  <div className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${palette.mutedText}`}>
                    Bảng chọn mục
                  </div>
                  {navItems.map((item) => {
                    const lockedForGuest = isGuest && Boolean(item.guestLocked);
                    const isActive =
                      !lockedForGuest &&
                      (currentPage === item.id ||
                        (item.id === 'map' && currentPage === 'world_levels'));
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleDrawerNav(item.id)}
                        className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                          isActive
                            ? palette.navActive
                            : lockedForGuest
                            ? `${palette.inactiveTab} opacity-65`
                            : palette.inactiveTab
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          {item.icon}
                          <span>{item.label}</span>
                        </span>
                        <span className="flex items-center gap-1.5">
                          {lockedForGuest && <Lock className="w-3.5 h-3.5 text-rose-500" />}
                          {item.badge !== undefined && (
                            <span
                              className={`px-2 py-0.5 text-[11px] font-mono-num font-bold rounded-md ${
                                isActive ? 'bg-white/25 text-white' : 'bg-rose-500/20 text-rose-500'
                              }`}
                            >
                              {item.badge}
                            </span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => handleDrawerNav('badges')}
                    className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                      currentPage === 'badges'
                        ? palette.navActive
                        : isGuest
                        ? `${palette.inactiveTab} opacity-65`
                        : palette.inactiveTab
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Award className="w-4 h-4" />
                      <span>Huy hiệu & Danh hiệu</span>
                    </span>
                    {isGuest && <Lock className="w-3.5 h-3.5 text-rose-500" />}
                  </button>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {!isAuthScreen && isBrandModalOpen && (
        <BrandEditorModal
          isOpen={isBrandModalOpen}
          initialGameName={brandName}
          initialLogoId={activeLogoId}
          initialCustomAvatar={activeCustomAvatar}
          onClose={() => setIsBrandModalOpen(false)}
          onSave={updateGameBranding}
        />
      )}
    </>
  );
};
