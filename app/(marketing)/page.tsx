// app/(marketing)/page.tsx - Gen Z Focused Redesign
'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Header from './header';
import Footer from './footer';
import LoginModal from '@/components/auth/login-modal';
import SignupModal from '@/components/auth/signup-modal';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
    Heart,
    Users,
    Shield,
    ArrowRight,
    Star,
    Zap,
    Search,
    TrendingUp,
    MessageCircle,
    CheckCircle,
    Globe,
    Lock,
    Smartphone,
    Timer,
    Target,
    Verified
} from 'lucide-react';

export default function Home() {
    const [mounted, setMounted] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [showSignupModal, setShowSignupModal] = useState(false);
    const [klosrId, setKlosrId] = useState('');
    const [isSearching, setIsSearching] = useState(false);

    const { scrollYProgress } = useScroll();
    const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleStatusCheck = async () => {
        if (klosrId.trim()) {
            setIsSearching(true);
            await new Promise(resolve => setTimeout(resolve, 1500));
            setIsSearching(false);
            console.log('Checking status for:', klosrId);
        }
    };

    const switchToSignup = () => {
        setShowLoginModal(false);
        setShowSignupModal(true);
    };

    const switchToLogin = () => {
        setShowSignupModal(false);
        setShowLoginModal(true);
    };

    if (!mounted) return null;

    return (
        <div className="min-h-screen bg-white">
            <Header onLoginClick={() => setShowLoginModal(true)} onSignupClick={() => setShowSignupModal(true)} />

            {/* Hero Section - Hinge-inspired clean design */}
            <section className="relative pt-16 sm:pt-24 pb-12 sm:pb-16 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Status Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-8"
                    >
                        <Badge className="px-3 py-1.5 bg-violet-100 text-violet-700 border-violet-200 text-xs font-medium">
                            <Timer className="w-3 h-3 mr-1.5" />
                            Relationship contracts in 60 seconds
                        </Badge>
                    </motion.div>

                    {/* Main Headline */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                    >
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 text-gray-900 leading-tight">
                            Define your{' '}
                            <span className="bg-gradient-to-r from-violet-600 to-pink-600 bg-clip-text text-transparent">
                                relationship
                            </span>
                            <br />
                            before it defines you
                        </h1>
                    </motion.div>

                    {/* Subtitle */}
                    <motion.p
                        className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                    >
                        Clear boundaries. Honest communication. Healthier connections.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        className="flex flex-col sm:flex-row gap-3 justify-center mb-12"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                    >
                        <Button
                            size="lg"
                            onClick={() => setShowSignupModal(true)}
                            className="px-8 py-3 text-base bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 border-0"
                        >
                            Get started
                            <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>

                        <Button
                            variant="outline"
                            size="lg"
                            onClick={() => setShowLoginModal(true)}
                            className="px-8 py-3 text-base border-2 border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 bg-white transition-all duration-300"
                        >
                            Sign in
                        </Button>
                    </motion.div>

                    {/* Status Check */}
                    <motion.div
                        className="max-w-lg mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7, duration: 0.6 }}
                    >
                        <div className="text-center mb-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                Check Relationship Status
                            </h3>
                            <p className="text-sm text-gray-500">
                                Enter someone's KLOSR ID to see their current relationship status
                            </p>
                        </div>

                        <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                            <div className="space-y-4">
                                <div className="relative">
                                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />

                                    <Input
                                        placeholder="KLOSR123456"
                                        value={klosrId}
                                        onChange={(e) => setKlosrId(e.target.value.toUpperCase())}
                                        className="pl-12 pr-4 h-12 text-base 
             border-2 border-violet-400 
             focus:border-violet-400 focus:ring-4 focus:ring-violet-100
             bg-white rounded-xl transition-all duration-200
             placeholder:text-gray-400 text-gray-500
             outline-none focus:outline-none"
                                        onKeyDown={(e) => e.key === 'Enter' && handleStatusCheck()}
                                        maxLength={12}
                                    />

                                    {klosrId && (
                                        <motion.button
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            onClick={() => setKlosrId('')}
                                            className="absolute right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 bg-gray-300 hover:bg-gray-400 rounded-full flex items-center justify-center transition-colors"
                                        >
                                            <span className="text-white text-xs">×</span>
                                        </motion.button>
                                    )}
                                </div>

                                <Button
                                    onClick={handleStatusCheck}
                                    disabled={!klosrId.trim() || isSearching}
                                    className="w-full h-12 text-base font-medium bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 disabled:from-gray-300 disabled:to-gray-300 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:cursor-not-allowed"
                                >
                                    {isSearching ? (
                                        <div className="flex items-center gap-2">
                                            <motion.div
                                                animate={{ rotate: 360 }}
                                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                                            />
                                            <span>Checking...</span>
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-2">
                                            <Search className="w-5 h-5" />
                                            <span>Check Status</span>
                                        </div>
                                    )}
                                </Button>
                            </div>

                            {/* Example/Help Text */}
                            <div className="mt-4 pt-4 border-t border-gray-200">
                                <div className="flex items-start gap-3">
                                    <div className="w-6 h-6 bg-violet-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <span className="text-violet-600 text-xs font-bold">?</span>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-600 leading-relaxed">
                                            KLOSR IDs are unique 8-12 character codes. You can find yours in your profile settings after signing up.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Success/Error States */}
                        <AnimatePresence>
                            {/* You can add result states here */}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-12 sm:py-16 px-4 bg-gray-50">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                            Built for modern relationships
                        </h2>
                        <p className="text-gray-600">Everything you need for healthy connections</p>
                    </motion.div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            {
                                icon: Timer,
                                title: "Quick setup",
                                description: "Create relationship agreements in under a minute",
                                gradient: "from-blue-500 to-cyan-500"
                            },
                            {
                                icon: Shield,
                                title: "Privacy focused",
                                description: "Your data stays private with end-to-end encryption",
                                gradient: "from-green-500 to-emerald-500"
                            },
                            {
                                icon: Target,
                                title: "Clear boundaries",
                                description: "Define expectations before they become problems",
                                gradient: "from-violet-500 to-purple-500"
                            },
                            {
                                icon: Verified,
                                title: "Verified profiles",
                                description: "Connect with confidence through verified accounts",
                                gradient: "from-pink-500 to-rose-500"
                            },
                            {
                                icon: MessageCircle,
                                title: "Smart matching",
                                description: "Find compatible people who share your values",
                                gradient: "from-orange-500 to-red-500"
                            },
                            {
                                icon: TrendingUp,
                                title: "Relationship insights",
                                description: "Track compatibility and growth over time",
                                gradient: "from-indigo-500 to-blue-500"
                            }
                        ].map((feature, index) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <Card className="p-5 h-full bg-white border-gray-200 hover:shadow-md transition-shadow duration-300">
                                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${feature.gradient} flex items-center justify-center mb-3`}>
                                        <feature.icon className="w-5 h-5 text-white" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                                    <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-12 sm:py-16 px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { number: "12K+", label: "Active users", icon: Users },
                            { number: "28K+", label: "Contracts created", icon: Heart },
                            { number: "97%", label: "Success rate", icon: Star },
                            { number: "24/7", label: "Support", icon: MessageCircle },
                        ].map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="text-center"
                            >
                                <div className="w-12 h-12 bg-gradient-to-r from-violet-500 to-pink-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                                    <stat.icon className="w-6 h-6 text-white" />
                                </div>
                                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.number}</div>
                                <div className="text-sm text-gray-600">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How it works */}
            <section className="py-12 sm:py-16 px-4 bg-gray-50">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                            How KLOSR works
                        </h2>
                        <p className="text-gray-600">Three simple steps to better relationships</p>
                    </motion.div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {[
                            {
                                step: "1",
                                title: "Sign up",
                                description: "Create your profile and set your relationship preferences",
                                icon: Smartphone
                            },
                            {
                                step: "2",
                                title: "Create contract",
                                description: "Define your boundaries and expectations in minutes",
                                icon: Lock
                            },
                            {
                                step: "3",
                                title: "Connect safely",
                                description: "Share your KLOSR ID and build healthier relationships",
                                icon: Globe
                            }
                        ].map((item, index) => (
                            <motion.div
                                key={item.step}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                className="text-center"
                            >
                                <div className="w-12 h-12 bg-gradient-to-r from-violet-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-white font-semibold text-sm">{item.step}</span>
                                </div>
                                <div className="flex items-center justify-center gap-2 mb-3">
                                    <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                                    <item.icon className="w-5 h-5 text-gray-500" />
                                </div>
                                <p className="text-sm text-gray-600 leading-relaxed max-w-xs mx-auto">{item.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-16 sm:py-20 px-4 bg-gradient-to-r from-violet-600 to-purple-600">
                <div className="max-w-3xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                            Ready to redefine relationships?
                        </h2>
                        <p className="text-lg text-violet-100 mb-8 leading-relaxed">
                            Join thousands who've already created healthier connections with clear communication.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <Button
                                size="lg"
                                onClick={() => setShowSignupModal(true)}
                                className="px-8 py-3 text-base bg-white text-violet-600 hover:bg-gray-50 shadow-lg hover:shadow-xl transition-all duration-300 border-0"
                            >
                                Start for free
                                <CheckCircle className="ml-2 w-4 h-4" />
                            </Button>

                            <Button
                                size="lg"
                                className="px-8 py-3 text-base border-2 border-white text-white hover:bg-white/10 hover:border-white/80 transition-all duration-300 bg-transparent"
                            >
                                Learn more
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>

            <Footer />

            {/* Auth Modals */}
            <AnimatePresence>
                {showLoginModal && (
                    <LoginModal
                        isOpen={showLoginModal}
                        onClose={() => setShowLoginModal(false)}
                        onSwitchToSignup={switchToSignup}
                    />
                )}
                {showSignupModal && (
                    <SignupModal
                        isOpen={showSignupModal}
                        onClose={() => setShowSignupModal(false)}
                        onSwitchToLogin={switchToLogin}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
