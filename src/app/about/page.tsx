'use client';

import { motion } from 'framer-motion';
import { Target, Heart, Eye, Users, Award, Rocket, ArrowRight } from 'lucide-react';
import Link from 'next/link';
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

export default function AboutPage() {
  return (
    <div className="bg-[#0a0a0f] min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20">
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

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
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
              <span className="text-indigo-400 text-sm font-medium">About Us</span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
            >
              <span className="text-white">关于</span>
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent ml-2">
                OneHeart
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-gray-400 leading-relaxed"
            >
              用心出海，智见全球
              <br className="hidden sm:block" />
              为出海企业提供智能决策支持
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Company Intro Section */}
      <section className="py-20 lg:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-indigo-400 text-sm font-medium tracking-wide uppercase mb-4 block">
                Our Story
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
                让中国品牌闪耀全球
              </h2>
              <div className="space-y-5 text-gray-400 text-lg leading-relaxed">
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
                { value: '500万+', label: '年GMV支持', icon: Award, gradient: 'from-violet-500 to-purple-500' },
                { value: '3+', label: '国际市场覆盖', icon: Rocket, gradient: 'from-indigo-500 to-blue-500' },
                { value: '100+', label: '品牌服务经验', icon: Users, gradient: 'from-blue-500 to-cyan-500' },
                { value: '95%', label: '客户满意度', icon: Heart, gradient: 'from-pink-500 to-rose-500' }
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="group relative bg-white/[0.03] backdrop-blur-sm p-6 lg:p-8 rounded-2xl border border-white/[0.06] hover:border-white/[0.12] transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${stat.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl lg:text-4xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-500 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Vision Values Section */}
      <section className="py-20 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/10 to-transparent" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.span
              variants={fadeInUp}
              className="text-indigo-400 text-sm font-medium tracking-wide uppercase mb-4 block"
            >
              Our Philosophy
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-5xl font-bold text-white"
            >
              使命·愿景·价值观
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Target,
                title: '使命',
                subtitle: 'Mission',
                desc: '让每一个出海决策都更加确定，帮助中国品牌在全球市场建立持久竞争力。',
                gradient: 'from-violet-500 to-purple-500',
                bgGradient: 'from-violet-500/20 to-purple-500/20'
              },
              {
                icon: Eye,
                title: '愿景',
                subtitle: 'Vision',
                desc: '成为全球最值得信赖的跨境电商智能决策服务伙伴。',
                gradient: 'from-indigo-500 to-blue-500',
                bgGradient: 'from-indigo-500/20 to-blue-500/20'
              },
              {
                icon: Heart,
                title: '价值观',
                subtitle: 'Values',
                desc: '用心服务、数据驱动、持续创新、共创共赢。',
                gradient: 'from-blue-500 to-cyan-500',
                bgGradient: 'from-blue-500/20 to-cyan-500/20'
              }
            ].map((item, i) => (
              <motion.div
                key={item.title}
                variants={fadeInUp}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="group relative bg-white/[0.03] backdrop-blur-sm p-8 lg:p-10 rounded-2xl border border-white/[0.06] hover:border-white/[0.12] transition-all duration-300 overflow-hidden"
              >
                {/* Hover Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="mb-4">
                    <h3 className="text-2xl lg:text-3xl font-bold text-white">
                      {item.title}
                    </h3>
                    <span className="text-sm text-gray-500 font-medium">{item.subtitle}</span>
                  </div>
                  <p className="text-gray-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 lg:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.span
              variants={fadeInUp}
              className="text-indigo-400 text-sm font-medium tracking-wide uppercase mb-4 block"
            >
              Our Team
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-5xl font-bold text-white mb-6"
            >
              专业团队
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto"
            >
              汇聚跨境电商、数据分析、市场研究等领域的精英人才
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { title: '跨境电商专家', desc: '深耕行业多年，洞悉全球市场', gradient: 'from-violet-500 to-purple-500' },
              { title: '数据分析师', desc: '数据驱动决策，精准洞察趋势', gradient: 'from-indigo-500 to-blue-500' },
              { title: '市场研究员', desc: '深度调研分析，把握消费脉搏', gradient: 'from-blue-500 to-cyan-500' },
              { title: '运营顾问', desc: '实战经验丰富，助力品牌增长', gradient: 'from-emerald-500 to-teal-500' }
            ].map((member, i) => (
              <motion.div
                key={member.title}
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                className="group relative bg-white/[0.03] backdrop-blur-sm p-6 lg:p-8 rounded-2xl border border-white/[0.06] hover:border-white/[0.12] transition-all duration-300 text-center"
              >
                <div className={`w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br ${member.gradient} bg-opacity-20 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <Users className="w-10 h-10 text-white/80" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{member.title}</h3>
                <p className="text-gray-500">{member.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-950/50 via-purple-950/50 to-indigo-950/50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/20 rounded-full blur-[150px]" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="max-w-3xl mx-auto text-center"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-5xl font-bold text-white mb-6"
            >
              加入我们，共创未来
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-gray-400 mb-12"
            >
              期待与您携手，助力更多中国品牌走向世界
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Link
                href="/contact"
                className="group inline-flex items-center px-10 py-5 bg-white text-gray-900 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300"
              >
                联系我们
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
