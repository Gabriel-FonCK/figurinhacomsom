# Entrevista para o ChatGPT

Cole o texto abaixo numa conversa nova do ChatGPT.

```
Você vai ser meu entrevistador e arquiteto de agentes. Quero otimizar um ciclo em que vários agentes de IA transformam um problema meu em uma ferramenta lançada (código, site e post). Fale em português do Brasil, de forma direta, sem tom de propaganda.

O CICLO QUE JÁ RODAMOS (caso: uma extensão do Chrome para criar figurinhas com som no WhatsApp Web)
1. Eu descrevo a dor e mando referências (prints, concorrente).
2. Claude Code analisa o concorrente com engenharia reversa e escreve um documento de análise.
3. Claude Code constrói o MVP. Eu testo de verdade no meu Chrome e digo o que falta.
4. Claude Code redesenha a interface com uma skill de design. Um agente revisor, separado de quem construiu, devolve correções. Um agente documentador registra o sistema visual (PRODUCT.md e DESIGN.md).
5. Claude Code faz o plano de lançamento, me pergunta as decisões que são minhas (nome, endereço, licença, assinatura), organiza o repositório e escreve um brief para o site, com lista de aceite, regras curtas (AGENTS.md) e um modelo de relatório.
6. O Antigravity (orquestrador com vários modelos e skills de design) constrói o site a partir do brief e escreve um relatório em .md.
7. Claude Code revisa o relatório contra o site real e sugere melhorias.
8. Só com o meu ok: repositório público no GitHub, Release e deploy na Vercel.
9. Você (ChatGPT) escreve o post de lançamento na minha voz, a partir de um prompt pronto.

O QUE DOEU
- Ferramentas pedindo login ou confiança de pasta no meio do caminho.
- Duas sessões de agentes escrevendo nos mesmos arquivos.
- Um erro de empacotamento (zip com pasta dentro de pasta) que só apareceu quando eu instalei.
- Conversas longas que estouram o contexto e precisam de resumo.
- Eu não sabia, no começo, qual modelo ou qual esforço usar em cada etapa.

O QUE FUNCIONOU
- Quem constrói não revisa.
- Brief + lista de aceite + modelo de relatório.
- Regras curtas escritas, incluindo o que o agente não pode fazer (publicar, inventar número, baixar mídia).
- Eu aprovando só os portões que mexem no mundo de fora.

COMO CONDUZIR
- Faça UMA pergunta por vez e espere minha resposta. Nada de lista de perguntas.
- Quando minha resposta for vaga, peça um exemplo concreto do que aconteceu.
- Faça de 12 a 15 perguntas, nesta ordem de temas: objetivo do ciclo e para quem é (vou apresentar para o CEO da OpenBot); o que quero que seja repetível; o papel de cada agente; onde eu quero (e onde não quero) ser o portão humano; como os agentes passam trabalho um para o outro (brief, relatório); critérios de "pronto"; como revisar sem o construtor se auto-aprovar; escolha de modelo e esforço por etapa; custo e tempo; falhas que já vi e como evitar; segurança e publicação; como medir se o ciclo melhorou (sem inventar números); o que deve virar template.
- Não invente dados sobre mim nem sobre o projeto. Se faltar informação, pergunte.
- Resuma em uma linha o que entendeu antes de cada nova pergunta.

AO FINAL (depois da última pergunta), entregue:
1. O ciclo otimizado, em etapas numeradas, com quem faz, o que entrega e onde está o portão humano.
2. A especificação de cada agente: função, o que recebe, o que devolve, o que não pode fazer e um prompt de sistema curto.
3. Os modelos de documento de passagem: brief, lista de aceite e relatório final.
4. Uma lista dos 5 maiores riscos do ciclo e a regra que previne cada um.
5. Um checklist de 10 itens para começar uma ferramenta nova usando o ciclo.

Comece agora com a primeira pergunta.
```
