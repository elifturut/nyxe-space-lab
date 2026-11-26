# NYXE LAB — İnteraktif Uzay Bilimleri Simülasyon Platformu

**Geliştirici: Elif Turut** · © 2026 Elif Turut · Tüm hakları saklıdır (bkz. [LICENSE](LICENSE)).

React 18 + Vite + TypeScript (strict) + Tailwind + three.js / react-three-fiber + KaTeX + Vitest.
Arayüz Türkçe ve İngilizce (TR/EN) — dil seçici kenar menüsünde ve komut paletinde.

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # Vitest birim testleri (core-astro)
npm run typecheck
npm run build
```

Kısayollar: **Ctrl/⌘ + K** komut paleti (modüle git, dil, panel, performans paneli, hakkında).

## Yapı

```
src/
  packages/core-astro/    UI'dan bağımsız pozisyonel astronomi çekirdeği (M1–M3)
    time/                 UTC/UT1/TAI/TT/TDB/TCG/TCB/GPS, artık saniyeler, ΔT, JD/MJD, dönemler, takvimler, ERA/GMST/GAST
    frames/               3×3 matrisler, IAU 2006 presesyon, IAU 2000B nütasyon (ERFA tablosu), bias,
                          ekvatoral/ekliptik/galaktik/süpergalaktik/saat açısı/Alt-Az, WGS-84, aberasyon
    refraction/           Bennett, Saemundsson, ERFA refco; Kasten–Young, Pickering, Rozenberg, Hardie hava kütlesi
    ephemeris/            ERFA epv00/plan94/moon98, JPL SPK (DE440) okuyucu, WGCCRE yönelimi, görünür yer zinciri,
                          doğuş/batış, SGP4 uydular (satellite.js)
    wcs/                  FITS WCS: 12 projeksiyon, SIP/TPV, başlık okuma/yazma
    healpix/              HEALPix RING/NESTED, IVOA MOC 2.0
    catalog/              Hipparcos katalog motoru, takımyıldızlar, yıldız görünür yer bağlamı
    platesolve/           kör plaka çözümü (üçgen hash + TAN/SIP), sentetik alan üretici
    data/                 ERFA / IERS / NAIF / CelesTrak / CDS kaynaklarından otomatik üretilmiş tablolar
  packages/core-optics/   optik çekirdeği (M4): malzemeler, ışın izleme, Seidel/Zernike, PSF/MTF/Strehl, ince filmler,
                          atmosfer (r₀, θ₀, τ₀, faz ekranları) ve AO, parametrik teleskop tasarımları
                          (Gregory, Dall–Kirkham, Schmidt, SCT, Maksutov, Wright, TMA…), sıvı/segmentli ayna, koronagraf, etalon
  packages/telescope-lab/ Teleskop Atölyesi çekirdeği (M5): Preston taşlama/şekillendirme, Foucault/Ronchi, kolimasyon,
                          göz mercekleri, ilk ışık raporu; teleskop türleri kataloğu, montajlar (TPOINT, PEC), aksesuarlar (M6)
  packages/imaging/       kamera/sensör modeli (Poisson, okuma, karanlık akım, PRNU, Bayer, EMCCD, binning), sentetik gök
                          sahnesi (Hipparcos + PSF), kalibrasyon, hizalama, istifleme, drizzle, ABE, STF, RL, fotometri, FITS (M7)
  packages/multiwave/     radyo (çanak, faz dizisi, açıklık sentezi + CLEAN, 21 cm, pulsar, radar), IR/mm/CMB, X/gama (Wolter,
                          MURA, Compton, Cherenkov, hava duşu), Güneş (Zeeman, dönme), GW/PTA/nötrino (M8)
  packages/core-physics/  N-cisim (5 entegratör, Barnes–Hut), Kepler/Lambert, kısıtlı üç cisim (DOPRI5), 1PN görelilik,
                          kütleçekim merceği, Lane–Emden/Chandrasekhar/Gamow (M9)
  packages/planning/      gözlem gecesi (alacakaranlıklar, Ay, Krisciunas–Schaefer ay ışığı), sabit cisim Alt-Az, yörünge
                          izleri, otomatik program; Wikidata gözlemevi siteleri (scripts/fetch-sites.mjs) (M10)
  packages/missions/      keşif görevi araçları: BLS, Lomb–Scargle, Cepheid P–L, Hubble uyumu, Thiele–Innes, fark görüntüleme (M10)
  core/                   SI sabitleri, sayısal çözücüler (RK4, Kepler, Planck, CIE renk), yıldız bağıntıları
  components/             NYXE arayüzü: SimulationLayout, ModuleNav, komut paleti, performans paneli
  i18n/                   TR/EN sözlükleri
  modules/<kategori>/<modül>/   index.tsx + theoryData.ts (otomatik kayıt)
tests/unit/               Vitest — ERFA test vektörleri, Meeus, IERS, Hipparcos, JPL Horizons, SGP4 doğrulama değerleri
tests/golden/             altın veri: JPL Horizons, astropy/WCSLIB (WCS), astropy-healpix, astropy/ERFA (yıldızlar)
public/data/              Hipparcos V ≤ 7 yıldız ve Messier/NGC paketleri (scripts/build-catalogs.mjs)
scripts/                  extract-erfa.mjs, extract-pck.mjs, fetch-horizons.mjs, build-catalogs.mjs, build-glass.mjs,
                          golden-wcs-healpix.py, golden-stars.py (astropy ile altın veri)
docs/ROADMAP.md           Master prompt uygulama planı, milestone durumu, risk listesi
```

## Modüller

| # | Kategori | Modül |
|---|----------|-------|
| 1 | Zaman & çerçeveler | Zaman & Koordinat Laboratuvarı (M1) |
| 2 | Gök mekaniği | Gök küresi & koordinat dönüşümleri |
| 3 | Gök mekaniği | Kepler yasaları & Hohmann transferi (RK4) |
| 4 | Gök mekaniği | Tersine hareket & Ay/Venüs evreleri |
| 5 | Gök mekaniği | Güneş Sistemi & Uydular — görünür yer, DE440 yükleme, P/B₀/L₀, librasyon, SGP4 geçişleri (M2) |
| 6 | Gök mekaniği | Planetaryum & Gök Atlası — Hipparcos, IAU sınırları, 12 WCS projeksiyonu, HEALPix/MOC, plaka çözümü (M3) |
| 7 | Gök mekaniği | N-Cisim Laboratuvarı — Euler/RK4/leapfrog/Yoshida/Hermite, sekiz figürü, Pisagor problemi, efemerisle Güneş Sistemi, Barnes–Hut, Toomre çarpışması (M9) |
| 8 | Gök mekaniği | Kısıtlı Üç Cisim & Lagrange — Jacobi, sıfır hız eğrileri, iribaş/at nalı, Routh, Hill, Roche (M9) |
| 9 | Gök mekaniği | Yörünge Tasarımı — Hohmann/iki-elipsli, efemerisle Lambert porkchop, kütleçekim yardımı (M9) |
| 10 | Gök mekaniği | Güneş Sistemi’nde Görelilik — Merkür 43″, ışık sapması, Shapiro, GP-B, GPS (M9) |
| 11 | Gök mekaniği | Gözlem Planlayıcı — Wikidata siteleri, alacakaranlıklar, Ay ışığı (Krisciunas–Schaefer), yükseklik eğrileri, otomatik program (M10) |
| 12 | Gök mekaniği | Gözlem Günlüğü & Rozetler — kayıt, JSON dışa/içe aktarım, Messier/gezegen/takımyıldız rozetleri, Messier maratonu (M10) |
| 13 | Teleskop & Optik | Optik Laboratuvarı — Newton/Cassegrain/RC/akromat, ışın izleme, Seidel/Zernike, PSF/MTF, kaplama, seeing/AO (M4) |
| 14 | Teleskop & Optik | Teleskop Atölyesi — ayna taşlama, Foucault/Ronchi, kolimasyon, göz merceği, ilk ışık; refraktör (M5) |
| 15 | Teleskop & Optik | Teleskop Türleri — 49 tür: kırıcı/yansıtıcı/katadioptrik/uzay/tarihi, sıvı ve segmentli ayna, koronagraf, Hα etalon, interferometri (M6) |
| 16 | Teleskop & Optik | Montajlar & Aksesuarlar — GEM/çatal/alt-az/Dobson, meridyen dönüşü, alan dönmesi, drift hizalama, TPOINT, PEC; Barlow, düzleştirici, filtreler, güneş, çiğ (M6) |
| 17 | Teleskop & Optik | Kamera & Sensör — CMOS/CCD/EMCCD/sCMOS/DSLR gürültü modeli, karanlık akım ve sıcaklık, foton transfer eğrisi, pozlama hesabı (CCD denklemi), Bayer (M7) |
| 18 | Teleskop & Optik | Astrofotoğrafi Hattı — gerçek Hipparcos alanları, bias/dark/flat, hizalama, κσ istif, drizzle, ABE, STF, renk, RL, plaka çözümü, fotometri, EAA, FITS/PNG (M7) |
| 19 | Çok Dalga Boyu | Radyo Astronomisi — çanak/Ruze/Tsys, faz dizisi, açıklık sentezi + CLEAN, VLBI halkası, 21 cm dönme eğrisi, pulsar DM, radar (M8) |
| 20 | Çok Dalga Boyu | Kızılötesi, Milimetre & CMB — ısıl arka plan, skydip, bolometre/heterodin, FTS, CMB dipolü (M8) |
| 21 | Çok Dalga Boyu | X-ışını & Gama — Wolter I, kritik açı, MURA maske, Compton, çift oluşum, Cherenkov/hava duşu (M8) |
| 22 | Çok Dalga Boyu | Güneş Gözlemi — P/B₀/L₀, diferansiyel dönme, H-α/Ca K/manyetogram, Zeeman, güvenlik motoru (M8) |
| 23 | Çok Dalga Boyu | Çok Habercili — GW chirp, kuantum gürültüsü + sıkıştırma, S/N ve ufuk, konumlama, PTA Hellings–Downs, nötrino izi (M8) |
| 24 | Tayf | Kara cisim, Saha–Boltzmann, Rydberg, göreli Doppler |
| 25 | Yıldızlar | HR diyagramı & yıldız evrimi |
| 26 | Yıldızlar | Jeans kararsızlığı — 3000 parçacıklı bulut çöküşü |
| 27 | Yıldızlar | Süpernova çekirdek çöküşü & Sedov–Taylor |
| 28 | Yıldızlar | Yıldız Yapısı & Politroplar — Lane–Emden, Chandrasekhar limiti, Gamow tepesi, Eddington (M9) |
| 29 | Kozmos | Ötegezegen: transit + radyal hız + yaşanabilir bölge |
| 30 | Kozmos | Kara delik: GLSL Schwarzschild ışın izleme |
| 31 | Kozmos | Friedmann kozmolojisi & dönme eğrileri |
| 32 | Kozmos | Kütleçekim Merceklenmesi — nokta/SIS/NFW/çift mercek, Einstein halkası, kostikler, mikromercek (M9) |
| 33 | Eğitim & Görevler | Keşif Görevleri — süpernova (fark görüntüleme), transit (BLS), asteroit (kırpıştırma), çift yıldız, Cepheid, Hubble yasası (M10) |
| 34 | Eğitim & Görevler | Kariyer & Bilgi Yarışması — Galileo’dan JWST’ye çağlar (Wikidata açıklıkları), sınır kadir ve çözme gücü görevleri, gerçek veriden sorular (M10) |

İsteğe bağlı DE440s testi: `de440s.bsp` dosyasını (NAIF generic_kernels/spk/planets) `tests/data/` içine koyun ya da
`DE440S_PATH` ortam değişkeniyle yolunu verin; dosya yoksa bu testler atlanır.

Milestone planı ve durum: [docs/ROADMAP.md](docs/ROADMAP.md).
