import React, { useRef, useEffect } from 'react';
import { StyleSheet, View, Animated, PanResponder } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { SLIDE_CONSTANTS } from './SlideToPay.constants';
import { COLORS } from '../constants/colors';
import { STRINGS } from '../constants/strings';

interface SlideToPayProps {
  onUnlock: () => void;
  isUnlocked: boolean;
}

const SlideToPay: React.FC<SlideToPayProps> = ({ onUnlock, isUnlocked }) => {
  const translateX = useRef(new Animated.Value(0)).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => !isUnlocked,
      onMoveShouldSetPanResponder: () => !isUnlocked,
      onPanResponderMove: (_, gestureState) => {
        if (
          gestureState.dx > 0 &&
          gestureState.dx < SLIDE_CONSTANTS.FINAL_VALUE
        ) {
          translateX.setValue(gestureState.dx);
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx > SLIDE_CONSTANTS.FINAL_VALUE * 0.8) {
          Animated.spring(translateX, {
            toValue: SLIDE_CONSTANTS.FINAL_VALUE,
            useNativeDriver: true,
            bounciness: 0,
          }).start(() => {
            onUnlock();
          });
        } else {
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
      },
    }),
  ).current;

  useEffect(() => {
    if (!isUnlocked) {
      Animated.spring(translateX, {
        toValue: 0,
        useNativeDriver: true,
      }).start();
    }
  }, [isUnlocked, translateX]);

  const opacity = translateX.interpolate({
    inputRange: [0, SLIDE_CONSTANTS.FINAL_VALUE / 2],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.container}>
      <View style={styles.track}>
        <Animated.Text style={[styles.text, { opacity }]}>
          {STRINGS.slideToPay}
        </Animated.Text>
        <Animated.View
          {...panResponder.panHandlers}
          style={[
            styles.slide,
            {
              transform: [{ translateX }],
            },
          ]}
        >
          <ChevronRight size={32} color={COLORS.textPrimary} strokeWidth={3} />
        </Animated.View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    width: '100%',
    marginVertical: 40,
  },
  track: {
    height: 70,
    backgroundColor: COLORS.secondaryBackground,
    borderRadius: 35,
    justifyContent: 'center',
    padding: 5,
    position: 'relative',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  text: {
    position: 'absolute',
    alignSelf: 'center',
    color: COLORS.textSecondary,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 2,
  },
  slide: {
    width: SLIDE_CONSTANTS.SLIDE_SIZE,
    height: SLIDE_CONSTANTS.SLIDE_SIZE,
    backgroundColor: COLORS.primary,
    borderRadius: SLIDE_CONSTANTS.SLIDE_SIZE / 2,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
});

export default SlideToPay;
