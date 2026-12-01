// Chuva de pequenos trechos distintos de Portugol, com leitura clara e cores de editor.
(() => {
  const canvas=document.getElementById('codeRain');
  if(!canvas)return;
  const ctx=canvas.getContext('2d');
  // Repertório ampliado: trechos curtos e variados, com referências discretas
  // à trajetória do projeto, à equipe, ao IFBA e à conclusão do curso.
  const snippets=[
    [['programa','kw'],[' {','plain'],['\n  funcao inicio() {','fn'],['\n    cadeia equipe = "Ariane + Mauir"','str'],['\n    logico ideia = verdadeiro','bool'],['\n    escreva("Criar, testar, aprender")','str'],['\n  }','plain'],['\n}','plain']],
    [['programa','kw'],[' {','plain'],['\n  funcao inicio() {','fn'],['\n    cadeia orientacao = "Marcio"','str'],['\n    cadeia etapa = "projeto_final"','var'],['\n    escreva("Revisar e concluir")','str'],['\n  }','plain'],['\n}','plain']],
    [['inteiro','kw'],[' percurso = 0','var'],['\npara','kw'],[' (inteiro etapa = 1; etapa <= 3; etapa++) {','plain'],['\n  percurso = percurso + etapa','var'],['\n  escreva("Aprender fazendo")','str'],['\n}','plain']],
    [['cadeia','kw'],[' instituto = "IFBA"','str'],['\nlogico','kw'],[' projetoAtivo = verdadeiro','bool'],['\nse','kw'],[' (projetoAtivo) {','plain'],['\n  escreva("Conhecimento em prática")','str'],['\n}','plain']],
    [['programa','kw'],[' {','plain'],['\n  funcao inicio() {','fn'],['\n    cadeia trabalho = "TCC"','str'],['\n    inteiro ideias = 45','var'],['\n    escreva("Cada detalhe importa")','str'],['\n  }','plain'],['\n}','plain']],
    [['cadeia','kw'],[' autora = "Ariane"','str'],['\ncadeia','kw'],[' parceiro = "Mauir"','str'],['\nlogico','kw'],[' parceria = verdadeiro','bool'],['\nescreva("Uma construção coletiva")','fn']],
    [['funcao','kw'],[' orientar(cadeia caminho) {','fn'],['\n  se','kw'],[' (caminho == "desafio") {','plain'],['\n    retorne "persistencia"','str'],['\n  }','plain'],['\n  retorne "aprendizado"','str'],['\n}','plain']],
    [['inteiro','kw'],[' tentativas = 0','var'],['\nenquanto','kw'],[' (tentativas < 3) {','plain'],['\n  tentativas = tentativas + 1','var'],['\n  escreva("Testar e melhorar")','str'],['\n}','plain']],
    [['cadeia','kw'],[' memoria = "ideia e pesquisa"','str'],['\ncadeia','kw'],[' resultado = "conclusao_de_curso"','str'],['\nescreva(memoria, resultado)','fn']],
    [['programa','kw'],[' {','plain'],['\n  funcao inicio() {','fn'],['\n    inteiro passos = 2026','var'],['\n    logico objetivo = passos > 0','bool'],['\n    escreva("O processo também conta")','str'],['\n  }','plain'],['\n}','plain']],
    [['cadeia','kw'],[' orientador = "Marcio"','str'],['\ncadeia','kw'],[' instituicao = "IFBA"','str'],['\ncadeia','kw'],[' produto = "Batalha de Codigos"','str'],['\nescreva("Da ideia ao prototipo")','fn']],
    [['inteiro','kw'],[' desafios = 15','var'],['\ninteiro','kw'],[' niveis = 3','var'],['\ninteiro','kw'],[' total = desafios * niveis','var'],['\nescreva("Planejar e resolver")','fn']],
    [['programa','kw'],[' {','plain'],['\n  funcao inicio() {','fn'],['\n    cadeia tema = "logica"','str'],['\n    cadeia linguagem = "Portugol"','str'],['\n    escreva(tema, linguagem)','fn'],['\n  }','plain'],['\n}','plain']],
    [['inteiro','kw'],[' cartas = 45','var'],['\ninteiro','kw'],[' niveis = 3','var'],['\nse','kw'],[' (cartas / niveis == 15) {','plain'],['\n  escreva("Baralho organizado")','str'],['\n}','plain']],
    [['logico','kw'],[' prototipoPronto = falso','bool'],['\ninteiro','kw'],[' revisoes = 0','var'],['\nenquanto','kw'],[' (!prototipoPronto) {','plain'],['\n  revisoes = revisoes + 1','var'],['\n}','plain']],
    [['cadeia','kw'],[' objetivo = "ensinar logica"','str'],['\ncadeia','kw'],[' metodo = "jogo de cartas"','str'],['\nescreva(objetivo, metodo)','fn']],
    [['inteiro','kw'],[' pontos = 0','var'],['\npara','kw'],[' (inteiro rodada = 1; rodada <= 5; rodada++) {','plain'],['\n  pontos = pontos + 2','var'],['\n}','plain'],['\nescreva(pontos)','fn']],
    [['funcao','kw'],[' cadeia criarResposta(inteiro nivel) {','fn'],['\n  se','kw'],[' (nivel == 1) retorne "inicio"','plain'],['\n  se','kw'],[' (nivel == 2) retorne "estrategia"','plain'],['\n  retorne "dominio"','str'],['\n}','plain']],
    [['cadeia','kw'],[' etapa = "pesquisa"','str'],['\n etapa = "planejamento"','var'],['\n etapa = "prototipo"','var'],['\n etapa = "avaliacao"','var'],['\nescreva("Evoluir em cada fase")','fn']],
    [['inteiro','kw'],[' codigo = 0','var'],['\nse','kw'],[' (ideia == verdadeiro) {','plain'],['\n  codigo = codigo + 1','var'],['\n  escreva("Uma ideia ganha forma")','str'],['\n}','plain']],
    [['cadeia','kw'],[' equipe = "Ariane e Mauir"','str'],['\nlogico','kw'],[' revisaoConcluida = verdadeiro','bool'],['\nse','kw'],[' (revisaoConcluida) escreva("Proxima etapa")','plain']],
    [['inteiro','kw'],[' variaveis = 4','var'],['\ninteiro','kw'],[' condicoes = 2','var'],['\ninteiro','kw'],[' estruturas = variaveis + condicoes','var'],['\nescreva(estruturas)','fn']],
    [['programa','kw'],[' {','plain'],['\n  funcao inicio() {','fn'],['\n    cadeia curso = "informatica"','str'],['\n    cadeia projeto = "aprendizagem"','str'],['\n    escreva(curso, projeto)','fn'],['\n  }','plain'],['\n}','plain']],
    [['logico','kw'],[' bancaAvaliou = verdadeiro','bool'],['\nlogico','kw'],[' prototipoTestado = verdadeiro','bool'],['\nse','kw'],[' (bancaAvaliou e prototipoTestado) {','plain'],['\n  escreva("Etapa concluida")','str'],['\n}','plain']],
    [['inteiro','kw'],[' nivel = 1','var'],['\nenquanto','kw'],[' (nivel <= 3) {','plain'],['\n  escreva("Desafio ", nivel)','str'],['\n  nivel = nivel + 1','var'],['\n}','plain']],
    [['cadeia','kw'],[' conceito = "pensamento computacional"','str'],['\ncadeia','kw'],[' pratica = "resolver problemas"','str'],['\nescreva(conceito, pratica)','fn']],
    [['funcao','kw'],[' logico validar(inteiro resposta) {','fn'],['\n  retorne resposta == 42','kw'],['\n}','plain'],['\nse','kw'],[' (validar(42)) escreva("Correto")','plain']],
    [['inteiro','kw'],[' pesquisa = 1','var'],['\npesquisa = pesquisa + 1','var'],['\nprototipo = pesquisa + 1','var'],['\nartigo = prototipo + 1','var'],['\nescreva("Etapas conectadas")','str']],
    [['cadeia','kw'],[' titulo = "Batalha de Codigos"','str'],['\ncadeia','kw'],[' objetivo = "aprender jogando"','str'],['\nlogico','kw'],[' jogoPronto = verdadeiro','bool'],['\nescreva(titulo, objetivo)','fn']],
    [['inteiro','kw'],[' moedas = 10','var'],['\nse','kw'],[' (moedas >= 2) {','plain'],['\n  moedas = moedas - 2','var'],['\n  escreva("Estrategia em jogo")','str'],['\n}','plain']],
    [['cadeia','kw'],[' registro = "primeira versao"','str'],['\nregistro = "versao revisada"','var'],['\nregistro = "versao final"','var'],['\nescreva("Melhoria continua")','str']],
    [['logico','kw'],[' desafioResolvido = falso','bool'],['\ninteiro','kw'],[' tentativas = 0','var'],['\nenquanto','kw'],[' (!desafioResolvido) {','plain'],['\n  tentativas = tentativas + 1','var'],['\n}','plain']],
    [['cadeia','kw'],[' caminho = "estudo"','str'],['\ncaminho = "criacao"','var'],['\ncaminho = "partilha"','var'],['\nescreva("Aprender e compartilhar")','str']]
  ];
  const colors={kw:'#18c9ff',fn:'#d99aff',var:'#f1f7ff',str:'#8cff78',num:'#ffc04d',bool:'#42f0d5',plain:'#d8ecff'};
  let w=0,h=0,streams=[],raf=0,dpr=1;
  let snippetDeck=[];
  const takeSnippet=(previous=null)=>{
    if(!snippetDeck.length){
      snippetDeck=snippets.slice();
      for(let i=snippetDeck.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [snippetDeck[i],snippetDeck[j]]=[snippetDeck[j],snippetDeck[i]];
      }
    }
    if(snippetDeck.length>1 && snippetDeck[snippetDeck.length-1]===previous){
      [snippetDeck[0],snippetDeck[snippetDeck.length-1]]=[snippetDeck[snippetDeck.length-1],snippetDeck[0]];
    }
    return snippetDeck.pop();
  };
  const makeStream=(x,index,initial=false)=>{
    const snippet=takeSnippet();
    return {x,y:initial?Math.random()*h:-Math.random()*h*.55-snippet.length*17,lines:snippet,
      speed:.29+Math.random()*.08,lineHeight:17,alpha:1,fontSize:w<700?10:12};
  };
  const resize=()=>{
    dpr=Math.min(window.devicePixelRatio||1,2);w=innerWidth;h=innerHeight;
    canvas.width=Math.floor(w*dpr);canvas.height=Math.floor(h*dpr);
    canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0);
    // Colunas mais largas que o maior trecho: os blocos não se atravessam.
    const gap=w<700?285:320,count=Math.max(1,Math.floor(w/gap));
    streams=Array.from({length:count},(_,i)=>makeStream(i*gap+10,i,true));
    ctx.clearRect(0,0,w,h);
  };
  const draw=()=>{
    ctx.clearRect(0,0,w,h);
    streams.forEach((s)=>{
      ctx.save();ctx.globalAlpha=1;ctx.font=`600 ${s.fontSize}px "JetBrains Mono",Consolas,monospace`;
      ctx.textBaseline='top';let x=s.x,y=s.y;
      s.lines.forEach(([token,type])=>{
        const pieces=token.split('\n');
        pieces.forEach((piece,j)=>{
          if(j>0){x=s.x;y+=s.lineHeight;}
          ctx.fillStyle=colors[type]||colors.plain;ctx.shadowColor=ctx.fillStyle;
          ctx.shadowBlur=(type==='kw'||type==='fn'||type==='str')?10:5;
          ctx.fillText(piece,x,y);x+=ctx.measureText(piece).width;
        });
      });
      ctx.restore();s.y+=s.speed;
      const streamHeight=s.lines.reduce((sum,t)=>sum+(t[0].match(/\n/g)||[]).length,0)*s.lineHeight+s.lineHeight;
      if(s.y>h+streamHeight+20){
        s.lines=takeSnippet(s.lines);s.y=-streamHeight-10;s.speed=.25+Math.random()*.09;
      }
    });
    raf=requestAnimationFrame(draw);
  };
  const stop=()=>{if(raf)cancelAnimationFrame(raf);raf=0;};
  const run=()=>{if(!raf)draw();};
  resize();run();
  window.addEventListener('resize',()=>{stop();resize();run();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else run();});
})();
// Responsive menu
const navToggle=document.getElementById('navToggle');
const mobileNav=document.getElementById('mobileNav');
navToggle?.addEventListener('click',()=>mobileNav.classList.toggle('open'));
mobileNav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mobileNav.classList.remove('open')));

// Tilt cards: subtle pointer movement while cards remain anchored in their positions.
document.querySelectorAll('[data-tilt]').forEach(card=>{
  card.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch') return;
    const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    card.style.transform=`translate3d(${x*8}px,${y*-7}px,0) rotateY(${x*7}deg) rotateX(${y*-6}deg)`;
  });
  card.addEventListener('pointerleave',()=>card.style.transform='');
});


// Código digitado em ciclos, como se estivesse sendo escrito na tela.
(() => {
  const code=document.querySelector('.code-window pre');
  if(!code)return;
  const lines=[
    'programa {',
    '  funcao inicio() {',
    '    inteiro pontos = 2',
    '    escreva(pontos + 1)',
    '  }',
    '}'
  ];
  const plain=lines.join('\n');
  let position=0,erasing=false,wait=0;
  const paint=()=>{
    if(wait>0){wait--;setTimeout(paint,wait?90:500);return;}
    if(!erasing){
      position=Math.min(plain.length,position+1);
      if(position===plain.length){erasing=true;wait=22;}
    }else{
      position=Math.max(0,position-2);
      if(position===0){erasing=false;wait=5;}
    }
    const visible=plain.slice(0,position);
    code.innerHTML=visible.replace(/</g,'&lt;').replace(/>/g,'&gt;')
      .replace(/\b(programa|funcao|inteiro|escreva)\b/g,'<b>$1</b>')+
      '<span class="typing-caret">▍</span>';
    setTimeout(paint,erasing?24:48);
  };
  code.innerHTML='';
  paint();
})();

// Switch between challenge cards and special command cards.
const tabs=document.querySelectorAll('.category-tab');
tabs.forEach(tab=>tab.addEventListener('click',()=>{
  tabs.forEach(t=>t.classList.toggle('active',t===tab));
  document.querySelectorAll('.tab-panel').forEach(p=>p.classList.toggle('active',p.id===tab.dataset.tab));
}));

// Challenge difficulty details.
const problemDetails={
 easy:{tag:'NÍVEL 01 · VERDE',title:'Desafio fácil',text:'As cartas verdes apresentam desafios de entrada. O jogador precisa acompanhar os valores, operações e comandos de saída do código em Portugol. A recompensa para quem responde corretamente é a quantidade de moedas indicada na carta.',code:'programa {  funcao inicio() {    // acompanhe as variáveis    // e descubra o que será escrito  }}'},
 medium:{tag:'NÍVEL 02 · AMARELO',title:'Desafio médio',text:'As cartas amarelas exigem atenção às condições e às decisões do programa. Leia cada comparação, identifique qual caminho será executado e acompanhe o resultado até a saída.',code:'programa {  funcao inicio() {    // analise as condições    // descubra qual bloco executa  }}'},
 hard:{tag:'NÍVEL 03 · VERMELHO',title:'Desafio avançado',text:'As cartas vermelhas apresentam uma lógica mais elaborada. É importante acompanhar a sequência de comandos, as estruturas e as alterações de valores para prever corretamente a saída.',code:'programa {  funcao inicio() {    // acompanhe o fluxo completo    // preveja a saída final  }}'}
};
const drawer=document.getElementById('problemDetail');
document.querySelectorAll('[data-open]').forEach(btn=>btn.addEventListener('click',()=>{
 const d=problemDetails[btn.dataset.open];document.getElementById('problemDetailTag').textContent=d.tag;document.getElementById('problemDetailTitle').textContent=d.title;document.getElementById('problemDetailText').textContent=d.text;document.getElementById('problemDetailCode').textContent=d.code;drawer.classList.add('show');drawer.scrollIntoView({behavior:'smooth',block:'nearest'});
}));
document.querySelector('.drawer-close')?.addEventListener('click',()=>drawer.classList.remove('show'));

// Special command details grounded in the text printed on the supplied cards.
const specialData={
 vinculo:{title:'Vínculo',type:'EFEITO DE INTERAÇÃO',text:'Conecta os ganhos e as perdas de moedas entre dois jogadores. Quando um deles ganha uma moeda, o outro também ganha; quando um perde, o outro também perde.',hint:'O efeito permanece ativo durante duas rodadas e acompanha as alterações de pontuação dos dois participantes.',rules:'Só pode ser usado no turno do próprio jogador. Não pode ser direcionado a alguém que já esteja vinculado por outro Vínculo.'},
 sobrecarga:{title:'Sobrecarga',type:'BÔNUS DE PONTUAÇÃO',text:'O jogador que utiliza Sobrecarga recebe imediatamente 2 Moedas de Código.',hint:'É um ganho direto de moedas: pode aproximar o participante da meta de 15 ou ajudar a recompor a pontuação depois de uma compra.',rules:'Só pode ser utilizada durante o turno do próprio jogador. O efeito é ganhar 2 moedas.'},
 reflexo:{title:'Reflexo',type:'DEFESA',text:'Reflete um comando direcionado diretamente ao jogador que possui esta carta, devolvendo o efeito em vez de simplesmente recebê-lo.',hint:'A proteção é direcionada ao portador do Reflexo; não é uma defesa geral contra efeitos que atinjam outros participantes.',rules:'Pode ser usado no turno de outro jogador. Não pode refletir o comando Vínculo.'},
 inversao:{title:'Inversão',type:'MUDANÇA DE FLUXO',text:'Inverte o sentido atual da partida: o sentido horário passa a anti-horário, e o anti-horário passa a horário.',hint:'Depois da inversão, o próximo jogador a ser desafiado é definido considerando a nova direção do jogo.',rules:'Só pode ser utilizada no turno do próprio jogador. A sequência de desafios deve seguir o sentido que estiver valendo após a inversão.'},
 ilusao_realidade:{title:'Ilusão de Realidade',type:'ALTERAÇÃO DE PONTUAÇÃO',text:'Reverte o sinal de um ganho ou de uma perda de moedas ocorrido em um turno. Um ganho pode se tornar perda, e uma perda pode se tornar ganho.',hint:'O efeito altera o resultado da pontuação do turno, inclusive quando o jogador afetado é quem possui a carta.',rules:'Pode ser utilizada em qualquer turno, conforme a situação de ganho ou perda de moedas que se deseja reverter.'},
 descarga:{title:'Descarga',type:'ATAQUE À PONTUAÇÃO',text:'Permite escolher um jogador e retirar 2 Moedas de Código dele.',hint:'É uma interferência direta na pontuação de outro participante.',rules:'Só pode ser utilizada durante o turno do próprio jogador. O alvo é escolhido por quem utiliza a carta.'},
 congelado:{title:'Congelado',type:'CONTROLE DE TURNO',text:'Impede que um jogador realize ações durante uma rodada: ele não pode jogar comandos especiais, responder problemas nem lançar desafios.',hint:'Se um jogador congelado for escolhido para responder a um problema, o desafio passa ao próximo participante, seguindo o sentido atual do jogo.',rules:'É utilizado no turno de outro jogador. Não pode ser aplicado enquanto um participante estiver respondendo a um desafio.'},
 batalha_direta:{title:'Batalha Direta',type:'DESAFIO ESPECIAL',text:'Permite desafiar diretamente qualquer outro jogador com uma carta do baralho de problemas, independentemente de sua posição na ordem da partida.',hint:'O valor do desafio recebe uma moeda adicional: fácil vale 2, médio vale 3 e difícil vale 4 moedas. Depois do desafio, joga o participante ao lado de quem o lançou, seguindo o sentido atual.',rules:'Só pode ser utilizada no turno do próprio jogador. O acerto ou erro segue a regra geral de resolução dos problemas, com o acréscimo de uma moeda ao valor da dificuldade.'}
};
const specialCards=document.querySelectorAll('[data-special]');
const selectSpecial=(key)=>{
 const d=specialData[key];if(!d)return;
 specialCards.forEach(c=>c.classList.toggle('selected',c.dataset.special===key));
 document.getElementById('specialDetailTitle').textContent=d.title;
 document.getElementById('specialDetailType').textContent=d.type;
 document.getElementById('specialDetailText').textContent=d.text;
 document.getElementById('specialDetailHint').textContent=d.hint;
 document.getElementById('specialDetailRules').textContent=d.rules;
 document.getElementById('specialDetailImage').src=`assets/cards/${key}.jpg`;
 document.getElementById('specialDetailImage').alt=`Carta ${d.title}`;
};
specialCards.forEach(card=>card.addEventListener('click',()=>selectSpecial(card.dataset.special)));
selectSpecial('vinculo');

// Expandable rules note.
document.querySelector('.accordion-trigger')?.addEventListener('click',e=>{
 const box=e.currentTarget.closest('.accordion');box.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',box.classList.contains('open'));
 e.currentTarget.querySelector('i').textContent=box.classList.contains('open')?'－':'＋';
});



// Janelas de explicação das funções da Moeda de Código.
(() => {
  const overlay=document.getElementById('coinInfoOverlay');
  if(!overlay)return;
  const title=document.getElementById('coinInfoTitle');
  const body=document.getElementById('coinInfoBody');
  const data={
    victory:{
      title:'Acumular para vencer',
      html:'<p>As Moedas de Código registram a pontuação de cada participante. A condição de vitória é alcançar <strong>15 moedas</strong>.</p><div class="coin-info-visual"><span>15</span><small>MOEDAS DE CÓDIGO</small></div><p>As moedas recebidas após os desafios corretos ou por efeitos especiais aproximam o jogador da meta. Acompanhar a própria pontuação ajuda a decidir quando guardar moedas e quando utilizá-las.</p>'
    },
    purchase:{
      title:'Comprar comandos especiais',
      html:'<p>As moedas também funcionam como recurso para adquirir comandos especiais. Cada novo comando custa <strong>2 moedas</strong>.</p><div class="coin-info-visual"><span>−2</span><small>MOEDAS POR COMANDO</small></div><p>Comprar pode mudar o rumo da partida, mas reduz a quantidade acumulada para a vitória. Por isso, o participante precisa avaliar o momento de investir em um efeito ou preservar sua pontuação.</p>'
    }
  };
  const close=()=>{overlay.classList.remove('visible');overlay.setAttribute('aria-hidden','true');};
  document.querySelectorAll('[data-coin-info]').forEach(btn=>btn.addEventListener('click',()=>{
    const item=data[btn.dataset.coinInfo];if(!item)return;
    title.textContent=item.title;body.innerHTML=item.html;
    overlay.classList.add('visible');overlay.setAttribute('aria-hidden','false');
  }));
  document.getElementById('coinInfoClose')?.addEventListener('click',close);
  overlay.addEventListener('click',e=>{if(e.target===overlay)close();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
})();

// ===== LIVRO INTERATIVO DE REGRAS =====
(() => {
  const book=document.getElementById('rulebook');
  if(!book)return;
  const pages=[
    {k:'ABERTURA · 01',title:'Batalha de<br><em>Códigos.</em>',body:`<p>O Batalha de Códigos é um jogo físico de cartas desenvolvido como ferramenta de apoio ao ensino de lógica de programação e algoritmos. Sua proposta é transformar a interpretação de programas em Portugol em uma experiência de desafio, estratégia e aprendizagem coletiva.</p><p>A dinâmica foi inspirada em jogos populares de cartas, especialmente pela circulação de turnos e pela interação entre participantes. Entretanto, seus objetivos e sua mecânica foram concebidos para trabalhar o raciocínio lógico e a compreensão de códigos.</p><h4>O princípio da partida</h4><p>Em cada desafio, um participante apresenta um problema a outro jogador. Quem recebe o desafio deve analisar o código e identificar corretamente qual será sua saída. O resultado interfere na pontuação e pode alterar as escolhas estratégicas dos participantes.</p><div class="book-callout"><b>IDEIA CENTRAL</b><br>Aprender programação praticando: observar instruções, acompanhar a lógica do algoritmo, prever resultados e tomar decisões durante o jogo.</div>`},
    {k:'PROPÓSITO · 02',title:'Por que o jogo<br><em>foi criado?</em>',body:`<p>A criação do jogo parte de uma dificuldade observada no início do curso de Informática: muitos estudantes encontram obstáculos para compreender lógica de programação e algoritmos, especialmente quando ainda não dominam os conceitos básicos necessários para acompanhar os conteúdos.</p><p>Essa dificuldade foi vivenciada pelos próprios desenvolvedores durante o primeiro ano do curso e também observada em estudantes que ingressaram posteriormente. O problema não se limita ao desempenho em uma atividade: a falta de compreensão pode diminuir a confiança, o interesse e a permanência do estudante na área.</p><p>O projeto considera que o ensino de programação precisa dialogar com uma sociedade marcada pela tecnologia e pela inovação. Por isso, propõe diversificar as formas de aprendizagem, aproximando o conteúdo de uma experiência participativa, social e lúdica.</p><h4>Necessidade identificada</h4><p>Oferecer aos iniciantes uma forma mais acessível e envolvente de praticar o pensamento lógico e computacional, sem abandonar o conteúdo que precisa ser aprendido.</p>`},
    {k:'OBJETIVO PEDAGÓGICO · 03',title:'Aprender por meio<br><em>da experiência.</em>',body:`<p>O objetivo pedagógico do Batalha de Códigos é apoiar a aprendizagem de lógica de programação e algoritmos entre estudantes dos anos iniciais de cursos de Informática e áreas afins. A ferramenta utiliza gamificação para estimular uma aprendizagem interpretativa, integrativa e progressiva.</p><p>Ao responder aos desafios, o participante precisa ler instruções, acompanhar a sequência de execução, compreender operações, analisar condições e antecipar o resultado produzido pelo programa. O jogo também promove interação social, comunicação, criatividade, atenção e tomada de decisão.</p><p>A intenção não é substituir o professor, as aulas ou os exercícios de programação. O jogo funciona como uma possibilidade complementar de prática, permitindo que conceitos complexos sejam retomados em uma dinâmica mais leve e engajadora.</p><div class="book-callout"><b>RESULTADO ESPERADO</b><br>Que o estudante pratique os fundamentos do pensamento computacional, ganhe familiaridade com Portugol e encontre mais motivação para continuar aprendendo programação.</div>`},
    {k:'VISÃO GERAL · 04',title:'O que compõe<br><em>o jogo.</em>',body:`<p>O protótipo possui três conjuntos físicos que trabalham em conjunto durante a partida: o baralho de problemas, o baralho de comandos especiais e as Moedas de Código, que representam a moeda e a pontuação do jogo.</p><h4>Baralho de problemas</h4><p>Reúne os desafios com trechos de código em Portugol. São 45 problemas no protótipo: 15 de nível fácil, 15 de nível médio e 15 de nível difícil. Os níveis representam uma progressão de complexidade dos conceitos e do raciocínio exigido.</p><h4>Baralho de comandos especiais</h4><p>É composto por oito tipos de comandos com efeitos distintos. Essas cartas podem conceder moedas, retirar moedas, proteger um participante, alterar o sentido da partida, vincular pontuações ou criar um desafio direto.</p><h4>Moedas de Código</h4><p>O conjunto contém 100 moedas. Elas são utilizadas para contabilizar a pontuação, alcançar a condição de vitória e comprar comandos especiais.</p>`},
    {k:'PROGRESSÃO · 05',title:'Os níveis de<br><em>dificuldade.</em>',body:`<p>Os problemas são divididos em três níveis. A progressão foi pensada para que o jogo comece com estruturas mais simples e avance para códigos que exigem acompanhar mais elementos do algoritmo.</p><h4>Fácil · identificação e fundamentos</h4><p>Apresenta problemas de lógica algorítmica simples, com comandos básicos como <b>se</b> e <b>escreva</b>, além de operadores matemáticos. O participante começa a observar valores, operações e instruções de saída.</p><h4>Médio · maior encadeamento lógico</h4><p>Eleva um pouco a dificuldade e introduz novos comandos, incluindo laços de repetição. Os problemas exigem acompanhar etapas adicionais e compreender como a execução pode se repetir.</p><h4>Difícil · estruturas mais elaboradas</h4><p>Reúne os comandos trabalhados nos níveis anteriores, aumenta a complexidade dos problemas e acrescenta o uso de <b>função</b>. O participante precisa acompanhar a lógica do programa considerando também a chamada e o comportamento das funções.</p><p>As cores de identificação dos versos são: verde para fácil, amarelo para médio e vermelho para difícil.</p>`},
    {k:'PREPARAÇÃO · 06',title:'Preparando a<br><em>partida.</em>',body:`<p>Antes de começar, os participantes organizam os dois baralhos e definem a configuração de dificuldade que será utilizada naquela partida.</p><div class="rule-step"><strong>1</strong><span><b>Escolha dos problemas.</b> Os jogadores decidem se utilizarão apenas um nível — fácil, médio ou difícil — ou se preferem reunir os três níveis em um único baralho.</span></div><div class="rule-step"><strong>2</strong><span><b>Embaralhe os problemas.</b> Embaralhe o baralho correspondente ao nível escolhido. Se os três níveis forem utilizados juntos, reúna e embaralhe todos os problemas.</span></div><div class="rule-step"><strong>3</strong><span><b>Embaralhe os comandos especiais.</b> O baralho de comandos especiais também deve ser embaralhado.</span></div><div class="rule-step"><strong>4</strong><span><b>Distribua os comandos.</b> Cada jogador recebe três cartas de comandos especiais.</span></div><div class="rule-step"><strong>5</strong><span><b>Escolha quem começa.</b> Os participantes decidem entre si quem será o primeiro jogador.</span></div><p>Depois dessas etapas, o jogador escolhido inicia a dinâmica de desafios. O sentido inicial da partida é horário.</p>`},
    {k:'INÍCIO DA PARTIDA · 07',title:'Quem começa<br><em>e quem responde?</em>',body:`<p>O primeiro jogador pega a carta que está no topo do baralho de problemas e apresenta o desafio ao próximo participante, inicialmente seguindo o sentido horário.</p><p>O jogador desafiado deve analisar o código em Portugol e responder qual será a saída do programa. A resposta precisa considerar a lógica e a sequência das instruções apresentadas.</p><div class="process-diagram"><div class="process-node">JOGADOR<br>ATIVO</div><span class="process-arrow">→</span><div class="process-node">RETIRA<br>PROBLEMA</div><span class="process-arrow">→</span><div class="process-node">DESAFIA<br>O PRÓXIMO</div></div><p>O desafio e a resposta formam o núcleo da rodada. Depois da resolução, a pontuação é atribuída conforme o resultado e o jogador seguinte é determinado pelo sentido atual do jogo e pelos efeitos especiais que estiverem ativos.</p>`},
    {k:'TEMPO E RODADAS · 08',title:'Tempo para<br><em>raciocinar.</em>',body:`<p>Cada participante tem o limite de <b>1 minuto</b> para responder a cada desafio. Esse tempo existe para manter a dinâmica da partida e estabelecer uma condição comum para os jogadores.</p><p>O protótipo estabelece que cada jogador pode utilizar <b>um único comando especial por rodada</b>. A rodada é contabilizada quando todos os jogadores já foram desafiados e também lançaram desafios. A exceção é formada pelos participantes que foram congelados por um comando especial.</p><h4>O que significa uma rodada completa?</h4><p>Uma rodada corresponde ao ciclo em que todos os participantes elegíveis tiveram a oportunidade de receber um desafio e também de lançar um desafio. Um jogador congelado não realiza as ações que estariam previstas para ele durante o período de congelamento.</p><div class="book-callout">O limite de resposta é individual para cada desafio: 1 minuto. O limite de uso de comando é de um comando especial por jogador em cada rodada.</div>`},
    {k:'RESULTADO · 09',title:'Acerto, erro<br><em>e pontuação.</em>',body:`<p>Quando o jogador desafiado responde corretamente, ele recebe o número de moedas indicado na carta de problema. O acerto recompensa quem interpretou o código e identificou sua saída.</p><p>Quando o jogador desafiado responde incorretamente, quem lançou o desafio recebe as moedas correspondentes à dificuldade do problema. Assim, o desafiante também tem interesse em escolher bem o momento e o participante que receberá o desafio, respeitando o sentido da partida e os efeitos ativos.</p><h4>Valores por dificuldade</h4><ul><li><b>Fácil:</b> 1 moeda.</li><li><b>Médio:</b> 2 moedas.</li><li><b>Difícil:</b> 3 moedas.</li></ul><div class="rule-step"><strong>✓</strong><span><b>Resposta correta:</b> quem respondeu recebe o valor do problema.</span></div><div class="rule-step"><strong>×</strong><span><b>Resposta incorreta:</b> quem lançou o desafio recebe o valor do problema.</span></div><p>O valor é determinado pelo nível da carta. Em Batalha Direta, aplica-se o acréscimo de uma moeda previsto no comando.</p>`},
    {k:'MOEDA DE CÓDIGOS · 10',title:'A moeda e a<br><em>condição de vitória.</em>',body:`<p>As Moedas de Código são a unidade de pontuação e o recurso de compra do Batalha de Códigos. O protótipo possui 100 moedas ao todo.</p><p>O sistema de pontuação estabelece duas formas de encerrar a partida: ela termina imediatamente quando um jogador alcança <b>15 moedas</b> ou quando são concluídas <b>10 rodadas</b>. Se as dez rodadas terminarem sem que alguém alcance 15 moedas, vence quem tiver acumulado a maior quantidade de moedas.</p><h4>Compra de comandos</h4><p>Cada novo comando especial custa <b>2 moedas</b>. A compra pode ser realizada em qualquer momento da partida, conforme a regra definida no protótipo. Assim, cada participante precisa equilibrar o acúmulo de moedas para vencer com o investimento em efeitos que podem alterar o andamento do jogo.</p><div class="book-callout"><b>DUAS FORMAS DE VITÓRIA</b><br>Alcançar 15 moedas encerra a partida imediatamente. Se o jogo chegar ao fim da 10ª rodada antes disso, vence quem tiver mais moedas.</div>`},
    {k:'COMANDOS ESPECIAIS · 11',title:'Como funcionam<br><em>os efeitos.</em>',body:`<p>O baralho especial possui oito tipos de comando. Cada um tem uma função própria e uma janela de utilização definida no regulamento do protótipo. O jogador deve observar se o comando pode ser usado no próprio turno, no turno de outro participante ou em qualquer turno.</p><p>As cartas especiais não substituem o desafio de Portugol: elas interferem na ordem de jogo, na pontuação, na proteção ou na interação entre os participantes.</p><h4>Antes de utilizar um comando</h4><p>Identifique o efeito, confira em quem ele pode ser aplicado e respeite a condição de uso. Alguns comandos só podem ser ativados durante o próprio turno; outros permitem uma resposta ou intervenção durante o turno de outro jogador.</p><p>O limite geral permanece: cada jogador pode utilizar apenas um comando especial por rodada.</p>`},
    {k:'BATALHA DIRETA · 12',title:'Desafiar alguém<br><em>diretamente.</em>',body:`<p><b>Batalha Direta</b> permite desafiar diretamente outro jogador, independentemente de sua posição na sequência normal da partida. O desafio continua utilizando uma carta do baralho de problemas e exige que o oponente informe a saída do código.</p><p>Quando esse comando é utilizado, os pontos referentes ao problema escolhido recebem um acréscimo de uma moeda. A tabela indicada no protótipo é:</p><ul><li><b>Problema fácil:</b> vale 2 moedas.</li><li><b>Problema médio:</b> vale 3 moedas.</li><li><b>Problema difícil:</b> vale 4 moedas.</li></ul><p>Depois da realização do desafio, o próximo a jogar é o participante que está ao lado de quem lançou o desafio, seguindo o sentido atual do jogo.</p><p>O acerto ou erro continua seguindo a regra geral: se o desafiado acertar, recebe o valor do problema; se errar, o desafiante recebe esse valor. O bônus de Batalha Direta acrescenta uma moeda ao valor normal da dificuldade.</p><div class="book-callout"><b>JANELA DE USO</b><br>Este comando só pode ser utilizado durante o turno do próprio jogador.</div>`},
    {k:'CONGELADO · 13',title:'Interromper<br><em>uma participação.</em>',body:`<p><b>Congelado</b> permite impedir as ações de outro jogador durante uma rodada. Enquanto estiver congelado, o participante não pode jogar comandos especiais, responder a problemas nem desafiar outros jogadores.</p><p>Se um jogador congelado for escolhido para responder a um problema, o desafio deixa de ser direcionado a ele e passa para o próximo participante, respeitando o sentido atual da partida.</p><p>O comando não pode ser utilizado durante a resposta de um jogador a um desafio. Essa restrição impede que o congelamento seja acionado no meio da resolução da pergunta.</p><div class="book-callout"><b>JANELA DE USO</b><br>É utilizado no turno de outro jogador. O efeito dura uma rodada.</div>`},
    {k:'ILUSÃO DE REALIDADE · 14',title:'Alterar o sinal<br><em>da pontuação.</em>',body:`<p><b>Ilusão de Realidade</b> permite reverter eventos relacionados aos ganhos ou às perdas de pontos ocorridos em um turno. Se um jogador — inclusive quem utiliza o comando — ganhar ou perder pontos naquele turno, o resultado pode ter seu sinal invertido.</p><p>Na prática, um ganho pode se transformar em perda, e uma perda pode se transformar em ganho, conforme a aplicação do efeito ao evento de pontuação.</p><p>O comando pode ser utilizado em qualquer turno. Por isso, sua utilização depende de observar o que está acontecendo na pontuação durante a partida.</p>`},
    {k:'INVERSÃO · 15',title:'Mudar o sentido<br><em>da partida.</em>',body:`<p><b>Inversão</b> altera o sentido em que os jogadores estão sendo chamados para participar. Se a partida estiver seguindo no sentido horário, passa a seguir no sentido anti-horário; se estiver no sentido anti-horário, passa a seguir no sentido horário.</p><p>Depois da inversão, o próximo jogador a ser desafiado deve ser identificado considerando a nova direção. A ordem de participação continua a partir do sentido que estiver valendo após o comando.</p><div class="process-diagram direction-diagram"><div class="process-node">HORÁRIO</div><span class="process-arrow">⇄</span><div class="process-node">ANTI-HORÁRIO</div></div><div class="book-callout"><b>JANELA DE USO</b><br>Este comando só pode ser utilizado durante o turno do próprio jogador.</div>`},
    {k:'REFLEXO · 16',title:'Responder a um<br><em>efeito direcionado.</em>',body:`<p><b>Reflexo</b> permite refletir qualquer comando que seja direcionado diretamente ao jogador que possui e utiliza esse efeito. Em vez de simplesmente receber o comando, o jogador o reflete de acordo com a função defensiva da carta.</p><p>Existe uma exceção expressa: o comando <b>Vínculo</b> não pode ser refletido por Reflexo.</p><p>Reflexo pode ser utilizado em qualquer turno. Sua aplicação depende de um comando ser direcionado diretamente ao portador do Reflexo; ele não é descrito como uma proteção geral contra efeitos que atinjam outros jogadores.</p>`},
    {k:'SOBRECARGA · 17',title:'Receber moedas<br><em>adicionais.</em>',body:`<p><b>Sobrecarga</b> concede imediatamente 2 moedas ao jogador que utiliza o comando. É um efeito de ganho direto de pontuação e pode ajudar o participante a se aproximar da meta de vitória ou recuperar parte do que gastou em compras.</p><p>Como as Moedas de Código também são utilizadas para adquirir comandos especiais, o jogador deve considerar o efeito desse bônus em sua estratégia de pontuação.</p><div class="book-callout"><b>JANELA DE USO</b><br>Sobrecarga só pode ser utilizada durante o turno do próprio jogador. O efeito descrito é o ganho de 2 moedas.</div>`},
    {k:'VÍNCULO · 18',title:'Conectar duas<br><em>pontuações.</em>',body:`<p><b>Vínculo</b> conecta as moedas ganhas ou perdidas pelo jogador que utiliza o comando às moedas ganhas ou perdidas pelo jogador para quem o efeito foi direcionado.</p><p>Enquanto o vínculo estiver ativo, se um dos dois jogadores ganhar uma moeda, os dois ganham uma moeda. Se um deles perder uma moeda, os dois perdem uma moeda. O efeito permanece durante <b>duas rodadas</b>.</p><p><b>Restrição de alvo:</b> Vínculo não pode ser utilizado em um jogador que já esteja vinculado por outro efeito de Vínculo. É necessário escolher um participante que não esteja com esse efeito ativo.</p><p>Por conectar alterações de pontuação de dois participantes, Vínculo pode modificar significativamente o equilíbrio entre os jogadores. O efeito deve ser acompanhado durante todo o período de duração.</p><div class="book-callout"><b>JANELA DE USO</b><br>Vínculo só pode ser utilizado durante o turno do próprio jogador, não pode ter como alvo alguém que já esteja vinculado e permanece ativo por duas rodadas.</div>`},
    {k:'DESCARGA · 19',title:'Retirar moedas<br><em>de um oponente.</em>',body:`<p><b>Descarga</b> permite escolher um jogador e retirar 2 moedas dele. É um comando de interferência direta na pontuação de outro participante.</p><p>Ao utilizar o efeito, o jogador escolhe o alvo e aplica a retirada de duas moedas, respeitando o funcionamento da pontuação do jogo.</p><div class="book-callout"><b>JANELA DE USO</b><br>Descarga deve ser utilizada durante o turno do próprio jogador. O efeito descrito é retirar 2 moedas de um jogador escolhido.</div>`},
    {k:'QUANTIDADES · 20',title:'Composição dos<br><em>baralhos.</em>',body:`<p>O protótipo estabelece quantidades específicas para os problemas e para cada tipo de comando especial. Essas quantidades ajudam a compreender a composição física do jogo.</p><h4>Problemas</h4><ul><li>15 problemas fáceis.</li><li>15 problemas médios.</li><li>15 problemas difíceis.</li><li><b>Total: 45 problemas.</b></li></ul><h4>Comandos especiais</h4><ul><li>12 cartas de Sobrecarga.</li><li>12 cartas de Descarga.</li><li>12 cartas de Inversão.</li><li>9 cartas de Congelado.</li><li>9 cartas de Batalha Direta.</li><li><b>6 cartas de Ilusão de Realidade.</b></li><li><b>6 cartas de Reflexo.</b></li><li><b>6 cartas de Vínculo.</b></li></ul><p>Ilusão de Realidade, Reflexo e Vínculo possuem, portanto, <b>6 cartas cada</b>. O conjunto de comandos especiais soma 72 cartas. O jogo também possui 100 Moedas de Código.</p>`},
    {k:'ENCERRAMENTO · 21',title:'A partida é<br><em>aprendizagem.</em>',body:`<p>O Batalha de Códigos combina interpretação de algoritmos, interação entre participantes e decisões estratégicas. Cada desafio oferece uma oportunidade de praticar a leitura de um programa e compreender como suas instruções produzem um resultado.</p><p>O sistema de moedas dá consequência às respostas e permite que os jogadores escolham entre acumular pontuação e adquirir novos efeitos. Os comandos especiais acrescentam possibilidades de defesa, alteração de fluxo, interação e mudança de pontuação.</p><p>Ao final, a condição de vitória estabelecida é alcançar 15 Moedas de Código. Mais do que vencer, a proposta pedagógica é fazer com que os participantes exercitem o pensamento lógico e se aproximem da programação por meio de uma experiência coletiva.</p><div class="book-callout"><b>LEIA. INTERPRETE. RACIOCINE. DESAFIE.</b><br>Batalha de Códigos — aprender lógica também pode ser uma aventura.</div>`},
    {k:'PÚBLICO E LINGUAGEM · 22',title:'Para quem<br><em>foi pensado?</em>',body:`<p>O público-alvo principal são estudantes que ingressam nos anos iniciais do curso de Informática e pessoas de áreas afins que estão começando a aprender lógica de programação e algoritmos.</p><p>O jogo utiliza a linguagem Portugol nos códigos dos problemas. O Portugol foi escolhido por permitir trabalhar a lógica dos algoritmos de maneira acessível a quem ainda está construindo os fundamentos da programação.</p><p>O projeto apresenta o Portugol WebStudio como ferramenta de execução e depuração de códigos em Portugol. Os desafios impressos permitem que o participante exercite a leitura e a previsão da saída do programa, mesmo durante uma partida sem computador.</p><h4>O que o participante pratica</h4><p>Interpretar instruções, acompanhar a execução de um algoritmo, compreender estruturas condicionais, observar repetições e analisar funções, de acordo com o nível de dificuldade do problema.</p>`},
    {k:'IDENTIDADE VISUAL · 23',title:'A linguagem<br><em>do universo do jogo.</em>',body:`<p>A identidade visual do Batalha de Códigos combina referências à computação, à programação, ao raciocínio lógico e à ideia de batalha. O estilo escolhido para as cartas é o <b>Tech Design</b>, ou design tecnológico, que utiliza elementos visuais associados à área de Informática.</p><p>Os números binários remetem à computação; o cérebro da logo representa o raciocínio; e as espadas fazem referência à batalha presente no nome e na dinâmica do jogo.</p><h4>Verso das cartas de problema</h4><p>As cores identificam rapidamente a dificuldade: <b>verde</b> para fácil, <b>amarelo</b> para médio e <b>vermelho</b> para difícil. O fundo com números binários reforça a relação com a computação e permite reconhecer o nível da carta antes de iniciar o desafio.</p><h4>Verso dos comandos especiais</h4><p>Foi adotada uma lógica visual semelhante à dos problemas, mas com fundo em <b>cinza-escuro</b>, diferenciando esse baralho e mantendo a unidade gráfica do conjunto.</p><h4>Logo e moeda</h4><p>A logo foi pensada a partir do nome Batalha de Códigos: o cérebro representa o raciocínio, os números binários remetem aos códigos e as espadas simbolizam a batalha. A Moeda de Código utiliza um círculo amarelo e a letra <b>P</b> entre chaves, em referência ao Portugol.</p><p>Em conjunto, esses elementos comunicam visualmente os três eixos do projeto: computação, programação e raciocínio lógico.</p>`},
    {k:'REGULAMENTO · 24',title:'O que ainda<br><em>precisa ser definido.</em>',body:`<p>O regulamento já define a preparação, o fluxo dos desafios, o tempo de resposta, os efeitos dos oito comandos especiais, os valores por dificuldade, o custo de compra, as condições de encerramento e a composição dos baralhos. Ainda existem decisões operacionais que precisam ser formalizadas para que todas as mesas joguem da mesma maneira.</p><ul><li>Quantidade mínima e máxima de participantes.</li><li>Quantidade de Moedas de Código que cada jogador recebe no início, se houver distribuição inicial.</li><li>Procedimento de descarte, reposição ou devolução de um comando especial após seu uso.</li><li>Procedimento de descarte, reposição ou devolução de um comando especial após seu uso.</li><li>Como proceder quando o baralho de problemas ou o baralho de comandos terminar.</li><li>Como resolver empate ou situações simultâneas que afetem a pontuação.</li><li>Procedimento para definir o vencedor caso dois ou mais jogadores terminem as dez rodadas com a mesma quantidade de moedas.</li></ul><p>Esses itens permanecem em aberto porque não foram determinados na especificação do protótipo. O manual não cria regras adicionais para preencher essas lacunas.</p><div class="book-callout"><b>REGRA DE OURO DO PROTÓTIPO</b><br>As instruções deste livro descrevem o que está definido no projeto. Os pontos ainda não formalizados devem ser decididos pelo grupo antes da versão definitiva do regulamento.</div>`}
  ];
  let spread=0,turning=false,autoCloseTimer=null;
  const $=id=>document.getElementById(id);
  const fill=(slot,index)=>{
    const page=pages[index];
    if(!page){$(slot+'PageContent').innerHTML='<div class="page-kicker">FIM DO MANUAL</div><h3>Fim da<br><em>leitura.</em></h3><p>Você chegou à última página do manual do Batalha de Códigos.</p>';$(slot+'PageNumber').textContent='FIM';return;}
    $(slot+'PageNumber').textContent=String(index+1).padStart(2,'0')+' de '+String(pages.length).padStart(2,'0');
    $(slot+'PageContent').innerHTML=`<div class="page-kicker">${page.k}</div><h3>${page.title}</h3>${page.body}`;
  };
  const render=()=>{
    fill('left',spread);fill('right',spread+1);
    $('pageProgress').textContent=`PÁGINAS ${String(spread+1).padStart(2,'0')}–${String(Math.min(spread+2,pages.length)).padStart(2,'0')} DE ${pages.length}`;
    $('pageProgressBar').style.width=`${Math.min(100,((spread+2)/pages.length)*100)}%`;
    clearTimeout(autoCloseTimer);
    if(spread+2>=pages.length) autoCloseTimer=setTimeout(()=>{if(book.classList.contains('open'))close();},6500);
  };
  const open=()=>{
    book.classList.add('open');$('bookInside').setAttribute('aria-hidden','false');
    render();document.querySelector('.book-hint').textContent='LIVRO ABERTO · USE AS SETAS OU CLIQUE NA PÁGINA DIREITA';
  };
  const close=()=>{
    book.classList.remove('open');$('bookInside').setAttribute('aria-hidden','true');
    document.querySelector('.book-hint').innerHTML='<span class="hint-pulse"></span> CLIQUE NA CAPA PARA ABRIR O MANUAL';
  };
  const next=()=>{
    if(turning)return;
    if(spread+2>=pages.length){close();return;}
    turning=true;
    const right=$('rightPage');right.classList.add('turning');
    right.animate([{transform:'rotateY(0deg)',filter:'brightness(1)'},{transform:'rotateY(-12deg)',filter:'brightness(.82)'},{transform:'rotateY(0deg)',filter:'brightness(1)'}],{duration:430,easing:'ease-in-out'});
    setTimeout(()=>{spread+=2;render();turning=false;},220);
  };
  const prev=()=>{
    if(turning||spread===0)return;
    turning=true;spread=Math.max(0,spread-2);
    const left=document.querySelector('.left-page');
    left.animate([{transform:'rotateY(0deg)'},{transform:'rotateY(9deg)'},{transform:'rotateY(0deg)'}],{duration:420,easing:'ease-in-out'});
    setTimeout(()=>{render();turning=false;},180);
  };
  $('bookCover').addEventListener('click',open);
  $('bookClose').addEventListener('click',close);
  $('coverReturn').addEventListener('click',close);
  // A virada é reconhecida pelo clique no canto externo da página direita.
  const leftPage=document.querySelector('.left-page');
  const rightPage=$('rightPage');
  leftPage.addEventListener('click',e=>{
    const r=leftPage.getBoundingClientRect();
    if(e.clientX<r.left+r.width*.24)prev();
  });
  rightPage.addEventListener('click',e=>{
    const r=rightPage.getBoundingClientRect();
    if(e.clientX>r.left+r.width*.76)next();
  });
  book.addEventListener('wheel',e=>{
    if(!book.classList.contains('open'))return;
    const target=e.target.closest('.page-content');
    if(target){
      const atTop=target.scrollTop<=0,atBottom=target.scrollTop+target.clientHeight>=target.scrollHeight-2;
      if(e.deltaY>0&&!atBottom){return;}
      if(e.deltaY<0&&!atTop){return;}
    }
    if(Math.abs(e.deltaY)>12){e.preventDefault();if(e.deltaY>0)next();else prev();}
  },{passive:false});
  document.addEventListener('keydown',e=>{if(!book.classList.contains('open'))return;if(e.key==='ArrowRight')next();if(e.key==='ArrowLeft')prev();if(e.key==='Escape')close();});
  render();
})();


// Resoluções individuais: cada entrada corresponde ao código impresso na carta.
const problemSolutions = {
  "1": {
    "answer": "Soma = 8; valor de x = 5.",
    "reason": "As variáveis começam com y = 3 e x = 5. A operação soma = x + y resulta em 5 + 3 = 8. O valor de x não é alterado durante o código, portanto continua 5."
  },
  "2": {
    "answer": "Diferença = 3; valor de b = 10.",
    "reason": "Primeiro, b recebe o valor atual de a: 10. Depois, a muda para 7. A diferença é calculada por b - a, isto é, 10 - 7 = 3. A variável b continua guardando 10."
  },
  "3": {
    "answer": "Valor final de n = 8; foi multiplicado 3 vezes.",
    "reason": "n começa em 1. Cada comando n = n * 2 dobra o valor: 1 → 2 → 4 → 8. Há três multiplicações por 2, por isso o resultado final é 8."
  },
  "4": {
    "answer": "x = 2; y = 1; z = 3.",
    "reason": "No início, x = 1 e y = 2. Então z = x + y = 3. Em seguida, x = z - x = 3 - 1 = 2. Depois, y = z - y = 3 - 2 = 1. O código escreve x = 2 e y = 1."
  },
  "5": {
    "answer": "pedro.santos@gmail.com",
    "reason": "O programa concatena (une) o primeiro nome, um ponto, o sobrenome e o domínio @gmail.com. Assim: pedro + . + santos + @gmail.com. O resultado é um único texto: pedro.santos@gmail.com."
  },
  "6": {
    "answer": "c = 36; d = 9; d é diferente de a.",
    "reason": "Com a = 4 e b = 9, c = a * b = 36. Depois d = c / a = 36 / 4 = 9. Como a vale 4 e d vale 9, a comparação d == a é falsa."
  },
  "7": {
    "answer": "Média = 7,5.",
    "reason": "A média é a soma das duas notas dividida pela quantidade de notas: (8,5 + 6,5) / 2 = 15 / 2 = 7,5. Por isso o programa informa que Lucas ficou com média 7,5."
  },
  "8": {
    "answer": "Valor a pagar = R$ 65,00.",
    "reason": "O preço original é R$ 80,00 e o desconto é R$ 15,00. O programa subtrai o desconto do preço: 80 - 15 = 65. O valor final é R$ 65,00."
  },
  "9": {
    "answer": "Beatriz terá 21 anos no próximo ano.",
    "reason": "O programa calcula a idade atual pela diferença entre 2026 e 2006: 20 anos. Como pergunta a idade no próximo ano, soma mais 1: 20 + 1 = 21."
  },
  "10": {
    "answer": "Pontuação final = 35 pontos.",
    "reason": "Vitor coletou 7 moedas e cada moeda vale 5 pontos. A pontuação é a multiplicação: 7 * 5 = 35. O programa escreve o nome do jogador e 35 pontos finais."
  },
  "11": {
    "answer": "Gasto total = R$ 42,50.",
    "reason": "O trecho define 5 dias de trabalho e passagem de R$ 8,50 por dia. O gasto é 5 * 8,50 = R$ 42,50. O texto da semana é apenas uma informação exibida; o cálculo usa a quantidade 5."
  },
  "12": {
    "answer": "Mauir vendeu 200 unidades.",
    "reason": "VendasFeitas recebe o valor de MetaVendas. Como a meta é 200, VendasFeitas também passa a valer 200. A saída informa que Mauir vendeu 200."
  },
  "13": {
    "answer": "A mala é liberada com taxas.",
    "reason": "O peso da mala é 28,50 kg e o limite é 23,90 kg. A condição PesoMala <= PesoMax é falsa, porque 28,50 é maior que 23,90. Por isso o programa entra no senao e informa que a mala é liberada com taxas."
  },
  "14": {
    "answer": "y = 0.",
    "reason": "Primeiro z vale 5,09. A expressão y = z - z subtrai o número dele mesmo, resultando em zero. Multiplicar zero por 51.335.543 continua produzindo zero."
  },
  "15": {
    "answer": "Hana tem 4 lacinhos.",
    "reason": "A variável pessoa contém o texto Hana. A condição pessoa == Hana é verdadeira, então o programa executa o escreva que informa a quantidade de lacinhos. Como lacinhos vale 4, a saída é Hana tem 4 lacinhos."
  },
  "16": {
    "answer": "A letra exibida é B.",
    "reason": "a começa em 7. A expressão b = a - a + a resulta em 7 - 7 + 7 = 7. A primeira condição a > b é falsa (7 não é maior que 7). A condição seguinte a == b é verdadeira, então o programa escreve B."
  },
  "17": {
    "answer": "O resultado exibido é 5.",
    "reason": "a = 8 e b = 3. A condição a > 8 é falsa e b < 3 também é falsa. Como a expressão usa OU, basta uma condição verdadeira; mas nenhuma é verdadeira. O senao calcula a - b = 8 - 3 = 5."
  },
  "18": {
    "answer": "A saída é apenas “fim”.",
    "reason": "x começa em zero. O laço só executaria se i > x, mas i também começa em zero. A condição 0 > 0 é falsa logo na primeira verificação, então o laço não imprime números. O programa segue e escreve fim."
  },
  "19": {
    "answer": "A saída é “par”.",
    "reason": "y vale 4. O resto de 4 dividido por 2 é zero, então a condição y % 2 == 0 é verdadeira. O programa executa o primeiro bloco e escreve “par”; o bloco senao não é executado."
  },
  "20": {
    "answer": "A saída é 4.",
    "reason": "a começa em 5 e b recebe esse valor, então b = 5. Depois a muda para 4. A condição b == 4 é falsa, pois b continua sendo 5. O senao escreve a, que vale 4."
  },
  "21": {
    "answer": "b = 6; a = 1.",
    "reason": "Acompanhe as atualizações na ordem: a = 5 - 9 = -4; b = 9 + (-4) = 5; a = -4 + 5 = 1; b = 5 + 1 = 6. Portanto, ao final, b vale 6 e a vale 1."
  },
  "22": {
    "answer": "São escritos os números de 0 até 9.",
    "reason": "z vale 9. O laço começa com i = 0 e continua enquanto i <= 9. Como i aumenta de um em um, são exibidos 0, 1, 2, 3, 4, 5, 6, 7, 8 e 9. O limite 9 é incluído por causa do sinal <=."
  },
  "23": {
    "answer": "Média = 7,4; aluno aprovado.",
    "reason": "n1 = 7,4. n2 é o dobro: 14,8. n3 = 7,4 + 14,8 = 22,2. A soma das três notas é 44,4; dividindo por 6, a média calculada é 7,4. Como 7,4 >= 6, o programa informa aluno aprovado."
  },
  "24": {
    "answer": "O laço não termina: imprime 3 repetidamente.",
    "reason": "x e y começam em 3. Enquanto y < 4, o código escreve y e dobra x. Porém, y nunca é atualizado dentro do laço. Assim, y permanece 3 e a condição continua verdadeira. O programa entra em repetição infinita (o valor de x cresce, mas não controla a condição)."
  },
  "25": {
    "answer": "Hana; fase = 5; pontuação = 25.",
    "reason": "O laço começa com fase = 0 e continua enquanto fase < 5. Em cada uma das cinco repetições, soma 5 pontos e aumenta a fase em 1. Ao final, foram somados 5 * 5 = 25 pontos e fase chegou a 5."
  },
  "26": {
    "answer": "p = 30.",
    "reason": "p começa em 20. A condição p >= 20 e p < 30 é verdadeira, pois 20 atende às duas comparações. O programa soma 10: p = 20 + 10 = 30. É esse valor que será escrito."
  },
  "27": {
    "answer": "x = 15.",
    "reason": "O laço percorre i de 0 até 5, inclusive. A cada volta soma i a x: 0 + 1 + 2 + 3 + 4 + 5 = 15. Portanto, o valor final de x é 15."
  },
  "28": {
    "answer": "p termina com 25.",
    "reason": "p começa em 15. Como 15 % 3 == 0, a primeira condição é verdadeira e p é multiplicado por 2, chegando a 30. Em seguida, 30 > 20 também é verdadeiro, então subtrai 5: p = 25. A carta não mostra um escreva para exibir esse valor; 25 é o valor final da variável."
  },
  "29": {
    "answer": "O texto exibido é “Hana Dafne”.",
    "reason": "A comparação nome == hana é falsa porque a variável contém Hana com H maiúsculo, e textos diferenciam maiúsculas de minúsculas. A segunda condição nome != Mauir é verdadeira. O programa concatena “ Dafne” ao nome, formando Hana Dafne."
  },
  "30": {
    "answer": "O texto final é “joaopablojoao”.",
    "reason": "x começa como pablo e y como joao. Primeiro x = y + x, formando joaopablo. Depois y = x + y, formando joaopablojoao. A comparação com pablojoaopablojoao não corresponde ao texto obtido, então o programa não troca x por amigos. A saída mantém joaopablojoao."
  },
  "31": {
    "answer": "A saída é “ABCD”.",
    "reason": "A função mudar acrescenta C quando recebe AB; nos demais casos acrescenta D. Primeiro x = A. A chamada mudar(x + B) recebe AB e devolve ABC. A segunda chamada recebe ABC (que não é AB) e devolve ABCD."
  },
  "32": {
    "answer": "x = 7.",
    "reason": "O laço percorre i de 1 a 5. Para i ímpar soma 1; para i par soma o próprio i: x fica 1, 3, 4, 8 e 9. Como 9 > 5, a condição final subtrai 2. Resultado: 7."
  },
  "33": {
    "answer": "A cadeia final é “OXOZX”.",
    "reason": "O laço percorre i = 1, 2, 3 e 4. Nos valores ímpares acrescenta O; nos pares acrescenta X. Quando i = 3, acrescenta também Z. A sequência fica: i=1 O; i=2 X; i=3 O e Z; i=4 X. Juntando: OXOZX."
  },
  "34": {
    "answer": "x = 6; y = 3; z = 6.",
    "reason": "calcular(n) devolve n - 3 se n > 5; caso contrário, devolve n + 2. calcular(4) = 6, então x = 6. calcular(6) = 3, então y = 3. calcular(y + 1) = calcular(4) = 6, então z = 6."
  },
  "35": {
    "answer": "x = 7.",
    "reason": "O laço de 1 a 5 soma 1 quando i é ímpar e soma i quando i é par. Os valores acumulados são 1, 3, 4, 8 e 9. Como o total ultrapassa 5, subtrai 2 e chega a 7."
  },
  "36": {
    "answer": "x = 12.",
    "reason": "O laço percorre i de 1 a 5. Para ímpares soma i * 2; para pares subtrai i. A sequência é: i=1, x=2; i=2, x=0; i=3, x=6; i=4, x=2; i=5, x=12. O valor escrito é 12."
  },
  "37": {
    "answer": "A saída é “LoboAzulNegroFim” e 3.",
    "reason": "x começa em 2 e n em Lobo. Como x < 3, acrescenta Azul ao texto e aumenta x para 3. A comparação com “Lobo Azul” (com espaço) é falsa se o texto formado não contém esse espaço. Então acrescenta Negro. Como x não é 5, acrescenta Fim. O valor final de x é 3."
  },
  "38": {
    "answer": "x = 8.",
    "reason": "A função mudar divide n por 2 quando n é par; se for ímpar, soma 3. Começando em 5: mudar(5) = 8; mudar(8) = 4; mudar(4 + 1) = mudar(5) = 8. Portanto, o programa escreve 8."
  },
  "39": {
    "answer": "x = “ABABCC”.",
    "reason": "codificar acrescenta B quando recebe exatamente A; para qualquer outro texto, acrescenta C. Primeiro y = codificar(A) = AB. Depois z = codificar(codificar(y)): codificar(AB) = ABC e codificar(ABC) = ABCC. Como z é ABCC, a condição é verdadeira e x = y + z = AB + ABCC = ABABCC."
  },
  "40": {
    "answer": "x = 12; y = 18.",
    "reason": "dobro(n) devolve n * 2. teste(n) chama dobro(n - 3) quando n > 5; caso contrário, dobro(n + 2). teste(4) = dobro(6) = 12, então x = 12. teste(12) = dobro(9) = 18, então y = 18."
  },
  "41": {
    "answer": "x = “ABABCC”.",
    "reason": "A função codificar transforma A em AB e acrescenta C a qualquer outro texto. y = codificar(A) = AB. Em seguida, codificar(AB) = ABC e codificar(ABC) = ABCC, logo z = ABCC. A condição é verdadeira e x = y + z = ABABCC."
  },
  "42": {
    "answer": "status = “ACCBB”; pontos = 10.",
    "reason": "fase começa em 1 e vai até 4. Nas fases ímpares soma 2 pontos; nas pares soma o número da fase. Os pontos evoluem: 2, 4, 6 e 10. Depois de cada soma, se pontos >= 5 acrescenta B ao status; caso contrário, C. Partindo de A: AC, ACC, ACCB, ACCBB."
  },
  "43": {
    "answer": "s = “XYW”; x = 2.",
    "reason": "x começa em 3 e s em X. Como x < 5, soma 2 a x (vai para 5) e acrescenta Y. A próxima condição x < 5 é falsa, então acrescenta W. Como x == 5 é verdadeiro, subtrai 3. Resultado: s = XYW e x = 2."
  },
  "44": {
    "answer": "x = 5; s = “PAAB”.",
    "reason": "ajustar(n) devolve n - 2 se n > 4; caso contrário, n + 1. O laço começa com x=2 e i=1. i=1: ajustar(3)=4, par, acrescenta A. i=2: ajustar(6)=4, par, acrescenta A. i=3: ajustar(7)=5, ímpar, acrescenta B. O texto começou em P, então termina PAAB; x termina em 5."
  },
  "45": {
    "answer": "s = “XYW”; x = 2.",
    "reason": "x começa em 3 e s em X. A primeira condição é verdadeira: x passa a 5 e s recebe Y. A segunda condição x < 5 é falsa, acrescentando W. A condição x == 5 é verdadeira e subtrai 3, deixando x = 2. O texto final é XYW."
  }
};

document.querySelectorAll('[data-problem-card]').forEach(card=>{
  const number=Number(card.dataset.problemCard);
  const level=number<=15?'easy':number<=30?'medium':'hard';
  card.dataset.level=level;
  card.addEventListener('click',()=>{
    const number=Number(card.dataset.problemCard);
    const item=problemSolutions[String(number)];
    const image=document.getElementById('problemPreviewImage');
    image.src=`assets/cartas_problemas/problema_${String(number).padStart(2,'0')}.webp`;
    image.alt=`Carta de problema ${String(number)}`;
    document.getElementById('problemPreviewTag').textContent='RESOLUÇÃO COMENTADA · '+(number<=15?'FÁCIL':number<=30?'MÉDIO':'DIFÍCIL');
    document.getElementById('problemPreviewTitle').textContent=`Problema ${String(number).padStart(2,'0')}`;
    document.getElementById('problemPreviewAnswer').textContent=item.answer;
    document.getElementById('problemPreviewReason').textContent=item.reason;
    document.querySelectorAll('[data-problem-card]').forEach(el=>{
      el.classList.toggle('selected',el===card);
      el.classList.remove('selected-easy','selected-medium','selected-hard');
    });
    card.classList.add('selected-'+level);
    document.getElementById('problemCardPreview').classList.add('has-selection');
    document.getElementById('problemCardPreview').scrollIntoView({behavior:'smooth',block:'nearest'});
  });
});
document.querySelector('[data-problem-card="1"]')?.classList.add('selected');



// Movimento de entrada por seção: cada bloco aparece com ritmo próprio ao entrar na tela.
(() => {
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const groups=[
    ['.section-heading','up'],
    ['.purpose-lead','left'],
    ['.problem-design-description','up'],
    ['.problem-level-section','up'],
    ['.problem-card-preview','scale'],
    ['.developer-card','up'],
    ['.command-card','up'],
    ['.rule-card','right']
  ];
  groups.forEach(([selector,motion])=>{
    document.querySelectorAll(selector).forEach((el,index)=>{
      if(el.hasAttribute('data-reveal')) return;
      el.setAttribute('data-reveal',motion);
      el.style.transitionDelay=`${Math.min(index%4,3)*75}ms`;
    });
  });
  const targets=document.querySelectorAll('[data-reveal]');
  if(reduce || !('IntersectionObserver' in window)){
    targets.forEach(el=>el.classList.add('is-visible'));
    return;
  }
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  targets.forEach(el=>observer.observe(el));
})();

// Parallax discreto nos halos de fundo, sem interferir na rolagem do mouse.
(() => {
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ambient=[...document.querySelectorAll('.ambient')];
  if(!ambient.length) return;
  let ticking=false;
  window.addEventListener('scroll',()=>{
    if(ticking) return;
    ticking=true;
    requestAnimationFrame(()=>{
      const y=window.scrollY;
      ambient.forEach((el,i)=>{
        const factor=i===0?.035:-.022;
        el.style.translate=`0 ${Math.round(y*factor)}px`;
      });
      ticking=false;
    });
  },{passive:true});
})();


// Progresso da leitura: acompanha toda a página sem interferir no scroll nativo.
(() => {
  const bar=document.querySelector('#readingProgress span');
  if(!bar) return;
  let scheduled=false;
  const update=()=>{
    const root=document.documentElement;
    const max=root.scrollHeight-window.innerHeight;
    const ratio=max>0?Math.min(1,Math.max(0,window.scrollY/max)):0;
    bar.style.transform=`scaleX(${ratio})`;
    scheduled=false;
  };
  const requestUpdate=()=>{
    if(scheduled) return;
    scheduled=true;
    requestAnimationFrame(update);
  };
  window.addEventListener('scroll',requestUpdate,{passive:true});
  window.addEventListener('resize',requestUpdate,{passive:true});
  update();
})();

// Destaca no menu a seção que está mais presente na área de leitura.
(() => {
  const links=[...document.querySelectorAll('.desktop-nav a[href^="#"],.mobile-nav a[href^="#"]')];
  const sections=links.map(link=>document.querySelector(link.getAttribute('href'))).filter(Boolean);
  if(!('IntersectionObserver' in window) || !sections.length) return;
  const observer=new IntersectionObserver(entries=>{
    const visible=entries.filter(entry=>entry.isIntersecting)
      .sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
    if(!visible) return;
    links.forEach(link=>{
      const active=link.getAttribute('href')==='#'+visible.target.id;
      link.classList.toggle('is-current',active);
      if(active) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  },{rootMargin:'-22% 0px -58% 0px',threshold:[0,.15,.35,.6]});
  sections.forEach(section=>observer.observe(section));
})();
