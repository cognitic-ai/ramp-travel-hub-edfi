import { mockTransactions } from "@/services/ramp-api";
import * as AC from "@bacons/apple-colors";
import { useState } from "react";
import { ScrollView, Text, View, Pressable, Alert } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ApprovalsScreen() {
  const [selectedFilter, setSelectedFilter] = useState<string | null>("pending");
  const insets = useSafeAreaInsets();

  // In a real app, this would fetch expenses that need approval by the current user
  const pendingApprovals = mockTransactions.filter(t => t.status === 'pending');
  const allApprovals = mockTransactions;

  const filteredApprovals = selectedFilter === 'pending' ? pendingApprovals :
                           selectedFilter === 'all' ? allApprovals :
                           allApprovals.filter(t => t.status === selectedFilter);

  const handleApprove = async (transactionId: string) => {
    Alert.alert(
      "Approve Expense",
      "Are you sure you want to approve this expense?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Approve",
          onPress: async () => {
            // In a real app, call the Ramp API to approve
            Alert.alert("Success", "Expense approved successfully");
          }
        }
      ]
    );
  };

  const handleDecline = async (transactionId: string) => {
    Alert.alert(
      "Decline Expense",
      "Are you sure you want to decline this expense?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Decline",
          style: "destructive",
          onPress: async () => {
            // In a real app, call the Ramp API to decline
            Alert.alert("Success", "Expense declined");
          }
        }
      ]
    );
  };

  const filters = [
    { key: "pending", label: "Pending", count: pendingApprovals.length },
    { key: "all", label: "All", count: allApprovals.length },
    { key: "approved", label: "Approved", count: allApprovals.filter(t => t.status === 'approved').length },
    { key: "declined", label: "Declined", count: allApprovals.filter(t => t.status === 'declined').length }
  ];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: AC.systemBackground }}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
    >
      <View style={{ padding: 20 }}>
        <Text style={{
          fontSize: 28,
          fontWeight: '700',
          color: AC.label,
          marginBottom: 20
        }}>
          Approvals
        </Text>

        {/* Summary Cards */}
        <View style={{
          flexDirection: 'row',
          gap: 12,
          marginBottom: 30
        }}>
          <SummaryCard
            title="Pending"
            value={pendingApprovals.length.toString()}
            subtitle="Awaiting Review"
            color={AC.systemOrange}
          />
          <SummaryCard
            title="This Month"
            value={`$${allApprovals.reduce((sum, t) => sum + t.amount, 0).toFixed(0)}`}
            subtitle="Total Expenses"
            color={AC.systemBlue}
          />
        </View>

        {/* Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 4, gap: 8 }}
          style={{ marginBottom: 20 }}
        >
          {filters.map(filter => (
            <FilterChip
              key={filter.key}
              title={`${filter.label} (${filter.count})`}
              isSelected={selectedFilter === filter.key}
              onPress={() => setSelectedFilter(filter.key)}
            />
          ))}
        </ScrollView>

        {/* Approval Items */}
        <View style={{ gap: 8 }}>
          {filteredApprovals.length === 0 ? (
            <View style={{
              padding: 40,
              alignItems: 'center',
              backgroundColor: AC.secondarySystemBackground,
              borderRadius: 16,
              borderCurve: 'continuous'
            }}>
              <Text style={{
                fontSize: 48,
                marginBottom: 16
              }}>
                ✅
              </Text>
              <Text style={{
                fontSize: 16,
                color: AC.secondaryLabel,
                textAlign: 'center'
              }}>
                All caught up! No expenses need your approval.
              </Text>
            </View>
          ) : (
            filteredApprovals.map((transaction) => (
              <ApprovalCard
                key={transaction.id}
                transaction={transaction}
                onApprove={() => handleApprove(transaction.id)}
                onDecline={() => handleDecline(transaction.id)}
              />
            ))
          )}
        </View>
      </View>
    </ScrollView>
  );
}

function SummaryCard({ title, value, subtitle, color }: {
  title: string;
  value: string;
  subtitle: string;
  color: string;
}) {
  return (
    <View style={{
      flex: 1,
      backgroundColor: AC.secondarySystemBackground,
      borderRadius: 16,
      borderCurve: 'continuous',
      padding: 16
    }}>
      <Text style={{
        fontSize: 14,
        color: AC.secondaryLabel,
        marginBottom: 4
      }}>
        {title}
      </Text>
      <Text style={{
        fontSize: 28,
        fontWeight: '700',
        color: color,
        marginBottom: 2
      }}>
        {value}
      </Text>
      <Text style={{
        fontSize: 12,
        color: AC.tertiaryLabel
      }}>
        {subtitle}
      </Text>
    </View>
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

function ApprovalCard({ transaction, onApprove, onDecline }: {
  transaction: any;
  onApprove: () => void;
  onDecline: () => void;
}) {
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

  const isPending = transaction.status === 'pending';

  return (
    <View style={{
      backgroundColor: AC.secondarySystemBackground,
      borderRadius: 12,
      borderCurve: 'continuous',
      padding: 16
    }}>
      {/* Header */}
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12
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
            color: AC.secondaryLabel
          }}>
            {transaction.card_holder.name} • {new Date(transaction.date).toLocaleDateString()}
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
      </View>

      {/* Details */}
      <Text style={{
        fontSize: 14,
        color: AC.label,
        marginBottom: 4
      }}>
        {transaction.description}
      </Text>
      <Text style={{
        fontSize: 12,
        color: AC.tertiaryLabel,
        marginBottom: isPending ? 16 : 0
      }}>
        Category: {transaction.category}
        {transaction.receipt_url && " • Receipt attached"}
      </Text>

      {/* Action Buttons - Only show for pending items */}
      {isPending && (
        <View style={{
          flexDirection: 'row',
          gap: 12
        }}>
          <Pressable
            onPress={onDecline}
            style={{
              flex: 1,
              backgroundColor: AC.systemRed + '15',
              borderRadius: 8,
              borderCurve: 'continuous',
              padding: 12,
              alignItems: 'center'
            }}
          >
            <Text style={{
              color: AC.systemRed,
              fontSize: 14,
              fontWeight: '600'
            }}>
              Decline
            </Text>
          </Pressable>
          <Pressable
            onPress={onApprove}
            style={{
              flex: 2,
              backgroundColor: AC.systemGreen,
              borderRadius: 8,
              borderCurve: 'continuous',
              padding: 12,
              alignItems: 'center'
            }}
          >
            <Text style={{
              color: 'white',
              fontSize: 14,
              fontWeight: '600'
            }}>
              Approve
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}