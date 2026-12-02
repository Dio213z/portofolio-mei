"use strict";
(() => {
 const dialog=document.querySelector('#demo-dialog'),content=document.querySelector('#demo-content');let opener;
 document.querySelector('#close-dialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>opener?.focus());
 const demos={temperature:['Beach Temperature',temperature],dice:['Digital Dice',dice],counter:['Step Counter',counter]};
 document.querySelectorAll('[data-demo]').forEach(button=>{button.hidden=false;button.addEventListener('click',()=>{opener=button;const demo=demos[button.dataset.demo];document.querySelector('#demo-title').textContent=demo[0];content.replaceChildren();demo[1]();mountVisual(button.dataset.demo);dialog.showModal();});});
 function temperature(){
  content.innerHTML='<p>Convert temperature units with this calculator.</p><form id="temperature-form"><label for="temperature-value">Temperature</label><input id="temperature-value" type="number" step="any" min="-1000000" max="1000000" placeholder="Example: 30" required><label for="temperature-direction">Conversion direction</label><select id="temperature-direction"><option value="c-to-f">Celsius → Fahrenheit</option><option value="f-to-c">Fahrenheit → Celsius</option></select><div class="demo-actions"><button class="button" type="submit">Convert</button></div></form><output class="result" id="temperature-result" aria-live="polite">Your result will appear here.</output>';
  document.querySelector('#temperature-form').addEventListener('submit',event=>{event.preventDefault();const value=document.querySelector('#temperature-value').valueAsNumber,direction=document.querySelector('#temperature-direction').value,result=document.querySelector('#temperature-result');if(!Number.isFinite(value)||Math.abs(value)>1e6){result.textContent='Enter a number from −1,000,000 to 1,000,000.';return;}const output=direction==='c-to-f'?value*9/5+32:(value-32)*5/9;result.textContent=new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format(output)+(direction==='c-to-f'?' °F':' °C');});
 }
 function dice(){
  content.innerHTML='<p>Press the button to roll a number from 1 to 6. Numbers can repeat.</p><div class="big-value dice-value" id="dice-face" aria-hidden="true">⚀</div><p id="dice-status" class="demo-feedback" role="status">No rolls yet.</p><div class="demo-actions"><button class="button" id="dice-roll" type="button">Roll now</button><button class="button secondary" id="dice-reset" type="button">Clear</button></div>';
  let count=0;const face=document.querySelector('#dice-face'),status=document.querySelector('#dice-status');
  document.querySelector('#dice-roll').addEventListener('click',()=>{const value=Math.floor(Math.random()*6)+1;count++;face.textContent=['⚀','⚁','⚂','⚃','⚄','⚅'][value-1];status.textContent='Result: '+value+' · Roll '+count+'.';});
  document.querySelector('#dice-reset').addEventListener('click',()=>{count=0;face.textContent='⚀';status.textContent='No rolls yet.';});
 }
 function counter(){
  content.innerHTML='<p>Practice using buttons with this manual counter. It does not use your device sensors or track physical steps.</p><div class="big-value" id="counter-value" role="status" aria-label="Current count">0</div><div class="demo-actions"><button class="button secondary" id="counter-minus" type="button" aria-label="Subtract one" disabled>− 1</button><button class="button" id="counter-plus" type="button" aria-label="Add one">+ 1</button><button class="button secondary" id="counter-reset" type="button">Reset to zero</button></div><p id="counter-status" class="demo-feedback">The count cannot go below zero.</p>';
  let value=0;const minus=document.querySelector('#counter-minus'),plus=document.querySelector('#counter-plus');function update(){document.querySelector('#counter-value').textContent=String(value);minus.disabled=value===0;plus.disabled=value>=9999;document.querySelector('#counter-status').textContent=value>=9999?'Limit of 9,999 reached. Subtract one or reset to zero.':'The count cannot go below zero.';}
  plus.addEventListener('click',()=>{if(value<9999)value++;update();});minus.addEventListener('click',()=>{value=Math.max(0,value-1);update();});document.querySelector('#counter-reset').addEventListener('click',()=>{value=0;update();});
 }
})();
