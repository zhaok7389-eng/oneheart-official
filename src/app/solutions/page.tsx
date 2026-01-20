'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Building2, GraduationCap, Landmark, ArrowRight, CheckCircle } from 'lucide-react';

const solutions = [
  {
    id: 'enterprise',
    icon: Building2,
    title: '企业出海服务',
    subtitle: 'Enterprise Solutions',
    description: '为品牌企业提供从市场洞察到落地执行的全链路出海支持，降低试错成本，加速全球化进程。',
    gradient: 'from-blue-500 to-cyan-500',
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
    gradient: 'from-orange-500 to-amber-500',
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
              Solutions
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 tracking-tight leading-[1.1] mb-6">
              全方位
              <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                解决方案
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
              从企业服务到产教融合，从市场洞察到产业赋能
              <br className="hidden sm:block" />
              构建完整的出海服务生态
            </p>
          </motion.div>
        </div>
      </section>

      {/* ==================== SOLUTIONS ==================== */}
      {solutions.map((solution, index) => (
        <section
          key={solution.id}
          id={solution.id}
          className={`section-padding ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
        >
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Content */}
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={index % 2 === 1 ? 'lg:order-2' : ''}
              >
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-gray-100 mb-6">
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${solution.gradient} flex items-center justify-center`}>
                    <solution.icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-semibold text-gray-600">{solution.subtitle}</span>
                </div>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                  {solution.title}
                </h2>

                <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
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
                      <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-base lg:text-lg">{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className={`group inline-flex items-center px-8 py-4 bg-gradient-to-r ${solution.gradient} text-white rounded-full font-semibold text-base hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300`}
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
                <div className={`relative bg-gradient-to-br ${solution.gradient} rounded-[2rem] lg:rounded-[3rem] p-10 lg:p-12 text-white overflow-hidden`}>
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

      {/* ==================== CTA ==================== */}
      <section className="section-padding bg-white">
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
                不确定哪个方案适合您？
              </h2>
              <p className="text-lg md:text-xl text-white/80 mb-10 max-w-xl mx-auto">
                让我们的专家为您定制专属解决方案
              </p>
              <Link
                href="/contact"
                className="group inline-flex items-center px-10 py-5 bg-white text-violet-600 rounded-full font-semibold text-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                免费咨询
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
