import React from 'react';
import { View, Text, FlatList } from 'react-native';
import Header from '@/components/Header';
import { Button } from '@/components/Button';
import { router } from 'expo-router';

export default function PendingScreen() {
  const loans = [
    { 
      id: 1, 
      name: 'Personal Loan', 
      amount: '$1,000', 
      status: 'Pending', 
      requestDate: '2025-10-10', 
      repaymentPeriod: '12 months', 
      loanType: 'Short-Term', 
      paymentMethod: 'Bank Transfer', 
      officer: 'John Smith', 
      note: 'Awaiting approval from finance department', 
      reference: 'REQ-10245'
    },
    { 
      id: 2, 
      name: 'Car Loan', 
      amount: '$2,000', 
      status: 'Pending', 
      requestDate: '2025-09-25', 
      repaymentPeriod: '24 months', 
      loanType: 'Auto Loan', 
      paymentMethod: 'Credit Card', 
      officer: 'Sarah Johnson', 
      note: 'Verification in progress', 
      reference: 'REQ-10246'
    },
    { 
      id: 3, 
      name: 'Education Loan', 
      amount: '$1,500', 
      status: 'Pending', 
      requestDate: '2025-10-02', 
      repaymentPeriod: '18 months', 
      loanType: 'Student Loan', 
      paymentMethod: 'Direct Deposit', 
      officer: 'Automated System', 
      note: 'Documents submitted, awaiting review', 
      reference: 'REQ-10247'
    },
  ];

  return (
    <>
      <Header />
      <View className="flex-1 w-full p-4 bg-white dark:bg-[#071018]">
       

        <FlatList
          data={loans}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View className="bg-white dark:bg-[#0D1821] rounded-3xl p-5 mb-4 w-full self-center shadow-sm border border-gray-100 dark:border-gray-700">
              
              {/* Header */}
              <View className="flex-row justify-between items-center mb-2">
                <Text className="text-xl font-semibold text-gray-900 dark:text-gray-100">{item.name}</Text>
                <Text className="text-lg font-semibold text-yellow-600 dark:text-yellow-400">
                  {item.status}
                </Text>
              </View>

              <View className="border-b border-gray-200 dark:border-gray-700 my-2" />

              {/* Details Section */}
              <View className="flex-row justify-between mb-1">
                <Text className="text-gray-600 dark:text-gray-400">Amount:</Text>
                <Text className="font-semibold text-gray-800 dark:text-gray-100">{item.amount}</Text>
              </View>

              <View className="flex-row justify-between mb-1">
                <Text className="text-gray-600 dark:text-gray-400">Request Date:</Text>
                <Text className="font-semibold text-gray-800 dark:text-gray-100">{item.requestDate}</Text>
              </View>

              <View className="flex-row justify-between mb-1">
                <Text className="text-gray-600 dark:text-gray-400">Repayment Period:</Text>
                <Text className="font-semibold text-gray-800 dark:text-gray-100">{item.repaymentPeriod}</Text>
              </View>

              <View className="flex-row justify-between mb-1">
                <Text className="text-gray-600 dark:text-gray-400">Loan Type:</Text>
                <Text className="font-semibold text-gray-800 dark:text-gray-100">{item.loanType}</Text>
              </View>

              <View className="flex-row justify-between mb-1">
                <Text className="text-gray-600 dark:text-gray-400">Payment Method:</Text>
                <Text className="font-semibold text-gray-800 dark:text-gray-100">{item.paymentMethod}</Text>
              </View>

              <View className="flex-row justify-between mb-1">
                <Text className="text-gray-600 dark:text-gray-400">Reviewed By:</Text>
                <Text className="font-semibold text-gray-800 dark:text-gray-100">{item.officer}</Text>
              </View>

              <View className="mt-3">
                <Text className="text-sm text-gray-500 italic dark:text-gray-400">
                  {item.note}
                </Text>
              </View>

              {/* Footer */}
              <View className="flex-row justify-between items-center mt-3">
                <Text className="text-xs text-gray-500 dark:text-gray-400">
                  Ref: {item.reference}
                </Text> 
                <Button title="View Details" className="px-4 py-2" onPress={()=>router.push('/pending-detail')} />
              </View>
            </View>
          )}
        />
      </View>
    </>
  );
}
