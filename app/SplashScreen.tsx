import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Image, StatusBar, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

const SplashScreen = () => {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.3)).current;
  const logoMoveAnim = useRef(new Animated.Value(0)).current;
  const textMoveAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    // Staggered animation sequence
    Animated.sequence([
      // First animate logo
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 20,
          friction: 7,
          useNativeDriver: true,
        }),
      ]),
      
      // Then animate text sliding up
      Animated.parallel([
        Animated.timing(textMoveAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.spring(logoMoveAnim, {
          toValue: -20, // Slight upward movement
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    // Navigate after delay with fade out
    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1.2,
          duration: 600,
          useNativeDriver: true,
        }),
      ]).start(() => {
        router.push('/OnboardingScreen');
      });
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" />
      
      {/* Background elements */}
      <View style={styles.backgroundCircle} />
      <View style={styles.backgroundCircleSmall} />
      
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [
              { scale: scaleAnim },
              { translateY: logoMoveAnim }
            ],
          },
        ]}
      >
        <View style={styles.imageContainer}>
          <Image
            source={require('../assets/images/fer.png')}
            style={styles.profileImage}
          />
          <Animated.View style={styles.shimmerOverlay} />
        </View>
        
        <Animated.Text 
          style={[
            styles.title,
            {
              transform: [{ translateY: textMoveAnim }],
              opacity: fadeAnim,
            }
          ]}
        >
          TRAKIFY
        </Animated.Text>
        
        <Animated.Text 
          style={[
            styles.tagline,
            {
              transform: [{ translateY: textMoveAnim }],
              opacity: Animated.multiply(fadeAnim, 0.7),
            }
          ]}
        >
          Track your progress
        </Animated.Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFBF00',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  backgroundCircle: {
    position: 'absolute',
    width: width * 1.5,
    height: width * 1.5,
    borderRadius: width,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    bottom: -width * 0.8,
    right: -width * 0.5,
  },
  backgroundCircleSmall: {
    position: 'absolute',
    width: width * 0.7,
    height: width * 0.7,
    borderRadius: width,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    top: -width * 0.3,
    left: -width * 0.2,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageContainer: {
    marginBottom: 30,
    borderRadius: 50,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 5,
    overflow: 'hidden',
    position: 'relative',
  },
  profileImage: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
  },
  shimmerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    transform: [{ skewX: '-25deg' }],
  },
  title: {
    fontSize: 38,
    color: '#fff',
    fontWeight: '800',
    letterSpacing: 3,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 5,
  },
  tagline: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
    marginTop: 8,
    letterSpacing: 0.5,
  },
});

export default SplashScreen;
