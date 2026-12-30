(function(){
  var url = 'https://jvmeyesgatlhryzgrsvp.supabase.co';
  var key = 'sb_publishable_3TmNOEuZSZXpf2l4dHehWw_wHB9uZRJ';
  var page = location.pathname.replace(/^\/|\.html$/g,'') || 'index';
  var ref = document.referrer || '';
  var ua = navigator.userAgent;
  var device = /Mobi|Android/i.test(ua) ? 'mobile' : 'desktop';

  function getBrowser(u) {
    if (/Edg\//i.test(u)) return 'Edge';
    if (/OPR|Opera/i.test(u)) return 'Opera';
    if (/Chrome/i.test(u) && !/Edg/i.test(u)) return 'Chrome';
    if (/Safari/i.test(u) && !/Chrome/i.test(u)) return 'Safari';
    if (/Firefox/i.test(u)) return 'Firefox';
    return 'Outro';
  }

  var navegador = getBrowser(ua);
  var utm = {};
  try {
    var params = new URLSearchParams(location.search);
    ['utm_source','utm_medium','utm_campaign'].forEach(function(k){
      if (params.get(k)) utm[k] = params.get(k);
    });
  } catch(e){}

  function send(loc, ip) {
    var data = { pagina: page, referrer: ref, dispositivo: device, localizacao: loc, ip: ip || '', navegador: navegador };
    if (utm.utm_source) data.utm_source = utm.utm_source;
    if (utm.utm_medium) data.utm_medium = utm.utm_medium;
    if (utm.utm_campaign) data.utm_campaign = utm.utm_campaign;
    fetch(url + '/rest/v1/visitas', {
      method: 'POST',
      headers: {
        'apikey': key,
        'Authorization': 'Bearer ' + key,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify(data)
    }).catch(function(){});
  }

  fetch('https://ipwho.is/?fields=ip,city,region,country&lang=pt-BR')
    .then(function(r){ return r.json(); })
    .then(function(d){
      var parts = [d.city, d.region, d.country].filter(Boolean);
      send(parts.join(', ') || '', d.ip || '');
    })
    .catch(function(){ send('', ''); });
})();
