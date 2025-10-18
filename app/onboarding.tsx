import React, { useState } from 'react'
import { View, Text, ScrollView, TextInput, Pressable } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { PALETTE } from '@/constants/palette'
import { Button } from '@/components/Button'
import { MaterialIcons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { Container } from '@/components/Container'
import FileUploader from '@/components/FileUploader'

type Step = 1 | 2 | 3 | 4

export default function Onboarding() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState<Step>(1)
  
  // Step 1: Employment Info
  const [employmentData, setEmploymentData] = useState({
    occupation: '',
    employer: '',
    monthlyIncome: '',
    employmentStatus: 'employed' as 'employed' | 'self-employed' | 'unemployed',
  })
  
  // Step 2: Financial Info
  const [financialData, setFinancialData] = useState({
    monthlyExpenses: '',
    existingLoans: '',
    creditScore: '',
    bankName: '',
  })
  
  // Step 3: Risk Assessment
  const [riskData, setRiskData] = useState({
    purpose: '' as 'personal' | 'business' | 'education' | 'medical' | 'other',
    loanAmount: '',
    repaymentPeriod: '',
  })
  
  // Step 4: Documents
  const [documents, setDocuments] = useState({
    idProof: [] as any[],
    addressProof: [] as any[],
    incomeProof: [] as any[],
  })

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep((currentStep + 1) as Step)
    } else {
      handleComplete()
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((currentStep - 1) as Step)
    }
  }

  const handleComplete = () => {
    // TODO: Submit onboarding data to API
    console.log('Onboarding complete:', {
      employmentData,
      financialData,
      riskData,
      documents,
    })
    router.replace('/(tabs)/home' as any)
  }

  const renderProgressBar = () => (
    <View className="flex-row px-6 py-4">
      {[1, 2, 3, 4].map((step) => (
        <View
          key={step}
          className={`flex-1 h-2 rounded-full mx-1 ${
            step <= currentStep ? 'bg-palette-2' : 'bg-gray-200 dark:bg-gray-700'
          }`}
        />
      ))}
    </View>
  )

  const renderStep1 = () => (
    <View className="px-6">
      <Text className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        Employment Information
      </Text>
      <Text className="text-gray-600 dark:text-gray-400 mb-6">
        Tell us about your current employment
      </Text>

      {/* Employment Status */}
      <View className="mb-4">
        <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Employment Status
        </Text>
        <View className="flex-row">
          {(['employed', 'self-employed', 'unemployed'] as const).map((status) => (
            <Pressable
              key={status}
              onPress={() => setEmploymentData({ ...employmentData, employmentStatus: status })}
              className={`flex-1 mr-2 py-3 rounded-xl border-2 items-center ${
                employmentData.employmentStatus === status
                  ? 'border-palette-2 bg-palette-2/10'
                  : 'border-gray-200 dark:border-gray-700'
              }`}
            >
              <Text className={`text-sm font-medium ${
                employmentData.employmentStatus === status
                  ? 'text-palette-2'
                  : 'text-gray-600 dark:text-gray-400'
              }`}>
                {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Occupation */}
      <View className="mb-4">
        <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Occupation
        </Text>
        <TextInput
          value={employmentData.occupation}
          onChangeText={(text) => setEmploymentData({ ...employmentData, occupation: text })}
          placeholder="e.g., Software Engineer"
          placeholderTextColor="#999"
          className="bg-gray-50 dark:bg-[#0D1821] rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-4 text-gray-900 dark:text-white"
        />
      </View>

      {/* Employer */}
      <View className="mb-4">
        <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Employer / Company
        </Text>
        <TextInput
          value={employmentData.employer}
          onChangeText={(text) => setEmploymentData({ ...employmentData, employer: text })}
          placeholder="e.g., ABC Corp"
          placeholderTextColor="#999"
          className="bg-gray-50 dark:bg-[#0D1821] rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-4 text-gray-900 dark:text-white"
        />
      </View>

      {/* Monthly Income */}
      <View className="mb-4">
        <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Monthly Income ($)
        </Text>
        <TextInput
          value={employmentData.monthlyIncome}
          onChangeText={(text) => setEmploymentData({ ...employmentData, monthlyIncome: text })}
          placeholder="e.g., 5000"
          placeholderTextColor="#999"
          keyboardType="numeric"
          className="bg-gray-50 dark:bg-[#0D1821] rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-4 text-gray-900 dark:text-white"
        />
      </View>
    </View>
  )

  const renderStep2 = () => (
    <View className="px-6">
      <Text className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        Financial Overview
      </Text>
      <Text className="text-gray-600 dark:text-gray-400 mb-6">
        Help us understand your financial situation
      </Text>

      {/* Monthly Expenses */}
      <View className="mb-4">
        <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Monthly Expenses ($)
        </Text>
        <TextInput
          value={financialData.monthlyExpenses}
          onChangeText={(text) => setFinancialData({ ...financialData, monthlyExpenses: text })}
          placeholder="e.g., 2500"
          placeholderTextColor="#999"
          keyboardType="numeric"
          className="bg-gray-50 dark:bg-[#0D1821] rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-4 text-gray-900 dark:text-white"
        />
      </View>

      {/* Existing Loans */}
      <View className="mb-4">
        <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Total Existing Loans ($)
        </Text>
        <TextInput
          value={financialData.existingLoans}
          onChangeText={(text) => setFinancialData({ ...financialData, existingLoans: text })}
          placeholder="e.g., 10000 (or 0)"
          placeholderTextColor="#999"
          keyboardType="numeric"
          className="bg-gray-50 dark:bg-[#0D1821] rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-4 text-gray-900 dark:text-white"
        />
      </View>

      {/* Credit Score */}
      <View className="mb-4">
        <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Credit Score (Optional)
        </Text>
        <TextInput
          value={financialData.creditScore}
          onChangeText={(text) => setFinancialData({ ...financialData, creditScore: text })}
          placeholder="e.g., 720"
          placeholderTextColor="#999"
          keyboardType="numeric"
          className="bg-gray-50 dark:bg-[#0D1821] rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-4 text-gray-900 dark:text-white"
        />
      </View>

      {/* Bank Name */}
      <View className="mb-4">
        <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Primary Bank
        </Text>
        <TextInput
          value={financialData.bankName}
          onChangeText={(text) => setFinancialData({ ...financialData, bankName: text })}
          placeholder="e.g., Chase Bank"
          placeholderTextColor="#999"
          className="bg-gray-50 dark:bg-[#0D1821] rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-4 text-gray-900 dark:text-white"
        />
      </View>
    </View>
  )

  const renderStep3 = () => (
    <View className="px-6">
      <Text className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        Loan Preferences
      </Text>
      <Text className="text-gray-600 dark:text-gray-400 mb-6">
        Tell us what you're looking for
      </Text>

      {/* Loan Purpose */}
      <View className="mb-4">
        <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Loan Purpose
        </Text>
        <View className="flex-row flex-wrap">
          {(['personal', 'business', 'education', 'medical', 'other'] as const).map((purpose) => (
            <Pressable
              key={purpose}
              onPress={() => setRiskData({ ...riskData, purpose })}
              className={`mr-2 mb-2 py-2 px-4 rounded-xl border-2 ${
                riskData.purpose === purpose
                  ? 'border-palette-2 bg-palette-2/10'
                  : 'border-gray-200 dark:border-gray-700'
              }`}
            >
              <Text className={`text-sm font-medium ${
                riskData.purpose === purpose
                  ? 'text-palette-2'
                  : 'text-gray-600 dark:text-gray-400'
              }`}>
                {purpose.charAt(0).toUpperCase() + purpose.slice(1)}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Loan Amount */}
      <View className="mb-4">
        <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Desired Loan Amount ($)
        </Text>
        <TextInput
          value={riskData.loanAmount}
          onChangeText={(text) => setRiskData({ ...riskData, loanAmount: text })}
          placeholder="e.g., 15000"
          placeholderTextColor="#999"
          keyboardType="numeric"
          className="bg-gray-50 dark:bg-[#0D1821] rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-4 text-gray-900 dark:text-white"
        />
      </View>

      {/* Repayment Period */}
      <View className="mb-4">
        <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Repayment Period (months)
        </Text>
        <TextInput
          value={riskData.repaymentPeriod}
          onChangeText={(text) => setRiskData({ ...riskData, repaymentPeriod: text })}
          placeholder="e.g., 12"
          placeholderTextColor="#999"
          keyboardType="numeric"
          className="bg-gray-50 dark:bg-[#0D1821] rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-4 text-gray-900 dark:text-white"
        />
      </View>
    </View>
  )

  const renderStep4 = () => (
    <View className="px-6">
      <Text className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        Upload Documents
      </Text>
      <Text className="text-gray-600 dark:text-gray-400 mb-6">
        Please upload required documents for verification
      </Text>

      {/* ID Proof */}
      <View className="mb-4">
        <FileUploader
          label="ID Proof (Passport, Driver's License)"
          multiple
          onChange={(files) => setDocuments({ ...documents, idProof: files })}
        />
      </View>

      {/* Address Proof */}
      <View className="mb-4">
        <FileUploader
          label="Address Proof (Utility Bill, Bank Statement)"
          multiple
          onChange={(files) => setDocuments({ ...documents, addressProof: files })}
        />
      </View>

      {/* Income Proof */}
      <View className="mb-4">
        <FileUploader
          label="Income Proof (Pay Slips, Tax Returns)"
          multiple
          onChange={(files) => setDocuments({ ...documents, incomeProof: files })}
        />
      </View>
    </View>
  )

  return (
    <Container className="flex-1 bg-white dark:bg-[#071018]">
      <ScrollView>
        {/* Header */}
        <LinearGradient
          colors={PALETTE}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ paddingVertical: 30, paddingHorizontal: 24 }}
        >
          <View className="flex-row items-center justify-between">
            {currentStep > 1 && (
              <Pressable onPress={handleBack}>
                <MaterialIcons name="arrow-back" size={24} color="#fff" />
              </Pressable>
            )}
            <View className="flex-1 items-center">
              <Text className="text-white text-xl font-bold">
                Step {currentStep} of 4
              </Text>
            </View>
            <View style={{ width: 24 }} />
          </View>
        </LinearGradient>

        {/* Progress Bar */}
        {renderProgressBar()}

        {/* Content */}
        <View className="py-6">
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
          {currentStep === 4 && renderStep4()}
        </View>

        {/* Navigation Buttons */}
        <View className="px-6 pb-8">
          <Button variant="primary" onPress={handleNext} className="w-full py-4">
            <Text className="text-white text-base font-semibold text-center">
              {currentStep === 4 ? 'Complete Setup' : 'Continue'}
            </Text>
          </Button>
        </View>
      </ScrollView>
    </Container>
  )
}
