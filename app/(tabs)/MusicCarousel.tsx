// AlbumCarouselReanimated.tsx
import AnimatedCarouselItem from "@/components/musicCarousel/AnimatedcarouselItem";
import { musicCarousel } from "@/styles/musicCarousel";
import { Entypo, Ionicons } from "@expo/vector-icons";
import React, { useRef, useState } from "react";
import { Dimensions, Image, Text, TouchableOpacity, View } from "react-native";
import { interpolate } from "react-native-reanimated";
import Carousel, { ICarouselInstance } from "react-native-reanimated-carousel";
import { DATA } from "../../constants/MusicCarouselItems";

const { width: SCREEN_W } = Dimensions.get("window");

// Define constants for sizing
const ITEM_WIDTH = SCREEN_W * 0.6;
const ITEM_HEIGHT = ITEM_WIDTH * 1.25;
const SEPARATOR_WIDTH = ITEM_WIDTH * 0.6;

const AlbumCarouselReanimated = () => {
  const styles = musicCarousel;

  const carouselRef = useRef<ICarouselInstance>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [autoPlay, setAutoPlay] = useState<boolean>(true);

  const goPrev = () => carouselRef.current?.prev();
  const goNext = () => carouselRef.current?.next();
  const togglePlay = () => setIsPlaying((p) => !p);

  const handleAutoPlay = () => {
    setAutoPlay((p) => !p);
  };

  return (
    <View style={styles.screen}>
      <Image
        source={DATA[currentIndex]?.image}
        style={styles.backgroundImage}
        blurRadius={50}
        resizeMode="cover"
      />
      <View style={styles.carouselContainer}>
        <Carousel
          ref={carouselRef}
          loop
          width={ITEM_WIDTH}
          height={ITEM_HEIGHT}
          style={styles.carouselStyle}
          data={DATA}
          onProgressChange={(_, absoluteProgress) => {
            const index = Math.round(absoluteProgress) % DATA.length;
            setCurrentIndex(index < 0 ? DATA.length - 1 : index);
          }}
          autoPlay={autoPlay}
          autoPlayInterval={800}
          scrollAnimationDuration={700}
          customAnimation={(value) => {
            "worklet";
            const translateX = interpolate(
              value,
              [-1, 0, 1],
              [-SEPARATOR_WIDTH, 0, SEPARATOR_WIDTH]
            );
            return {
              transform: [{ translateX }],
            };
          }}
          renderItem={({ item, animationValue }) => (
            <AnimatedCarouselItem item={item} animationValue={animationValue} />
          )}
        />
      </View>

      <View style={styles.controlsRow} accessible accessibilityRole="toolbar">
        <TouchableOpacity
          style={styles.controlBtn}
          onPress={goPrev}
          accessibilityLabel="Previous"
        >
          <Ionicons name="play-skip-back" size={34} color="white" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.controlBtn, styles.playBtn]}
          onPress={togglePlay}
          accessibilityLabel={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? (
            <Ionicons name="pause-circle" size={64} color="white" />
          ) : (
            <Ionicons name="play-circle" size={64} color="white" />
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.controlBtn}
          onPress={goNext}
          accessibilityLabel="Next"
        >
          <Ionicons name="play-skip-forward" size={34} color="white" />
        </TouchableOpacity>
        <TouchableOpacity
          style={{ right: 50, position: "absolute" }}
          onPress={handleAutoPlay}
          accessibilityLabel="loop"
        >
          <Entypo
            name="loop"
            size={34}
            color={autoPlay ? "white" : "#fca7a7ff"}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.title} numberOfLines={1}>
          {DATA[currentIndex]?.title ?? ""}
        </Text>
        <Text style={styles.description} numberOfLines={2}>
          {DATA[currentIndex]?.description ?? ""}
        </Text>
      </View>
    </View>
  );
};

export default AlbumCarouselReanimated;
