import React, { useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

// UI components
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "./ui/card";
import { Alert, AlertTitle, AlertDescription } from "./ui/alert";

// lucide-react icons
import { AlertCircle, Send, Inbox, ShieldCheck, Loader2 } from "lucide-react";

const MotionCard = motion(Card);
const MotionDiv = motion.div;

const Home = () => {
    const [message, setMessage] = useState("");
    const [prediction, setPrediction] = useState(null);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const API_BASE = "http://127.0.0.1:8000";

    const getPrediction = async () => {
        if (!message.trim()) {
            setError("Please enter a message.");
            return;
        }
        try {
            setIsLoading(true);
            setError("");
            setPrediction(null);
            const response = await axios.post(`${API_BASE}/predict`, [{ text: message }]);
            const data = response.data;
            if (!Array.isArray(data) || data.length === 0) {
                setError("Unexpected response from server.");
                setPrediction(null);
                return;
            }
            setPrediction(data[0]);
        } catch (err) {
            console.error("Error fetching predictions:", err);
            const detail = err?.response?.data?.detail;
            setError(
                `Failed to get predictions. ${
                    detail ? String(detail) : "Make sure the backend is running on port 8000."
                }`
            );
            setPrediction(null);
        } finally {
            setIsLoading(false);
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
    };

    return (
        <section className="w-full flex justify-center bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-16 pb-24 px-4">
            <div className="w-full max-w-7xl">
                <MotionDiv
                    initial="hidden"
                    animate="visible"
                    variants={cardVariants}
                    transition={{ duration: 0.5 }}
                    className="mb-14 text-center"
                >
                    <div className="inline-flex items-center gap-2 rounded-full bg-slate-800 px-5 py-2 text-base font-semibold text-slate-300 ring-1 ring-slate-700 shadow-lg animate-fade-in">
                        <ShieldCheck className="h-5 w-5 text-emerald-400 animate-bounce" />
                        <span>Secure & Fast Analysis</span>
                    </div>
                    <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-slate-50 drop-shadow-lg">
                        Mail Spam Detection
                    </h1>
                    <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
                        Use our AI to instantly classify your email's content. Enjoy privacy, speed, and premium accuracy—all in a beautiful interface.
                    </p>
                </MotionDiv>

                <div className="grid gap-10 md:grid-cols-5">
                    <MotionCard
                        initial="hidden"
                        animate="visible"
                        variants={cardVariants}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="shadow-2xl shadow-black/25 border-slate-800 bg-slate-900/80 backdrop-blur-lg md:col-span-3 rounded-2xl"
                    >
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2.5 text-2xl font-bold text-slate-50">
                                <Inbox className="h-7 w-7 text-indigo-400" />
                                Analyze Message
                            </CardTitle>
                            <CardDescription className="text-base text-slate-50">
                                Paste your message below to get an instant prediction.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="message-input" className="text-slate-300 text-base font-semibold">Message</Label>
                                <Textarea
                                    id="message-input"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder="Enter your message here..."
                                    className="min-h-[180px] resize-y border-slate-700 bg-slate-950/70 text-slate-50 placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-0 text-lg"
                                />
                            </div>

                            <Button
                                onClick={getPrediction}
                                disabled={isLoading || !message.trim()}
                                className="w-full sm:w-auto bg-gradient-to-r from-indigo-600 to-emerald-500 text-base font-bold text-white hover:from-indigo-500 hover:to-emerald-400 disabled:bg-slate-700 disabled:text-slate-400 disabled:cursor-not-allowed shadow-md"
                                size="lg"
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                        Analyzing...
                                    </>
                                ) : (
                                    <>
                                        <Send className="mr-2 h-5 w-5" />
                                        Get Prediction
                                    </>
                                )}
                            </Button>
                        </CardContent>
                    </MotionCard>

                    <div className="md:col-span-2">
                        <AnimatePresence>
                            {(isLoading || error || prediction) && (
                                <MotionCard
                                    initial="hidden"
                                    animate="visible"
                                    exit="hidden"
                                    variants={cardVariants}
                                    transition={{ duration: 0.5, delay: 0.2 }}
                                    className="shadow-2xl shadow-black/25 border-slate-800 bg-slate-900/80 backdrop-blur-lg rounded-2xl"
                                >
                                    <CardHeader>
                                        <CardTitle className="text-xl font-bold text-slate-50">Analysis Result</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        {isLoading && (
                                            <div className="flex flex-col items-center justify-center h-48 text-slate-400">
                                                <Loader2 className="h-8 w-8 animate-spin mb-4" />
                                                <p className="text-lg font-semibold">Analyzing your message...</p>
                                            </div>
                                        )}
                                        {error && (
                                            <motion.div
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: "auto" }}
                                                exit={{ opacity: 0, height: 0 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                <Alert variant="destructive" className="border-red-500/50 bg-red-500/10 text-red-300">
                                                    <AlertCircle className="h-4 w-4 text-red-400" />
                                                    <AlertTitle className="font-semibold text-red-300">Error</AlertTitle>
                                                    <AlertDescription>{error}</AlertDescription>
                                                </Alert>
                                            </motion.div>
                                        )}
                                        {prediction && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                            >
                                                <div className="rounded-lg text-center space-y-3">
                                                    <div className={`p-2 rounded-lg font-semibold text-lg ${prediction.logreg.str === "Spam" ? "bg-red-500/10 text-red-300" : "bg-green-500/10 text-green-300"}`}>
                                                        Logistic Regression: {prediction.logreg.str}
                                                    </div>
                                                    <div className={`p-2 rounded-lg font-semibold text-lg ${prediction.random_forest.str === "Spam" ? "bg-red-500/10 text-red-300" : "bg-green-500/10 text-green-300"}`}>
                                                        Random Forest: {prediction.random_forest.str}
                                                    </div>
                                                    <div className={`p-2 rounded-lg font-semibold text-lg ${prediction.naive_bayes.str === "Spam" ? "bg-red-500/10 text-red-300" : "bg-green-500/10 text-green-300"}`}>
                                                        Naive Bayes: {prediction.naive_bayes.str}
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </CardContent>
                                </MotionCard>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Home;
