import React from 'react';
import { Search, ShoppingCart, Menu, Heart, Check, Truck, LifeBuoy, CreditCard, ArrowRight, User, Phone } from 'lucide-react';

const FurnitureStoreID = () => {
  
  // Helper untuk format Rupiah
  const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(number);
  };

  // Mock Data untuk Produk
    const featuredProducts = [
      { id: 1, name: 'Kursi Santai Minimalis', price: 350000, image: '/kursi1.png', tag: 'Baru', color: 'green' },
      { id: 2, name: 'Sofa Single Premium', price: 1250000, image: '/kursi2.png', tag: 'Promo', color: 'orange' },
      { id: 3, name: 'Kursi Makan Kayu Jati', price: 450000, image: '/kursi3.png', tag: null },
      { id: 4, name: 'Kursi Kerja Ergonomis', price: 850000, image: '/kursi4.png', tag: null },
    ];

    const categories = [
      { id: 1, name: 'Sofa Ruang Tamu', count: '3.584 Produk', image: '/kategori1.png' },
      { id: 2, name: 'Kursi Kayu Klasik', count: '157 Produk', image: '/kategori2.png' },
      { id: 3, name: 'Meja & Kursi Kerja', count: '154 Produk', image: '/kategori3.png' },
    ];

    const allProducts = [
      ...featuredProducts,
      { id: 5, name: 'Bangku Teras Modern', price: 250000, image: '/kursi5.png', tag: 'Baru', color: 'green' },
      { id: 6, name: 'Sofa Bed Lipat', price: 2100000, image: '/kursi6.png', tag: 'Terlaris', color: 'orange' },
      { id: 7, name: 'Kursi Belajar Anak', price: 300000, image: '/kursi7.png', tag: null },
      { id: 8, name: 'Stool Bar Cafe', price: 175000, image: '/kursi8.png', tag: null },
    ];

  return (
    <div className="font-sans text-gray-800 bg-white">
      {/* --- Top Bar --- */}
      <div className="bg-[#272343] text-gray-300 text-xs py-2 px-4 md:px-20 flex justify-between items-center">
        <p>✔ Gratis Ongkir untuk pembelian di atas Rp 500rb</p>
        <div className="flex gap-4">
          <span className="cursor-pointer hover:text-white">ID (Bahasa)</span>
          <span className="cursor-pointer hover:text-white">Bantuan</span>
          <span className="cursor-pointer hover:text-white">FAQ</span>
        </div>
      </div>

      {/* --- Middle Header --- */}
      <div className="bg-[#F0F2F3] py-4 px-4 md:px-20 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-teal-500 p-2 rounded-lg">
             <LifeBuoy className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold text-gray-900">Nyaman.id</span>
        </div>
        
        <div className="hidden md:flex bg-white rounded-md overflow-hidden w-96 border border-gray-200">
          <input type="text" placeholder="Cari furniture impianmu..." className="w-full px-4 py-2 outline-none text-sm" />
          <button className="p-2 hover:bg-gray-100">
            <Search className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-md cursor-pointer hover:shadow-sm border border-gray-200">
          <ShoppingCart className="w-5 h-5" />
          <span className="text-sm font-medium">Keranjang</span>
          <span className="bg-teal-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">2</span>
        </div>
      </div>

      {/* --- Navigation Bar --- */}
      <div className="border-b px-4 md:px-20 py-4 flex justify-between items-center bg-white sticky top-0 z-50">
        <ul className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
          <li className="text-teal-600 cursor-pointer font-bold">Beranda</li>
          <li className="hover:text-teal-600 cursor-pointer">Toko</li>
          <li className="hover:text-teal-600 cursor-pointer">Produk Terbaru</li>
          <li className="hover:text-teal-600 cursor-pointer">Blog</li>
          <li className="hover:text-teal-600 cursor-pointer">Tentang Kami</li>
        </ul>
        <div className="flex gap-2 text-gray-500 text-sm items-center">
          <span>Hubungi:</span>
          <span className="text-gray-900 font-medium flex items-center gap-1"><Phone size={14}/> 0812-3456-7890</span>
        </div>
        <Menu className="md:hidden w-6 h-6 cursor-pointer" />
      </div>

      {/* --- Hero Section --- */}
      <div className="px-4 md:px-20 py-10">
        <div className="bg-[#F0F2F3] rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
           {/* Text Content */}
           <div className="md:w-1/2 z-10">
             <p className="text-sm tracking-widest uppercase mb-4 text-gray-600">Selamat Datang di Nyaman.id</p>
             <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-8 text-gray-900">
               Koleksi Furniture Terbaik untuk Rumah Anda.
             </h1>
             <button className="bg-[#029FAE] hover:bg-teal-700 text-white px-8 py-3 rounded-lg flex items-center gap-2 font-medium transition shadow-lg hover:shadow-xl transform hover:-translate-y-1">
               Belanja Sekarang <ArrowRight size={20} />
             </button>
           </div>
           
           {/* Image Placeholder */}
           <div className="md:w-1/2 mt-10 md:mt-0 relative flex justify-center">
              <div className="absolute top-0 right-10 bg-white text-[#F05C52] font-bold rounded-full w-24 h-24 flex flex-col items-center justify-center shadow-lg z-20 animate-bounce-slow">
                  <span className="text-2xl">50%</span>
                  <span className="text-xs text-gray-400 font-normal">Diskon</span>
              </div>
              <img src="/kursiutama.png" alt="Hero Chair" className="object-contain z-10 drop-shadow-2xl" />
              <div className="absolute bg-[#E1E3E5] rounded-full w-96 h-96 -z-0 opacity-50 blur-3xl"></div>
           </div>
        </div>
      </div>

      {/* --- Feature Badges --- */}
      <div className="px-4 md:px-20 py-8">
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex flex-wrap justify-between gap-6">
          <FeatureItem icon={<Check className="w-8 h-8 text-[#029FAE]" />} title="Kualitas Terjamin" subtitle="Produk asli & bergaransi" />
          <FeatureItem icon={<Truck className="w-8 h-8 text-[#029FAE]" />} title="Gratis Ongkir" subtitle="Ke seluruh Jabodetabek" />
          <FeatureItem icon={<LifeBuoy className="w-8 h-8 text-[#029FAE]" />} title="Layanan 24/7" subtitle="Siap membantu Anda" />
          <FeatureItem icon={<CreditCard className="w-8 h-8 text-[#029FAE]" />} title="Pembayaran Aman" subtitle="Transfer Bank & E-Wallet" />
        </div>
      </div>

      {/* --- Partner Logos (Indonesian Context) --- */}
      <div className="px-4 md:px-20 py-6 flex flex-wrap justify-center md:justify-between items-center opacity-40 grayscale gap-8 select-none">
        {/* Placeholder Text for Local Partners */}
        {['Bank BCA', 'Bank Mandiri', 'GoPay', 'JNE Express', 'Tokopedia', 'Shopee'].map((logo, idx) => (
             <h3 key={idx} className="text-xl font-bold hover:opacity-100 hover:grayscale-0 transition cursor-default">{logo}</h3>
        ))}
      </div>

      {/* --- Featured Products --- */}
      <section className="px-4 md:px-20 py-10">
        <div className="flex justify-between items-center mb-8">
           <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-teal-500 pl-4">Produk Unggulan</h2>
           <div className="cursor-pointer bg-gray-900 text-white rounded-full p-2 hover:bg-teal-600 transition">
              <ArrowRight size={20} />
           </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
             <ProductCard key={product.id} product={product} formatter={formatRupiah} />
          ))}
        </div>
      </section>

      {/* --- Top Categories --- */}
      <section className="px-4 md:px-20 py-10 bg-gray-50">
        <div className="flex justify-between items-center mb-8">
           <h2 className="text-2xl font-bold text-gray-900">Kategori Populer</h2>
           <div className="flex gap-2">
              <div className="w-2 h-2 rounded-full bg-gray-300 cursor-pointer hover:bg-teal-600"></div>
              <div className="w-2 h-2 rounded-full bg-teal-600 cursor-pointer"></div>
              <div className="w-2 h-2 rounded-full bg-gray-300 cursor-pointer hover:bg-teal-600"></div>
           </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           {categories.map((cat) => (
             <div key={cat.id} className="relative rounded-lg overflow-hidden group cursor-pointer h-80 shadow-md">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition duration-500 group-hover:scale-110" />
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                   <h3 className="text-xl font-bold mb-1">{cat.name}</h3>
                   <p className="text-gray-200 text-sm opacity-80 group-hover:opacity-100">{cat.count}</p>
                </div>
             </div>
           ))}
        </div>
      </section>

      {/* --- Our Products (Grid) --- */}
      <section className="px-4 md:px-20 py-16">
         <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Semua Produk</h2>
            <p className="text-gray-500">Pilihan terbaik untuk melengkapi keindahan rumah Anda.</p>
            <div className="flex justify-center gap-8 mt-6 text-sm text-gray-500 font-medium">
               <span className="text-teal-600 border-b-2 border-teal-500 pb-1 cursor-pointer font-bold">SEMUA</span>
               <span className="hover:text-teal-600 cursor-pointer transition">TERBARU</span>
               <span className="hover:text-teal-600 cursor-pointer transition">SEDANG TREN</span>
               <span className="hover:text-teal-600 cursor-pointer transition">PALING LARIS</span>
            </div>
         </div>
         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {allProducts.map((product, idx) => (
                <ProductCard key={`${product.id}-${idx}`} product={product} formatter={formatRupiah} />
            ))}
         </div>
         <div className="flex justify-center">
            <button className="border-2 border-gray-200 text-gray-600 px-8 py-3 rounded-md hover:border-teal-600 hover:text-teal-600 transition font-medium">
                Lihat Lebih Banyak
            </button>
         </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-white border-t pt-16 pb-8 px-4 md:px-20">
         <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div>
               <div className="flex items-center gap-2 mb-6">
                  <LifeBuoy className="text-teal-500 w-8 h-8" />
                  <span className="text-2xl font-bold text-gray-900">Nyaman.id</span>
               </div>
               <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                  Menyediakan furniture berkualitas tinggi dengan desain modern dan minimalis untuk kenyamanan rumah Anda.
               </p>
            </div>

            {/* Category */}
            <div>
               <h4 className="text-gray-500 font-bold uppercase tracking-wider mb-4 text-sm">Kategori</h4>
               <ul className="space-y-3 text-sm text-gray-600">
                  <li className="hover:text-teal-600 hover:translate-x-1 transition cursor-pointer">Sofa Minimalis</li>
                  <li className="hover:text-teal-600 hover:translate-x-1 transition cursor-pointer">Kursi Kerja</li>
                  <li className="hover:text-teal-600 hover:translate-x-1 transition cursor-pointer">Meja Makan</li>
                  <li className="text-teal-600 font-medium cursor-pointer">Set Kamar Tidur</li>
                  <li className="hover:text-teal-600 hover:translate-x-1 transition cursor-pointer">Outdoor Furniture</li>
               </ul>
            </div>

            {/* Support */}
            <div>
               <h4 className="text-gray-500 font-bold uppercase tracking-wider mb-4 text-sm">Bantuan</h4>
               <ul className="space-y-3 text-sm text-gray-600">
                  <li className="hover:text-teal-600 cursor-pointer">Cara Pemesanan</li>
                  <li className="hover:text-teal-600 cursor-pointer">Informasi Pengiriman</li>
                  <li className="hover:text-teal-600 cursor-pointer">Kebijakan Pengembalian</li>
                  <li className="hover:text-teal-600 cursor-pointer">Hubungi Kami</li>
               </ul>
            </div>

            {/* Newsletter */}
            <div>
               <h4 className="text-gray-500 font-bold uppercase tracking-wider mb-4 text-sm">Berlangganan</h4>
               <p className="text-gray-400 text-xs mb-4">Dapatkan info promo menarik dan produk terbaru langsung ke email Anda.</p>
               <div className="flex gap-2 mb-4">
                  <input type="email" placeholder="Email Anda..." className="border rounded-md px-3 py-2 text-sm w-full outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500" />
                  <button className="bg-[#029FAE] text-white px-4 py-2 rounded-md text-sm hover:bg-teal-700 transition">Daftar</button>
               </div>
            </div>
         </div>

         <div className="border-t py-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
            <p>© 2026 - Pahrin Hadi Fikri - All rights reserved.</p>
            <div className="flex gap-4 opacity-70 mt-4 md:mt-0 items-center">
               <span className="font-bold text-xs border p-1 rounded">BCA</span>
               <span className="font-bold text-xs border p-1 rounded">MANDIRI</span>
               <span className="font-bold text-xs border p-1 rounded">GOPAY</span>
               <span className="font-bold text-xs border p-1 rounded">VISA</span>
            </div>
         </div>
      </footer>
    </div>
  );
};

// --- Helper Components ---

const FeatureItem = ({ icon, title, subtitle }) => (
  <div className="flex items-center gap-4 group cursor-default">
     <div className="flex-shrink-0 transition transform group-hover:scale-110">{icon}</div>
     <div>
        <h4 className="font-bold text-gray-900 uppercase text-sm">{title}</h4>
        <p className="text-gray-500 text-xs">{subtitle}</p>
     </div>
  </div>
);

const ProductCard = ({ product, formatter }) => (
  <div className="group relative bg-white rounded-lg p-2 hover:shadow-xl transition duration-300 border border-transparent hover:border-gray-100">
     <div className="relative rounded-lg overflow-hidden mb-3 aspect-square bg-gray-100">
        {product.tag && (
           <span className={`absolute top-3 left-3 text-[10px] font-bold text-white px-2 py-1 rounded shadow-sm z-10 ${product.color === 'green' ? 'bg-green-500' : 'bg-orange-500'}`}>
              {product.tag}
           </span>
        )}
        <img src={product.image} alt={product.name} className="object-cover w-full h-full transition duration-500 group-hover:scale-110" />
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition duration-300 translate-y-2 group-hover:translate-y-0">
             <Heart className="bg-white p-1.5 rounded-full w-8 h-8 text-gray-600 hover:text-red-500 hover:bg-red-50 cursor-pointer shadow-md transition" />
        </div>
     </div>
     <div className="flex justify-between items-end px-1 pb-2">
        <div>
           <h3 className="text-gray-700 text-sm font-medium hover:text-teal-600 cursor-pointer line-clamp-1 mb-1">{product.name}</h3>
           <span className="font-bold text-gray-900 text-base">{formatter(product.price)}</span>
        </div>
        <div className="bg-gray-100 p-2 rounded-lg text-gray-600 hover:bg-[#029FAE] hover:text-white transition cursor-pointer shadow-sm">
           <ShoppingCart size={18} />
        </div>
     </div>
  </div>
);

export default FurnitureStoreID;