'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Building2, GraduationCap, Award, Handshake, ArrowRight, Globe, Users } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

const partners = [
  {
    category: '教育合作',
    icon: GraduationCap,
    gradient: 'from-violet-500 to-purple-500',
    bgGradient: 'from-violet-500/20 to-purple-500/20',
    items: [
      {
        name: '重庆财经职业学院',
        description: '首家产学研合作院校，共建跨境电商人才培养基地',
        highlights: ['联合实验室', '课程共建', '学生实训'],
      },
    ],
  },
  {
    category: '生态伙伴',
    icon: Handshake,
    gradient: 'from-blue-500 to-cyan-500',
    bgGradient: 'from-blue-500/20 to-cyan-500/20',
    items: [
      {
        name: 'TikTok Shop',
        description: '深度合作运营平台，覆盖多个国际市场',
        highlights: ['官方服务商', '多市场覆盖', '全链路服务'],
      },
    ],
  },
];

const achievements = [
  { value: '500万+', label: '年GMV支持', icon: Award, gradient: 'from-violet-500 to-purple-500' },
  { value: '3+', label: '国际市场', icon: Globe, gradient: 'from-indigo-500 to-blue-500' },
  { value: '100+', label: '服务品牌', icon: Building2, gradient: 'from-blue-500 to-cyan-500' },
  { value: '1', label: '合作院校', icon: GraduationCap, gradient: 'from-emerald-500 to-teal-500' },
];

export default function PartnersPage() {
  return (
    <div className="bg-[#0a0a0f] min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900" />
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-indigo-600/15 rounded-full blur-[100px]" />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '64px 64px'
          }}
        />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 mb-6"
            >
              <span className="text-indigo-400 text-sm font-medium">Partners</span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
            >
              <span className="text-white">携手共创</span>
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                生态共赢
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-xl text-gray-400 leading-relaxed"
            >
              与优秀的合作伙伴一起
              <br className="hidden sm:block" />
              构建开放、专业的出海服务生态
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/20 to-transparent" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
          >
            {achievements.map((item, index) => (
              <motion.div
                key={item.label}
                variants={fadeInUp}
                className="text-center"
              >
                <motion.div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${item.gradient} flex items-center justify-center mx-auto mb-5`}
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <item.icon className="w-8 h-8 text-white" />
                </motion.div>
                <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-3">
                  {item.value}
                </div>
                <div className="text-gray-500 text-sm md:text-base font-medium">
                  {item.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Partners List Section */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16 lg:mb-20"
          >
            <motion.span
              variants={fadeInUp}
              className="text-indigo-400 text-sm font-medium tracking-wide uppercase mb-4 block"
            >
              Our Partners
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white"
            >
              合作伙伴
            </motion.h2>
          </motion.div>

          <div className="space-y-16 lg:space-y-20">
            {partners.map((category) => (
              <div key={category.category}>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="flex items-center gap-4 mb-8"
                >
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-bold text-white">{category.category}</h3>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
                  {category.items.map((partner, index) => (
                    <motion.div
                      key={partner.name}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.15 }}
                      whileHover={{ y: -8, transition: { duration: 0.2 } }}
                      className="group relative bg-white/[0.03] backdrop-blur-sm rounded-2xl p-8 lg:p-10 border border-white/[0.06] hover:border-white/[0.12] transition-all duration-300 overflow-hidden"
                    >
                      {/* Hover Glow */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${category.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                      <div className="relative z-10">
                        <div className="flex items-start gap-4 mb-6">
                          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center flex-shrink-0`}>
                            <Users className="w-7 h-7 text-white" />
                          </div>
                          <div>
                            <h4 className="text-xl lg:text-2xl font-bold text-white mb-2">{partner.name}</h4>
                            <p className="text-gray-400 leading-relaxed">{partner.description}</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-3">
                          {partner.highlights.map((highlight) => (
                            <span
                              key={highlight}
                              className="px-4 py-2 bg-white/5 text-gray-300 text-sm font-medium rounded-full border border-white/10"
                            >
                              {highlight}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-950/50 via-purple-950/50 to-indigo-950/50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/20 rounded-full blur-[150px]" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="max-w-3xl mx-auto text-center"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold text-white mb-6"
            >
              期待与您携手合作
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl text-gray-400 mb-12"
            >
              无论您是企业、高校还是产业机构，我们都期待与您建立合作关系
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Link
                href="/contact"
                className="group inline-flex items-center px-10 py-5 bg-white text-gray-900 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300"
              >
                成为合作伙伴
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
