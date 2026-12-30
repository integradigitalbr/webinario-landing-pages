(function(){
  var url = 'https://jvmeyesgatlhryzgrsvp.supabase.co';
  var key = 'sb_publishable_3TmNOEuZSZXpf2l4dHehWw_wHB9uZRJ';
  var page = location.pathname.replace(/^\/|\.html$/g,'') || 'index';
  var ref = document.referrer || '';
  var device = /Mobi|Android/i.test(navigator.userAgent) ? 'mobile' : 'desktop';

  function send(loc) {
    fetch(url + '/rest/v1/visitas', {
      method: 'POST',
      headers: {
        'apikey': key,
        'Authorization': 'Bearer ' + key,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify({ pagina: page, referrer: ref, dispositivo: device, localizacao: loc })
    }).catch(function(){});
  }

  fetch('https://ipwho.is/?fields=city,region,country&lang=pt-BR')
    .then(function(r){ return r.json(); })
    .then(function(d){
      var parts = [d.city, d.region, d.country].filter(Boolean);
      send(parts.join(', ') || '');
    })
    .catch(function(){ send(''); });
})();
