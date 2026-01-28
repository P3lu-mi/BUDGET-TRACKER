import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Dimensions, 
  FlatList,
  Animated,
  ViewToken,
  TouchableOpacity,
  Image,
  StatusBar
} from 'react-native';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

interface OnboardingSlide {
  id: string;
  title: string;
  description?: string;
  image: any;
}

const OnboardingScreen = () => {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const slideRef = useRef<FlatList>(null);
  const scrollX = useRef(new Animated.Value(0)).current;
  const [autoScroll, setAutoScroll] = useState(true);

  const slides: OnboardingSlide[] = [
    { 
      id: '1', 
      title: 'Take full control of your finances.', 
      description: 'Manage all your accounts in one place.',
      image: require('../assets/images/onb2.png') 
    },
    { 
      id: '2', 
      title: 'Track your spending effortlessly.', 
      description: 'Know exactly where your money goes.',
      image: require('../assets/images/onb3.png') 
    },
    { 
      id: '3', 
      title: 'Plan for the future with confidence.', 
      description: 'Set goals and watch your progress.',
      image: require('../assets/images/onb1.png') 
    }
  ];

  // Auto scroll functionality
  useEffect(() => {
    let scrollInterval: NodeJS.Timeout;
    
    if (autoScroll) {
      scrollInterval = setInterval(() => {
        if (currentIndex < slides.length - 1) {
          slideRef.current?.scrollToIndex({
            index: currentIndex + 1,
            animated: true
          });
        } else if (currentIndex === slides.length - 1) {
          slideRef.current?.scrollToIndex({
            index: 0,
            animated: true
          });
        }
      }, 4000);
    }
    
    return () => {
      if (scrollInterval) {
        clearInterval(scrollInterval);
      }
    };
  }, [currentIndex, autoScroll]);

  const viewableItemsChanged = useRef(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    if (viewableItems[0]) {
      setCurrentIndex(Number(viewableItems[0].index));
    }
  }).current;

  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const handleNext = () => {
    setAutoScroll(false); // Stop auto-scrolling when user manually navigates
    
    if (currentIndex < slides.length - 1) {
      slideRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true
      });
    } else {
      router.push('/RegistrationScreen');
    }
  };

  const Paginator = () => {
    return (
      <View style={styles.paginationContainer}>
        {slides.map((_, index) => {
          const isActive = index === currentIndex;
          return (
            <TouchableOpacity
              key={index}
              style={[styles.dot, { backgroundColor: isActive ? '#00BA88' : '#FFFFFF', opacity: isActive ? 1 : 0.5 }]}
              onPress={() => {
                setAutoScroll(false);
                slideRef.current?.scrollToIndex({
                  index,
                  animated: true
                });
              }}
            />
          );
        })}
      </View>
    );
  };

  const renderItem = ({ item }: { item: OnboardingSlide }) => (
    <View style={styles.slide}>
      <View style={styles.imageContainer}>
        <Image source={item.image} style={styles.image} />
      </View>
      <Text style={styles.title}>{item.title}</Text>
      {item.description && <Text style={styles.description}>{item.description}</Text>}
    </View>
  );

  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { x: scrollX } } }],
    { 
      useNativeDriver: false,
      listener: () => setAutoScroll(false) // Stop auto-scrolling when user manually scrolls
    }
  );

  const skipToEnd = () => {
    setAutoScroll(false);
    slideRef.current?.scrollToIndex({
      index: slides.length - 1,
      animated: true
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFBC00" />
      
      <TouchableOpacity style={styles.skipButton} onPress={skipToEnd}>
        <Text style={styles.skipButtonText}>Skip</Text>
      </TouchableOpacity>
      
      <Animated.FlatList
        ref={slideRef}
        data={slides}
        renderItem={renderItem}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        bounces={false}
        keyExtractor={(item) => item.id}
        onScroll={handleScroll}
        onViewableItemsChanged={viewableItemsChanged}
        viewabilityConfig={viewConfig}
        scrollEventThrottle={32}
      />
      
      <View style={styles.bottomContainer}>
        <Paginator />
        
        <View style={styles.progressBarContainer}>
          <Animated.View 
            style={[
              styles.progressBar, 
              { 
                width: scrollX.interpolate({
                  inputRange: [0, width * (slides.length - 1)],
                  outputRange: [`${100 / slides.length}%`, '100%'],
                  extrapolate: 'clamp'
                }) 
              }
            ]} 
          />
        </View>

        <TouchableOpacity 
          style={[
            styles.nextButton,
            currentIndex === slides.length - 1 ? styles.getStartedButton : {}
          ]} 
          onPress={handleNext}
        >
          <Text style={styles.nextButtonText}>
            {currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFBC00',
    justifyContent: 'center',
  },
  slide: {
    width,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  imageContainer: {
    marginBottom: 40,
    alignItems: 'center',
    justifyContent: 'center',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  image: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 16,
    textAlign: 'center',
    paddingHorizontal: 30,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    color: '#333',
    marginBottom: 20,
    paddingHorizontal: 40,
    lineHeight: 24,
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 50,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  dot: {
    height: 10,
    width: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
  progressBarContainer: {
    width: '60%',
    height: 4,
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#000',
    borderRadius: 5,
  },
  nextButton: {
    marginTop: 24,
    backgroundColor: '#007B55',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 50,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  getStartedButton: {
    backgroundColor: '#007B55',
    paddingVertical: 15,
    paddingHorizontal: 36,
  },
  skipButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 10,
    padding: 10,
  },
  skipButtonText: {
    color: '#000',
    fontWeight: '600',
    fontSize: 16,
  }
});

export default OnboardingScreen;