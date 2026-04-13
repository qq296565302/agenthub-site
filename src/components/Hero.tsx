"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Rocket, BookOpen, Cpu, Shield, Zap, Database } from "lucide-react";
import Terminal from "./Terminal";

const badges = [
  { icon: Cpu, label: "Rust 驱动" },
  { icon: Shield, label: "内存安全" },
  { icon: Zap, label: "零成本抽象" },
  { icon: Database, label: "单二进制部署" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      <div className="relative container-max section-padding !pt-24 !pb-16">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-pure-white text-near-black text-sm font-medium rounded-pill border border-input-border mb-6">
                <Rocket className="w-4 h-4" />
                v0.7.14 已发布
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="heading-display"
            >
              让服务器
              <span className="text-expo-black">自己说话</span>
              <br />
              让团队
              <span className="text-expo-black">自己思考</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-body-lg max-w-xl"
            >
              AgentHub
              是一款基于Rust构建的智能服务器监控平台，集成实时资源监控、飞书告警推送与多智能体协作（MAC），让运维从被动响应走向主动智能。
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link href="/docs" className="btn-primary">
                <Rocket className="w-5 h-5" />
                快速开始
              </Link>
              <Link href="/docs" className="btn-secondary">
                <BookOpen className="w-5 h-5" />
                阅读文档
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-10 flex flex-wrap items-center gap-4 text-sm text-slate-gray"
            >
              {badges.map((badge) => (
                <div
                  key={badge.label}
                  className="flex items-center gap-1.5"
                >
                  <badge.icon className="w-4 h-4 text-mid-slate" />
                  <span>{badge.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <Terminal />
          </div>
        </div>
      </div>
    </section>
  );
}
