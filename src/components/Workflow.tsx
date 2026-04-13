"use client";

import { motion } from "framer-motion";
import { Eye, Bell, Users, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Eye,
    title: "监控采集",
    subtitle: "持续采集，洞察一切",
    description:
      "每5秒采集CPU/内存/磁盘数据，并发探测多个服务端口存活与响应延迟，数据自动归档生成历史趋势图表。",
  },
  {
    number: "02",
    icon: Bell,
    title: "智能告警",
    subtitle: "精准告警，绝不打扰",
    description:
      "超过阈值自动推送飞书交互式卡片，内置冷却机制防止告警风暴，支持一键重启服务，告警状态一目了然。",
  },
  {
    number: "03",
    icon: Users,
    title: "AI 协作决策",
    subtitle: "AI 团队，协同作战",
    description:
      "触发MAC多智能体协作，自动组建角色团队，多轮讨论生成方案文档，飞书实时推送进度，支持人工注入指令引导方向。",
  },
];

export default function Workflow() {
  return (
    <section className="section-padding bg-cloud-gray">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="heading-section">
            从监控到决策，<span className="text-expo-black">三步完成闭环</span>
          </h2>
          <p className="mt-4 text-body">
            自动化运维全流程，让问题从发现到解决一气呵成
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative"
            >
              <div className="card-base rounded-lg p-6 sm:p-8 h-full card-hover">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 bg-cloud-gray rounded-lg flex items-center justify-center">
                    <step.icon className="w-7 h-7 text-near-black" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-silver uppercase tracking-wider">
                      Step {step.number}
                    </span>
                    <h3 className="text-lg font-bold text-expo-black">
                      {step.title}
                    </h3>
                  </div>
                </div>
                <h4 className="text-base font-semibold text-near-black mb-2">
                  {step.subtitle}
                </h4>
                <p className="text-sm text-slate-gray leading-relaxed">
                  {step.description}
                </p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden md:flex absolute top-1/2 -right-4 lg:-right-5 transform -translate-y-1/2 z-10">
                  <div className="w-8 h-8 bg-pure-white rounded-full shadow-whisper flex items-center justify-center border border-border-lavender">
                    <ArrowRight className="w-4 h-4 text-near-black" />
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
