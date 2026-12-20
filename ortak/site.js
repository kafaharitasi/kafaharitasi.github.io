(function(){
  var L={"Haritalarla Türkiye": "/etkilesimli-haritalar", "Harita Defteri": "/bolumler", "İller": "/sehirler", "Oyunlar": null, "Kupür Defteri": "/kupur-defteri", "Videolar": "/videolar", "Hakkında": "/hakkinda", "Biz kimiz": "/hakkinda", "İletişim": "/iletisim", "Gizlilik ve çerezler": "/cerez-politikasi", "Ana sayfa": "/", "Bülten": null, "Düzeltmeler": null, "bize yazın": "/iletisim"};
  function bagla(){
    document.querySelectorAll('a[href="#"],a[href=""]').forEach(function(a){
      var k=a.textContent.trim().replace(/\s+/g,' ');
      if(a.classList.contains('logo')){a.href='/';return;}
      if(a.classList.contains('abone')){a.href='https://www.youtube.com/@KafaHaritasi?sub_confirmation=1';a.target='_blank';a.rel='noopener';return;}
      if(/Oyunlar$/.test(k)) k='Oyunlar';
      if(L[k]===null){var li=a.closest('li');(li||a).remove();return;}
      if(L[k]) a.href=L[k];
    });
  }
  function devami(){
    document.querySelectorAll('a.tumu[href="#"]').forEach(function(a){
      var s=a.closest('section'), h=s&&s.querySelector('h2'), t=h?h.textContent:'';
      a.href=/Harita Defteri/.test(t)?'/bolumler':/Haritalarla/.test(t)?'/etkilesimli-haritalar':/Shorts/.test(t)?'https://www.youtube.com/@KafaHaritasi/shorts':/İl|il/.test(t)?'/sehirler':'/';
    });
  }
  bagla(); devami(); var s=document.getElementById('site'); if(s) new MutationObserver(bagla).observe(s,{childList:true,subtree:true}); if(s) new MutationObserver(devami).observe(s,{childList:true,subtree:true});
})();