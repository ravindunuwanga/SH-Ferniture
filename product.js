// Product database — matches index.html data-cat values
const PRODUCTS = [
  { id: 1, cat: 'almari', catLabel: 'අල්මාරි / Wardrobe', name: 'පියන් 2 අල්මාරිය', sub: '2 Door Wardrobe', img: 'images/almari1.jpg', imgs: ['images/almari1.jpg','images/almari2.jpg'], normalPrice: 24000, salePrice: 21500, specs: { 'Doors': '2 Doors', 'Material': 'Engineered Wood', 'Color': 'White / Gray', 'Dimensions': 'H:180 W:90 D:50 cm', 'Shelves': '4 Shelves', 'Lock': 'Yes' } },
  { id: 2, cat: 'almari', catLabel: 'අල්මාරි / Wardrobe', name: 'Glass 2Door Cupboard', sub: '2 Door with Glass', img: 'images/almari2.jpg', imgs: ['images/almari2.jpg','images/almari1.jpg'], normalPrice: 32000, salePrice: 26000, specs: { 'Doors': '2 Glass Doors', 'Material': 'Teak Wood', 'Color': 'Brown', 'Dimensions': 'H:190 W:95 D:50 cm', 'Glass': 'Tempered Glass', 'Lock': 'Yes' } },
  { id: 3, cat: 'almari', catLabel: 'අල්මාරි / Wardrobe', name: 'White Dora 3', sub: '3 Door White Wardrobe', img: 'images/almari1.jpg', imgs: ['images/almari1.jpg','images/almari2.jpg'], normalPrice: 29500, salePrice: 28000, specs: { 'Doors': '3 Doors', 'Material': 'Board Wood', 'Color': 'White', 'Dimensions': 'H:185 W:120 D:52 cm', 'Shelves': '5 Shelves', 'Lock': 'Yes' } },
  { id: 4, cat: 'almari', catLabel: 'අල්මාරි / Wardrobe', name: 'පියන් 4 අල්මාරිය', sub: '4 Door Cupboard', img: 'images/almari2.jpg', imgs: ['images/almari2.jpg','images/almari1.jpg'], normalPrice: 66000, salePrice: 59000, specs: { 'Doors': '4 Doors', 'Material': 'Engineered Wood', 'Color': 'Gray / White', 'Dimensions': 'H:200 W:160 D:55 cm', 'Shelves': '8 Shelves', 'Lock': 'Yes' } },
  { id: 5, cat: 'adan', catLabel: 'ඇදන් / Beds', name: 'King Size ඇද', sub: 'King Size Bed Frame', img: 'images/bed1.jpg', imgs: ['images/bed1.jpg','images/bed2.jpg'], normalPrice: 38000, salePrice: 32500, specs: { 'Size': 'King (72"x78")', 'Material': 'Engineered Wood', 'Color': 'Walnut / White', 'Height': '35 cm', 'Headboard': 'Included', 'Weight': '45 kg' } },
  { id: 6, cat: 'adan', catLabel: 'ඇදන් / Beds', name: 'Double ඇද', sub: 'Double Bed with Headboard', img: 'images/bed2.jpg', imgs: ['images/bed2.jpg','images/bed1.jpg'], normalPrice: 28000, salePrice: 23500, specs: { 'Size': 'Double (54"x75")', 'Material': 'Solid Wood', 'Color': 'Brown', 'Height': '32 cm', 'Headboard': 'Included', 'Weight': '38 kg' } },
  { id: 7, cat: 'sofa', catLabel: 'Sofa', name: '3-Seater Sofa Set', sub: 'Modern Design Sofa', img: 'images/sofa1.jpg', imgs: ['images/sofa1.jpg'], normalPrice: 85000, salePrice: 59900, specs: { 'Seating': '3 Seater', 'Material': 'Fabric / Foam', 'Color': 'Gray', 'Legs': 'Solid Wood', 'Warranty': '1 Year', 'Dimensions': 'L:210 D:85 H:85 cm' } },
  { id: 8, cat: 'sofa', catLabel: 'Sofa', name: 'L-Shape Sofa', sub: 'Corner Sofa Set', img: 'images/sofa1.jpg', imgs: ['images/sofa1.jpg'], normalPrice: 110000, salePrice: 89500, specs: { 'Seating': '5-6 Seater', 'Material': 'Premium Fabric', 'Color': 'Dark Gray', 'Legs': 'Metal', 'Warranty': '1 Year', 'Dimensions': 'L:270 D:85 H:85 cm' } },
  { id: 9, cat: 'chair', catLabel: 'Chair', name: 'Office Chair', sub: 'Ergonomic Design', img: 'images/chair1.jpg', imgs: ['images/chair1.jpg'], normalPrice: 12500, salePrice: 9900, specs: { 'Type': 'Office Chair', 'Material': 'Mesh / Foam', 'Color': 'Black', 'Adjustable': 'Height Adjustable', 'Wheels': '5-Star Base', 'Armrest': 'Yes' } },
  { id: 10, cat: 'chair', catLabel: 'Chair', name: 'Dining Chair Set (6)', sub: '6 Chairs Set', img: 'images/chair1.jpg', imgs: ['images/chair1.jpg'], normalPrice: 22000, salePrice: 17500, specs: { 'Count': '6 Chairs', 'Material': 'Wood + Cushion', 'Color': 'Brown', 'Weight Capacity': '120 kg each', 'Cushion': 'Fabric Cushion', 'Warranty': '6 Months' } },
  { id: 11, cat: 'mesa', catLabel: 'මේස / Tables', name: 'කෑම මේසය', sub: 'Dining Table (6 Seats)', img: 'images/table1.jpg', imgs: ['images/table1.jpg'], normalPrice: 35000, salePrice: 27500, specs: { 'Seats': '6 Persons', 'Material': 'Engineered Wood', 'Color': 'Walnut', 'Dimensions': 'L:150 W:80 H:76 cm', 'Finish': 'Matte', 'Chairs': 'Not Included' } },
  { id: 12, cat: 'mesa', catLabel: 'මේස / Tables', name: 'Study Table', sub: 'Computer / Study Desk', img: 'images/table1.jpg', imgs: ['images/table1.jpg'], normalPrice: 14500, salePrice: 11900, specs: { 'Type': 'Study / Computer Desk', 'Material': 'MDF Board', 'Color': 'White', 'Dimensions': 'L:120 W:60 H:75 cm', 'Drawer': '1 Drawer', 'Weight': '18 kg' } },
  { id: 13, cat: 'mattress', catLabel: 'Mattress', name: 'Spring Mattress', sub: 'King Size · 10 inch', img: 'images/mattress1.jpg', imgs: ['images/mattress1.jpg'], normalPrice: 28000, salePrice: 22500, specs: { 'Size': 'King (72"x78")', 'Type': 'Spring Mattress', 'Thickness': '10 Inch', 'Cover': 'Cotton', 'Warranty': '2 Years', 'Weight': '22 kg' } },
  { id: 14, cat: 'mattress', catLabel: 'Mattress', name: 'Foam Mattress', sub: 'Double Size · 8 inch', img: 'images/mattress1.jpg', imgs: ['images/mattress1.jpg'], normalPrice: 18000, salePrice: 14500, specs: { 'Size': 'Double (54"x75")', 'Type': 'High Density Foam', 'Thickness': '8 Inch', 'Cover': 'Quilted Fabric', 'Warranty': '1 Year', 'Weight': '14 kg' } },
  { id: 15, cat: 'dressing', catLabel: 'Dressing Table', name: 'Dressing Table', sub: 'Mirror Dressing Table', img: 'images/dressing1.jpg', imgs: ['images/dressing1.jpg'], normalPrice: 22000, salePrice: 17500, specs: { 'Mirror': 'Large Oval Mirror', 'Material': 'Engineered Wood', 'Color': 'White', 'Drawers': '3 Drawers', 'Dimensions': 'H:150 W:80 D:40 cm', 'Stool': 'Included' } },
  { id: 16, cat: 'tvstand', catLabel: 'TV Stand', name: 'TV Stand', sub: 'Entertainment Unit · 55"', img: 'images/tvstand1.jpg', imgs: ['images/tvstand1.jpg'], normalPrice: 16500, salePrice: 13000, specs: { 'TV Size': 'Up to 65"', 'Material': 'MDF + Metal', 'Color': 'Black / Gray', 'Dimensions': 'L:140 H:50 D:35 cm', 'Shelves': '2 Open Shelves', 'Cable Mgmt': 'Yes' } },
  { id: 17, cat: 'tv', catLabel: 'TV', name: 'Smart TV 43"', sub: 'Android Smart Television', img: 'images/tvstand1.jpg', imgs: ['images/tvstand1.jpg'], normalPrice: 75000, salePrice: 62500, specs: { 'Screen': '43 inch FHD', 'OS': 'Android TV', 'Resolution': '1920x1080', 'HDMI': '3x HDMI', 'USB': '2x USB', 'Warranty': '1 Year' } },
  { id: 18, cat: 'washing', catLabel: 'Washing Machine', name: 'Washing Machine', sub: '7KG Fully Automatic', img: 'images/almari1.jpg', imgs: ['images/almari1.jpg'], normalPrice: 65000, salePrice: 54900, specs: { 'Capacity': '7 KG', 'Type': 'Fully Automatic', 'Color': 'White', 'Programs': '16 Wash Programs', 'Spin Speed': '1200 RPM', 'Warranty': '2 Years' } },
  { id: 19, cat: 'drawer', catLabel: 'Drawer Cupboard', name: 'Drawer Cupboard', sub: '5 Drawer Storage Unit', img: 'images/almari2.jpg', imgs: ['images/almari2.jpg'], normalPrice: 18500, salePrice: 14900, specs: { 'Drawers': '5 Drawers', 'Material': 'Engineered Wood', 'Color': 'White', 'Dimensions': 'H:110 W:50 D:40 cm', 'Lock': 'Key Lock', 'Weight': '20 kg' } },
  { id: 20, cat: 'baby', catLabel: 'Baby Cupboard', name: 'Baby Cupboard', sub: 'ළමා ඇඳුම් අල්මාරිය', img: 'images/almari1.jpg', imgs: ['images/almari1.jpg'], normalPrice: 14000, salePrice: 11500, specs: { 'Doors': '2 Doors', 'Material': 'Safe MDF', 'Color': 'White / Pink', 'Dimensions': 'H:120 W:70 D:40 cm', 'Shelves': '3 Shelves', 'Safety': 'Child Safe Corners' } },
  { id: 21, cat: 'fan', catLabel: 'Stand Fan', name: 'Stand Fan', sub: '16" 5-Speed Stand Fan', img: 'images/chair1.jpg', imgs: ['images/chair1.jpg'], normalPrice: 6500, salePrice: 4990, specs: { 'Size': '16 inch', 'Speeds': '5 Speed Settings', 'Color': 'White', 'Height': 'Adjustable 110-130cm', 'Timer': '8 Hour Timer', 'Warranty': '1 Year' } },
];

function formatPrice(n) {
  return 'LKR ' + n.toLocaleString();
}

function getProductFromURL() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  return PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
}

function loadProduct(prod) {
  // Breadcrumb
  document.getElementById('breadcrumbName').textContent = prod.name;

  // Category tag
  document.getElementById('prodCatTag').textContent = prod.catLabel;

  // Names
  document.getElementById('prodName').textContent = prod.name;
  document.getElementById('prodSub').textContent = prod.sub;

  // Main image
  const mainImg = document.getElementById('mainImg');
  mainImg.src = prod.img;
  mainImg.alt = prod.name;

  // Thumbnails
  const thumbRow = document.getElementById('thumbRow');
  thumbRow.innerHTML = '';
  prod.imgs.forEach((src, i) => {
    const img = document.createElement('img');
    img.src = src; img.alt = prod.name;
    img.className = 'thumb-img' + (i === 0 ? ' active' : '');
    img.addEventListener('click', () => {
      mainImg.src = src;
      thumbRow.querySelectorAll('.thumb-img').forEach(t => t.classList.remove('active'));
      img.classList.add('active');
    });
    thumbRow.appendChild(img);
  });

  // Prices
  const discount = Math.round((1 - prod.salePrice / prod.normalPrice) * 100);
  const saved = prod.normalPrice - prod.salePrice;
  document.getElementById('detailNormalPrice').textContent = 'Normal: ' + formatPrice(prod.normalPrice);
  document.getElementById('detailSalePrice').textContent = formatPrice(prod.salePrice);
  document.getElementById('discountBadge').textContent = discount + '% OFF';
  document.getElementById('savingsRow').innerHTML = '<i class="fas fa-tag"></i> <span>You save ' + formatPrice(saved) + ' !</span>';

  // Specs
  const specsGrid = document.getElementById('specsGrid');
  specsGrid.innerHTML = '';
  Object.entries(prod.specs).forEach(([label, value]) => {
    const div = document.createElement('div');
    div.className = 'spec-item';
    div.innerHTML = '<span class="spec-label">' + label + '</span><span class="spec-value">' + value + '</span>';
    specsGrid.appendChild(div);
  });

  // WhatsApp buttons
  const waMsg = encodeURIComponent('Hi SH Furniture! ' + prod.name + ' ගැන දැනගන්න ඕනෙ. Price: ' + formatPrice(prod.salePrice));
  const waUrl = 'https://wa.me/94781258146?text=' + waMsg;
  document.getElementById('whatsappOrderBtn').href = waUrl;
  document.getElementById('contactBarWa').href = waUrl;

  // Share
  const shareUrl = window.location.href;
  document.getElementById('shareWa').href = 'https://wa.me/?text=' + encodeURIComponent(prod.name + ' - ' + formatPrice(prod.salePrice) + ' | SH Furniture: ' + shareUrl);

  // Page title
  document.title = prod.name + ' | SH Furniture';
}

function loadRelated(prod) {
  const related = PRODUCTS.filter(p => p.cat === prod.cat && p.id !== prod.id).slice(0, 4);
  const grid = document.getElementById('relatedGrid');
  grid.innerHTML = '';

  if (related.length === 0) {
    grid.innerHTML = '<p style="color:#888;font-size:0.85rem">No related products found.</p>';
    return;
  }

  related.forEach(p => {
    const a = document.createElement('a');
    a.href = 'product.html?id=' + p.id;
    a.className = 'rel-card';
    const disc = Math.round((1 - p.salePrice / p.normalPrice) * 100);
    a.innerHTML = `
      <div class="rel-img"><img src="${p.img}" alt="${p.name}" loading="lazy"/></div>
      <div class="rel-info">
        <h4>${p.name}</h4>
        <div class="rel-old">${formatPrice(p.normalPrice)}</div>
        <div class="rel-price">${formatPrice(p.salePrice)} <span style="color:#ff3b30;font-size:0.72rem">${disc}% OFF</span></div>
      </div>`;
    grid.appendChild(a);
  });
}

function copyLink() {
  navigator.clipboard.writeText(window.location.href).then(() => {
    const msg = document.getElementById('copiedMsg');
    msg.style.display = 'inline';
    setTimeout(() => { msg.style.display = 'none'; }, 2000);
  });
}

// Init
const prod = getProductFromURL();
loadProduct(prod);
loadRelated(prod);
