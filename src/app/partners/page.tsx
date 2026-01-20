'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Building2, GraduationCap, Award, Handshake, ArrowRight, Globe, Users } from 'lucide-react';

const partners = [
  {
    category: '教育合作',
    icon: GraduationCap,
    gradient: 'from-violet-500 to-purple-500',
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
  { value: '500万+', label: '年GMV支持', icon: Award },
  { value: '3+', label: '国际市场', icon: Globe },
  { value: '100+', label: '服务品牌', icon: Building2 },
  { value: '1', label: '合作院校', icon: GraduationCap },
];

export default function PartnersPage() {
  return (
    <main className="overflow-hidden">
      {/* ==================== HERO ==================== */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 hero-gradient">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(139, 92, 246, 0.12) 0%, transparent 70%)',
            }}
            animate={{ scale: [1, 1.1, 1], rotate: [0, 45, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute bottom-0 -left-32 w-[400px] h-[400px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, transparent 70%)',
            }}
            animate={{ scale: [1.1, 1, 1.1] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold text-violet-700 bg-violet-100/80 backdrop-blur-sm rounded-full border border-violet-200/50 mb-6">
              Partners
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 tracking-tight leading-[1.1] mb-6">
              携手共创
              <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                生态共赢
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
              与优秀的合作伙伴一起
              <br className="hidden sm:block" />
              构建开放、专业的出海服务生态
            </p>
          </motion.div>
        </div>
      </section>

      {/* ==================== ACHIEVEMENTS ==================== */}
      <section className="py-20 md:py-28 stats-gradient relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
        </div>

        <div className="container-custom relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {achievements.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <motion.div
                  className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center mx-auto mb-5"
                  initial={{ scale: 0.5 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.2, type: "spring" }}
                >
                  <item.icon className="w-8 h-8 text-white" />
                </motion.div>
                <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-3">
                  {item.value}
                </div>
                <div className="text-gray-400 text-sm md:text-base font-medium">
                  {item.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PARTNERS LIST ==================== */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16 lg:mb-20"
          >
            <span className="inline-block text-sm font-semibold text-violet-600 tracking-[0.2em] uppercase mb-4">
              Our Partners
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
              合作伙伴
            </h2>
          </motion.div>

          <div className="space-y-16 lg:space-y-20">
            {partners.map((category, categoryIndex) => (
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
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-900">{category.category}</h3>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
                  {category.items.map((partner, index) => (
                    <motion.div
                      key={partner.name}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.15 }}
                      className="group"
                    >
                      <div className="h-full bg-gray-50 rounded-3xl p-8 lg:p-10 border border-gray-100 hover:border-violet-200 hover:shadow-xl hover:-translate-y-2 transition-all duration-500">
                        <div className="flex items-start gap-4 mb-6">
                          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center flex-shrink-0`}>
                            <Users className="w-7 h-7 text-white" />
                          </div>
                          <div>
                            <h4 className="text-xl lg:text-2xl font-bold text-gray-900 mb-2">{partner.name}</h4>
                            <p className="text-gray-600 leading-relaxed">{partner.description}</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-3">
                          {partner.highlights.map((highlight) => (
                            <span
                              key={highlight}
                              className="px-4 py-2 bg-white text-violet-700 text-sm font-medium rounded-full border border-violet-100"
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

      {/* ==================== CTA ==================== */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative max-w-5xl mx-auto"
          >
            <div className="absolute inset-0 cta-gradient rounded-[2rem] lg:rounded-[3rem]" />
            <div className="absolute top-0 left-0 w-48 h-48 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-white/10 rounded-full translate-x-1/3 translate-y-1/3" />

            <div className="relative z-10 px-8 py-16 md:px-16 md:py-20 lg:py-24 text-center">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
                期待与您携手合作
              </h2>
              <p className="text-lg md:text-xl text-white/80 mb-10 max-w-xl mx-auto">
                无论您是企业、高校还是产业机构，我们都期待与您建立合作关系
              </p>
              <Link
                href="/contact"
                className="group inline-flex items-center px-10 py-5 bg-white text-violet-600 rounded-full font-semibold text-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                成为合作伙伴
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
