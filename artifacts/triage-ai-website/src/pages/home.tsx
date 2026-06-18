import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Activity, 
  Stethoscope, 
  FileText, 
  AlertCircle, 
  BrainCircuit, 
  Pill, 
  Network, 
  Database,
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldAlert,
  Users,
  LineChart,
  Lock,
  Search,
  Server,
  X
} from "lucide-react";

// Animation Variants
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

function ContactSection() {
  const [requestType, setRequestType] = React.useState<"demo" | "pilot">("demo");
  const [submitted, setSubmitted] = React.useState(false);
  const [name, setName] = React.useState("");
  const [org, setOrg] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-200">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Request Received</h3>
              <p className="text-slate-600 mb-2">
                Thank you, {name || "there"}. We'll be in touch within one business day to{" "}
                {requestType === "demo" ? "schedule your demo" : "discuss the pilot program"}.
              </p>
              <p className="text-sm text-slate-400">A confirmation will be sent to {email || "your email"}.</p>
              <Button
                className="mt-8"
                variant="outline"
                onClick={() => {
                  setSubmitted(false);
                  setName(""); setOrg(""); setEmail(""); setMessage("");
                }}
              >
                Submit another request
              </Button>
            </motion.div>
          ) : (
            <>
              <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Partner With Triage AI</h2>
                <p className="text-slate-600">Join leading health systems in deploying the next generation of clinical intelligence.</p>
              </div>

              <form className="space-y-6" onSubmit={handleSubmit}>
                {/* Request type toggle */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-900">I want to</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      data-testid="toggle-schedule-demo"
                      onClick={() => setRequestType("demo")}
                      className={`py-3 px-4 rounded-xl border-2 text-sm font-semibold transition-all ${
                        requestType === "demo"
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-slate-200 text-slate-500 hover:border-slate-300"
                      }`}
                    >
                      Schedule a Demo
                    </button>
                    <button
                      type="button"
                      data-testid="toggle-join-pilot"
                      onClick={() => setRequestType("pilot")}
                      className={`py-3 px-4 rounded-xl border-2 text-sm font-semibold transition-all ${
                        requestType === "pilot"
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-slate-200 text-slate-500 hover:border-slate-300"
                      }`}
                    >
                      Join Pilot Program
                    </button>
                  </div>
                  <p className="text-xs text-slate-400 pt-1">
                    {requestType === "demo"
                      ? "We'll walk you through the platform in a 30-minute live session."
                      : "Get early access to deploy Triage AI within your health system."}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-900">Full Name</label>
                    <Input
                      required
                      placeholder="Dr. Jane Doe"
                      className="bg-slate-50"
                      data-testid="input-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-900">Organization</label>
                    <Input
                      required
                      placeholder="General Hospital"
                      className="bg-slate-50"
                      data-testid="input-organization"
                      value={org}
                      onChange={(e) => setOrg(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-900">Work Email</label>
                  <Input
                    required
                    type="email"
                    placeholder="jane@hospital.org"
                    className="bg-slate-50"
                    data-testid="input-email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-900">Message</label>
                  <Textarea
                    placeholder="Tell us about your clinical workflow needs..."
                    className="min-h-[120px] bg-slate-50"
                    data-testid="input-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>
                <div className="pt-2">
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full h-12 text-base"
                    data-testid="button-submit-contact"
                  >
                    {requestType === "demo" ? "Request Demo" : "Apply for Pilot Program"}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-slate-50">
        <div className="absolute inset-0 bg-grid-slate-200/50 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.5))] -z-10" />
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="flex flex-col gap-6"
            >
              <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium w-fit">
                <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
                AI-Powered Diagnostic Support — Now in Beta
              </motion.div>
              <motion.h1 variants={fadeIn} className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-tight">
                Transforming Clinical Conversations into <span className="text-primary">Clinical Intelligence.</span>
              </motion.h1>
              <motion.p variants={fadeIn} className="text-lg md:text-xl text-slate-600 max-w-xl leading-relaxed">
                Triage AI listens to patient encounters and instantly surfaces differential diagnoses, red flag alerts, and evidence-based guidance — while automatically generating structured clinical documentation.
              </motion.p>
              <motion.div variants={fadeIn} className="flex flex-wrap items-center gap-4 pt-4">
                <Button size="lg" className="h-12 px-8 text-base shadow-lg shadow-primary/20">
                  Request Demo
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-8 text-base">
                  Partner With Us
                </Button>
              </motion.div>
            </motion.div>

            {/* Mock Dashboard */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative lg:ml-auto w-full max-w-lg lg:max-w-none"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-blue-400/30 rounded-[2rem] blur-xl opacity-50" />
              <div className="relative bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col h-[500px]">
                {/* Header */}
                <div className="h-12 border-b border-slate-100 flex items-center px-4 justify-between bg-slate-50/50">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-amber-400" />
                      <div className="w-3 h-3 rounded-full bg-green-400" />
                    </div>
                    <div className="ml-4 text-xs font-medium text-slate-500 flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5" />
                      Patient Encounter #8492
                    </div>
                  </div>
                  <div className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded">
                    Recording Active
                  </div>
                </div>
                
                {/* Content */}
                <div className="flex flex-1 overflow-hidden">
                  {/* Left Column - Transcript */}
                  <div className="w-1/2 border-r border-slate-100 p-4 flex flex-col gap-4 bg-slate-50/30">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Live Transcript</div>
                    <div className="flex-1 overflow-hidden flex flex-col gap-3 text-sm">
                      <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                        <span className="font-semibold text-primary text-xs block mb-1">Dr. Smith</span>
                        <p className="text-slate-700 leading-relaxed">How long have you been experiencing this shortness of breath?</p>
                      </div>
                      <div className="bg-slate-100 p-3 rounded-lg border border-slate-200">
                        <span className="font-semibold text-slate-600 text-xs block mb-1">Patient</span>
                        <p className="text-slate-700 leading-relaxed">It started about three days ago, mostly when I'm walking up the stairs. Also feeling a little dizzy.</p>
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-primary/20 shadow-sm relative">
                        <span className="font-semibold text-primary text-xs block mb-1">Dr. Smith</span>
                        <p className="text-slate-700 leading-relaxed">Any chest pain or tightness?</p>
                        <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary animate-pulse" />
                      </div>
                    </div>
                  </div>
                  
                  {/* Right Column - Intelligence */}
                  <div className="w-1/2 p-4 flex flex-col gap-4 bg-white overflow-y-auto">
                    <div className="space-y-4">
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 text-red-500" />
                          Red Flags
                        </div>
                        <div className="bg-red-50 border border-red-100 p-2.5 rounded-lg flex items-start gap-2">
                          <ShieldAlert className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                          <p className="text-xs text-red-800 font-medium leading-tight">Exertional dyspnea + dizziness in 65yo patient. Evaluate for cardiopulmonary etiology.</p>
                        </div>
                      </div>

                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                          <BrainCircuit className="w-3.5 h-3.5 text-primary" />
                          Differential Dx
                        </div>
                        <div className="space-y-1.5">
                          <div className="flex justify-between items-center bg-slate-50 px-2.5 py-1.5 rounded text-xs border border-slate-100">
                            <span className="font-medium text-slate-700">Heart Failure</span>
                            <span className="text-primary font-semibold">82%</span>
                          </div>
                          <div className="flex justify-between items-center bg-slate-50 px-2.5 py-1.5 rounded text-xs border border-slate-100">
                            <span className="font-medium text-slate-700">Pulmonary Embolism</span>
                            <span className="text-primary font-semibold">64%</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                          <FileText className="w-3.5 h-3.5 text-slate-500" />
                          Auto SOAP Note
                        </div>
                        <div className="bg-slate-50 border border-slate-100 p-3 rounded-lg text-xs space-y-2">
                          <div>
                            <span className="font-semibold text-slate-700">S:</span>
                            <p className="text-slate-600 mt-0.5">65yo patient presents with 3-day hx of exertional dyspnea and dizziness.</p>
                          </div>
                          <div className="h-px bg-slate-200 w-full" />
                          <div className="flex items-center gap-1 text-slate-400 font-medium">
                            <span className="w-3 h-3 border-2 border-slate-300 rounded-sm" />
                            Generating O/A/P...
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 1: THE PROBLEM */}
      <section className="py-24 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Two Problems. One Platform.</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Physicians are buried in documentation while simultaneously expected to catch every diagnostic signal in increasingly complex patient presentations. Both failures have real consequences — for clinicians and patients alike.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { stat: "62%", label: "of physicians report burnout from documentation overload", icon: <Activity className="w-8 h-8 text-red-500" /> },
              { stat: "2+ hrs", label: "lost per day to manual charting — time taken from patients", icon: <Clock className="w-8 h-8 text-amber-500" /> },
              { stat: "795K+", label: "deaths or permanent disabilities", label2: "linked to diagnostic errors annually in the US", icon: <ShieldAlert className="w-8 h-8 text-primary" /> }
            ].map((item, i) => (
              <motion.div key={i} variants={fadeIn}>
                <Card className="border-slate-100 shadow-sm hover:shadow-md transition-shadow bg-slate-50/50 text-center py-8">
                  <CardContent className="flex flex-col items-center justify-center p-0">
                    <div className="mb-4 bg-white p-4 rounded-full shadow-sm border border-slate-100">
                      {item.icon}
                    </div>
                    <div className="text-4xl font-bold text-slate-900 mb-2">{item.stat}</div>
                    <p className="text-slate-600 font-medium">{item.label}{(item as { label2?: string }).label2 && <><br />{(item as { label2?: string }).label2}</>}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: PLATFORM WORKFLOW */}
      <section id="platform" className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">From Conversation to Clinical Insight</h2>
            <p className="text-lg text-slate-400">
              A seamless pipeline that captures every word, synthesizes the full clinical picture, and delivers diagnostic intelligence — all before the encounter ends.
            </p>
          </motion.div>

          {/* Workflow Diagram */}
          <div className="relative max-w-5xl mx-auto">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-800 -translate-y-1/2 hidden lg:block" />
            
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative z-10">
              {[
                { title: "Encounter", desc: "Ambient AI securely captures the full patient-provider conversation", icon: <Users className="w-6 h-6" /> },
                { title: "Analysis", desc: "Medical NLP extracts symptoms, history, and clinical entities in real time", icon: <BrainCircuit className="w-6 h-6" /> },
                { title: "Diagnosis", desc: "AI Clinical Reasoning Engine generates ranked differential diagnoses with supporting evidence", icon: <Search className="w-6 h-6" /> },
                { title: "Documentation", desc: "Auto-generates SOAP notes, red flag alerts, labs, and referral recommendations", icon: <FileText className="w-6 h-6" /> }
              ].map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2, duration: 0.6 }}
                  className="bg-slate-800/80 backdrop-blur-sm border border-slate-700 p-6 rounded-2xl relative"
                >
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white mb-6 shadow-lg shadow-primary/20">
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-slate-100">{step.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CORE FEATURES */}
      <section id="solutions" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="mb-16 md:text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Diagnostic Support & Clinical Intelligence</h2>
            <p className="text-lg text-slate-600 max-w-2xl md:mx-auto">
              From real-time differential diagnosis to automated documentation — a full suite built to make every clinician sharper and faster.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Differential Diagnosis Engine", desc: "Generates ranked, evidence-backed differential diagnoses in real time as the encounter unfolds — surfacing what you might not think to check.", icon: <BrainCircuit className="w-6 h-6" />, highlight: true },
              { title: "Red Flag Detection", desc: "Flags critical symptom combinations and missed warning signs the moment they appear in conversation — before the patient leaves the room.", icon: <AlertCircle className="w-6 h-6" />, highlight: true },
              { title: "AI Documentation", desc: "Automatically transcribes and structures patient encounters into SOAP notes, freeing physicians from hours of manual charting.", icon: <FileText className="w-6 h-6" />, highlight: false },
              { title: "Treatment Guidance", desc: "Surfaces evidence-based treatment considerations and guideline references matched to the patient's specific presentation.", icon: <Pill className="w-6 h-6" />, highlight: false },
              { title: "Referral Intelligence", desc: "Recommends appropriate specialist referrals based on the full clinical picture — not just what was documented.", icon: <Network className="w-6 h-6" />, highlight: false },
              { title: "EHR Integration", desc: "Seamlessly integrates with Epic, Cerner, and existing clinical workflows with no disruption to current practice.", icon: <Database className="w-6 h-6" />, highlight: false }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <Card className={`h-full transition-colors shadow-sm hover:shadow-md ${feature.highlight ? "border-primary/40 bg-primary/5 hover:border-primary" : "border-slate-200 bg-white hover:border-primary/50"}`}>
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${feature.highlight ? "bg-primary text-white shadow-md shadow-primary/30" : "bg-primary/10 text-primary"}`}>
                      {feature.icon}
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                    {feature.highlight && <span className="text-xs font-semibold text-primary uppercase tracking-wide">Core Capability</span>}
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: DESIGNED FOR CLINICIANS */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Assistive AI. Human Judgment.</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Triage AI does not replace physician judgment — it sharpens it. By surfacing differential diagnoses, flagging missed warning signs, and eliminating documentation burden, it lets clinicians focus on what they were trained to do.
              </p>
              
              <div className="space-y-6">
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                  <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                    <X className="w-5 h-5 text-red-500" /> Without Triage AI
                  </h3>
                  <ul className="space-y-3">
                    {[
                      "Hours lost to manual charting",
                      "Diagnostic signals missed under cognitive load",
                      "No systematic check for critical red flags",
                      "Inconsistent documentation across encounters",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-primary/5 p-6 rounded-xl border border-primary/20">
                  <h3 className="font-semibold text-primary mb-4 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" /> With Triage AI
                  </h3>
                  <ul className="space-y-3">
                    {[
                      "Ranked differential diagnoses generated in real time",
                      "Critical red flags surfaced before the patient leaves",
                      "Automated SOAP notes and clinical summaries",
                      "Evidence-based treatment and referral guidance",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-700 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-primary mt-1 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-50 aspect-square lg:aspect-auto lg:h-[600px] flex items-center justify-center"
            >
               <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
               <div className="relative z-10 text-center p-8">
                 <Stethoscope className="w-24 h-24 text-primary/40 mx-auto mb-6" />
                 <p className="text-2xl font-bold text-slate-800 tracking-tight">Focus on the patient.<br/>We'll handle the rest.</p>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 5: TECHNOLOGY */}
      <section id="technology" className="py-24 bg-slate-900 text-slate-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Built for Safety, Trust, and Accuracy</h2>
            <p className="text-lg text-slate-400">
              Enterprise-grade infrastructure designed specifically for the rigorous demands of healthcare environments.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
            <div className="lg:col-span-8 bg-slate-800 rounded-2xl p-8 border border-slate-700 flex flex-col justify-center">
              <h3 className="text-xl font-bold text-white mb-8 text-center">Architecture</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  "Speech Recognition", 
                  "Medical LLMs", 
                  "Clinical Knowledge Graph", 
                  "Evidence-Based Guidelines", 
                  "Human-in-the-Loop Validation"
                ].map((tech, i) => (
                  <React.Fragment key={i}>
                    <div className="bg-slate-900 border border-primary/30 text-primary-50 px-4 py-3 rounded-lg text-sm font-medium shadow-inner">
                      {tech}
                    </div>
                    {i < 4 && <div className="flex items-center text-slate-600"><ArrowRight className="w-5 h-5" /></div>}
                  </React.Fragment>
                ))}
              </div>
            </div>
            
            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 flex items-start gap-4">
                <Lock className="w-8 h-8 text-primary shrink-0" />
                <div>
                  <h4 className="text-white font-bold mb-1">HIPAA Compliant</h4>
                  <p className="text-sm text-slate-400">End-to-end encryption and BAA availability.</p>
                </div>
              </div>
              <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 flex items-start gap-4">
                <Search className="w-8 h-8 text-primary shrink-0" />
                <div>
                  <h4 className="text-white font-bold mb-1">Explainable AI</h4>
                  <p className="text-sm text-slate-400">Every recommendation is sourced and cited.</p>
                </div>
              </div>
              <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 flex items-start gap-4">
                <Server className="w-8 h-8 text-primary shrink-0" />
                <div>
                  <h4 className="text-white font-bold mb-1">Secure Infrastructure</h4>
                  <p className="text-sm text-slate-400">Zero-data-retention options for high-security environments.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: HOSPITAL BENEFITS */}
      <section id="hospitals" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12 text-center">Why Health Systems Choose Triage AI</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Fewer Missed Diagnoses", desc: "AI-assisted differential diagnosis catches patterns clinicians may miss under time pressure and cognitive load.", icon: <BrainCircuit className="w-6 h-6 text-primary" /> },
              { title: "Reduced Documentation Burden", desc: "Lower charting time by up to 60%, giving physicians hours back per day to focus on patient care.", icon: <Clock className="w-6 h-6 text-primary" /> },
              { title: "Earlier Red Flag Recognition", desc: "Critical symptom combinations are flagged in real time — before the encounter ends and the window closes.", icon: <ShieldAlert className="w-6 h-6 text-primary" /> },
              { title: "Increased Clinician Efficiency", desc: "See more patients without extending hours through ambient AI workflows that eliminate administrative friction.", icon: <Activity className="w-6 h-6 text-primary" /> },
              { title: "Better Patient Experience", desc: "Physicians spend more time making eye contact and less time at a keyboard — patients notice the difference.", icon: <Users className="w-6 h-6 text-primary" /> },
              { title: "Stronger Care Coordination", desc: "Consistent, structured documentation improves handoffs, specialist referrals, and continuity of care.", icon: <Network className="w-6 h-6 text-primary" /> }
            ].map((metric, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm"
              >
                <div className="mb-4 bg-primary/10 w-fit p-3 rounded-xl">{metric.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{metric.title}</h3>
                <p className="text-slate-600 leading-relaxed">{metric.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: ABOUT */}
      <section id="about" className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-semibold px-4 py-2 rounded-full mb-6">
                About Triage AI
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                Built by Clinicians, for Clinicians
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Triage AI was founded by a team of physicians, AI researchers, and healthcare technologists who saw firsthand the growing burden of documentation and the human cost of diagnostic delays. We set out to build the clinical intelligence layer that modern medicine deserves.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Our mission is to restore the physician-patient relationship by eliminating administrative friction — so clinicians can spend more time delivering the care their patients need, and less time in front of a screen.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { value: "2023", label: "Founded" },
                { value: "50+", label: "Clinical Advisors" },
                { value: "HIPAA", label: "Compliant Architecture" },
                { value: "Beta", label: "Pilot Program Open" },
              ].map((item, i) => (
                <div key={i} className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
                  <div className="text-2xl font-bold text-primary mb-1">{item.value}</div>
                  <div className="text-sm text-slate-600 font-medium">{item.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 7: FUTURE VISION */}
      <section className="py-24 bg-white border-y border-slate-100">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">The Diagnostic Intelligence Layer for Healthcare</h2>
            <p className="text-xl text-slate-600 leading-relaxed">
              Our vision is a future where no diagnosis is missed because a physician was too busy documenting. By pairing real-time diagnostic reasoning with ambient documentation, Triage AI helps clinicians deliver safer, more accurate, and more efficient care — at scale.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 8: CONTACT */}
      <ContactSection />
    </div>
  );
}
