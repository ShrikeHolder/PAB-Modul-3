import { View, TouchableOpacity, Image, StyleSheet } from "react-native";

const Footer = ({ changePage }) => {
  return (
    <View style={styles.footer}>
      <View style={styles.iconsView}>
        <TouchableOpacity onPress={() => changePage("article")}>
          <Image
            source={require("../assets/facebook.png")}
            style={styles.icons}
          />
        </TouchableOpacity>
        <Image source={require("../assets/youtube.png")} style={styles.icons} />
        <TouchableOpacity onPress={() => changePage("list")}>
          <Image
            source={require("../assets/twitter.png")}
            style={styles.icons}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    backgroundColor: "#AA0002",
    flexDirection: "row",
    justifyContent: "center",
    padding: 15,
    position: "fixed",
  },
  iconsView: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  icons: {
    width: 36,
    height: 16,
    resizeMode: "contain",
    marginHorizontal: 5,
  },
});

export default Footer;
