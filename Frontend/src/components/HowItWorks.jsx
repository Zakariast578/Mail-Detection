import React from "react";
import { Inbox, ShieldCheck, Brain, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
    {
        icon: <Inbox className="h-7 w-7 text-indigo-400" />, title: "Enter Your Message", desc: "Paste or type your email content into the input box on the homepage."
    },
    {
        icon: <Brain className="h-7 w-7 text-emerald-400" />, title: "AI Analysis", desc: "Your message is securely sent to our backend API, where it is analyzed by three different machine learning models: Logistic Regression, Random Forest, and Naive Bayes."
    },
    {
        icon: <Sparkles className="h-7 w-7 text-yellow-400" />, title: "Instant Results", desc: "Each model's prediction (Spam or Ham) is displayed with clear color coding, so you can easily see how your message is classified."
    },
    {
        icon: <ShieldCheck className="h-7 w-7 text-emerald-400" />, title: "Privacy First", desc: "Your data is never stored. All analysis happens in real time and is not logged."
    },
];

const HowItWorks = () => (
    <section id="how" className="w-full flex justify-center bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-20 px-4">
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-800 bg-slate-900/80 backdrop-blur-lg p-8 md:p-12"
        >
            <div className="flex items-center gap-3 mb-8">
                <ShieldCheck className="h-8 w-8 text-emerald-400 animate-bounce" />
                <h2 className="text-4xl font-extrabold tracking-tight text-slate-50">How It Works</h2>
            </div>
            <ol className="space-y-8">
                {steps.map((step, i) => (
                    <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * i, duration: 0.5 }}
                        viewport={{ once: true }}
                        className="flex items-start gap-5"
                    >
                        <div className="shrink-0">{step.icon}</div>
                        <div>
                            <h3 className="text-xl font-bold text-indigo-300 mb-1">{step.title}</h3>
                            <p className="text-slate-300 text-base leading-relaxed">{step.desc}</p>
                        </div>
                    </motion.li>
                ))}
            </ol>
            <div className="flex items-center gap-2 mt-12 justify-center">
                <Inbox className="h-6 w-6 text-indigo-400 animate-pulse" />
                <span className="text-slate-400 text-lg font-medium">Try it now and see the power of AI spam detection!</span>
                <Brain className="h-6 w-6 text-emerald-400 animate-spin-slow" />
            </div>
        </motion.div>
    </section>
);

export default HowItWorks;
