import React from 'react';
import { SafeAreaView, View, Text, StyleSheet, Image, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import GoogleButton from '../components/GoogleButton';
import { colors } from '../theme/colors';
import { useNavigation } from '@react-navigation/native';

export default function LoginScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient colors={["#27C9A4", "#0F8E74"]} style={styles.background}>
        <View style={styles.shapeOne} />
        <View style={styles.shapeTwo} />
        <Image
          source={
            Platform.OS === 'web'
              ? {
                  uri:
                    'https://images.unsplash.com/photo-1601933470926-b4b98baed04b?q=80&w=480&auto=format&fit=crop',
                }
              : require('../../.figma/image/mivx7wxi-6viju7n.png')
          }
          style={styles.illustration}
        />
        <View style={styles.card}>
          <Text style={styles.title}>Welcome</Text>
          <Text style={styles.body}>
            Welcome description! .. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam
          </Text>
          <View style={styles.buttonWrap}>
            <GoogleButton onPress={() => navigation.navigate('Home' as never)} />
          </View>
        </View>
        <View style={styles.footer}>
          <Text style={styles.footerTitle}>Good Luck!</Text>
          <Text style={styles.footerSub}>Enjoy your journey here</Text>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.teal,
  },
  background: {
    flex: 1,
    overflow: 'hidden',
    alignItems: 'center',
  },
  shapeOne: {
    position: 'absolute',
    top: 63,
    left: 121,
    opacity: 0.3,
    width: 437,
    height: 445,
    borderRadius: 445 / 2,
    backgroundColor: '#F6F6F638',
  },
  shapeTwo: {
    position: 'absolute',
    top: 80,
    left: 282,
    opacity: 0.3,
    width: 225,
    height: 241,
    borderRadius: 241 / 2,
    backgroundColor: '#FFFFFF44',
  },
  illustration: {
    position: 'absolute',
    top: 73,
    left: 12,
    width: 336,
    height: 332,
    resizeMode: 'contain',
  },
  card: {
    position: 'absolute',
    top: 342,
    left: 35,
    width: 290,
    height: 303,
    borderRadius: 39,
    backgroundColor: colors.white,
    paddingTop: 63,
    paddingHorizontal: 26,
    paddingBottom: 60,
    alignItems: 'center',
  },
  title: {
    fontSize: 27,
    fontWeight: '600',
    color: colors.tealDark,
  },
  body: {
    marginTop: 12,
    width: 239,
    textAlign: 'center',
    fontSize: 10,
    fontWeight: '500',
    color: colors.gray,
    letterSpacing: 0.5,
  },
  buttonWrap: {
    marginTop: 36,
    width: 236,
  },
  footer: {
    position: 'absolute',
    bottom: 80,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  footerTitle: {
    fontSize: 20,
    color: colors.gray,
  },
  footerSub: {
    marginTop: 5,
    fontSize: 13,
    color: colors.lightGray,
  },
});
