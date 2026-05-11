import React, { useState } from 'react';

const App = () => {
  const [preferensi, setPreferensi] = useState('');
  const [cfPreferensi, setCfPreferensi] = useState(1.0);
  const [jenisRambut, setJenisRambut] = useState('');
  const [cfJenisRambut, setCfJenisRambut] = useState(1.0);
  const [bentukMuka, setBentukMuka] = useState('');
  const [cfBentukMuka, setCfBentukMuka] = useState(1.0);
  
  const [hasil, setHasil] = useState(null);
  const [showDetail, setShowDetail] = useState(false);

  const cfOptions = [
    { label: 'Sangat Yakin', value: 1.0 },
    { label: 'Yakin', value: 0.8 },
    { label: 'Cukup Yakin', value: 0.6 },
    { label: 'Kurang Yakin', value: 0.4 },
  ];

  const mukaOptions = [
    { id: 'Bulat', img: '/images/bulat.png' },
    { id: 'Kotak', img: '/images/kotak.png' },
    { id: 'Oval', img: '/images/oval.png' },
    { id: 'Hati', img: '/images/hati.png' },
    { id: 'Diamond', img: '/images/diamond.png' },
    { id: 'Panjang', img: '/images/panjang.png' },
  ];

  const hitungRekomendasi = (e) => {
    e.preventDefault();
    if (!preferensi || !jenisRambut || !bentukMuka) {
      alert('Harap isi semua data (Preferensi, Jenis Rambut, dan Bentuk Muka)!');
      return;
    }

    let rekomendasi = '';
    let cfPakar = 0;
    let cfUserPremises = []; 
    let gambarHasil = [];
    
    let ruleText = '';
    let detailPremis = [];

    const premisPref = { nama: `Preferensi (${preferensi})`, nilai: cfPreferensi };
    const premisRambut = { nama: `Rambut (${jenisRambut})`, nilai: cfJenisRambut };
    const premisMuka = { nama: `Muka (${bentukMuka})`, nilai: cfBentukMuka };

    // EVALUASI RULE BASE (Backward Chaining)
    if (preferensi === 'Pendek') {
      if (jenisRambut === 'Lurus') {
        if (bentukMuka === 'Bulat' || bentukMuka === 'Oval') {
          rekomendasi = 'Ivy League / Warrior Cut';
          cfPakar = 0.95;
          cfUserPremises = [cfPreferensi, cfJenisRambut, cfBentukMuka];
          gambarHasil = ['/images/ivy_league.png', '/images/warrior_cut.png']; 
          ruleText = 'Hipotesis 1: Rekomendasi = "Ivy League / Warrior Cut" [TERPENUHI] JIKA Preferensi = Pendek AND Rambut = Lurus AND Muka = Bulat/Oval';
          detailPremis = [premisPref, premisRambut, premisMuka];
        } else if (bentukMuka === 'Kotak') {
          rekomendasi = 'Side Part';
          cfPakar = 0.90;
          cfUserPremises = [cfPreferensi, cfJenisRambut, cfBentukMuka];
          gambarHasil = ['/images/side_part.png']; 
          ruleText = 'Hipotesis 2: Rekomendasi = "Side Part" [TERPENUHI] JIKA Preferensi = Pendek AND Rambut = Lurus AND Muka = Kotak';
          detailPremis = [premisPref, premisRambut, premisMuka];
        } else if (['Hati', 'Diamond', 'Panjang'].includes(bentukMuka)) {
          rekomendasi = 'Buzz cut';
          cfPakar = 0.88;
          cfUserPremises = [cfPreferensi, cfJenisRambut, cfBentukMuka];
          gambarHasil = ['/images/buzz_cut.png']; 
          ruleText = 'Hipotesis 3: Rekomendasi = "Buzz cut" [TERPENUHI] JIKA Preferensi = Pendek AND Rambut = Lurus AND Muka = Hati/Diamond/Panjang';
          detailPremis = [premisPref, premisRambut, premisMuka];
        }
      } else if (jenisRambut === 'Ikal') {
        rekomendasi = 'Quiff';
        cfPakar = 0.84;
        cfUserPremises = [cfPreferensi, cfJenisRambut]; 
        gambarHasil = ['/images/quiff.png']; 
        ruleText = 'Hipotesis 4: Rekomendasi = "Quiff" [TERPENUHI] JIKA Preferensi = Pendek AND Rambut = Ikal';
        detailPremis = [premisPref, premisRambut]; 
      } else if (jenisRambut === 'Keriting') {
        rekomendasi = 'French Crop / Fringe';
        cfPakar = 0.91;
        cfUserPremises = [cfPreferensi, cfJenisRambut];
        gambarHasil = ['/images/french_crop.png', '/images/fringe.png']; 
        ruleText = 'Hipotesis 5: Rekomendasi = "French Crop / Fringe" [TERPENUHI] JIKA Preferensi = Pendek AND Rambut = Keriting';
        detailPremis = [premisPref, premisRambut]; 
      }
    } else if (preferensi === 'Panjang') {
      if (bentukMuka === 'Bulat') {
        if (jenisRambut === 'Lurus') {
          rekomendasi = 'Comma Hair / Wolfcut';
          cfPakar = 0.94;
          cfUserPremises = [cfPreferensi, cfBentukMuka, cfJenisRambut];
          gambarHasil = ['/images/comma_hair.png', '/images/wolf_cut.png']; 
          ruleText = 'Hipotesis 6: Rekomendasi = "Comma Hair / Wolfcut" [TERPENUHI] JIKA Preferensi = Panjang AND Muka = Bulat AND Rambut = Lurus';
          detailPremis = [premisPref, premisMuka, premisRambut];
        } else {
          rekomendasi = 'Wolfcut';
          cfPakar = 0.90;
          cfUserPremises = [cfPreferensi, cfBentukMuka, cfJenisRambut];
          gambarHasil = ['/images/wolf_cut.png']; 
          ruleText = 'Hipotesis 7: Rekomendasi = "Wolfcut" [TERPENUHI] JIKA Preferensi = Panjang AND Muka = Bulat AND Rambut = Ikal/Keriting';
          detailPremis = [premisPref, premisMuka, premisRambut];
        }
      } else if (bentukMuka === 'Kotak') {
        rekomendasi = 'Modcut / Curtain / Wolfcut';
        cfPakar = 0.89;
        cfUserPremises = [cfPreferensi, cfBentukMuka];
        gambarHasil = ['/images/mod_cut.png', '/images/curtain_cut.png', '/images/wolf_cut.png']; 
        ruleText = 'Hipotesis 8: Rekomendasi = "Modcut / Curtain / Wolfcut" [TERPENUHI] JIKA Preferensi = Panjang AND Muka = Kotak';
        detailPremis = [premisPref, premisMuka]; 
      } else if (bentukMuka === 'Oval') {
        rekomendasi = 'Mullet';
        cfPakar = 0.87;
        cfUserPremises = [cfPreferensi, cfBentukMuka];
        gambarHasil = ['/images/mullet.png']; 
        ruleText = 'Hipotesis 9: Rekomendasi = "Mullet" [TERPENUHI] JIKA Preferensi = Panjang AND Muka = Oval';
        detailPremis = [premisPref, premisMuka];
      } else if (bentukMuka === 'Hati') {
        rekomendasi = 'Comma Hair / Leaf Cut';
        cfPakar = 0.90;
        cfUserPremises = [cfPreferensi, cfBentukMuka];
        gambarHasil = ['/images/comma_hair.png', '/images/leaf_cut.png']; 
        ruleText = 'Hipotesis 10: Rekomendasi = "Comma Hair / Leaf Cut" [TERPENUHI] JIKA Preferensi = Panjang AND Muka = Hati';
        detailPremis = [premisPref, premisMuka];
      } else if (bentukMuka === 'Diamond') {
        rekomendasi = 'Wolfcut';
        cfPakar = 0.92;
        cfUserPremises = [cfPreferensi, cfBentukMuka];
        gambarHasil = ['/images/wolf_cut.png']; 
        ruleText = 'Hipotesis 11: Rekomendasi = "Wolfcut" [TERPENUHI] JIKA Preferensi = Panjang AND Muka = Diamond';
        detailPremis = [premisPref, premisMuka];
      } else if (bentukMuka === 'Panjang') {
        rekomendasi = 'Long Trim / Curtain';
        cfPakar = 0.88;
        cfUserPremises = [cfPreferensi, cfBentukMuka];
        gambarHasil = ['/images/long_trim.png', '/images/curtain_cut.png']; 
        ruleText = 'Hipotesis 12: Rekomendasi = "Long Trim / Curtain" [TERPENUHI] JIKA Preferensi = Panjang AND Muka = Panjang';
        detailPremis = [premisPref, premisMuka];
      }
    }

    const cfUserMin = Math.min(...cfUserPremises);
    const cfAkhir = cfUserMin * cfPakar;
    const persentase = (cfAkhir * 100).toFixed(2);
    
    // VARIABEL TRUTH THRESHOLD (0.50)
    const isLolosThreshold = cfAkhir >= 0.50;

    setHasil({
      potongan: rekomendasi,
      persentase: persentase,
      gambar: gambarHasil,
      isLolosThreshold: isLolosThreshold,
      kalkulasi: {
        rulePemicu: ruleText,
        premis: detailPremis,
        cfUserTerkecil: cfUserMin,
        cfPakar: cfPakar,
        cfAkhir: cfAkhir
      }
    });
    
    setShowDetail(false);
  };

  return (
    <div className="min-h-screen py-10 px-5 bg-[#2c1b0e]" style={{ 
      backgroundImage: `radial-gradient(circle at center, #3d2b1f 0%, #1a0f08 100%)`,
      backgroundAttachment: 'fixed'
    }}>
      
      <div className="max-w-4xl mx-auto rounded-2xl p-1 md:p-2 bg-linear-to-br from-amber-600 via-amber-200 to-amber-700 shadow-[0_0_50px_rgba(0,0,0,0.8)]">
        <div className="bg-white rounded-xl overflow-hidden shadow-inner">
          
          <div className="bg-neutral-900 text-center py-12 px-6 relative border-b-4 border-amber-500">
            <h1 className="text-4xl md:text-6xl font-serif font-extrabold text-amber-500 uppercase tracking-tighter drop-shadow-md">
              SISTEM PAKAR
            </h1>
            <h2 className="text-xl md:text-2xl text-white font-light mt-1 tracking-widest uppercase">
              Rekomendasi Gaya Rambut
            </h2>
            <div className="mt-4 flex justify-center items-center gap-3">
               <div className="h-1px w-12 bg-amber-500"></div>
               <p className="text-stone-400 italic font-serif text-sm">Classic Gentleman's Choice</p>
               <div className="h-1px w-12 bg-amber-500"></div>
            </div>
          </div>
          
          <div className="flex h-3 w-full border-b border-stone-200">
            <div className="w-1/3 bg-red-600"></div>
            <div className="w-1/3 bg-white"></div>
            <div className="w-1/3 bg-blue-700"></div>
          </div>

          <div className="p-6 md:p-12 bg-stone-50">
            {!hasil ? (
              <form onSubmit={hitungRekomendasi} className="space-y-12">
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <span className="bg-neutral-900 text-amber-500 w-8 h-8 rounded-full flex items-center justify-center font-bold">1</span>
                    <h2 className="text-2xl font-serif font-bold uppercase tracking-wide text-neutral-800">Analisis Bentuk Wajah</h2>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    {mukaOptions.map((muka) => (
                      <div 
                        key={muka.id} 
                        onClick={() => setBentukMuka(muka.id)}
                        className={`group cursor-pointer border-2 rounded-xl p-3 text-center transition-all duration-500 ${bentukMuka === muka.id ? 'border-red-600 bg-white scale-105 shadow-xl ring-4 ring-red-50' : 'border-stone-300 hover:border-amber-400 bg-stone-100 hover:bg-white'}`}
                      >
                        <img src={muka.img} alt={muka.id} className="w-full h-auto rounded-lg mb-3 object-cover aspect-square grayscale-30% group-hover:grayscale-0 transition-all" />
                        <span className={`text-sm uppercase tracking-widest font-black ${bentukMuka === muka.id ? 'text-red-600' : 'text-stone-500'}`}>{muka.id}</span>
                      </div>
                    ))}
                  </div>
                  {bentukMuka && (
                    <div className="mt-6 flex flex-col md:flex-row items-center md:justify-end gap-4 bg-white p-4 rounded-xl border-2 border-stone-200 border-dashed">
                      <label className="font-bold text-xs uppercase tracking-widest text-stone-400">Tingkat Keyakinan Fisik:</label>
                      <select value={cfBentukMuka} onChange={(e) => setCfBentukMuka(parseFloat(e.target.value))} className="border-2 border-stone-800 rounded-lg p-2 text-sm font-bold bg-white focus:ring-2 ring-amber-500 outline-none">
                        {cfOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                      </select>
                    </div>
                  )}
                </div>

                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <span className="bg-neutral-900 text-amber-500 w-8 h-8 rounded-full flex items-center justify-center font-bold">2</span>
                    <h2 className="text-2xl font-serif font-bold uppercase tracking-wide text-neutral-800">Tekstur & Jenis Rambut</h2>
                  </div>
                  <div className="flex flex-col md:flex-row gap-4">
                    {['Lurus', 'Ikal', 'Keriting'].map(rambut => (
                      <label key={rambut} className="flex-1 cursor-pointer">
                        <div className={`border-2 rounded-xl p-5 text-center transition-all duration-300 uppercase tracking-widest text-sm font-black ${jenisRambut === rambut ? 'border-red-600 bg-white scale-105 shadow-lg text-red-600' : 'border-stone-300 bg-stone-100 hover:bg-white text-stone-400'}`}>
                          <input type="radio" name="rambut" className="hidden" onClick={() => setJenisRambut(rambut)} />
                          {rambut}
                        </div>
                      </label>
                    ))}
                  </div>
                  {jenisRambut && (
                    <div className="mt-6 flex flex-col md:flex-row items-center md:justify-end gap-4 bg-white p-4 rounded-xl border-2 border-stone-200 border-dashed">
                      <label className="font-bold text-xs uppercase tracking-widest text-stone-400">Tingkat Keyakinan Tekstur:</label>
                      <select value={cfJenisRambut} onChange={(e) => setCfJenisRambut(parseFloat(e.target.value))} className="border-2 border-stone-800 rounded-lg p-2 text-sm font-bold bg-white outline-none">
                        {cfOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                      </select>
                    </div>
                  )}
                </div>

                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <span className="bg-neutral-900 text-amber-500 w-8 h-8 rounded-full flex items-center justify-center font-bold">3</span>
                    <h2 className="text-2xl font-serif font-bold uppercase tracking-wide text-neutral-800">Gaya yang Diinginkan</h2>
                  </div>
                  <div className="flex flex-col md:flex-row gap-4">
                    {['Pendek', 'Panjang'].map(pref => (
                      <label key={pref} className="flex-1 cursor-pointer">
                        <div className={`border-2 rounded-xl p-5 text-center transition-all duration-300 uppercase tracking-widest text-sm font-black ${preferensi === pref ? 'border-red-600 bg-white scale-105 shadow-lg text-red-600' : 'border-stone-300 bg-stone-100 hover:bg-white text-stone-400'}`}>
                          <input type="radio" name="pref" className="hidden" onClick={() => setPreferensi(pref)} />
                          {pref}
                        </div>
                      </label>
                    ))}
                  </div>
                  {preferensi && (
                    <div className="mt-6 flex flex-col md:flex-row items-center md:justify-end gap-4 bg-white p-4 rounded-xl border-2 border-stone-200 border-dashed">
                      <label className="font-bold text-xs uppercase tracking-widest text-stone-400">Tingkat Keyakinan Gaya:</label>
                      <select value={cfPreferensi} onChange={(e) => setCfPreferensi(parseFloat(e.target.value))} className="border-2 border-stone-800 rounded-lg p-2 text-sm font-bold bg-white outline-none">
                        {cfOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                      </select>
                    </div>
                  )}
                </div>

                <button type="submit" className="w-full bg-neutral-900 text-amber-500 font-black uppercase tracking-[0.3em] py-6 rounded-xl hover:bg-red-700 hover:text-white transition-all duration-500 text-xl shadow-[0_10px_20px_rgba(0,0,0,0.3)]">
                  Mulai Analisis
                </button>

              </form>
            ) : (
              
              <div className="text-center animate-fade-in-up">
                
                {/* LOGIKA CABANG: LOLOS THRESHOLD vs GAGAL THRESHOLD */}
                {hasil.isLolosThreshold ? (
                  <>
                    <div className="mb-10">
                      <h2 className="text-4xl font-serif font-black text-neutral-900 uppercase tracking-tighter">Rekomendasi Utama</h2>
                      <div className="h-1.5 w-32 bg-amber-500 mx-auto mt-2"></div>
                    </div>
                    
                    <div className="flex flex-wrap justify-center items-center gap-10 mb-12">
                      {hasil.gambar.map((imgUrl, index) => (
                        <div key={index} className="bg-neutral-900 p-3 rounded-lg shadow-[0_20px_40px_rgba(0,0,0,0.4)] border-2 border-amber-500 transform -rotate-1 hover:rotate-0 transition-transform duration-500">
                          <img src={imgUrl} alt="Model" className="w-56 md:w-64 h-auto border border-stone-700" 
                               onError={(e) => { e.target.src = `https://placehold.co/400x500/1c1917/f59e0b?text=BARBER+CHART` }} />
                        </div>
                      ))}
                    </div>

                    <h3 className="text-4xl md:text-6xl font-black text-neutral-900 mb-8 uppercase tracking-tighter leading-none">{hasil.potongan}</h3>
                    
                    <div className="inline-block bg-neutral-900 p-8 rounded-2xl mb-8 border-b-8 border-amber-500 shadow-2xl">
                      <span className="block text-xs text-amber-500 font-black uppercase tracking-[0.4em] mb-2">Confidence Score</span>
                      <span className="text-6xl md:text-7xl font-black text-white leading-none">{hasil.persentase}%</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="mb-8">
                      <h2 className="text-4xl font-serif font-black text-red-700 uppercase tracking-tighter">Konsultasi Inkonklusif</h2>
                      <div className="h-1.5 w-48 bg-red-700 mx-auto mt-4 mb-8"></div>
                      <p className="text-lg text-stone-600 font-medium px-4 md:px-10 leading-relaxed">
                        Mohon maaf, sistem tidak dapat memberikan rekomendasi potongan rambut yang akurat. Tingkat keyakinan data yang Anda berikan berada di bawah ambang batas kebenaran <span className="font-bold text-red-700">(Truth Threshold = 50%)</span>.
                      </p>
                    </div>

                    <div className="inline-block bg-stone-100 p-8 rounded-2xl mb-8 border-b-8 border-red-700 shadow-inner">
                      <span className="block text-xs text-red-700 font-black uppercase tracking-[0.4em] mb-2">Score Terlalu Rendah</span>
                      <span className="text-6xl md:text-7xl font-black text-neutral-800 leading-none">{hasil.persentase}%</span>
                    </div>
                  </>
                )}

                {/* AREA BAWAH (DITAMPILKAN BAIK LOLOS MAUPUN GAGAL THRESHOLD) */}
                <div className="grid grid-cols-1 md:grid-cols-3 bg-white border-2 border-stone-200 rounded-2xl mb-8 shadow-sm divide-y md:divide-y-0 md:divide-x-2 divide-stone-100">
                   <div className="p-6">
                      <span className="text-[10px] font-black text-stone-400 uppercase tracking-widest block mb-2">Bentuk Wajah</span>
                      <span className="text-xl font-serif font-bold text-neutral-800">{bentukMuka}</span>
                   </div>
                   <div className="p-6">
                      <span className="text-[10px] font-black text-stone-400 uppercase tracking-widest block mb-2">Tekstur</span>
                      <span className="text-xl font-serif font-bold text-neutral-800">{jenisRambut}</span>
                   </div>
                   <div className="p-6">
                      <span className="text-[10px] font-black text-stone-400 uppercase tracking-widest block mb-2">Kategori</span>
                      <span className="text-xl font-serif font-bold text-neutral-800">{preferensi}</span>
                   </div>
                </div>

                <button 
                  onClick={() => setShowDetail(!showDetail)}
                  className="mb-8 border-2 border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-amber-500 font-bold uppercase tracking-widest text-xs px-6 py-3 rounded-lg transition-colors mx-auto flex items-center justify-center gap-2"
                >
                  {showDetail ? 'Sembunyikan Algoritma' : 'Lihat Detail Backward Chaining & CF'}
                </button>

                {showDetail && (
                  <div className="bg-stone-900 text-left p-6 md:p-8 rounded-xl border border-stone-700 shadow-inner mb-12 text-stone-300 font-mono text-sm md:text-base animate-fade-in-up">
                    <div className="border-b border-stone-700 pb-4 mb-4">
                      <span className="text-amber-500 font-bold block mb-1">■ Evaluasi Backward Chaining (Pencarian Goal):</span>
                      <span className="text-white font-bold">{hasil.kalkulasi.rulePemicu}</span>
                    </div>

                    <div className="border-b border-stone-700 pb-4 mb-4">
                      <span className="text-amber-500 font-bold block mb-2">■ Pengecekan Fakta Premis (Input Pengguna):</span>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        {hasil.kalkulasi.premis.map((item, idx) => (
                          <li key={idx}>Fakta {item.nama} → CF = <span className="text-white">{item.nilai}</span></li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-b border-stone-700 pb-4 mb-4">
                      <span className="text-amber-500 font-bold block mb-2">■ Evaluasi Fuzzy Logic (Operator AND):</span>
                      <p className="ml-2">
                        Mengambil nilai minimum dari seluruh fakta yang dicocokkan dengan hipotesis:<br/>
                        CF_User = MIN({hasil.kalkulasi.premis.map(p => p.nilai).join(', ')})<br/>
                        CF_User = <span className="text-white font-bold">{hasil.kalkulasi.cfUserTerkecil}</span>
                      </p>
                    </div>

                    <div className="border-b border-stone-700 pb-4 mb-4">
                      <span className="text-amber-500 font-bold block mb-2">■ Perhitungan Certainty Factor Akhir:</span>
                      <p className="ml-2 leading-relaxed">
                        Tingkat Kepercayaan Pakar (CF_Pakar) = <span className="text-white font-bold">{hasil.kalkulasi.cfPakar}</span><br/>
                        CF_Akhir = CF_User × CF_Pakar<br/>
                        CF_Akhir = {hasil.kalkulasi.cfUserTerkecil} × {hasil.kalkulasi.cfPakar}<br/>
                        CF_Akhir = <span className="text-white font-bold">{hasil.kalkulasi.cfAkhir.toFixed(3)}</span><br/><br/>
                        Persentase Kecocokan = {hasil.kalkulasi.cfAkhir.toFixed(3)} × 100% = <span className="text-amber-400 font-bold text-lg">{hasil.persentase}%</span>
                      </p>
                    </div>
                    
                    <div>
                      <span className="text-amber-500 font-bold block mb-2">■ Evaluasi Truth Threshold:</span>
                      <p className="ml-2 leading-relaxed">
                        Syarat Lolos: CF_Akhir &ge; 0.50<br/>
                        Status: {hasil.isLolosThreshold ? <span className="text-green-500 font-bold">LOLOS (Valid)</span> : <span className="text-red-500 font-bold">GAGAL (Inkonklusif)</span>}
                      </p>
                    </div>
                  </div>
                )}

                <button onClick={() => { setHasil(null); setShowDetail(false); }} className="group text-stone-500 hover:text-neutral-900 transition-colors uppercase font-black tracking-widest text-xs flex items-center justify-center gap-2 mx-auto border-2 border-stone-300 rounded-lg px-6 py-4 hover:border-neutral-900">
                   <span className="group-hover:-translate-x-1 transition-transform">←</span> Ulangi Konsultasi
                </button>
              </div>
            )}
          </div>
          
          <div className="bg-stone-100 py-6 text-center border-t border-stone-200">
             <p className="text-[10px] font-black text-stone-400 uppercase tracking-[0.5em]">Sistem Pakar Backward Chaining & CF © 2026</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;