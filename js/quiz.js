(()=>{'use strict';
 const stages=[
  {key:'conn',label:'Conectividade',first:{id:'conn-start',text:'Sua empresa enfrenta falhas de conexão durante o expediente?'},yes:{id:'conn-yes',text:'Essas falhas afetam várias equipes ou áreas da empresa?'},no:{id:'conn-no',text:'O sinal de Wi-Fi funciona bem em todos os ambientes?'},},
  {key:'security',label:'Cibersegurança',first:{id:'sec-start',text:'Sua empresa usa proteção de rede, como firewall?'},yes:{id:'sec-yes',text:'Os backups e as atualizações de segurança são feitos regularmente?'},no:{id:'sec-no',text:'Existe alguém responsável pelo controle de acessos e segurança dos sistemas?'},},
  {key:'cloud',label:'Cloud',first:{id:'cloud-start',text:'Sua empresa utiliza armazenamento em nuvem?'},yes:{id:'cloud-yes',text:'A equipe consegue acessar arquivos remotamente de forma segura?'},no:{id:'cloud-no',text:'Sua equipe precisa acessar arquivos mesmo fora do escritório?'},},
  {key:'growth',label:'Crescimento',first:{id:'growth-start',text:'A infraestrutura tecnológica acompanha o crescimento da empresa?'},yes:{id:'growth-yes',text:'Sua empresa possui um plano para evoluir sua tecnologia?'},no:{id:'growth-no',text:'Modernizar os sistemas é uma prioridade para os próximos meses?'},}
 ];
 let position=0, finished=false, answers={};
 const el=id=>document.getElementById(id);
 const nav=el('stage-nav');
 function currentQuestion(index=position){const g=stages[Math.floor(index/2)];return index%2===0?g.first:g[answers[g.first.id]===true?'yes':'no'];}
 function isDone(g){return Object.prototype.hasOwnProperty.call(answers,g.first.id);}
 function renderNav(){nav.innerHTML=''; stages.forEach((g,i)=>{
  const btn=document.createElement('button');btn.type='button';btn.className='area-link';btn.textContent=g.label;
  const current=!finished&&Math.floor(position/2)===i;
  const done=isDone(g)&&((i<Math.floor(position/2))||finished);
  if(done)btn.classList.add('done');
  if(current)btn.setAttribute('aria-current','step');
  btn.disabled=!(current||done);
  btn.title=btn.disabled?'Conclua a etapa anterior para acessar esta área':'Ir para '+g.label;
  btn.addEventListener('click',()=>{position=i*2;finished=false;render(true)});
  nav.appendChild(btn)
 })}
 function render(focus=false){renderNav();
  el('question-view').hidden=finished;el('result-view').hidden=!finished;
  if(finished){renderResult();if(focus)el('result-heading').focus({preventScroll:true});return}
  const g=stages[Math.floor(position/2)],q=currentQuestion();
  el('stage-label').textContent=`ETAPA ${Math.floor(position/2)+1} DE 4`;
  el('stage-name').textContent=g.label;
  el('question-counter').textContent=`${String(position+1).padStart(2,'0')} / 08`;
  el('question-num').textContent=`PERGUNTA ${String(position+1).padStart(2,'0')}`;
  el('question-text').textContent=q.text;
  el('progress-fill').style.width=`${(position+1)*100/8}%`;
  el('progress').setAttribute('aria-valuenow',String(position+1));
  el('back').disabled=position===0;
  if(focus)el('question-text').focus({preventScroll:true})
 }
 function answer(value){
  const g=stages[Math.floor(position/2)],q=currentQuestion();
  if(position%2===0){delete answers[g.yes.id];delete answers[g.no.id]}
  answers[q.id]=value;
  if(position<7)position++;else finished=true;
  render(true)
 }
 function insight(kind,title,copy){return {kind,title,copy}}
 function getInsights(){
  const out=[];
  const c=answers['conn-start'];
  if(c===true){out.push(insight('attention','Conectividade','As falhas de conexão podem atrapalhar a rotina. Vale entender onde acontecem e por quê.'))}
  else if(answers['conn-no']===false){out.push(insight('attention','Conectividade','O Wi-Fi pode não estar chegando bem a todos os ambientes. Vale conferir a cobertura.'))}
  else{out.push(insight('positive','Conectividade','Pelas suas respostas, a conexão parece atender bem ao dia a dia.'))}
  if(answers['sec-start']===false){out.push(insight('attention','Cibersegurança','Vale revisar como a rede é protegida e quem tem acesso aos sistemas.'))}
  else if(answers['sec-yes']===false){out.push(insight('attention','Cibersegurança','Backups e atualizações frequentes ajudam a manter os sistemas mais protegidos.'))}
  else{out.push(insight('positive','Cibersegurança','Sua empresa já conta com cuidados importantes de proteção e manutenção.'))}
  if(answers['cloud-start']===true && answers['cloud-yes']===true){out.push(insight('positive','Cloud','A equipe já consegue usar a nuvem e acessar arquivos de forma remota e segura.'))}
  else if(answers['cloud-start']===true){out.push(insight('attention','Cloud','Vale conferir se o acesso remoto aos arquivos é prático e seguro para todos.'))}
  else if(answers['cloud-no']===true){out.push(insight('opportunity','Cloud','A nuvem pode facilitar o acesso a arquivos, mesmo fora do escritório.'))}
  else{out.push(insight('opportunity','Cloud','Quando a equipe precisar de mais mobilidade, a nuvem pode ser um próximo passo.'))}
  if(answers['growth-start']===true && answers['growth-yes']===true){out.push(insight('positive','Crescimento','Sua empresa parece estar acompanhando o crescimento com planejamento.'))}
  else if(answers['growth-start']===false){out.push(insight('opportunity','Crescimento','Vale identificar o que precisa mudar para a tecnologia acompanhar o negócio.'))}
  else{out.push(insight('opportunity','Crescimento','Um plano simples de melhorias pode ajudar a preparar os próximos passos.'))}
  return out
 }
 function renderResult(){
  const root=el('result-groups');root.replaceChildren();
  const items=getInsights();
  const headings=[
    ['positive','O que vai bem'],
    ['attention','O que merece atenção'],
    ['opportunity','Próximos passos']
  ];
  for(const [kind,label] of headings){
    const subset=items.filter(item=>item.kind===kind);
    if(subset.length===0) continue;
    const section=document.createElement('section');
    section.className='result-section '+kind;
    const title=document.createElement('h3');title.textContent=label;
    const details=document.createElement('div');details.className='result-items';
    for(const item of subset){
      const row=document.createElement('p');row.className='result-item';
      const topic=document.createElement('strong');topic.textContent=item.title;
      const description=document.createElement('span');description.textContent=item.copy;
      row.append(topic,description);details.append(row);
    }
    section.append(title,details);root.append(section);
  }
 }
 el('answer-yes').addEventListener('click',()=>answer(true));
 el('answer-no').addEventListener('click',()=>answer(false));
 el('back').addEventListener('click',()=>{if(position>0){position--;render(true)}});
 el('reset').addEventListener('click',()=>{position=0;answers={};finished=false;render(true)});
 render();
})();


// Interações do menu superior (sem bibliotecas adicionais).
const menuButton = document.querySelector('.site-menu-toggle');
const menu = document.querySelector('#site-navigation');
if (menuButton && menu) {
  menuButton.addEventListener('click', () => {
    const opened = menu.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(opened));
    menuButton.setAttribute('aria-label', opened ? 'Fechar menu' : 'Abrir menu');
  });
}
