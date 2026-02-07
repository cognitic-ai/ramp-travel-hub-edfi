import * as AC from "@bacons/apple-colors";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, View, Pressable, TextInput, Alert } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type TravelType = 'flight' | 'hotel' | 'car';

export default function BookTravelScreen() {
  const { type } = useLocalSearchParams<{ type?: TravelType }>();
  const [selectedType, setSelectedType] = useState<TravelType>(type || 'flight');
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState("1");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const insets = useSafeAreaInsets();

  const travelTypes = [
    { id: 'flight', label: 'Flight', emoji: '✈️', color: AC.systemBlue },
    { id: 'hotel', label: 'Hotel', emoji: '🏨', color: AC.systemGreen },
    { id: 'car', label: 'Car Rental', emoji: '🚗', color: AC.systemPurple }
  ] as const;

  const handleSearch = async () => {
    if (!destination) {
      Alert.alert("Missing information", "Please enter a destination");
      return;
    }

    if (selectedType === 'flight' && !origin) {
      Alert.alert("Missing information", "Please enter departure city");
      return;
    }

    if (!departureDate) {
      Alert.alert("Missing information", "Please select dates");
      return;
    }

    setIsSubmitting(true);

    try {
      // In a real app, this would search for available options
      await new Promise(resolve => setTimeout(resolve, 2000));

      Alert.alert(
        "Search Results",
        `Found ${Math.floor(Math.random() * 20) + 5} options for your ${selectedType}. This would normally show booking options.`,
        [{ text: "OK", onPress: () => router.back() }]
      );
    } catch (error) {
      Alert.alert("Error", "Failed to search for travel options. Please try again.");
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
          Book Travel
        </Text>

        {/* Travel Type Selector */}
        <View style={{ marginBottom: 30 }}>
          <Text style={{
            fontSize: 18,
            fontWeight: '600',
            color: AC.label,
            marginBottom: 16
          }}>
            What would you like to book?
          </Text>
          <View style={{
            flexDirection: 'row',
            gap: 12
          }}>
            {travelTypes.map((travelType) => (
              <Pressable
                key={travelType.id}
                onPress={() => setSelectedType(travelType.id)}
                style={{
                  flex: 1,
                  backgroundColor: selectedType === travelType.id ? travelType.color : AC.secondarySystemBackground,
                  borderRadius: 12,
                  borderCurve: 'continuous',
                  padding: 16,
                  alignItems: 'center'
                }}
              >
                <Text style={{
                  fontSize: 24,
                  marginBottom: 8
                }}>
                  {travelType.emoji}
                </Text>
                <Text style={{
                  fontSize: 14,
                  fontWeight: '600',
                  color: selectedType === travelType.id ? 'white' : AC.label,
                  textAlign: 'center'
                }}>
                  {travelType.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Form Fields */}
        <View style={{ marginBottom: 30 }}>
          {selectedType === 'flight' && (
            <FormField
              label="From"
              value={origin}
              onChangeText={setOrigin}
              placeholder="Departure city"
              icon="🛫"
            />
          )}

          <FormField
            label={selectedType === 'flight' ? "To" :
                  selectedType === 'hotel' ? "Destination" :
                  "Pickup Location"}
            value={destination}
            onChangeText={setDestination}
            placeholder={selectedType === 'flight' ? "Arrival city" :
                        selectedType === 'hotel' ? "City or hotel" :
                        "Pickup address"}
            icon={selectedType === 'flight' ? "🛬" :
                  selectedType === 'hotel' ? "📍" : "📍"}
          />

          <View style={{
            flexDirection: 'row',
            gap: 12,
            marginBottom: 20
          }}>
            <View style={{ flex: 1 }}>
              <FormField
                label={selectedType === 'hotel' ? "Check-in" : "Departure"}
                value={departureDate}
                onChangeText={setDepartureDate}
                placeholder="Select date"
                icon="📅"
              />
            </View>
            <View style={{ flex: 1 }}>
              <FormField
                label={selectedType === 'hotel' ? "Check-out" : "Return"}
                value={returnDate}
                onChangeText={setReturnDate}
                placeholder="Select date"
                icon="📅"
              />
            </View>
          </View>

          <FormField
            label={selectedType === 'hotel' ? "Guests" :
                  selectedType === 'flight' ? "Passengers" :
                  "Duration"}
            value={passengers}
            onChangeText={setPassengers}
            placeholder={selectedType === 'hotel' ? "Number of guests" :
                        selectedType === 'flight' ? "Number of passengers" :
                        "Rental duration"}
            icon={selectedType === 'car' ? "⏱️" : "👥"}
            keyboardType={selectedType === 'car' ? "default" : "number-pad"}
          />
        </View>

        {/* Preferences */}
        <View style={{ marginBottom: 30 }}>
          <Text style={{
            fontSize: 18,
            fontWeight: '600',
            color: AC.label,
            marginBottom: 16
          }}>
            Preferences
          </Text>
          <View style={{
            backgroundColor: AC.secondarySystemBackground,
            borderRadius: 12,
            borderCurve: 'continuous',
            padding: 16
          }}>
            {selectedType === 'flight' && (
              <>
                <PreferenceRow
                  title="Class"
                  value="Economy"
                  onPress={() => Alert.alert("Coming Soon", "Class selection will be available soon")}
                />
                <Divider />
                <PreferenceRow
                  title="Direct Flights Only"
                  value="Yes"
                  onPress={() => Alert.alert("Coming Soon", "Flight preferences will be available soon")}
                />
              </>
            )}
            {selectedType === 'hotel' && (
              <>
                <PreferenceRow
                  title="Room Type"
                  value="Standard"
                  onPress={() => Alert.alert("Coming Soon", "Room preferences will be available soon")}
                />
                <Divider />
                <PreferenceRow
                  title="Star Rating"
                  value="3+ Stars"
                  onPress={() => Alert.alert("Coming Soon", "Hotel filters will be available soon")}
                />
              </>
            )}
            {selectedType === 'car' && (
              <>
                <PreferenceRow
                  title="Car Type"
                  value="Compact"
                  onPress={() => Alert.alert("Coming Soon", "Car preferences will be available soon")}
                />
                <Divider />
                <PreferenceRow
                  title="Automatic"
                  value="Yes"
                  onPress={() => Alert.alert("Coming Soon", "Transmission preferences will be available soon")}
                />
              </>
            )}
          </View>
        </View>

        {/* Search Button */}
        <Pressable
          onPress={handleSearch}
          disabled={isSubmitting}
          style={{
            backgroundColor: isSubmitting ? AC.systemGray3 : AC.systemBlue,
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
            {isSubmitting ? "Searching..." : `Search ${travelTypes.find(t => t.id === selectedType)?.label}s`}
          </Text>
        </Pressable>

        {/* Info */}
        <View style={{
          marginTop: 20,
          padding: 16,
          backgroundColor: AC.systemBlue + '10',
          borderRadius: 12,
          borderCurve: 'continuous'
        }}>
          <Text style={{
            fontSize: 14,
            color: AC.systemBlue,
            fontWeight: '500',
            textAlign: 'center'
          }}>
            💡 All bookings are automatically tracked in your expense system
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

function FormField({
  label,
  value,
  onChangeText,
  placeholder,
  icon,
  keyboardType = "default"
}: {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  icon: string;
  keyboardType?: any;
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
        <Text style={{
          fontSize: 16,
          marginRight: 12
        }}>
          {icon}
        </Text>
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

function PreferenceRow({ title, value, onPress }: {
  title: string;
  value: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12
      }}
    >
      <Text style={{
        fontSize: 16,
        color: AC.label,
        fontWeight: '500'
      }}>
        {title}
      </Text>
      <View style={{
        flexDirection: 'row',
        alignItems: 'center'
      }}>
        <Text style={{
          fontSize: 16,
          color: AC.secondaryLabel,
          marginRight: 8
        }}>
          {value}
        </Text>
        <Text style={{
          fontSize: 14,
          color: AC.tertiaryLabel
        }}>
          ›
        </Text>
      </View>
    </Pressable>
  );
}

function Divider() {
  return (
    <View style={{
      height: 1,
      backgroundColor: AC.systemGray5
    }} />
  );
}