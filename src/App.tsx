/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ChevronLeft, 
  ChevronRight, 
  Target, 
  TrendingUp, 
  BarChart3, 
  Search, 
  Share2, 
  MessageSquare, 
  Layers, 
  Calendar,
  Zap,
  CheckCircle2,
  PieChart
} from "lucide-react";

const slides = [
  {
    id: "hero",
    type: "cover",
    title: "Plano de Marketing",
    subtitle: "Google Ads & Redes Sociais",
    description: "Alavanque os resultados da Vedapen com estratégias de tráfego pago e gestão orgânica profissional.",
    highlight: "Estratégia 2026",
    bgColor: "bg-brand-deep"
  },
  {
    id: "traffic-intro",
    type: "section",
    icon: "🎯",
    title: "Gestão de Tráfego",
    subtitle: "Campanhas de Mídia Paga no Google e Meta",
    points: [
      "Foco em conversão e ROI",
      "Segmentação ultra-precisa",
      "Monitoramento em tempo real"
    ],
    bgColor: "bg-brand-deep",
    price: "R$ 997 / mês"
  },
  {
    id: "traffic-details",
    type: "details",
    title: "Performance e Estratégia",
    items: [
      { label: "01. Planejamento", desc: "Alocação de Budget, Definição de KPIs (CPL/ROAS) e Desenho de Funil completo." },
      { label: "02. Execução Técnica", desc: "Tracking (Pixel, GA4, API), Segmentação avançada e Setup de Campanhas." },
      { label: "03. Otimização", desc: "Testes A/B constantes, Análise de Dados diária e estratégias de Remarketing." }
    ],
    budgets: [
      { platform: "Google Ads", type: "(Rede de Pesquisa)", daily: "R$ 40/dia", monthly: "R$ 1.200" },
      { platform: "Meta Ads", type: "(Instagram)", daily: "R$ 20/dia", monthly: "R$ 600" }
    ],
    bgColor: "bg-brand-deep",
    price: "R$ 997 / mês"
  },
  {
    id: "social-intro",
    type: "section",
    icon: "📱",
    title: "Gestão Redes Sociais",
    subtitle: "Engajamento, Branding e Retenção",
    points: [
      "Comunidade engajada",
      "Identidade visual forte",
      "Crescimento orgânico qualificado"
    ],
    bgColor: "bg-brand-deep",
    price: "R$ 997 / mês"
  },
  {
    id: "social-details",
    type: "details",
    title: "Branding e Presença",
    items: [
      { label: "01. Estratégia", desc: "Linha Editorial (Educar/Vender), Calendário de Postagens e SEO Social especializado." },
      { label: "02. Produção", desc: "Briefing Criativo para Reels e Carrosséis, Storytelling humanizado e conexão." },
      { label: "03. Análise", desc: "Avaliação de engajamento, crescimento orgânico e saúde da comunidade Vedapen." }
    ],
    bgColor: "bg-brand-deep",
    price: "R$ 997 / mês"
  },
  {
    id: "pricing",
    type: "offer",
    title: "PLANO COMPLETO ESPECIAL",
    subtitle: "O máximo em performance e presença digital",
    offer: "Gestão de Tráfego + Gestão de Redes Sociais",
    price: "R$ 1.897",
    savings: "Poupando R$ 100/mês",
    highlight: "MELHOR CUSTO-BENEFÍCIO",
    bgColor: "bg-brand-deep"
  }
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      setDirection(1);
      setCurrentSlide(prev => prev + 1);
    }
  }, [currentSlide]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide(prev => prev - 1);
    }
  }, [currentSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  const slide = slides[currentSlide];

  return (
    <div className="h-screen w-screen bg-brand-deep text-white font-sans overflow-hidden select-none border-8 border-brand-orange/20 relative">
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={currentSlide}
          custom={direction}
          initial={{ opacity: 0, scale: 0.95, x: direction > 0 ? 40 : -40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 1.05, x: direction > 0 ? -40 : 40 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 flex flex-col"
        >
          {/* Header (Shared across relevant slides) */}
          <header className={`flex justify-between items-end px-6 md:px-12 pt-6 md:pt-10 pb-4 md:pb-6 border-b border-white/10 ${currentSlide === 0 ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300 shrink-0`}>
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-1 md:mb-2 flex-wrap">
                <span className="bg-brand-orange text-brand-deep text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded">Vedapen 2026</span>
                <div className="h-px w-10 md:w-20 bg-white/30 hidden sm:block"></div>
                <span className="text-white/60 text-[10px] md:text-xs font-mono uppercase tracking-tighter w-full sm:w-auto">Plano de Marketing</span>
              </div>
              <h2 className="text-2xl md:text-4xl font-bold tracking-tighter uppercase leading-tight mt-1 md:mt-0">
                {slide.title}
              </h2>
            </div>
            <div className="text-right hidden md:block">
              <p className="text-white/40 text-[10px] uppercase tracking-widest mb-1">Proposta de Parceria</p>
              <p className="text-sm font-semibold italic">Performance & Branding</p>
            </div>
          </header>

          {/* Slide Content */}
          <div className="flex-1 px-6 md:px-12 py-6 md:py-8 overflow-y-auto overflow-x-hidden">
            {slide.type === "cover" && (
              <div className="h-full flex flex-col justify-center max-w-4xl min-h-[400px]">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
                  className="flex items-center gap-2 mb-4 md:mb-6 flex-wrap"
                >
                  <span className="bg-brand-orange text-brand-deep text-[10px] md:text-xs font-black uppercase tracking-widest px-2 md:px-3 py-0.5 md:py-1 rounded shadow-[0_0_15px_rgba(249,115,22,0.4)]">{slide.highlight}</span>
                  <div className="h-px w-12 md:w-24 bg-white/30 hidden sm:block"></div>
                  <span className="text-white/60 text-xs md:text-sm font-mono uppercase tracking-wider w-full sm:w-auto mt-2 sm:mt-0">Vedapen Solutions</span>
                </motion.div>
                
                <motion.h1 
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="text-5xl sm:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tighter mb-6 md:mb-8"
                >
                  Plano de <br/>
                  <span className="text-brand-orange">Marketing</span>
                </motion.h1>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
                  className="space-y-4 md:space-y-6 max-w-2xl"
                >
                  <p className="text-xl md:text-2xl font-light text-white/80 leading-relaxed">
                    {slide.subtitle}
                  </p>
                  <div className="h-px w-full bg-white/10" />
                  <p className="text-base md:text-lg text-white/50 leading-relaxed">
                    {slide.description}
                  </p>
                </motion.div>
              </div>
            )}

            {slide.type === "section" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center min-h-full">
                <div className="space-y-6 md:space-y-8">
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 260, damping: 20 }}
                    className="text-5xl md:text-6xl inline-block"
                  >
                    {slide.icon}
                  </motion.div>
                  <motion.div 
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
                    className="space-y-3 md:space-y-4"
                  >
                    <h3 className="text-4xl md:text-5xl font-black tracking-tighter uppercase text-brand-orange leading-tight">
                      {slide.title}
                    </h3>
                    <p className="text-xl md:text-2xl font-light text-white/70 italic">
                      {slide.subtitle}
                    </p>
                  </motion.div>
                  {slide.price && (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 0.5 }}
                      className="bg-white/5 border border-white/10 px-4 md:px-6 py-2 md:py-3 rounded-md w-fit"
                    >
                      <span className="text-brand-orange font-mono text-xl md:text-2xl font-bold">{slide.price}</span>
                    </motion.div>
                  )}
                </div>
                
                <div className="space-y-3 md:space-y-4">
                  {slide.points?.map((point, index) => (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1, duration: 0.5, type: "spring", stiffness: 100 }}
                      whileHover={{ x: 10, backgroundColor: "rgba(255,255,255,0.1)" }}
                      className="flex items-center gap-3 md:gap-4 p-4 md:p-6 bg-white/5 rounded-lg border border-white/10 transition-all cursor-default"
                    >
                      <div className="w-1.5 h-1.5 md:w-2 md:h-2 shrink-0 rounded-full bg-brand-orange" />
                      <span className="text-base md:text-xl font-bold uppercase tracking-tight">{point}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {slide.type === "details" && (
              <div className="flex flex-col h-full justify-center max-w-6xl mx-auto w-full py-4 md:py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
                  {slide.items?.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + index * 0.15, duration: 0.6, ease: "easeOut" }}
                      whileHover={{ y: -5 }}
                      className="group flex flex-col"
                    >
                      <h3 className="text-[10px] md:text-sm font-black text-brand-orange uppercase tracking-wider mb-2 md:mb-4 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-orange"></span> 
                        {item.label}
                      </h3>
                      <div className="p-5 md:p-8 flex-1 bg-white/5 border border-white/10 rounded-sm group-hover:border-brand-orange/50 transition-colors">
                        <p className="text-base md:text-lg text-white/70 leading-relaxed font-light">
                          {item.desc}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
                
                {slide.budgets && (
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.6 }}
                    className="mt-6 md:mt-10 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8"
                  >
                    {slide.budgets.map((budget, idx) => (
                      <div key={idx} className="bg-white/5 border border-white/10 rounded-sm p-5 md:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 group hover:border-brand-orange/30 transition-colors">
                        <div>
                          <h4 className="text-lg md:text-xl font-bold uppercase text-brand-orange leading-tight">{budget.platform}</h4>
                          <span className="text-xs md:text-sm text-white/50">{budget.type}</span>
                        </div>
                        <div className="text-left sm:text-right w-full sm:w-auto">
                          <p className="text-[10px] text-white/40 uppercase tracking-widest mb-1">Sugestão Mídia</p>
                          <div className="flex items-baseline gap-2 justify-start sm:justify-end">
                            <span className="text-xl md:text-2xl font-black">{budget.monthly} <span className="text-xs font-mono text-white/60 font-normal">/ mês</span></span>
                          </div>
                          <p className="text-xs font-mono text-white/40 mt-1">({budget.daily})</p>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </div>
            )}

            {slide.type === "offer" && (
              <div className="min-h-full flex flex-col items-center justify-center text-center py-8">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0, y: 40 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-white/5 border border-brand-orange/30 p-6 sm:p-10 md:p-16 rounded-sm w-full max-w-4xl relative overflow-hidden shadow-[0_0_40px_rgba(249,115,22,0.15)] group"
                >
                  <div className="absolute top-0 left-0 w-full h-2 bg-brand-orange group-hover:h-3 transition-all duration-300" />
                  <div className="absolute -inset-2 bg-brand-orange/5 blur-2xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                  
                  <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="inline-block px-3 md:px-4 py-1 bg-brand-orange text-brand-deep text-[10px] md:text-xs font-black uppercase tracking-widest mb-6 md:mb-8"
                  >
                    {slide.highlight}
                  </motion.div>
                  
                  <motion.h2 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter uppercase mb-2 md:mb-4 leading-tight w-full max-w-2xl mx-auto break-words text-balance"
                  >
                    {slide.title}
                  </motion.h2>
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-lg md:text-xl text-white/50 italic mb-8 md:mb-12"
                  >
                    {slide.subtitle}
                  </motion.p>

                  <div className="flex flex-col items-center gap-4 md:gap-6 mb-8 md:mb-12">
                    <motion.p 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.6 }}
                      className="text-base md:text-2xl font-bold tracking-tight uppercase border-b border-white/10 pb-3 md:pb-4 px-4 md:px-12 text-center"
                    >
                      {slide.offer}
                    </motion.p>
                    <div className="flex flex-col items-center relative mt-2 md:mt-4">
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-orange/10 blur-3xl rounded-full mix-blend-screen pointer-events-none" />
                      <motion.div 
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.7, type: "spring", stiffness: 200, damping: 15 }}
                        className="flex items-end gap-2 relative z-10"
                      >
                        <span className="text-6xl sm:text-7xl md:text-8xl lg:text-[7rem] font-black text-brand-orange leading-none drop-shadow-[0_0_20px_rgba(249,115,22,0.4)]">
                          {slide.price}
                        </span>
                        <span className="text-white/60 font-mono text-sm md:text-lg uppercase tracking-widest mb-2 md:mb-4 shrink-0">
                          / mês
                        </span>
                      </motion.div>
                      <motion.span 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9 }}
                        className="bg-brand-orange text-brand-deep px-5 mr-16 py-1.5 mt-6 text-xs md:text-sm font-black uppercase tracking-widest rounded-sm shadow-[0_0_15px_rgba(249,115,22,0.5)] relative z-10"
                      >
                        {slide.savings}
                      </motion.span>
                    </div>
                  </div>

                  <motion.button 
                    whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(249,115,22,0.4)" }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1 }}
                    onClick={() => setCurrentSlide(0)}
                    className="bg-brand-orange text-brand-deep px-8 md:px-12 py-4 md:py-5 rounded-md font-black text-sm md:text-lg uppercase transition-colors w-full sm:w-auto"
                  >
                    Aprovar Planejamento
                  </motion.button>
                </motion.div>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.3 }}
                  className="mt-6 md:mt-8 text-[10px] text-white/20 uppercase tracking-widest italic flex-shrink-0"
                >
                  Válido por 15 dias • Vedapen 2026
                </motion.p>
              </div>
            )}
          </div>

          {/* Footer Navigation */}
          <footer className="bg-white/5 border-t border-white/10 p-6 md:p-10 flex flex-col sm:flex-row items-center justify-between mt-auto gap-4 sm:gap-0 shrink-0">
            <div className="flex items-center gap-4 md:gap-6 w-full sm:w-auto justify-center sm:justify-start">
              <div className="h-8 md:h-12 w-1 bg-brand-orange hidden sm:block"></div>
              <div className="text-center sm:text-left">
                <p className="text-brand-orange font-black text-sm md:text-lg uppercase tracking-tighter leading-none mb-1">
                  {currentSlide === slides.length - 1 ? 'Fechamento' : 'Próxima Etapa'}
                </p>
                <p className="text-[10px] text-white/50 uppercase tracking-widest">
                  Slide {currentSlide + 1} de {slides.length}
                </p>
              </div>
            </div>
            
            <div className="flex gap-2 md:gap-4 w-full sm:w-auto justify-center">
              <motion.button 
                whileHover={currentSlide !== 0 ? { scale: 1.05 } : {}}
                whileTap={currentSlide !== 0 ? { scale: 0.95 } : {}}
                onClick={prevSlide}
                disabled={currentSlide === 0}
                className="bg-white/5 hover:bg-white/10 disabled:opacity-30 border border-white/10 px-4 md:px-6 py-2 md:py-3 flex-1 sm:flex-none rounded text-xs md:text-sm font-bold uppercase tracking-widest transition-colors"
              >
                Anterior
              </motion.button>
              <motion.button 
                whileHover={currentSlide !== slides.length - 1 ? { scale: 1.05 } : {}}
                whileTap={currentSlide !== slides.length - 1 ? { scale: 0.95 } : {}}
                onClick={nextSlide}
                disabled={currentSlide === slides.length - 1}
                className="bg-brand-orange hover:bg-brand-orange-hover text-brand-deep px-6 md:px-8 py-2 md:py-3 flex-1 sm:flex-none rounded font-black text-xs md:text-sm uppercase transition-colors flex items-center justify-center gap-2"
              >
                {currentSlide === slides.length - 1 ? 'Finalizar' : 'Seguinte'}
              </motion.button>
            </div>
          </footer>
        </motion.div>
      </AnimatePresence>

      {/* Subtle Grid Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
    </div>
  );
}
