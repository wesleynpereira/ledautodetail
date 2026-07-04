# Prompt para Claude Code — Site da LED Auto Detailing

> Cole o texto abaixo (a partir de "Contexto do negócio") diretamente no Claude Code para iniciar a construção do site.

---

## Contexto do negócio

Construa um site institucional completo para a **LED Auto Detailing**, empresa de estética automotiva baseada em **435 South Main Street, Thomaston, CT 06787**. Atende não só carros, mas também barcos e aeronaves (diferencial único no mercado local). Posicionamento: profissional, premium, mas acessível — mistura o polimento/aparência de alto padrão (tipo Chicago Auto Pros) com o tom local e próximo de uma empresa familiar (tipo Mr GreenClean).

**Dados reais confirmados (Google Meu Negócio, verificado em 03/07/2026):**
- Telefone: **(203) 628-3489** (mesmo número usado no Instagram)
- Endereço: 435 S Main St, Thomaston, CT 06787
- Horário: Segunda a sexta 8h–18h · Sábado 8h–13h · Domingo fechado
- Avaliação: **5,0 estrelas (15 avaliações no Google)** — nenhuma nota abaixo de 5, forte prova social a explorar
- Categoria no Google: "Serviço de detalhamento de veículos" (área de Litchfield County, CT)
- Domínio já registrado (hoje sem conteúdo): **ledautodetailing.com** — reaproveitar esse domínio para o site novo em vez de registrar um domínio diferente
- Nome do responsável mencionado por clientes em avaliações: **Leo**
- Descrição atual no Google (usar como base para textos institucionais, adaptar/traduzir): "At Led Auto Detailing, we are passionate about taking care of your vehicle with the utmost attention to detail. We offer high-quality automotive detailing services designed to restore and preserve the beauty of your car. Our team of experienced professionals uses advanced techniques and top-quality products to ensure exceptional results."

Identidade visual de partida: logo atual é um emblema circular preto/azul estilo "escudo automotivo" (hexágono azul neon sobre fundo preto). Usar essa paleta como base: **preto, azul elétrico/ciano e detalhes prateados/metálicos**, transmitindo tecnologia, limpeza e precisão. Tipografia forte, moderna, estilo "performance automotivo".

Serviços confirmados (via Instagram @ledautodetailing7):
- Wash and Wax
- Paint Correction (correção de pintura)
- Higienização Automotiva (interior/estofados)
- Detalhamento de Auto, Aeronave e Embarcação
- Proteção e valorização do veículo

## Stack técnico

- **Next.js (App Router) + TypeScript + Tailwind CSS**, deploy-ready para Vercel.
- Site estático/SSG (sem necessidade de backend/CMS neste momento) — conteúdo em arquivos de dados (JSON/TS) para facilitar edição futura sem mexer no código de layout.
- Componentizar: Header/Nav, Footer, Hero, CardServiço, CardPacote, SliderAntesDepois, CardDepoimento, BlocoGoogleReviews, CTASection.
- Totalmente **mobile-first e responsivo** (breakpoints sm/md/lg/xl do Tailwind) — a maior parte do tráfego de redes sociais chega pelo celular.
- Performance: imagens otimizadas via `next/image`, lazy loading na galeria.
- SEO técnico: metadata por página, sitemap.xml, dados estruturados (schema.org `LocalBusiness` / `AutomotiveBusiness`) com endereço (435 S Main St, Thomaston, CT 06787), telefone ((203) 628-3489) e horário real (seg-sex 8h–18h, sáb 8h–13h, dom fechado) — já confirmados, usar esses dados reais no markup, não placeholder.

## Estrutura de páginas (navegação principal)

1. **Home**
2. **About** (Sobre)
3. **Detailing Services** (Serviços)
4. **Detailing Packages** (Pacotes e Preços)
5. **Gallery** (Galeria)
6. **Contact** (Contato)

Toda página deve ter pelo menos **um CTA visível** ("Agendar Avaliação" / "Peça um Orçamento" / WhatsApp), fixo ou repetido no fim da página.

---

### 1. Home

- **Hero:** headline forte tipo "Deixe seu carro como novo" ou "A excelência que seu veículo exige" + subheadline mencionando Thomaston, CT e o diferencial (auto, barco e aeronave). Dois CTAs: "Agendar Agora" (tel:+12036283489) e "Ver Pacotes".
- **Prova social imediata:** selo com **5,0 ★ (15 avaliações no Google)** — dado real, não é mais placeholder — logo abaixo do hero, com link para as avaliações completas.
- **Antes/Depois em destaque:** slider ou grid comparativo com 3-4 pares de fotos. Usar **fotos reais já publicadas** no Instagram (@ledautodetailing7) e no perfil do Google Meu Negócio da LED (galeria de fotos do perfil, que já mostra veículos como SUV, picape e sedãs detalhados, além da fachada da loja). Baixar essas imagens diretamente das duas fontes — não gerar/inventar fotos de antes/depois. Onde ainda não houver um par antes/depois real disponível, marcar claramente com `[SUBSTITUIR: foto antes/depois real]` até o cliente enviar mais material. Este bloco é o maior gatilho de conversão e deve aparecer "above the fold" ou logo na primeira rolagem.
- **Grade de serviços resumida** (ícones + link para página de Serviços).
- **Prévia de pacotes** com 3 cards de preço (Básico/Premium/Platinum ou Sedan/SUV/Truck) e botão "Ver todos os pacotes".
- **4 diferenciais em cards:** ex. Atendimento pessoal e local, Produtos profissionais (Sonax e similares), Atende carro/barco/aeronave, Garantia de satisfação.
- **Bloco de depoimentos** — usar estas avaliações reais do Google (5 estrelas todas), com nome do cliente:
  - *Vanessa Hendrickson:* "Por mais de um ano, levei meus carros para serem lavados e detalhados na Led Auto Detailing e não poderia estar mais impressionado! Do início ao fim, o serviço foi impecável. A equipe é profissional, amigável e verdadeiramente apaixonada pelo trabalho. Cada centímetro dos meus carros ficou impecável — por dentro e por fora."
  - *Vanessa Barros:* "Mãe ocupada de 3 filhos, meu carro está sempre sujo, e quando eles o limpam, ele fica como novo. Nós adoramos e recomendamos muito os serviços dele."
  - *Libia Cleaning Service:* "Muito caprichoso e responsável, super indico."
  - *Jordan Pollastri:* "Leo é o melhor Detail que já limpou meu caminhão, trabalho top!!!"
  - Link/CTA para ver todas as 15 avaliações no Google.
- **Mini galeria do Instagram** (3-6 posts de melhor desempenho, curados manualmente — não feed cru).
- **CTA final** de agendamento com mapa/endereço.

### 2. About

- História da marca, missão, tom pessoal ("owner operated", cuidado artesanal) — o responsável é conhecido como **Leo** pelos clientes (citado em avaliações reais no Google).
- Foto da equipe/instalações: usar as fotos reais do perfil do Google Meu Negócio, que já mostram a fachada da oficina (galpão metálico com fundo branco/vermelho e letreiro "LED Auto") e o caminhão/van de atendimento com identidade visual da marca.
- Diferenciais técnicos: produtos usados, cuidado com carros de coleção/luxo, atendimento a barcos e aeronaves.
- Menção a Thomaston e região atendida (Naugatuck, Waterbury, Torrington, Litchfield).
- CTA no final.

### 3. Detailing Services

Uma seção por serviço, cada uma com: nome, descrição curta, o que está incluído, foto/ícone, CTA próprio ("Solicitar este serviço"). Serviços a cobrir:
- Wash & Wax
- Paint Correction
- Interior/Automotive Hygiene (higienização, remoção de manchas, estofados)
- Ceramic Coating / Proteção de pintura (se aplicável — confirmar com o cliente)
- Detalhamento de Barcos e Aeronaves (seção própria, é o diferencial)
- Serviços adicionais (restauração de farol, motor, etc. — usar como inspiração a lista do Mr GreenClean, adaptando à realidade da LED)

### 4. Detailing Packages

- Pacotes organizados **por porte de veículo** (Sedan / SUV-Crossover / Truck-Van), com preço "a partir de" — modelo inspirado no Mr GreenClean, mais realista para o porte da operação do que o modelo full-premium do Chicago Auto Pros.
- Estrutura sugerida (ajustar valores reais com o cliente — usar placeholder `[DEFINIR PREÇO]` até confirmação):
  - **Pacote Básico** — lavagem externa + aspiração interna. Duração estimada.
  - **Pacote Premium** — básico + higienização completa de estofados + proteção de pintura de curto prazo.
  - **Pacote Platinum** — completo interior + exterior + correção de pintura + proteção de longa duração.
  - **Pacote Embarcações/Aeronaves** — sob consulta, com nota "orçamento personalizado".
- Cada card lista o que está incluído (bullets), duração estimada, preço por porte de veículo, e botão "Agendar este pacote".
- Seção de "adicionais avulsos" (remoção de pelo de animal, cheiro, manchas de sal, restauração de farol etc.).
- Nota de política clara (ex. reagendamento, garantia) — a definir com o cliente.

### 5. Gallery

- Grid responsivo com filtro por categoria (Antes/Depois, Carros, Barcos, Aeronaves, Detalhes).
- Prioridade máxima para pares **antes/depois reais** — usar componente de slider comparativo (drag) para destacar os melhores pares.
- **Fonte primária de imagens: fotos reais já publicadas no Instagram (@ledautodetailing7) e na galeria de fotos do Google Meu Negócio da LED** (inclui variedade de veículos: SUVs, picapes, sedãs, e a fachada da oficina). Baixar e organizar essas fotos por categoria em vez de usar imagens genéricas de banco de imagens.
- Onde não houver imagem real disponível para uma categoria (ex. barcos/aeronaves, já que o Instagram não mostra exemplos disso ainda), marcar claramente com `[SUBSTITUIR: foto real fornecida pelo cliente]`.
- CTA no topo e no fim da galeria.

### 6. Contact

- Formulário de contato (nome, telefone, tipo de veículo, serviço desejado, mensagem).
- Endereço completo + mapa incorporado (Google Maps embed) — 435 S Main St, Thomaston, CT 06787.
- **Telefone real: (203) 628-3489** (link `tel:` clicável, prioridade em mobile).
- **Horário de funcionamento real:** Segunda a sexta 8h–18h · Sábado 8h–13h · Domingo fechado.
- **Bloco de avaliações do Google incorporado** — nota real de 5,0★ com 15 avaliações. Usar solução tipo iframe do Elfsight/EmbedSocial ou API do Google Places; o negócio no Google aparece com CID `0x2a7d58ea0015629f:0xc1f3ff6bb03f4d97` — usar esse identificador (ou buscar o Place ID equivalente via Google Places API) para configurar o widget real em vez de mockup estático.
- Links para redes sociais (Instagram @ledautodetailing7).

---

## As 3 prioridades de conversão (não negociáveis)

1. **Pacotes de serviço com preços claros por nível** — sempre visíveis, nunca escondidos atrás de "peça um orçamento" sozinho.
2. **Fotos reais de antes/depois** — em destaque na Home e com página/seção própria na Galeria.
3. **Avaliações do Google incorporadas** — não só texto estático, mas um widget/embed que puxa avaliações reais (ou visual idêntico, alimentável depois).

Complementos que fecham a lacuna de conversão:
- Layout 100% mobile-responsivo.
- CTA em toda página-chave (Home, Serviços, Pacotes, Galeria, Contato).

## Insights do Instagram a aplicar no conteúdo (ver `instagram-research.md`)

- Posts de collab (com marcas como Sonax ou negócios locais) tiveram o maior engajamento — considerar uma seção "Parceiros" ou selo de produtos usados.
- Conteúdo de antes/depois com efeito "espelho" é o que mais engaja organicamente — reforça a prioridade #2 acima.
- Bio atual não tem link de site — after o lançamento, atualizar bio do Instagram apontando pro site novo.

## O que já foi confirmado (não usar mais placeholder)

- Telefone: (203) 628-3489
- Endereço: 435 S Main St, Thomaston, CT 06787
- Horário: Seg-sex 8h–18h, sáb 8h–13h, dom fechado
- Nota Google: 5,0★ (15 avaliações) + 5 depoimentos reais com nome
- Domínio a reaproveitar: ledautodetailing.com
- Fotos reais disponíveis via Instagram @ledautodetailing7 e galeria de fotos do Google Meu Negócio

## O que ainda falta coletar do cliente antes/durante o desenvolvimento

- Preços reais por pacote e por porte de veículo (ainda não divulgados publicamente).
- Place ID exato do Google Meu Negócio (temos o CID do Maps, mas o Place ID da API pode precisar ser gerado separadamente).
- Confirmação dos serviços de barco/aeronave (escopo exato, já que é o principal diferencial e ainda não há fotos desse tipo de serviço nas fontes públicas).
- Política de garantia/reagendamento.
- Fotos adicionais de antes/depois em alta resolução, se houver mais material além do que já está publicado.

Use placeholders claramente identificados para todo dado ainda não confirmado, para não publicar informação inventada como se fosse real.
