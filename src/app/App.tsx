import { useState } from "react";
import {
  Waves,
  Fish,
  Shield,
  Microscope,
  MapPin,
  Droplets,
  ChevronRight,
  Sparkles,
  Brain,
  Heart,
} from "lucide-react";
import * as Tabs from "@radix-ui/react-tabs";
import { motion } from "motion/react";

export default function App() {
  const [currentView, setCurrentView] = useState<
    "home" | "visual" | "scientific"
  >("home");
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedImage, setSelectedImage] = useState<{
    image: string;
    title: string;
    explanation: string;
    naturalColor: string;
    aquariumColor: string;
  } | null>(null);

  const jellyfish = [
    {
      name: "Água-Viva-Lua",
      scientific: "Aurelia aurita",
      image:
        "https://images.unsplash.com/photo-1722583881397-b74fdc551cf7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      description:
        "A mais comum dos oceanos, possui corpo translúcido com quatro gônadas circulares visíveis.",
      toxicity: "Baixa",
      habitat: "Águas costeiras temperadas e tropicais",
      size: "5-40 cm de diâmetro",
    },
    {
      name: "Caravela-Portuguesa",
      scientific: "Physalia physalis",
      image:
        "https://images.unsplash.com/photo-1493662343807-764d88adb657?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      description:
        "Tecnicamente não é uma água-viva, mas uma colônia de hidrozoários. Possui tentáculos que podem atingir 50 metros.",
      toxicity: "Muito Alta - Potencialmente Letal",
      habitat: "Oceanos tropicais e subtropicais",
      size: "30 cm (corpo) + tentáculos até 50m",
    },
    {
      name: "Água-Viva-Caixa",
      scientific: "Chironex fleckeri",
      image:
        "https://images.unsplash.com/photo-1545537619-3b5475acd977?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      description:
        "Considerada a água-viva mais venenosa do mundo. Possui até 15 tentáculos com 5.000 células urticantes cada.",
      toxicity: "Extrema - Letal",
      habitat:
        "Águas costeiras da Austrália e Sudeste Asiático",
      size: "20 cm (corpo) + tentáculos até 3m",
    },
    {
      name: "Água-Viva-Juba-de-Leão",
      scientific: "Cyanea capillata",
      image:
        "https://images.unsplash.com/photo-1491782807082-4e6d51f95fb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      description:
        "A maior espécie de água-viva conhecida. Seus tentáculos podem ultrapassar 36 metros de comprimento.",
      toxicity: "Moderada a Alta",
      habitat:
        "Águas frias do Ártico, Atlântico Norte e Pacífico",
      size: "Até 2m de diâmetro + tentáculos até 36m",
    },
    {
      name: "Água-Viva Bioluminescente",
      scientific: "Pelagia noctiluca",
      image:
        "https://images.unsplash.com/photo-1701008321995-3c9e8fb7e226?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      description:
        "Emite bioluminescência quando perturbada, criando um espetáculo de luz natural no oceano.",
      toxicity: "Moderada",
      habitat: "Mar Mediterrâneo e oceanos tropicais",
      size: "10-15 cm de diâmetro",
    },
    {
      name: "Água-Viva-Cristal",
      scientific: "Aequorea victoria",
      image:
        "https://images.unsplash.com/photo-1493662404096-9ecc84ebba6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      description:
        "Famosa por conter a proteína GFP (Green Fluorescent Protein), revolucionária para a ciência médica.",
      toxicity: "Muito Baixa",
      habitat: "Costa oeste da América do Norte",
      size: "5-10 cm de diâmetro",
    },
  ];

  const colorfulGallery = [
    {
      image:
        "https://images.unsplash.com/photo-1751171091798-8d1b2f1f7c12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      color: "Rosa Vibrante",
      fact: "Bioluminescência natural",
      title:
        "Água-Viva Rosa - Coloração por Proteínas Fluorescentes",
      explanation:
        "Esta tonalidade rosa intensa é resultado de proteínas fluorescentes naturais presentes em seus tecidos. Estas proteínas absorvem luz azul e ultravioleta, emitindo luz rosa-avermelhada. Algumas espécies desenvolveram essa coloração como mecanismo de defesa contra radiação UV ou para comunicação visual entre indivíduos da mesma espécie.",
      naturalColor:
        "Na natureza, a cor rosa aparece principalmente em águas mais rasas (0-50m) onde há maior penetração de luz solar. A intensidade varia conforme a quantidade de plâncton bioluminescente ingerido e o nível de exposição à luz. Em águas profundas, essas mesmas espécies tendem a ser mais pálidas ou translúcidas.",
      aquariumColor:
        "Em aquários, a cor rosa é intensificada através de iluminação LED azul e actínica (espectro 400-480nm). A alimentação controlada com zooplâncton rico em carotenoides e a manutenção de parâmetros específicos de pH (8.1-8.4) e salinidade (1.024-1.026) também contribuem para manter a coloração vibrante. Sistemas de iluminação UV controlada podem estimular a produção de proteínas fluorescentes.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1576565693689-c7b09e251f0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      color: "Roxo e Verde Neon",
      fact: "Efeito fluorescente",
      title:
        "Água-Viva Multicolorida - Fenômeno de Fluorescência Múltipla",
      explanation:
        "Esta espécie exibe simultaneamente proteínas GFP (Green Fluorescent Protein) e proteínas do espectro vermelho-roxo. O efeito multicolorido ocorre quando diferentes partes do corpo contêm concentrações variadas dessas proteínas. O verde aparece nos tentáculos devido à alta concentração de GFP, enquanto o roxo predomina na umbrela por proteínas cromoproteicas especiais.",
      naturalColor:
        "No oceano, estas cores servem múltiplas funções: o verde atrai pequenos organismos fototrópicos que servem de presa, enquanto o roxo pode funcionar como camuflagem em certas profundidades (200-500m) onde a luz penetra de forma filtrada. A combinação cria um efeito de 'luz fantasma' que confunde predadores.",
      aquariumColor:
        "Aquários especializados utilizam sistemas de iluminação RGB programáveis para realçar ambas as colorações. LEDs violeta (380-420nm) estimulam a fluorescência verde, enquanto LEDs azul royal (450-470nm) realçam os tons roxos. A temperatura da água entre 12-18°C e correntes moderadas (10-15cm/s) são essenciais para manter a produção contínua dessas proteínas. Sem a iluminação correta, essas águas-vivas aparecem quase transparentes.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1550027787-0d523f444ea1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      color: "Amarelo Dourado",
      fact: "Pigmentação por dieta",
      title:
        "Água-Viva Dourada - Pigmentação por Simbiose e Dieta",
      explanation:
        "A coloração amarelo-dourada é frequentemente resultado de algas simbióticas (zooxantelas) vivendo nos tecidos da água-viva, similar aos corais. Estas algas microscópicas contêm clorofila e carotenoides que conferem a tonalidade dourada. Em troca de abrigo, as algas realizam fotossíntese e compartilham nutrientes com a água-viva - uma relação mutualística perfeita.",
      naturalColor:
        "Em ambientes naturais, especialmente em águas tropicais rasas e claras, estas águas-vivas apresentam coloração mais intensa devido à alta atividade fotossintética das zooxantelas. A cor também pode ser influenciada pela dieta rica em crustáceos contendo astaxantina (pigmento vermelho-alaranjado que se converte em tons dourados). Espécies como a Cassiopea (água-viva de cabeça para baixo) são exemplos clássicos.",
      aquariumColor:
        "Em cativeiro, manter a cor dourada requer iluminação intensa de espectro completo (6500-10000K) por 8-12 horas diárias para sustentar as zooxantelas. Alimentação suplementar com artêmia enriquecida com spirulina (rica em carotenoides) intensifica a pigmentação. Tanques rasos com fluxo laminar permitem que a água-viva se posicione próximo à superfície, maximizando a exposição à luz. Sem luz adequada, as zooxantelas morrem e a água-viva perde a cor dourada em 2-3 semanas.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1571625109531-5dc31c50de7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      color: "Laranja Luminoso",
      fact: "Cores artificiais de aquário",
      title:
        "Água-Viva Laranja - Coloração Natural e Realce Artificial",
      explanation:
        "A tonalidade laranja combina pigmentos naturais (principalmente carotenoides) com efeitos de iluminação de aquário. Algumas espécies acumulam carotenoides provenientes de sua dieta de crustáceos e krill, depositando-os nos tecidos gelatinosos. A cor laranja também pode indicar alta concentração de células urticantes (cnidócitos) que contêm proteínas pigmentadas.",
      naturalColor:
        "No habitat natural, águas-vivas laranjas são encontradas em regiões com alta abundância de krill e copépodes. A intensidade da cor varia sazonalmente - mais vibrante após períodos de alimentação abundante (primavera/verão) e mais pálida após períodos de escassez. Em águas árticas e subárticas, onde o krill é abundante, espécies como Cyanea capillata podem exibir tons laranja-avermelhados intensos.",
      aquariumColor:
        "Aquários públicos frequentemente utilizam iluminação âmbar e laranja (590-610nm) para dramatizar essas cores. A manutenção requer alimentação regular com náuplios de artêmia enriquecidos com óleo de krill (rico em astaxantina). Alguns aquários adicionam corantes alimentares aprovados (eritrosina ou beta-caroteno) ao alimento para intensificar a cor, prática controversa mas comum. Iluminação branca pura faz essas águas-vivas parecerem rosa pálido ou bege, enquanto LEDs laranjas as fazem 'explodir' em cor.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1603417338748-e8890c691fcd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      color: "Rosa e Branco",
      fact: "Translucidez perfeita",
      title:
        "Água-Viva Translúcida Rosa - Anatomia Transparente Revelada",
      explanation:
        "Esta coloração revela perfeitamente a anatomia interna da água-viva. As áreas brancas/opacas são órgãos digestivos e reprodutivos, enquanto o rosa translúcido é a mesogleia (substância gelatinosa). A transparência é uma adaptação evolutiva para camuflagem - tornando-as quase invisíveis tanto para presas quanto predadores. O rosa sutil vem de vasos radiais e canais circulatórios contendo fluidos corporais.",
      naturalColor:
        "Na natureza, essas águas-vivas são mestres da invisibilidade. A translucidez permite que 95% da luz passe através do corpo, tornando-as praticamente indetectáveis em águas claras. O rosa aparece apenas sob luz solar direta ou quando vistas de certos ângulos. Em águas turvas ou à noite, são completamente invisíveis. Esta característica é especialmente desenvolvida em espécies pelágicas de mar aberto que carecem de esconderijos físicos.",
      aquariumColor:
        "Em aquários, a transparência natural dessas águas-vivas representa um desafio visual. Curadores utilizam iluminação lateral e de fundo (backlight) para torná-las visíveis aos visitantes. Luzes LED rosa ou azul claro penetram através do corpo gelatinoso, criando um efeito etéreo. Fundos escuros (pretos ou azul-marinho profundo) são essenciais - contra fundos claros, elas simplesmente desaparecem. Algumas instalações usam projeções de luz que se movem sincronizadas com as águas-vivas, criando efeitos artísticos enquanto mantêm a visibilidade.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1525467187333-8e3f68b8e742?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      color: "Arco-íris Neon",
      fact: "Iluminação ultravioleta",
      title:
        "Águas-Vivas Neon - Espetáculo de Luz Ultravioleta",
      explanation:
        "Este espetáculo multicolorido é resultado da iluminação ultravioleta (UV) reagindo com múltiplas proteínas fluorescentes presentes em diferentes espécies. Cada cor representa uma proteína diferente: ciano (CFP), verde (GFP), amarelo (YFP), laranja (OFP) e vermelho (RFP). Essas proteínas absorvem luz UV invisível e a re-emitem como luz visível colorida - um processo chamado fluorescência de Stokes.",
      naturalColor:
        "No oceano profundo (200-1000m), onde luz solar não penetra, muitas águas-vivas desenvolveram bioluminescência própria. Produzem luz através de reações químicas entre luciferina e luciferase, criando flashes azuis ou verdes para confundir predadores ou atrair presas. As cores que vemos sob UV em aquários são versões amplificadas dessas proteínas naturais. Em profundidades onde ainda há luz residual, essas proteínas ajudam a detectar e converter os últimos fótons de luz solar em energia utilizável.",
      aquariumColor:
        "Este efeito 'discoteca subaquática' é criado artificialmente com iluminação UV blacklight (365-385nm) combinada com LED RGB programável. Aquários de águas-vivas especializados, como o Monterey Bay Aquarium, utilizam sistemas de iluminação dinâmica que alternam entre espectros UV, azul e violeta em sequências coreografadas. Cada espécie de água-viva responde diferentemente - algumas fluorescendo em verde, outras em laranja ou vermelho. O efeito arco-íris ocorre quando múltiplas espécies são exibidas juntas sob UV coordenada. Importante: exposição prolongada a UV pode danificar os tecidos, então é usado apenas em intervalos controlados para displays públicos.",
    },
  ];

  const bioluminescentGallery = [
    {
      image:
        "https://images.unsplash.com/photo-1613374933062-7aa9f54036ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      title: "Água-Viva Azul Elétrico",
      explanation:
        "Fluorescência intensificada por iluminação actínica especializada que simula luz ultravioleta oceânica.",
      naturalColor:
        "No oceano, essa espécie emite luz azul-esverdeada através de fotoproteínas quando perturbada mecanicamente. Vive em zonas mesopelágicas (200-1000m) onde cria flashes luminosos para confundir predadores.",
      aquariumColor:
        "Em aquários, LEDs azul royal (465nm) e actínico (420nm) estimulam as proteínas GFP. A água filtrada por UV e baixa temperatura (10-14°C) mantêm a fluorescência intensa.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1749645324814-9ddcb62ec95c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      title: "Medusa Fantasma Vermelha",
      explanation:
        "Coloração vermelha profunda obtida através de cromatóforos especializados e iluminação vermelha direcionada.",
      naturalColor:
        "Em profundidades abissais (1000-3000m), o vermelho funciona como invisibilidade perfeita - água absorve luz vermelha rapidamente. Predadores de águas profundas não detectam esse comprimento de onda.",
      aquariumColor:
        "Aquários utilizam LEDs vermelhos de baixa intensidade (630-660nm) que não interferem no comportamento natural. Luz vermelha também minimiza estresse e permite observação noturna sem perturbar os animais.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1704397444490-40485459b191?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      title: "Água-Viva Carmesim Luminosa",
      explanation:
        "Combinação de pigmentação natural por astaxantina e bioluminescência vermelha rara.",
      naturalColor:
        "Esta espécie se alimenta exclusivamente de krill antártico rico em astaxantina. A bioluminescência vermelha é extremamente rara (apenas 5% das espécies bioluminescentes) e usada para comunicação intraespecífica.",
      aquariumColor:
        "Manutenção exige dieta de krill congelado enriquecido e iluminação vermelha pulsante (640nm) que imita padrões naturais de flash. Temperatura muito fria necessária: 2-6°C.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1603916152474-397e8df0de9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      title: "Medusa Ciano Bioluminescente",
      explanation:
        "Proteína CFP (Cyan Fluorescent Protein) mutante que emite ciano brilhante sob excitação UV.",
      naturalColor:
        "Habita zonas de transição (50-200m) onde luz solar filtrada ainda penetra. A cor ciano é visível para outras águas-vivas mas quase invisível para peixes predadores, oferecendo vantagem evolutiva.",
      aquariumColor:
        "Requer iluminação UV-A (365nm) pulsada em ciclos de 30 segundos. Sistemas de filtragem especial removem qualquer contaminação que poderia absorver UV e reduzir a fluorescência.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1578494514347-3bc8c8f7e3fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      title: "Água-Viva Laranja Ígnea",
      explanation:
        "Concentração extrema de carotenoides nos tecidos cria aparência de 'fogo líquido'.",
      naturalColor:
        "Encontrada em águas ricas em zooplâncton durante blooms de fitoplâncton. A cor laranja intensifica durante temporadas de reprodução como sinalização visual para atrair parceiros.",
      aquariumColor:
        "Alimentação controlada com rotíferos e copépodes marinhos naturalmente ricos em carotenoides. Iluminação amarelo-laranja (580-600nm) realça dramaticamente a cor natural sem distorcê-la artificialmente.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1642511917529-0561478b2dbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      title: "Grupo de Medusas Violeta",
      explanation:
        "Espécie colonial que demonstra sincronização de padrões de fluorescência quando em grupo.",
      naturalColor:
        "Vivem em grupos de 50-200 indivíduos. Quando ameaçadas, sincronizam pulsos bioluminescentes violetas criando 'nuvem de luz' que desoriente predadores - comportamento social raro em cnidários.",
      aquariumColor:
        "Tanques específicos com correntes circulares lentas mantêm o grupo coeso. Iluminação violeta (405nm) estimula a sincronização artificial dos pulsos. Densidade populacional controlada: 5-8 indivíduos por 100 litros.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1570952628890-60c27a3884c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      title: "Água-Viva Rosa Translúcida",
      explanation:
        "Transparência extrema com vasos radiais rosa visíveis - estrutura interna revelada pela iluminação lateral.",
      naturalColor:
        "Adaptação para águas claras tropicais. Transparência de 98% torna-a invisível. Rosa aparece apenas nos canais digestivos após alimentação com zooplâncton rosado.",
      aquariumColor:
        "Backlight LED branco frio (6500K) com filtros rosa laterais. Técnica 'edge-lit' ilumina apenas as bordas, criando efeito de 'contorno fantasma' sem perder a transparência característica.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1733146113666-caf7465bae09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      title: "Medusa Vermelha Abissal",
      explanation:
        "Adaptação de águas profundas com fotóforos (órgãos produtores de luz) vermelhos para caça.",
      naturalColor:
        "Usa bioluminescência vermelha como 'lanterna de caça' em profundidades de 2000-4000m. Presa não detecta luz vermelha, mas a água-viva vê reflexos, permitindo caça furtiva no escuro absoluto.",
      aquariumColor:
        "Sistemas de alta pressão simulam ambiente abissal. Iluminação infravermelha próxima (700-730nm) para observação humana + LEDs vermelhos (660nm) para comportamento natural. Temperatura: 2-4°C, pressão simulada.",
    },
  ];

  if (currentView === "home") {
    return (
      <div className="min-h-screen bg-black overflow-hidden">
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <motion.div
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0"
          >
            <img
              src="https://images.unsplash.com/photo-1751171091798-8d1b2f1f7c12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080"
              alt="Água-viva colorida"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80"></div>
          </motion.div>

          <div className="relative z-10 text-center px-6 max-w-5xl">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
            >
              <div className="flex items-center justify-center gap-3 mb-6">
                <Waves className="w-16 h-16 text-cyan-400" />
                <Sparkles className="w-12 h-12 text-pink-400" />
              </div>
              <h1 className="text-7xl md:text-8xl font-bold text-white mb-6 drop-shadow-2xl">
                Águas-Vivas
              </h1>
              <p className="text-3xl md:text-4xl text-cyan-300 mb-4 font-light">
                Maravilhas Luminosas dos Oceanos
              </p>
              <p className="text-xl text-white/90 max-w-3xl mx-auto mb-12 leading-relaxed">
                Explore o fascinante mundo destes seres
                gelatinosos que flutuam pelos oceanos há mais de
                <span className="text-cyan-400 font-bold">
                  {" "}
                  500 milhões de anos
                </span>
                . Descubra suas cores vibrantes, toxinas mortais
                e segredos científicos.
              </p>

              <motion.button
                onClick={() => setCurrentView("visual")}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-12 py-5 rounded-full text-xl font-bold hover:from-cyan-400 hover:to-blue-500 transition-all shadow-2xl hover:shadow-cyan-500/50 hover:scale-105 flex items-center gap-3 mx-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Iniciar Exploração Visual
                <ChevronRight className="w-6 h-6" />
              </motion.button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/60 text-sm animate-bounce"
          >
            Role para descobrir mais ↓
          </motion.div>
        </section>

        {/* Galeria Colorida */}
        <section className="py-20 px-6 bg-gradient-to-b from-black via-blue-950 to-purple-950">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-5xl font-bold text-white mb-4">
                Um Espetáculo de Cores
              </h2>
              <p className="text-xl text-cyan-300 max-w-3xl mx-auto">
                As águas-vivas exibem uma paleta de cores
                extraordinária, resultado de bioluminescência,
                pigmentação natural e reflexão de luz
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {colorfulGallery.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.1,
                    duration: 0.5,
                  }}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedImage(item)}
                  className="group relative overflow-hidden rounded-2xl shadow-2xl cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.color}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {item.color}
                    </h3>
                    <p className="text-cyan-300 flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      {item.fact}
                    </p>
                    <p className="text-xs text-cyan-200 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      Clique para saber mais
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Fatos Fascinantes */}
        <section className="py-20 px-6 bg-gradient-to-b from-purple-950 via-blue-950 to-black">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-5xl font-bold text-white mb-4">
                Fatos Extraordinários
              </h2>
              <p className="text-xl text-purple-300">
                Criaturas que desafiam nossa compreensão da
                biologia
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-cyan-900/40 to-blue-900/40 p-8 rounded-2xl border border-cyan-500/30 backdrop-blur-sm"
              >
                <Brain className="w-12 h-12 text-cyan-400 mb-4" />
                <h3 className="text-2xl font-bold text-white mb-3">
                  Sem Cérebro
                </h3>
                <p className="text-cyan-200">
                  Não possuem cérebro, mas têm uma rede neural
                  difusa que controla seus movimentos e detecta
                  luz e odores.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-gradient-to-br from-pink-900/40 to-purple-900/40 p-8 rounded-2xl border border-pink-500/30 backdrop-blur-sm"
              >
                <Heart className="w-12 h-12 text-pink-400 mb-4" />
                <h3 className="text-2xl font-bold text-white mb-3">
                  Imortalidade
                </h3>
                <p className="text-pink-200">
                  A espécie <em>Turritopsis dohrnii</em> pode
                  reverter seu ciclo de vida, tornando-se
                  biologicamente imortal.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-green-900/40 to-emerald-900/40 p-8 rounded-2xl border border-green-500/30 backdrop-blur-sm"
              >
                <Sparkles className="w-12 h-12 text-green-400 mb-4" />
                <h3 className="text-2xl font-bold text-white mb-3">
                  Bioluminescência
                </h3>
                <p className="text-green-200">
                  Muitas espécies produzem luz própria através
                  de reações químicas, criando espetáculos
                  luminosos nas profundezas.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-br from-orange-900/40 to-red-900/40 p-8 rounded-2xl border border-orange-500/30 backdrop-blur-sm"
              >
                <Droplets className="w-12 h-12 text-orange-400 mb-4" />
                <h3 className="text-2xl font-bold text-white mb-3">
                  95% Água
                </h3>
                <p className="text-orange-200">
                  Seu corpo é composto por 95% de água,
                  tornando-as quase transparentes e extremamente
                  leves.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Mais Imagens Coloridas */}
        <section className="py-20 px-6 bg-black">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-5xl font-bold text-white mb-4">
                Galeria Bioluminescente
              </h2>
              <p className="text-xl text-cyan-300">
                Descubra a diversidade visual destes organismos
                extraordinários
              </p>
            </motion.div>

            <div className="grid md:grid-cols-4 gap-4">
              {bioluminescentGallery.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.05,
                    duration: 0.5,
                  }}
                  whileHover={{ scale: 1.1, zIndex: 10 }}
                  onClick={() => setSelectedImage(item)}
                  className="group overflow-hidden rounded-xl shadow-2xl cursor-pointer relative"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-64 object-cover group-hover:brightness-110 transition-all"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <p className="text-white text-center px-4">
                      Clique para detalhes
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-24 px-6 bg-gradient-to-t from-blue-950 to-black">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl font-bold text-white mb-6">
                Pronto para mergulhar mais fundo?
              </h2>
              <p className="text-2xl text-cyan-300 mb-12">
                Descubra anatomia detalhada, hábitos
                alimentares, habitat e muito mais
              </p>
              <motion.button
                onClick={() => setCurrentView("scientific")}
                className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 text-white px-16 py-6 rounded-full text-2xl font-bold hover:shadow-2xl hover:shadow-purple-500/50 transition-all flex items-center gap-4 mx-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Microscope className="w-8 h-8" />
                Explorar Conteúdo Científico
                <ChevronRight className="w-8 h-8" />
              </motion.button>
            </motion.div>
          </div>
        </section>

        {/* Modal de Imagem */}
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-6xl w-full bg-gradient-to-br from-blue-950 to-purple-950 rounded-2xl overflow-hidden shadow-2xl border border-cyan-500/30"
            >
              <div className="relative">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="w-full h-[60vh] object-cover"
                />
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 bg-black/70 hover:bg-black text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="p-8 max-h-[40vh] overflow-y-auto">
                <h2 className="text-4xl font-bold text-white mb-6">
                  {selectedImage.title}
                </h2>

                <div className="space-y-6">
                  <div className="bg-blue-900/40 p-6 rounded-xl border border-cyan-500/30">
                    <h3 className="text-2xl font-bold text-cyan-300 mb-3 flex items-center gap-2">
                      <Sparkles className="w-6 h-6" />
                      Por Que Esta Cor?
                    </h3>
                    <p className="text-white leading-relaxed text-lg">
                      {selectedImage.explanation}
                    </p>
                  </div>

                  <div className="bg-blue-800/40 p-6 rounded-xl border border-blue-500/30">
                    <h3 className="text-2xl font-bold text-blue-300 mb-3 flex items-center gap-2">
                      <Waves className="w-6 h-6" />
                      No Oceano Natural
                    </h3>
                    <p className="text-white leading-relaxed text-lg">
                      {selectedImage.naturalColor}
                    </p>
                  </div>

                  <div className="bg-purple-900/40 p-6 rounded-xl border border-purple-500/30">
                    <h3 className="text-2xl font-bold text-purple-300 mb-3 flex items-center gap-2">
                      <Fish className="w-6 h-6" />
                      Em Aquários
                    </h3>
                    <p className="text-white leading-relaxed text-lg">
                      {selectedImage.aquariumColor}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    );
  }

  if (currentView === "visual") {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-950 via-purple-950 to-black">
        {/* Header Visual */}
        <header className="bg-gradient-to-r from-purple-800 to-pink-800 text-white shadow-2xl sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
            <button
              onClick={() => setCurrentView("home")}
              className="bg-purple-700/50 hover:bg-purple-700 px-4 py-2 rounded-lg transition-all flex items-center gap-2"
            >
              ← Voltar à Home
            </button>
            <div className="flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-pink-300" />
              <h1 className="text-3xl font-bold">
                Exploração Visual
              </h1>
            </div>
            <button
              onClick={() => setCurrentView("scientific")}
              className="bg-cyan-600 hover:bg-cyan-500 px-4 py-2 rounded-lg transition-all flex items-center gap-2"
            >
              <Microscope className="w-5 h-5" />
              Conteúdo Científico
            </button>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-6 py-12">
          {/* Galeria de Cores */}
          <section className="mb-20">
            <h2 className="text-5xl font-bold text-white mb-4 text-center">
              Espetáculo de Cores
            </h2>
            <p className="text-xl text-cyan-300 text-center mb-12 max-w-3xl mx-auto">
              Clique em cada imagem para descobrir os segredos
              científicos por trás dessas cores impressionantes
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {colorfulGallery.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: index * 0.1,
                    duration: 0.5,
                  }}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedImage(item)}
                  className="group relative overflow-hidden rounded-2xl shadow-2xl cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.color}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {item.color}
                    </h3>
                    <p className="text-cyan-300 flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      {item.fact}
                    </p>
                    <p className="text-sm text-cyan-200 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      🔍 Clique para análise completa
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Galeria Bioluminescente */}
          <section>
            <h2 className="text-5xl font-bold text-white mb-4 text-center">
              Galeria Bioluminescente
            </h2>
            <p className="text-xl text-purple-300 text-center mb-12 max-w-3xl mx-auto">
              Explore como essas criaturas se iluminam tanto nas
              profundezas oceânicas quanto em aquários
              especializados
            </p>
            <div className="grid md:grid-cols-4 gap-4">
              {bioluminescentGallery.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: index * 0.05,
                    duration: 0.5,
                  }}
                  whileHover={{ scale: 1.1, zIndex: 10 }}
                  onClick={() => setSelectedImage(item)}
                  className="group overflow-hidden rounded-xl shadow-2xl cursor-pointer relative"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-64 object-cover group-hover:brightness-110 transition-all"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-white font-bold text-sm">
                      {item.title}
                    </p>
                    <p className="text-cyan-300 text-xs mt-1">
                      Clique para detalhes
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </div>

        {/* Modal de Imagem */}
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-6xl w-full bg-gradient-to-br from-blue-950 to-purple-950 rounded-2xl overflow-hidden shadow-2xl border border-cyan-500/30 my-8"
            >
              <div className="relative">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="w-full max-h-[60vh] object-contain bg-black"
                />
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 bg-black/70 hover:bg-black text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="p-8 max-h-[50vh] overflow-y-auto">
                <h2 className="text-4xl font-bold text-white mb-6">
                  {selectedImage.title}
                </h2>

                <div className="space-y-6">
                  <div className="bg-blue-900/40 p-6 rounded-xl border border-cyan-500/30">
                    <h3 className="text-2xl font-bold text-cyan-300 mb-3 flex items-center gap-2">
                      <Sparkles className="w-6 h-6" />
                      Por Que Esta Cor?
                    </h3>
                    <p className="text-white leading-relaxed text-lg">
                      {selectedImage.explanation}
                    </p>
                  </div>

                  <div className="bg-blue-800/40 p-6 rounded-xl border border-blue-500/30">
                    <h3 className="text-2xl font-bold text-blue-300 mb-3 flex items-center gap-2">
                      <Waves className="w-6 h-6" />
                      No Oceano Natural
                    </h3>
                    <p className="text-white leading-relaxed text-lg">
                      {selectedImage.naturalColor}
                    </p>
                  </div>

                  <div className="bg-purple-900/40 p-6 rounded-xl border border-purple-500/30">
                    <h3 className="text-2xl font-bold text-purple-300 mb-3 flex items-center gap-2">
                      <Fish className="w-6 h-6" />
                      Em Aquários
                    </h3>
                    <p className="text-white leading-relaxed text-lg">
                      {selectedImage.aquariumColor}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-950 via-blue-900 to-slate-900">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-800 to-cyan-800 text-white shadow-2xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <button
            onClick={() => setCurrentView("home")}
            className="bg-blue-700/50 hover:bg-blue-700 px-4 py-2 rounded-lg transition-all flex items-center gap-2"
          >
            ← Voltar à Home
          </button>
          <div className="flex items-center gap-3">
            <Microscope className="w-8 h-8 text-cyan-300" />
            <h1 className="text-3xl font-bold">
              Conteúdo Científico
            </h1>
          </div>
          <button
            onClick={() => setCurrentView("visual")}
            className="bg-purple-600 hover:bg-purple-500 px-4 py-2 rounded-lg transition-all flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            Exploração Visual
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <Tabs.Root
          value={activeTab}
          onValueChange={setActiveTab}
        >
          <Tabs.List className="flex gap-2 mb-8 flex-wrap border-b border-blue-700 pb-2">
            <Tabs.Trigger
              value="overview"
              className="px-6 py-3 rounded-t-lg transition-all data-[state=active]:bg-blue-800 data-[state=active]:text-white text-blue-200 hover:bg-blue-800/50"
            >
              <Microscope className="w-4 h-4 inline mr-2" />
              Visão Geral
            </Tabs.Trigger>
            <Tabs.Trigger
              value="anatomy"
              className="px-6 py-3 rounded-t-lg transition-all data-[state=active]:bg-blue-800 data-[state=active]:text-white text-blue-200 hover:bg-blue-800/50"
            >
              Anatomia
            </Tabs.Trigger>
            <Tabs.Trigger
              value="feeding"
              className="px-6 py-3 rounded-t-lg transition-all data-[state=active]:bg-blue-800 data-[state=active]:text-white text-blue-200 hover:bg-blue-800/50"
            >
              <Fish className="w-4 h-4 inline mr-2" />
              Alimentação
            </Tabs.Trigger>
            <Tabs.Trigger
              value="species"
              className="px-6 py-3 rounded-t-lg transition-all data-[state=active]:bg-blue-800 data-[state=active]:text-white text-blue-200 hover:bg-blue-800/50"
            >
              Espécies
            </Tabs.Trigger>
            <Tabs.Trigger
              value="habitat"
              className="px-6 py-3 rounded-t-lg transition-all data-[state=active]:bg-blue-800 data-[state=active]:text-white text-blue-200 hover:bg-blue-800/50"
            >
              <MapPin className="w-4 h-4 inline mr-2" />
              Habitat
            </Tabs.Trigger>
            <Tabs.Trigger
              value="danger"
              className="px-6 py-3 rounded-t-lg transition-all data-[state=active]:bg-blue-800 data-[state=active]:text-white text-blue-200 hover:bg-blue-800/50"
            >
              <Shield className="w-4 h-4 inline mr-2" />
              Toxicidade
            </Tabs.Trigger>
          </Tabs.List>

          {/* Visão Geral */}
          <Tabs.Content value="overview" className="text-white">
            <div className="bg-blue-900/30 rounded-2xl p-8 backdrop-blur-sm border border-blue-700/50">
              <h2 className="text-3xl font-bold mb-6 text-cyan-300">
                O que são Águas-Vivas?
              </h2>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <img
                    src="https://images.unsplash.com/photo-1514637246609-c479ababc188?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080"
                    alt="Água-viva em close"
                    className="w-full h-80 object-cover rounded-xl shadow-2xl"
                  />
                </div>
                <div className="space-y-4">
                  <p className="text-lg leading-relaxed">
                    As águas-vivas pertencem ao filo{" "}
                    <strong className="text-cyan-300">
                      Cnidaria
                    </strong>
                    , que também inclui corais e
                    anêmonas-do-mar. São animais invertebrados
                    compostos por aproximadamente{" "}
                    <strong>95% de água</strong>, daí sua
                    aparência gelatinosa e translúcida
                    característica.
                  </p>
                  <p className="text-lg leading-relaxed">
                    Estes organismos marinhos existem há mais de{" "}
                    <strong className="text-cyan-300">
                      500 milhões de anos
                    </strong>
                    , antecedendo os dinossauros e até mesmo a
                    maioria das plantas terrestres. Sua
                    longevidade evolutiva demonstra sua notável
                    adaptação aos ambientes oceânicos.
                  </p>
                  <div className="bg-blue-800/50 p-4 rounded-lg border-l-4 border-cyan-400">
                    <p className="font-semibold text-cyan-300 mb-2">
                      Curiosidade Biológica:
                    </p>
                    <p>
                      Algumas espécies de águas-vivas, como a{" "}
                      <em>Turritopsis dohrnii</em>, são
                      biologicamente imortais, podendo reverter
                      seu ciclo de vida de volta ao estágio de
                      pólipo indefinidamente.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div className="bg-blue-800/40 p-6 rounded-xl border border-cyan-700/50">
                  <Microscope className="w-10 h-10 text-cyan-400 mb-3" />
                  <h3 className="text-xl font-bold mb-2 text-cyan-300">
                    Estrutura Simples
                  </h3>
                  <p>
                    Não possuem cérebro, coração, ossos ou
                    sistema respiratório. Sua simplicidade
                    anatômica é uma das chaves de seu sucesso
                    evolutivo.
                  </p>
                </div>
                <div className="bg-blue-800/40 p-6 rounded-xl border border-cyan-700/50">
                  <Droplets className="w-10 h-10 text-cyan-400 mb-3" />
                  <h3 className="text-xl font-bold mb-2 text-cyan-300">
                    Composição Aquosa
                  </h3>
                  <p>
                    95% do corpo é água, tornando-as
                    extremamente leves e permitindo flutuação
                    eficiente nas correntes oceânicas.
                  </p>
                </div>
                <div className="bg-blue-800/40 p-6 rounded-xl border border-cyan-700/50">
                  <Waves className="w-10 h-10 text-cyan-400 mb-3" />
                  <h3 className="text-xl font-bold mb-2 text-cyan-300">
                    Distribuição Global
                  </h3>
                  <p>
                    Encontradas em todos os oceanos do mundo,
                    desde águas tropicais quentes até as
                    profundezas gélidas do Ártico.
                  </p>
                </div>
              </div>
            </div>
          </Tabs.Content>

          {/* Anatomia */}
          <Tabs.Content value="anatomy" className="text-white">
            <div className="bg-blue-900/30 rounded-2xl p-8 backdrop-blur-sm border border-blue-700/50">
              <h2 className="text-3xl font-bold mb-6 text-cyan-300">
                Anatomia e Fisiologia
              </h2>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="bg-blue-800/50 p-6 rounded-xl">
                    <h3 className="text-2xl font-bold mb-4 text-cyan-300">
                      Estrutura Corporal
                    </h3>
                    <ul className="space-y-3">
                      <li className="flex gap-3">
                        <span className="text-cyan-400 font-bold">
                          •
                        </span>
                        <div>
                          <strong className="text-cyan-300">
                            Umbrela (Sino):
                          </strong>{" "}
                          A parte superior em forma de sino ou
                          cúpula. Contém a cavidade
                          gastrovascular e músculos para
                          propulsão.
                        </div>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-cyan-400 font-bold">
                          •
                        </span>
                        <div>
                          <strong className="text-cyan-300">
                            Tentáculos:
                          </strong>{" "}
                          Extensões longas e flexíveis equipadas
                          com cnidócitos (células urticantes).
                          Podem variar de 4 a centenas.
                        </div>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-cyan-400 font-bold">
                          •
                        </span>
                        <div>
                          <strong className="text-cyan-300">
                            Manúbrio:
                          </strong>{" "}
                          Estrutura tubular que serve como boca
                          e ânus simultaneamente.
                        </div>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-cyan-400 font-bold">
                          •
                        </span>
                        <div>
                          <strong className="text-cyan-300">
                            Gônadas:
                          </strong>{" "}
                          Órgãos reprodutivos visíveis em muitas
                          espécies como formas circulares ou em
                          ferradura.
                        </div>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-cyan-400 font-bold">
                          •
                        </span>
                        <div>
                          <strong className="text-cyan-300">
                            Mesogleia:
                          </strong>{" "}
                          Camada gelatinosa espessa que
                          constitui a maior parte do corpo.
                        </div>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-blue-800/50 p-6 rounded-xl">
                    <h3 className="text-2xl font-bold mb-4 text-cyan-300">
                      Cnidócitos: Arma Microscópica
                    </h3>
                    <p className="mb-3">
                      Os cnidócitos são células especializadas
                      únicas dos cnidários. Cada célula contém
                      um{" "}
                      <strong className="text-cyan-300">
                        nematocisto
                      </strong>{" "}
                      - uma cápsula com um filamento enrolado e
                      farpas.
                    </p>
                    <p>
                      Quando ativado por estímulo químico ou
                      tátil, o nematocisto dispara em menos de 1
                      milissegundo, injetando toxinas
                      paralisantes na presa.
                    </p>
                  </div>
                </div>

                <div>
                  <img
                    src="https://images.unsplash.com/photo-1528663533771-63e8a6c1f6fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080"
                    alt="Estrutura detalhada de água-viva"
                    className="w-full h-full object-cover rounded-xl shadow-2xl"
                  />
                </div>
              </div>

              <div className="mt-8 bg-gradient-to-r from-blue-800/60 to-cyan-800/60 p-6 rounded-xl border border-cyan-600/50">
                <h3 className="text-xl font-bold mb-3 text-cyan-300">
                  Sistema Nervoso Radial
                </h3>
                <p>
                  Embora não tenham cérebro, as águas-vivas
                  possuem uma rede nervosa simples chamada{" "}
                  <strong>rede neural difusa</strong>. Esta rede
                  permite detectar luz, gravidade, odores
                  químicos e até mesmo coordenar a contração da
                  umbrela para natação pulsante.
                </p>
              </div>
            </div>
          </Tabs.Content>

          {/* Alimentação */}
          <Tabs.Content value="feeding" className="text-white">
            <div className="bg-blue-900/30 rounded-2xl p-8 backdrop-blur-sm border border-blue-700/50">
              <h2 className="text-3xl font-bold mb-6 text-cyan-300">
                Hábitos Alimentares
              </h2>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <img
                    src="https://images.unsplash.com/photo-1632862676796-a68223321f9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080"
                    alt="Água-viva caçando"
                    className="w-full h-96 object-cover rounded-xl shadow-2xl"
                  />
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-cyan-300">
                    Predadoras Oportunistas
                  </h3>
                  <p className="text-lg">
                    As águas-vivas são{" "}
                    <strong className="text-cyan-300">
                      carnívoras
                    </strong>{" "}
                    e alimentam-se principalmente de
                    zooplâncton, pequenos peixes, crustáceos e
                    até mesmo outras águas-vivas menores.
                  </p>

                  <div className="bg-blue-800/50 p-5 rounded-xl">
                    <h4 className="font-bold text-cyan-300 mb-3">
                      Dieta Típica Inclui:
                    </h4>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="text-cyan-400">▸</span>
                        <span>
                          <strong>Zooplâncton:</strong>{" "}
                          Copépodes, krill e larvas de
                          crustáceos
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-cyan-400">▸</span>
                        <span>
                          <strong>Fitoplâncton:</strong> Em
                          algumas espécies simbióticas
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-cyan-400">▸</span>
                        <span>
                          <strong>Peixes Pequenos:</strong>{" "}
                          Alevinos e peixes juvenis
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-cyan-400">▸</span>
                        <span>
                          <strong>Ovos de Peixe:</strong>{" "}
                          Importante fonte de proteína
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-cyan-400">▸</span>
                        <span>
                          <strong>Outras Águas-Vivas:</strong>{" "}
                          Canibalismo em algumas espécies
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-blue-800/50 p-6 rounded-xl mb-6">
                <h3 className="text-2xl font-bold mb-4 text-cyan-300">
                  Processo de Captura e Digestão
                </h3>
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="bg-blue-900/50 p-4 rounded-lg border border-cyan-700/50">
                    <div className="text-3xl font-bold text-cyan-400 mb-2">
                      1
                    </div>
                    <h4 className="font-bold mb-2">Detecção</h4>
                    <p className="text-sm">
                      Sensores químicos nos tentáculos detectam
                      a presença de presas
                    </p>
                  </div>
                  <div className="bg-blue-900/50 p-4 rounded-lg border border-cyan-700/50">
                    <div className="text-3xl font-bold text-cyan-400 mb-2">
                      2
                    </div>
                    <h4 className="font-bold mb-2">Captura</h4>
                    <p className="text-sm">
                      Tentáculos tocam a presa, ativando
                      cnidócitos que liberam toxinas
                      paralisantes
                    </p>
                  </div>
                  <div className="bg-blue-900/50 p-4 rounded-lg border border-cyan-700/50">
                    <div className="text-3xl font-bold text-cyan-400 mb-2">
                      3
                    </div>
                    <h4 className="font-bold mb-2">
                      Transporte
                    </h4>
                    <p className="text-sm">
                      Tentáculos levam a presa imobilizada até a
                      boca (manúbrio)
                    </p>
                  </div>
                  <div className="bg-blue-900/50 p-4 rounded-lg border border-cyan-700/50">
                    <div className="text-3xl font-bold text-cyan-400 mb-2">
                      4
                    </div>
                    <h4 className="font-bold mb-2">Digestão</h4>
                    <p className="text-sm">
                      Enzimas digestivas na cavidade
                      gastrovascular decompõem a presa
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 p-6 rounded-xl border-l-4 border-cyan-400">
                <h4 className="font-bold text-cyan-300 mb-2">
                  Metabolismo Eficiente
                </h4>
                <p>
                  Devido ao seu baixo metabolismo e composição
                  corporal majoritariamente aquosa, as
                  águas-vivas podem sobreviver longos períodos
                  sem alimentação. Algumas espécies conseguem
                  absorver nutrientes dissolvidos diretamente
                  através de sua epiderme.
                </p>
              </div>
            </div>
          </Tabs.Content>

          {/* Espécies */}
          <Tabs.Content value="species" className="text-white">
            <div className="bg-blue-900/30 rounded-2xl p-8 backdrop-blur-sm border border-blue-700/50">
              <h2 className="text-3xl font-bold mb-6 text-cyan-300">
                Principais Espécies
              </h2>
              <p className="text-lg mb-8">
                Existem mais de{" "}
                <strong className="text-cyan-300">
                  2.000 espécies conhecidas
                </strong>{" "}
                de águas-vivas, cada uma com características
                únicas. Conheça as mais notáveis:
              </p>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {jellyfish.map((species, index) => (
                  <div
                    key={index}
                    className="bg-blue-800/40 rounded-xl overflow-hidden border border-cyan-700/50 hover:border-cyan-500/80 transition-all hover:scale-105"
                  >
                    <img
                      src={species.image}
                      alt={species.name}
                      className="w-full h-56 object-cover"
                    />
                    <div className="p-5">
                      <h3 className="text-xl font-bold text-cyan-300 mb-1">
                        {species.name}
                      </h3>
                      <p className="text-sm italic text-cyan-200 mb-3">
                        {species.scientific}
                      </p>
                      <p className="text-sm mb-4 leading-relaxed">
                        {species.description}
                      </p>

                      <div className="space-y-2 text-sm">
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <strong className="text-cyan-300">
                              Habitat:
                            </strong>{" "}
                            {species.habitat}
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <Microscope className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <strong className="text-cyan-300">
                              Tamanho:
                            </strong>{" "}
                            {species.size}
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <Shield className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <strong className="text-cyan-300">
                              Toxicidade:
                            </strong>{" "}
                            <span
                              className={
                                species.toxicity.includes(
                                  "Extrema",
                                ) ||
                                species.toxicity.includes(
                                  "Letal",
                                )
                                  ? "text-red-400 font-bold"
                                  : species.toxicity.includes(
                                        "Alta",
                                      )
                                    ? "text-orange-400 font-bold"
                                    : species.toxicity.includes(
                                          "Moderada",
                                        )
                                      ? "text-yellow-400 font-bold"
                                      : "text-green-400 font-bold"
                              }
                            >
                              {species.toxicity}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 bg-gradient-to-r from-blue-800/60 to-cyan-800/60 p-6 rounded-xl border border-cyan-600/50">
                <h3 className="text-xl font-bold mb-3 text-cyan-300">
                  Diferenças Evolutivas
                </h3>
                <p className="mb-3">
                  As espécies de águas-vivas divergiram ao longo
                  de milhões de anos, adaptando-se a diferentes
                  nichos ecológicos:
                </p>
                <ul className="space-y-2">
                  <li className="flex gap-2">
                    <span className="text-cyan-400">•</span>
                    <span>
                      <strong>
                        Águas rasas vs. profundas:
                      </strong>{" "}
                      Espécies de superfície tendem a ser mais
                      coloridas, enquanto as de águas profundas
                      são frequentemente transparentes ou
                      bioluminescentes.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-cyan-400">•</span>
                    <span>
                      <strong>Toxicidade variável:</strong>{" "}
                      Desenvolvida como defesa contra predadores
                      e para captura de diferentes tipos de
                      presas.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-cyan-400">•</span>
                    <span>
                      <strong>Tamanho e forma:</strong> Desde
                      minúsculas medusas de 1mm até gigantes com
                      tentáculos de 36 metros.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </Tabs.Content>

          {/* Habitat */}
          <Tabs.Content value="habitat" className="text-white">
            <div className="bg-blue-900/30 rounded-2xl p-8 backdrop-blur-sm border border-blue-700/50">
              <h2 className="text-3xl font-bold mb-6 text-cyan-300">
                Habitat e Distribuição
              </h2>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <img
                    src="https://images.unsplash.com/photo-1595112118701-a69be9eb4047?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080"
                    alt="Águas-vivas no oceano"
                    className="w-full h-80 object-cover rounded-xl shadow-2xl"
                  />
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-cyan-300">
                    Distribuição Global
                  </h3>
                  <p className="text-lg">
                    As águas-vivas são encontradas em{" "}
                    <strong className="text-cyan-300">
                      todos os oceanos do planeta
                    </strong>
                    , desde as águas tropicais quentes até as
                    gélidas regiões polares, e da superfície até
                    profundidades de mais de 10.000 metros.
                  </p>

                  <div className="bg-blue-800/50 p-5 rounded-xl">
                    <h4 className="font-bold text-cyan-300 mb-3">
                      Zonas Oceânicas Habitadas:
                    </h4>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="text-cyan-400">▸</span>
                        <span>
                          <strong>
                            Zona Epipelágica (0-200m):
                          </strong>{" "}
                          Maioria das espécies, água quente e
                          rica em nutrientes
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-cyan-400">▸</span>
                        <span>
                          <strong>
                            Zona Mesopelágica (200-1000m):
                          </strong>{" "}
                          Espécies bioluminescentes
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-cyan-400">▸</span>
                        <span>
                          <strong>
                            Zona Batipelágica (1000-4000m):
                          </strong>{" "}
                          Espécies gigantes e raras
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-cyan-400">▸</span>
                        <span>
                          <strong>
                            Zona Abissal (4000-6000m):
                          </strong>{" "}
                          Formas especializadas adaptadas à
                          pressão extrema
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-blue-800/50 p-6 rounded-xl border border-cyan-700/50">
                  <h4 className="text-xl font-bold text-cyan-300 mb-3">
                    Águas Tropicais
                  </h4>
                  <p className="mb-3">Temperatura: 20-30°C</p>
                  <p className="text-sm">
                    Maior biodiversidade de espécies. Incluem as
                    águas-vivas mais tóxicas como a
                    água-viva-caixa e caravela-portuguesa.
                  </p>
                </div>
                <div className="bg-blue-800/50 p-6 rounded-xl border border-cyan-700/50">
                  <h4 className="text-xl font-bold text-cyan-300 mb-3">
                    Águas Temperadas
                  </h4>
                  <p className="mb-3">Temperatura: 10-20°C</p>
                  <p className="text-sm">
                    Espécies de médio porte como água-viva-lua.
                    Migração sazonal comum seguindo correntes
                    oceânicas.
                  </p>
                </div>
                <div className="bg-blue-800/50 p-6 rounded-xl border border-cyan-700/50">
                  <h4 className="text-xl font-bold text-cyan-300 mb-3">
                    Águas Polares
                  </h4>
                  <p className="mb-3">Temperatura: -2 a 10°C</p>
                  <p className="text-sm">
                    Espécies gigantes como
                    água-viva-juba-de-leão. Adaptadas ao frio
                    extremo e baixa disponibilidade de alimento.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 p-6 rounded-xl border-l-4 border-cyan-400">
                <h4 className="font-bold text-cyan-300 mb-3">
                  Ciclo de Vida e Migração
                </h4>
                <p className="mb-3">
                  Muitas espécies seguem um ciclo complexo entre
                  a forma <strong>pólipo</strong> (séssil, fixo
                  ao substrato) e <strong>medusa</strong>{" "}
                  (livre-natante). Durante a reprodução, liberam
                  milhares de gametas na água.
                </p>
                <p>
                  Algumas espécies realizam migrações verticais
                  diárias, descendo para águas profundas durante
                  o dia e subindo à superfície à noite para se
                  alimentar, um fenômeno chamado
                  <strong className="text-cyan-300">
                    {" "}
                    migração nictimeral
                  </strong>
                  .
                </p>
              </div>
            </div>
          </Tabs.Content>

          {/* Toxicidade */}
          <Tabs.Content value="danger" className="text-white">
            <div className="bg-blue-900/30 rounded-2xl p-8 backdrop-blur-sm border border-blue-700/50">
              <h2 className="text-3xl font-bold mb-6 text-cyan-300">
                Toxicidade e Perigos
              </h2>

              <div className="bg-red-900/30 border-2 border-red-500/50 p-6 rounded-xl mb-8">
                <div className="flex gap-4 items-start">
                  <Shield className="w-8 h-8 text-red-400 flex-shrink-0" />
                  <div>
                    <h3 className="text-2xl font-bold text-red-400 mb-3">
                      ALERTA IMPORTANTE
                    </h3>
                    <p className="text-lg">
                      Algumas espécies de águas-vivas são{" "}
                      <strong>extremamente perigosas</strong> e
                      podem causar ferimentos graves ou até
                      mesmo morte. Nunca toque em uma água-viva,
                      mesmo que pareça morta na praia.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <img
                    src="https://images.unsplash.com/photo-1642588371890-bb6ca8c54416?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080"
                    alt="Água-viva venenosa"
                    className="w-full h-80 object-cover rounded-xl shadow-2xl"
                  />
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-cyan-300">
                    Mecanismo da Picada
                  </h3>
                  <p>
                    Os{" "}
                    <strong className="text-cyan-300">
                      cnidócitos
                    </strong>{" "}
                    (células urticantes) presentes nos
                    tentáculos contêm{" "}
                    <strong>nematocistos</strong> - pequenas
                    cápsulas com filamentos enrolados e
                    farpados.
                  </p>
                  <p>
                    Quando ativados, esses filamentos disparam a
                    uma velocidade de{" "}
                    <strong className="text-cyan-300">
                      700 nanossegundos
                    </strong>
                    , penetrando a pele e injetando toxinas que
                    causam:
                  </p>
                  <ul className="space-y-2 ml-4">
                    <li className="flex gap-2">
                      <span className="text-red-400">•</span>
                      <span>Dor intensa e queimação</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-red-400">•</span>
                      <span>Vermelhidão e inchaço</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-red-400">•</span>
                      <span>Reações alérgicas</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-red-400">•</span>
                      <span>
                        Em casos graves: parada cardíaca e
                        respiratória
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-blue-800/50 p-6 rounded-xl mb-8">
                <h3 className="text-2xl font-bold mb-4 text-cyan-300">
                  Classificação de Perigo
                </h3>
                <div className="space-y-4">
                  <div className="flex gap-4 items-start bg-green-900/30 p-4 rounded-lg border-l-4 border-green-500">
                    <div className="flex-shrink-0 w-24 font-bold text-green-400">
                      BAIXO
                    </div>
                    <div>
                      <p className="font-semibold mb-1">
                        Água-viva-lua, Água-viva-cristal
                      </p>
                      <p className="text-sm">
                        Picada causa leve irritação e
                        vermelhidão. Tratamento geralmente
                        desnecessário.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start bg-yellow-900/30 p-4 rounded-lg border-l-4 border-yellow-500">
                    <div className="flex-shrink-0 w-24 font-bold text-yellow-400">
                      MODERADO
                    </div>
                    <div>
                      <p className="font-semibold mb-1">
                        Água-viva bioluminescente
                      </p>
                      <p className="text-sm">
                        Dor moderada a intensa, marcas
                        vermelhas, possível náusea. Requer
                        tratamento básico.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start bg-orange-900/30 p-4 rounded-lg border-l-4 border-orange-500">
                    <div className="flex-shrink-0 w-24 font-bold text-orange-400">
                      ALTO
                    </div>
                    <div>
                      <p className="font-semibold mb-1">
                        Água-viva-juba-de-leão
                      </p>
                      <p className="text-sm">
                        Dor severa, cãibras musculares,
                        dificuldade respiratória. Requer atenção
                        médica imediata.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start bg-red-900/30 p-4 rounded-lg border-l-4 border-red-500">
                    <div className="flex-shrink-0 w-24 font-bold text-red-400">
                      EXTREMO
                    </div>
                    <div>
                      <p className="font-semibold mb-1">
                        Água-viva-caixa, Caravela-portuguesa
                      </p>
                      <p className="text-sm">
                        <strong>POTENCIALMENTE LETAL.</strong>{" "}
                        Pode causar parada cardíaca em minutos.
                        Emergência médica extrema. Antivenom
                        pode ser necessário.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-cyan-900/40 p-6 rounded-xl border-2 border-cyan-500/50">
                <h3 className="text-2xl font-bold mb-4 text-cyan-300">
                  Primeiros Socorros
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-bold text-green-400 mb-3 flex items-center gap-2">
                      <span className="text-2xl">✓</span> FAÇA:
                    </h4>
                    <ul className="space-y-2">
                      <li className="flex gap-2">
                        <span className="text-cyan-400">
                          1.
                        </span>
                        <span>Saia da água imediatamente</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-cyan-400">
                          2.
                        </span>
                        <span>
                          Enxágue com água do mar (NUNCA água
                          doce)
                        </span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-cyan-400">
                          3.
                        </span>
                        <span>
                          Remova tentáculos com pinça (não use
                          as mãos)
                        </span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-cyan-400">
                          4.
                        </span>
                        <span>
                          Aplique vinagre (neutraliza
                          nematocistos)
                        </span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-cyan-400">
                          5.
                        </span>
                        <span>
                          Imersão em água quente (40-45°C) por
                          20-40 minutos
                        </span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-cyan-400">
                          6.
                        </span>
                        <span>
                          Procure atendimento médico imediato
                        </span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-red-400 mb-3 flex items-center gap-2">
                      <span className="text-2xl">✗</span> NÃO
                      FAÇA:
                    </h4>
                    <ul className="space-y-2">
                      <li className="flex gap-2">
                        <span className="text-red-400">•</span>
                        <span>
                          Usar água doce (ativa mais
                          nematocistos)
                        </span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-red-400">•</span>
                        <span>Esfregar a área afetada</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-red-400">•</span>
                        <span>
                          Aplicar urina (mito popular ineficaz)
                        </span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-red-400">•</span>
                        <span>Aplicar gelo diretamente</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-red-400">•</span>
                        <span>Usar álcool (pode piorar)</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-red-400">•</span>
                        <span>
                          Tentar remover tentáculos com as mãos
                          nuas
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-gradient-to-r from-blue-800/60 to-purple-800/60 p-6 rounded-xl border border-purple-500/50">
                <h3 className="text-xl font-bold mb-3 text-purple-300">
                  Importância Médica e Científica
                </h3>
                <p>
                  Apesar dos perigos, as toxinas das águas-vivas
                  têm <strong>enorme potencial médico</strong>.
                  Pesquisadores estudam esses venenos para
                  desenvolvimento de analgésicos, tratamentos
                  cardíacos e até medicamentos anticancerígenos.
                  A proteína GFP (Green Fluorescent Protein) da
                  água-viva-cristal revolucionou a biologia
                  molecular e rendeu o Prêmio Nobel de Química
                  em 2008.
                </p>
              </div>
            </div>
          </Tabs.Content>
        </Tabs.Root>

        {/* Footer */}
        <footer className="mt-12 text-center text-cyan-300 pb-8">
          <div className="border-t border-blue-700 pt-6">
            <p className="mb-2">
              <strong>Marine Biology Research Institute</strong>
            </p>
            <p className="text-sm text-cyan-200">
              Dedicado à pesquisa e conservação dos ecossistemas
              marinhos | Informações atualizadas com base em
              estudos científicos recentes
            </p>
            <p className="text-xs text-cyan-400 mt-3">
              Imagens: Unsplash | Conteúdo educacional e
              científico
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}