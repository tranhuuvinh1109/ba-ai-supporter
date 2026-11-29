'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  FileCode2,
  FileSearch,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Bot,
  ExternalLink,
  CheckCircle2,
  Layers,
  Cpu,
  GitBranch,
  Settings,
  Compass,
  Zap,
} from 'lucide-react';
import { AiCharacter } from '@/components/AiCharacter';
import { ThemeToggle } from '@/components/ThemeToggle';

const TYPEWRITER_PHRASES = [
  'Soạn thảo URD chuẩn Mục A → F chỉ trong 3 phút ⚡',
  'Tự động kiểm tra các trường còn thiếu hoặc chưa điền 🎯',
  'Thẩm định chất lượng tài liệu Word & lập bảng mã S1, S2... 🔍',
  'Tích hợp 2 AI Skills: vnpt-urd-docx & vnpt-urd-reviewer 🤖',
  'Chuẩn hóa bảng đặc tả 7 cột, bảng UI 5 cột và bảo mật NĐ 13 🔒',
];

const MASCOT_MESSAGES = [
  'Xin chào! Tôi là Agi, trợ lý AI URD của bạn.',
  'Hôm nay bạn muốn Tạo URD mới hay Review tài liệu Word đã có?',
  'Tôi kiểm tra đầy đủ từ Trang bìa đến Mục A → F cho bạn!',
  'Skill vnpt-urd-reviewer sẽ chỉ đề xuất mã S1, S2 và không tự ý sửa file.',
  'Bấm nút "Tạo URD mới" để bắt đầu soạn thảo ngay nhé!',
];

export default function HomePage() {
  // Typewriter effect state
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(65);

  // Mascot dynamic messages
  const [mascotMsgIndex, setMascotMsgIndex] = useState(0);

  // Typewriter loop effect
  useEffect(() => {
    const targetPhrase = TYPEWRITER_PHRASES[phraseIndex];

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing forward
        setCurrentText(targetPhrase.substring(0, currentText.length + 1));
        setTypingSpeed(55);

        // Finished typing the phrase
        if (currentText === targetPhrase) {
          // Pause before deleting
          setTimeout(() => setIsDeleting(true), 2200);
        }
      } else {
        // Deleting backward
        setCurrentText(targetPhrase.substring(0, currentText.length - 1));
        setTypingSpeed(25);

        // Finished deleting
        if (currentText === '') {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % TYPEWRITER_PHRASES.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, phraseIndex, typingSpeed]);

  // Mascot message cycle every 7 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setMascotMsgIndex((prev) => (prev + 1) % MASCOT_MESSAGES.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  const handleMascotClick = () => {
    setMascotMsgIndex((prev) => (prev + 1) % MASCOT_MESSAGES.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50/70 via-white to-indigo-50/50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 flex flex-col font-sans text-slate-800 dark:text-slate-100 antialiased selection:bg-sky-100 selection:text-sky-900 dark:selection:bg-sky-900 dark:selection:text-sky-100 overflow-x-hidden relative transition-colors duration-200">
      {/* Background Floating Ambient Glow Orbs */}
      <div className="absolute top-16 left-1/4 w-96 h-96 bg-sky-300/15 dark:bg-sky-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
      <div className="absolute top-48 right-1/4 w-96 h-96 bg-indigo-300/15 dark:bg-indigo-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-glow" style={{ animationDelay: '2s' }} />

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 shadow-xs transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-sky-600 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-sky-500/20 shrink-0 group-hover:scale-105 transition">
              <FileCode2 className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-base sm:text-lg text-slate-900 dark:text-white tracking-tight group-hover:text-sky-700 dark:group-hover:text-sky-400 transition">
                  VNPT URD AI Studio
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-50 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800 uppercase">
                  VNPT-IT-DTC
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
                Hệ sinh thái Trợ lý Soạn thảo & Thẩm định URD Chuẩn hóa
              </p>
            </div>
          </Link>

          {/* Nav Links & Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="#guide"
              className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-sky-700 dark:hover:text-sky-400 px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition hidden md:inline-block"
            >
              Hướng dẫn sử dụng
            </Link>

            <Link
              href="/review-docs"
              className="inline-flex items-center gap-1.5 px-3 py-2 sm:px-3.5 sm:py-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 active:bg-slate-100 dark:active:bg-slate-600 border border-slate-200 dark:border-slate-700 rounded-xl transition shadow-xs"
            >
              <FileSearch className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
              <span>Review URD</span>
            </Link>

            <Link
              href="/create-docs"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2 text-xs sm:text-sm font-bold text-white bg-sky-600 hover:bg-sky-700 active:bg-sky-800 rounded-xl transition shadow-sm shadow-sky-500/20"
            >
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>Tạo URD mới</span>
            </Link>

            {/* Light / Dark Theme Toggle */}
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Landing Page Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-12 space-y-16 sm:space-y-24">
        {/* ============================================================== */}
        {/* 1. HERO SECTION WITH AI CHARACTER & TYPEWRITER ANIMATION        */}
        {/* ============================================================== */}
        <section className="pt-2 sm:pt-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
            {/* Left Column: Headlines & Typewriter Text (7 cols) */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-sky-50 via-indigo-50 to-sky-50 dark:from-slate-800 dark:via-slate-800/80 dark:to-slate-800 border border-sky-200/80 dark:border-slate-700 text-sky-800 dark:text-sky-300 text-xs font-semibold shadow-xs">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Trợ lý Phân tích Nghiệp vụ (BA) • Chuẩn VNPT-IT-DTC</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                Soạn thảo & Thẩm định URD Chuẩn hóa cùng{' '}
                <span className="bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 dark:from-sky-400 dark:via-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                  AI Agents & Skills
                </span>
              </h1>

              {/* Dynamic Typewriter Box */}
              <div className="p-3.5 sm:p-4 rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-sky-200 dark:border-slate-800 shadow-sm dark:shadow-slate-950/40 flex items-center gap-3 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100">
                <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Sparkles className="w-4 h-4 animate-pulse" />
                </div>
                <div className="flex-1 min-w-0 flex items-center gap-1">
                  <span className="truncate text-sky-900 dark:text-sky-200">{currentText}</span>
                  <span className="inline-block w-1.5 h-4 bg-sky-600 dark:bg-sky-400 animate-blink rounded-xs shrink-0" />
                </div>
              </div>

              {/* Sub-description */}
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Hỗ trợ Business Analysts tổ chức yêu cầu nghiệp vụ theo đúng <strong>Mục lục URD chính thức (Mục A → F)</strong>, tự động rà soát thông tin còn thiếu và thẩm định chất lượng tài liệu trước khi phát hành.
              </p>

              {/* Badges / Author */}
              <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xs font-medium text-slate-700 dark:text-slate-300">
                  ✨ Chuẩn Mục A → F
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xs font-medium text-slate-700 dark:text-slate-300">
                  🤖 Tích hợp 2 AI Skills
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xs font-medium text-slate-700 dark:text-slate-300">
                  🔒 Bảo mật không lộ token
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-sky-950/70 border border-sky-200 dark:border-sky-800 text-sky-800 dark:text-sky-300 font-bold">
                  Tác giả: VennTran
                </span>
              </div>
            </div>

            {/* Right Column: AI Mascot Character with Animation (5 cols) */}
            <div className="lg:col-span-5 flex justify-center items-center py-4 sm:py-0">
              <AiCharacter
                currentText={MASCOT_MESSAGES[mascotMsgIndex]}
                onCharacterClick={handleMascotClick}
              />
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 2. THE CORE QUESTION / DECISION CARDS                          */}
        {/* ============================================================== */}
        <section className="space-y-6 pt-4">
          <div className="text-center space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/70 border border-sky-200/60 dark:border-sky-800 uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              Lựa chọn nghiệp vụ của bạn
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Bạn muốn thực hiện tác vụ nào hôm nay?
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
              Lựa chọn đúng quy trình để làm việc cùng AI Agent và bộ kỹ năng chuyên biệt
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {/* OPTION 1: CREATE NEW URD */}
            <div className="relative group bg-white dark:bg-slate-900 rounded-3xl border-2 border-sky-200/90 dark:border-sky-900/60 hover:border-sky-400 dark:hover:border-sky-500 p-6 sm:p-8 shadow-sm dark:shadow-slate-950/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden">
              <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-bl from-sky-100/70 dark:from-sky-950/40 to-transparent rounded-bl-full pointer-events-none transition group-hover:scale-110" />

              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 rounded-2xl bg-sky-500/10 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400 flex items-center justify-center shadow-xs group-hover:scale-105 transition">
                    <FileCode2 className="w-7 h-7" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-sky-100 dark:bg-sky-950/80 text-sky-800 dark:text-sky-300 border border-sky-200/60 dark:border-sky-800">
                    Bước 1 • Soạn thảo
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition">
                    Tạo URD mới (Prompt Builder)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Nhập liệu yêu cầu nghiệp vụ theo đúng cấu trúc Mục A → F của VNPT. Kiểm tra trường còn thiếu và tự động sinh Prompt hoàn chỉnh cho AI để xuất file Word <code className="font-mono text-sky-700 dark:text-sky-300 font-semibold">.docx</code>.
                  </p>
                </div>

                {/* Skill association badge */}
                <div className="p-3 rounded-xl bg-sky-50/70 dark:bg-slate-800/80 border border-sky-200/70 dark:border-sky-900/60 flex items-center justify-between text-xs text-sky-900 dark:text-sky-200">
                  <div className="flex items-center gap-2">
                    <Bot className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
                    <span>Skill kết hợp:</span>
                    <code className="font-bold font-mono text-sky-950 dark:text-sky-200 bg-white dark:bg-slate-900 px-2 py-0.5 rounded border border-sky-200 dark:border-sky-800">
                      vnpt-urd-docx
                    </code>
                  </div>
                  <a
                    href="#skill-create-link"
                    title="Đính link skill sau"
                    className="text-sky-600 dark:text-sky-400 hover:text-sky-800 dark:hover:text-sky-200 transition"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Không gian làm việc 3-pane responsive (Mục lục, Form, Live Preview)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Tự động sinh Document ID và tên file theo quy chuẩn VNPT-IT</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Kiểm tra & gợi ý các trường còn thiếu trước khi gửi cho AI</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6">
                <Link
                  href="/create-docs"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm text-white bg-sky-600 hover:bg-sky-700 active:bg-sky-800 shadow-md shadow-sky-500/20 transition group-hover:gap-3 cursor-pointer"
                >
                  <span>Bắt đầu Soạn thảo URD mới</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* OPTION 2: REVIEW URD */}
            <div className="relative group bg-white dark:bg-slate-900 rounded-3xl border-2 border-indigo-200/90 dark:border-indigo-900/60 hover:border-indigo-400 dark:hover:border-indigo-500 p-6 sm:p-8 shadow-sm dark:shadow-slate-950/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden">
              <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-bl from-indigo-100/70 dark:from-indigo-950/40 to-transparent rounded-bl-full pointer-events-none transition group-hover:scale-110" />

              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shadow-xs group-hover:scale-105 transition">
                    <FileSearch className="w-7 h-7" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-950/80 text-indigo-800 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800">
                    Bước 2 • Thẩm định
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
                    Review & Thẩm định URD (Quality Audit)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Đã có file Word <code className="font-mono text-indigo-700 dark:text-indigo-300 font-semibold">.docx</code> URD? Sinh ngay Prompt kiểm định chất lượng toàn diện theo 4 tiêu chí khắt khe và lập bảng mã đề xuất sửa đổi (S1, S2...).
                  </p>
                </div>

                {/* Skill association badge */}
                <div className="p-3 rounded-xl bg-indigo-50/70 dark:bg-slate-800/80 border border-indigo-200/70 dark:border-indigo-900/60 flex items-center justify-between text-xs text-indigo-900 dark:text-indigo-200">
                  <div className="flex items-center gap-2">
                    <Bot className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                    <span>Skill kết hợp:</span>
                    <code className="font-bold font-mono text-indigo-950 dark:text-indigo-200 bg-white dark:bg-slate-900 px-2 py-0.5 rounded border border-indigo-200 dark:border-indigo-800">
                      vnpt-urd-reviewer
                    </code>
                  </div>
                  <a
                    href="#skill-review-link"
                    title="Đính link skill sau"
                    className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-200 transition"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Kiểm tra độ đầy đủ Mục A → F và đối chiếu với yêu cầu gốc</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Rà soát chất lượng kỹ thuật: bảng 7 cột, bảng UI 5 cột, an toàn thông tin</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Chỉ dừng ở báo cáo review, chờ duyệt mã đề xuất, KHÔNG tự ý sửa file</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6">
                <Link
                  href="/review-docs"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 shadow-md shadow-indigo-500/20 transition group-hover:gap-3 cursor-pointer"
                >
                  <span>Chuyển tới trang Review URD</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 3. WORKFLOW GUIDE: HOW IT WORKS                                */}
        {/* ============================================================== */}
        <section id="guide" className="space-y-8 max-w-5xl mx-auto pt-6 border-t border-slate-200/80 dark:border-slate-800">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/70 border border-sky-200/60 dark:border-sky-800 px-2.5 py-1 rounded-md">
              Quy trình làm việc chuẩn
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Quy trình Cộng tác Giữa BA và AI Agents
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
              Chu trình khép kín đảm bảo tài liệu URD vừa nhanh chóng, vừa đạt chuẩn chất lượng kỹ thuật cao nhất của VNPT-IT-DTC.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Step 1 */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-3 shadow-xs hover:border-sky-300 dark:hover:border-sky-600 transition">
              <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 font-bold flex items-center justify-center text-sm shadow-xs border border-sky-200/60 dark:border-sky-800">
                01
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Soạn thảo có cấu trúc
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Truy cập <Link href="/create-docs" className="text-sky-600 dark:text-sky-400 font-semibold underline">/create-docs</Link>. Điền thông tin vào cây mục lục Mục A → F. Bấm &quot;Kiểm tra URD&quot; để đảm bảo không sót thông tin quan trọng.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-3 shadow-xs hover:border-blue-300 dark:hover:border-blue-600 transition">
              <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold flex items-center justify-center text-sm shadow-xs border border-blue-200/60 dark:border-blue-800">
                02
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Sinh File .docx Với AI
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Sao chép Prompt đã sinh và gửi cho AI (Claude, Antigravity, GPT) có trang bị skill <code className="font-mono text-sky-700 dark:text-sky-300 font-semibold">vnpt-urd-docx</code> để nhận file tài liệu hoàn chỉnh.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-3 shadow-xs hover:border-indigo-300 dark:hover:border-indigo-600 transition">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold flex items-center justify-center text-sm shadow-xs border border-indigo-200/60 dark:border-indigo-800">
                03
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Thẩm định & Phê duyệt Sửa đổi
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Truy cập <Link href="/review-docs" className="text-indigo-600 dark:text-indigo-400 font-semibold underline">/review-docs</Link>. Gửi prompt kết hợp skill <code className="font-mono text-indigo-700 dark:text-indigo-300 font-semibold">vnpt-urd-reviewer</code> để rà soát lỗi và nhận danh sách mã đề xuất S1, S2...
              </p>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 4. VNPT URD SECTIONS COVERAGE TABLE                            */}
        {/* ============================================================== */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 max-w-5xl mx-auto space-y-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                Cấu trúc Mục lục URD Chuẩn VNPT-IT-DTC được hỗ trợ
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Được chuẩn hóa 1-to-1, đầy đủ từ Trang bìa đến Phụ lục Kế hoạch
              </p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 self-start sm:self-auto">
              100% Khớp Quy chuẩn
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-50/70 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 space-y-1">
              <div className="font-bold text-sky-800 dark:text-sky-300 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                TRANG BÌA ĐỊNH DANH
              </div>
              <p className="text-slate-600 dark:text-slate-300">
                Mã hệ thống, Mã chức năng, Document ID, Tên file quy ước, Đơn vị chủ trì.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50/70 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 space-y-1">
              <div className="font-bold text-indigo-800 dark:text-indigo-300 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                A. TỔNG QUAN
              </div>
              <p className="text-slate-600 dark:text-slate-300">
                Mục đích & phạm vi, Bảng tài liệu tham chiếu / Link Figma, Bảng thuật ngữ viết tắt.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50/70 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 space-y-1">
              <div className="font-bold text-blue-800 dark:text-blue-300 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                B. TỔNG QUAN HỆ THỐNG
              </div>
              <p className="text-slate-600 dark:text-slate-300">
                Hiện trạng, Giải pháp & Giá trị mang lại, Danh sách tác nhân người dùng (Actors).
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50/70 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 space-y-1">
              <div className="font-bold text-teal-800 dark:text-teal-300 flex items-center gap-1.5">
                <GitBranch className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                C. QUY TRÌNH NGHIỆP VỤ
              </div>
              <p className="text-slate-600 dark:text-slate-300">
                Quy trình tổng thể, Phân hệ nghiệp vụ (URD-x.y) và các quy trình con chi tiết.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50/70 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 space-y-1">
              <div className="font-bold text-cyan-800 dark:text-cyan-300 flex items-center gap-1.5">
                <Settings className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                D. YÊU CẦU CHỨC NĂNG
              </div>
              <p className="text-slate-600 dark:text-slate-300">
                API nội bộ/tích hợp, Luồng nghiệp vụ chi tiết, Toggle Báo cáo & Tiến trình nền (Job).
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50/70 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 space-y-1">
              <div className="font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                E & F. NFR & KẾ HOẠCH
              </div>
              <p className="text-slate-600 dark:text-slate-300">
                SLA/P95, Nghị định 13/2023, RBAC, Mốc golive và 3 chỉ thị AI tự động bổ sung ngoại lệ.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-16 py-8 border-t border-slate-200/80 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 text-center text-xs text-slate-500 dark:text-slate-400 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-800 dark:text-slate-200">VNPT URD AI Studio</span>
            <span>•</span>
            <span>Phát triển cho cộng đồng Business Analysts VNPT-IT</span>
          </div>

          <div className="flex items-center gap-4 text-slate-600 dark:text-slate-300 font-medium">
            <Link href="/create-docs" className="hover:text-sky-700 dark:hover:text-sky-300 transition">
              Tạo URD mới
            </Link>
            <Link href="/review-docs" className="hover:text-indigo-700 dark:hover:text-indigo-300 transition">
              Review URD
            </Link>
          </div>

          <div>
            Tác giả: <strong className="text-slate-800 dark:text-white font-bold">VennTran</strong>
          </div>
        </div>
      </footer>
    </div>
  );
}
