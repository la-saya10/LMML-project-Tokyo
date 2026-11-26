const map = L.map('map').setView([35.6812, 139.7671], 13);

L.tileLayer(
  'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  { attribution: '&copy; OpenStreetMap contributors' }
).addTo(map);



const locations = [
  { name: 'Shibuya Scramble Crossing', // 0
    id: 'shibuya-crossing',
    lat: 35.659506823503065,
    lng: 139.70055855214449,
    image: '../assets/img/shibuya_crossing.jpg',
    movie:'Weathering with You',
    history: "Shibuya Crossing was converted into a scramble crossing in 1973 to handle growing pedestrian traffic. The surrounding area has also grown into a popular hub for shopping, youth culture, and fashion.",
    story: "Afternoon: Stepping into the massive crowd of Shibuya, feeling the overwhelming energy of youth culture and city life. Outside Shibuya Station, all traffic stops at once and pedestrians cross in every direction."
  },  
  { name: 'DOCOMO Tower', // 1 2000
    id: 'docomo-tower',
    lat: 35.68455803190809, 
    lng: 139.7030743676526,
    image: '../assets/img/docomo.jpg',
    movie:'Your Name.',
    history: "Construction began in December 1997 and was completed in 2000. Standing 239.85 meters tall, it is one of Tokyo’s tallest buildings and a landmark of Shinjuku."
  },
  { name: 'Busta Shinjuku', // 2  2016
    id: 'busta-shinjuku',
    lat: 35.68868333776064, 
    lng: 139.70073136765302,
    image: '../assets/img/busta.jpg',
    movie:'Suzume',
    history: "Busta Shinjuku opened in 2016 at the south exit of Shinjuku Station. It brought together 19 previously scattered bus terminals into one location, making travel to destinations across Japan more convenient.",
    story: "Morning: The weekday begins at the station. Beside Shinjuku Station, long-distance buses arrive as high-schoolers rush to school through the same crowd."
  },  
  { name: 'Yunika Vision', // 3 2010
    id: 'yunika-vision',
    lat: 35.69398751376701,
    lng: 139.70061736319636,
    image: '../assets/img/yunika.jpg',
    movie:'Your Name.',
    history: "The Yunika Vision was installed in 2010, when the Unica Building was completed. The entire screen can be viewed from the plaza in front of Seibu-Shinjuku Station, across Yasukuni-dori Avenue.", 
    story: "Evening: Meeting friends under the glowing screens as the city lights up. A giant outdoor screen in Shinjuku that shows video and advertising to the street below."
  },  
  { name: 'Kabukicho Arch',  // 4
    id: 'kabuki-arch',
    lat: 35.69541212988438, 
    lng: 139.70080231493728,
    image: '../assets/img/kabuki.jpg',
    movie:'Weathering with You',
    history: "The first Kabukicho Arch was installed around 1956–1957, and its current design dates back to 1969. It was renovated in December 2013, including the addition of LED lighting."
  },
  { name: 'Suga Shrine', // 5
    id: 'suga-shrine',
    lat: 35.68516284592106,
    lng: 139.7233299522509,
    address: '5-6 Sugacho, Shinjuku',
    image: '../assets/img/kaidan.jpg',
    movie:'Your Name.',
    history: "The shrine’s origins date back to 1634. Its history is closely connected with the development of the Yotsuya district and the religious traditions of Edo."
  },  
  { name: 'MUFG Stadium', // 6
    id: 'mufg-stadium',
    lat: 35.677959719769845, 
    lng: 139.71451643378205,
    image: '../assets/img/stadium.jpg',
    movie:'Weathering with You',
    history: "Completed in 2019, MUFG Stadium was built for the Tokyo 2020 Olympic and Paralympic Games. Designed by Kengo Kuma, it features a distinctive wooden structure."
  },  
  { name: 'Meiji Memorial Picture Gallery', // 7
    id: 'meiji-memorial',
    lat: 35.678778982436775, 
    lng: 139.71770722718,
    image: '../assets/img/meiji_jingu.jpg',
    movie:'Your Name.',
    history: "Construction began on October 3, 1919, at the site where Emperor Meiji’s funeral had been held. Although work was interrupted by the Great Kanto Earthquake, the building was completed on October 22, 1926.",
    story: "Late Morning: Taking a quiet walk along the tree-lined avenues before the city gets too loud. At the end of the ginkgo avenue in Jingu Gaien, the gallery offers a calm pause in the weekday."
  }, 
  { name: 'Salon de Thé ROND', // 8 2007
    id: 'rond-cafe',
    lat: 35.66549383753738,
    lng: 139.726374,
    address: '7-22-2 Roppongi, Minato',
    image: '../assets/img/cafe.jpeg',
    movie:'Your Name.',
    history: "Salon de Thé Rond opened in 2007, alongside the National Art Center, Tokyo, which became Japan’s fifth national art museum. Located inside the museum, it offers visitors a place to enjoy tea and desserts.",
    story: "After School: Feeling a little grown-up while enjoying tea and dessert inside the museum. Set inside the National Art Center Tokyo, an easy stop on the way home from school."
  },
  { name: 'Mori Tower', // 9 2003
    id: 'mori-tower',
    lat: 35.660946952407805,
    lng: 139.72917822346997,
    address: '6-10-1 Roppongi, Minato',
    image: '../assets/img/mori_tower.jpg',
    movie:'Your Name.',
    history: "Construction began in 2000 and was completed in 2003. Standing 238 meters tall, Roppongi Hills Mori Tower is a landmark of Tokyo, housing offices, shops, restaurants, and the Mori Art Museum."
  },
  { name: 'Hachikan Shrine', // 10
    id: 'hachikan-shrine',
    lat: 35.66925059880395, 
    lng: 139.76024893405582,
    image: '../assets/img/hachikan.jpg',
    movie:'Weathering with You',
    history: "It was originally established during 1688–1704. It was first located in Akashi District, Harima Province (present-day Akashi City, Hyogo), but was relocated to its current site during the same period."    
  },
  { name: 'Tokyo Station',   // 11
    id: 'tokyo-station',
    lat: 35.68146221847785,
    lng: 139.76702920997994, 
    image: '../assets/img/tokyostation3.jpg',
    movie:'Suzume',
    history: "Tokyo Station was completed in December 1914 and officially opened on December 20, 1914. Construction began in 1908 and took approximately six years.",
    story: "Night: Heading home at the end of the day, with one last train ahead. Tokyo's central terminal, where Shinkansen and commuter lines meet. Trains keep arriving and leaving long after the evening rush."
  },
  { name: 'Ameyoko Shopping Street',  // 12
    id: 'ameyoko-street',
    lat: 35.71025032496917, 
    lng: 139.77457077929006,
    image: '../assets/img/ameyoko.jpg',
    movie:'Weathering with You',
    history: "This shopping street first emerged naturally from a black market around 1945–1946, shortly after the end of World War II. Over time, it gradually developed into the shopping area that can be seen today."
  },
  { name: 'Kaminarimon Gate',  // 13
    id: 'kaminarimon',
    lat: 35.711126817669914,
    lng: 139.79636356300853,
    image: '../assets/img/kaminarimon.jpg',
    movie:'Weathering with You',
    history: "Kaminarimon was originally constructed around 941–942 AD by the military commander Taira no Kinmasa. The present-day gate, however, dates back to its reconstruction in 1960."
  },
  { name: 'Rainbow Bridge',  // 14     1993                        
    id: 'rainbow-bridge',
    lat: 35.63671039553146, 
    lng: 139.76310889686366,
    image: '../assets/img/sample.jpg',
    movie:'Weathering with You',
    history: "Completed in 1993, the Rainbow Bridge connects Shibaura with Odaiba across Tokyo Bay. It carries cars, trains, and pedestrians, and has become one of Tokyo’s most recognizable landmarks." 
  },
];

const markers = [];

// マーカーの作成（古いクリック処理は削除済み）
locations.forEach((loc) => {
  const popupHtml = `
    <div class="lmml-popup">
      <img src="${loc.image}" alt="${loc.name}">
      <h3>${loc.name}</h3>
      <p>Film: ${loc.movie}</p>
      <a class="lmml-popup-btn" href="template.html?id=${loc.id}">see more</a>
    </div>
  `;

  const marker = L.marker([loc.lat, loc.lng])
    .addTo(map)
    .bindPopup(popupHtml, { minWidth: 260, maxWidth: 300 });

  markers.push(marker);
});

// 2. ナラティブ定義
const narratives = {
  history: {
    title: "01. Historical Timeline",
    description: "Explore Tokyo through time, from its historic landmarks and traditional heritage to its modern architecture and contemporary cityscape.",
    order: [13, 5, 10, 11, 7, 12, 4, 0, 14, 1, 9, 8, 3, 2, 6],
  },
  time: {
    title: "02. The City as a Character",
    description: "Step into the world of the films and explore Tokyo through the eyes of a high school student, just like the protagonists of these films.",
    order: [2, 7, 8, 0, 3, 11],
  }
};

let currentType = 'history'; // ★今どのナラティブを選んでいるか記憶する変数
let currentOrder = narratives.history.order;
let currentStep = 0;

const narrativeInfo = document.getElementById('narrative-info');
const narraButtons = document.querySelectorAll('.narrative-btn');
const locationInfo = document.getElementById('location-info');

// 3. ナラティブ切り替え処理
function setNarrative(type) {
  currentType = type; // ★選択されたタイプを保存
  const data = narratives[type];
  currentOrder = data.order;
  currentStep = 0;

  const first = locations[currentOrder[0]];
  const last = locations[currentOrder[currentOrder.length - 1]];

  narrativeInfo.innerHTML = `
    <h3 style="margin-top: 0;">${data.title}</h3>
    <p>${data.description}</p>
    <p style="margin-bottom: 0;"><strong>Start：</strong>${first.name}</p>
    <p style="margin-bottom: 0;"><strong>End：</strong>${last.name}</p>
  `;

  goToStep(0);
}

// 4. ロケ地詳細の表示切り替え処理
function showLocationInfo(loc) {
  // ★ 'time' (narrative2) のときは loc.story を表示（なければ loc.history にフォールバック）
  const descriptionText = (currentType === 'time' && loc.story) ? loc.story : loc.history;

  locationInfo.innerHTML = `
    <h4>📍${loc.name}</h4>
    <p>${descriptionText}</p>
    <p>${loc.text || ''}</p>
  `;
}

// 5. ピンへの移動処理
function goToStep(stepIndex) {
  currentStep = stepIndex;
  const locationIndex = currentOrder[currentStep];
  const loc = locations[locationIndex];

  showLocationInfo(loc);

  map.flyTo([loc.lat, loc.lng], 16);
  map.once('moveend', () => {
    markers[locationIndex].openPopup();
  });
}

// 6. ナラティブ切り替えボタンのイベント
narraButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    narraButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    setNarrative(btn.getAttribute('data-type'));
  });
});

// 7. 「次へ」「前へ」ボタンの制御（これ1つだけに統一）
document.getElementById('next-btn').addEventListener('click', () => {
  if (currentStep < currentOrder.length - 1) {
    goToStep(currentStep + 1);
  }
});

document.getElementById('prev-btn').addEventListener('click', () => {
  if (currentStep > 0) {
    goToStep(currentStep - 1);
  }
});

// 8. 地図上のピンを直接クリックしたときの同期処理
markers.forEach((marker, originalIndex) => {
  marker.on('click', () => {
    const foundStep = currentOrder.indexOf(originalIndex);
    if (foundStep !== -1) {
      currentStep = foundStep;
      showLocationInfo(locations[originalIndex]); // ピン直接クリック時も下の説明文を更新
    }
  });
});

// 初期表示
setNarrative('history');