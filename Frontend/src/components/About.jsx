import React from "react";
import { ShieldCheck, Mail, Brain, Users, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: <Sparkles className="h-6 w-6 text-yellow-400" />,
    title: "AI-Powered Detection",
    desc: "Instantly detect spam in your emails using advanced machine learning models."
  },
  {
    icon: <ShieldCheck className="h-6 w-6 text-emerald-400" />,
    title: "Privacy First",
    desc: "Your data is never stored. All analysis happens in real time and is not logged."
  },
  {
    icon: <Users className="h-6 w-6 text-indigo-400" />,
    title: "User Friendly",
    desc: "Modern, responsive UI with dark mode and clear, color-coded results."
  },
  {
    icon: <Brain className="h-6 w-6 text-emerald-400" />,
    title: "Multiple Models",
    desc: "Logistic Regression, Random Forest, and Naive Bayes for robust predictions."
  },
];

const About = () => (
  <section id="about" className="w-full flex justify-center bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-20 px-4">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-800 bg-slate-900/80 backdrop-blur-lg p-8 md:p-12"
    >
      <div className="flex items-center gap-3 mb-8">
        <Mail className="h-8 w-8 text-indigo-400 animate-bounce" />
        <h2 className="text-4xl font-extrabold tracking-tight text-slate-50">About Spam Protection</h2>
      </div>
      <p className="mb-8 text-lg text-slate-300">
        <span className="font-semibold text-indigo-400">Spam Protection</span> is a premium AI-powered web application designed to help you instantly detect spam in your emails. Our system leverages multiple machine learning models to analyze your message and provide accurate, real-time predictions—all in a beautiful, privacy-friendly interface.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {features.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i, duration: 0.5 }}
            viewport={{ once: true }}
            className="flex items-start gap-4 bg-slate-800/60 rounded-xl p-5 shadow-lg"
          >
            <div>{f.icon}</div>
            <div>
              <h3 className="text-lg font-bold text-indigo-300 mb-1">{f.title}</h3>
              <p className="text-slate-300 text-base leading-relaxed">{f.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="flex items-center gap-2 mt-8 justify-center">
        <Mail className="h-6 w-6 text-indigo-400 animate-pulse" />
        <span className="text-slate-400 text-lg font-medium">Built with React, FastAPI, and scikit-learn</span>
        <Brain className="h-6 w-6 text-emerald-400 animate-spin-slow" />
      </div>
    </motion.div>
  </section>
);

export default About;
