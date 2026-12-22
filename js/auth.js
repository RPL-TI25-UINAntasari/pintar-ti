/* ============ AUTENTIKASI ============
   Satu-satunya tempat yang perlu diganti saat tersambung ke server sungguhan.
   Sekarang: akun dicocokkan dengan daftar akun di js/roles/admin.js (tanpa server).
   Sandi: semua akun memakai satu sandi tetap (KATA_SANDI di bawah). Ini hanya untuk demo,
   karena sandi terlihat di kode browser. Pemeriksaan sungguhan harus dilakukan di server.
   Ganti isi PTI.auth.login dengan fetch('/api/login', ...) yang mengembalikan {ok, role, name}. */
(function(){
'use strict';
var KEY = 'pintar-ti-session';
var KATA_SANDI = 'pintarti';   // sandi awal semua akun
var PWKEY = 'pintar-ti-sandi';   // localStorage: sandi yang sudah diganti, per email (hanya demo, teks biasa)
var sandiAkun = (function(){ try { return JSON.parse(localStorage.getItem(PWKEY) || '{}') || {}; } catch(e){ return {}; } })();
function cur(email){ return sandiAkun[String(email||'').toLowerCase()] || KATA_SANDI; }
var ROLE_KEY = {Kajur:'kajur', Sekjur:'sekjur', Dosen:'dosen', Laboran:'laboran', Admin:'admin', Mahasiswa:'mahasiswa'};
var store = {
  get: function(){ try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch(e){ return null; } },
  set: function(v){ try { sessionStorage.setItem(KEY, JSON.stringify(v)); } catch(e){} },
  clear: function(){ try { sessionStorage.removeItem(KEY); } catch(e){} }
};
PTI.auth = {
  /* Ubah kata sandi (Profil). awal(): sandi awal hanya diisi otomatis untuk penggantian pertama. */
  cek: function(email, pw){ return pw === cur(email); },
  awal: function(email){ return cur(email) === KATA_SANDI ? KATA_SANDI : ''; },
  ganti: function(email, pw){ sandiAkun[String(email||'').toLowerCase()] = pw; try { localStorage.setItem(PWKEY, JSON.stringify(sandiAkun)); } catch(e){} },
  /* Mengembalikan {ok:true, key} atau {ok:false, field:'em'|'pw', msg} */
  login: function(email, password){
    var acc = (PTI.accounts || []).filter(function(a){ return a.e.toLowerCase() === email.toLowerCase(); })[0];
    if (!acc) return {ok:false, field:'em', msg:'Akun tidak ditemukan. Hubungi Admin jurusan.'};
    if (!acc.a) return {ok:false, field:'em', msg:'Akun ini nonaktif. Hubungi Admin jurusan.'};
    if (password !== cur(acc.e)) return {ok:false, field:'pw', msg:'Sandi salah.'};
    var key = ROLE_KEY[acc.r];
    if (!key) return {ok:false, field:'em', msg:'Tampilan untuk peran '+acc.r+' belum tersedia.'};
    PTI.user = {key:key, email:acc.e, name:acc.n, kelas:acc.k || ''};
    store.set(PTI.user);
    return {ok:true, key:key};
  },
  restore: function(){ PTI.user = store.get(); },
  save: function(){ if (PTI.user) store.set(PTI.user); },
  logout: function(){ PTI.user = null; store.clear(); }
};
})();
