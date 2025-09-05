import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Toggle } from '@/components/ui/toggle'
import { AnimatePresence, motion } from 'framer-motion'
import { Copy, Loader2, Save, Sparkles, X } from 'lucide-react'
import React, { useCallback, useState } from 'react'

interface AdVariant {
  id: string
  primary_text: string
  headline: string
  description: string
  cta: string
  hashtags: string[]
  created_at: string
}

interface GeneratedAd {
  id: string
  product_name: string
  product_description: string
  variants: AdVariant[]
  created_at: string
}

const AdGenerator: React.FC = () => {
  const [productName, setProductName] = useState('')
  const [productDescription, setProductDescription] = useState('')
  const [saveEnabled, setSaveEnabled] = useState(true)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedAds, setGeneratedAds] = useState<GeneratedAd[]>([])
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const API_BASE_URL = 'http://localhost:8000/api'

  const handleGenerateAd = async () => {
    if (!productName.trim() || !productDescription.trim()) {
      alert('Please fill in both product name and description')
      return
    }

    setIsGenerating(true)
    try {
      const response = await fetch(`${API_BASE_URL}/generate_ad`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          product_name: productName,
          product_description: productDescription,
          save_to_db: saveEnabled,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate ad')
      }

      const data = await response.json()
      setGeneratedAds([data, ...generatedAds])
      
      // Clear form if save is enabled
      if (saveEnabled) {
        setProductName('')
        setProductDescription('')
      }
    } catch (error) {
      console.error('Error generating ad:', error)
      alert('Failed to generate ad. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const copyToClipboard = useCallback(async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), 2000)
    } catch (error) {
      console.error('Failed to copy text:', error)
    }
  }, [])

  const formatAdText = (variant: AdVariant) => {
    return `${variant.primary_text}\n\n${variant.headline}\n\n${variant.description}\n\nCTA: ${variant.cta}\n\n${variant.hashtags.join(' ')}`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fafafa] via-white to-[#f8f9fa] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold bg-gradient-to-r from-[#feda75] via-[#fa7e1e] via-[#d62976] via-[#962fbf] to-[#4f5bd5] bg-clip-text text-transparent mb-6 flex items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#feda75] via-[#fa7e1e] via-[#d62976] via-[#962fbf] to-[#4f5bd5] flex items-center justify-center">
              <Sparkles className="text-white w-6 h-6" />
            </div>
            AI Ad Creator
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto font-medium">
            Create stunning advertisements with AI magic ✨ Generate multiple variants and unleash your creativity.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <Card className="bg-white rounded-2xl shadow-lg border-0 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]">
              <CardHeader className="bg-gradient-to-r from-[#feda75] via-[#fa7e1e] to-[#d62976] text-white">
                <CardTitle className="text-xl font-bold">Create New Ad</CardTitle>
                <CardDescription className="text-white/90 font-medium">
                  Enter your product details to generate compelling advertisements
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 p-6">
                <div className="space-y-3">
                  <Label htmlFor="productName" className="text-sm font-semibold text-gray-800">Product Name</Label>
                  <Input
                    id="productName"
                    placeholder="Enter product name..."
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    disabled={isGenerating}
                    className="rounded-xl border-2 border-gray-200 focus:border-transparent focus:ring-2 focus:ring-[#d62976] transition-all duration-200 bg-gray-50 focus:bg-white"
                  />
                </div>
                
                <div className="space-y-3">
                  <Label htmlFor="productDescription" className="text-sm font-semibold text-gray-800">Product Description</Label>
                  <Textarea
                    id="productDescription"
                    placeholder="Describe your product, its features, benefits, and target audience..."
                    value={productDescription}
                    onChange={(e) => setProductDescription(e.target.value)}
                    disabled={isGenerating}
                    rows={6}
                    className="rounded-xl border-2 border-gray-200 focus:border-transparent focus:ring-2 focus:ring-[#d62976] transition-all duration-200 bg-gray-50 focus:bg-white resize-none"
                  />
                </div>

                <div className="flex items-center justify-center">
                  <Toggle
                    pressed={saveEnabled}
                    onPressedChange={setSaveEnabled}
                    variant="outline"
                    disabled={isGenerating}
                    className={`rounded-full px-6 py-3 font-semibold transition-all duration-300 ${
                      saveEnabled 
                        ? 'bg-gradient-to-r from-[#d62976] to-[#962fbf] text-white border-0 hover:brightness-110' 
                        : 'border-2 border-gray-300 text-gray-600 hover:border-gray-400'
                    }`}
                  >
                    <Save className="w-4 h-4 mr-2" />
                    {saveEnabled ? 'Save to Database' : "Don't Save"}
                  </Toggle>
                </div>

                <Button
                  onClick={handleGenerateAd}
                  disabled={isGenerating || !productName.trim() || !productDescription.trim()}
                  className="w-full rounded-full bg-gradient-to-r from-[#feda75] via-[#fa7e1e] via-[#d62976] via-[#962fbf] to-[#4f5bd5] text-white font-bold py-4 text-lg hover:brightness-110 hover:scale-105 transition-all duration-300 border-0 shadow-lg"
                  size="lg"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-3 animate-spin" />
                      Creating Magic...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-3" />
                      Generate Ad ✨
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Generated Ads */}
          <div className="lg:col-span-2">
            <AnimatePresence>
              {generatedAds.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center justify-center h-96"
                >
                  <div className="text-center text-gray-500">
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-[#feda75] via-[#fa7e1e] via-[#d62976] via-[#962fbf] to-[#4f5bd5] flex items-center justify-center">
                      <Sparkles className="w-10 h-10 text-white" />
                    </div>
                    <p className="text-xl font-semibold text-gray-700 mb-2">No ads created yet</p>
                    <p className="text-sm text-gray-500">Generate your first ad to see the magic happen ✨</p>
                  </div>
                </motion.div>
              ) : (
                <div className="space-y-8">
                  {generatedAds.map((ad, adIndex) => (
                    <motion.div
                      key={ad.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.5, delay: adIndex * 0.1 }}
                    >
                      <Card className="bg-white rounded-2xl shadow-lg border-0 overflow-hidden hover:shadow-xl transition-all duration-300">
                        <CardHeader className="bg-gradient-to-r from-[#962fbf] to-[#4f5bd5] text-white">
                          <div className="flex items-start justify-between">
                            <div>
                              <CardTitle className="text-2xl font-bold">{ad.product_name}</CardTitle>
                              <CardDescription className="mt-2 text-white/90 font-medium">
                                Generated on {new Date(ad.created_at).toLocaleDateString()} ✨
                              </CardDescription>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="p-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {ad.variants.map((variant, variantIndex) => (
                              <motion.div
                                key={variant.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3, delay: (adIndex * 0.1) + (variantIndex * 0.05) }}
                                className="group"
                              >
                                <Card className="bg-white rounded-2xl border-2 border-gray-100 hover:border-[#d62976] transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-[1.02]">
                                  <CardHeader className="pb-4">
                                    <div className="flex items-center justify-between">
                                      <CardTitle className="text-sm font-bold bg-gradient-to-r from-[#d62976] to-[#962fbf] bg-clip-text text-transparent">
                                        Variant {variantIndex + 1}
                                      </CardTitle>
                                      <Button
                                        size="sm"
                                        variant="ghost"
                                        onClick={() => copyToClipboard(formatAdText(variant), variant.id)}
                                        className="h-10 w-10 p-0 rounded-full hover:bg-gradient-to-r hover:from-[#d62976] hover:to-[#962fbf] hover:text-white transition-all duration-300 group-hover:scale-110"
                                      >
                                        {copiedId === variant.id ? (
                                          <X className="w-4 h-4 text-green-500" />
                                        ) : (
                                          <Copy className="w-4 h-4" />
                                        )}
                                      </Button>
                                    </div>
                                  </CardHeader>
                                  <CardContent className="pt-0 space-y-4">
                                    <div className="p-3 bg-gray-50 rounded-xl">
                                      <h4 className="font-bold text-sm text-gray-800 mb-2">Primary Text</h4>
                                      <p className="text-sm text-gray-900 leading-relaxed">{variant.primary_text}</p>
                                    </div>
                                    
                                    <div className="p-3 bg-gradient-to-r from-[#feda75]/10 to-[#fa7e1e]/10 rounded-xl">
                                      <h4 className="font-bold text-sm text-gray-800 mb-2">Headline</h4>
                                      <p className="text-sm font-semibold text-gray-900">{variant.headline}</p>
                                    </div>
                                    
                                    <div className="p-3 bg-gray-50 rounded-xl">
                                      <h4 className="font-bold text-sm text-gray-800 mb-2">Description</h4>
                                      <p className="text-sm text-gray-700 leading-relaxed">{variant.description}</p>
                                    </div>
                                    
                                    <div className="p-3 bg-gradient-to-r from-[#d62976]/10 to-[#962fbf]/10 rounded-xl">
                                      <h4 className="font-bold text-sm text-gray-800 mb-2">Call to Action</h4>
                                      <p className="text-sm font-bold bg-gradient-to-r from-[#d62976] to-[#962fbf] bg-clip-text text-transparent">{variant.cta}</p>
                                    </div>
                                    
                                    <div>
                                      <h4 className="font-bold text-sm text-gray-800 mb-3">Hashtags</h4>
                                      <div className="flex flex-wrap gap-2">
                                        {variant.hashtags.map((hashtag, index) => (
                                          <span
                                            key={index}
                                            className="text-xs bg-gradient-to-r from-[#962fbf] to-[#4f5bd5] text-white px-3 py-1.5 rounded-full font-semibold hover:brightness-110 transition-all duration-200"
                                          >
                                            {hashtag}
                                          </span>
                                        ))}
                                      </div>
                                    </div>
                                  </CardContent>
                                </Card>
                              </motion.div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdGenerator
