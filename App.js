import { useRef, useState } from "react";
import { View, DrawerLayoutAndroid, StatusBar, StyleSheet } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context"; // ✅ add this
import Footer from "./components/footer";
import Header from "./components/header";
import Button from "./components/button";
import Separator from "./components/separator";
import List from "./screens/list";
import Article from "./screens/article";

const App = () => {
  const [page, setPage] = useState("list");
  const drawer = useRef(null);

  const changePage = (drawer, pageName) => {
    drawer.current.closeDrawer();
    setPage(pageName);
  };

  const navigationView = () => (
    <View style={{ padding: 30, backgroundColor: "#222222", flex: 1 }}>
      <Button text="List" onPress={() => changePage(drawer, "list")} />
      <Separator height={30} />
      <Button text="Article" onPress={() => changePage(drawer, "article")} />
      <Separator height={30} />
      <Button text="Close" onPress={() => drawer.current.closeDrawer()} />
    </View>
  );

  return (
    <SafeAreaProvider>
      <DrawerLayoutAndroid
        ref={drawer}
        drawerWidth={300}
        drawerPosition="left"
        renderNavigationView={navigationView}
      >
        <StatusBar barStyle="light-content" backgroundColor="#AA0002" />
        <View style={styles.container}>
          <Header drawer={drawer} />
          <View style={styles.content}>
            {page === "list" ? (
              <List />
            ) : page === "article" ? (
              <Article />
            ) : null}
          </View>
          <Footer changePage={(pageName) => setPage(pageName)} />
        </View>
      </DrawerLayoutAndroid>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});

export default App;
