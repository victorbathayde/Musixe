export const mockTeachers = [
  {
    id: "gustavo-guerra",
    name: "Gustavo Guerra",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200",
    specialty: "Improvisação & Blues",
    instruments: ["Guitarra", "Violão"],
    bio: "Guitarrista profissional há mais de 15 anos, especializado em técnicas avançadas de improvisação, Blues e Rock clássico. Eleito um dos melhores professores de guitarra online da América Latina.",
    rating: 4.9,
    studentsCount: 15420
  },
  {
    id: "marcos-valle",
    name: "Marcos Valle",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200",
    specialty: "Bossa Nova & Teclado",
    instruments: ["Teclado", "Piano"],
    bio: "Pianista e produtor musical com vasta experiência no cenário de MPB e Jazz Instrumental. Autor de diversos métodos de aprendizado de harmonia prática.",
    rating: 4.8,
    studentsCount: 8900
  },
  {
    id: "juliana-santos",
    name: "Juliana Santos",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200",
    specialty: "Canto Lírico & Popular",
    instruments: ["Voz"],
    bio: "Preparadora vocal graduada em Música. Trabalha com técnicas que vão desde o aquecimento básico à interpretação dramática avançada no canto popular.",
    rating: 5.0,
    studentsCount: 12100
  },
  {
    id: "felipe-batera",
    name: "Felipe Drummond",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200",
    specialty: "Bateria & Ritmos Brasileiros",
    instruments: ["Bateria"],
    bio: "Baterista de turnê e estúdio com foco em grooves complexos, polirritmia e ritmos tradicionais brasileiros. Desenvolveu a famosa metodologia 'Groove Perfeito'.",
    rating: 4.7,
    studentsCount: 6540
  }
];

export const mockCourses = [
  {
    id: "guitarra-iniciante-blues",
    title: "Fundamentos da Guitarra Blues",
    description: "Aprenda a tocar os riffs lendários do blues a partir do zero. Domine a escala pentatônica e os compassos de 12 compassos.",
    teacherId: "gustavo-guerra",
    level: "iniciante",
    instrument: "guitarra",
    objective: "improvisacao",
    technique: "blues",
    format: "aula_curta",
    duration: "4h 30m",
    thumbnail: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&q=80&w=600&h=400",
    rating: 4.9,
    materials: [
      { name: "Ebook - Escala Pentatônica Prática.pdf", size: "4.2 MB", type: "pdf" },
      { name: "Backing Track - Slow Blues in A.mp3", size: "8.5 MB", type: "audio" }
    ],
    lessons: [
      {
        id: "git-blues-l1",
        title: "A Anatomia da Guitarra e Postura",
        duration: "10m 15s",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        summary: "Nesta primeira aula você aprenderá a postura correta para segurar o instrumento, afinação básica e posicionamento das mãos.",
        materials: ["Guia de Postura e Dedos.pdf"],
        assuntos: ["Postura", "Afinação", "Mão Direita"],
        qa: [
          { author: "Ronaldo S.", avatar: "", question: "Como evitar dor no dedão da mão esquerda?", answer: "Mantenha o polegar no meio do braço da guitarra, sem pressionar muito forte. A força vem dos dedos e não de uma pinça esmagadora!" }
        ]
      },
      {
        id: "git-blues-l2",
        title: "O Padrão Clássico de 12 Compassos (12-Bar)",
        duration: "15m 30s",
        videoUrl: "https://www.w3schools.com/html/movie.mp4",
        summary: "Domine a estrutura harmônica essencial que serve de base para 99% das músicas de blues no mundo todo.",
        materials: ["Partitura e Tablatura - 12 Bar.pdf"],
        assuntos: ["Harmonia", "Estrutura", "Acordes de Blues"],
        qa: []
      },
      {
        id: "git-blues-l3",
        title: "Sua Primeira Escala: A Pentatônica Menor",
        duration: "18m 45s",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        summary: "A escala mais famosa do mundo da guitarra. Vamos destrinchar o primeiro desenho ('shape') em Lá Menor.",
        materials: ["Shape 1 Pentatonica Am.pdf"],
        assuntos: ["Escalas", "Pentatônica", "Digitação"],
        qa: [
          { author: "Aline M.", avatar: "", question: "Posso usar essa escala para improvisar em qualquer tom?", answer: "Sim, basta transpor o mesmo desenho para a nota fundamental correspondente no braço!" }
        ]
      },
      {
        id: "git-blues-l4",
        title: "Expressividade: Bends, Slides e Vibrato",
        duration: "20m 00s",
        videoUrl: "https://www.w3schools.com/html/movie.mp4",
        summary: "Adicione alma ao seu som usando técnicas avançadas de articulação. Faça sua guitarra 'cantar'.",
        materials: ["Exercicios de Articulacao.pdf"],
        assuntos: ["Articulação", "Bends", "Vibrato"],
        qa: []
      }
    ]
  },
  {
    id: "teclado-harmonia-pratica",
    title: "Harmonia Prática e Bossa Nova",
    description: "Desvende os acordes sofisticados da música brasileira. Domine inversões de acordes, extensões e ritmo de Bossa Nova.",
    teacherId: "marcos-valle",
    level: "intermediario",
    instrument: "teclado",
    objective: "teoria",
    technique: "bossa-nova",
    format: "aula_longa",
    duration: "6h 15m",
    thumbnail: "https://images.unsplash.com/photo-1552422535-c45813c61732?auto=format&fit=crop&q=80&w=600&h=400",
    rating: 4.8,
    materials: [
      { name: "Guia de Acordes com Extensões.pdf", size: "5.8 MB", type: "pdf" }
    ],
    lessons: [
      {
        id: "tec-bossa-l1",
        title: "Tétrade Básica com Sétima (Maj7, 7, m7, m7b5)",
        duration: "22m 10s",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        summary: "Diga adeus às tríades simples. Entenda a formação dos acordes de quatro notas indispensáveis no Jazz e MPB.",
        materials: ["Tetrades Basicas Teclado.pdf"],
        assuntos: ["Harmonia", "Tétrades", "Acordes com Sétima"],
        qa: []
      },
      {
        id: "tec-bossa-l2",
        title: "A Levada Clássica da Bossa Nova",
        duration: "25m 45s",
        videoUrl: "https://www.w3schools.com/html/movie.mp4",
        summary: "A independência rítmica entre a mão esquerda (marcação de baixo) e a mão direita (sincopados do piano).",
        materials: ["Exercicios Ritmo Bossa Nova.pdf"],
        assuntos: ["Ritmo", "Independência", "Levada"],
        qa: []
      }
    ]
  },
  {
    id: "canto-tecnica-vocal",
    title: "Técnica Vocal Avançada: Belting e Apoio",
    description: "Alcance agudos potentes sem esforço. Domine o belting contemporâneo, controle de apoio diafragmático e ressonância.",
    teacherId: "juliana-santos",
    level: "avancado",
    instrument: "voz",
    objective: "tecnica",
    technique: "belting",
    format: "aula_curta",
    duration: "5h 00m",
    thumbnail: "https://images.unsplash.com/photo-1516280440614-37939bbacd6a?auto=format&fit=crop&q=80&w=600&h=400",
    rating: 5.0,
    materials: [
      { name: "Audio Pack - Aquecimento Vocal.zip", size: "15.0 MB", type: "zip" }
    ],
    lessons: [
      {
        id: "voc-belt-l1",
        title: "O Segredo do Apoio Diafragmático",
        duration: "15m 12s",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        summary: "Aprenda a controlar a pressão subglótica com os músculos abdominais e intercostais.",
        materials: ["Guia Respiração e Apoio.pdf"],
        assuntos: ["Apoio", "Respiração", "Diafragma"],
        qa: []
      }
    ]
  }
];

export const mockBlogPosts = [
  {
    id: "domine-acordeon",
    title: "Domine o acordeon com arpejos e duetos",
    summary: "Aprenda a enriquecer suas melodias e harmonias utilizando técnicas avançadas de arpejo no teclado do acordeon e nos baixos.",
    author: "Thiago Rocioli",
    date: "20 Mai 2026",
    tags: ["Acordeon"],
    themeColor: "var(--accent-indigo)",
    thumbnail: "https://images.unsplash.com/photo-1589133649537-88ab4d673f8b?auto=format&fit=crop&q=80&w=1200&h=600",
    isFeatured: true
  },
  {
    id: "samba-rapido-independencia",
    title: "Samba rápido: aprenda a trabalhar a independência das mãos",
    summary: "Descubra exercícios práticos de bateria para desvincular a mão direita e esquerda na hora de manter um samba acelerado.",
    author: "Thiago Rocioli",
    date: "16 Mai 2026",
    tags: ["bateria", "técnica"],
    themeColor: "#10b981",
    thumbnail: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?auto=format&fit=crop&q=80&w=600&h=400",
    section: "ultimos"
  },
  {
    id: "cientista-brasileiro-samba",
    title: "Paulo Emílio Verzeletti: o cientista brasileiro que compunha samba",
    summary: "Conheça a história de uma das mentes mais brilhantes do Brasil que unia matemática e compassos quebrados no samba.",
    author: "Thiago Rocioli",
    date: "15 Mai 2026",
    tags: ["história", "samba"],
    themeColor: "#eab308",
    thumbnail: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&q=80&w=600&h=400",
    section: "ultimos"
  },
  {
    id: "groove-slap-bass",
    title: "O groove virtual do slap bass: técnica e impacto",
    summary: "O contrabaixo moderno exige domínio do slap. Veja como impactar a rítmica da banda usando apenas o polegar.",
    author: "Thiago Rocioli",
    date: "14 Mai 2026",
    tags: ["contrabaixo", "técnica"],
    themeColor: "#f97316",
    thumbnail: "https://images.unsplash.com/photo-1550291652-6cb90046de1b?auto=format&fit=crop&q=80&w=600&h=400",
    section: "ultimos"
  },
  {
    id: "reggae-identidade-musical",
    title: "Veja como o Reggae moldou a identidade musical",
    summary: "A importância do contra-tempo e como a música jamaicana influenciou bandas de rock, pop e hip-hop em todo o mundo.",
    author: "Thiago Rocioli",
    date: "11 Mai 2026",
    tags: ["teoria", "reggae"],
    themeColor: "#eab308",
    thumbnail: "https://images.unsplash.com/photo-1525926477800-7a3dbcfaf8bc?auto=format&fit=crop&q=80&w=600&h=400",
    section: "acessados"
  },
  {
    id: "rock-estilo-musical",
    title: "O rock nunca é só um estilo musical!",
    summary: "Atitude, distorção e pentatônicas. Por que o rock sobreviveu a tantas décadas de inovações sonoras?",
    author: "Thiago Rocioli",
    date: "8 Mai 2026",
    tags: ["guitarra", "rock"],
    themeColor: "#eab308",
    thumbnail: "https://images.unsplash.com/photo-1511735111819-9a3f7709049c?auto=format&fit=crop&q=80&w=600&h=400",
    section: "acessados"
  },
  {
    id: "acentos-semicolcheias",
    title: "Acentos em semicolcheias: a arte do baterista maestro",
    summary: "Dicas avançadas de percussão para inserir dinâmicas precisas em levadas de ritmo extremamente complexas.",
    author: "Thiago Rocioli",
    date: "6 Mai 2026",
    tags: ["bateria", "teoria"],
    themeColor: "#10b981",
    thumbnail: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=600&h=400",
    section: "acessados"
  }
];

export const mockLeaderboard = [
  { rank: 1, name: "Lucas Fernandes", points: 8450, avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=80&h=80" },
  { rank: 2, name: "Mariana Souza", points: 7920, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=80&h=80" },
  { rank: 3, name: "Você (Victor)", points: 5400, avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=80&h=80" },
  { rank: 4, name: "Pedro Henrique", points: 5120, avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=80&h=80" },
  { rank: 5, name: "Carla Borges", points: 4890, avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=80&h=80" }
];

export const mockUserStats = {
  name: "Victor",
  colcheias: 5400,
  level: "Intermediário",
  activeStreak: 12,
  completedCoursesCount: 1,
  completedLessonsCount: 5,
  certificates: [
    { id: "cert-01", courseTitle: "Iniciação ao Violão Clássico", date: "24 Abr 2026", duration: "12 horas" }
  ],
  achievements: [
    { id: "badge-01", title: "Primeiros Passos", desc: "Concluiu sua primeira lição na plataforma.", icon: "🎯", unlocked: true },
    { id: "badge-02", title: "Foco Total", desc: "Manteve ofensiva diária (streak) por 7 dias.", icon: "🔥", unlocked: true },
    { id: "badge-03", title: "Mestre do Tempo", desc: "Praticou mais de 1 hora usando o metrônomo.", icon: "⏱️", unlocked: true },
    { id: "badge-04", title: "Poliglota Instrumental", desc: "Estudou cursos de 2 instrumentos diferentes.", icon: "🎸", unlocked: false }
  ]
};

export const mockTools = [
  { id: "afinador", title: "Afinador Cromático", desc: "Afine seu instrumento em tempo real usando o microfone do celular ou computador.", icon: "guitar-pitch" },
  { id: "metronomo", title: "Metrônomo Interativo", desc: "Ajuste batidas por minuto (BPM), assinaturas de tempo e treine com precisão milimétrica.", icon: "clock" },
  { id: "campos-harmonicos", title: "Campos Harmônicos", desc: "Explore escalas maiores e menores e ouça os acordes gerados em cada tom.", icon: "music" },
  { id: "criador-acordes", title: "Criador de Acordes", desc: "Desenhe posições no braço da guitarra para descobrir acordes e reproduzir o som.", icon: "fretboard" }
];
