import React from 'react'
import { View, Text, ScrollView, Pressable } from 'react-native'
import { Container } from '@/components/Container'
import { Button } from '@/components/Button'
import { MaterialIcons } from '@expo/vector-icons'
import { useRouter, useLocalSearchParams } from 'expo-router'
import { LinearGradient } from 'expo-linear-gradient'
import { PALETTE } from '@/constants/palette'

export default function LoanDetail() {
  const router = useRouter()
  const params = useLocalSearchParams()
  
  // Mock data - replace with real data from API or store
  const loan = {
    id: params.id || '1',
    name: 'Personal Loan #1',
    amount: '$15,000.00',
    amountDue: '$12,250.00',
    status: 'active',
    interestRate: '5.5%',
    loanDate: '2024-06-15',
    dueDate: '2025-06-15',
    monthlyPayment: '$1,020.00',
    nextPaymentDate: '2025-02-01',
    remainingPayments: 12,
    description: 'Personal loan for home improvements and debt consolidation',
  }

  const paymentSchedule = [
    { date: '2025-02-01', amount: '$1,020.00', status: 'upcoming' },
    { date: '2025-01-01', amount: '$1,020.00', status: 'paid' },
    { date: '2024-12-01', amount: '$1,020.00', status: 'paid' },
    { date: '2024-11-01', amount: '$1,020.00', status: 'paid' },
  ]

  return (
    <Container className="flex-1 bg-white dark:bg-[#071018]">
      {/* Header */}
      <View className="flex-row items-center py-4 px-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0b1220]">
        <Pressable onPress={() => router.back()} className="mr-3">
          <MaterialIcons name="arrow-back" size={24} color="#51D6E0" />
        </Pressable>
        <Text className="text-black dark:text-white text-xl font-bold">Loan Details</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 60 }}>
        {/* Loan Summary Card */}
        <LinearGradient
          colors={PALETTE}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          className="mt-4 mb-4 overflow-hidden rounded-3xl p-6 shadow-md"
        >
          <Text className="text-white text-2xl font-extrabold">{loan.name}</Text>
          <Text className="text-white/90 text-sm mt-1">{loan.description}</Text>
          
          <View className="border-t border-white/20 pt-4 mt-4">
            <Text className="text-white/80 text-xs uppercase tracking-wide">Total Amount</Text>
            <Text className="text-white text-3xl font-extrabold mt-1">{loan.amount}</Text>
          </View>

          <View className="flex-row justify-between mt-4">
            <View>
              <Text className="text-white/80 text-xs">Amount Due</Text>
              <Text className="text-white text-lg font-bold mt-1">{loan.amountDue}</Text>
            </View>
            <View>
              <Text className="text-white/80 text-xs">Interest Rate</Text>
              <Text className="text-white text-lg font-bold mt-1">{loan.interestRate}</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Loan Info */}
        <View className="bg-white dark:bg-[#0D1821] rounded-2xl p-4 mb-4 border border-gray-100 dark:border-gray-700">
          <Text className="text-base font-semibold text-gray-900 dark:text-gray-100 mb-3">
            Loan Information
          </Text>
          
          <View className="flex-row justify-between py-3 border-b border-gray-100 dark:border-gray-700">
            <Text className="text-gray-600 dark:text-gray-400">Loan Date</Text>
            <Text className="text-gray-900 dark:text-white font-medium">{loan.loanDate}</Text>
          </View>
          
          <View className="flex-row justify-between py-3 border-b border-gray-100 dark:border-gray-700">
            <Text className="text-gray-600 dark:text-gray-400">Due Date</Text>
            <Text className="text-gray-900 dark:text-white font-medium">{loan.dueDate}</Text>
          </View>
          
          <View className="flex-row justify-between py-3 border-b border-gray-100 dark:border-gray-700">
            <Text className="text-gray-600 dark:text-gray-400">Monthly Payment</Text>
            <Text className="text-gray-900 dark:text-white font-medium">{loan.monthlyPayment}</Text>
          </View>
          
          <View className="flex-row justify-between py-3">
            <Text className="text-gray-600 dark:text-gray-400">Remaining Payments</Text>
            <Text className="text-gray-900 dark:text-white font-medium">{loan.remainingPayments}</Text>
          </View>
        </View>

        {/* Payment Schedule */}
        <View className="bg-white dark:bg-[#0D1821] rounded-2xl p-4 mb-4 border border-gray-100 dark:border-gray-700">
          <Text className="text-base font-semibold text-gray-900 dark:text-gray-100 mb-3">
            Payment Schedule
          </Text>
          
          {paymentSchedule.map((payment, index) => (
            <View
              key={index}
              className={`flex-row justify-between items-center py-3 ${
                index < paymentSchedule.length - 1 ? 'border-b border-gray-100 dark:border-gray-700' : ''
              }`}
            >
              <View className="flex-1">
                <Text className="text-gray-900 dark:text-white font-medium">{payment.date}</Text>
                <Text className="text-sm text-gray-600 dark:text-gray-400">{payment.amount}</Text>
              </View>
              <View
                className={`px-3 py-1 rounded-full ${
                  payment.status === 'paid'
                    ? 'bg-green-100 dark:bg-green-900/30'
                    : 'bg-yellow-100 dark:bg-yellow-900/30'
                }`}
              >
                <Text
                  className={`text-xs font-medium ${
                    payment.status === 'paid'
                      ? 'text-green-700 dark:text-green-300'
                      : 'text-yellow-700 dark:text-yellow-300'
                  }`}
                >
                  {payment.status === 'paid' ? 'Paid' : 'Upcoming'}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Actions */}
        <View className="flex-row justify-between mb-4">
          <Button variant="ghost" className="flex-1 mr-2 py-3">
            <Text className="text-gray-800 dark:text-gray-200 text-center">Download Statement</Text>
          </Button>
          <Button variant="primary" className="flex-1 ml-2 py-3">
            <Text className="text-white text-center font-semibold">Make Payment</Text>
          </Button>
        </View>

        {/* Contact Support */}
        <Pressable className="flex-row items-center justify-center py-4">
          <MaterialIcons name="help-outline" size={20} color="#51D6E0" />
          <Text className="text-palette-2 ml-2 font-medium">Contact Support</Text>
        </Pressable>
      </ScrollView>
    </Container>
  )
}
