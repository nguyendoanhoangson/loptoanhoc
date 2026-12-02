import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Calculator,
  Play,
  CheckCircle2,
  User,
  Sun,
  Moon,
  Cpu
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { BOY_EXPLORER_IMAGE, GIRL_EXPLORER_IMAGE } from '../data/subjectsAndServers';
import { AppThemeMode, CharacterGender } from '../types/game';
import { soundManager } from '../utils/sound';
import { THEME_MODE_META, getThemePalette } from '../utils/themePalettes';

export const WelcomeView: React.FC = () => {
  const {
    profile,
    firebaseUser,
    completeOnboarding,
    updateUserProfile
  } = useGame();

  const [explorerName, setExplorerName] = useState('');
  const [nameError, setNameError] = useState('');
  const [selectedGender, setSelectedGender] = useState<CharacterGender>(
    profile.characterGender !== 'unset' ? profile.characterGender : 'boy'
  );

  const palette = getThemePalette(profile.theme);

  const modeIcons: Record<AppThemeMode, React.ReactNode> = {
    light: <Sun className="w-4 h-4" />,
    dark: <Moon className="w-4 h-4" />,
    modern: <Cpu className="w-4 h-4" />
  };

  const handleStartAdventure = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleaned = explorerName.trim();
    if (cleaned.length < 2) {
      setNameError('Hãy nhập tên của bạn (ít nhất 2 ký tự) nhé!');
      return;
    }
    setNameError('');
    await completeOnboarding({
      displayName: cleaned,
      characterGender: selectedGender,
      subjectId: 'math',
      theme: profile.theme
    });
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-hidden">
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
        {/* Top Greeting Header */}
        <div className={`text-center max-w-3xl mx-auto rounded-3xl px-6 py-5 ${palette.card}`}>
          <div className={`inline-flex items-center gap-2 text-xs sm:text-sm font-bold ${palette.accentText} mb-2`}>
            <Calculator className="w-4 h-4 text-rose-500" />
            <span>
              Thế Giới Phiêu Lưu Toán Học {profile.gameName?.trim() || 'Mathquiz'} · Dành Cho Học Sinh
            </span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight leading-tight bg-gradient-to-r from-orange-500 via-rose-500 to-violet-500 bg-clip-text text-transparent text-balance">
            Chào mừng Nhà Thám Hiểm Toán Học!
          </h1>
          <p className={`text-xs sm:text-sm ${palette.mutedText} mt-1.5`}>
            Nhập tên, chọn nhân vật và độ sáng giao diện trên cùng một trang để bắt đầu ngay.
          </p>
        </div>

        {/* Single-Page Onboarding Card: Name + Both Characters + 3-Mode Brightness */}
        <motion.form
          onSubmit={handleStartAdventure}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-3xl overflow-hidden ${palette.card}`}
        >
          <div className={`h-2 w-full bg-gradient-to-r ${palette.topStripe}`} />

          <div className="p-5 sm:p-8 space-y-6">
            {/* Row 1: Explorer Name Input + Brightness Mode */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-7">
                <label className={`block text-sm font-bold ${palette.headingText} mb-2`}>
                  1. Tên Nhà Thám Hiểm của bạn
                </label>
                <div className="relative">
                  <User className="w-5 h-5 text-rose-500 absolute left-4 top-3.5" />
                  <input
                    type="text"
                    autoFocus
                    maxLength={40}
                    value={explorerName}
                    onChange={(e) => {
                      setExplorerName(e.target.value);
                      if (nameError) setNameError('');
                    }}
                    placeholder="Ví dụ: Bé Bông, Minh Khôi, Sóc Nhí..."
                    className={`w-full pl-12 pr-4 py-3.5 rounded-2xl text-base font-semibold focus:outline-none transition-colors ${palette.input}`}
                  />
                </div>
                {nameError && (
                  <p className="text-xs font-semibold text-rose-500 mt-2">{nameError}</p>
                )}
                {!firebaseUser && (
                  <p className="text-xs font-semibold text-rose-500 mt-1.5">
                    (Đăng nhập tài khoản để đồng bộ tiến trình học Toán trên mọi thiết bị!)
                  </p>
                )}
              </div>

              <div className="lg:col-span-5">
                <label className={`block text-sm font-bold ${palette.headingText} mb-2`}>
                  Độ sáng giao diện
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {THEME_MODE_META.map((mode) => {
                    const active = profile.theme === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => {
                          soundManager.playClick();
                          updateUserProfile({ theme: mode.id });
                        }}
                        className={`flex items-center justify-center gap-1.5 py-3.5 px-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                          active
                            ? `${palette.navActive} ring-2 ring-amber-300/60`
                            : palette.subCard
                        }`}
                      >
                        {modeIcons[mode.id]}
                        <span>{mode.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
                <p className={`text-[11px] ${palette.mutedText} mt-1.5`}>
                  3 chế độ: Sáng, Tối và Hiện đại.
                </p>
              </div>
            </div>

            {/* Row 2: Both Characters Side-by-Side on the Same Page */}
            <div>
              <div className={`text-sm font-bold ${palette.headingText} mb-3`}>
                2. Chọn nhân vật đồng hành (Nam / Nữ)
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Boy Explorer */}
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    setSelectedGender('boy');
                  }}
                  className={`group text-left rounded-2xl p-4 transition-all cursor-pointer flex items-center gap-4 ${
                    selectedGender === 'boy'
                      ? `${palette.doneSubCard} ring-2 ring-cyan-400 shadow-lg`
                      : `${palette.subCard}`
                  }`}
                >
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden shrink-0 bg-gradient-to-br from-sky-100 to-teal-100">
                    <img
                      src={BOY_EXPLORER_IMAGE}
                      alt="Nhân vật Nam"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {selectedGender === 'boy' && (
                      <span className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-cyan-500 text-slate-950 flex items-center justify-center shadow">
                        <CheckCircle2 className="w-4 h-4" />
                      </span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <h2 className={`font-display font-extrabold text-lg sm:text-xl ${palette.headingText}`}>
                      Nam
                    </h2>
                  </div>
                </button>

                {/* Girl Explorer */}
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    setSelectedGender('girl');
                  }}
                  className={`group text-left rounded-2xl p-4 transition-all cursor-pointer flex items-center gap-4 ${
                    selectedGender === 'girl'
                      ? `${palette.doneSubCard} ring-2 ring-pink-400 shadow-lg`
                      : `${palette.subCard}`
                  }`}
                >
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden shrink-0 bg-gradient-to-br from-pink-100 to-amber-100">
                    <img
                      src={GIRL_EXPLORER_IMAGE}
                      alt="Nhân vật Nữ"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {selectedGender === 'girl' && (
                      <span className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-pink-500 text-white flex items-center justify-center shadow">
                        <CheckCircle2 className="w-4 h-4" />
                      </span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <h2 className={`font-display font-extrabold text-lg sm:text-xl ${palette.headingText}`}>
                      Nữ
                    </h2>
                  </div>
                </button>
              </div>
            </div>

            {/* Row 3: Start CTA */}
            <div className="pt-3 border-t border-current/10 flex justify-end">
              <button
                type="submit"
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl font-display font-extrabold text-base transition-transform hover:-translate-y-0.5 cursor-pointer ${palette.primaryBtn}`}
              >
                <Play className="w-5 h-5 fill-current" />
                <span>Bắt đầu chinh phục Toán học!</span>
              </button>
            </div>
          </div>
        </motion.form>
      </div>
    </div>
  );
};
