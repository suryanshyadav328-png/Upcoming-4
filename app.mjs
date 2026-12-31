import {traceSort,details} from './algorithms.mjs';
const $=id=>document.getElementById(id);
let initial=[], current=[], steps=[], position=0, comparisons=0,writes=0,timer=null;
const random = size=>Array.from({length:size},()=>Math.floor(Math.random()*95)+5);
function stop(){clearInterval(timer);timer=null;$('play').textContent='▶ Play';}
function prepare(values=initial){stop();initial=[...values];current=[...values];steps=traceSort(values,$('algorithm').value).steps;position=comparisons=writes=0;render();}
function render(){const info=details[$('algorithm').value];const last=steps[position-1];const complete=steps.length>0&&position===steps.length;
  $('chart-title').textContent=info.name;$('summary').textContent=info.summary;$('complexity').textContent=info.complexity;$('best-case').textContent=info.best;$('description').textContent=info.description;$('pseudocode').textContent=info.code;
  $('comparisons').textContent=comparisons;$('writes').textContent=writes;$('progress').max=steps.length||1;$('progress').value=position;$('progress-label').textContent=position+' / '+steps.length;$('status').textContent=complete?'Sorted':timer?'Running':position?'Paused':'Ready';$('step').disabled=complete;$('play').disabled=complete;
  $('bars').setAttribute('aria-label','Array: '+current.join(', '));const elements=current.map((value,i)=>{const bar=document.createElement('div');bar.className='bar'+ (complete?' sorted':last?.indices.includes(i)?' '+last.type:'');bar.style.height=Math.max(2,value)+'%';bar.title=String(value);return bar;});$('bars').replaceChildren(...elements);
}
function advance(){if(position>=steps.length){stop();render();return;}const operation=steps[position++];if(operation.type==='compare')comparisons++;else{writes++;current[operation.index]=operation.value;}if(position===steps.length)stop();render();}
function seek(next){stop();position=comparisons=writes=0;current=[...initial];for(const step of steps.slice(0,next)){position++;if(step.type==='compare')comparisons++;else{writes++;current[step.index]=step.value;}}render();}
function play(){if(timer){stop();render();return;}if(position>=steps.length)return;timer=setInterval(advance,Number($('speed').value));$('play').textContent='Ⅱ Pause';render();}
$('play').onclick=play;$('step').onclick=()=>{stop();advance();};$('reset').onclick=()=>prepare();$('randomize').onclick=()=>prepare(random(Number($('size').value)));$('algorithm').onchange=()=>prepare();$('size').oninput=()=>{$('size-value').textContent=$('size').value;prepare(random(Number($('size').value)));};$('speed').oninput=()=>{$('speed-value').textContent=$('speed').value+' ms/step';if(timer){stop();play();}};$('progress').oninput=()=>seek(Number($('progress').value));prepare(random(24));
