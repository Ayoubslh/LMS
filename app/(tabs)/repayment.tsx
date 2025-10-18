import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, Modal, Pressable } from 'react-native';
import Header from '@/components/Header';
import { Button } from '@/components/Button';
import { Container } from '@/components/Container';
import { LinearGradient } from 'expo-linear-gradient';
import { PALETTE } from '@/constants/palette';
import { router } from 'expo-router';

type Loan = {
  id: string;
  name: string;
  details: string;
  amountDue: number;
};

const MOCK_LOANS: Loan[] = [
  { id: 'loan-1', name: 'Personal Loan #1', details: 'Due in 12 days • 6 months left', amountDue: 1250 },
  { id: 'loan-2', name: 'Car Loan', details: 'Due in 3 days • 24 months left', amountDue: 5400 },
  { id: 'loan-3', name: 'Education Loan', details: 'Due in 20 days • 18 months left', amountDue: 3200 },
  { id: 'loan-4', name: 'Home Improvement Loan', details: 'Due in 15 days • 12 months left', amountDue: 2100 },
];

function formatCurrency(value: number) {
  return value.toLocaleString(undefined, { style: 'currency', currency: 'USD' });
}

function ConfirmModal({
  visible,
  onClose,
  onConfirm,
  loan,
}: {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
  loan?: Loan | null;
}) {
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View className="flex-1 items-center justify-center bg-black/40 px-6">
        <View className="w-full max-w-md bg-white dark:bg-[#071018] rounded-2xl p-6">
          <Text className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Confirm Repayment
          </Text>
          <Text className="mt-2 text-gray-700 dark:text-gray-300">
            You’re about to repay:
          </Text>
          <Text className="mt-1 text-2xl font-bold text-black dark:text-white">
            {loan ? formatCurrency(loan.amountDue) : '-'}
          </Text>
          <Text className="mt-3 text-sm text-gray-600 dark:text-gray-400">{loan?.name}</Text>

          <View className="flex-row justify-end mt-6">
            <Pressable
              onPress={onClose}
              className="px-4 py-2 mr-2 rounded-md bg-gray-100 dark:bg-[#0E1A24]"
            >
              <Text className="text-gray-800 dark:text-gray-200">Cancel</Text>
            </Pressable>
            <Pressable
              onPress={onConfirm}
              className="px-4 py-2 rounded-md bg-palette-2"
            >
              <Text className="text-white font-semibold">Confirm</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

export default function Repayment() {
  const [loans, setLoans] = useState(MOCK_LOANS);
  const [selected, setSelected] = useState<Loan | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const totalDue = useMemo(() => loans.reduce((s, l) => s + l.amountDue, 0), [loans]);

  function handleRepayNow(loan: Loan) {
    setSelected(loan);
    setConfirmOpen(true);
  }

  function handleConfirm() {
    // TODO: integrate with real payment API
    console.log('Repayment confirmed for', selected?.id);
    setConfirmOpen(false);
    setLoans((prev) => prev.filter((l) => l.id !== selected?.id)); // simulate repayment
  }

  return (
    <Container className="flex-1 bg-white dark:bg-[#071018]">
      <Header />

      {/* Header Banner */}
      <LinearGradient
        colors={PALETTE}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        className="mx-4 mt-3 mb-6 overflow-hidden rounded-3xl p-6 shadow-md"
      >
        <Text className="text-3xl font-extrabold text-white">Repayments</Text>
        <Text className="text-base text-white/90 mt-2 leading-relaxed">
          Review your active repayment schedules, monitor cleared amounts, 
          and plan your next payments with ease.
        </Text>
      </LinearGradient>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 60 }}>
        {/* Total Summary */}
        <View className="mb-4 p-5 bg-white dark:bg-[#0D1821] rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <Text className="text-xs text-gray-500 dark:text-gray-400">Total Due</Text>
          <Text className="text-3xl font-extrabold text-gray-900 dark:text-white mt-1">
            {formatCurrency(totalDue)}
          </Text>
        </View>

        {/* Loan List */}
        {loans.length === 0 ? (
          <View className="p-5 bg-white dark:bg-[#0D1821] rounded-xl items-center">
            <Text className="text-gray-600 dark:text-gray-400">
              🎉 All loans cleared! No active repayments.
            </Text>
          </View>
        ) : (
          loans.map((loan) => (
            <View
              key={loan.id}
              className="mb-4 p-5 bg-white dark:bg-[#071826] rounded-2xl shadow-md border border-gray-100 dark:border-gray-700"
            >
              <View className="flex-row justify-between items-center">
                <View className="flex-1 pr-3">
                  <Text className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    {loan.name}
                  </Text>
                  <Text className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {loan.details}
                  </Text>
                </View>
                <View className="items-end ml-3">
                  <Text className="text-lg font-bold text-gray-900 dark:text-white">
                    {formatCurrency(loan.amountDue)}
                  </Text>
                  <Text className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Due soon
                  </Text>
                </View>
              </View>

              <View className="mt-4 flex-row justify-end">
                <Button variant="ghost" className="mr-2 px-3 py-1" onPress={()=>router.push('/loan-detail')}>
                  <Text className="text-gray-800 dark:text-gray-200 text-sm">View</Text>
                </Button>
                <Button
                  variant="primary"
                  onPress={() => handleRepayNow(loan)}
                  className="px-4 py-2 rounded-lg"
                >
                  <Text className="text-white text-sm font-semibold">Repay</Text>
                </Button>
              </View>
            </View>
          ))
        )}
      </ScrollView>

      {/* Confirmation Modal */}
      <ConfirmModal
        visible={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirm}
        loan={selected}
      />
    </Container>
  );
}
