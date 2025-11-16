import { motion } from 'framer-motion';
import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Create WhatsApp message
    const message = `مرحباً، أنا ${formData.name}%0A%0Aالبريد الإلكتروني: ${formData.email}%0Aالهاتف: ${formData.phone}%0A%0Aالموضوع: ${formData.subject}%0A%0Aالرسالة: ${formData.message}`;
    window.open(`https://wa.me/971507578119?text=${message}`, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      title: 'الهاتف',
      titleEn: 'Phone',
      value: '+971 50 757 8119',
      link: 'tel:+971507578119',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: 'العنوان',
      titleEn: 'Address',
      value: 'عجمان، الجرف 2، الإمارات العربية المتحدة',
      link: 'https://maps.google.com/?q=Ajman+Jurf+2+UAE',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'ساعات العمل',
      titleEn: 'Working Hours',
      value: 'السبت - الخميس: 8 صباحاً - 6 مساءً',
      link: null,
    },
  ];

  const subjects = [
    'استفسار عن المنتجات',
    'طلب عرض سعر',
    'شراء بالجملة',
    'الشحن والتوصيل',
    'دعم فني',
    'أخرى',
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-copper-100 via-metal-50 to-copper-50" />
        <motion.div
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-copper-400 rounded-full filter blur-3xl opacity-20"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 30, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 15, repeat: Infinity }}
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
                تواصل معنا
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold font-arabic mb-6">
              <span className="text-metal-800">نحن هنا </span>
              <span className="bg-gradient-to-r from-copper-600 to-copper-500 bg-clip-text text-transparent">
                لمساعدتك
              </span>
            </h1>

            <p className="text-xl text-metal-600 font-arabic leading-relaxed">
              لا تتردد في التواصل معنا، فريقنا جاهز للإجابة على جميع استفساراتكم
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <motion.a
                  href={info.link || '#'}
                  target={info.link ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className={`block glass-strong rounded-2xl p-8 h-full shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-copper-400 ${
                    !info.link ? 'cursor-default' : ''
                  }`}
                >
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-copper-400 to-copper-600 flex items-center justify-center text-white mb-4">
                    {info.icon}
                  </div>
                  <h3 className="text-xl font-bold font-arabic text-metal-800 mb-1">
                    {info.title}
                  </h3>
                  <p className="text-sm text-copper-600 font-display mb-3">
                    {info.titleEn}
                  </p>
                  <p className="text-metal-600 font-arabic leading-relaxed">
                    {info.value}
                  </p>
                </motion.a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="glass-strong rounded-3xl p-8 shadow-2xl">
                <h2 className="text-3xl font-bold font-arabic text-metal-800 mb-2">
                  أرسل لنا رسالة
                </h2>
                <p className="text-copper-600 font-display mb-6">Send us a message</p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-metal-700 font-arabic font-semibold mb-2">
                      الاسم الكامل *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl glass border-2 border-transparent focus:border-copper-400 focus:outline-none transition-all duration-300 font-arabic"
                      placeholder="أدخل اسمك الكامل"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-metal-700 font-arabic font-semibold mb-2">
                        البريد الإلكتروني *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl glass border-2 border-transparent focus:border-copper-400 focus:outline-none transition-all duration-300 font-arabic"
                        placeholder="email@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-metal-700 font-arabic font-semibold mb-2">
                        رقم الهاتف *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl glass border-2 border-transparent focus:border-copper-400 focus:outline-none transition-all duration-300 font-arabic"
                        placeholder="+971 50 000 0000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-metal-700 font-arabic font-semibold mb-2">
                      موضوع الرسالة *
                    </label>
                    <select
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl glass border-2 border-transparent focus:border-copper-400 focus:outline-none transition-all duration-300 font-arabic"
                    >
                      <option value="">اختر الموضوع</option>
                      {subjects.map((subject) => (
                        <option key={subject} value={subject}>
                          {subject}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-metal-700 font-arabic font-semibold mb-2">
                      الرسالة *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl glass border-2 border-transparent focus:border-copper-400 focus:outline-none transition-all duration-300 font-arabic resize-none"
                      placeholder="اكتب رسالتك هنا..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-8 py-4 rounded-full bg-gradient-to-r from-copper-500 to-copper-600 text-white font-arabic font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
                  >
                    إرسال عبر واتساب
                  </motion.button>

                  <p className="text-sm text-metal-500 font-arabic text-center">
                    * جميع الحقول مطلوبة
                  </p>
                </form>
              </div>
            </motion.div>

            {/* Map & Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              {/* Map */}
              <div className="glass-strong rounded-3xl overflow-hidden shadow-2xl h-96">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57739.97693576447!2d55.41767544863281!3d25.406858200000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f598a7843b7e7%3A0x2d4b1b4b0b4b1b4b!2sAl%20Jurf%20Industrial%202%2C%20Ajman%2C%20UAE!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Sabeka Copper Location"
                />
              </div>

              {/* Quick Contact */}
              <div className="glass-strong rounded-3xl p-8 shadow-2xl">
                <h3 className="text-2xl font-bold font-arabic text-metal-800 mb-6">
                  تواصل سريع
                </h3>

                <div className="space-y-4">
                  <motion.a
                    href="https://wa.me/971507578119"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05, x: 10 }}
                    className="flex items-center space-x-4 space-x-reverse p-4 rounded-xl glass hover:bg-gradient-to-r hover:from-green-50 hover:to-green-100 transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <div className="font-bold font-arabic text-metal-800">واتساب</div>
                      <div className="text-sm text-metal-600 font-display">+971 50 757 8119</div>
                    </div>
                    <svg className="w-5 h-5 text-copper-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.a>

                  <motion.a
                    href="tel:+971507578119"
                    whileHover={{ scale: 1.05, x: 10 }}
                    className="flex items-center space-x-4 space-x-reverse p-4 rounded-xl glass hover:bg-gradient-to-r hover:from-copper-50 hover:to-copper-100 transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-copper-400 to-copper-600 flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <div className="font-bold font-arabic text-metal-800">اتصال هاتفي</div>
                      <div className="text-sm text-metal-600 font-display">+971 50 757 8119</div>
                    </div>
                    <svg className="w-5 h-5 text-copper-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-metal-50 to-copper-50">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-arabic text-metal-800 mb-4">
              الأسئلة <span className="text-copper-600">الشائعة</span>
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                q: 'ما هي معايير الجودة لديكم؟',
                a: 'نلتزم بأعلى معايير الجودة العالمية ونحمل شهادات ISO 9001 و ISO 14001. جميع منتجاتنا تخضع لفحوصات صارمة لضمان نقاء 99.9% على الأقل.',
              },
              {
                q: 'هل تقدمون خدمة التوصيل؟',
                a: 'نعم، نوفر خدمة توصيل سريعة وآمنة لجميع أنحاء الإمارات والدول المجاورة. يمكننا أيضاً ترتيب شحن دولي للطلبات الكبيرة.',
              },
              {
                q: 'ما هي طرق الدفع المتاحة؟',
                a: 'نقبل الدفع النقدي، التحويل البنكي، والشيكات. للعملاء الدائمين، نوفر نظام دفع آجل بشروط مرنة.',
              },
              {
                q: 'هل يمكن طلب كميات مخصصة؟',
                a: 'بالتأكيد! نستقبل طلبات الكميات الكبيرة والصغيرة. تواصل معنا لمناقشة احتياجاتك الخاصة والحصول على عرض سعر مخصص.',
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-strong rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <h3 className="text-lg font-bold font-arabic text-metal-800 mb-3 flex items-start">
                  <span className="text-copper-600 ml-3 flex-shrink-0">س:</span>
                  <span>{faq.q}</span>
                </h3>
                <p className="text-metal-600 font-arabic leading-relaxed pr-8">
                  {faq.a}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
