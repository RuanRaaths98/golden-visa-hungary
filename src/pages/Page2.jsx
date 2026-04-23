"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { Link } from "react-scroll"
import BlogSection from "./Blogs"

export default function GoldenVisaLanding() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    citizenship: "",
    investment: "",
    family: "",
    motivation: "",
  })

   const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState("");
  const [errors, setErrors] = useState({});

    const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    if (!formData.citizenship.trim()) newErrors.citizenship = "Citizenship is required";
    if (!formData.investment.trim()) newErrors.investment = "Investment is required";
    if (!formData.family.trim()) newErrors.family = "Family is required";
    if (!formData.motivation.trim()) newErrors.motivation = "Motivation is required";
    return newErrors;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors((prev) => ({
      ...prev,
      [name]: undefined,
    }));
  };
const onSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setResult("Please fill all fields.");
      return;
    }

    setIsSubmitting(true);
    setResult("Sending...");

    const form = new FormData();
    Object.keys(formData).forEach((key) => {
      form.append(key, formData[key]);
    });
    form.append("access_key", "56441580-4174-4ea9-b389-31e954d6ccc2");
    form.append("site_source", "Golden Visa HU Landing Page Submission");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: form,
      });

      const data = await response.json();

      if (data.success) {
        setResult("Form Submitted Successfully - Our Team Will Contact Within 24 Hours");
        setFormData({
          name: "",
          email: "",
          phone: "",
          citizenship: "",
          investment: "",
          family: "",
          motivation: "",
        });
        setErrors({});
         setTimeout(() => {
           window.location.href = "/successfully-submitted";
         }, 1000);
      } else {
        setResult(data.message || "Submission failed.");
      }
    } catch (error) {
      setResult("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => {
        setResult("");
      }, 5000);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
    hover: {
      y: -8,
      transition: {
        duration: 0.3,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  const benefits = [
    {
      title: "Complete European Freedom",
      description:
        "10-year renewable EU residence permit. Visa-free travel across 27 Schengen countries. Paris for lunch, Rome for dinner.",
    },
    {
      title: "Family Dynasty Builder",
      description:
        "One investment covers entire family. Children get EU education, resident rates. Generational wealth planning disguised as visa program.",
    },
    {
      title: "Business Empire Enabler",
      description:
        "Unlimited work authorization across Europe. Business development rights. Professional licensing access. Employable across 500 million Europeans.",
    },
    {
      title: "Health & Education Goldmine",
      description:
        "European healthcare access. University resident rates. Emergency medical coverage across 27 countries. European education at American state school prices.",
    },
    {
      title: "Wealth Building Platform",
      description:
        "Property purchase rights. European banking access. Investment liquidity maintenance. No tenant headaches, or property anxiety.",
    },
    {
      title: "Ultimate Protection",
      description:
        "EU legal system access. Consular services worldwide. Political stability hedge. Zero residency requirements - adapts to YOUR life.",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-amber-950/10 via-black to-black text-white overflow-hidden relative">
      {/* Header */}
       <div className="absolute inset-0 bg-gradient-radial from-amber-900/20 via-transparent to-transparent pointer-events-none"></div>
        <div className="relative z-10">
      <motion.header
        className="flex justify-between items-center px-8 py-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <motion.h1
          className="text-2xl font-bold tracking-wider"
          style={{
            fontFamily: "Instrument Serif, serif",
            color: "#D9B438",
          }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <span className="text-sm">HU </span>GOLDEN VISA
        </motion.h1>
        <Link to="form" offset={-100}>
        <motion.button
          className="px-6 py-3 rounded-full text-black font-semibold text-sm tracking-wide hidden lg:flex"
          style={{
            backgroundColor: "#D9B438",
            fontFamily: "Inter, sans-serif",
            letterSpacing: "-0.02em",
          }}
          whileHover={{
            scale: 1.05,
            boxShadow: "0 10px 30px rgba(217, 180, 56, 0.3)",
          }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.3 }}
        >
          SECURE CONSULTATION
        </motion.button>
        </Link>
      </motion.header>

      {/* Hero Section */}
      <motion.section
        className="text-center px-8 py-16 max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h2
          className="text-5xl md:text-6xl lg:text-7xl mb-8 leading-tight"
          style={{
            fontFamily: "Instrument Serif, serif",
            color: "#D9B438",
          }}
          variants={itemVariants}
        >
          Secure EU Residency Through Hungary’s Exclusive +-R5Million Investment Program
        </motion.h2>

        <motion.p
          className="text-xl mb-12 text-gray-300 max-w-2xl mx-auto"
          style={{
            fontFamily: "Inter, sans-serif",
            letterSpacing: "-0.02em",
          }}
          variants={itemVariants}
        >
          You invest +-R5Million of your own capital into a qualifying Hungarian fund. In return, you receive full EU residency. No Portuguese complications, no gimmicks.
        </motion.p>

        <motion.h3
          className="text-3xl md:text-4xl mb-8"
          style={{
            fontFamily: "Instrument Serif, serif",
            color: "#D9B438",
          }}
          variants={itemVariants}
        >
          Why Hungary Is Europe's ONLY Sensible Golden Visa Option
        </motion.h3>
          <Link to="form" offset={-100}>
        <motion.button
          className="px-8 py-4 rounded-full text-black font-bold text-lg mb-16"
          style={{
            backgroundColor: "#D9B438",
            fontFamily: "Inter, sans-serif",
            letterSpacing: "-0.02em",
          }}
          variants={itemVariants}
          whileHover={{
            scale: 1.05,
            boxShadow: "0 15px 40px rgba(217, 180, 56, 0.4)",
          }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.3 }}
        >
          GET EXCLUSIVE ACCESS
        </motion.button>
        </Link>
      </motion.section>

      {/* Pricing Section */}
      <motion.section
        className="text-center px-8 py-16 max-w-3xl mx-auto"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false}}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="border border-gray-700 rounded-3xl  p-5 lg:p-12 bg-gradient-to-b from-gray-900/50 to-black/50 backdrop-blur-sm">
          <motion.h3
            className="text-6xl md:text-7xl mb-6"
            style={{
              fontFamily: "Instrument Serif, serif",
              color: "#D9B438",
            }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            +-R5Million
          </motion.h3>
          <motion.p
            className="lg:text-lg text-gray-300 mb-8 max-w-xl mx-auto leading-relaxed"
            style={{
              fontFamily: "Inter, sans-serif",
              letterSpacing: "-0.02em",
            }}
          >
            You put up +-R5Million of your own money into a qualifying Hungarian investment fund. That's your capital, not ours. After 5 years, it comes back to you. Meanwhile, you hold full EU residency. Other programs charge R10Million+ for the same result.
          </motion.p>
          <Link to="form" offset={-100}>
          <motion.button
            className="px-8 py-4 rounded-full text-black font-bold text-lg"
            style={{
              backgroundColor: "#D9B438",
              fontFamily: "Inter, sans-serif",
              letterSpacing: "-0.02em",
            }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 15px 40px rgba(217, 180, 56, 0.4)",
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            CLAIM YOUR SPOT
          </motion.button>
          </Link>
        </div>
      </motion.section>

      {/* Benefits Grid */}
      <motion.section
        className="px-8 py-16 max-w-7xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false}}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              className="border border-gray-700 rounded-2xl p-8 bg-gradient-to-b from-gray-900/30 to-black/30 backdrop-blur-sm"
              variants={cardVariants}
              whileHover="hover"
            >
              <h4
                className="text-2xl mb-4"
                style={{
                  fontFamily: "Instrument Serif, serif",
                  color: "#D9B438",
                }}
              >
                {benefit.title}
              </h4>
              <p
                className="text-gray-300 leading-relaxed"
                style={{
                  fontFamily: "Inter, sans-serif",
                  letterSpacing: "-0.02em",
                }}
              >
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Consultation Form */}
      <motion.section
      className="px-5 lg:px-8 py-16 max-w-2xl mx-auto"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="border border-gray-700 rounded-3xl p-6 lg:p-12 bg-gradient-to-b from-gray-900/50 to-black/50 backdrop-blur-sm" name="form">
        <motion.h3
          className="text-4xl md:text-5xl text-center mb-4"
          style={{
            fontFamily: "Instrument Serif, serif",
            color: "#D9B438",
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Exclusive Consultation
        </motion.h3>
        <motion.p
          className="text-center text-gray-300 mb-4"
          style={{
            fontFamily: "Inter, sans-serif",
            letterSpacing: "-0.02em",
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Confidential Investor Form
        </motion.p>
        <motion.p
          className="text-center text-amber-400/80 text-sm mb-8 border border-amber-900/40 rounded-2xl px-4 py-3 bg-amber-950/20"
          style={{ fontFamily: "Inter, sans-serif", letterSpacing: "-0.02em" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          <strong>Important:</strong> This is an investment visa. You are required to invest +-R5Million of your own funds into a qualifying Hungarian fund. We guide you through the process. We do not provide, lend, or supplement the capital.
        </motion.p>

        <form className="space-y-6" onSubmit={onSubmit} autoComplete="off">
          <motion.input
            type="text"
            name="name"
            placeholder="Enter Your Name"
            value={formData.name}
            onChange={handleInputChange}
            className={`w-full px-6 py-4 bg-transparent border ${errors.name ? "border-red-500" : "border-gray-600"} rounded-full text-white placeholder-gray-400 focus:border-yellow-500 focus:outline-none transition-colors duration-300`}
            style={{
              fontFamily: "Inter, sans-serif",
              letterSpacing: "-0.02em",
            }}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileFocus={{ scale: 1.02 }}
          />
          {errors.name && <div className="text-red-400 text-sm">{errors.name}</div>}

          <motion.input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleInputChange}
            className={`w-full px-6 py-4 bg-transparent border ${errors.email ? "border-red-500" : "border-gray-600"} rounded-full text-white placeholder-gray-400 focus:border-yellow-500 focus:outline-none transition-colors duration-300`}
            style={{
              fontFamily: "Inter, sans-serif",
              letterSpacing: "-0.02em",
            }}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.5 }}
            whileFocus={{ scale: 1.02 }}
          />
          {errors.email && <div className="text-red-400 text-sm">{errors.email}</div>}

          <motion.input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleInputChange}
            className={`w-full px-6 py-4 bg-transparent border ${errors.phone ? "border-red-500" : "border-gray-600"} rounded-full text-white placeholder-gray-400 focus:border-yellow-500 focus:outline-none transition-colors duration-300`}
            style={{
              fontFamily: "Inter, sans-serif",
              letterSpacing: "-0.02em",
            }}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.6 }}
            whileFocus={{ scale: 1.02 }}
          />
          {errors.phone && <div className="text-red-400 text-sm">{errors.phone}</div>}

          <motion.input
            type="text"
            name="citizenship"
            placeholder="Current Citizenship"
            value={formData.citizenship}
            onChange={handleInputChange}
            className={`w-full px-6 py-4 bg-transparent border ${errors.citizenship ? "border-red-500" : "border-gray-600"} rounded-full text-white placeholder-gray-400 focus:border-yellow-500 focus:outline-none transition-colors duration-300`}
            style={{
              fontFamily: "Inter, sans-serif",
              letterSpacing: "-0.02em",
            }}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.7 }}
            whileFocus={{ scale: 1.02 }}
          />
          {errors.citizenship && <div className="text-red-400 text-sm">{errors.citizenship}</div>}

          <motion.select
            name="investment"
            value={formData.investment}
            onChange={handleInputChange}
            className={`w-full px-6 py-4 bg-transparent border ${errors.investment ? "border-red-500" : "border-gray-600"} rounded-full text-white focus:border-yellow-500 focus:outline-none transition-colors duration-300`}
            style={{
              fontFamily: "Inter, sans-serif",
              letterSpacing: "-0.02em",
            }}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.8 }}
            whileFocus={{ scale: 1.02 }}
          >
            <option value="" className="bg-black">
              Investment Capital
            </option>
            <option value="+-R5Million - +-R10Million" className="bg-black">
              +-R5Million - +-R10Million
            </option>
            <option value="+-R10Million - +-R15Million" className="bg-black">
              +-R10Million - +-R15Million
            </option>
            <option value="R15,000,000+" className="bg-black">
              R15Million+
            </option>
          </motion.select>
          {errors.investment && <div className="text-red-400 text-sm">{errors.investment}</div>}

          <motion.select
            name="family"
            value={formData.family}
            onChange={handleInputChange}
            className={`w-full px-6 py-4 bg-transparent border ${errors.family ? "border-red-500" : "border-gray-600"} rounded-full text-white focus:border-yellow-500 focus:outline-none transition-colors duration-300`}
            style={{
              fontFamily: "Inter, sans-serif",
              letterSpacing: "-0.02em",
            }}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.9 }}
            whileFocus={{ scale: 1.02 }}
          >
            <option value="" className="bg-black">
              Family Members to Include
            </option>
            <option value="1" className="bg-black">
              Just Me
            </option>
            <option value="2-3" className="bg-black">
              2-3 Family Members
            </option>
            <option value="4+" className="bg-black">
              4+ Family Members
            </option>
          </motion.select>
          {errors.family && <div className="text-red-400 text-sm">{errors.family}</div>}

          <motion.select
            name="motivation"
            value={formData.motivation}
            onChange={handleInputChange}
            className={`w-full px-6 py-4 bg-transparent border ${errors.motivation ? "border-red-500" : "border-gray-600"} rounded-full text-white focus:border-yellow-500 focus:outline-none transition-colors duration-300`}
            style={{
              fontFamily: "Inter, sans-serif",
              letterSpacing: "-0.02em",
            }}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 1.0 }}
            whileFocus={{ scale: 1.02 }}
          >
            <option value="" className="bg-black">
              Primary Motivation
            </option>
            <option value="business" className="bg-black">
              Business Expansion
            </option>
            <option value="education" className="bg-black">
              Education Access
            </option>
            <option value="lifestyle" className="bg-black">
              Lifestyle Enhancement
            </option>
            <option value="security" className="bg-black">
              Political Security
            </option>
          </motion.select>
          {errors.motivation && <div className="text-red-400 text-sm">{errors.motivation}</div>}

          <motion.button
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            type="submit"
            disabled={isSubmitting}
            whileHover={{
              scale: 1.02,
              boxShadow: "0 15px 40px rgba(217, 180, 56, 0.4)",
            }}
            style={{
              backgroundColor: "#D9B438",
              fontFamily: "Inter, sans-serif",
              letterSpacing: "-0.02em",
            }}
            className={`w-full px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 ${
              isSubmitting ? "bg-green-500 text-black" : "bg-teal-500 hover:bg-teal-400 text-black"
            }`}
          >
            {isSubmitting ? "✓ Your Form Has Been Submitted" : "Book Your Private Consultation"}
          </motion.button>
          {result && (
            <div className="text-center text-yellow-300 mt-4">{result}</div>
          )}
        </form>
      </div>
    </motion.section>
        <BlogSection/>
      {/* Footer CTA */}
      <motion.section
        className="px-8 py-16 max-w-4xl mx-auto text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false}}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="border border-gray-700 rounded-3xl p-6 lg:p-12 bg-gradient-to-b from-gray-900/30 to-black/30 backdrop-blur-sm">
          <motion.h3
            className="text-3xl md:text-4xl mb-8"
            style={{
              fontFamily: "Instrument Serif, serif",
              color: "#D9B438",
            }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            Secure Your Golden Visa Today. Tomorrow Might Be Too Late.
          </motion.h3>
          <Link to="form" offset={-100}>
          <motion.button
            className="px-8 py-4 rounded-full text-black font-bold lg:text-lg"
            style={{
              backgroundColor: "#D9B438",
              fontFamily: "Inter, sans-serif",
              letterSpacing: "-0.02em",
            }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 15px 40px rgba(217, 180, 56, 0.4)",
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            CLAIM YOUR SPOT
          </motion.button>
          </Link>
        </div>
      </motion.section>
      </div>
    </div>
    
  )
}
