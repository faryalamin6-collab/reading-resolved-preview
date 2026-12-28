"use client"

import { useState } from "react"
import Link from "next/link"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  GraduationCap,
  User,
  Users,
  MapPin,
  ClipboardList,
  Heart,
  Send,
  CheckCircle2,
  ArrowRight,
} from "lucide-react"

const steps = [
  { id: 1, label: "Student", icon: GraduationCap },
  { id: 2, label: "Parents", icon: Users },
  { id: 3, label: "Address", icon: MapPin },
  { id: 4, label: "Health & Learning", icon: ClipboardList },
  { id: 5, label: "Your Child's Story", icon: Heart },
]

type FormData = {
  studentFirstName: string
  studentLastName: string
  age: string
  grade: string
  dob: string
  school: string
  fatherFirstName: string
  fatherLastName: string
  fatherPhone: string
  motherFirstName: string
  motherLastName: string
  motherPhone: string
  email: string
  country: string
  address1: string
  address2: string
  city: string
  province: string
  postalCode: string
  allergies: string
  hasIEP: string
  iepCopyWilling: string
  hasPsychoEd: string
  psychoEdCopyWilling: string
  medications: string
  handedness: string
  strengths: string
  growthAreas: string
  hopes: string
  goals: string
  referral: string
}

const initialFormData: FormData = {
  studentFirstName: "",
  studentLastName: "",
  age: "",
  grade: "",
  dob: "",
  school: "",
  fatherFirstName: "",
  fatherLastName: "",
  fatherPhone: "",
  motherFirstName: "",
  motherLastName: "",
  motherPhone: "",
  email: "",
  country: "canada",
  address1: "",
  address2: "",
  city: "",
  province: "",
  postalCode: "",
  allergies: "",
  hasIEP: "",
  iepCopyWilling: "",
  hasPsychoEd: "",
  psychoEdCopyWilling: "",
  medications: "",
  handedness: "",
  strengths: "",
  growthAreas: "",
  hopes: "",
  goals: "",
  referral: "",
}

function validateStep(step: number, data: FormData): string[] {
  const errors: string[] = []
  switch (step) {
    case 1:
      if (!data.studentFirstName.trim()) errors.push("Student first name is required.")
      if (!data.studentLastName.trim()) errors.push("Student last name is required.")
      if (!data.age) errors.push("Age is required.")
      if (!data.grade.trim()) errors.push("Grade is required.")
      if (!data.dob) errors.push("Date of birth is required.")
      if (!data.school.trim()) errors.push("School name is required.")
      break
    case 2:
      if (!data.fatherFirstName.trim()) errors.push("Father's first name is required.")
      if (!data.fatherLastName.trim()) errors.push("Father's last name is required.")
      if (!data.fatherPhone.trim()) errors.push("Father's phone number is required.")
      if (!data.motherFirstName.trim()) errors.push("Mother's first name is required.")
      if (!data.motherLastName.trim()) errors.push("Mother's last name is required.")
      if (!data.motherPhone.trim()) errors.push("Mother's phone number is required.")
      if (!data.email.trim()) errors.push("Email address is required.")
      break
    case 3:
      if (!data.address1.trim()) errors.push("Address Line 1 is required.")
      if (!data.city.trim()) errors.push("City is required.")
      if (!data.province.trim()) errors.push("Province is required.")
      if (!data.postalCode.trim()) errors.push("Postal code is required.")
      break
    case 4:
      if (!data.allergies.trim()) errors.push("Please describe any allergies (or type 'None').")
      if (!data.hasIEP) errors.push("Please indicate whether your child has an IEP.")
      if (!data.hasPsychoEd) errors.push("Please indicate whether your child has had a psychoeducational evaluation.")
      if (!data.medications) errors.push("Please indicate whether your child takes learning-related medications.")
      if (!data.handedness) errors.push("Please indicate your child's handedness.")
      break
    case 5:
      if (!data.strengths.trim()) errors.push("Please tell us about your child's strengths.")
      if (!data.growthAreas.trim()) errors.push("Please describe where your child could use support.")
      if (!data.hopes.trim()) errors.push("Please describe what a breakthrough would look like.")
      if (!data.goals.trim()) errors.push("Please describe your goals for working with us.")
      break
  }
  return errors
}

const countryLabels: Record<string, string> = {
  canada: "Canada",
  usa: "United States",
  other: "Other",
}

export default function RegisterPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [maxStep, setMaxStep] = useState(1)
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [stepErrors, setStepErrors] = useState<string[]>([])
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState("")
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [showTerms, setShowTerms] = useState(false)

  const totalSteps = steps.length

  function updateField(field: keyof FormData, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  function handleNext() {
    const errors = validateStep(currentStep, formData)
    if (errors.length > 0) {
      setStepErrors(errors)
      return
    }
    setStepErrors([])
    if (currentStep < totalSteps) {
      const next = currentStep + 1
      setCurrentStep(next)
      setMaxStep((prev) => Math.max(prev, next))
    }
  }

  function handlePrev() {
    setStepErrors([])
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  function handleStepClick(stepId: number) {
    if (stepId > maxStep) return
    setStepErrors([])
    setCurrentStep(stepId)
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const errors = validateStep(5, formData)
    if (errors.length > 0) {
      setStepErrors(errors)
      return
    }
    if (!agreedToTerms) return

    setSubmitting(true)
    setSubmitError("")

    const data = {
      studentFirstName: formData.studentFirstName,
      studentLastName: formData.studentLastName,
      age: formData.age,
      grade: formData.grade,
      dateOfBirth: formData.dob,
      school: formData.school,
      fatherFirstName: formData.fatherFirstName,
      fatherLastName: formData.fatherLastName,
      fatherPhone: formData.fatherPhone,
      motherFirstName: formData.motherFirstName,
      motherLastName: formData.motherLastName,
      motherPhone: formData.motherPhone,
      country: countryLabels[formData.country] ?? formData.country,
      addressLine1: formData.address1,
      addressLine2: formData.address2,
      city: formData.city,
      province: formData.province,
      postalCode: formData.postalCode,
      email: formData.email,
      allergies: formData.allergies,
      hasIEP: formData.hasIEP,
      iepCopyWilling: formData.iepCopyWilling,
      hasPsychoEd: formData.hasPsychoEd,
      psychoEdCopyWilling: formData.psychoEdCopyWilling,
      medications: formData.medications,
      handedness: formData.handedness,
      strengths: formData.strengths,
      growthAreas: formData.growthAreas,
      hopes: formData.hopes,
      goals: formData.goals,
      referral: formData.referral,
    }

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (!res.ok) {
        const json = await res.json()
        throw new Error(json.error || "Failed to submit registration.")
      }

      setSubmitted(true)
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center px-6 py-20">
        <div className="mx-auto max-w-lg text-center animate-fade-in">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
            <CheckCircle2 className="h-10 w-10 text-primary" />
          </div>
          <h1 className="font-serif text-5xl uppercase tracking-wide text-[#14262b]">
            Registration Submitted
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Thank you for registering your child with Reading Resolved. We will
            review your information and get back to you within 24 hours.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button asChild size="lg">
              <a
                href="/book"
              >
                Book My Free Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/">Return Home</Link>
            </Button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <>
      <main className="text-[#14262b]">
        {/* Hero Header */}
        <section className="bg-white pb-6 pt-10 lg:pb-8 lg:pt-16">
          <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-16">
            <div className="mx-auto max-w-2xl text-center">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#00A7B7]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#007f8b]">
                <GraduationCap className="h-4 w-4" />
                Start Their Journey
              </div>
              <h1 className="font-serif text-[2.75rem] uppercase leading-[0.95] tracking-wide text-[#14262b] sm:text-6xl lg:text-7xl text-balance">
                Student Registration
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#4a5a5e] sm:text-lg">
                Complete the form below so we can understand your child and create
                a personalized plan for their success.
              </p>
            </div>
          </div>
        </section>

        {/* Progress Steps */}
        <section className="bg-white">
          <div className="mx-auto max-w-3xl px-6 py-6">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => {
                const Icon = step.icon
                const isActive = step.id === currentStep
                const isComplete = step.id < currentStep
                const isReachable = step.id <= maxStep
                return (
                  <div key={step.id} className="flex flex-1 items-center">
                    <button
                      type="button"
                      onClick={() => handleStepClick(step.id)}
                      disabled={!isReachable}
                      className={`group flex flex-col items-center gap-1.5 transition-colors ${
                        isActive
                          ? "text-primary"
                          : isComplete
                          ? "text-primary/70"
                          : isReachable
                          ? "text-muted-foreground/50"
                          : "text-muted-foreground/30 cursor-not-allowed"
                      }`}
                    >
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all sm:h-12 sm:w-12 ${
                          isActive
                            ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/20"
                            : isComplete
                            ? "border-primary bg-primary/10 text-primary"
                            : isReachable
                            ? "border-border bg-background text-muted-foreground/50 group-hover:border-muted-foreground"
                            : "border-border bg-background text-muted-foreground/30"
                        }`}
                      >
                        {isComplete ? (
                          <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6" />
                        ) : (
                          <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                        )}
                      </div>
                      <span className="hidden text-xs font-medium sm:block">
                        {step.label}
                      </span>
                    </button>
                    {index < steps.length - 1 && (
                      <div
                        className={`mx-1 h-0.5 flex-1 rounded-full transition-colors sm:mx-2 ${
                          step.id < currentStep ? "bg-primary" : "bg-border"
                        }`}
                      />
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Form */}
        <section className="bg-[#00A7B7]/[0.05] py-12 lg:py-16">
          <div className="mx-auto max-w-3xl px-6 sm:px-8">
            <form onSubmit={handleSubmit} noValidate className="rounded-3xl bg-white p-6 shadow-sm sm:p-10">
              {/* Step 1: Student Info */}
              {currentStep === 1 && (
                <div className="animate-fade-in">
                  <div className="mb-8">
                    <h2 className="font-serif text-4xl uppercase tracking-wide text-[#14262b]">
                      Student Information
                    </h2>
                    <p className="mt-1 text-muted-foreground">
                      Tell us about the student who will be joining our program.
                    </p>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <Label className="text-sm font-medium text-foreground">
                        {"Student's"} Name <span className="text-destructive">*</span>
                      </Label>
                      <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <Label className="text-xs text-muted-foreground">
                            First Name
                          </Label>
                          <Input
                            value={formData.studentFirstName}
                            onChange={(e) => updateField("studentFirstName", e.target.value)}
                            className="mt-1 border-border bg-card"
                            placeholder="First name"
                          />
                        </div>
                        <div>
                          <Label className="text-xs text-muted-foreground">
                            Last Name
                          </Label>
                          <Input
                            value={formData.studentLastName}
                            onChange={(e) => updateField("studentLastName", e.target.value)}
                            className="mt-1 border-border bg-card"
                            placeholder="Last name"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                      <div>
                        <Label className="text-sm font-medium">
                          Age <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          type="number"
                          min={3}
                          max={20}
                          value={formData.age}
                          onChange={(e) => updateField("age", e.target.value)}
                          className="mt-2 border-border bg-card"
                          placeholder="Age"
                        />
                      </div>
                      <div>
                        <Label className="text-sm font-medium">
                          Grade <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          value={formData.grade}
                          onChange={(e) => updateField("grade", e.target.value)}
                          className="mt-2 border-border bg-card"
                          placeholder="e.g. Grade 4"
                        />
                      </div>
                      <div>
                        <Label className="text-sm font-medium">
                          Date of Birth <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          type="date"
                          value={formData.dob}
                          onChange={(e) => updateField("dob", e.target.value)}
                          className="mt-2 border-border bg-card"
                        />
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium">
                        School Attending <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        value={formData.school}
                        onChange={(e) => updateField("school", e.target.value)}
                        className="mt-2 border-border bg-card"
                        placeholder="Name of current school"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Parent Info */}
              {currentStep === 2 && (
                <div className="animate-fade-in">
                  <div className="mb-8">
                    <h2 className="font-serif text-4xl uppercase tracking-wide text-[#14262b]">
                      Parent / Guardian Information
                    </h2>
                    <p className="mt-1 text-muted-foreground">
                      How can we reach you?
                    </p>
                  </div>

                  <div className="space-y-8">
                    {/* Father */}
                    <div className="rounded-xl border border-border bg-card p-6">
                      <div className="mb-4 flex items-center gap-2">
                        <User className="h-5 w-5 text-primary" />
                        <h3 className="text-lg font-semibold">Parent/Guardian 1 (Relationship to student)</h3>
                      </div>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <Label className="text-xs text-muted-foreground">
                              First Name <span className="text-destructive">*</span>
                            </Label>
                            <Input
                              value={formData.fatherFirstName}
                              onChange={(e) => updateField("fatherFirstName", e.target.value)}
                              className="mt-1 border-border bg-background"
                              placeholder="First name"
                            />
                          </div>
                          <div>
                            <Label className="text-xs text-muted-foreground">
                              Last Name <span className="text-destructive">*</span>
                            </Label>
                            <Input
                              value={formData.fatherLastName}
                              onChange={(e) => updateField("fatherLastName", e.target.value)}
                              className="mt-1 border-border bg-background"
                              placeholder="Last name"
                            />
                          </div>
                        </div>
                        <div>
                          <Label className="text-xs text-muted-foreground">
                            Cell Phone <span className="text-destructive">*</span>
                          </Label>
                          <Input
                            type="tel"
                            value={formData.fatherPhone}
                            onChange={(e) => updateField("fatherPhone", e.target.value)}
                            className="mt-1 border-border bg-background"
                            placeholder="+1 (647) 000-0000"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Mother */}
                    <div className="rounded-xl border border-border bg-card p-6">
                      <div className="mb-4 flex items-center gap-2">
                        <User className="h-5 w-5 text-primary" />
                        <h3 className="text-lg font-semibold">Parent/Guardian 2 (Relationship to student)</h3>
                      </div>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <Label className="text-xs text-muted-foreground">
                              First Name <span className="text-destructive">*</span>
                            </Label>
                            <Input
                              value={formData.motherFirstName}
                              onChange={(e) => updateField("motherFirstName", e.target.value)}
                              className="mt-1 border-border bg-background"
                              placeholder="First name"
                            />
                          </div>
                          <div>
                            <Label className="text-xs text-muted-foreground">
                              Last Name <span className="text-destructive">*</span>
                            </Label>
                            <Input
                              value={formData.motherLastName}
                              onChange={(e) => updateField("motherLastName", e.target.value)}
                              className="mt-1 border-border bg-background"
                              placeholder="Last name"
                            />
                          </div>
                        </div>
                        <div>
                          <Label className="text-xs text-muted-foreground">
                            Cell Phone <span className="text-destructive">*</span>
                          </Label>
                          <Input
                            type="tel"
                            value={formData.motherPhone}
                            onChange={(e) => updateField("motherPhone", e.target.value)}
                            className="mt-1 border-border bg-background"
                            placeholder="+1 (647) 000-0000"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium">
                        Email Address <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        className="mt-2 border-border bg-card"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Address */}
              {currentStep === 3 && (
                <div className="animate-fade-in">
                  <div className="mb-8">
                    <h2 className="font-serif text-4xl uppercase tracking-wide text-[#14262b]">
                      Home Address
                    </h2>
                    <p className="mt-1 text-muted-foreground">
                      Used for session planning and communication.
                    </p>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <Label className="text-sm font-medium">Country</Label>
                      <Select
                        value={formData.country}
                        onValueChange={(val) => updateField("country", val)}
                      >
                        <SelectTrigger className="mt-2 border-border bg-card">
                          <SelectValue placeholder="Select country" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="canada">Canada</SelectItem>
                          <SelectItem value="usa">United States</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-sm font-medium">
                        Address Line 1 <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        value={formData.address1}
                        onChange={(e) => updateField("address1", e.target.value)}
                        className="mt-2 border-border bg-card"
                        placeholder="Street address"
                      />
                    </div>

                    <div>
                      <Label className="text-sm font-medium">
                        Address Line 2
                      </Label>
                      <Input
                        value={formData.address2}
                        onChange={(e) => updateField("address2", e.target.value)}
                        className="mt-2 border-border bg-card"
                        placeholder="Apartment, suite, unit, etc."
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div>
                        <Label className="text-sm font-medium">
                          City <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          value={formData.city}
                          onChange={(e) => updateField("city", e.target.value)}
                          className="mt-2 border-border bg-card"
                          placeholder="City"
                        />
                      </div>
                      <div>
                        <Label className="text-sm font-medium">
                          Province <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          value={formData.province}
                          onChange={(e) => updateField("province", e.target.value)}
                          className="mt-2 border-border bg-card"
                          placeholder="Province"
                        />
                      </div>
                      <div>
                        <Label className="text-sm font-medium">
                          Postal Code <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          value={formData.postalCode}
                          onChange={(e) => updateField("postalCode", e.target.value)}
                          className="mt-2 border-border bg-card"
                          placeholder="A1A 1A1"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Health & Learning */}
              {currentStep === 4 && (
                <div className="animate-fade-in">
                  <div className="mb-8">
                    <h2 className="font-serif text-4xl uppercase tracking-wide text-[#14262b]">
                      Health & Learning Profile
                    </h2>
                    <p className="mt-1 text-muted-foreground">
                      This information helps us tailor our approach to your child.
                    </p>
                  </div>

                  <div className="space-y-8">
                    <div>
                      <Label className="text-sm font-medium">
                        Does your child have any allergies (especially food
                        allergies)? <span className="text-destructive">*</span>
                      </Label>
                      <Textarea
                        value={formData.allergies}
                        onChange={(e) => updateField("allergies", e.target.value)}
                        rows={3}
                        className="mt-2 border-border bg-card"
                        placeholder="List any allergies or type 'None'"
                      />
                    </div>

                    {/* IEP */}
                    <div className="rounded-xl border border-border bg-card p-6">
                      <Label className="text-sm font-medium">
                        Does your child have an IEP or equivalent document?{" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <RadioGroup
                        value={formData.hasIEP}
                        onValueChange={(val) => updateField("hasIEP", val)}
                        className="mt-3 flex gap-6"
                      >
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="yes" id="iep-yes" />
                          <Label htmlFor="iep-yes" className="font-normal">
                            Yes
                          </Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="no" id="iep-no" />
                          <Label htmlFor="iep-no" className="font-normal">
                            No
                          </Label>
                        </div>
                      </RadioGroup>
                      <div className="mt-4 border-t border-border pt-4">
                        <Label className="text-sm text-muted-foreground">
                          If yes, will you be willing to provide a copy?
                        </Label>
                        <RadioGroup
                          value={formData.iepCopyWilling}
                          onValueChange={(val) => updateField("iepCopyWilling", val)}
                          className="mt-2 flex gap-6"
                        >
                          <div className="flex items-center gap-2">
                            <RadioGroupItem value="yes" id="iep-copy-yes" />
                            <Label htmlFor="iep-copy-yes" className="font-normal">
                              Yes
                            </Label>
                          </div>
                          <div className="flex items-center gap-2">
                            <RadioGroupItem value="no" id="iep-copy-no" />
                            <Label htmlFor="iep-copy-no" className="font-normal">
                              No
                            </Label>
                          </div>
                        </RadioGroup>
                      </div>
                    </div>

                    {/* Psycho-Ed */}
                    <div className="rounded-xl border border-border bg-card p-6">
                      <Label className="text-sm font-medium">
                        Has your child had a psychoeducational evaluation done?{" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <RadioGroup
                        value={formData.hasPsychoEd}
                        onValueChange={(val) => updateField("hasPsychoEd", val)}
                        className="mt-3 flex gap-6"
                      >
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="yes" id="psycho-yes" />
                          <Label htmlFor="psycho-yes" className="font-normal">
                            Yes
                          </Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="no" id="psycho-no" />
                          <Label htmlFor="psycho-no" className="font-normal">
                            No
                          </Label>
                        </div>
                      </RadioGroup>
                      <div className="mt-4 border-t border-border pt-4">
                        <Label className="text-sm text-muted-foreground">
                          If yes, will you be willing to provide a copy?
                        </Label>
                        <RadioGroup
                          value={formData.psychoEdCopyWilling}
                          onValueChange={(val) => updateField("psychoEdCopyWilling", val)}
                          className="mt-2 flex gap-6"
                        >
                          <div className="flex items-center gap-2">
                            <RadioGroupItem value="yes" id="psycho-copy-yes" />
                            <Label
                              htmlFor="psycho-copy-yes"
                              className="font-normal"
                            >
                              Yes
                            </Label>
                          </div>
                          <div className="flex items-center gap-2">
                            <RadioGroupItem value="no" id="psycho-copy-no" />
                            <Label
                              htmlFor="psycho-copy-no"
                              className="font-normal"
                            >
                              No
                            </Label>
                          </div>
                        </RadioGroup>
                      </div>
                    </div>

                    {/* Medications */}
                    <div className="rounded-xl border border-border bg-card p-6">
                      <Label className="text-sm font-medium">
                        Is your child currently taking any medications that support
                        their learning (e.g. for focus, anxiety, etc.)?{" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <RadioGroup
                        value={formData.medications}
                        onValueChange={(val) => updateField("medications", val)}
                        className="mt-3 flex gap-6"
                      >
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="yes" id="meds-yes" />
                          <Label htmlFor="meds-yes" className="font-normal">
                            Yes
                          </Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="no" id="meds-no" />
                          <Label htmlFor="meds-no" className="font-normal">
                            No
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>

                    {/* Handedness */}
                    <div>
                      <Label className="text-sm font-medium">
                        Is your child left-handed, right-handed, or ambidextrous?{" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <RadioGroup
                        value={formData.handedness}
                        onValueChange={(val) => updateField("handedness", val)}
                        className="mt-3 flex flex-wrap gap-6"
                      >
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="left" id="hand-left" />
                          <Label htmlFor="hand-left" className="font-normal">
                            Left
                          </Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="right" id="hand-right" />
                          <Label htmlFor="hand-right" className="font-normal">
                            Right
                          </Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="ambidextrous" id="hand-ambidextrous" />
                          <Label htmlFor="hand-ambidextrous" className="font-normal">
                            Ambidextrous
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 5: Your Child's Story */}
              {currentStep === 5 && (
                <div className="animate-fade-in">
                  <div className="mb-8">
                    <h2 className="font-serif text-4xl uppercase tracking-wide text-[#14262b]">
                      {"Your Child's"} Story
                    </h2>
                    <p className="mt-1 text-muted-foreground">
                      Help us see the whole child, their personality, their
                      spark, and how we can best support them.
                    </p>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <Label htmlFor="strengths" className="text-sm font-medium">
                        Tell us about your child! What are they great at, what
                        lights them up, and what makes them uniquely them?{" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <Textarea
                        id="strengths"
                        value={formData.strengths}
                        onChange={(e) => updateField("strengths", e.target.value)}
                        rows={4}
                        className="mt-2 border-border bg-card"
                        placeholder="e.g. They love animals, are incredibly creative, have a great sense of humor..."
                      />
                    </div>

                    <div>
                      <Label htmlFor="growth-areas" className="text-sm font-medium">
                        Where could your child use a little extra support or
                        encouragement? (Academics and beyond){" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <Textarea
                        id="growth-areas"
                        value={formData.growthAreas}
                        onChange={(e) => updateField("growthAreas", e.target.value)}
                        rows={4}
                        className="mt-2 border-border bg-card"
                        placeholder="e.g. Building confidence in reading, staying focused on homework, feeling more comfortable in class..."
                      />
                    </div>

                    <div>
                      <Label htmlFor="hopes" className="text-sm font-medium">
                        What would a breakthrough look like for your child
                        academically? What would make you feel relieved and
                        hopeful?{" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <Textarea
                        id="hopes"
                        value={formData.hopes}
                        onChange={(e) => updateField("hopes", e.target.value)}
                        rows={4}
                        className="mt-2 border-border bg-card"
                        placeholder="e.g. Seeing them pick up a book on their own, feeling confident before a test, enjoying school again..."
                      />
                    </div>

                    <div>
                      <Label htmlFor="goals" className="text-sm font-medium">
                        What do you hope your child will gain from working with
                        us?{" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <Textarea
                        id="goals"
                        value={formData.goals}
                        onChange={(e) => updateField("goals", e.target.value)}
                        rows={4}
                        className="mt-2 border-border bg-card"
                        placeholder="e.g. A love for reading, stronger self-belief, skills to succeed independently..."
                      />
                    </div>

                    <div>
                      <Label htmlFor="referral" className="text-sm font-medium">
                        How did you hear about us?
                      </Label>
                      <Input
                        id="referral"
                        value={formData.referral}
                        onChange={(e) => updateField("referral", e.target.value)}
                        className="mt-2 border-border bg-card"
                        placeholder="e.g. Google, a friend, school recommendation"
                      />
                    </div>

                    {/* Terms */}
                    <div className="rounded-xl border border-border bg-card p-6">
                      <div className="flex items-start gap-3">
                        <Checkbox
                          id="terms"
                          checked={agreedToTerms}
                          onCheckedChange={(checked) =>
                            setAgreedToTerms(checked === true)
                          }
                          className="mt-0.5"
                        />
                        <Label
                          htmlFor="terms"
                          className="text-sm font-normal leading-relaxed text-muted-foreground"
                        >
                          I agree to the{" "}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault()
                              setShowTerms(true)
                            }}
                            className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                          >
                            Terms & Conditions
                          </button>{" "}
                          and consent to Reading Resolved collecting and using the
                          information provided above to support my child&apos;s
                          learning.{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Validation errors */}
              {stepErrors.length > 0 && (
                <div className="mt-6 rounded-lg border border-destructive/30 bg-destructive/5 p-4">
                  <p className="mb-2 text-sm font-medium text-destructive">
                    Please complete the following before continuing:
                  </p>
                  <ul className="space-y-1">
                    {stepErrors.map((err, i) => (
                      <li key={i} className="text-sm text-destructive/80">
                        • {err}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Navigation */}
              <div className="mt-10 flex items-center justify-between border-t border-border pt-8">
                <div>
                  {currentStep > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handlePrev}
                      size="lg"
                    >
                      Back
                    </Button>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  {submitError && (
                    <p className="text-sm text-destructive">{submitError}</p>
                  )}
                  <span className="text-sm text-muted-foreground">
                    Step {currentStep} of {totalSteps}
                  </span>
                  {currentStep < totalSteps ? (
                    <Button type="button" onClick={handleNext} size="lg">
                      Continue
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      size="lg"
                      disabled={!agreedToTerms || submitting}
                      className="shadow-lg shadow-primary/20"
                    >
                      {submitting ? (
                        <>
                          <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Send className="mr-2 h-4 w-4" />
                          Submit Registration
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* Terms & Conditions Modal */}
      {showTerms && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 p-4 backdrop-blur-sm"
          onClick={() => setShowTerms(false)}
        >
          <div
            className="relative max-h-[85vh] w-full max-w-2xl overflow-hidden rounded-2xl bg-background shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <h2 className="font-serif text-xl text-foreground">
                Terms & Conditions
              </h2>
              <button
                type="button"
                onClick={() => setShowTerms(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                aria-label="Close terms and conditions"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="overflow-y-auto px-6 py-6" style={{ maxHeight: "calc(85vh - 130px)" }}>
              <div className="flex flex-col gap-6 text-sm leading-relaxed text-muted-foreground">
                <div>
                  <h3 className="mb-2 font-semibold text-foreground">1. Services</h3>
                  <p>
                    Reading Resolved provides specialized educational support including dyslexia intervention, academic tutoring, structured math support, and life coaching for students with learning differences. Sessions are provided on a 1-on-1 basis either online or in-person at our Mississauga location.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-foreground">2. Registration & Information</h3>
                  <p>
                    By completing this registration form, you consent to Reading Resolved collecting and using the information provided to support your child{"'"}s learning. All information provided must be accurate and complete. You agree to notify us of any changes to the information provided.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-foreground">3. Privacy & Confidentiality</h3>
                  <p>
                    All personal information collected through this form is kept strictly confidential. We do not share, sell, or distribute your personal information to third parties. Student records, assessments, and progress reports are stored securely and only accessible to authorized Reading Resolved staff directly involved in your child{"'"}s program.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-foreground">4. Sessions & Scheduling</h3>
                  <p>
                    Sessions are scheduled in advance and require 24-hour notice for cancellations or rescheduling. Late cancellations or no-shows may be subject to the full session fee. Reading Resolved reserves the right to adjust scheduling as needed with reasonable notice.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-foreground">5. Payment & Fees</h3>
                  <p>
                    Session fees are as listed on our website and are due at the time of service or as agreed upon in advance. Rates may be subject to change with 30 days written notice. All fees are in Canadian dollars (CAD).
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-foreground">6. Scope of Services</h3>
                  <p>
                    Reading Resolved provides educational support services only. We do not provide medical, psychological, or therapeutic services. Our life coaching program is educational in nature and is not a substitute for professional therapy or counseling.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-foreground">7. Consent for Minors</h3>
                  <p>
                    By registering your child, you confirm that you are the parent or legal guardian with authority to consent to these services on behalf of the student. You agree to be responsible for all fees and obligations under these terms.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-foreground">8. Limitation of Liability</h3>
                  <p>
                    While Reading Resolved is committed to providing the highest quality educational support, we cannot guarantee specific academic outcomes. Progress varies by individual and depends on multiple factors including attendance, practice, and the nature of the learning difference.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-foreground">9. Modifications</h3>
                  <p>
                    Reading Resolved reserves the right to update these Terms & Conditions at any time. Continued use of our services after changes constitutes acceptance of the updated terms. We will make reasonable efforts to notify clients of significant changes.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-foreground">10. Contact</h3>
                  <p>
                    If you have questions about these terms, please contact us at readingresolved@gmail.com or call +1 (647) 632-5801.
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="border-t border-border px-6 py-4">
              <Button
                type="button"
                onClick={() => setShowTerms(false)}
                className="w-full"
                size="lg"
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
