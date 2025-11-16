import { motion } from 'framer-motion';
import { useState } from 'react';

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'جميع المنتجات', nameEn: 'All Products' },
    { id: 'ingots', name: 'السبائك', nameEn: 'Ingots' },
    { id: 'scrap', name: 'الخردة', nameEn: 'Scrap' },
    { id: 'wire', name: 'الأسلاك', nameEn: 'Wire' },
  ];

  const products = [
    {
      id: 1,
      category: 'ingots',
      name: 'سبائك نحاس نقية',
      nameEn: 'Pure Copper Ingots',
      purity: '99.99%',
      weight: '25 كجم',
      description: 'سبائك نحاس عالية النقاء معتمدة دولياً، مثالية للصناعات الإلكترونية والكهربائية',
      image: 'https://images.unsplash.com/photo-1610374650620-82045cc14b04?w=800&q=80',
      features: ['نقاء 99.99%', 'وزن قياسي', 'معتمد دولياً', 'جودة ممتازة'],
      applications: ['الصناعات الإلكترونية', 'الأسلاك الكهربائية', 'السبائك المعدنية'],
    },
    {
      id: 2,
      category: 'ingots',
      name: 'قوالب نحاس متوسطة',
      nameEn: 'Medium Copper Bars',
      purity: '99.9%',
      weight: '10 كجم',
      description: 'قوالب نحاس متوسطة الحجم مناسبة لمختلف التطبيقات الصناعية',
      image: 'https://images.unsplash.com/photo-1610374650620-82045cc14b04?w=800&q=80',
      features: ['نقاء 99.9%', 'سهلة التعامل', 'أسعار تنافسية', 'توفر دائم'],
      applications: ['التصنيع', 'البناء', 'الديكور'],
    },
    {
      id: 3,
      category: 'scrap',
      name: 'خردة نحاس نظيفة',
      nameEn: 'Clean Copper Scrap',
      purity: '95-98%',
      weight: 'حسب الطلب',
      description: 'خردة نحاس نظيفة ومفروزة بعناية، جاهزة لإعادة التدوير والصهر',
      image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&q=80',
      features: ['مفروزة بعناية', 'خالية من الشوائب', 'أسعار مميزة', 'كميات كبيرة'],
      applications: ['إعادة التدوير', 'الصهر', 'التصنيع'],
    },
    {
      id: 4,
      category: 'scrap',
      name: 'خردة أسلاك نحاس',
      nameEn: 'Copper Wire Scrap',
      purity: '92-95%',
      weight: 'حسب الطلب',
      description: 'خردة أسلاك نحاس من مصادر موثوقة، مثالية لإعادة الصهر',
      image: 'https://images.unsplash.com/photo-1473186578172-c141e6798cf4?w=800&q=80',
      features: ['جودة عالية', 'سعر تنافسي', 'توريد منتظم', 'مواصفات واضحة'],
      applications: ['إعادة الصهر', 'التصنيع', 'التصدير'],
    },
    {
      id: 5,
      category: 'wire',
      name: 'أسلاك نحاس كهربائية',
      nameEn: 'Electrical Copper Wire',
      purity: '99.95%',
      weight: 'حسب الطلب',
      description: 'أسلاك نحاس عالية التوصيل للاستخدامات الكهربائية',
      image: 'https://images.unsplash.com/photo-1473186578172-c141e6798cf4?w=800&q=80',
      features: ['توصيل ممتاز', 'مرونة عالية', 'مقاومة للتآكل', 'معايير دولية'],
      applications: ['التوصيلات الكهربائية', 'الكابلات', 'المحولات'],
    },
    {
      id: 6,
      category: 'wire',
      name: 'قضبان نحاس',
      nameEn: 'Copper Rods',
      purity: '99.9%',
      weight: 'مقاسات متعددة',
      description: 'قضبان نحاس بمقاسات مختلفة للاستخدامات الصناعية المتنوعة',
      image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80',
      features: ['مقاسات متنوعة', 'جودة عالية', 'سهولة التشكيل', 'أسعار مناسبة'],
      applications: ['التصنيع', 'البناء', 'الأعمال الفنية'],
    },
  ];

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-copper-100 via-metal-50 to-copper-50" />
        <motion.div
          className="absolute top-1/4 left-1/3 w-96 h-96 bg-copper-400 rounded-full filter blur-3xl opacity-20"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 20, repeat: Infinity }}
        />

        <div className="container mx-auto px-4 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block glass px-6 py-2 rounded-full mb-6"
            >
              <span className="text-copper-600 font-arabic font-semibold">
                منتجاتنا المميزة
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold font-arabic mb-6">
              <span className="text-metal-800">منتجات </span>
              <span className="bg-gradient-to-r from-copper-600 to-copper-500 bg-clip-text text-transparent">
                النحاس
              </span>
            </h1>

            <p className="text-xl text-metal-600 font-arabic leading-relaxed">
              نقدم مجموعة واسعة من منتجات النحاس عالية الجودة لتلبية جميع احتياجاتكم
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 sticky top-20 z-40 bg-gradient-to-b from-white via-white to-transparent backdrop-blur-sm">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <motion.button
                key={category.id}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-arabic font-semibold transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-copper-500 to-copper-600 text-white shadow-xl scale-105'
                    : 'glass-strong text-metal-700 hover:text-copper-600 hover:scale-105'
                }`}
              >
                <span className="block text-sm">{category.name}</span>
                <span className="block text-xs opacity-75">{category.nameEn}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="glass-strong rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <motion.img
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-metal-900/80 via-metal-900/40 to-transparent" />

                    {/* Purity Badge */}
                    <div className="absolute top-4 right-4">
                      <div className="glass-strong px-4 py-2 rounded-full">
                        <span className="text-white font-bold font-display">
                          {product.purity}
                        </span>
                      </div>
                    </div>

                    {/* Weight Badge */}
                    <div className="absolute top-4 left-4">
                      <div className="glass-strong px-4 py-2 rounded-full">
                        <span className="text-white font-arabic text-sm">
                          {product.weight}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-2xl font-bold font-arabic text-metal-800 mb-1">
                      {product.name}
                    </h3>
                    <p className="text-copper-600 font-display mb-3">
                      {product.nameEn}
                    </p>
                    <p className="text-metal-600 font-arabic text-sm leading-relaxed mb-4">
                      {product.description}
                    </p>

                    {/* Features */}
                    <div className="mb-4">
                      <h4 className="font-bold font-arabic text-metal-800 text-sm mb-2">
                        المميزات:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {product.features.slice(0, 3).map((feature, idx) => (
                          <span
                            key={idx}
                            className="text-xs px-3 py-1 bg-copper-50 text-copper-700 rounded-full font-arabic"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Applications */}
                    <div className="mt-auto">
                      <h4 className="font-bold font-arabic text-metal-800 text-sm mb-2">
                        الاستخدامات:
                      </h4>
                      <div className="space-y-1">
                        {product.applications.slice(0, 2).map((app, idx) => (
                          <div key={idx} className="flex items-center space-x-2 space-x-reverse">
                            <div className="w-1.5 h-1.5 rounded-full bg-copper-500" />
                            <span className="text-xs text-metal-600 font-arabic">{app}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTA Button */}
                    <motion.a
                      href="https://wa.me/971507578119"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="mt-6 block w-full text-center px-6 py-3 rounded-full bg-gradient-to-r from-copper-500 to-copper-600 text-white font-arabic font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      استفسر الآن
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filteredProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-2xl font-arabic text-metal-600">
                لا توجد منتجات في هذه الفئة
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-metal-900 via-copper-900 to-metal-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-copper-500 rounded-full filter blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-copper-400 rounded-full filter blur-3xl" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-arabic mb-4">
              لماذا تختار <span className="text-copper-400">منتجاتنا</span>؟
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: 'ضمان الجودة',
                description: 'جميع منتجاتنا معتمدة ومفحوصة',
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: 'توصيل سريع',
                description: 'خدمة توصيل سريعة وموثوقة',
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: 'أسعار منافسة',
                description: 'أفضل قيمة مقابل السعر',
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ),
                title: 'دعم فني',
                description: 'مساعدة متخصصة على مدار الساعة',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-copper-400 to-copper-600 flex items-center justify-center text-white mx-auto mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold font-arabic mb-2">{item.title}</h3>
                <p className="text-metal-300 font-arabic">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-strong rounded-3xl p-12 text-center shadow-2xl"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-arabic text-metal-800 mb-6">
              هل لديك استفسار عن <span className="text-copper-600">منتج معين</span>؟
            </h2>
            <p className="text-xl text-metal-600 font-arabic mb-8 max-w-2xl mx-auto">
              فريقنا جاهز لمساعدتك في اختيار المنتج المناسب لاحتياجاتك
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <motion.a
                href="https://wa.me/971507578119"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-copper-500 to-copper-600 text-white font-arabic font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                تواصل عبر واتساب
              </motion.a>
              <motion.a
                href="tel:+971507578119"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-full border-2 border-copper-500 text-copper-600 font-arabic font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                اتصل بنا
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Products;
