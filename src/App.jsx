import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { 
  Truck, 
  Package, 
  MapPin, 
  Clock, 
  TrendingUp, 
  Zap, 
  Globe, 
  BarChart3, 
  Users, 
  Shield, 
  Smartphone,
  Bot,
  Leaf,
  CreditCard,
  Eye,
  AlertTriangle,
  CheckCircle,
  XCircle
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import './App.css'

import warehouseAutomation from './assets/warehouse-automation.webp'
import supplyChainDashboard from './assets/supply-chain-dashboard.jpg'
import fleetManagement from './assets/fleet-management.webp'
import deliveryTrucks from './assets/delivery-trucks.jpg'

const deliveryData = [
  { time: '00:00', deliveries: 12, efficiency: 85 },
  { time: '04:00', deliveries: 8, efficiency: 92 },
  { time: '08:00', deliveries: 45, efficiency: 88 },
  { time: '12:00', deliveries: 67, efficiency: 94 },
  { time: '16:00', deliveries: 52, efficiency: 91 },
  { time: '20:00', deliveries: 38, efficiency: 89 }
]

const regionData = [
  { region: 'North America', volume: 2400, growth: 12 },
  { region: 'South America', volume: 1800, growth: 25 },
  { region: 'Europe', volume: 1200, growth: 8 },
  { region: 'Asia Pacific', volume: 3200, growth: 35 }
]

const liveDeliveries = [
  { id: 'DEL001', status: 'in-transit', location: 'São Paulo, BR', eta: '14:30', progress: 75 },
  { id: 'DEL002', status: 'delivered', location: 'Mexico City, MX', eta: 'Completed', progress: 100 },
  { id: 'DEL003', status: 'delayed', location: 'Bogotá, CO', eta: '16:45', progress: 45 },
  { id: 'DEL004', status: 'in-transit', location: 'Lima, PE', eta: '15:20', progress: 60 }
]

const aiInsights = [
  "AI predicts 23% increase in delivery efficiency with route optimization",
  "Blockchain integration reduces supply chain fraud by 89%",
  "Carbon-neutral delivery options show 156% customer preference increase",
  "Predictive analytics prevents 94% of potential delivery delays"
]

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [currentInsight, setCurrentInsight] = useState(0)
  const [liveStats, setLiveStats] = useState({
    activeDeliveries: 1247,
    completedToday: 3892,
    efficiency: 94.2,
    carbonSaved: 2.8
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentInsight((prev) => (prev + 1) % aiInsights.length)
      setLiveStats(prev => ({
        ...prev,
        activeDeliveries: prev.activeDeliveries + Math.floor(Math.random() * 10 - 5),
        completedToday: prev.completedToday + Math.floor(Math.random() * 5),
        efficiency: Math.max(90, Math.min(99, prev.efficiency + (Math.random() - 0.5) * 2))
      }))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered': return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'delayed': return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case 'in-transit': return <Truck className="h-4 w-4 text-blue-500" />
      default: return <XCircle className="h-4 w-4 text-red-500" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 text-green-800'
      case 'delayed': return 'bg-yellow-100 text-yellow-800'
      case 'in-transit': return 'bg-blue-100 text-blue-800'
      default: return 'bg-red-100 text-red-800'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-blue-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center space-x-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Zap className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                SmartLogistics AI
              </h1>
            </motion.div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-gray-600">Live Tracking Active</span>
              </div>
              <Button variant="outline" size="sm">
                <Users className="h-4 w-4 mr-2" />
                Admin Panel
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* AI Insights Banner */}
      <motion.div 
        className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center space-x-2">
            <Bot className="h-5 w-5 animate-pulse" />
            <AnimatePresence mode="wait">
              <motion.p
                key={currentInsight}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="text-sm font-medium"
              >
                AI Insight: {aiInsights[currentInsight]}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <motion.h2 
              className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              Next-Generation Supply Chain Intelligence
            </motion.h2>
            <motion.p 
              className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              Revolutionize your logistics operations with AI-powered route optimization, 
              blockchain transparency, carbon-neutral delivery, and predictive analytics across global markets.
            </motion.p>
            <motion.div 
              className="flex justify-center space-x-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                <Package className="mr-2 h-5 w-5" />
                Start Shipping
              </Button>
              <Button size="lg" variant="outline" className="border-blue-300 text-blue-600 hover:bg-blue-50">
                <Eye className="mr-2 h-5 w-5" />
                Live Demo
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Live Stats */}
      <section className="py-8 bg-white/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { label: 'Active Deliveries', value: liveStats.activeDeliveries.toLocaleString(), icon: Truck, color: 'blue' },
              { label: 'Completed Today', value: liveStats.completedToday.toLocaleString(), icon: CheckCircle, color: 'green' },
              { label: 'AI Efficiency', value: `${liveStats.efficiency.toFixed(1)}%`, icon: Bot, color: 'purple' },
              { label: 'CO₂ Saved (tons)', value: liveStats.carbonSaved.toFixed(1), icon: Leaf, color: 'emerald' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="text-center border-purple-100 bg-white/80 backdrop-blur-sm">
                  <CardContent className="pt-6">
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-${stat.color}-100 mb-4`}>
                      <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Dashboard */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-blue-100">
              <TabsTrigger value="dashboard" className="data-[state=active]:bg-white data-[state=active]:text-blue-600">
                <BarChart3 className="h-4 w-4 mr-2" />
                Dashboard
              </TabsTrigger>
              <TabsTrigger value="tracking" className="data-[state=active]:bg-white data-[state=active]:text-blue-600">
                <MapPin className="h-4 w-4 mr-2" />
                Live Tracking
              </TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-white data-[state=active]:text-blue-600">
                <TrendingUp className="h-4 w-4 mr-2" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="services" className="data-[state=active]:bg-white data-[state=active]:text-blue-600">
                <Globe className="h-4 w-4 mr-2" />
                Services
              </TabsTrigger>
            </TabsList>

            <TabsContent value="dashboard" className="mt-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card className="border-blue-100 bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Clock className="h-5 w-5 text-blue-600" />
                      <span>Daily Delivery Performance</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={deliveryData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="deliveries" stroke="#2563eb" strokeWidth={2} />
                        <Line type="monotone" dataKey="efficiency" stroke="#7c3aed" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="border-blue-100 bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Globe className="h-5 w-5 text-purple-600" />
                      <span>Regional Performance</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={regionData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="region" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="volume" fill="#2563eb" />
                        <Bar dataKey="growth" fill="#7c3aed" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="tracking" className="mt-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <Card className="border-blue-100 bg-white/80 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <MapPin className="h-5 w-5 text-blue-600" />
                        <span>Live Delivery Map</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg p-8 h-96 flex items-center justify-center">
                        <div className="text-center">
                          <Globe className="h-16 w-16 mx-auto mb-4 text-blue-600" />
                          <p className="text-gray-600 mb-4">Interactive map with real-time delivery tracking</p>
                          <Badge className="bg-blue-100 text-blue-800">1,247 Active Deliveries</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div>
                  <Card className="border-blue-100 bg-white/80 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Truck className="h-5 w-5 text-purple-600" />
                        <span>Live Deliveries</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {liveDeliveries.map((delivery) => (
                        <div key={delivery.id} className="border rounded-lg p-4 bg-gray-50">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium">{delivery.id}</span>
                            {getStatusIcon(delivery.status)}
                          </div>
                          <div className="text-sm text-gray-600 mb-2">{delivery.location}</div>
                          <div className="flex items-center justify-between mb-2">
                            <Badge className={getStatusColor(delivery.status)}>
                              {delivery.status}
                            </Badge>
                            <span className="text-sm">{delivery.eta}</span>
                          </div>
                          <Progress value={delivery.progress} className="h-2" />
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="analytics" className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    title: "AI Route Optimization",
                    description: "Machine learning algorithms reduce delivery time by 35%",
                    image: warehouseAutomation,
                    metrics: "35% faster delivery"
                  },
                  {
                    title: "Blockchain Transparency",
                    description: "End-to-end supply chain visibility and fraud prevention",
                    image: supplyChainDashboard,
                    metrics: "99.9% accuracy"
                  },
                  {
                    title: "Carbon Neutral Fleet",
                    description: "Electric vehicles and carbon offset programs",
                    image: fleetManagement,
                    metrics: "Zero emissions"
                  }
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="border-blue-100 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-shadow">
                      <div className="relative overflow-hidden">
                        <img 
                          src={feature.image} 
                          alt={feature.title}
                          className="w-full h-48 object-cover"
                        />
                        <div className="absolute top-4 right-4">
                          <Badge className="bg-green-500 text-white">
                            {feature.metrics}
                          </Badge>
                        </div>
                      </div>
                      <CardHeader>
                        <CardTitle className="text-lg">{feature.title}</CardTitle>
                        <CardDescription>{feature.description}</CardDescription>
                      </CardHeader>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="services" className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    icon: <Smartphone className="h-8 w-8" />,
                    title: "Mobile Integration",
                    description: "Real-time tracking and notifications on any device"
                  },
                  {
                    icon: <Shield className="h-8 w-8" />,
                    title: "Secure Payments",
                    description: "Blockchain-secured transactions and smart contracts"
                  },
                  {
                    icon: <CreditCard className="h-8 w-8" />,
                    title: "Fintech Solutions",
                    description: "Digital payments, microloans, and financial services"
                  },
                  {
                    icon: <Leaf className="h-8 w-8" />,
                    title: "Sustainability",
                    description: "Carbon-neutral delivery and environmental impact tracking"
                  }
                ].map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="text-center border-blue-100 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-shadow">
                      <CardContent className="pt-6">
                        <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-blue-600">
                          {service.icon}
                        </div>
                        <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                        <p className="text-gray-600 text-sm">{service.description}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Why Choose SmartLogistics AI?</h3>
            <p className="text-xl opacity-90">Advanced technology that transforms global supply chain operations</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Bot className="h-8 w-8" />,
                title: "AI-Powered Intelligence",
                description: "Machine learning algorithms optimize routes, predict delays, and enhance efficiency"
              },
              {
                icon: <Shield className="h-8 w-8" />,
                title: "Blockchain Security",
                description: "Immutable supply chain records ensure transparency and prevent fraud"
              },
              {
                icon: <Leaf className="h-8 w-8" />,
                title: "Carbon Neutral",
                description: "Sustainable delivery options with real-time environmental impact tracking"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <div className="bg-white/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-semibold mb-2">{feature.title}</h4>
                <p className="opacity-90">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Zap className="h-6 w-6 text-blue-400" />
              <span className="text-xl font-bold">SmartLogistics AI</span>
            </div>
            <p className="text-gray-400 mb-4">
              Revolutionizing global supply chains with AI-powered intelligence
            </p>
            <div className="flex justify-center space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Contact Us</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
