import { toDoList } from "@/styles/toDoList";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useMemo, useRef, useState } from "react";
import { Animated, Easing, Pressable, View } from "react-native";

const DURATION = 400;

type ModernTaskItemProps = {
  task?: string;
  time?: string;
  icon?: string;
  accentColor?: string;
  onToggle?: (checked: boolean) => void;
};

const ModernTaskItem = ({
  task = "Run daily",
  time = "07:30 - 08:30",
  icon = "account-group-outline",
  accentColor = "#5D5FEF",
  onToggle,
}: ModernTaskItemProps) => {
  const styles = toDoList;

  const [checked, setChecked] = useState(false);

  // Animation refs
  const pressScale = useRef(new Animated.Value(0)).current;
  const checkProgress = useRef(new Animated.Value(0)).current;
  const confettiProgress = useRef(new Animated.Value(0)).current;

  /** ================== ANIMATION DERIVATIONS ================== */

  const cardScale = pressScale.interpolate({
    inputRange: [0, 0.2, 1],
    outputRange: [1, 1.06, 1],
  });

  const titleColor = checkProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [accentColor, "#ffffffff"],
  });
  const cardBg = checkProgress.interpolate({
    inputRange: [0, 1],
    outputRange: ["#ffff", accentColor],
  });
  const strikeScaleX = checkProgress.interpolate({
    inputRange: [0.4, 1],
    outputRange: [0, 1],
    extrapolate: "clamp",
  });
  const tickFirst = checkProgress.interpolate({
    inputRange: [0.25, 0.6],
    outputRange: [0, 1],
    extrapolate: "clamp",
  });
  const tickSecond = checkProgress.interpolate({
    inputRange: [0.5, 1],
    outputRange: [0, 1],
    extrapolate: "clamp",
  });

  /** ================== CONFETTI CONFIG ================== */
  const confetti = useMemo(() => {
    const colors = ["#FFC700", "#FF0000", "#2E3191", "#41EAD4", accentColor];
    const pieces = 12;
    return Array.from({ length: pieces }).map((_, i) => {
      const angle = (-75 + (i * 150) / (pieces - 1)) * (Math.PI / 180);
      const distance = 20 + (i % 3) * 6;
      return { angle, distance, color: colors[i % colors.length], key: i };
    });
  }, [accentColor]);

  /** ================== HANDLER ================== */
  const handleToggle = () => {
    const nextChecked = !checked;
    setChecked(nextChecked);

    pressScale.setValue(0);
    Animated.timing(pressScale, {
      toValue: 1,
      duration: DURATION,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();

    if (nextChecked) {
      Animated.parallel([
        Animated.timing(checkProgress, {
          toValue: 1,
          duration: DURATION,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.sequence([
          Animated.timing(confettiProgress, {
            toValue: 1,
            duration: 120,
            useNativeDriver: true,
          }),
          Animated.timing(confettiProgress, {
            toValue: 0,
            duration: 420,
            easing: Easing.in(Easing.quad),
            useNativeDriver: true,
          }),
        ]),
      ]).start();
    } else {
      Animated.timing(checkProgress, {
        toValue: 0,
        duration: DURATION,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }).start();
    }

    onToggle?.(nextChecked);
  };

  /** ================== UI ================== */
  return (
    <Animated.View
      style={[
        styles.card,
        {
          backgroundColor: cardBg,
          transform: [{ scale: cardScale }],
          shadowColor: accentColor,
        },
      ]}
    >
      <Pressable style={styles.row} onPress={handleToggle}>
        {/* Left Icon */}
        <View style={styles.iconWrap}>
          <MaterialCommunityIcons
            name={icon as any}
            size={26}
            color={checked ? accentColor : "#BCC4D0"}
          />
        </View>

        {/* Task Text + Strike */}
        <View style={styles.middle}>
          <Animated.Text style={[styles.taskText, { color: titleColor }]}>
            {task}
          </Animated.Text>
          <View style={styles.strikeWrap} pointerEvents="none">
            <Animated.View
              style={[
                styles.strike,
                {
                  backgroundColor: "#ffff",
                  transform: [{ scaleX: strikeScaleX }],
                },
              ]}
            />
          </View>
          <Animated.Text style={[styles.time, { color: titleColor }]}>
            {time}
          </Animated.Text>
        </View>

        {/* Checkbox + Confetti */}
        <View style={[styles.checkbox, { borderColor: accentColor }]}>
          <View style={styles.tickWrap} pointerEvents="none">
            <Animated.View
              style={[
                styles.tick,
                styles.tickFirst,
                {
                  backgroundColor: accentColor,
                  transform: [{ rotate: "45deg" }, { scaleX: tickFirst }],
                },
              ]}
            />
            <Animated.View
              style={[
                styles.tick,
                styles.tickSecond,

                {
                  backgroundColor: accentColor,
                  transform: [{ rotate: "-45deg" }, { scaleX: tickSecond }],
                },
              ]}
            />
          </View>

          {confetti.map((p) => {
            const tx = confettiProgress.interpolate({
              inputRange: [0, 1],
              outputRange: [0, Math.cos(p.angle) * p.distance],
            });
            const ty = confettiProgress.interpolate({
              inputRange: [0, 1],
              outputRange: [0, Math.sin(p.angle) * p.distance],
            });
            const op = confettiProgress.interpolate({
              inputRange: [0, 0.2, 1],
              outputRange: [0, 1, 0],
            });

            return (
              <Animated.View
                key={p.key}
                style={[
                  styles.confetti,
                  {
                    backgroundColor: p.color,
                    opacity: op,
                    transform: [{ translateX: tx }, { translateY: ty }],
                  },
                ]}
              />
            );
          })}
        </View>
      </Pressable>
    </Animated.View>
  );
};

export default ModernTaskItem;
