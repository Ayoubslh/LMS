import React from 'react';
import { View, Text, Platform, FlatList } from 'react-native';
import Header from '@/components/Header';
import { Button } from '@/components/Button';
import { LinearGradient } from 'expo-linear-gradient';
import { PALETTE } from '@/constants/palette';
import { loans } from '@/constants/loans';
import { MaterialIcons } from '@expo/vector-icons';
import { Pressable } from 'react-native';
import { router } from 'expo-router';

export default function Home() {
    const totalLoans = '$12,450.00';
    const loansCount = 3;
    const lastPayment = '2025-09-30';

    // Render gradient differently on web vs native
    const Card = ({ children }: { children: React.ReactNode }) => {
        if (Platform.OS === 'web') {
            return (
                
                <View className="bg-palette-gradient   w-[90%] p-6 shadow-md">{children}</View>
             
            );
        }

        return (
            
            <LinearGradient colors={PALETTE} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} className=" overflow-hidden rounded-[28px] w-[90%] p-6 shadow-md">
                {children}
            </LinearGradient>
            
        );
    };

    return (
        <>
            <Header />
            <View className="flex-1 items-center p-4 bg-white dark:bg-[#071018]">
                <Card >
                    <Text className="text-3xl font-bold mb-2 text-white">Total Loans</Text>
                    <Text className="text-white text-2xl font-extrabold">{totalLoans}</Text>

                    <View className="flex-row justify-between items-center mt-4">
                        <View>
                            <Text className="text-white text-xs">Active loans</Text>
                            <Text className="text-white font-semibold">{loansCount}</Text>
                        </View>
                        <View>
                            <Text className="text-white text-xs">Last payment</Text>
                            <Text className="text-white font-semibold">{lastPayment}</Text>
                        </View>
                    </View>

                    <View className="mt-4">
                        <Button title="View details" />
                    </View>
                </Card>

                 <View className=" flex-row gap-16 my-10" >
                <Button >
                    <MaterialIcons name="receipt" size={40} color="white" />
                      </Button>
                 <Button >
                    <MaterialIcons name="headset-mic" size={40} color="white" />
                     </Button>
                 <Button >
                    <MaterialIcons name="help" size={40} color="white" />
                  </Button>


                </View>
                 
               
                <View className="mt-6  w-[90%] flex-1">
                    <Text className='text-3xl font-semibold text-center dark:text-white'>Recent Loans</Text>
                    <FlatList
                        data={loans}
                        keyExtractor={(item, index) => (item?.id ? String(item.id) : String(index))}
                        contentContainerStyle={{ paddingVertical: 8, paddingBottom: 80 }}
                        renderItem={({ item }) => (
                            <Pressable onPress={()=>router.push('/loan-detail')}>
                            <View className="bg-white dark:bg-[#0D1821] rounded-2xl p-4 mb-4 w-[100%] self-center shadow-sm border border-gray-100 dark:border-gray-700">
                                {/* Loan Title & Amount */}
                                <View className="flex-row justify-between items-center mb-2">
                                    <Text className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                        {item?.name}
                                    </Text>
                                    <Text className="text-base font-bold text-primary dark:text-[#BAF88D]">
                                        {item.amount}
                                    </Text>
                                </View>

                                {/* Loan Description */}
                                <Text className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                                    {item.description}
                                </Text>

                                {/* Loan Info Row */}
                                <View className="flex-row justify-between items-center">
                                    <View>
                                        <Text className="text-[11px] uppercase text-gray-500 dark:text-gray-400">
                                            Loan Date
                                        </Text>
                                        <Text className="text-sm text-gray-800 dark:text-gray-200">
                                            {item.loandate}
                                        </Text>
                                    </View>

                                    <View>
                                        <Text className="text-[11px] uppercase text-gray-500 dark:text-gray-400">
                                            Due Date
                                        </Text>
                                        <Text className="text-sm text-gray-800 dark:text-gray-200">
                                            {item.duedate}
                                        </Text>
                                    </View>
                                </View>
                            </View>
                            </Pressable>
                        )}
                    />

                </View>


            </View>



        </>
    );
}