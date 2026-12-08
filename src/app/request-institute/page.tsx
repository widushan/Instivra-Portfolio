"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  Upload,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Mail,
  Phone,
  User,
  IdCard,
  BookOpen,
  MapPin,
  FileText,
  AlertCircle
} from "lucide-react";

export default function RequestInstitutePage() {
  const [formData, setFormData] = useState({
    instituteName: "",
    instituteDescription: "",
    category: "Tuition Institute",
    district: "",
    ownerName: "",
    ownerNic: "",
    ownerEmail: "",
    ownerPhone: "",
    estimatedClasses: "",
    studentCount: "100 - 500 Students",
  });

  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [logoName, setLogoName] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrorMessage("Logo size should be under 5MB.");
        return;
      }
      setErrorMessage("");
      setLogoFile(file);
      setLogoName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.instituteName ||
      !formData.ownerName ||
      !formData.ownerNic ||
      !formData.ownerEmail ||
      !formData.ownerPhone
    ) {
      setErrorMessage("Please fill in all required fields.");
      return;
    }
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const apiBaseUrl = (
        process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000"
      ).replace(/\/+$/, "");

      const payload = new FormData();
      payload.append("instituteName", formData.instituteName.trim());
      payload.append("category", formData.category);
      if (formData.district.trim()) payload.append("district", formData.district.trim());
      if (formData.instituteDescription.trim()) {
        payload.append("instituteDescription", formData.instituteDescription.trim());
      }
      payload.append("ownerName", formData.ownerName.trim());
      payload.append("ownerNic", formData.ownerNic.trim());
      payload.append("ownerEmail", formData.ownerEmail.trim());
      payload.append("ownerPhone", formData.ownerPhone.trim());
      if (formData.estimatedClasses !== "") {
        payload.append("estimatedClasses", String(formData.estimatedClasses));
      }
      if (formData.studentCount) payload.append("studentCount", formData.studentCount);
      if (logoFile) payload.append("logo", logoFile);

      const response = await fetch(`${apiBaseUrl}/api/v1/public/institute-submissions`, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: payload,
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        const firstFieldError = result?.errors
          ? Object.values(result.errors).flat()[0]
          : null;
        setErrorMessage(
          (typeof firstFieldError === "string" && firstFieldError) ||
            result?.message ||
            "Failed to submit institute request. Please check your details and try again."
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setErrorMessage(
        "Unable to reach the Instivra backend server. Make sure the Laravel server is running at http://127.0.0.1:8000."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-36 pb-24 bg-gradient-to-b from-[#E8F8F1]/40 via-white to-[#F8FAF9]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-brand-700 hover:text-brand-800 transition-colors bg-white px-4 py-2 rounded-full border border-brand-200/80 shadow-xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </Link>
        </div>

        {/* Form Container or Success State */}
        {!submitted ? (
          <div className="rounded-3xl bg-white border border-brand-100 shadow-float overflow-hidden">

            {/* Header Banner */}
            <div className="p-8 sm:p-10 bg-dark-forest text-white relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-brand-500/20 rounded-full blur-2xl pointer-events-none" />
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-brand-300 text-xs font-semibold mb-3 border border-white/10">
                {/* <Sparkles className="w-3.5 h-3.5" /> */}
                <span>Institute Onboarding</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Request Your Institute Workspace
              </h1>
              <p className="text-brand-100/70 text-sm mt-2 max-w-2xl leading-relaxed">
                Provide your institute and administrator contact details. Our platform team will verify your application and provision your Institute Admin credentials within 24 hours.
              </p>
            </div>

            {/* Application Form */}
            <form onSubmit={handleSubmit} className="p-8 sm:p-10 space-y-8">

              {errorMessage && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Section 1: Institute Information */}
              <div className="space-y-5">
                <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
                  <Building2 className="w-4 h-4 text-brand-500" />
                  <h3 className="font-serif text-lg font-bold text-dark-forest">
                    1. Institute Details
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Institute Name */}
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-dark-forest uppercase tracking-wider">
                      Institute / Academy Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Apex Royal Academy"
                      value={formData.instituteName}
                      onChange={(e) => setFormData({ ...formData, instituteName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-sm text-dark-forest transition-colors"
                    />
                  </div>

                  {/* Category */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-dark-forest uppercase tracking-wider">
                      Institution Type
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-sm text-dark-forest transition-colors bg-white"
                    >
                      <option value="Tuition Institute">Tuition Institute / Center</option>
                      <option value="Academy">Academic Academy</option>
                      <option value="Higher Education">Higher Education Institute</option>
                      <option value="Private School">Private School / College</option>
                      <option value="Other">Other Learning Center</option>
                    </select>
                  </div>

                  {/* District / City */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-dark-forest uppercase tracking-wider">
                      District / City
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        placeholder="e.g. Colombo, Kandy, Galle"
                        value={formData.district}
                        onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-sm text-dark-forest transition-colors"
                      />
                    </div>
                  </div>

                  {/* Logo Upload Box */}
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-dark-forest uppercase tracking-wider">
                      Institute Official Logo
                    </label>
                    <div className="border-2 border-dashed border-gray-200 hover:border-brand-400 rounded-2xl p-6 transition-colors bg-gray-50/50 flex flex-col sm:flex-row items-center gap-5">
                      {logoPreview ? (
                        <div className="w-20 h-20 rounded-2xl bg-white border border-brand-200 overflow-hidden shrink-0 flex items-center justify-center p-1 shadow-xs">
                          <img src={logoPreview} alt="Logo Preview" className="max-w-full max-h-full object-contain" />
                        </div>
                      ) : (
                        <div className="w-16 h-16 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                          <Upload className="w-6 h-6" />
                        </div>
                      )}
                      <div className="text-center sm:text-left space-y-1">
                        <label className="cursor-pointer text-xs font-bold text-brand-600 hover:text-brand-700 bg-white px-4 py-2 rounded-xl border border-brand-200 shadow-xs inline-block">
                          <span>{logoName ? "Change Logo" : "Upload Logo (PNG, JPG, SVG)"}</span>
                          <input type="file" accept="image/*" onChange={handleLogoChange} className="hidden" />
                        </label>
                        <p className="text-[11px] text-gray-400">
                          {logoName ? `Selected: ${logoName}` : "Max size: 5MB. Square or horizontal transparent logos look best."}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-dark-forest uppercase tracking-wider">
                      Institute Description & Specialty
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Briefly describe your classes, grades offered (e.g., O/L, A/L), or student capacity..."
                      value={formData.instituteDescription}
                      onChange={(e) => setFormData({ ...formData, instituteDescription: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-sm text-dark-forest transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Owner / Administrator Information */}
              <div className="space-y-5 pt-4">
                <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
                  <User className="w-4 h-4 text-brand-500" />
                  <h3 className="font-serif text-lg font-bold text-dark-forest">
                    2. Primary Administrator / Owner Contact
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Owner Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-dark-forest uppercase tracking-wider">
                      Administrator Full Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Sanjeewa Wickramasinghe"
                        value={formData.ownerName}
                        onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-sm text-dark-forest transition-colors"
                      />
                    </div>
                  </div>

                  {/* Administrator NIC No */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-dark-forest uppercase tracking-wider">
                      Administrator NIC No <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <IdCard className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. 199512345678 or 951234567V"
                        value={formData.ownerNic}
                        onChange={(e) => setFormData({ ...formData, ownerNic: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-sm text-dark-forest transition-colors"
                      />
                    </div>
                  </div>

                  {/* Business Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-dark-forest uppercase tracking-wider">
                      Work / Official Email <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                      <input
                        type="email"
                        required
                        placeholder="owner@institute.com"
                        value={formData.ownerEmail}
                        onChange={(e) => setFormData({ ...formData, ownerEmail: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-sm text-dark-forest transition-colors"
                      />
                    </div>
                    <span className="text-[10px] text-gray-400">Admin credentials will be sent to this email.</span>
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-dark-forest uppercase tracking-wider">
                      Contact / WhatsApp Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                      <input
                        type="tel"
                        required
                        placeholder="+94 77 123 4567"
                        value={formData.ownerPhone}
                        onChange={(e) => setFormData({ ...formData, ownerPhone: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-sm text-dark-forest transition-colors"
                      />
                    </div>
                  </div>

                  {/* Estimated No of Classes */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-dark-forest uppercase tracking-wider">
                      Estimated No of Classes
                    </label>
                    <div className="relative">
                      <BookOpen className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                      <input
                        type="number"
                        min={1}
                        step={1}
                        placeholder="e.g. 15"
                        value={formData.estimatedClasses}
                        onChange={(e) => setFormData({ ...formData, estimatedClasses: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-sm text-dark-forest transition-colors"
                      />
                    </div>
                  </div>

                  {/* Student Count Range */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-dark-forest uppercase tracking-wider">
                      Estimated Active Students
                    </label>
                    <select
                      value={formData.studentCount}
                      onChange={(e) => setFormData({ ...formData, studentCount: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-sm text-dark-forest transition-colors bg-white"
                    >
                      <option value="Under 100 Students">Under 100 Students</option>
                      <option value="100 - 500 Students">100 - 500 Students</option>
                      <option value="500 - 2,000 Students">500 - 2,000 Students</option>
                      <option value="2,000+ Students">2,000+ Students</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                {/* <div className="flex items-center gap-2 text-xs text-dark-muted">
                  <ShieldCheck className="w-4 h-4 text-brand-500" />
                  <span>Secure 256-bit encrypted onboarding transfer</span>
                </div> */}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white font-bold text-sm shadow-soft hover:shadow-glow transition-all flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Transmitting Request...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Institute Request</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
        ) : (
          /* Confirmation / Success State */
          <div className="rounded-3xl bg-white border border-brand-200 shadow-float p-8 sm:p-14 text-center space-y-6 animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 rounded-full bg-surface-mint text-brand-600 flex items-center justify-center mx-auto border-2 border-brand-200 shadow-sm">
              <CheckCircle2 className="w-9 h-9 stroke-[2.5]" />
            </div>

            <div className="space-y-2">
              <span className="px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-bold uppercase tracking-wider">
                Application Received Successfully
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-dark-forest pt-2">
                Thank You! Your Institute Request Is In Review.
              </h2>
              <p className="text-dark-muted text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
                We have received the onboarding request for <strong className="text-dark-forest font-semibold">{formData.instituteName}</strong>.
                Our platform administrators will review your institute information and dispatch your Admin Login Credentials to <strong className="text-brand-600">{formData.ownerEmail}</strong> within 24 hours.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-surface-mint/60 border border-brand-200/80 max-w-md mx-auto text-left text-xs space-y-2">
              <div className="font-bold text-dark-forest">Next Steps:</div>
              <ul className="list-disc list-inside text-dark-forest/80 space-y-1">
                <li>Check your inbox for a verification email.</li>
                <li>Prepare your teacher names & class schedules.</li>
                <li>Our support team will contact {formData.ownerPhone} if any verification is needed.</li>
              </ul>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/"
                className="px-8 py-3 rounded-full bg-dark-forest hover:bg-brand-900 text-white font-semibold text-sm transition-all"
              >
                Return to Homepage
              </Link>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    instituteName: "",
                    instituteDescription: "",
                    category: "Tuition Institute",
                    district: "",
                    ownerName: "",
                    ownerNic: "",
                    ownerEmail: "",
                    ownerPhone: "",
                    estimatedClasses: "",
                    studentCount: "100 - 500 Students",
                  });
                  setLogoFile(null);
                  setLogoPreview(null);
                  setLogoName("");
                }}
                className="px-6 py-3 rounded-full bg-white text-dark-forest hover:bg-gray-50 border border-gray-200 font-semibold text-sm transition-all"
              >
                Submit Another Request
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
