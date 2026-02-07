import * as AC from "@bacons/apple-colors";
import { router } from "expo-router";
import * as ImagePicker from 'expo-image-picker';
import { useState } from "react";
import { ScrollView, Text, View, Pressable, TextInput, Alert } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function CaptureExpenseScreen() {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [merchant, setMerchant] = useState("");
  const [receipt, setReceipt] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const insets = useSafeAreaInsets();

  const categories = [
    { id: "transportation", label: "Transportation", emoji: "🚗" },
    { id: "lodging", label: "Lodging", emoji: "🏨" },
    { id: "meals", label: "Meals", emoji: "🍽️" },
    { id: "office", label: "Office Supplies", emoji: "🏢" },
    { id: "software", label: "Software", emoji: "💻" },
    { id: "other", label: "Other", emoji: "📝" }
  ];

  const captureReceipt = async () => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();

    if (permissionResult.granted === false) {
      Alert.alert("Permission required", "Camera permission is needed to capture receipts");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setReceipt(result.assets[0].uri);
      // In a real app, you would upload this to your server
      // and potentially use OCR to extract expense details
      extractReceiptData(result.assets[0].uri);
    }
  };

  const selectFromGallery = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (permissionResult.granted === false) {
      Alert.alert("Permission required", "Photo library permission is needed to select receipts");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setReceipt(result.assets[0].uri);
      extractReceiptData(result.assets[0].uri);
    }
  };

  const extractReceiptData = async (imageUri: string) => {
    // Mock OCR extraction - in a real app you'd use a service like Google Vision API
    // or Amazon Textract to extract text from the receipt

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock extracted data
    if (!merchant) setMerchant("Sample Restaurant");
    if (!amount) setAmount("45.67");
    if (!description) setDescription("Business lunch");
    if (!category) setCategory("meals");

    Alert.alert("Receipt processed", "We've extracted the expense details from your receipt. Please review and adjust if needed.");
  };

  const submitExpense = async () => {
    if (!amount || !description || !merchant || !category) {
      Alert.alert("Missing information", "Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    try {
      // In a real app, submit to your backend and Ramp API
      await new Promise(resolve => setTimeout(resolve, 1500));

      Alert.alert(
        "Expense submitted",
        "Your expense has been submitted for approval",
        [{ text: "OK", onPress: () => router.back() }]
      );
    } catch (error) {
      Alert.alert("Error", "Failed to submit expense. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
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
          Add Expense
        </Text>

        {/* Receipt Capture */}
        <View style={{ marginBottom: 30 }}>
          <Text style={{
            fontSize: 18,
            fontWeight: '600',
            color: AC.label,
            marginBottom: 16
          }}>
            Receipt
          </Text>
          {receipt ? (
            <View style={{
              backgroundColor: AC.secondarySystemBackground,
              borderRadius: 12,
              borderCurve: 'continuous',
              padding: 16,
              alignItems: 'center'
            }}>
              <Text style={{
                fontSize: 16,
                color: AC.systemGreen,
                fontWeight: '500',
                marginBottom: 8
              }}>
                ✅ Receipt captured
              </Text>
              <Pressable
                onPress={() => setReceipt(null)}
                style={{
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  backgroundColor: AC.systemRed + '20',
                  borderRadius: 6,
                  borderCurve: 'continuous'
                }}
              >
                <Text style={{ color: AC.systemRed, fontSize: 14 }}>
                  Remove
                </Text>
              </Pressable>
            </View>
          ) : (
            <View style={{
              flexDirection: 'row',
              gap: 12
            }}>
              <Pressable
                onPress={captureReceipt}
                style={{
                  flex: 1,
                  backgroundColor: AC.systemBlue,
                  borderRadius: 12,
                  borderCurve: 'continuous',
                  padding: 16,
                  alignItems: 'center',
                  flexDirection: 'row',
                  justifyContent: 'center',
                  gap: 8
                }}
              >
                <Text style={{ fontSize: 18 }}>📷</Text>
                <Text style={{
                  color: 'white',
                  fontSize: 16,
                  fontWeight: '600'
                }}>
                  Take Photo
                </Text>
              </Pressable>
              <Pressable
                onPress={selectFromGallery}
                style={{
                  flex: 1,
                  backgroundColor: AC.secondarySystemBackground,
                  borderRadius: 12,
                  borderCurve: 'continuous',
                  padding: 16,
                  alignItems: 'center',
                  flexDirection: 'row',
                  justifyContent: 'center',
                  gap: 8
                }}
              >
                <Text style={{ fontSize: 18 }}>📱</Text>
                <Text style={{
                  color: AC.label,
                  fontSize: 16,
                  fontWeight: '600'
                }}>
                  Gallery
                </Text>
              </Pressable>
            </View>
          )}
        </View>

        {/* Amount */}
        <FormField
          label="Amount *"
          value={amount}
          onChangeText={setAmount}
          placeholder="0.00"
          keyboardType="decimal-pad"
          prefix="$"
        />

        {/* Merchant */}
        <FormField
          label="Merchant *"
          value={merchant}
          onChangeText={setMerchant}
          placeholder="Restaurant name, store, etc."
        />

        {/* Description */}
        <FormField
          label="Description *"
          value={description}
          onChangeText={setDescription}
          placeholder="What was this expense for?"
        />

        {/* Category */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{
            fontSize: 16,
            fontWeight: '600',
            color: AC.label,
            marginBottom: 12
          }}>
            Category *
          </Text>
          <View style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 8
          }}>
            {categories.map((cat) => (
              <Pressable
                key={cat.id}
                onPress={() => setCategory(cat.id)}
                style={{
                  backgroundColor: category === cat.id ? AC.systemBlue : AC.secondarySystemBackground,
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                  borderRadius: 10,
                  borderCurve: 'continuous',
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 8
                }}
              >
                <Text style={{ fontSize: 16 }}>{cat.emoji}</Text>
                <Text style={{
                  color: category === cat.id ? 'white' : AC.label,
                  fontSize: 14,
                  fontWeight: '500'
                }}>
                  {cat.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Submit Button */}
        <Pressable
          onPress={submitExpense}
          disabled={isSubmitting}
          style={{
            backgroundColor: isSubmitting ? AC.systemGray3 : AC.systemBlue,
            borderRadius: 12,
            borderCurve: 'continuous',
            padding: 16,
            alignItems: 'center',
            marginTop: 10
          }}
        >
          <Text style={{
            color: 'white',
            fontSize: 16,
            fontWeight: '600'
          }}>
            {isSubmitting ? "Submitting..." : "Submit Expense"}
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

function FormField({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
  prefix
}: {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  keyboardType?: any;
  prefix?: string;
}) {
  return (
    <View style={{ marginBottom: 20 }}>
      <Text style={{
        fontSize: 16,
        fontWeight: '600',
        color: AC.label,
        marginBottom: 8
      }}>
        {label}
      </Text>
      <View style={{
        backgroundColor: AC.secondarySystemBackground,
        borderRadius: 12,
        borderCurve: 'continuous',
        paddingHorizontal: 16,
        paddingVertical: 12,
        flexDirection: 'row',
        alignItems: 'center'
      }}>
        {prefix && (
          <Text style={{
            fontSize: 16,
            color: AC.label,
            marginRight: 4
          }}>
            {prefix}
          </Text>
        )}
        <TextInput
          style={{
            flex: 1,
            fontSize: 16,
            color: AC.label,
            margin: 0,
            padding: 0
          }}
          placeholder={placeholder}
          placeholderTextColor={AC.placeholderText}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
        />
      </View>
    </View>
  );
}