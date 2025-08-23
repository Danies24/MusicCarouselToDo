import { Album } from "@/constants/MusicCarouselItems";
import { musicCarousel } from "@/styles/musicCarousel";
import { Image } from "expo-image";
import React from "react";
import { Dimensions } from "react-native";

import Animated, {
  Extrapolate,
  interpolate,
  useAnimatedStyle,
} from "react-native-reanimated";

const { width: SCREEN_W } = Dimensions.get("window");

const ITEM_WIDTH = SCREEN_W * 0.6;

const AnimatedCarouselItem = ({
  item,
  animationValue,
}: {
  item: Album;
  animationValue: Animated.SharedValue<number>;
}) => {
  const styles = musicCarousel;

  const animatedStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(
      animationValue.value,
      [-1, 0, 1],
      [-25, 0, 25],
      Extrapolate.CLAMP
    );

    const translateX = interpolate(
      animationValue.value,
      [-1, 0, 1],
      [-ITEM_WIDTH * 0.3, 0, ITEM_WIDTH * 0.3],
      Extrapolate.CLAMP
    );

    const scale = interpolate(
      animationValue.value,
      [-1, 0, 1],
      [0.5, 1.1, 0.5],
      Extrapolate.CLAMP
    );

    const opacity = interpolate(
      animationValue.value,
      [-1, -0.5, 0, 0.5, 1],
      [0.5, 0.8, 1, 0.8, 0.5], // ✨ fade edges
      Extrapolate.CLAMP
    );

    return {
      transform: [
        { perspective: 1000 },
        { translateX },
        { rotateY: `${rotateY}deg` },
        { scale },
      ],
      opacity,
    };
  });

  return (
    <Animated.View style={[styles.cardHolder, animatedStyle]}>
      <Image source={item.image} style={styles.albumImage} />
    </Animated.View>
  );
};

export default AnimatedCarouselItem;
