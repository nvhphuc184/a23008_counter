"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Plus,
  Minus,
  Chrome,
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  Calculator,
  Users,
  Database,
  RefreshCw,
  User,
  Lightbulb,
} from "lucide-react"

interface CounterState {
  [key: string]: number
}

export default function EJBPresentation() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [statefulCounters, setStatefulCounters] = useState<CounterState>({
    chrome: 22,
    firefox: 15,
    safari: 17,
  })
  const [statelessCounter, setStatelessCounter] = useState(0)
  const [animateShake, setAnimateShake] = useState(false)

  const totalSlides = 6

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  }

  const incrementStateful = (client: string) => {
    setStatefulCounters((prev) => ({
      ...prev,
      [client]: prev[client] + 1,
    }))
    setAnimateShake(true)
    setTimeout(() => setAnimateShake(false), 300)
  }

  const decrementStateful = (client: string) => {
    setStatefulCounters((prev) => ({
      ...prev,
      [client]: prev[client] - 1,
    }))
    setAnimateShake(true)
    setTimeout(() => setAnimateShake(false), 300)
  }

  const incrementStateless = () => {
    setStatelessCounter(1)
    setAnimateShake(true)
    setTimeout(() => {
      setStatelessCounter(0)
      setAnimateShake(false)
    }, 1000)
  }

  const decrementStateless = () => {
    setStatelessCounter(-1)
    setAnimateShake(true)
    setTimeout(() => {
      setStatelessCounter(0)
      setAnimateShake(false)
    }, 1000)
  }

  const slideVariants = {
    enter: { opacity: 0, y: 20 },
    center: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  }

  const staggerItem = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  const SlideContent = ({ slideIndex }: { slideIndex: number }) => {
    switch (slideIndex) {
      case 0:
        return (
          <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-12 bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-12">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-8xl mb-6"
            >
              ☕🐠🌐
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-4"
            >
              <div className="text-sm text-blue-600 font-medium tracking-wide uppercase">
                JDK 21 • GlassFish 7.0.25 • NetBeans 26
              </div>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-6xl font-bold text-slate-800 leading-tight"
            >
              <span className="highlight-keyword">Stateful</span> vs{" "}
              <span className="highlight-keyword">Stateless</span> EJB
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-xl text-slate-600 max-w-2xl leading-relaxed"
            >
              Hiểu sự khác biệt qua ví dụ Counter ++/--
            </motion.p>
          </div>
        )

      case 1:
        return (
          <div className="space-y-12 p-8">
            <motion.h2
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl font-bold text-center text-slate-800 mb-16"
            >
              💡 Khái niệm
            </motion.h2>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="show"
              className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto"
            >
              <motion.div
                variants={staggerItem}
                className="powerpoint-card rounded-2xl p-8 border-l-4 border-l-blue-500"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <RefreshCw className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-blue-600">🔄 Stateless EJB</h3>
                </div>
                <div className="space-y-4">
                  <p className="text-lg text-slate-700 leading-relaxed">
                    <span className="font-semibold">Không lưu trạng thái</span>, mỗi lần gọi như mới
                  </p>
                  <div className="bg-blue-50 p-4 rounded-xl border border-blue-200 relative">
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                      <Lightbulb className="h-3 w-3 text-white" />
                    </div>
                    <div className="flex items-center gap-3 mb-2">
                      <Calculator className="h-5 w-5 text-blue-600" />
                      <span className="font-medium text-blue-800">Ví dụ dễ hiểu: Máy tính bỏ túi</span>
                    </div>
                    <p className="text-sm text-blue-700">
                      Bấm phép tính xong → quên luôn kết quả → lần sau bắt đầu từ đầu
                    </p>
                    <div className="mt-2 text-xs text-blue-600 italic">💬 Tiết kiệm bộ nhớ, phù hợp API đơn giản</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                variants={staggerItem}
                className="powerpoint-card rounded-2xl p-8 border-l-4 border-l-purple-500"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <User className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-purple-600">💾 Stateful EJB</h3>
                </div>
                <div className="space-y-4">
                  <p className="text-lg text-slate-700 leading-relaxed">
                    <span className="font-semibold">Lưu trạng thái riêng</span> cho từng client
                  </p>
                  <div className="bg-purple-50 p-4 rounded-xl border border-purple-200 relative">
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                      <Lightbulb className="h-3 w-3 text-white" />
                    </div>
                    <div className="flex items-center gap-3 mb-2">
                      <ShoppingCart className="h-5 w-5 text-purple-600" />
                      <span className="font-medium text-purple-800">Ví dụ dễ hiểu: Giỏ hàng online</span>
                    </div>
                    <p className="text-sm text-purple-700">
                      Mỗi người có giỏ riêng → nhớ sản phẩm đã chọn → không bị lẫn lộn
                    </p>
                    <div className="mt-2 text-xs text-purple-600 italic">
                      💬 Cá nhân hóa cao, phù hợp ứng dụng phức tạp
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-12 p-8">
            <motion.h2
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl font-bold text-center text-slate-800 mb-16"
            >
              🏗️ Kiến trúc
            </motion.h2>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="show"
              className="max-w-5xl mx-auto space-y-8"
            >
              {/* Clients */}
              <motion.div variants={staggerItem} className="powerpoint-card rounded-2xl p-8">
                <div className="text-center mb-6">
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <Users className="h-6 w-6 text-blue-600" />
                    <span className="text-xl font-bold text-blue-600">Clients (Chrome, Firefox, Safari)</span>
                  </div>
                  <div className="flex justify-center gap-8">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                        <Chrome className="h-8 w-8 text-blue-600" />
                      </div>
                      <span className="text-sm font-medium">Chrome</span>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-2">
                        <div className="w-8 h-8 bg-orange-500 rounded"></div>
                      </div>
                      <span className="text-sm font-medium">Firefox</span>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-2">
                        <div className="w-8 h-8 bg-purple-500 rounded"></div>
                      </div>
                      <span className="text-sm font-medium">Safari</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Arrow */}
              <div className="flex justify-center">
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  className="text-4xl"
                >
                  ⬇️
                </motion.div>
              </div>

              {/* EJB Container */}
              <motion.div variants={staggerItem} className="powerpoint-card rounded-2xl p-8">
                <div className="text-center mb-8">
                  <div className="flex items-center justify-center gap-3 mb-6">
                    <Database className="h-6 w-6 text-purple-600" />
                    <span className="text-xl font-bold text-purple-600">EJB Container</span>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-blue-50 p-6 rounded-xl border border-blue-200 text-center relative">
                    <div className="absolute -top-3 -right-3 bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                      💬 Tiết kiệm tài nguyên
                    </div>
                    <RefreshCw className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                    <h4 className="font-bold text-blue-600 text-lg mb-2">Stateless Bean Pool</h4>
                    <p className="text-sm text-blue-700">Dùng chung, không nhớ gì</p>
                  </div>

                  <div className="bg-purple-50 p-6 rounded-xl border border-purple-200 text-center relative">
                    <div className="absolute -top-3 -right-3 bg-purple-500 text-white text-xs px-2 py-1 rounded-full">
                      💬 Cá nhân hóa cao
                    </div>
                    <User className="h-8 w-8 text-purple-600 mx-auto mb-3" />
                    <h4 className="font-bold text-purple-600 text-lg mb-2">Stateful Bean Instances</h4>
                    <p className="text-sm text-purple-700">Mỗi client có instance riêng</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        )

      case 3:
        return (
          <motion.div
            className={`space-y-12 p-8 ${animateShake ? "animate-pulse" : ""}`}
            animate={animateShake ? { x: [0, -2, 2, -2, 2, 0] } : {}}
            transition={{ duration: 0.3 }}
          >
            <motion.h2
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl font-bold text-center text-slate-800 mb-16"
            >
              🎮 Demo Counter ++/--
            </motion.h2>

            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 bg-yellow-50 border border-yellow-200 rounded-full px-4 py-2 text-sm text-yellow-800">
                <span>💡</span>
                <span>Mỗi lần click = 1 lần gọi EJB → màn hình giật nhẹ để mô phỏng</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 max-w-7xl mx-auto">
              {/* Stateful Counter */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="powerpoint-card rounded-2xl p-8"
              >
                <h3 className="text-2xl font-bold text-purple-600 text-center mb-8 flex items-center justify-center gap-3">
                  <User className="h-6 w-6" />💾 Stateful Counter
                </h3>
                <p className="text-center text-slate-600 mb-6">Mỗi client có bộ đếm riêng</p>

                <div className="space-y-4">
                  {Object.entries(statefulCounters).map(([client, count]) => (
                    <div
                      key={client}
                      className="flex items-center justify-between p-4 bg-purple-50 rounded-xl border border-purple-200"
                    >
                      <div className="flex items-center gap-3">
                        <Chrome className="h-6 w-6 text-blue-500" />
                        <span className="font-medium capitalize text-lg">{client}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => decrementStateful(client)}
                          className="w-10 h-10 p-0 rounded-full hover:bg-purple-100"
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <motion.div
                          key={count}
                          initial={{ scale: 1.2, backgroundColor: "#f3e8ff" }}
                          animate={{ scale: 1, backgroundColor: "#e9d5ff" }}
                          transition={{ duration: 0.2 }}
                          className="w-12 h-12 flex items-center justify-center bg-purple-100 rounded-full text-xl font-bold text-purple-700"
                        >
                          {count}
                        </motion.div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => incrementStateful(client)}
                          className="w-10 h-10 p-0 rounded-full hover:bg-purple-100"
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Stateless Counter */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="powerpoint-card rounded-2xl p-8"
              >
                <h3 className="text-2xl font-bold text-blue-600 text-center mb-8 flex items-center justify-center gap-3">
                  <RefreshCw className="h-6 w-6" />🔄 Stateless Counter
                </h3>
                <p className="text-center text-slate-600 mb-6">Luôn reset về 0 sau mỗi lần gọi</p>

                <div className="flex items-center justify-center p-8">
                  <div className="flex items-center gap-6">
                    <Button
                      size="lg"
                      variant="outline"
                      onClick={decrementStateless}
                      className="w-16 h-16 p-0 rounded-full bg-transparent hover:bg-blue-50"
                    >
                      <Minus className="h-6 w-6" />
                    </Button>
                    <motion.div
                      key={statelessCounter}
                      initial={{ scale: 1.5, opacity: 0, rotate: 10 }}
                      animate={{ scale: 1, opacity: 1, rotate: 0 }}
                      className="w-20 h-20 flex items-center justify-center bg-blue-100 rounded-full text-2xl font-bold text-blue-700 border-4 border-blue-200"
                    >
                      {statelessCounter}
                    </motion.div>
                    <Button
                      size="lg"
                      variant="outline"
                      onClick={incrementStateless}
                      className="w-16 h-16 p-0 rounded-full bg-transparent hover:bg-blue-50"
                    >
                      <Plus className="h-6 w-6" />
                    </Button>
                  </div>
                </div>
                <div className="text-center text-sm text-blue-600 bg-blue-50 p-3 rounded-lg">
                  💡 Hiện 1 giây rồi reset về 0 (mô phỏng không lưu trạng thái)
                </div>
              </motion.div>
            </div>
          </motion.div>
        )

      case 4:
        return (
          <div className="space-y-12 p-8">
            <motion.h2
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl font-bold text-center text-slate-800 mb-16"
            >
              📊 Bảng so sánh
            </motion.h2>

            <div className="max-w-5xl mx-auto">
              <div className="powerpoint-card rounded-2xl p-8 overflow-hidden">
                <table className="w-full text-lg">
                  <thead>
                    <tr className="border-b-2 border-slate-200">
                      <th className="text-left p-6 font-bold text-slate-800 text-xl">Đặc điểm</th>
                      <th className="text-center p-6">
                        <Badge className="bg-blue-100 text-blue-700 text-lg px-6 py-3 rounded-full">🔄 Stateless</Badge>
                      </th>
                      <th className="text-center p-6">
                        <Badge className="bg-purple-100 text-purple-700 text-lg px-6 py-3 rounded-full">
                          💾 Stateful
                        </Badge>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <motion.tr
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                      className="border-b border-slate-100 hover:bg-slate-50"
                    >
                      <td className="p-6 font-semibold text-slate-700">Lưu trạng thái</td>
                      <td className="text-center p-6 text-3xl">❌</td>
                      <td className="text-center p-6 text-3xl">✅</td>
                    </motion.tr>
                    <motion.tr
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 }}
                      className="border-b border-slate-100 hover:bg-slate-50"
                    >
                      <td className="p-6 font-semibold text-slate-700">Bean dùng chung</td>
                      <td className="text-center p-6 text-3xl">✅</td>
                      <td className="text-center p-6 text-3xl">❌</td>
                    </motion.tr>
                    <motion.tr
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 }}
                      className="border-b border-slate-100 hover:bg-slate-50"
                    >
                      <td className="p-6 font-semibold text-slate-700">Hiệu suất</td>
                      <td className="text-center p-6 text-3xl">⚡</td>
                      <td className="text-center p-6 text-3xl">🐌</td>
                    </motion.tr>
                    <motion.tr
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 }}
                      className="hover:bg-slate-50"
                    >
                      <td className="p-6 font-semibold text-slate-700">Ứng dụng thường gặp</td>
                      <td className="text-center p-6">
                        <div className="flex flex-col items-center gap-2">
                          <Calculator className="h-6 w-6 text-blue-600" />
                          <span className="text-sm font-medium">API, dịch vụ tính toán</span>
                        </div>
                      </td>
                      <td className="text-center p-6">
                        <div className="flex flex-col items-center gap-2">
                          <ShoppingCart className="h-6 w-6 text-purple-600" />
                          <span className="text-sm font-medium">Giỏ hàng, session login</span>
                        </div>
                      </td>
                    </motion.tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )

      case 5:
        return (
          <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-12 bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-12">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-8xl mb-8"
            >
              🎯
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-5xl font-bold text-slate-800 mb-8"
            >
              Kết luận
            </motion.h2>
            <motion.div variants={staggerContainer} initial="hidden" animate="show" className="space-y-8 max-w-4xl">
              <motion.div variants={staggerItem} className="text-2xl leading-relaxed">
                🎯 <span className="font-bold text-purple-600 bg-purple-100 px-4 py-2 rounded-full">Stateful</span>
                <span className="mx-3">nhớ trạng thái cho từng client</span>
              </motion.div>
              <motion.div variants={staggerItem} className="text-2xl leading-relaxed">
                🎯 <span className="font-bold text-blue-600 bg-blue-100 px-4 py-2 rounded-full">Stateless</span>
                <span className="mx-3">không nhớ gì cả, nhẹ và hiệu quả hơn</span>
              </motion.div>
              <motion.div
                variants={staggerItem}
                className="text-xl text-slate-700 font-semibold bg-white p-6 rounded-2xl shadow-lg"
              >
                💡 Lựa chọn theo nhu cầu ứng dụng!
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="text-lg text-slate-600 mt-8"
            >
              🙏 Cảm ơn đã theo dõi
            </motion.div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Slide Container */}
      <div className="relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3 }}
            className="min-h-screen p-8 slide-content"
          >
            <SlideContent slideIndex={currentSlide} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Controls */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-4 bg-white/95 backdrop-blur-sm rounded-full px-6 py-3 shadow-xl border border-slate-200">
        <Button
          variant="outline"
          size="sm"
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="rounded-full bg-transparent"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        <div className="flex gap-2">
          {Array.from({ length: totalSlides }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`w-3 h-3 rounded-full transition-all ${
                i === currentSlide ? "bg-blue-500 scale-125" : "bg-slate-300 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={nextSlide}
          disabled={currentSlide === totalSlides - 1}
          className="rounded-full bg-transparent"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>

        <div className="ml-2 text-sm text-slate-600 font-medium">
          {currentSlide + 1} / {totalSlides}
        </div>
      </div>
    </div>
  )
}
