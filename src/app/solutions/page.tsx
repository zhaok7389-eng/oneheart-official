'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Building2, GraduationCap, Landmark, ArrowRight, CheckCircle } from 'lucide-react';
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

const solutions = [
  {
    id: 'enterprise',
    icon: Building2,
    title: '企业出海服务',
    subtitle: 'Enterprise Solutions',
    description: '为品牌企业提供从市场洞察到落地执行的全链路出海支持，降低试错成本，加速全球化进程。',
    gradient: 'from-blue-500 to-cyan-500',
    bgGradient: 'from-blue-500/20 to-cyan-500/20',
    features: [
      '目标市场深度调研与消费者洞察',
      '产品本土化适配性评估',
      '合规风险前置识别与应对',
      '全渠道运营策略制定',
      '内容创意与投放优化',
      '数据分析与持续迭代',
    ],
    results: [
      { value: '60%', label: '平均降低试错成本' },
      { value: '3x', label: '加速市场验证周期' },
      { value: '85%', label: '首次合规通过率' },
    ],
  },
  {
    id: 'education',
    icon: GraduationCap,
    title: '校企合作',
    subtitle: 'Education Partnership',
    description: '将实战经验转化为教育资产，与高校共建跨境电商人才培养体系，为行业输送实战型人才。',
    gradient: 'from-violet-500 to-purple-500',
    bgGradient: 'from-violet-500/20 to-purple-500/20',
    features: [
      '实训基地共建',
      '课程体系开发',
      '师资培训支持',
      '真实项目实践',
      '就业推荐通道',
      '产学研合作研究',
    ],
    results: [
      { value: '10+', label: '合作研究课题' },
      { value: '30+', label: '参与学生' },
      { value: '500+', label: '实训工作时数' },
    ],
  },
  {
    id: 'industry',
    icon: Landmark,
    title: '产业服务',
    subtitle: 'Industry Services',
    description: '为产业园区和行业协会提供数据洞察与决策支持，助力区域跨境电商产业发展。',
    gradient: 'from-amber-500 to-orange-500',
    bgGradient: 'from-amber-500/20 to-orange-500/20',
    features: [
      '区域产业分析报告',
      '人才供需对接服务',
      '政策解读与咨询',
      '招商引资支持',
      '行业峰会与培训',
      '生态资源整合',
    ],
    results: [
      { value: '全域', label: '产业链覆盖' },
      { value: '实时', label: '数据监测' },
      { value: '专业', label: '决策支持' },
    ],
  },
];

export default function SolutionsPage() {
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
              <span className="text-indigo-400 text-sm font-medium">Solutions</span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
            >
              <span className="text-white">全方位</span>
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                解决方案
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-gray-400 leading-relaxed"
            >
              从企业服务到产教融合，从市场洞察到产业赋能
              <br className="hidden sm:block" />
              构建完整的出海服务生态
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Solutions Sections */}
      {solutions.map((solution, index) => (
        <section
          key={solution.id}
          id={solution.id}
          className="py-20 lg:py-24 relative overflow-hidden"
        >
          {index % 2 === 1 && (
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/10 to-transparent" />
          )}

          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Content */}
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={index % 2 === 1 ? 'lg:order-2' : ''}
              >
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${solution.gradient} flex items-center justify-center`}>
                    <solution.icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-400">{solution.subtitle}</span>
                </div>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
                  {solution.title}
                </h2>

                <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                  {solution.description}
                </p>

                <ul className="space-y-4 mb-10">
                  {solution.features.map((feature, i) => (
                    <motion.li
                      key={feature}
                      className="flex items-start gap-3"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className={`group inline-flex items-center px-8 py-4 bg-gradient-to-r ${solution.gradient} text-white rounded-xl font-semibold hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300`}
                >
                  咨询详情
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>

              {/* Stats Card */}
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className={index % 2 === 1 ? 'lg:order-1' : ''}
              >
                <div className={`relative bg-gradient-to-br ${solution.gradient} rounded-3xl p-10 lg:p-12 text-white overflow-hidden`}>
                  {/* Decorative Elements */}
                  <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-1/2 translate-y-1/2" />

                  <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-10">
                      <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <solution.icon className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="text-2xl lg:text-3xl font-bold">{solution.title}</h3>
                        <p className="text-white/70 font-medium">{solution.subtitle}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      {solution.results.map((result, i) => (
                        <motion.div
                          key={result.label}
                          className="text-center p-4 rounded-2xl bg-white/10 backdrop-blur-sm"
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 + i * 0.1 }}
                        >
                          <div className="text-2xl lg:text-3xl font-bold mb-1">{result.value}</div>
                          <div className="text-xs lg:text-sm text-white/70">{result.label}</div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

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
              不确定哪个方案适合您？
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-gray-400 mb-12"
            >
              让我们的专家为您定制专属解决方案
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Link
                href="/contact"
                className="group inline-flex items-center px-10 py-5 bg-white text-gray-900 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300"
              >
                免费咨询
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
