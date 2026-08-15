import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, StatusBar, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default function App() {
  // State for toggling car door lock status
  const [isLocked, setIsLocked] = useState(true);
  // State for toggling AC climate control status
  const [isAcOn, setIsAcOn] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0B0F19" />
      
      {/* Header Profile Section */}
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>Welcome back,</Text>
          <Text style={styles.driverName}>Tesla Model S</Text>
        </View>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>Connected</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
        
        {/* Main Battery Range Card */}
        <View style={styles.rangeCard}>
          <Text style={styles.cardLabel}>ESTIMATED RANGE</Text>
          <Text style={styles.rangeNumber}>318 <Text style={styles.rangeUnit}>mi</Text></Text>
          <View style={styles.batteryTrack}>
            <View style={styles.batteryFill} />
          </View>
          <View style={styles.rangeFooter}>
            <Text style={styles.footerText}>Battery: 84%</Text>
            <Text style={styles.footerText}>Supercharging available</Text>
          </View>
        </View>

        {/* Quick Diagnostics Grid */}
        <Text style={styles.sectionTitle}>Vehicle Status</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>TIRE PRESSURE</Text>
            <Text style={styles.statValue}>36 PSI</Text>
            <Text style={styles.statSubText}>Optimal</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>CABIN TEMP</Text>
            <Text style={styles.statValue}>72°F</Text>
            <Text style={styles.statSubText}>Exterior 84°F</Text>
          </View>
        </View>

        {/* Remote Control Interactions Section */}
        <Text style={styles.sectionTitle}>Quick Controls</Text>
        <View style={styles.controlsGrid}>
          
          {/* Lock/Unlock Interactive Button */}
          <TouchableOpacity 
            style={[styles.controlButton, isLocked ? styles.buttonActive : styles.buttonInactive]} 
            onPress={() => setIsLocked(!isLocked)}
          >
            <Text style={styles.buttonIcon}>{isLocked ? '🔒' : '🔓'}</Text>
            <Text style={styles.buttonText}>{isLocked ? 'Car Locked' : 'Car Unlocked'}</Text>
          </TouchableOpacity>

          {/* AC Climate Control Interactive Button */}
          <TouchableOpacity 
            style={[styles.controlButton, isAcOn ? styles.buttonAcActive : styles.buttonInactive]} 
            onPress={() => setIsAcOn(!isAcOn)}
          >
            <Text style={styles.buttonIcon}>❄️</Text>
            <Text style={styles.buttonText}>{isAcOn ? 'Climate On' : 'Climate Off'}</Text>
          </TouchableOpacity>

        </View>

        {/* Location Info Banner */}
        <View style={styles.locationBanner}>
          <Text style={styles.locationTitle}>📍 Current Location</Text>
          <Text style={styles.locationSub}>742 Evergreen Terrace, Springfield</Text>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0F19', // Premium futuristic dark background
    paddingTop: 50,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  welcomeText: {
    color: '#6B7280',
    fontSize: 14,
  },
  driverName: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  statusBadge: {
    backgroundColor: '#10B98120',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#10B981',
  },
  statusText: {
    color: '#10B981',
    fontSize: 12,
    fontWeight: '600',
  },
  scrollContainer: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  rangeCard: {
    backgroundColor: '#1E293B',
    borderRadius: 24,
    padding: 24,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: '#334155',
  },
  cardLabel: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  rangeNumber: {
    color: '#FFFFFF',
    fontSize: 48,
    fontWeight: '800',
    marginVertical: 8,
  },
  rangeUnit: {
    fontSize: 20,
    color: '#94A3B8',
    fontWeight: '400',
  },
  batteryTrack: {
    height: 8,
    backgroundColor: '#334155',
    borderRadius: 4,
    marginVertical: 12,
    overflow: 'hidden',
  },
  batteryFill: {
    width: '84%',
    height: '100%',
    backgroundColor: '#0EA5E9', // Electric cyan fuel fill
    borderRadius: 4,
  },
  rangeFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  footerText: {
    color: '#64748B',
    fontSize: 12,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  statBox: {
    backgroundColor: '#1E293B',
    width: (width - 64) / 2,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  statLabel: {
    color: '#64748B',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    marginVertical: 4,
  },
  statSubText: {
    color: '#10B981',
    fontSize: 12,
  },
  controlsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  controlButton: {
    width: (width - 64) / 2,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  buttonInactive: {
    backgroundColor: '#1E293B',
    borderColor: '#334155',
  },
  buttonActive: {
    backgroundColor: '#EF444420',
    borderColor: '#EF4444',
  },
  buttonAcActive: {
    backgroundColor: '#0EA5E920',
    borderColor: '#0EA5E9',
  },
  buttonIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  locationBanner: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  locationTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  locationSub: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 4,
  },
});
