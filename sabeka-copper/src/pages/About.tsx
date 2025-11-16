import { motion } from 'framer-motion';

const About = () => {
  const properties = [
    {
      title: 'التوصيل الكهربائي',
      titleEn: 'Electrical Conductivity',
      description: 'النحاس من أفضل الموصلات الكهربائية بعد الفضة',
      value: '100%',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      title: 'التوصيل الحراري',
      titleEn: 'Thermal Conductivity',
      description: 'قدرة عالية على نقل الحرارة بكفاءة',
      value: '401 W/mK',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
        </svg>
      ),
    },
    {
      title: 'المرونة',
      titleEn: 'Malleability',
      description: 'سهل التشكيل والطرق دون كسر',
      value: '99%',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      ),
    },
    {
      title: 'مقاومة التآكل',
      titleEn: 'Corrosion Resistance',
      description: 'يقاوم الصدأ والتآكل الكيميائي',
      value: 'عالي',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
  ];

  const applications = [
    {
      title: 'الأسلاك الكهربائية',
      titleEn: 'Electrical Wiring',
      description: 'يستخدم 50% من النحاس في صناعة الأسلاك والكابلات الكهربائية',
      image: 'https://images.unsplash.com/photo-1473186578172-c141e6798cf4?w=800&q=80',
    },
    {
      title: 'السباكة والتدفئة',
      titleEn: 'Plumbing & Heating',
      description: 'أنابيب النحاس مثالية لأنظمة المياه والتكييف',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80',
    },
    {
      title: 'البناء والعمارة',
      titleEn: 'Construction',
      description: 'يستخدم في الأسقف والواجهات والعناصر الزخرفية',
      image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80',
    },
    {
      title: 'الصناعات الإلكترونية',
      titleEn: 'Electronics',
      description: 'مكون أساسي في الدوائر الإلكترونية واللوحات المطبوعة',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    },
  ];

  const timeline = [
    { year: '7000 ق.م', event: 'أول اكتشاف واستخدام للنحاس' },
    { year: '3500 ق.م', event: 'بداية العصر البرونزي بخلط النحاس مع القصدير' },
    { year: '1831', event: 'اكتشاف مبدأ التوصيل الكهربائي للنحاس' },
    { year: '2024', event: 'النحاس عنصر أساسي في التكنولوجيا الحديثة' },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-copper-50 via-metal-50 to-copper-100" />
        <motion.div
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-copper-400 rounded-full filter blur-3xl opacity-20"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity }}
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
                اكتشف عالم النحاس
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold font-arabic mb-6">
              <span className="text-metal-800">معدن </span>
              <span className="bg-gradient-to-r from-copper-600 to-copper-500 bg-clip-text text-transparent">
                النحاس
              </span>
            </h1>

            <p className="text-xl text-metal-600 font-arabic leading-relaxed">
              النحاس هو أحد أقدم المعادن التي عرفها الإنسان، ويتميز بخصائص فريدة جعلته عنصراً أساسياً في الحضارة الإنسانية منذ آلاف السنين
            </p>
          </motion.div>
        </div>
      </section>

      {/* Properties Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-arabic text-metal-800 mb-4">
              خصائص <span className="text-copper-600">النحاس</span> الفريدة
            </h2>
            <p className="text-xl text-metal-600 font-arabic max-w-3xl mx-auto">
              يتميز النحاس بمجموعة استثنائية من الخصائص الفيزيائية والكيميائية
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {properties.map((property, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <motion.div
                  whileHover={{ scale: 1.05, y: -10 }}
                  className="glass-strong rounded-2xl p-6 h-full shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-copper-400"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-copper-400 to-copper-600 flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300">
                    {property.icon}
                  </div>
                  <h3 className="text-xl font-bold font-arabic text-metal-800 mb-1">
                    {property.title}
                  </h3>
                  <p className="text-sm text-copper-600 font-display mb-3">
                    {property.titleEn}
                  </p>
                  <div className="text-3xl font-bold text-copper-600 mb-2 font-display">
                    {property.value}
                  </div>
                  <p className="text-sm text-metal-600 font-arabic">
                    {property.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Copper Info Section */}
      <section className="py-20 bg-gradient-to-br from-metal-900 via-copper-900 to-metal-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/3 w-96 h-96 bg-copper-500 rounded-full filter blur-3xl" />
          <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-copper-400 rounded-full filter blur-3xl" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-4xl md:text-5xl font-bold font-arabic mb-6">
                لماذا النحاس معدن <span className="text-copper-400">استثنائي</span>؟
              </h2>

              <div className="space-y-4">
                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="w-8 h-8 rounded-full bg-copper-500 flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-arabic mb-2">قابل لإعادة التدوير 100%</h3>
                    <p className="text-metal-300 font-arabic leading-relaxed">
                      يمكن إعادة تدوير النحاس بشكل لا نهائي دون فقدان خصائصه، مما يجعله خياراً مستداماً للبيئة
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="w-8 h-8 rounded-full bg-copper-500 flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-arabic mb-2">خصائص مضادة للبكتيريا</h3>
                    <p className="text-metal-300 font-arabic leading-relaxed">
                      يقضي النحاس على 99.9% من البكتيريا خلال ساعتين، مما يجعله مثالياً للتطبيقات الصحية
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="w-8 h-8 rounded-full bg-copper-500 flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-arabic mb-2">عمر افتراضي طويل</h3>
                    <p className="text-metal-300 font-arabic leading-relaxed">
                      منتجات النحاس تدوم لعقود طويلة، مما يجعلها استثماراً اقتصادياً ممتازاً
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="glass-strong rounded-3xl p-4 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1610374650620-82045cc14b04?w=800&q=80"
                  alt="Copper Properties"
                  className="rounded-2xl w-full h-auto"
                  loading="lazy"
                />
              </div>

              {/* Decorative elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-8 -right-8 w-24 h-24 border-4 border-copper-400 rounded-full opacity-50"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                className="absolute -bottom-8 -left-8 w-32 h-32 border-4 border-copper-500 rounded-full opacity-30"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-arabic text-metal-800 mb-4">
              استخدامات <span className="text-copper-600">النحاس</span> المتعددة
            </h2>
            <p className="text-xl text-metal-600 font-arabic max-w-3xl mx-auto">
              من الكهرباء إلى البناء، النحاس موجود في كل مكان حولنا
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {applications.map((app, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="glass-strong rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300"
                >
                  <div className="relative h-64 overflow-hidden">
                    <motion.img
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      src={app.image}
                      alt={app.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-metal-900/80 via-metal-900/40 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold font-arabic text-metal-800 mb-2">
                      {app.title}
                    </h3>
                    <p className="text-sm text-copper-600 font-display mb-3">
                      {app.titleEn}
                    </p>
                    <p className="text-metal-600 font-arabic leading-relaxed">
                      {app.description}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-gradient-to-br from-metal-50 to-copper-50">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-arabic text-metal-800 mb-4">
              تاريخ <span className="text-copper-600">النحاس</span> عبر العصور
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-8 pb-12 last:pb-0 border-l-4 border-copper-400"
              >
                <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-copper-500 border-4 border-white shadow-lg" />
                <div className="glass-strong rounded-xl p-6 hover:shadow-xl transition-all duration-300">
                  <div className="text-copper-600 font-bold text-xl mb-2 font-display">
                    {item.year}
                  </div>
                  <div className="text-metal-700 font-arabic text-lg">
                    {item.event}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
