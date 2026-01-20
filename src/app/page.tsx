'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import { motion } from 'framer-motion';
import { Building2, GraduationCap, Landmark, ArrowRight, Globe, Shield, TrendingUp, BarChart3, Lightbulb, Zap } from 'lucide-react';

// Dynamic import for CrystalPrism (Three.js requires client-side rendering)
const CrystalPrism = dynamic(() => import('@/components/home/CrystalPrism'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-40 h-40 rounded-full bg-purple-500/20 animate-pulse blur-xl" />
    </div>
  )
});

// Animation variants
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

export default function HomePage() {
  const [particlesReady, setParticlesReady] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setParticlesReady(true);
    });
  }, []);

  return (
    <div className="bg-[#0a0a0f] min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900" />

        {/* Mesh Gradient */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px]" />
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-indigo-600/15 rounded-full blur-[100px]" />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '64px 64px'
          }}
        />

        {/* Particle Background */}
        {particlesReady && (
          <Particles
            id="tsparticles"
            options={{
              background: { color: { value: 'transparent' } },
              fpsLimit: 60,
              particles: {
                color: { value: '#6366f1' },
                links: {
                  color: '#6366f1',
                  distance: 150,
                  enable: true,
                  opacity: 0.1,
                  width: 1,
                },
                move: {
                  enable: true,
                  speed: 0.5,
                  direction: 'none',
                  outModes: { default: 'bounce' },
                },
                number: {
                  value: 50,
                  density: { enable: true, width: 1920, height: 1080 },
                },
                opacity: { value: 0.3 },
                size: { value: { min: 1, max: 2 } },
              },
            }}
            className="absolute inset-0 z-0"
          />
        )}

        {/* Main Content - Grid Layout */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 min-h-screen flex items-center">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full">
            {/* Left Side - Text Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="text-center lg:text-left"
            >
              <motion.div
                variants={fadeInUp}
                transition={{ duration: 0.6 }}
                className="mb-6 inline-flex items-center px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-white/10"
              >
                <span className="w-2 h-2 bg-indigo-400 rounded-full mr-3 animate-pulse" />
                <span className="text-gray-400 text-sm font-medium">
                  跨境电商智能决策服务
                </span>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl md:text-7xl font-bold mb-6 leading-[1.1] tracking-tight"
              >
                <span className="text-white block">用心出海</span>
                <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent block">
                  智见全球
                </span>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl md:text-2xl text-gray-400 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed"
              >
                为出海企业提供智能决策支持，让全球化增长更确定。从市场洞察到落地执行，全链路赋能您的出海之旅。
              </motion.p>

              <motion.div
                variants={fadeInUp}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Link
                  href="/contact"
                  className="group relative bg-white text-gray-900 px-8 py-4 rounded-xl text-base font-semibold hover:bg-gray-100 transition-all duration-300 text-center"
                >
                  预约咨询
                  <ArrowRight className="inline-block w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/solutions"
                  className="group bg-white/5 text-white border border-white/10 px-8 py-4 rounded-xl text-base font-semibold hover:bg-white/10 hover:border-white/20 transition-all duration-300 text-center"
                >
                  了解更多
                  <ArrowRight className="inline-block w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>

              {/* Stats */}
              <motion.div
                variants={fadeInUp}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-12 flex gap-8 md:gap-12 justify-center lg:justify-start"
              >
                {[
                  { number: '500万+', label: '年GMV支持' },
                  { number: '3+', label: '国际市场' },
                  { number: '100+', label: '服务品牌' },
                ].map((stat, i) => (
                  <div key={i} className="text-center lg:text-left">
                    <div className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.number}</div>
                    <div className="text-sm text-gray-500">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Side - 3D Prism */}
            <div className="hidden lg:block h-[600px]">
              <CrystalPrism />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        >
          <div className="w-6 h-10 border border-white/20 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white/40 rounded-full mt-2 animate-bounce" />
          </div>
        </motion.div>
      </section>

      {/* Core Capabilities Section */}
      <section className="py-20 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/10 to-transparent" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.p
              variants={fadeInUp}
              className="text-indigo-400 text-sm font-medium tracking-wide uppercase mb-4"
            >
              Why OneHeart
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-5xl font-bold text-white mb-6"
            >
              我们的核心能力
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              {
                icon: <Globe className="w-7 h-7" />,
                title: '全球市场洞察',
                description: '深度理解目标市场消费者行为、文化偏好与购买习惯，让出海决策有据可依',
                gradient: 'from-violet-500 to-purple-500',
                bgGradient: 'from-violet-500/20 to-purple-500/20',
              },
              {
                icon: <Shield className="w-7 h-7" />,
                title: '风险前置评估',
                description: '提前识别市场准入、合规、文化敏感等潜在风险，降低出海试错成本',
                gradient: 'from-indigo-500 to-blue-500',
                bgGradient: 'from-indigo-500/20 to-blue-500/20',
              },
              {
                icon: <TrendingUp className="w-7 h-7" />,
                title: '数据驱动决策',
                description: '基于实战数据和AI分析，让每个出海决策都有数据支撑',
                gradient: 'from-blue-500 to-cyan-500',
                bgGradient: 'from-blue-500/20 to-cyan-500/20',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="group relative bg-white/[0.03] backdrop-blur-sm p-8 rounded-2xl border border-white/[0.06] hover:border-white/[0.12] transition-all duration-300 overflow-hidden"
              >
                {/* Hover Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10">
                  <div className={`w-14 h-14 bg-gradient-to-r ${item.gradient} rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 lg:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.p
              variants={fadeInUp}
              className="text-indigo-400 text-sm font-medium tracking-wide uppercase mb-4"
            >
              Our Services
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-5xl font-bold text-white mb-6"
            >
              全方位出海服务
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto"
            >
              从市场洞察到落地执行，为您提供一站式出海解决方案
            </motion.p>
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
                icon: <BarChart3 className="w-6 h-6" />,
                title: '市场洞察分析',
                desc: '深度解读目标市场，理解消费者心智，把握市场机会',
                gradient: 'from-blue-500 to-cyan-500',
              },
              {
                icon: <Lightbulb className="w-6 h-6" />,
                title: '可行性诊断',
                desc: '全方位评估项目可行性，识别风险点，制定应对策略',
                gradient: 'from-violet-500 to-purple-500',
              },
              {
                icon: <Zap className="w-6 h-6" />,
                title: '增长运营服务',
                desc: '从选品到内容，从投流到转化，全链路运营赋能',
                gradient: 'from-orange-500 to-amber-500',
              },
            ].map((service, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="group"
              >
                <Link
                  href="/solutions"
                  className="block bg-white/[0.03] backdrop-blur-sm rounded-2xl border border-white/[0.06] p-8 hover:border-white/[0.12] transition-all duration-300"
                >
                  <div className={`w-12 h-12 bg-gradient-to-r ${service.gradient} rounded-xl flex items-center justify-center text-white mb-6`}>
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                  <p className="text-gray-400 mb-6 text-sm leading-relaxed">{service.desc}</p>
                  <div className="flex items-center text-indigo-400 text-sm font-medium group-hover:translate-x-2 transition-transform">
                    了解详情 <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Three-Domain Empowerment Section */}
      <section className="py-20 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.p
              variants={fadeInUp}
              className="text-indigo-400 text-sm font-medium tracking-wide uppercase mb-4"
            >
              Value Ecosystem
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-5xl font-bold text-white mb-6"
            >
              三域协同
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto"
            >
              商业创收 · 教育育人 · 产业升级 —— 构建跨境电商价值闭环
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              {
                icon: <Building2 className="w-7 h-7" />,
                title: '商业域',
                subtitle: '企业出海',
                description: '为品牌企业提供从市场洞察到落地执行的全链路出海支持，降低试错成本',
                gradient: 'from-blue-500 to-indigo-500',
                bgGradient: 'from-blue-500/20 to-indigo-500/20',
              },
              {
                icon: <GraduationCap className="w-7 h-7" />,
                title: '教育域',
                subtitle: '校企合作',
                description: '将实战经验转化为教育资产，与高校共建跨境电商人才培养体系',
                gradient: 'from-emerald-500 to-teal-500',
                bgGradient: 'from-emerald-500/20 to-teal-500/20',
              },
              {
                icon: <Landmark className="w-7 h-7" />,
                title: '产业域',
                subtitle: '产业服务',
                description: '为产业园区和行业协会提供数据洞察与决策支持，助力区域产业发展',
                gradient: 'from-amber-500 to-orange-500',
                bgGradient: 'from-amber-500/20 to-orange-500/20',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="group relative bg-white/[0.03] backdrop-blur-sm p-8 rounded-2xl border border-white/[0.06] hover:border-white/[0.12] transition-all duration-300 overflow-hidden"
              >
                {/* Hover Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10">
                  <div className={`w-14 h-14 bg-gradient-to-r ${item.gradient} rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    {item.icon}
                  </div>
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${item.gradient} text-white`}>
                      {item.subtitle}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 lg:py-24 relative overflow-hidden border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center"
          >
            <motion.p
              variants={fadeInUp}
              className="text-gray-500 text-sm font-medium tracking-wide uppercase mb-12"
            >
              Partners
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap justify-center items-center gap-8 md:gap-16"
            >
              {[
                '重庆财经职业学院',
                'TikTok Shop',
              ].map((partner, i) => (
                <div
                  key={i}
                  className="px-6 py-3 text-gray-400 hover:text-white transition-colors text-lg font-medium"
                >
                  {partner}
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-24 relative overflow-hidden">
        {/* Background Gradient */}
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
              准备好开启
              <br />
              <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                全球化之旅了吗？
              </span>
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl text-gray-400 mb-12"
            >
              让我们的专家团队为您制定专属的出海策略
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                href="/contact"
                className="group bg-white text-gray-900 px-10 py-4 rounded-xl text-base font-semibold hover:bg-gray-100 transition-all"
              >
                立即咨询
                <ArrowRight className="inline-block w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/solutions"
                className="bg-white/10 text-white border border-white/20 px-10 py-4 rounded-xl text-base font-semibold hover:bg-white/20 transition-all"
              >
                了解方案
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
