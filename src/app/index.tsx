import { useAuth } from "@/contexts/auth-context";
import { mockTransactions } from "@/services/ramp-api";
import * as AC from "@bacons/apple-colors";
import { Link } from "expo-router";
import { ScrollView, Text, View, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Dashboard() {
  const { user, isAuthenticated } = useAuth();
  const insets = useSafeAreaInsets();

  if (!isAuthenticated) {
    return <LoginPrompt />;
  }

  const recentTransactions = mockTransactions.slice(0, 3);
  const pendingApprovals = mockTransactions.filter(t => t.status === 'pending');
  const totalExpenses = mockTransactions.reduce((sum, t) => sum + t.amount, 0);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: AC.systemBackground }}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
    >
      <View style={{ padding: 20 }}>
        <Text style={{
          fontSize: 32,
          fontWeight: '700',
          color: AC.label,
          marginBottom: 8
        }}>
          Welcome back, {user?.name?.split(' ')[0]}
        </Text>
        <Text style={{
          fontSize: 16,
          color: AC.secondaryLabel,
          marginBottom: 30
        }}>
          Here's your expense overview
        </Text>

        {/* Quick Stats */}
        <View style={{
          flexDirection: 'row',
          gap: 12,
          marginBottom: 30
        }}>
          <StatCard
            title="This Month"
            value={`$${totalExpenses.toFixed(2)}`}
            subtitle="Total Expenses"
            color={AC.systemBlue}
          />
          <StatCard
            title="Pending"
            value={pendingApprovals.length.toString()}
            subtitle="Approvals"
            color={AC.systemOrange}
          />
        </View>

        {/* Quick Actions */}
        <View style={{ marginBottom: 30 }}>
          <Text style={{
            fontSize: 20,
            fontWeight: '600',
            color: AC.label,
            marginBottom: 16
          }}>
            Quick Actions
          </Text>
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <ActionCard
              href="/expenses/capture"
              title="Add Expense"
              subtitle="Capture receipt"
              icon="sf:camera.fill"
              color={AC.systemGreen}
            />
            <ActionCard
              href="/travel/book"
              title="Book Travel"
              subtitle="Flights & hotels"
              icon="sf:airplane"
              color={AC.systemPurple}
            />
          </View>
        </View>

        {/* Recent Transactions */}
        <View style={{ marginBottom: 30 }}>
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16
          }}>
            <Text style={{
              fontSize: 20,
              fontWeight: '600',
              color: AC.label
            }}>
              Recent Transactions
            </Text>
            <Link href="/expenses" asChild>
              <Pressable>
                <Text style={{ color: AC.systemBlue, fontWeight: '500' }}>
                  View All
                </Text>
              </Pressable>
            </Link>
          </View>

          {recentTransactions.map((transaction) => (
            <TransactionRow key={transaction.id} transaction={transaction} />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

function LoginPrompt() {
  return (
    <View style={{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
      backgroundColor: AC.systemBackground
    }}>
      <Text style={{
        fontSize: 24,
        fontWeight: '600',
        color: AC.label,
        marginBottom: 16,
        textAlign: 'center'
      }}>
        Welcome to Travel & Expense
      </Text>
      <Text style={{
        fontSize: 16,
        color: AC.secondaryLabel,
        textAlign: 'center',
        marginBottom: 30,
        lineHeight: 22
      }}>
        Connect your Ramp account to get started with expense tracking and travel booking
      </Text>
      <Link href="/profile" asChild>
        <Pressable style={{
          backgroundColor: AC.systemBlue,
          paddingHorizontal: 24,
          paddingVertical: 12,
          borderRadius: 12,
          borderCurve: 'continuous'
        }}>
          <Text style={{
            color: 'white',
            fontSize: 16,
            fontWeight: '600'
          }}>
            Connect Ramp Account
          </Text>
        </Pressable>
      </Link>
    </View>
  );
}

function StatCard({ title, value, subtitle, color }: {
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

function ActionCard({ href, title, subtitle, icon, color }: {
  href: string;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
}) {
  return (
    <Link href={href} asChild>
      <Pressable style={{
        flex: 1,
        backgroundColor: AC.secondarySystemBackground,
        borderRadius: 16,
        borderCurve: 'continuous',
        padding: 16,
        alignItems: 'center'
      }}>
        <View style={{
          width: 48,
          height: 48,
          borderRadius: 24,
          backgroundColor: color + '20',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: 12
        }}>
          <Text style={{ fontSize: 24, color }}>✈️</Text>
        </View>
        <Text style={{
          fontSize: 16,
          fontWeight: '600',
          color: AC.label,
          marginBottom: 4,
          textAlign: 'center'
        }}>
          {title}
        </Text>
        <Text style={{
          fontSize: 12,
          color: AC.secondaryLabel,
          textAlign: 'center'
        }}>
          {subtitle}
        </Text>
      </Pressable>
    </Link>
  );
}

function TransactionRow({ transaction }: { transaction: any }) {
  const statusColor = {
    pending: AC.systemOrange,
    approved: AC.systemGreen,
    declined: AC.systemRed,
    reimbursed: AC.systemBlue
  }[transaction.status];

  return (
    <View style={{
      backgroundColor: AC.secondarySystemBackground,
      borderRadius: 12,
      borderCurve: 'continuous',
      padding: 16,
      marginBottom: 8,
      flexDirection: 'row',
      alignItems: 'center'
    }}>
      <View style={{
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: AC.systemBlue + '20',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12
      }}>
        <Text style={{ fontSize: 18 }}>🧾</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{
          fontSize: 16,
          fontWeight: '500',
          color: AC.label,
          marginBottom: 2
        }}>
          {transaction.merchant_name}
        </Text>
        <Text style={{
          fontSize: 14,
          color: AC.secondaryLabel
        }}>
          {transaction.category} • {new Date(transaction.date).toLocaleDateString()}
        </Text>
      </View>
      <View style={{ alignItems: 'flex-end' }}>
        <Text style={{
          fontSize: 16,
          fontWeight: '600',
          color: AC.label,
          marginBottom: 2
        }}>
          ${transaction.amount.toFixed(2)}
        </Text>
        <Text style={{
          fontSize: 12,
          color: statusColor,
          fontWeight: '500',
          textTransform: 'capitalize'
        }}>
          {transaction.status}
        </Text>
      </View>
    </View>
  );
}
