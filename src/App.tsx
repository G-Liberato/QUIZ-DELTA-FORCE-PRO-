import React, { useState, useEffect } from 'react';
import { 
  Target, 
  Shield, 
  Zap, 
  Crosshair, 
  ChevronDown, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  Star,
  Gamepad2,
  Cpu,
  MousePointer2,
  Menu,
  X,
  Mail,
  Loader2,
  Trophy,
  Settings,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// ==========================================
// CONFIGURAÇÃO DO REDIRECIONAMENTO FINAL
// ==========================================
const REDIRECT_URL = "https://deltaforcepro.vercel.app"; // Link de redirecionamento final
// ==========================================

type Profile = 'rush' | 'sniper' | 'support' | 'flex';

interface Question {
  id: number;
  text: string;
  options: {
    text: string;
    profile: Profile;
  }[];
}

const QUIZ_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Qual é seu estilo principal no FPS?",
    options: [
      { text: "Rushar e pressionar o inimigo", profile: 'rush' },
      { text: "Eliminar inimigos à distância", profile: 'sniper' },
      { text: "Jogar taticamente com o time", profile: 'support' },
      { text: "Me adaptar conforme a partida", profile: 'flex' },
    ]
  },
  {
    id: 2,
    text: "Qual mapa você prefere?",
    options: [
      { text: "Mapas pequenos e intensos", profile: 'rush' },
      { text: "Mapas abertos", profile: 'sniper' },
      { text: "Mapas com estratégia e objetivos", profile: 'support' },
      { text: "Qualquer mapa", profile: 'flex' },
    ]
  },
  {
    id: 3,
    text: "Qual arma você usa mais?",
    options: [
      { text: "SMG", profile: 'rush' },
      { text: "Sniper", profile: 'sniper' },
      { text: "Assault Rifle", profile: 'support' },
      { text: "Depende da situação", profile: 'flex' },
    ]
  },
  {
    id: 4,
    text: "Como você prefere ganhar as trocas?",
    options: [
      { text: "Velocidade e reflexo", profile: 'rush' },
      { text: "Mira precisa", profile: 'sniper' },
      { text: "Posicionamento inteligente", profile: 'support' },
      { text: "Adaptação", profile: 'flex' },
    ]
  },
  {
    id: 5,
    text: "Qual é sua maior dificuldade no jogo?",
    options: [
      { text: "Perder trocas de perto", profile: 'rush' },
      { text: "Não acertar tiros longos", profile: 'sniper' },
      { text: "Falta de estratégia do time", profile: 'support' },
      { text: "Escolher o loadout certo", profile: 'flex' },
    ]
  },
  {
    id: 6,
    text: "Você prefere armas com:",
    options: [
      { text: "Alta mobilidade", profile: 'rush' },
      { text: "Alta precisão", profile: 'sniper' },
      { text: "Equilíbrio entre tudo", profile: 'support' },
      { text: "Situações específicas", profile: 'flex' },
    ]
  },
  {
    id: 7,
    text: "Qual dessas situações você mais gosta?",
    options: [
      { text: "Invadir base inimiga", profile: 'rush' },
      { text: "Defender posição com sniper", profile: 'sniper' },
      { text: "Controlar objetivo", profile: 'support' },
      { text: "Apoiar o time", profile: 'flex' },
    ]
  },
  {
    id: 8,
    text: "Quantas horas você joga por semana?",
    options: [
      { text: "Casual (1–5h)", profile: 'flex' },
      { text: "Médio (5–10h)", profile: 'support' },
      { text: "Hardcore (10–20h)", profile: 'rush' },
      { text: "Competitivo (20h+)", profile: 'sniper' },
    ]
  },
  {
    id: 9,
    text: "O que você mais quer melhorar?",
    options: [
      { text: "Ganhar mais trocas", profile: 'rush' },
      { text: "Melhorar KD", profile: 'sniper' },
      { text: "Jogar mais taticamente", profile: 'support' },
      { text: "Ter o loadout perfeito", profile: 'flex' },
    ]
  },
  {
    id: 10,
    text: "Como você prefere vencer uma partida?",
    options: [
      { text: "Muitas kills rápidas", profile: 'rush' },
      { text: "Controle de posição e estratégia", profile: 'support' },
      { text: "Precisão e paciência", profile: 'sniper' },
      { text: "Trabalho em equipe", profile: 'flex' },
    ]
  }
];

const RESULTS_DATA = {
  rush: {
    title: "Rush Agressivo",
    description: "Você é a ponta da lança. Sua velocidade e agressividade desestabilizam qualquer defesa inimiga.",
    weapon: "AS VAL / SMG Vector",
    attachments: "Laser, Pente Rápido, Coronha de Mobilidade",
    style: "Velocidade Máxima e Combate Próximo",
    icon: <Zap className="w-12 h-12 text-tactical-green" />
  },
  sniper: {
    title: "Sniper Tático",
    description: "Um tiro, uma baixa. Você controla o mapa das sombras e é o pesadelo de quem se expõe.",
    weapon: "M24 / SR-25",
    attachments: "Luneta 8x, Silenciador Pesado, Cano Longo",
    style: "Precisão Letal e Posicionamento Estratégico",
    icon: <Target className="w-12 h-12 text-tactical-green" />
  },
  support: {
    title: "Estrategista / Suporte",
    description: "O pilar do time. Sem você, a equipe desmorona. Você controla o fluxo da batalha.",
    weapon: "M4A1 / PKM LMG",
    attachments: "Empunhadura Vertical, Mira Holo, Supressor de Flash",
    style: "Controle de Área e Sustentação de Fogo",
    icon: <Shield className="w-12 h-12 text-tactical-green" />
  },
  flex: {
    title: "Flex / Versátil",
    description: "O camaleão do campo de batalha. Você tem a ferramenta certa para cada situação.",
    weapon: "SCAR-H / AK-12",
    attachments: "Mira Híbrida, Cano Médio, Compensador",
    style: "Adaptabilidade Total e Equilíbrio",
    icon: <Activity className="w-12 h-12 text-tactical-green" />
  }
};

const Quiz = () => {
  const [step, setStep] = useState<'home' | 'questions' | 'analyzing' | 'result'>('home');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Record<Profile, number>>({ rush: 0, sniper: 0, support: 0, flex: 0 });
  const [finalProfile, setFinalProfile] = useState<Profile>('flex');

  const startQuiz = () => setStep('questions');

  const handleAnswer = (profile: Profile) => {
    const newScores = { ...scores, [profile]: scores[profile] + 1 };
    setScores(newScores);

    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Determine final profile
      const winner = (Object.keys(newScores) as Profile[]).reduce((a, b) => newScores[a] > newScores[b] ? a : b);
      setFinalProfile(winner);
      setStep('analyzing');
    }
  };

  useEffect(() => {
    if (step === 'analyzing') {
      const timer = setTimeout(() => {
        setStep('result');
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const renderHome = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center max-w-2xl mx-auto"
    >
      <div className="mb-8 inline-flex p-4 rounded-full bg-tactical-green/10 border border-tactical-green/20">
        <Gamepad2 className="w-12 h-12 text-tactical-green" />
      </div>
      <h1 className="font-display font-black text-3xl md:text-6xl uppercase italic mb-6 leading-tight">
        Descubra o <span className="text-tactical-green">Loadout Perfeito</span> para Seu Estilo no Delta Force
      </h1>
      <p className="text-lg md:text-xl text-gray-400 mb-10">
        Responda 10 perguntas rápidas e descubra qual build META combina com seu estilo de jogo.
      </p>
      <button 
        onClick={startQuiz}
        className="bg-tactical-green text-black px-8 md:px-10 py-4 md:py-5 rounded-sm font-black text-lg md:text-xl uppercase tracking-tighter hover:bg-white transition-all transform hover:scale-105 flex items-center justify-center gap-3 mx-auto group"
      >
        Começar Quiz
        <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
      </button>
    </motion.div>
  );

  const renderQuestions = () => {
    const q = QUIZ_QUESTIONS[currentQuestion];
    const progress = ((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100;

    return (
      <div className="max-w-3xl mx-auto w-full">
        <div className="mb-12">
          <div className="flex justify-between items-end mb-4">
            <span className="text-tactical-green font-mono text-sm font-bold tracking-widest uppercase">
              Fase {currentQuestion + 1} de {QUIZ_QUESTIONS.length}
            </span>
            <span className="text-gray-500 font-mono text-xs">
              SISTEMA DE ANÁLISE ATIVO
            </span>
          </div>
          <div className="h-1.5 w-full bg-tactical-gray rounded-full overflow-hidden border border-white/5">
            <motion.div 
              className="h-full bg-tactical-green shadow-[0_0_10px_rgba(0,255,65,0.5)]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-xl md:text-3xl font-bold mb-8 md:mb-10 leading-tight">
              {q.text}
            </h2>
            <div className="grid gap-3 md:gap-4">
              {q.options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(opt.profile)}
                  className="w-full text-left p-4 md:p-6 bg-tactical-gray/50 border border-white/10 rounded-sm hover:border-tactical-green hover:bg-tactical-green/5 transition-all group flex items-center justify-between"
                >
                  <span className="text-base md:text-lg text-gray-300 group-hover:text-white transition-colors">{opt.text}</span>
                  <div className="w-6 h-6 border-2 border-white/10 rounded-full group-hover:border-tactical-green flex items-center justify-center transition-colors">
                    <div className="w-2 h-2 bg-tactical-green rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    );
  };

  const renderAnalyzing = () => (
    <div className="text-center max-w-md mx-auto">
      <div className="relative w-24 h-24 mx-auto mb-8">
        <motion.div 
          className="absolute inset-0 border-4 border-tactical-green/20 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute inset-0 border-4 border-t-tactical-green rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <Cpu className="w-10 h-10 text-tactical-green" />
        </div>
      </div>
      <h2 className="text-3xl font-black uppercase italic mb-4 glow-text">Analisando seu estilo de jogo...</h2>
      <p className="text-gray-500 font-mono text-sm animate-pulse">PROCESSANDO DADOS TÁTICOS EM TEMPO REAL</p>
      
      <div className="mt-12 space-y-3">
        {['Calculando TTK ideal...', 'Ajustando controle de recoil...', 'Sincronizando com o META atual...'].map((text, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 1 }}
            className="flex items-center gap-3 text-xs text-gray-400 justify-center"
          >
            <CheckCircle2 className="w-3 h-3 text-tactical-green" />
            {text}
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderResult = () => {
    const result = RESULTS_DATA[finalProfile];
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-12">
          <div className="inline-flex p-6 rounded-full bg-tactical-green/10 border border-tactical-green/20 mb-6">
            {result.icon}
          </div>
          <h3 className="text-gray-500 font-mono text-sm uppercase tracking-[0.3em] mb-2">Perfil Identificado</h3>
          <h2 className="text-3xl md:text-6xl font-black uppercase italic glow-text mb-4 md:mb-6">
            {result.title}
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed px-4">
            {result.description}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-12">
          <div className="bg-tactical-gray/50 p-6 md:p-8 border border-white/5 hud-border">
            <h4 className="text-tactical-green font-bold uppercase tracking-widest text-xs mb-6 flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Configuração Recomendada
            </h4>
            <div className="space-y-4 md:space-y-6">
              <div>
                <span className="block text-gray-500 text-[10px] uppercase tracking-widest mb-1">Arma Principal</span>
                <span className="text-lg md:text-xl font-bold">{result.weapon}</span>
              </div>
              <div>
                <span className="block text-gray-500 text-[10px] uppercase tracking-widest mb-1">Acessórios Chave</span>
                <span className="text-sm md:text-base text-gray-300">{result.attachments}</span>
              </div>
              <div>
                <span className="block text-gray-500 text-[10px] uppercase tracking-widest mb-1">Estilo de Build</span>
                <span className="text-sm md:text-base text-gray-300">{result.style}</span>
              </div>
            </div>
          </div>

          <div className="bg-tactical-dark p-6 md:p-8 border border-tactical-green/20 flex flex-col justify-center items-center text-center">
            <Trophy className="w-12 md:w-16 h-12 md:h-16 text-tactical-green mb-4 opacity-50" />
            <h4 className="text-xl md:text-2xl font-bold mb-4 uppercase italic">Quer o Pack Completo?</h4>
            <p className="text-gray-400 text-sm mb-6 md:mb-8">
              Temos um guia completo com mais de 50 loadouts META atualizados para a season atual.
            </p>
            <a 
              href={REDIRECT_URL}
              className="w-full bg-tactical-green text-black py-4 rounded-sm font-black text-base md:text-lg uppercase tracking-tighter hover:bg-white transition-all transform hover:scale-105 flex items-center justify-center gap-2"
            >
              Ver Meu Loadout Completo
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-tactical-dark text-white pt-32 pb-20 px-4 tactical-grid relative overflow-hidden">
      <div className="scanline"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <AnimatePresence mode="wait">
          {step === 'home' && renderHome()}
          {step === 'questions' && renderQuestions()}
          {step === 'analyzing' && renderAnalyzing()}
          {step === 'result' && renderResult()}
        </AnimatePresence>
      </div>
    </div>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-tactical-dark/80 backdrop-blur-md border-b border-tactical-green/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Target className="w-8 h-8 text-tactical-green" />
            <span className="font-display font-black text-xl tracking-tighter uppercase italic">
              Delta<span className="text-tactical-green">Force</span> Pro
            </span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#quiz" className="text-gray-300 hover:text-tactical-green px-3 py-2 text-sm font-medium transition-colors">Quiz</a>
              <a href="#beneficios" className="text-gray-300 hover:text-tactical-green px-3 py-2 text-sm font-medium transition-colors">Benefícios</a>
              <a 
                href={REDIRECT_URL}
                className="bg-tactical-green text-black px-4 py-2 rounded-sm font-bold text-sm uppercase tracking-wider hover:bg-white transition-all transform hover:scale-105 inline-block"
              >
                Acessar Loadouts
              </a>
            </div>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white p-2 -mr-2">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-tactical-gray border-b border-tactical-green/20"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a href="#quiz" onClick={() => setIsOpen(false)} className="text-gray-300 block px-3 py-2 text-base font-medium">Quiz</a>
              <a href="#beneficios" onClick={() => setIsOpen(false)} className="text-gray-300 block px-3 py-2 text-base font-medium">Benefícios</a>
              <a 
                href={REDIRECT_URL}
                onClick={() => setIsOpen(false)}
                className="w-full bg-tactical-green text-black px-4 py-3 rounded-sm font-bold text-base uppercase tracking-wider mt-4 text-center block"
              >
                Acessar Loadouts
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-tactical-dark border-t border-white/5 py-12">
    <div className="max-w-7xl mx-auto px-4 text-center">
      <div className="flex items-center justify-center gap-2 mb-6">
        <Target className="w-6 h-6 text-tactical-green" />
        <span className="font-display font-black text-lg tracking-tighter uppercase italic">
          Delta<span className="text-tactical-green">Force</span> Pro
        </span>
      </div>
      <p className="text-gray-600 text-xs uppercase tracking-widest mb-4">
        © 2026 Delta Force Loadouts Pro. Todos os direitos reservados.
      </p>
      <p className="text-gray-700 text-[10px] max-w-2xl mx-auto">
        Este site não é afiliado à desenvolvedora do jogo Delta Force. Todas as marcas registradas pertencem aos seus respectivos proprietários.
      </p>
    </div>
  </footer>
);

const App = () => {
  return (
    <div className="bg-tactical-dark min-h-screen">
      <Navbar />
      <Quiz />
      
      {/* Benefícios Section */}
      <section id="beneficios" className="py-24 bg-tactical-gray/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display font-black text-4xl md:text-5xl uppercase italic mb-4">
              Por que usar nossos <span className="text-tactical-green">Loadouts?</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <Zap />, title: "TTK Otimizado", desc: "Nossas builds são testadas para garantir o menor tempo para matar possível." },
              { icon: <Shield />, title: "Recoil Zero", desc: "Acessórios combinados para máxima estabilidade em qualquer distância." },
              { icon: <Star />, title: "Meta Atualizado", desc: "Sempre que o jogo atualiza, nós atualizamos nossos loadouts." }
            ].map((item, i) => (
              <div key={i} className="p-8 bg-tactical-dark border border-white/5 hover:border-tactical-green/30 transition-all">
                <div className="text-tactical-green mb-4 w-10 h-10">{item.icon}</div>
                <h3 className="text-xl font-bold mb-2 uppercase tracking-tight">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default App;
