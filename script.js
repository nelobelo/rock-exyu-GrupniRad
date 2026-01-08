/* // Dimenzije slike (približno, možeš kasnije prilagoditi)
const imageWidth = 2000;
const imageHeight = 3000;

// Leaflet koristi "simple CRS" za slike
const map = L.map('map', {
  crs: L.CRS.Simple,
  minZoom: -2,
  maxZoom: 2
});

// Granice slike
const bounds = [[0, 0], [imageHeight, imageWidth]];
map.setMaxBounds(bounds);
map.options.maxBoundsViscosity = 1.0;
const map = L.map('map', {
    crs: L.CRS.Simple,
    minZoom: -1,
    maxZoom: 2,
    zoomControl: true
    
  });
  

// Učitavanje slike kao karte
L.imageOverlay('karta.jpg', bounds).addTo(map);
map.fitBounds(bounds);

// ---------------------------
// GRADOVI / BENDOVI
// Koordinate su "ručno pogođene"
// ---------------------------

const gradovi = [
  {
    ime: "Zagreb",
    coords: [1200, 900],
    bendovi: "Azra, Haustor, Film",
    opis: "Novi val i kritika društvene apatije."
  },
  {
    ime: "Beograd",
    coords: [1400, 1300],
    bendovi: "EKV, Električni orgazam, Idoli",
    opis: "Urbanizam, identitet i politička nesigurnost."
  },
  {
    ime: "Ljubljana",
    coords: [900, 600],
    bendovi: "Pankrti",
    opis: "Punk kao otvoreni otpor sistemu."
  },
  {
    ime: "Sarajevo",
    coords: [1300, 1000],
    bendovi: "Bijelo dugme, Zabranjeno pušenje",
    opis: "Ironija, humor i socijalna kritika."
  },
  {
    ime: "Skoplje",
    coords: [1800, 1500],
    bendovi: "Leb i sol",
    opis: "Spajanje etna i rocka."
  }
];

// Marker stil
const rockIcon = L.divIcon({
  className: 'rock-marker',
  html: '✖',
  iconSize: [20, 20]
});

// Dodavanje markera
gradovi.forEach(grad => {
  L.marker(grad.coords, { icon: rockIcon })
    .addTo(map)
    .bindPopup(`
      <h3>${grad.ime}</h3>
      <strong>Bendovi:</strong> ${grad.bendovi}<br>
      <p>${grad.opis}</p>
    `);
});
 */
// =======================
// DIMENZIJE SLIKE
// (prilagodi ako znaš točne)
// =======================
const imageWidth = 2500;
const imageHeight = 2500;

// =======================
// INICIJALIZACIJA MAPE
// =======================
const map = L.map('map', {
  crs: L.CRS.Simple,
  minZoom: -1,
  maxZoom: 2,
  zoomControl: true,
  dragging: true,
  scrollWheelZoom: true
});
map.on('click', function (e) {
    alert(`Y: ${e.latlng.lat}, X: ${e.latlng.lng}`);
  });

// =======================
// GRANICE SLIKE
// =======================
const bounds = [
  [0, 0],
  [imageHeight, imageWidth]
];

// =======================
// SLIKA KAO MAPA
// =======================
L.imageOverlay('karta.jpg', bounds).addTo(map);

// =======================
// CENTRIRANJE (BEZ fitBounds)
// =======================
map.setView(
  [imageHeight / 2, imageWidth / 2],
  0
);
// Učitavanje slike kao karte
L.imageOverlay('karta.jpg', bounds).addTo(map);
map.fitBounds(bounds);

// ---------------------------
// GRADOVI / BENDOVI
// Koordinate su "ručno pogođene"
// ---------------------------

const gradovi = [
    {
      ime: "Zagreb",
      coords: [ 1728.7906996264742,  726],
      content: `
          <h3>Zagreb</h3>
      <p><strong>Bendovi:</strong><br> Azra,<br> Haustor,<br> Film, <br> Prljavo Kazalište,<br>  Darko Rundek,<br>  Novi Fosili<br></p>
      <p>
        Zagreb je središte novovalne scene u kojoj rock postaje oblik društvene kritike.
        Tekstovi pjesama izražavaju nezadovoljstvo birokracijom, urbanom svakodnevicom
        i gubitkom individualnih sloboda u kasnom socijalizmu.
      </p>
      `
    },
    {
      ime: "Beograd",
      coords: [1498.6401141562092,  1632],
      content: `
        <h3>Beograd</h3>
        <p><strong>Bendovi:</strong><p>EKV,<br> Električni orgazam,<br> Idoli</p>
        <p>
        Beogradska rock scena tematizira egzistencijalnu nesigurnost, urbanu otuđenost
         i krizu identiteta. Glazba djeluje kao refleksija političkih i društvenih
       napetosti koje obilježavaju 1980-e godine.
       </p>
      `
    },
    {
        ime: "Split",
        coords: [ 1110.453519116968,  834],
        content: `
          <h3>Split</h3>
          <p><strong>Bendovi:</strong><p>Oliver Dragojević,<br> Gibonni,<br> Dino Dvornik,<br> Đavoli</p>
          <p>
        Split donosi specifičan mediteranski pristup rock glazbi, često obilježen
        ironijom i lokalnim identitetom. Rock scena reflektira društvene kontradikcije
        između periferije i centra te izražava otpor kroz svakodnevne teme i humor.
</p>
        `
      },
      {
        ime: "Sarajevo",
        coords: [  1242.5255382549208,  1224],
        content: `
          <h3>Sarajevo</h3>
          <p><strong>Bendovi:</strong><p>Zabranjeno Pušenje,<br> Plavi orkestar,<br> Bijelo Dugme<br> Zdravko Čolić,<br> Letu Štuke</p>
          <p>
        Sarajevska scena koristi humor, satiru i ironiju kao odgovor na društvene
        i političke probleme. Rock glazba postaje sredstvo komentiranja stvarnosti
        i očuvanja kritičkog pogleda na sustav.
        </p>

        `
      },
  ];
// Marker stil
const rockIcon = L.divIcon({
  className: 'rock-marker',
  html: '★',
  iconSize: [20, 20],
  iconAnchor: [10, 10] 
});


// Dodavanje markera
gradovi.forEach(grad => {
  L.marker(grad.coords, { icon: rockIcon })
    .addTo(map)
    .bindPopup(grad.content);
});
map.on('click', function (e) {
    console.log('Kliknuto na:', e.latlng);
  });
  
  const legend = L.control({ position: 'bottomright' });

  legend.onAdd = function () {
    const div = L.DomUtil.create('div', 'legend');
    div.innerHTML = '<span>★</span> Gradovi rock otpora';
    return div;
  };
  
  legend.addTo(map);