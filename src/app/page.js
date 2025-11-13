'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Home() {
  const [activeSection, setActiveSection] = useState(0);

  const menuItems = [
    { label: 'संरक्षक मंडल' },
    { label: 'स्वागत समिति' },
    { label: 'आयोजन समिति' },
    { label: 'प्रबंधन समिति' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.3, ease: 'easeOut' }
    }
  };

  const headerVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.4, ease: 'easeOut' }
    }
  };

  const logoVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.4, ease: 'easeOut' }
    }
  };

  return (
    <main className="min-h-screen bg-linear-to-br from-blue-50 via-white to-blue-50 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 -left-20 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 -right-20 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Header Section */}
      <motion.header
        className="relative text-white py-8 shadow-2xl border-b-4 border-blue-300 overflow-hidden"
        style={{ backgroundColor: '#00284C' }}
        variants={headerVariants}
        initial="hidden"
        animate="visible"
      >

        <div className="absolute inset-0">
          <img 
            src="/admin.webp" 
            alt="Background" 
            className="w-full h-full object-cover opacity-50"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
          <div className="absolute inset-0" style={{ backgroundColor: 'rgba(0, 40, 76, 0.2)' }}></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex items-center justify-center gap-4 md:gap-8">
            {/* Left Logo */}
            <motion.div
              className="shrink-0"
              variants={logoVariants}
              initial="hidden"
              animate="visible"
            >
              <div className="w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 bg-white rounded-full p-2 shadow-xl">
                <img
                  src="https://nitdelhi.ac.in/wp-content/uploads/2025/11/NIT_Logo.jpg"
                  alt="Logo 1"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
            </motion.div>

            <motion.div
              className="flex-1 text-center max-w-3xl"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.h1
                className="text-2xl md:text-4xl lg:text-5xl font-bold mb-2 text-white"
                variants={itemVariants}
              >
                ज्ञान सभा 2026
              </motion.h1>
              <motion.h2
                className="text-xl md:text-3xl lg:text-4xl font-semibold mb-3 text-blue-200"
                variants={itemVariants}
              >
                "भारतीय शिक्षा : समग्र विकास"
              </motion.h2>
              <motion.div
                className="space-y-1 text-sm md:text-lg lg:text-xl"
                variants={itemVariants}
              >
                <p className="font-medium">दिनांक: 24-25 जनवरी 2026</p>
                <p className="font-medium">स्थान: राष्ट्रीय प्रौद्योगिकी संस्थान</p>
                <p className="font-semibold text-blue-200">एनआईटी दिल्ली</p>
              </motion.div>
            </motion.div>

            {/* Right Logo */}
            <motion.div
              className="shrink-0"
              variants={logoVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.2 }}
            >
              <div className="w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 bg-white rounded-full p-2 shadow-xl">
                <img
                  src="https://nitdelhi.ac.in/wp-content/uploads/2025/11/LOGO.jpg"
                  alt="Logo 2"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 relative z-10">
        {/* Accordion Section - Full Width */}
        <motion.div
          className="mb-8"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.3 }}
        >
          <div className="bg-white/95 backdrop-blur-sm shadow-xl rounded-2xl overflow-hidden max-w-4xl mx-auto">
            <div className="space-y-1">
              {menuItems.map((item, index) => (
                <div key={index}>
                  <motion.button
                    className={`w-full px-6 py-4 font-semibold transition-all text-left flex items-center justify-between border-b border-gray-200 ${
                      activeSection === index
                        ? 'bg-blue-50 text-blue-900'
                        : 'bg-white text-gray-700'
                    }`}
                    onClick={() => setActiveSection(activeSection === index ? -1 : index)}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                  >
                    <span className="underline decoration-2">{item.label}</span>
                    <motion.span
                      animate={{ rotate: activeSection === index ? 90 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-xl"
                    >
                      ▸
                    </motion.span>
                  </motion.button>
                  
                  <motion.div
                    initial={false}
                    animate={{
                      height: activeSection === index ? 'auto' : 0,
                      opacity: activeSection === index ? 1 : 0
                    }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    className="overflow-hidden bg-blue-50"
                  >
                    <div className="p-6 space-y-4 text-sm">
                      {index === 0 && (
                        <>
                          <div>
                            <p className="font-semibold text-gray-900">श्री चंद्रकांत बिड़ला जी,</p>
                            <p className="text-gray-700">अध्यक्ष, शारी निकाय, एनआईटी दिल्ली</p>
                          </div>
                          <div className="pt-2">
                            <p className="font-semibold text-gray-900">डॉ. अतुल कोठारी जी</p>
                            <p className="text-gray-700">राष्ट्रीय सचिव, शिक्षा संस्कृति उत्थान न्यास, नई दिल्ली</p>
                          </div>
                        </>
                      )}
                      
                      {index === 1 && (
                        <>
                          <div>
                            <p className="font-semibold text-gray-900">प्रो. मीना पटेल</p>
                            <p className="text-gray-700">प्रोफेसर, मानविकी विभाग</p>
                          </div>
                          <div className="pt-2">
                            <p className="text-gray-700">• श्री रमेश कुमार - सहायक प्रोफेसर</p>
                            <p className="text-gray-700">• सुश्री आरती देसाई - व्याख्याता</p>
                            <p className="text-gray-700">• डॉ. संजय मेहता</p>
                          </div>
                        </>
                      )}
                      
                      {index === 2 && (
                        <>
                          <div>
                            <p className="font-semibold text-gray-900">डॉ. राज वर्मा</p>
                            <p className="text-gray-700">एसोसिएट प्रोफेसर, समन्वयक</p>
                          </div>
                          <div className="pt-2">
                            <p className="text-gray-700">• डॉ. नीलम सक्सेना</p>
                            <p className="text-gray-700">• श्री दीपक शर्मा</p>
                            <p className="text-gray-700">• सुश्री पूजा रावत</p>
                          </div>
                        </>
                      )}
                      
                      {index === 3 && (
                        <>
                          <div>
                            <p className="font-semibold text-gray-900">प्रो. सुरेश पटवर्धन</p>
                            <p className="text-gray-700">प्रधान समन्वयक</p>
                          </div>
                          <div className="pt-2">
                            <p className="text-gray-700">• श्री विनोद कुमार - वित्त अधिकारी</p>
                            <p className="text-gray-700">• सुश्री मंजू देवी - लेखा प्रमुख</p>
                            <p className="text-gray-700">• श्री मोहन लाल</p>
                          </div>
                        </>
                      )}
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="bg-white/95 backdrop-blur-sm shadow-2xl rounded-3xl overflow-hidden"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <div className="p-8 md:p-12">
            {/* Purpose Section */}
            <motion.section
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="mb-16"
            >
              <motion.div
                className="relative mb-8"
                variants={itemVariants}
              >
                <div className="flex items-center justify-center">
                  <div className="h-1 w-16 bg-blue-600 rounded-full"></div>
                  <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-900 mx-6 relative">
                    ज्ञान सभा का उद्देश्य
                  </h2>
                  <div className="h-1 w-16 bg-blue-600 rounded-full"></div>
                </div>
              </motion.div>

              <motion.div className="space-y-6 text-blue-900 leading-relaxed" variants={itemVariants}>
                <p className="text-lg text-justify">
                  भारतीय शिक्षा समग्र विकास का अर्थ है ऐसी शिक्षा जो व्यक्ति के शरीर, मन, बुद्धि, हृदय और आत्मा – सभी का
                  समुचित विकास करे। भारत की प्राचीन शिक्षा परंपरा ने सदैव इस बात पर बल दिया कि शिक्षा का लक्ष्य व्यक्ति को
                  केवल जीविका योग्य बनाना नहीं, बल्कि उसे जीवन योग्य बनाना है।
                </p>
                <p className="text-lg text-justify">
                  वैदिक काल में शिक्षा का केंद्र गुरुकुल व्यवस्था थी, जहाँ छात्र गुरु के साक्षिध्य में रहकर विद्या, विनय, अनुशासन,
                  आत्मसंयम, धैर्यपुकार, और सत्य जैसे जीवन मूल्यों का अभ्यास करते थे। उस समय की शिक्षा शरीर (कार्यिक), वाणी
                  (वाचिक), मन (मानसिक) और आत्मा (आध्यात्मिक) – चारों स्तरों पर विकास का माध्यम थी। विद्यार्थी केवल वेद या
                  शास्त्र नहीं पढ़ते थे, बल्कि धनुर्विद्या, कृषि, चिकित्सा, गणित, संगीत और योग जैसी विधाओं में भी निपुण होते थे। यह
                  समग्र दृष्टिकोण उन्हें जीवन के हर क्षेत्र में सक्षम बनाता था।
                </p>
                <p className="text-lg text-justify">
                  आधुनिक काल में, अंग्रेजी शासन के प्रभाव से शिक्षा का स्वरूप धीरे-धीरे रोजगार-केंद्रित हो गया। इससे चरित्र
                  निर्माण, मूल्यबोध और आत्मविकास के तत्व पीछे छूट गए। परिणामस्वरूप शिक्षा केवल बौद्धिक प्रशिक्षण तक
                  सीमित रह गई, जबकि भारतीय चिंतन का लक्ष्य था – "सा विद्या या विमुक्तये" अर्थात जो मुक्ति प्रदान करे वही सच्ची
                  विद्या है।
                </p>
                <p className="text-lg text-justify">
                  आज के संदर्भ में भारतीय शिक्षा को पुनः अपने प्राचीन आदर्शों से जुड़ने की आवश्यकता है। राष्ट्रीय शिक्षा नीति-2020 (NEP-2020) इसी दिशा में एक प्रयास है, जिसमें कौशल विकास, मूल्य शिक्षा, कला, विज्ञान, योग, पर्यावरण और जीवन कौशल को समान महत्व दिया गया है। यह नीति बाल्यावस्था से ही रचनात्मकता, आलोचनात्मक चिंतन और नैतिकता के विकास पर बल देती है।


                </p>
                <p className="text-lg text-justify">
                  समग्र शिक्षा का अर्थ यह भी है कि विद्यार्थी का विकास केवल मानसिक या बौद्धिक नहीं, बल्कि भावनात्मक, सामाजिक और आध्यात्मिक स्तर पर भी हो। भारतीय दर्शन में इसे “पञ्चकोश विकास” कहा गया है – अन्नमय, प्राणमय, मनोमय, विज्ञानमय और आनंदमय कोशों का समुचित संतुलन।
                </p>
                <p className="text-lg text-justify">
                  अतः भारतीय शिक्षा की सार्थकता तभी है जब वह व्यक्ति को सत्य, अहिंसा, करुणा, सहयोग और आत्मनिष्ठा के मार्ग पर प्रेरित करे। ऐसी शिक्षा से ही एक संस्कारवान, आत्मनिर्भर और विश्वकल्याण की भावना से ओतप्रोत नागरिक का निर्माण संभव है। यही भारतीय शिक्षा का वास्तविक उद्देश्य और समग्र विकास का आधार है।
                </p>
                <p className="text-lg text-justify">
                  निष्कर्षतः, भारतीय शिक्षा का लक्ष्य केवल ज्ञानार्जन नहीं, बल्कि आत्मोन्नति है – जहाँ विद्यार्थी “विद्या से विनय, विनय से पात्रता, और पात्रता से यश” प्राप्त करता है। यही समग्र विकास का भारतीय आदर्श है, जो व्यक्ति, समाज और राष्ट्र – तीनों के उत्कर्ष का मार्ग प्रशस्त करता है।
                </p>

              </motion.div>
            </motion.section>

            {/* Topics Section */}
            <motion.section
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="mb-16"
            >
              <motion.div
                className="relative mb-8"
                variants={itemVariants}
              >
                <div className="flex items-center justify-center">
                  <div className="h-1 w-16 bg-blue-600 rounded-full"></div>
                  <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-900 mx-6 relative">
                    विषय
                  </h2>
                  <div className="h-1 w-16 bg-blue-600 rounded-full"></div>
                </div>
              </motion.div>

              <div className="grid md:grid-cols-3 gap-6">
                {[
                  'भारतीय शिक्षा : समग्र विकास',
                  'भारतीय शिक्षा कल, आज और कल',
                  'भारतीय शिक्षा की पुनस्थापन में अभिवावक, शिक्षक और विद्यार्थी'
                ].map((topic, index) => (
                  <motion.div
                    key={index}
                    className="bg-linear-to-br from-blue-50 to-blue-100 p-6 rounded-2xl shadow-lg border-2 border-blue-200 hover:shadow-2xl transition-shadow"
                    variants={itemVariants}
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-3xl font-bold text-blue-600">{index + 1}</span>
                      <p className="text-lg font-semibold text-blue-900 leading-relaxed">{topic}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Sub-topics */}
            <motion.section
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="mb-16"
            >
              <motion.div
                className="relative mb-8"
                variants={itemVariants}
              >
                <div className="flex items-center justify-center">
                  <div className="h-1 w-16 bg-blue-600 rounded-full"></div>
                  <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-900 mx-6 relative">
                    उप-विषय
                  </h2>
                  <div className="h-1 w-16 bg-blue-600 rounded-full"></div>
                </div>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    title: 'भारतीय शिक्षा: नारी',
                    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=300&fit=crop'
                  },
                  {
                    title: 'भारतीय शिक्षा: तकनीकी',
                    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop'
                  },
                  {
                    title: 'भारतीय शिक्षा: स्वावलंबन',
                    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop'
                  },
                  {
                    title: 'भारतीय शिक्षा: पर्यावरण',
                    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=400&h=300&fit=crop'
                  },
                  {
                    title: 'भारतीय शिक्षा: युवा',
                    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&h=300&fit=crop'
                  },
                  {
                    title: 'भारतीय शिक्षा: संस्कार',
                    image: 'https://images.unsplash.com/photo-1604881991720-f91add269bed?w=400&h=300&fit=crop'
                  },
                  {
                    title: 'भारतीय शिक्षा: स्वास्थ्य',
                    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=300&fit=crop'
                  }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="relative h-64 rounded-2xl shadow-lg overflow-hidden group cursor-pointer"
                    variants={itemVariants}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all duration-200"></div>
                    <div className="absolute inset-0 flex items-center justify-center p-6">
                      <h3 className="text-2xl font-bold text-white text-center drop-shadow-lg group-hover:scale-110 transition-transform duration-200">
                        {item.title}
                      </h3>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Contact Numbers Section */}
            <motion.section
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="mb-16"
            >
              <motion.div
                className="relative mb-8"
                variants={itemVariants}
              >
                <div className="flex items-center justify-center">
                  <div className="h-1 w-16 bg-blue-600 rounded-full"></div>
                  <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-900 mx-6 relative">
                    संपर्क सूत्र
                  </h2>
                  <div className="h-1 w-16 bg-blue-600 rounded-full"></div>
                </div>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-linear-to-br from-blue-50 to-blue-100 p-6 rounded-2xl shadow-lg border-2 border-blue-200">
                  <p className="font-semibold text-blue-900">डॉ. योगेंद्र सिंह जी</p>
                  <p className="text-blue-600">9411879402</p>
                </div>

                <div className="bg-linear-to-br from-blue-50 to-blue-100 p-6 rounded-2xl shadow-lg border-2 border-blue-200">
                  <p className="font-semibold text-blue-900">डॉ. सुरेश शर्मा जी</p>
                  <p className="text-blue-600">7018503299</p>
                </div>

                <div className="bg-linear-to-br from-blue-50 to-blue-100 p-6 rounded-2xl shadow-lg border-2 border-blue-200">
                  <p className="font-semibold text-blue-900">प्रो. रूपेश कुमार जी</p>
                  <p className="text-blue-600">9818901344</p>
                </div>

                <div className="bg-linear-to-br from-blue-50 to-blue-100 p-6 rounded-2xl shadow-lg border-2 border-blue-200">
                  <p className="font-semibold text-blue-900">डॉ. राजेश प्रसाद सिंह जी</p>
                  <p className="text-blue-600">9910361836</p>
                </div>

                <div className="bg-linear-to-br from-blue-50 to-blue-100 p-6 rounded-2xl shadow-lg border-2 border-blue-200">
                  <p className="font-semibold text-blue-900">डॉ. शैलेश एम पांडे जी</p>
                  <p className="text-blue-600">8750111166</p>
                </div>

                <div className="bg-linear-to-br from-blue-50 to-blue-100 p-6 rounded-2xl shadow-lg border-2 border-blue-200">
                  <p className="font-semibold text-blue-900">डॉ. वी.एस. पांडेय जी</p>
                  <p className="text-blue-600">8588848338</p>
                </div>
              </div>
            </motion.section>

            {/* Contact Section */}
            <motion.section
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.div
                className="relative mb-8"
                variants={itemVariants}
              >
                <div className="flex items-center justify-center">
                  <div className="h-1 w-16 bg-blue-600 rounded-full"></div>
                  <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-900 mx-6 relative">
                    संपर्क जानकारी
                  </h2>
                  <div className="h-1 w-16 bg-blue-600 rounded-full"></div>
                </div>
              </motion.div>

              <motion.div
                className="grid md:grid-cols-3 gap-6"
                variants={containerVariants}
              >
                <motion.a
                  href="mailto:gyansabha2026@gmail.com"
                  className="bg-linear-to-br from-blue-50 to-blue-100 p-6 rounded-2xl shadow-lg border-2 border-blue-200 hover:shadow-2xl transition-all text-center group no-underline"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-blue-900 mb-2">ईमेल</h3>
                  <p className="text-blue-600 break-all no-underline"><span className="group-hover:underline">gyansabha2026@gmail.com</span></p>
                </motion.a>

                <motion.a
                  href="https://maps.app.goo.gl/TpvkTi7kt4d28qGm9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-linear-to-br from-blue-50 to-blue-100 p-6 rounded-2xl shadow-lg border-2 border-blue-200 hover:shadow-2xl transition-all text-center group no-underline"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-blue-900 mb-2">कार्यक्रम स्थल</h3>
                  <p className="text-blue-600 no-underline"><span className="group-hover:underline">मैप देखें</span></p>
                </motion.a>

                <motion.a
                  href="https://forms.gle/wCpTK5E1m7aPMptN8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-linear-to-br from-blue-50 to-blue-100 p-6 rounded-2xl shadow-lg border-2 border-blue-200 hover:shadow-2xl transition-all text-center group no-underline"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-blue-900 mb-2">पंजीकरण</h3>
                  <p className="text-blue-600 no-underline"><span className="group-hover:underline">फॉर्म भरें</span></p>
                </motion.a>
              </motion.div>
            </motion.section>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
