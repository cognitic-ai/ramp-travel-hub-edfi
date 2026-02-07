import { useAuth } from "@/contexts/auth-context";
import * as AC from "@bacons/apple-colors";
import { useState } from "react";
import { ScrollView, Text, View, Pressable, TextInput, Alert } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ProfileScreen() {
  const { user, isAuthenticated, login, logout } = useAuth();
  const [apiKey, setApiKey] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const insets = useSafeAreaInsets();

  const handleLogin = async () => {
    if (!apiKey.trim()) {
      Alert.alert("Error", "Please enter your Ramp API key");
      return;
    }

    setIsLoading(true);
    try {
      await login(apiKey.trim());
      setApiKey("");
      Alert.alert("Success", "Connected to Ramp successfully!");
    } catch (error) {
      Alert.alert("Error", "Failed to connect to Ramp. Please check your API key.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    Alert.alert(
      "Sign Out",
      "Are you sure you want to sign out?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Sign Out",
          style: "destructive",
          onPress: async () => {
            try {
              await logout();
            } catch (error) {
              Alert.alert("Error", "Failed to sign out");
            }
          }
        }
      ]
    );
  };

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
          marginBottom: 30
        }}>
          Profile
        </Text>

        {isAuthenticated ? (
          <AuthenticatedProfile user={user} onLogout={handleLogout} />
        ) : (
          <LoginForm
            apiKey={apiKey}
            setApiKey={setApiKey}
            onLogin={handleLogin}
            isLoading={isLoading}
          />
        )}
      </View>
    </ScrollView>
  );
}

function AuthenticatedProfile({ user, onLogout }: { user: any; onLogout: () => void }) {
  return (
    <View>
      {/* User Info Card */}
      <View style={{
        backgroundColor: AC.secondarySystemBackground,
        borderRadius: 16,
        borderCurve: 'continuous',
        padding: 20,
        marginBottom: 30
      }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 16
        }}>
          <View style={{
            width: 60,
            height: 60,
            borderRadius: 30,
            backgroundColor: AC.systemBlue + '20',
            justifyContent: 'center',
            alignItems: 'center',
            marginRight: 16
          }}>
            <Text style={{
              fontSize: 24,
              color: AC.systemBlue,
              fontWeight: '600'
            }}>
              {user?.name?.charAt(0) || 'U'}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{
              fontSize: 20,
              fontWeight: '600',
              color: AC.label,
              marginBottom: 4
            }}>
              {user?.name || 'User'}
            </Text>
            <Text style={{
              fontSize: 16,
              color: AC.secondaryLabel,
              marginBottom: 2
            }}>
              {user?.email || 'No email'}
            </Text>
            <Text style={{
              fontSize: 14,
              color: AC.tertiaryLabel
            }}>
              {user?.department} • {user?.role}
            </Text>
          </View>
          <View style={{
            backgroundColor: AC.systemGreen + '20',
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 6,
            borderCurve: 'continuous'
          }}>
            <Text style={{
              fontSize: 12,
              color: AC.systemGreen,
              fontWeight: '600'
            }}>
              Connected
            </Text>
          </View>
        </View>
        <View style={{
          backgroundColor: AC.systemBlue + '10',
          borderRadius: 8,
          borderCurve: 'continuous',
          padding: 12
        }}>
          <Text style={{
            fontSize: 14,
            color: AC.systemBlue,
            fontWeight: '500'
          }}>
            ✅ Ramp account connected and synced
          </Text>
        </View>
      </View>

      {/* Settings */}
      <View style={{ marginBottom: 30 }}>
        <Text style={{
          fontSize: 20,
          fontWeight: '600',
          color: AC.label,
          marginBottom: 16
        }}>
          Settings
        </Text>
        <View style={{
          backgroundColor: AC.secondarySystemBackground,
          borderRadius: 12,
          borderCurve: 'continuous',
          overflow: 'hidden'
        }}>
          <SettingRow
            title="Notifications"
            subtitle="Expense alerts and approvals"
            onPress={() => Alert.alert("Coming Soon", "Notification settings will be available in a future update")}
          />
          <Divider />
          <SettingRow
            title="Expense Categories"
            subtitle="Manage custom categories"
            onPress={() => Alert.alert("Coming Soon", "Category management will be available in a future update")}
          />
          <Divider />
          <SettingRow
            title="Approval Limits"
            subtitle="Set spending thresholds"
            onPress={() => Alert.alert("Coming Soon", "Approval limits will be available in a future update")}
          />
          <Divider />
          <SettingRow
            title="Export Data"
            subtitle="Download expense reports"
            onPress={() => Alert.alert("Coming Soon", "Data export will be available in a future update")}
          />
        </View>
      </View>

      {/* Sign Out */}
      <Pressable
        onPress={onLogout}
        style={{
          backgroundColor: AC.systemRed + '15',
          borderRadius: 12,
          borderCurve: 'continuous',
          padding: 16,
          alignItems: 'center'
        }}
      >
        <Text style={{
          color: AC.systemRed,
          fontSize: 16,
          fontWeight: '600'
        }}>
          Sign Out
        </Text>
      </Pressable>
    </View>
  );
}

function LoginForm({ apiKey, setApiKey, onLogin, isLoading }: {
  apiKey: string;
  setApiKey: (key: string) => void;
  onLogin: () => void;
  isLoading: boolean;
}) {
  return (
    <View>
      {/* Welcome */}
      <View style={{
        alignItems: 'center',
        marginBottom: 40
      }}>
        <View style={{
          width: 80,
          height: 80,
          borderRadius: 40,
          backgroundColor: AC.systemBlue + '20',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: 20
        }}>
          <Text style={{ fontSize: 40 }}>💳</Text>
        </View>
        <Text style={{
          fontSize: 24,
          fontWeight: '600',
          color: AC.label,
          marginBottom: 8,
          textAlign: 'center'
        }}>
          Connect Your Ramp Account
        </Text>
        <Text style={{
          fontSize: 16,
          color: AC.secondaryLabel,
          textAlign: 'center',
          lineHeight: 22
        }}>
          Enter your Ramp API key to sync expenses and manage travel bookings
        </Text>
      </View>

      {/* API Key Input */}
      <View style={{ marginBottom: 30 }}>
        <Text style={{
          fontSize: 16,
          fontWeight: '600',
          color: AC.label,
          marginBottom: 8
        }}>
          Ramp API Key
        </Text>
        <View style={{
          backgroundColor: AC.secondarySystemBackground,
          borderRadius: 12,
          borderCurve: 'continuous',
          paddingHorizontal: 16,
          paddingVertical: 12
        }}>
          <TextInput
            style={{
              fontSize: 16,
              color: AC.label,
              margin: 0,
              padding: 0
            }}
            placeholder="Enter your API key..."
            placeholderTextColor={AC.placeholderText}
            value={apiKey}
            onChangeText={setApiKey}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>
        <Text style={{
          fontSize: 14,
          color: AC.tertiaryLabel,
          marginTop: 8,
          lineHeight: 18
        }}>
          Your API key is stored securely and only used to access your Ramp data
        </Text>
      </View>

      {/* Instructions */}
      <View style={{
        backgroundColor: AC.secondarySystemBackground,
        borderRadius: 12,
        borderCurve: 'continuous',
        padding: 16,
        marginBottom: 30
      }}>
        <Text style={{
          fontSize: 16,
          fontWeight: '600',
          color: AC.label,
          marginBottom: 12
        }}>
          How to get your API key:
        </Text>
        <Text style={{
          fontSize: 14,
          color: AC.secondaryLabel,
          lineHeight: 20
        }}>
          1. Log in to your Ramp dashboard{'\n'}
          2. Go to Settings → API{'\n'}
          3. Generate a new API key{'\n'}
          4. Copy and paste it above
        </Text>
      </View>

      {/* Connect Button */}
      <Pressable
        onPress={onLogin}
        disabled={isLoading || !apiKey.trim()}
        style={{
          backgroundColor: (!apiKey.trim() || isLoading) ? AC.systemGray3 : AC.systemBlue,
          borderRadius: 12,
          borderCurve: 'continuous',
          padding: 16,
          alignItems: 'center'
        }}
      >
        <Text style={{
          color: 'white',
          fontSize: 16,
          fontWeight: '600'
        }}>
          {isLoading ? "Connecting..." : "Connect to Ramp"}
        </Text>
      </Pressable>

      {/* Demo Mode */}
      <View style={{
        marginTop: 30,
        padding: 16,
        backgroundColor: AC.systemOrange + '10',
        borderRadius: 12,
        borderCurve: 'continuous'
      }}>
        <Text style={{
          fontSize: 14,
          color: AC.systemOrange,
          fontWeight: '500',
          textAlign: 'center'
        }}>
          Demo Mode: Enter any text to see the app with sample data
        </Text>
      </View>
    </View>
  );
}

function SettingRow({ title, subtitle, onPress }: {
  title: string;
  subtitle: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center'
      }}
    >
      <View style={{ flex: 1 }}>
        <Text style={{
          fontSize: 16,
          fontWeight: '500',
          color: AC.label,
          marginBottom: 2
        }}>
          {title}
        </Text>
        <Text style={{
          fontSize: 14,
          color: AC.secondaryLabel
        }}>
          {subtitle}
        </Text>
      </View>
      <Text style={{
        fontSize: 18,
        color: AC.tertiaryLabel
      }}>
        ›
      </Text>
    </Pressable>
  );
}

function Divider() {
  return (
    <View style={{
      height: 1,
      backgroundColor: AC.systemGray5,
      marginLeft: 16
    }} />
  );
}