import * as AC from "@bacons/apple-colors";
import { Link } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, View, Pressable, TextInput } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface TravelBooking {
  id: string;
  type: 'flight' | 'hotel' | 'car';
  destination: string;
  dates: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  amount: number;
  details: string;
}

const mockBookings: TravelBooking[] = [
  {
    id: '1',
    type: 'flight',
    destination: 'San Francisco, CA',
    dates: 'Jan 25 - 28, 2024',
    status: 'upcoming',
    amount: 450.00,
    details: 'SFO ⇄ JFK • United Airlines'
  },
  {
    id: '2',
    type: 'hotel',
    destination: 'San Francisco, CA',
    dates: 'Jan 25 - 28, 2024',
    status: 'upcoming',
    amount: 320.00,
    details: 'Marriott Downtown • 3 nights'
  },
  {
    id: '3',
    type: 'flight',
    destination: 'Austin, TX',
    dates: 'Dec 15 - 18, 2023',
    status: 'completed',
    amount: 280.00,
    details: 'AUS ⇄ JFK • Delta Airlines'
  }
];

export default function TravelScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);
  const insets = useSafeAreaInsets();

  const filteredBookings = mockBookings.filter(booking => {
    const matchesSearch = booking.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         booking.details.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = !selectedFilter || booking.status === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const filters = ["upcoming", "completed", "cancelled"];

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
            Travel
          </Text>
          <Link href="/travel/book" asChild>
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
                Book Travel
              </Text>
            </Pressable>
          </Link>
        </View>

        {/* Quick Actions */}
        <View style={{ marginBottom: 30 }}>
          <Text style={{
            fontSize: 20,
            fontWeight: '600',
            color: AC.label,
            marginBottom: 16
          }}>
            Quick Book
          </Text>
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <QuickActionCard
              href="/travel/book?type=flight"
              title="Flight"
              emoji="✈️"
              color={AC.systemBlue}
            />
            <QuickActionCard
              href="/travel/book?type=hotel"
              title="Hotel"
              emoji="🏨"
              color={AC.systemGreen}
            />
            <QuickActionCard
              href="/travel/book?type=car"
              title="Car Rental"
              emoji="🚗"
              color={AC.systemPurple}
            />
          </View>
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
            placeholder="Search bookings..."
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

        {/* Travel Summary */}
        <View style={{ marginBottom: 20 }}>
          <TravelSummary bookings={filteredBookings} />
        </View>

        {/* Bookings List */}
        <View style={{ gap: 8 }}>
          {filteredBookings.length === 0 ? (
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
                No travel bookings found
              </Text>
            </View>
          ) : (
            filteredBookings.map((booking) => (
              <BookingCard key={booking.id} booking={booking} />
            ))
          )}
        </View>
      </View>
    </ScrollView>
  );
}

function QuickActionCard({ href, title, emoji, color }: {
  href: string;
  title: string;
  emoji: string;
  color: string;
}) {
  return (
    <Link href={href} asChild>
      <Pressable style={{
        flex: 1,
        backgroundColor: AC.secondarySystemBackground,
        borderRadius: 12,
        borderCurve: 'continuous',
        padding: 16,
        alignItems: 'center'
      }}>
        <View style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: color + '20',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: 8
        }}>
          <Text style={{ fontSize: 20 }}>{emoji}</Text>
        </View>
        <Text style={{
          fontSize: 14,
          fontWeight: '600',
          color: AC.label,
          textAlign: 'center'
        }}>
          {title}
        </Text>
      </Pressable>
    </Link>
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

function TravelSummary({ bookings }: { bookings: TravelBooking[] }) {
  const totalAmount = bookings.reduce((sum, b) => sum + b.amount, 0);
  const upcomingCount = bookings.filter(b => b.status === 'upcoming').length;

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
        Travel Summary
      </Text>
      <View style={{ flexDirection: 'row', gap: 20 }}>
        <View style={{ flex: 1 }}>
          <Text style={{
            fontSize: 12,
            color: AC.secondaryLabel,
            marginBottom: 4
          }}>
            Total Bookings
          </Text>
          <Text style={{
            fontSize: 20,
            fontWeight: '700',
            color: AC.systemBlue
          }}>
            {bookings.length}
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{
            fontSize: 12,
            color: AC.secondaryLabel,
            marginBottom: 4
          }}>
            Upcoming
          </Text>
          <Text style={{
            fontSize: 20,
            fontWeight: '700',
            color: AC.systemOrange
          }}>
            {upcomingCount}
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{
            fontSize: 12,
            color: AC.secondaryLabel,
            marginBottom: 4
          }}>
            Total Value
          </Text>
          <Text style={{
            fontSize: 20,
            fontWeight: '700',
            color: AC.systemGreen
          }}>
            ${totalAmount.toFixed(0)}
          </Text>
        </View>
      </View>
    </View>
  );
}

function BookingCard({ booking }: { booking: TravelBooking }) {
  const statusColor = {
    upcoming: AC.systemOrange,
    completed: AC.systemGreen,
    cancelled: AC.systemRed
  }[booking.status];

  const typeEmoji = {
    flight: "✈️",
    hotel: "🏨",
    car: "🚗"
  }[booking.type];

  return (
    <Link href={`/travel/${booking.id}`} asChild>
      <Pressable style={{
        backgroundColor: AC.secondarySystemBackground,
        borderRadius: 12,
        borderCurve: 'continuous',
        padding: 16
      }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 8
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
            <Text style={{ fontSize: 20 }}>{typeEmoji}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{
              fontSize: 16,
              fontWeight: '600',
              color: AC.label,
              marginBottom: 2
            }}>
              {booking.destination}
            </Text>
            <Text style={{
              fontSize: 14,
              color: AC.secondaryLabel
            }}>
              {booking.dates}
            </Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={{
              fontSize: 16,
              fontWeight: '700',
              color: AC.label,
              marginBottom: 2
            }}>
              ${booking.amount.toFixed(0)}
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
                {booking.status}
              </Text>
            </View>
          </View>
        </View>
        <Text style={{
          fontSize: 14,
          color: AC.tertiaryLabel,
          marginLeft: 56
        }}>
          {booking.details}
        </Text>
      </Pressable>
    </Link>
  );
}