import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Lock,
  CheckCircle2,
  Star,
  Play,
  Compass,
  Crown,
  Calculator,
  Divide,
  Percent,
  Variable,
  Sigma,
  Triangle,
  Box,
  BarChart3,
  RotateCcw,
  Map as MapIcon,
  Sparkles
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { WORLDS } from '../data/worlds';
import { WorldMetadata } from '../types/game';
import { getThemePalette } from '../utils/themePalettes';
import { soundManager } from '../utils/sound';

type DomainFilter = 'all' | 'arithmetic' | 'algebra' | 'geometry' | 'applied';

export const WorldMapView: React.FC = () => {
  const { profile, levels, selectWorld, startLevelQuiz } = useGame();
  const [filter, setFilter] = useState<DomainFilter>('all');
  const palette = getThemePalette(profile.theme);

  const getWorldIcon = (iconName: string) => {
    const cls = 'w-5 h-5';
    switch (iconName) {
      case 'Calculator':
        return <Calculator className={cls} />;
      case 'Divide':
        return <Divide className={cls} />;
      case 'Percent':
        return <Percent className={cls} />;
      case 'Variable':
        return <Variable className={cls} />;
      case 'Sigma':
        return <Sigma className={cls} />;
      case 'Compass':
        return <Compass className={cls} />;
      case 'Triangle':
        return <Triangle className={cls} />;
      case 'Box':
        return <Box className={cls} />;
      case 'BarChart3':
        return <BarChart3 className={cls} />;
      default:
        return <Crown className={cls} />;
    }
  };

  const getWorldStatus = (world: WorldMetadata) => {
    const isUnlocked = profile.unlockedLevels >= world.startLevelId;
    let completedLevels = 0;
    let totalStars = 0;
    let nextPlayableLevel = world.startLevelId;

    for (let id = world.startLevelId; id <= world.endLevelId; id++) {
      if (levels[id]?.completed) {
        completedLevels++;
      }
      totalStars += levels[id]?.stars ?? 0;
      if (id <= profile.unlockedLevels && !levels[id]?.completed) {
        nextPlayableLevel = id;
      }
    }
    if (completedLevels === 10) {
      nextPlayableLevel = world.endLevelId;
    }

    const isCompleted = completedLevels === 10;
    return {
      isUnlocked,
      isCompleted,
      completedLevels,
      totalLevels: 10,
      totalStars,
      maxStars: 30,
      nextPlayableLevel
    };
  };

  const displayedWorlds: WorldMetadata[] =
    filter === 'all' ? WORLDS : WORLDS.filter((w) => w.domain === filter);

  const mathCompleted = Object.entries(levels)
    .filter(([id, l]) => Number(id) <= 100 && l.completed)
    .length;
  const mathStars = Object.entries(levels)
    .filter(([id]) => Number(id) <= 100)
    .reduce((s, [, l]) => s + l.stars, 0);

  const isDarkSurface = profile.theme === 'dark' || profile.theme === 'modern';

  const renderWorldCard = (world: WorldMetadata, idx: number) => {
    const status = getWorldStatus(world);
    const progressPct = Math.round((status.completedLevels / status.totalLevels) * 100);

    return (
      <motion.div
        initial={profile.reducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, delay: profile.reducedMotion ? 0 : idx * 0.04 }}
        className={`rounded-2xl overflow-hidden shadow-xl transition-transform hover:-translate-y-0.5 ${
          status.isCompleted
            ? palette.doneSubCard
            : status.isUnlocked
            ? palette.card
            : `${palette.card} opacity-95`
        }`}
      >
        {/* Top Banner Header (matching vertical timeline card style) */}
        <div className="relative p-4 sm:p-5 text-white overflow-hidden">
          <img
            src={world.imageUrl}
            alt={world.name}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            className={`absolute inset-0 ${
              status.isUnlocked
                ? 'bg-gradient-to-br from-fuchsia-600/80 via-violet-700/85 to-indigo-800/90'
                : 'bg-gradient-to-br from-fuchsia-700/72 via-violet-800/80 to-indigo-900/88'
            }`}
          />

          <div className="relative z-10 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-white/95 text-slate-900 text-[11px] font-mono-num font-bold shadow-xs">
                Vòng {world.id} · Màn {world.startLevelId}–{world.endLevelId}
              </span>

              {status.isCompleted ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-emerald-500 text-white text-[11px] font-bold shadow-xs">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Đã hoàn thành</span>
                </span>
              ) : status.isUnlocked ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-fuchsia-500 text-white text-[11px] font-bold shadow-xs">
                  <Sparkles className="w-3 h-3" />
                  <span>Đang mở khóa</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-white/92 text-slate-700 text-[11px] font-bold shadow-xs">
                  <Lock className="w-3 h-3" />
                  <span>Chưa mở khóa</span>
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-950 shrink-0 shadow-md border border-white/50"
                style={{ backgroundColor: world.accentColor }}
              >
                {getWorldIcon(world.iconName)}
              </div>
              <div className="min-w-0">
                <h2 className="font-display font-extrabold text-base sm:text-lg leading-tight truncate drop-shadow-xs">
                  {world.name}
                </h2>
                <p className="text-[11px] text-white/90 truncate mt-0.5">
                  {world.subtitle}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-4 sm:p-5 space-y-3">
          <div className="space-y-1">
            <div className={`text-xs font-bold ${palette.accentText}`}>
              Chủ đề: {world.topic}
            </div>
            <p className={`text-xs ${palette.mutedText} leading-relaxed line-clamp-2`}>
              {world.description}
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono-num">
              <span className={`font-semibold ${palette.bodyText}`}>
                Tiến trình: {status.completedLevels}/{status.totalLevels} màn ({progressPct}%)
              </span>
              <span className="inline-flex items-center gap-1 text-amber-500 font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{status.totalStars}/{status.maxStars} ★</span>
              </span>
            </div>
            <div className={`h-2 w-full rounded-full ${palette.progressTrack} overflow-hidden`}>
              <div
                className={`h-full rounded-full transition-all duration-500 ${palette.progressFill}`}
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                selectWorld(world.id);
              }}
              className={`py-2.5 px-3 rounded-xl font-bold text-xs transition-all cursor-pointer whitespace-nowrap ${
                status.isUnlocked
                  ? 'bg-gradient-to-r from-fuchsia-500 via-purple-600 to-indigo-500 hover:brightness-105 text-white shadow-sm'
                  : palette.subCard
              }`}
            >
              Xem 10 màn chơi
            </button>

            {status.isUnlocked ? (
              <button
                type="button"
                onClick={() => startLevelQuiz(status.nextPlayableLevel)}
                className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl font-bold text-xs transition-all cursor-pointer whitespace-nowrap ${palette.primaryBtn}`}
              >
                {status.isCompleted ? (
                  <RotateCcw className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current" />
                )}
                <span>
                  {status.isCompleted
                    ? 'Chơi lại'
                    : `Thử thách Màn ${status.nextPlayableLevel}`}
                </span>
              </button>
            ) : (
              <div
                className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-semibold whitespace-nowrap ${palette.subCard} opacity-80`}
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Cần qua Màn {world.startLevelId - 1}</span>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 pb-16 space-y-8">
      {/* Header & Domain Filter */}
      <div className={`flex flex-col lg:flex-row lg:items-end justify-between gap-4 rounded-2xl p-5 ${palette.card}`}>
        <div>
          <p className={`text-xs font-bold uppercase tracking-wider ${palette.accentText} mb-1`}>
            Ôn tập & Lộ trình 10 Vòng · Mathquiz
          </p>
          <h1 className={`font-display font-extrabold text-2xl sm:text-3xl flex items-center gap-2.5 ${palette.headingText}`}>
            <MapIcon className={`w-7 h-7 ${palette.accentText}`} />
            <span>Bản đồ 10 Vùng đất Toán học</span>
          </h1>
          <p className={`text-xs sm:text-sm ${palette.mutedText} mt-1 font-mono-num`}>
            Tiến trình bản đồ: {mathCompleted}/100 màn · Tổng sao: {mathStars}/300 ★ · Màn đã mở: Màn 1–{profile.unlockedLevels}
          </p>
        </div>

        <div className={`flex flex-wrap gap-1.5 p-1.5 rounded-xl ${palette.subCard}`}>
          {[
            { id: 'all', label: 'Tất cả (10)' },
            { id: 'arithmetic', label: 'Số học & Tỉ lệ (1–3)' },
            { id: 'algebra', label: 'Đại số & Quy luật (4–5)' },
            { id: 'geometry', label: 'Hình học (6–8)' },
            { id: 'applied', label: 'Xác suất & Toán đố (9–10)' }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as DomainFilter)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                filter === tab.id ? palette.navActive : palette.inactiveTab
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Vertical Alternating Zigzag Timeline */}
      <div className="relative py-2">
        {/* Desktop centered vertical dashed spine */}
        <div
          aria-hidden="true"
          className={`hidden md:block absolute left-1/2 top-6 bottom-6 -translate-x-1/2 border-l-2 border-dashed ${
            isDarkSurface ? 'border-slate-500/70' : 'border-slate-400/70'
          }`}
        />

        {/* Mobile left vertical dashed spine */}
        <div
          aria-hidden="true"
          className={`md:hidden absolute left-5 top-6 bottom-6 -translate-x-1/2 border-l-2 border-dashed ${
            isDarkSurface ? 'border-slate-500/70' : 'border-slate-400/70'
          }`}
        />

        <div className="space-y-8 md:space-y-10">
          {displayedWorlds.map((world, idx) => {
            const status = getWorldStatus(world);
            const isLeft = idx % 2 === 0;

            const nodeBadge = (
              <div className="relative z-10 flex items-center justify-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-mono-num font-extrabold text-sm shadow-md border-2 transition-colors ${
                    status.isCompleted
                      ? 'bg-emerald-500 text-white border-white'
                      : status.isUnlocked
                      ? 'bg-teal-500 text-white border-white'
                      : isDarkSurface
                      ? 'bg-slate-800 text-slate-300 border-slate-600'
                      : 'bg-slate-100 text-slate-600 border-slate-300'
                  }`}
                >
                  {world.id}
                </div>
              </div>
            );

            return (
              <div
                key={world.id}
                className="grid grid-cols-[40px_1fr] md:grid-cols-[1fr_64px_1fr] items-center gap-3 md:gap-4"
              >
                {/* Mobile Node */}
                <div className="md:hidden">{nodeBadge}</div>

                {/* Desktop Left Column */}
                <div className="hidden md:block">
                  {isLeft ? renderWorldCard(world, idx) : <div aria-hidden="true" />}
                </div>

                {/* Desktop Center Node */}
                <div className="hidden md:flex justify-center">{nodeBadge}</div>

                {/* Mobile Card OR Desktop Right Column */}
                <div className="md:hidden">{renderWorldCard(world, idx)}</div>
                <div className="hidden md:block">
                  {!isLeft ? renderWorldCard(world, idx) : <div aria-hidden="true" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
