(function(){
  var dataEl=document.getElementById('vd-data');
  if(!dataEl) return;
  var rows=JSON.parse(dataEl.textContent);
  var q=document.getElementById('vd-q');
  var prov=document.getElementById('vd-prov');
  var cat=document.getElementById('vd-cat');
  var per=document.getElementById('vd-year');
  var body=document.getElementById('vd-body');
  var count=document.getElementById('vd-count');
  var showAllBtn=document.getElementById('vd-show-all');
  var initialLimit=15;
  var showAll=false;
  function cellLock(){var s=document.createElement('span');s.className='lock';s.textContent='alleen leden';return s;}
  function buildRow(r){
    var tr=document.createElement('tr');
    if(r.sample) tr.className='sample';
    var td1=document.createElement('td');
    var b=document.createElement('div');b.className='buyer';b.textContent=r.buyer;
    if(r.sample){var f=document.createElement('span');f.className='sampleflag';f.textContent='volledig voorbeeld';b.appendChild(document.createTextNode(' '));b.appendChild(f);}
    td1.appendChild(b);
    if(r.title||r.lot_label){var sm=document.createElement('div');sm.className='small';sm.textContent=(r.lot_label?r.lot_label+(r.title?' · ':''):'')+(r.title||'');td1.appendChild(sm);}
    var td2=document.createElement('td');td2.textContent=r.province;
    var td3=document.createElement('td');td3.textContent=r.cpv_category;
    var td4=document.createElement('td');var qq=document.createElement('span');qq.className='quarter';qq.textContent=r.expiry_quarter;td4.appendChild(qq);
    if(r.expiry_basis_label){var bd=document.createElement('div');bd.className='small';bd.textContent=r.expiry_basis_label;td4.appendChild(bd);}
    if(r.successor_status){var sd=document.createElement('div');var sb=document.createElement('span');sb.className='badge successor';sb.textContent=r.successor_status;if(r.successor_notice_id){sb.setAttribute('data-successor-notice',r.successor_notice_id);}sd.appendChild(sb);td4.appendChild(sd);}
    var td5=document.createElement('td');
    if(r.sample){td5.textContent=r.incumbent||'';}else{td5.appendChild(cellLock());}
    var td6=document.createElement('td');td6.className='num';
    if(r.sample){td6.textContent=r.value_text||'—';}else{td6.appendChild(cellLock());}
    var td7=document.createElement('td');
    if(r.sample&&r.source_url){var a=document.createElement('a');a.href=r.source_url;a.target='_blank';a.rel='noopener';a.textContent='TenderNed ↗';td7.appendChild(a);}
    else{td7.appendChild(cellLock());}
    tr.appendChild(td1);tr.appendChild(td2);tr.appendChild(td3);tr.appendChild(td4);tr.appendChild(td5);tr.appendChild(td6);tr.appendChild(td7);
    return tr;
  }
  function render(){
    var term=(q&&q.value||'').toLowerCase().trim();
    var p=prov?prov.value:'', c=cat?cat.value:'', y=per?per.value:'';
    var out=[],i,r;
    for(i=0;i<rows.length;i++){
      r=rows[i];
      if(p&&r.province!==p) continue;
      if(c&&r.cpv_category!==c) continue;
      if(y&&r.expiry_year!==y) continue;
      if(term&&(r.buyer+' '+r.province+' '+r.cpv_category).toLowerCase().indexOf(term)<0) continue;
      out.push(r);
    }
    if(count) count.textContent=out.length+' contracten';
    var shown=showAll?out:out.slice(0,initialLimit);
    body.innerHTML='';
    shown.forEach(function(row){body.appendChild(buildRow(row));});
    if(!out.length){var e=document.createElement('tr');var d=document.createElement('td');d.colSpan=7;d.textContent='Geen contracten voor deze selectie.';e.appendChild(d);body.appendChild(e);}
    if(showAllBtn){
      if(out.length>initialLimit){
        showAllBtn.hidden=false;
        showAllBtn.textContent=showAll?'Toon eerste '+initialLimit+' contracten':'Toon alle '+out.length+' contracten';
      }else{
        showAllBtn.hidden=true;
      }
    }
  }
  function resetAndRender(){showAll=false;render();}
  if(showAllBtn){
    showAllBtn.addEventListener('click',function(){showAll=!showAll;render();});
  }
  ['vd-q','vd-prov','vd-cat','vd-year'].forEach(function(id){
    var el=document.getElementById(id);
    if(el){el.addEventListener('input',resetAndRender);el.addEventListener('change',resetAndRender);}
  });
  render();
})();
