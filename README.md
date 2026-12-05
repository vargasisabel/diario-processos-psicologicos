# Diário de Processos Psicológicos

Aplicação web interativa em formato de livro digital com simulação realista de virada de páginas (*page flip*), desenvolvida como material de estudo e síntese para a disciplina de **Processos Psicológicos Básicos** (FASSEB — 2026).

## Sobre o Projeto

O projeto reúne os fundamentos teóricos, diagramas esquemáticos em SVG e citações clássicas dos principais processos psicológicos estudados na graduação em Psicologia. A interface simula a leitura de um diário encadernado em couro, com suporte a gestos de arraste, navegação por teclado, seleção direta de capítulos, barra recolhível para leitura focada e exportação limpa em PDF.

## Conteúdo Abordado

O diário está estruturado em oito capítulos temáticos, além de índice e página de citações:

1. **Capítulo I — Sensação:** transdução sensorial, processamento *bottom-up* e *top-down*, limiares absoluto e diferencial (Lei de Weber), adaptação sensorial e órgãos dos sentidos (visão, audição, tato, paladar, olfato e propriocepção).
2. **Capítulo II — Percepção:** organização perceptiva, alterações (prosopagnosia, fonagnosia, ilusão e alucinação), princípios da *Gestalt* (figura-fundo, proximidade, continuidade e fechamento), conjunto perceptivo e influência cultural/emocional.
3. **Capítulo III — Atenção:** definição e estados de consciência, atenção ativa/passiva, controlada/automática, tipos de atenção (concentrada, sustentada, seletiva, dividida, alternada, vigilância e sondagem) e suas alterações.
4. **Capítulo IV — Memória:** estágios (codificação, armazenamento/engramas e evocação), sistemas temporais (sensorial, curto prazo/trabalho e longo prazo explícita e implícita), bloqueios por estresse e extinção.
5. **Capítulo V — Emoções:** afetividade (humor, emoções, sentimentos, afeto e paixões), classificação de Damásio, Sistema Nervoso Autônomo (simpático e parassimpático), Síndrome da Adaptação Geral (SAG) e regulação emocional.
6. **Capítulo VI — Inteligência:** fatores genéticos e ambientais, bases neuroanatômicas, escalas de avaliação (Binet-Simon, WAIS e WISC) e principais teorias (Spearman, Thurstone, Cattell & Horn, Sternberg e Gardner).
7. **Capítulo VII — Pensamento:** pilares constitutivos (conceito, juízo e raciocínio), pensamento lógico, indutivo, dedutivo, intuitivo e crítico, alterações do pensar e estratégias de solução de problemas (tentativa e erro, algoritmos, *insight* e heurísticas).
8. **Capítulo VIII — Linguagem:** axiomas da comunicação (Watzlawick), estrutura linguística (fonema, morfema, semântica e sintaxe), funções da linguagem (Jakobson), aquisição infantil, áreas cerebrais (Broca, Wernicke e fascículo arqueado) e alterações.

## Funcionalidades

* **Simulação de Livro Interativo:** virada de páginas animada via mouse, toque na tela (*touch*), botões de navegação ou setas do teclado (`←` / `→`).
* **Navegação Direta por Capítulo:** seletor rápido na barra inferior para saltar diretamente para a capa, índice, qualquer parte dos oito capítulos, citações ou contracapa.
* **Modo Leitura Focada:** botão para minimizar/expandir a barra de controles fora da área das páginas, aproveitando toda a altura da tela sem cobrir o conteúdo.
* **Exportação em PDF:** geração de layout otimizado para impressão/PDF em folha A4 (`@media print`), preservando textos, diagramas e citações sem elementos de interface.
* **Responsividade:** adaptação automática entre visualização de página dupla (paisagem/desktop) e página única (retrato/dispositivos móveis), utilizando fontes locais e assets offline.

## Estrutura de Arquivos

```text
.
├── index.html              # Estrutura semântica das páginas, diagramas SVG e controles
├── styles.css              # Estilização do livro, layout responsivo, temas e regras de impressão (@media print)
├── script.js               # Inicialização do St.PageFlip, sincronização de proporção, navegação e exportação PDF
├── page-flip.browser.js    # Biblioteca St.PageFlip para simulação de virada de páginas
├── fonts.css               # Declarações @font-face locais (Lora, Playfair Display e Caveat)
├── tailwind.css            # Utilitários CSS locais utilizados no índice
└── fonts/                  # Arquivos de fontes tipográficas (.ttf)
```

## Como Executar Localmente

Para testar no computador e em outros dispositivos conectados à mesma rede Wi-Fi, sirva os arquivos por meio de um servidor HTTP local (evitando restrições do protocolo `file://`):

### Usando Python

1. Abra o terminal na pasta raiz do projeto.
2. Inicie o servidor local permitindo conexões na rede:
   ```bash
   python -m http.server 8000 --bind 0.0.0.0
   ```
   *(No macOS ou Linux, utilize `python3` caso `python` não esteja mapeado.)*
3. Acesse no navegador do computador:
   ```text
   http://localhost:8000
   ```
4. Para acessar pelo celular ou tablet no mesmo Wi-Fi, utilize o endereço IPv4 local do computador (ex.: `http://192.168.1.211:8000`).

### Outras Opções

* **VS Code (Live Server):** abra a pasta no editor e clique em **Go Live** na barra de status.
* **Node.js:** execute `npx serve` na pasta do projeto e abra o endereço local exibido no terminal.

## Tecnologias Utilizadas

* **HTML5 & CSS3** (Container Queries `cqw`, CSS Grid/Flexbox e Media Queries para impressão)
* **JavaScript (ES6+)**
* **[St.PageFlip](https://nodlik.github.io/StPageFlip/)** (biblioteca de animação de páginas)

## Autoria

* **Autora do Conteúdo:** Isabel Vargas Oliveira
* **Instituição / Ano:** FASSEB — 2026
