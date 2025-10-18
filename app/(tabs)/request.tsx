import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, Platform } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import Header from '@/components/Header';
import { Button } from '@/components/Button';
import { LinearGradient } from 'expo-linear-gradient';
import { PALETTE } from '@/constants/palette';
import FileUploader from '@/components/FileUploader';

const schema = yup.object().shape({
  fullName: yup.string().required('Full name is required'),
  email: yup.string().email('Invalid email address').required('Email is required'),
  loanAmount: yup.number().typeError('Enter a valid number').positive('Amount must be positive').required('Loan amount is required'),
  loanPurpose: yup.string().required('Purpose is required'),
  income: yup.number().typeError('Enter a valid number').positive('Must be positive').required('Monthly income is required'),
  employmentStatus: yup.string().required('Employment status is required'),
  repaymentPeriod: yup.string().required('Repayment period is required'),
});

export default function RequestScreen() {
  const { control, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema),
  });

  const [submitted, setSubmitted] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState({
    idDocs: [] as any[],
    incomeProof: [] as any[],
    additional: [] as any[],
  });

  const onSubmit = (data: any) => {
    console.log('Loan Request Submitted:', data);
    // You could send this to an API endpoint or backend service here
    const payload = { ...data, files: uploadedFiles };
    console.log('Payload with files:', payload);
    setSubmitted(true);
    reset();
    setUploadedFiles({ idDocs: [], incomeProof: [], additional: [] });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <>
      <Header />
      <ScrollView className="flex-1 w-full p-4 bg-white dark:bg-[#071018] " showsVerticalScrollIndicator={false}>
       
        <View className="items-center mb-10">
          {/* Card container */}
          <View className="w-[95%] md:w-[80%] rounded-xl overflow-hidden shadow-md">
            {/* Gradient header */}
            {Platform.OS === 'web' ? (
              <View className="h-2 bg-palette-gradient w-full" />
            ) : (
              <LinearGradient colors={PALETTE as any} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={{ height: 8, width: '100%' }} />
            )}

            <View className="bg-white dark:bg-[#071018] p-5">
              <Text className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-3">Personal & Loan details</Text>

              {/* FULL NAME */}
              <Controller
                control={control}
                name="fullName"
                render={({ field: { onChange, value } }) => (
                  <View className="mb-4">
                    <Text className="text-gray-800 dark:text-gray-200 mb-1">Full Name</Text>
                    <TextInput
                      value={value}
                      onChangeText={onChange}
                      placeholder="Enter your full name"
                      className="border border-gray-300 dark:border-gray-700 rounded-xl p-3 text-gray-900 dark:text-gray-100 bg-gray-50 dark:bg-[#0D1821]"
                    />
                    {errors.fullName && <Text className="text-red-500 text-xs mt-1">{errors.fullName.message}</Text>}
                  </View>
                )}
              />

              {/* EMAIL */}
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, value } }) => (
                  <View className="mb-4">
                    <Text className="text-gray-800 dark:text-gray-200 mb-1">Email</Text>
                    <TextInput
                      value={value}
                      onChangeText={onChange}
                      placeholder="example@email.com"
                      keyboardType="email-address"
                      autoCapitalize="none"
                      className="border border-gray-300 dark:border-gray-700 rounded-xl p-3 text-gray-900 dark:text-gray-100 bg-gray-50 dark:bg-[#0D1821]"
                    />
                    {errors.email && <Text className="text-red-500 text-xs mt-1">{errors.email.message}</Text>}
                  </View>
                )}
              />

              {/* LOAN AMOUNT & INCOME (side-by-side on wide screens) */}
              <View className="flex-row w-full gap-3">
                <Controller
                  control={control}
                  name="loanAmount"
                  render={({ field: { onChange, value } }) => (
                    <View className="mb-4 flex-1">
                      <Text className="text-gray-800 dark:text-gray-200 mb-1">Loan Amount ($)</Text>
                      <TextInput
                        value={value != null ? String(value) : ''}
                        onChangeText={(v) => onChange(v === '' ? undefined : Number(v))}
                        placeholder="e.g. 5000"
                        keyboardType="numeric"
                        className="border border-gray-300 dark:border-gray-700 rounded-xl p-3 text-gray-900 dark:text-gray-100 bg-gray-50 dark:bg-[#0D1821]"
                      />
                      {errors.loanAmount && <Text className="text-red-500 text-xs mt-1">{errors.loanAmount.message}</Text>}
                    </View>
                  )}
                />

                <Controller
                  control={control}
                  name="income"
                  render={({ field: { onChange, value } }) => (
                    <View className="mb-4 flex-1">
                      <Text className="text-gray-800 dark:text-gray-200 mb-1">Monthly Income ($)</Text>
                      <TextInput
                        value={value != null ? String(value) : ''}
                        onChangeText={(v) => onChange(v === '' ? undefined : Number(v))}
                        placeholder="e.g. 2500"
                        keyboardType="numeric"
                        className="border border-gray-300 dark:border-gray-700 rounded-xl p-3 text-gray-900 dark:text-gray-100 bg-gray-50 dark:bg-[#0D1821]"
                      />
                      {errors.income && <Text className="text-red-500 text-xs mt-1">{errors.income.message}</Text>}
                    </View>
                  )}
                />
              </View>

              {/* LOAN PURPOSE */}
              <Controller
                control={control}
                name="loanPurpose"
                render={({ field: { onChange, value } }) => (
                  <View className="mb-4">
                    <Text className="text-gray-800 dark:text-gray-200 mb-1">Loan Purpose</Text>
                    <TextInput
                      value={value}
                      onChangeText={onChange}
                      placeholder="e.g. Home renovation, Education..."
                      multiline
                      numberOfLines={3}
                      className="border border-gray-300 dark:border-gray-700 rounded-xl p-3 text-gray-900 dark:text-gray-100 bg-gray-50 dark:bg-[#0D1821]"
                    />
                    {errors.loanPurpose && <Text className="text-red-500 text-xs mt-1">{errors.loanPurpose.message}</Text>}
                  </View>
                )}
              />

              {/* EMPLOYMENT STATUS */}
              <Controller
                control={control}
                name="employmentStatus"
                render={({ field: { onChange, value } }) => (
                  <View className="mb-4">
                    <Text className="text-gray-800 dark:text-gray-200 mb-1">Employment Status</Text>
                    <TextInput
                      value={value}
                      onChangeText={onChange}
                      placeholder="e.g. Full-time, Self-employed..."
                      className="border border-gray-300 dark:border-gray-700 rounded-xl p-3 text-gray-900 dark:text-gray-100 bg-gray-50 dark:bg-[#0D1821]"
                    />
                    {errors.employmentStatus && <Text className="text-red-500 text-xs mt-1">{errors.employmentStatus.message}</Text>}
                  </View>
                )}
              />

              {/* REPAYMENT PERIOD */}
              <Controller
                control={control}
                name="repaymentPeriod"
                render={({ field: { onChange, value } }) => (
                  <View className="mb-6">
                    <Text className="text-gray-800 dark:text-gray-200 mb-1">Repayment Period</Text>
                    <TextInput
                      value={value}
                      onChangeText={onChange}
                      placeholder="e.g. 12 months"
                      className="border border-gray-300 dark:border-gray-700 rounded-xl p-3 text-gray-900 dark:text-gray-100 bg-gray-50 dark:bg-[#0D1821]"
                    />
                    {errors.repaymentPeriod && <Text className="text-red-500 text-xs mt-1">{errors.repaymentPeriod.message}</Text>}
                  </View>
                )}
              />

              {/* FILE UPLOADS */}
              <FileUploader
                label="ID Documents"
                multiple={false}
                onChange={(files) => setUploadedFiles((s) => ({ ...s, idDocs: files }))}
              />

              <FileUploader
                label="Proof of Income"
                multiple={false}
                onChange={(files) => setUploadedFiles((s) => ({ ...s, incomeProof: files }))}
              />

              <FileUploader
                label="Additional Documents"
                multiple={true}
                onChange={(files) => setUploadedFiles((s) => ({ ...s, additional: files }))}
              />

              {/* SUBMIT BUTTON */}
              <View className="mt-4">
                <Button title="Submit Loan Request" onPress={handleSubmit(onSubmit)} className="w-full" />
              </View>

              {submitted && <Text className="text-green-600 mt-4">Loan request submitted — we'll review and get back to you shortly.</Text>}

              <Text className="text-xs text-gray-500 dark:text-gray-400 mt-4">We respect your privacy. Your data will only be used to process this request.</Text>
            </View>
          </View>
        </View>
         <Text className="text-gray-700 text-center dark:text-gray-300 mb-6">Please fill out the form below to request a loan. Provide accurate financial details and reasons to help us process your request efficiently.</Text>

      </ScrollView>
    </>
  );
}
