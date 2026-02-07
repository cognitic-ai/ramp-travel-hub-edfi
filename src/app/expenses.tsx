import { mockTransactions } from "@/services/ramp-api";
import * as AC from "@bacons/apple-colors";
import { Link } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, View, Pressable, TextInput } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ExpensesScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);
  const insets = useSafeAreaInsets();

  const filteredTransactions = mockTransactions.filter(transaction => {
    const matchesSearch = transaction.merchant_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         transaction.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         transaction.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = !selectedFilter || transaction.status === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const filters = ["pending", "approved", "declined", "reimbursed"];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: AC.systemBackground }}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
    >
      <View style={{ padding: 20 }}>
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 20
        }}>
          <Text style={{
            fontSize: 28,
            fontWeight: '700',
            color: AC.label
          }}>
            Expenses
          </Text>
          <Link href="/expenses/capture" asChild>
            <Pressable style={{
              backgroundColor: AC.systemBlue,
              paddingHorizontal: 16,
              paddingVertical: 8,
              borderRadius: 8,
              borderCurve: 'continuous'
            }}>
              <Text style={{
                color: 'white',
                fontSize: 14,
                fontWeight: '600'
              }}>
                Add Expense
              </Text>
            </Pressable>
          </Link>
        </View>

        {/* Search */}
        <View style={{
          backgroundColor: AC.secondarySystemBackground,
          borderRadius: 12,
          borderCurve: 'continuous',
          paddingHorizontal: 16,
          paddingVertical: 12,
          marginBottom: 20
        }}>
          <TextInput
            style={{
              fontSize: 16,
              color: AC.label,
              margin: 0,
              padding: 0
            }}
            placeholder="Search expenses..."
            placeholderTextColor={AC.placeholderText}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 4, gap: 8 }}
          style={{ marginBottom: 20 }}
        >
          <FilterChip
            title="All"
            isSelected={selectedFilter === null}
            onPress={() => setSelectedFilter(null)}
          />
          {filters.map(filter => (
            <FilterChip
              key={filter}
              title={filter.charAt(0).toUpperCase() + filter.slice(1)}
              isSelected={selectedFilter === filter}
              onPress={() => setSelectedFilter(filter)}
            />
          ))}
        </ScrollView>

        {/* Expense Summary */}
        <View style={{ marginBottom: 20 }}>
          <ExpenseSummary transactions={filteredTransactions} />
        </View>

        {/* Transactions List */}
        <View style={{ gap: 8 }}>
          {filteredTransactions.length === 0 ? (
            <View style={{
              padding: 40,
              alignItems: 'center',
              backgroundColor: AC.secondarySystemBackground,
              borderRadius: 16,
              borderCurve: 'continuous'
            }}>
              <Text style={{
                fontSize: 16,
                color: AC.secondaryLabel,
                textAlign: 'center'
              }}>
                No expenses found
              </Text>
            </View>
          ) : (
            filteredTransactions.map((transaction) => (
              <ExpenseCard key={transaction.id} transaction={transaction} />
            ))
          )}
        </View>
      </View>
    </ScrollView>
  );
}

function FilterChip({ title, isSelected, onPress }: {
  title: string;
  isSelected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: isSelected ? AC.systemBlue : AC.secondarySystemBackground,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        borderCurve: 'continuous'
      }}
    >
      <Text style={{
        color: isSelected ? 'white' : AC.label,
        fontSize: 14,
        fontWeight: '500'
      }}>
        {title}
      </Text>
    </Pressable>
  );
}

function ExpenseSummary({ transactions }: { transactions: any[] }) {
  const totalAmount = transactions.reduce((sum, t) => sum + t.amount, 0);
  const pendingCount = transactions.filter(t => t.status === 'pending').length;
  const approvedAmount = transactions
    .filter(t => t.status === 'approved')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <View style={{
      backgroundColor: AC.secondarySystemBackground,
      borderRadius: 16,
      borderCurve: 'continuous',
      padding: 20
    }}>
      <Text style={{
        fontSize: 18,
        fontWeight: '600',
        color: AC.label,
        marginBottom: 16
      }}>
        Summary
      </Text>
      <View style={{ flexDirection: 'row', gap: 20 }}>
        <SummaryItem
          label="Total"
          value={`$${totalAmount.toFixed(2)}`}
          color={AC.systemBlue}
        />
        <SummaryItem
          label="Pending"
          value={pendingCount.toString()}
          color={AC.systemOrange}
        />
        <SummaryItem
          label="Approved"
          value={`$${approvedAmount.toFixed(2)}`}
          color={AC.systemGreen}
        />
      </View>
    </View>
  );
}

function SummaryItem({ label, value, color }: {
  label: string;
  value: string;
  color: string;
}) {
  return (
    <View style={{ flex: 1 }}>
      <Text style={{
        fontSize: 12,
        color: AC.secondaryLabel,
        marginBottom: 4
      }}>
        {label}
      </Text>
      <Text style={{
        fontSize: 20,
        fontWeight: '700',
        color: color
      }}>
        {value}
      </Text>
    </View>
  );
}

function ExpenseCard({ transaction }: { transaction: any }) {
  const statusColor = {
    pending: AC.systemOrange,
    approved: AC.systemGreen,
    declined: AC.systemRed,
    reimbursed: AC.systemBlue
  }[transaction.status];

  const categoryEmoji = {
    Transportation: "🚗",
    Lodging: "🏨",
    Meals: "🍽️",
    Office: "🏢",
    Software: "💻",
    Other: "📝"
  }[transaction.category] || "📝";

  return (
    <Link href={`/expenses/${transaction.id}`} asChild>
      <Pressable style={{
        backgroundColor: AC.secondarySystemBackground,
        borderRadius: 12,
        borderCurve: 'continuous',
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center'
      }}>
        <View style={{
          width: 44,
          height: 44,
          borderRadius: 22,
          backgroundColor: AC.systemBlue + '20',
          justifyContent: 'center',
          alignItems: 'center',
          marginRight: 12
        }}>
          <Text style={{ fontSize: 20 }}>{categoryEmoji}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{
            fontSize: 16,
            fontWeight: '600',
            color: AC.label,
            marginBottom: 2
          }}>
            {transaction.merchant_name}
          </Text>
          <Text style={{
            fontSize: 14,
            color: AC.secondaryLabel,
            marginBottom: 2
          }}>
            {transaction.description}
          </Text>
          <Text style={{
            fontSize: 12,
            color: AC.tertiaryLabel
          }}>
            {transaction.category} • {new Date(transaction.date).toLocaleDateString()}
          </Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={{
            fontSize: 18,
            fontWeight: '700',
            color: AC.label,
            marginBottom: 4
          }}>
            ${transaction.amount.toFixed(2)}
          </Text>
          <View style={{
            backgroundColor: statusColor + '20',
            paddingHorizontal: 8,
            paddingVertical: 2,
            borderRadius: 6,
            borderCurve: 'continuous'
          }}>
            <Text style={{
              fontSize: 11,
              color: statusColor,
              fontWeight: '600',
              textTransform: 'capitalize'
            }}>
              {transaction.status}
            </Text>
          </View>
        </View>
      </Pressable>
    </Link>
  );
}