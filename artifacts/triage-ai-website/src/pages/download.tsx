import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download as DownloadIcon, Monitor, Apple, Terminal } from "lucide-react";

export default function Download() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent -z-10" />
        <div className="container mx-auto text-center max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 tracking-tight"
          >
            Download Triage AI
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-slate-600 leading-relaxed"
          >
            Install the desktop application to seamlessly integrate ambient clinical intelligence into your daily workflow.
          </motion.p>
        </div>
      </section>

      {/* Download Options */}
      <section className="pb-24 px-4 relative z-10">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            
            {/* Windows */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="border-slate-200 shadow-sm hover:shadow-lg transition-all h-full flex flex-col bg-white">
                <CardHeader className="text-center pb-2">
                  <Monitor className="w-12 h-12 mx-auto text-slate-700 mb-4" />
                  <CardTitle className="text-2xl">Windows</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center flex-1 justify-end pt-4">
                  <div className="text-sm text-slate-500 mb-6 space-y-1 text-center">
                    <p>v1.0.0 Beta</p>
                    <p>~120 MB • .exe installer</p>
                    <p>Windows 10 or later</p>
                  </div>
                  <Button asChild className="w-full h-12 text-base" data-testid="button-download-windows">
                    <a href="#">
                      <DownloadIcon className="w-4 h-4 mr-2" /> Download for Windows
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* macOS */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="border-slate-200 shadow-sm hover:shadow-lg transition-all h-full flex flex-col relative overflow-hidden bg-white border-primary/20">
                <div className="absolute top-0 inset-x-0 h-1 bg-primary" />
                <CardHeader className="text-center pb-2">
                  <Apple className="w-12 h-12 mx-auto text-slate-900 mb-4" />
                  <CardTitle className="text-2xl">macOS</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center flex-1 justify-end pt-4">
                  <div className="text-sm text-slate-500 mb-6 space-y-1 text-center">
                    <p>v1.0.0 Beta</p>
                    <p>~110 MB • .dmg installer</p>
                    <p>macOS 12.0 or later (Apple Silicon/Intel)</p>
                  </div>
                  <Button asChild className="w-full h-12 text-base shadow-md shadow-primary/20" data-testid="button-download-macos">
                    <a href="#">
                      <DownloadIcon className="w-4 h-4 mr-2" /> Download for macOS
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Linux */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="border-slate-200 shadow-sm hover:shadow-lg transition-all h-full flex flex-col bg-white">
                <CardHeader className="text-center pb-2">
                  <Terminal className="w-12 h-12 mx-auto text-slate-700 mb-4" />
                  <CardTitle className="text-2xl">Linux</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center flex-1 justify-end pt-4">
                  <div className="text-sm text-slate-500 mb-6 space-y-1 text-center">
                    <p>v1.0.0 Beta</p>
                    <p>~115 MB • .AppImage</p>
                    <p>Ubuntu 20.04+, Fedora 32+</p>
                  </div>
                  <Button asChild variant="outline" className="w-full h-12 text-base" data-testid="button-download-linux">
                    <a href="#">
                      <DownloadIcon className="w-4 h-4 mr-2" /> Download for Linux
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

          </div>

          {/* System Requirements */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm max-w-4xl mx-auto"
          >
            <h3 className="text-xl font-bold text-slate-900 mb-6 border-b border-slate-100 pb-4">Minimum System Requirements</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 text-sm">
              <div className="flex justify-between items-center py-2 border-b border-slate-50">
                <span className="font-medium text-slate-700">Processor</span>
                <span className="text-slate-600 text-right">Intel Core i5 / Apple M1 or equivalent</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-50">
                <span className="font-medium text-slate-700">Memory (RAM)</span>
                <span className="text-slate-600 text-right">8 GB (16 GB recommended)</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-50">
                <span className="font-medium text-slate-700">Storage</span>
                <span className="text-slate-600 text-right">500 MB available space</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-50">
                <span className="font-medium text-slate-700">Network</span>
                <span className="text-slate-600 text-right">Broadband internet connection</span>
              </div>
              <div className="flex justify-between items-center py-2 md:col-span-2">
                <span className="font-medium text-slate-700">Microphone</span>
                <span className="text-slate-600 text-right">High-quality built-in or external microphone required</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 text-center max-w-2xl mx-auto"
          >
            <p className="text-slate-500 text-sm leading-relaxed">
              Enterprise deployment packages (MSI, PKG) and EHR integration modules available upon request. <br/>
              <a href="/#contact" className="text-primary hover:underline font-medium">Contact us</a> for custom deployment options.
            </p>
          </motion.div>

        </div>
      </section>
    </div>
  );
}
