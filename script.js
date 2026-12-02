"use strict";
(() => {
 const dialog=document.querySelector('#demo-dialog'),content=document.querySelector('#demo-content');let opener;
 document.querySelector('#close-dialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>opener?.focus());
 const demos={temperature:['Suhu Pantai',temperature],dice:['Dadu Digital',dice],counter:['Hitung Langkah',counter]};
 document.querySelectorAll('[data-demo]').forEach(button=>{button.hidden=false;button.addEventListener('click',()=>{opener=button;const demo=demos[button.dataset.demo];document.querySelector('#demo-title').textContent=demo[0];content.replaceChildren();demo[1]();mountVisual(button.dataset.demo);dialog.showModal();});});
 function temperature(){
  content.innerHTML='<p>Konversi satuan suhu. Ini alat hitung, bukan informasi cuaca langsung.</p><form id="temperature-form"><label for="temperature-value">Nilai suhu</label><input id="temperature-value" type="number" step="any" min="-1000000" max="1000000" placeholder="Contoh: 30" required><label for="temperature-direction">Arah konversi</label><select id="temperature-direction"><option value="c-to-f">Celsius → Fahrenheit</option><option value="f-to-c">Fahrenheit → Celsius</option></select><div class="demo-actions"><button class="button" type="submit">Konversikan</button></div></form><output class="result" id="temperature-result" aria-live="polite">Hasil akan muncul di sini.</output>';
  document.querySelector('#temperature-form').addEventListener('submit',event=>{event.preventDefault();const value=document.querySelector('#temperature-value').valueAsNumber,direction=document.querySelector('#temperature-direction').value,result=document.querySelector('#temperature-result');if(!Number.isFinite(value)||Math.abs(value)>1e6){result.textContent='Masukkan angka dari −1.000.000 sampai 1.000.000.';return;}const output=direction==='c-to-f'?value*9/5+32:(value-32)*5/9;result.textContent=new Intl.NumberFormat('id-ID',{maximumFractionDigits:2}).format(output)+(direction==='c-to-f'?' °F':' °C');});
 }
 function dice(){
  content.innerHTML='<p>Tekan tombol untuk mendapatkan angka acak 1–6. Setiap angka bisa muncul kembali.</p><div class="big-value dice-value" id="dice-face" aria-hidden="true">⚀</div><p id="dice-status" class="demo-feedback" role="status">Belum ada lemparan.</p><div class="demo-actions"><button class="button" id="dice-roll" type="button">Lempar sekarang</button><button class="button secondary" id="dice-reset" type="button">Bersihkan</button></div>';
  let count=0;const face=document.querySelector('#dice-face'),status=document.querySelector('#dice-status');
  document.querySelector('#dice-roll').addEventListener('click',()=>{const value=Math.floor(Math.random()*6)+1;count++;face.textContent=['⚀','⚁','⚂','⚃','⚄','⚅'][value-1];status.textContent='Hasil: '+value+' · Lemparan ke-'+count+'.';});
  document.querySelector('#dice-reset').addEventListener('click',()=>{count=0;face.textContent='⚀';status.textContent='Belum ada lemparan.';});
 }
 function counter(){
  content.innerHTML='<p>Penghitung manual untuk latihan tombol. Tidak membaca langkah kaki atau sensor perangkat.</p><div class="big-value" id="counter-value" role="status" aria-label="Jumlah hitungan">0</div><div class="demo-actions"><button class="button secondary" id="counter-minus" type="button" aria-label="Kurangi satu" disabled>− 1</button><button class="button" id="counter-plus" type="button" aria-label="Tambah satu">+ 1</button><button class="button secondary" id="counter-reset" type="button">Kembali ke nol</button></div><p id="counter-status" class="demo-feedback">Hitungan tidak bisa kurang dari nol.</p>';
  let value=0;const minus=document.querySelector('#counter-minus'),plus=document.querySelector('#counter-plus');function update(){document.querySelector('#counter-value').textContent=String(value);minus.disabled=value===0;plus.disabled=value>=9999;document.querySelector('#counter-status').textContent=value>=9999?'Batas 9.999 tercapai. Kurangi atau kembali ke nol.':'Hitungan tidak bisa kurang dari nol.';}
  plus.addEventListener('click',()=>{if(value<9999)value++;update();});minus.addEventListener('click',()=>{value=Math.max(0,value-1);update();});document.querySelector('#counter-reset').addEventListener('click',()=>{value=0;update();});
 }
})();
