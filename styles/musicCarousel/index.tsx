import { Dimensions, StyleSheet } from "react-native";

const { width: SCREEN_W } = Dimensions.get("window");

// Define constants for sizing
const ITEM_WIDTH = SCREEN_W * 0.6;
const ITEM_HEIGHT = ITEM_WIDTH * 1.25;

export const musicCarousel = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "black",
    alignItems: "center",
    justifyContent: "center",
  },
  carouselContainer: {
    width: SCREEN_W,
    height: ITEM_HEIGHT + 20,
    justifyContent: "center",
    alignItems: "center",
  },
  carouselStyle: {
    width: SCREEN_W,
    height: ITEM_HEIGHT,
    justifyContent: "center",
    alignItems: "center",
  },
  cardHolder: {
    width: ITEM_WIDTH,
    height: ITEM_HEIGHT,
    borderRadius: 18,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  albumImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
    borderRadius: 18,
  },
  textContainer: {
    marginTop: 24,
    alignItems: "center",
    paddingHorizontal: 28,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#ffffffff",
    marginBottom: 4,
  },
  description: {
    color: "#ffffffff",

    fontSize: 15,
    textAlign: "center",
  },
  controlsRow: {
    position: "absolute",
    bottom: 50,
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  controlBtn: {
    padding: 8,
  },
  playBtn: {
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  controlEmoji: {
    fontSize: 28,
  },
  playEmoji: {
    color: "#fff",
    fontSize: 32,
    transform: [{ translateX: 2 }],
  },
  backgroundImage: {
    position: "absolute",
    top: 0,
    left: 0,
    width: SCREEN_W,
    height: "100%",
  },
});
