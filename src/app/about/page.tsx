'use client';

import { motion } from 'framer-motion';
import { Target, Heart, Eye, Users, Award, Rocket, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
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
              About Us
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 tracking-tight leading-[1.1] mb-6">
              关于
              <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient ml-2">
                OneHeart
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
              用心出海，智见全球
              <br className="hidden sm:block" />
              为出海企业提供智能决策支持
            </p>
          </motion.div>
        </div>
      </section>

      {/* ==================== COMPANY INTRO ==================== */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block text-sm font-semibold text-violet-600 tracking-[0.2em] uppercase mb-4">
                Our Story
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                让中国品牌闪耀全球
              </h2>
              <div className="space-y-5 text-gray-600 text-lg leading-relaxed">
                <p>
                  万哈特（重庆）数字科技有限公司是一家专注于跨境电商智能决策服务的创新型企业。我们致力于帮助中国品牌顺利出海，在全球市场取得成功。
                </p>
                <p>
                  凭借深厚的行业经验和前沿的技术能力，我们为客户提供从市场洞察到落地执行的全链路服务，助力企业在复杂的国际市场中找到确定性增长路径。
                </p>
              </div>
            </motion.div>

            {/* Right - Stats */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { value: '500万+', label: '年GMV支持', icon: Award },
                { value: '3+', label: '国际市场覆盖', icon: Rocket },
                { value: '100+', label: '品牌服务经验', icon: Users },
                { value: '95%', label: '客户满意度', icon: Heart }
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="group p-6 lg:p-8 bg-gray-50 rounded-3xl border border-gray-100 hover:border-violet-200 hover:bg-gradient-to-br hover:from-violet-50 hover:to-indigo-50 hover:shadow-lg hover:-translate-y-1 transition-all duration-500"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <stat.icon className="w-8 h-8 text-violet-500 mb-4 group-hover:scale-110 transition-transform" />
                  <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-500 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================== MISSION VISION VALUES ==================== */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16 lg:mb-20"
          >
            <span className="inline-block text-sm font-semibold text-violet-600 tracking-[0.2em] uppercase mb-4">
              Our Philosophy
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
              使命·愿景·价值观
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                icon: Target,
                title: '使命',
                subtitle: 'Mission',
                desc: '让每一个出海决策都更加确定，帮助中国品牌在全球市场建立持久竞争力。',
                gradient: 'from-violet-500 to-purple-500'
              },
              {
                icon: Eye,
                title: '愿景',
                subtitle: 'Vision',
                desc: '成为全球最值得信赖的跨境电商智能决策服务伙伴。',
                gradient: 'from-indigo-500 to-blue-500'
              },
              {
                icon: Heart,
                title: '价值观',
                subtitle: 'Values',
                desc: '用心服务、数据驱动、持续创新、共创共赢。',
                gradient: 'from-blue-500 to-cyan-500'
              }
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="group"
              >
                <div className="h-full bg-white rounded-3xl p-8 lg:p-10 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="mb-4">
                    <h3 className="text-2xl lg:text-3xl font-bold text-gray-900">
                      {item.title}
                    </h3>
                    <span className="text-sm text-gray-400 font-medium">{item.subtitle}</span>
                  </div>
                  <p className="text-gray-600 leading-relaxed text-base lg:text-lg">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== TEAM ==================== */}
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
              Our Team
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              专业团队
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              汇聚跨境电商、数据分析、市场研究等领域的精英人才
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: '跨境电商专家', desc: '深耕行业多年，洞悉全球市场' },
              { title: '数据分析师', desc: '数据驱动决策，精准洞察趋势' },
              { title: '市场研究员', desc: '深度调研分析，把握消费脉搏' },
              { title: '运营顾问', desc: '实战经验丰富，助力品牌增长' }
            ].map((member, i) => (
              <motion.div
                key={member.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group p-6 lg:p-8 bg-gray-50 rounded-3xl border border-gray-100 hover:border-violet-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-500 text-center"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-violet-100 to-indigo-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Users className="w-10 h-10 text-violet-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.title}</h3>
                <p className="text-gray-600">{member.desc}</p>
              </motion.div>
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
                加入我们，共创未来
              </h2>
              <p className="text-lg md:text-xl text-white/80 mb-10 max-w-xl mx-auto">
                期待与您携手，助力更多中国品牌走向世界
              </p>
              <Link
                href="/contact"
                className="group inline-flex items-center px-10 py-5 bg-white text-violet-600 rounded-full font-semibold text-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                联系我们
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
