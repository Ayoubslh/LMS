import React from 'react'
import { View, Text, ScrollView, Pressable } from 'react-native'
import { Container } from '@/components/Container'
import { Button } from '@/components/Button'
import { MaterialIcons } from '@expo/vector-icons'
import { useRouter, useLocalSearchParams } from 'expo-router'
import { LinearGradient } from 'expo-linear-gradient'
import { PALETTE } from '@/constants/palette'

export default function PendingDetail() {
  const router = useRouter()
  const params = useLocalSearchParams()
  
  // Mock data - replace with real data from API
  const application = {
    id: params.id || '1',
    type: 'Loan Application',
    amount: '$15,000.00',
    status: 'under-review',
    submittedDate: '2025-01-20',
    estimatedDecision: '2025-01-25',
    purpose: 'Home Improvement',
    interestRate: '5.5% (estimated)',
    repaymentPeriod: '24 months',
  }

  const timeline = [
    { date: '2025-01-20', title: 'Application Submitted', status: 'completed', description: 'Your application has been received' },
    { date: '2025-01-21', title: 'Document Verification', status: 'completed', description: 'All documents verified successfully' },
    { date: '2025-01-22', title: 'Credit Check', status: 'in-progress', description: 'Assessing your credit history' },
    { date: 'Pending', title: 'Approval Decision', status: 'pending', description: 'Final review by our team' },
    { date: 'Pending', title: 'Fund Disbursement', status: 'pending', description: 'Funds will be transferred to your account' },
  ]

  const uploadedDocuments = [
    { name: 'Government ID', status: 'verified' },
    { name: 'Proof of Address', status: 'verified' },
    { name: 'Income Statement', status: 'verified' },
    { name: 'Bank Statement', status: 'verified' },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
      case 'in-progress':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300'
      default:
        return 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
    }
  }

  return (
    <Container className="flex-1 bg-white dark:bg-[#071018]">
      {/* Header */}
      <View className="flex-row items-center py-4 px-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0b1220]">
        <Pressable onPress={() => router.back()} className="mr-3">
          <MaterialIcons name="arrow-back" size={24} color="#51D6E0" />
        </Pressable>
        <Text className="text-black dark:text-white text-xl font-bold">Application Status</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 60 }}>
        {/* Application Summary */}
        <LinearGradient
          colors={PALETTE}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          className="mt-4 mb-4 overflow-hidden rounded-3xl p-6 shadow-md"
        >
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-white text-2xl font-extrabold">{application.type}</Text>
            <View className="bg-white/30 px-3 py-1 rounded-full">
              <Text className="text-white text-xs font-semibold uppercase">
                {application.status.replace('-', ' ')}
              </Text>
            </View>
          </View>
          
          <Text className="text-white/90 text-sm mb-4">Application ID: {application.id}</Text>
          
          <View className="border-t border-white/20 pt-4">
            <Text className="text-white/80 text-xs uppercase tracking-wide">Requested Amount</Text>
            <Text className="text-white text-3xl font-extrabold mt-1">{application.amount}</Text>
          </View>

          <View className="flex-row justify-between mt-4">
            <View>
              <Text className="text-white/80 text-xs">Submitted</Text>
              <Text className="text-white text-sm font-bold mt-1">{application.submittedDate}</Text>
            </View>
            <View>
              <Text className="text-white/80 text-xs">Est. Decision</Text>
              <Text className="text-white text-sm font-bold mt-1">{application.estimatedDecision}</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Application Details */}
        <View className="bg-white dark:bg-[#0D1821] rounded-2xl p-4 mb-4 border border-gray-100 dark:border-gray-700">
          <Text className="text-base font-semibold text-gray-900 dark:text-gray-100 mb-3">
            Application Details
          </Text>
          
          <View className="flex-row justify-between py-3 border-b border-gray-100 dark:border-gray-700">
            <Text className="text-gray-600 dark:text-gray-400">Purpose</Text>
            <Text className="text-gray-900 dark:text-white font-medium">{application.purpose}</Text>
          </View>
          
          <View className="flex-row justify-between py-3 border-b border-gray-100 dark:border-gray-700">
            <Text className="text-gray-600 dark:text-gray-400">Interest Rate</Text>
            <Text className="text-gray-900 dark:text-white font-medium">{application.interestRate}</Text>
          </View>
          
          <View className="flex-row justify-between py-3">
            <Text className="text-gray-600 dark:text-gray-400">Repayment Period</Text>
            <Text className="text-gray-900 dark:text-white font-medium">{application.repaymentPeriod}</Text>
          </View>
        </View>

        {/* Timeline */}
        <View className="bg-white dark:bg-[#0D1821] rounded-2xl p-4 mb-4 border border-gray-100 dark:border-gray-700">
          <Text className="text-base font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Application Timeline
          </Text>
          
          {timeline.map((step, index) => (
            <View key={index} className="flex-row mb-4">
              <View className="items-center mr-3">
                <View
                  className={`w-10 h-10 rounded-full items-center justify-center ${
                    step.status === 'completed'
                      ? 'bg-green-500'
                      : step.status === 'in-progress'
                      ? 'bg-yellow-500'
                      : 'bg-gray-300 dark:bg-gray-700'
                  }`}
                >
                  <MaterialIcons
                    name={
                      step.status === 'completed'
                        ? 'check'
                        : step.status === 'in-progress'
                        ? 'autorenew'
                        : 'schedule'
                    }
                    size={20}
                    color="#fff"
                  />
                </View>
                {index < timeline.length - 1 && (
                  <View className="w-0.5 h-12 bg-gray-200 dark:bg-gray-700 mt-1" />
                )}
              </View>
              <View className="flex-1">
                <View className="flex-row justify-between items-start">
                  <Text className="text-gray-900 dark:text-white font-semibold">{step.title}</Text>
                  <Text className="text-xs text-gray-500 dark:text-gray-400">{step.date}</Text>
                </View>
                <Text className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {step.description}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Uploaded Documents */}
        <View className="bg-white dark:bg-[#0D1821] rounded-2xl p-4 mb-4 border border-gray-100 dark:border-gray-700">
          <Text className="text-base font-semibold text-gray-900 dark:text-gray-100 mb-3">
            Uploaded Documents
          </Text>
          
          {uploadedDocuments.map((doc, index) => (
            <View
              key={index}
              className={`flex-row justify-between items-center py-3 ${
                index < uploadedDocuments.length - 1 ? 'border-b border-gray-100 dark:border-gray-700' : ''
              }`}
            >
              <View className="flex-row items-center flex-1">
                <MaterialIcons name="description" size={20} color="#51D6E0" />
                <Text className="text-gray-900 dark:text-white ml-2">{doc.name}</Text>
              </View>
              <View className="bg-green-100 dark:bg-green-900/30 px-3 py-1 rounded-full">
                <Text className="text-green-700 dark:text-green-300 text-xs font-medium">
                  {doc.status}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Actions */}
        <View className="mb-4">
          <Button variant="ghost" className="w-full py-3 mb-2">
            <Text className="text-gray-800 dark:text-gray-200 text-center">Upload Additional Documents</Text>
          </Button>
          <Button variant="ghost" className="w-full py-3">
            <Text className="text-gray-800 dark:text-gray-200 text-center">Contact Support</Text>
          </Button>
        </View>
      </ScrollView>
    </Container>
  )
}
