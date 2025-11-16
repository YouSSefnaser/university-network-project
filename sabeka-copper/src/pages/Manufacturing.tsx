import { motion } from 'framer-motion';
import { useState } from 'react';

const Manufacturing = () => {
  const [activeStep, setActiveStep] = useState(0);

  const processSteps = [
    {
      number: '01',
      title: 'جمع الخردة',
      titleEn: 'Scrap Collection',
      description: 'نقوم بجمع وفرز خردة النحاس من مصادر موثوقة، مع التأكد من جودتها ونقائها',
      details: [
        'فحص دقيق للخردة',
        'فصل الشوائب والمواد الغريبة',
        'تصنيف حسب درجة النقاء',
        'وزن وتوثيق الكميات',
      ],
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
    },
    {
      number: '02',
      title: 'التنظيف والتحضير',
      titleEn: 'Cleaning & Preparation',
      description: 'تنظيف شامل للخردة وإزالة جميع الشوائب والطلاءات والملوثات',
      details: [
        'إزالة الطلاءات والدهون',
        'تقطيع القطع الكبيرة',
        'الفحص بالمغناطيس',
        'التحضير للصهر',
      ],
      image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    },
    {
      number: '03',
      title: 'الصهر',
      titleEn: 'Smelting',
      description: 'صهر النحاس في أفران متطورة بدرجة حرارة تصل إلى 1,083 درجة مئوية',
      details: [
        'تسخين الفرن إلى 1,100°C',
        'إضافة مواد التنقية',
        'إزالة الخبث والشوائب',
        'مراقبة الجودة المستمرة',
      ],
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
        </svg>
      ),
    },
    {
      number: '04',
      title: 'الصب',
      titleEn: 'Casting',
      description: 'صب النحاس المنصهر في قوالب محددة للحصول على سبائك بأشكال مختلفة',
      details: [
        'تحضير القوالب',
        'صب النحاس المنصهر',
        'التبريد المتحكم به',
        'إزالة القوالب',
      ],
      image: 'https://images.unsplash.com/photo-1610374650620-82045cc14b04?w=800&q=80',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
    },
    {
      number: '05',
      title: 'التشطيب والفحص',
      titleEn: 'Finishing & Inspection',
      description: 'تشطيب السبائك وفحصها للتأكد من مطابقتها للمواصفات العالمية',
      details: [
        'تنظيف السطح',
        'الفحص البصري',
        'اختبارات النقاء',
        'الختم والتعبئة',
      ],
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&q=80',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
    },
  ];

  const equipment = [
    {
      name: 'أفران الصهر',
      nameEn: 'Smelting Furnaces',
      specs: 'سعة: 5-10 طن | حرارة: 1,200°C',
      description: 'أفران حديثة بتقنية التحكم الحراري الدقيق',
    },
    {
      name: 'خطوط الصب',
      nameEn: 'Casting Lines',
      specs: 'إنتاجية: 100 كجم/دقيقة',
      description: 'خطوط آلية للصب المستمر',
    },
    {
      name: 'معدات الفحص',
      nameEn: 'Testing Equipment',
      specs: 'دقة: 99.99%',
      description: 'أجهزة تحليل طيفية متقدمة',
    },
    {
      name: 'أنظمة التبريد',
      nameEn: 'Cooling Systems',
      specs: 'تبريد متحكم به',
      description: 'أنظمة تبريد حديثة للحفاظ على جودة المنتج',
    },
  ];

  const certifications = [
    {
      name: 'ISO 9001:2015',
      description: 'نظام إدارة الجودة',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
    },
    {
      name: 'ISO 14001',
      description: 'الإدارة البيئية',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      name: 'OHSAS 18001',
      description: 'الصحة والسلامة المهنية',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-metal-900 via-copper-900 to-metal-900" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-copper-500 rounded-full filter blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-copper-400 rounded-full filter blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto text-white"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block glass px-6 py-2 rounded-full mb-6"
            >
              <span className="text-copper-300 font-arabic font-semibold">
                عملية التصنيع
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold font-arabic mb-6">
              <span className="text-white">من </span>
              <span className="bg-gradient-to-r from-copper-300 to-copper-500 bg-clip-text text-transparent">
                الخردة
              </span>
              <span className="text-white"> إلى </span>
              <span className="bg-gradient-to-r from-copper-300 to-copper-500 bg-clip-text text-transparent">
                السبائك
              </span>
            </h1>

            <p className="text-xl text-metal-300 font-arabic leading-relaxed">
              نستخدم أحدث التقنيات والمعدات لتحويل خردة النحاس إلى سبائك نقية بجودة عالمية
            </p>
          </motion.div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-arabic text-metal-800 mb-4">
              مراحل <span className="text-copper-600">التصنيع</span>
            </h2>
            <p className="text-xl text-metal-600 font-arabic max-w-3xl mx-auto">
              عملية متكاملة تضمن أعلى معايير الجودة في كل خطوة
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Steps Navigation */}
            <div className="space-y-4">
              {processSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setActiveStep(index)}
                  className={`cursor-pointer transition-all duration-300 ${
                    activeStep === index ? 'scale-105' : 'hover:scale-102'
                  }`}
                >
                  <div
                    className={`glass-strong rounded-2xl p-6 border-2 transition-all duration-300 ${
                      activeStep === index
                        ? 'border-copper-500 shadow-2xl bg-gradient-to-r from-copper-50 to-white'
                        : 'border-transparent shadow-lg hover:border-copper-300'
                    }`}
                  >
                    <div className="flex items-center space-x-4 space-x-reverse">
                      <div
                        className={`w-16 h-16 rounded-full flex items-center justify-center text-white flex-shrink-0 transition-all duration-300 ${
                          activeStep === index
                            ? 'bg-gradient-to-br from-copper-500 to-copper-600 scale-110'
                            : 'bg-gradient-to-br from-metal-400 to-metal-500'
                        }`}
                      >
                        {step.icon}
                      </div>
                      <div className="flex-1">
                        <div className="text-copper-600 font-bold text-sm mb-1 font-display">
                          {step.number}
                        </div>
                        <h3 className="text-xl font-bold font-arabic text-metal-800 mb-1">
                          {step.title}
                        </h3>
                        <p className="text-sm text-copper-600 font-display">
                          {step.titleEn}
                        </p>
                      </div>
                      <div
                        className={`transform transition-transform duration-300 ${
                          activeStep === index ? 'rotate-90' : ''
                        }`}
                      >
                        <svg
                          className="w-6 h-6 text-copper-500"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Step Details */}
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:sticky lg:top-24"
            >
              <div className="glass-strong rounded-3xl overflow-hidden shadow-2xl">
                <div className="relative h-80">
                  <motion.img
                    initial={{ scale: 1.2 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.6 }}
                    src={processSteps[activeStep].image}
                    alt={processSteps[activeStep].title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-metal-900/80 via-metal-900/40 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="text-white font-bold text-4xl mb-2 font-display">
                      {processSteps[activeStep].number}
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="text-3xl font-bold font-arabic text-metal-800 mb-2">
                    {processSteps[activeStep].title}
                  </h3>
                  <p className="text-copper-600 font-display mb-4">
                    {processSteps[activeStep].titleEn}
                  </p>
                  <p className="text-metal-600 font-arabic leading-relaxed mb-6">
                    {processSteps[activeStep].description}
                  </p>

                  <div className="space-y-3">
                    <h4 className="font-bold font-arabic text-metal-800 mb-3">
                      تفاصيل المرحلة:
                    </h4>
                    {processSteps[activeStep].details.map((detail, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-center space-x-3 space-x-reverse"
                      >
                        <div className="w-2 h-2 rounded-full bg-copper-500 flex-shrink-0" />
                        <span className="text-metal-600 font-arabic">{detail}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Equipment Section */}
      <section className="py-20 bg-gradient-to-br from-metal-50 to-copper-50">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-arabic text-metal-800 mb-4">
              معداتنا <span className="text-copper-600">المتطورة</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {equipment.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="glass-strong rounded-2xl p-6 h-full shadow-xl hover:shadow-2xl transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-copper-400 to-copper-600 flex items-center justify-center text-white mb-4 text-2xl font-bold">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-bold font-arabic text-metal-800 mb-1">
                    {item.name}
                  </h3>
                  <p className="text-sm text-copper-600 font-display mb-3">
                    {item.nameEn}
                  </p>
                  <div className="text-xs text-metal-500 font-display mb-3 px-3 py-1 bg-copper-50 rounded-full inline-block">
                    {item.specs}
                  </div>
                  <p className="text-sm text-metal-600 font-arabic">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-arabic text-metal-800 mb-4">
              <span className="text-copper-600">الشهادات</span> والاعتمادات
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="glass-strong rounded-2xl p-8 text-center shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-copper-400">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-copper-400 to-copper-600 flex items-center justify-center text-white mx-auto mb-4">
                    {cert.icon}
                  </div>
                  <h3 className="text-xl font-bold text-metal-800 mb-2 font-display">
                    {cert.name}
                  </h3>
                  <p className="text-metal-600 font-arabic text-sm">
                    {cert.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Manufacturing;
