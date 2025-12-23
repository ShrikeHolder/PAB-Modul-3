import React, { useState } from "react";
import {
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
  Modal,
  Button,
} from "react-native";

// Dummy Data
const datas = [
  {
    id: 1,
    title:
      "Telkom Indonesia Gelar Acara Site Visit Implementasi Digital Culture di Telkom University Surabaya",
    image:
      "https://assets.kompasiana.com/items/album/2025/02/16/telkom-univeristy-35-67b2111ac925c43c034d6fe2.jpg?t=o&v=770",
  },
  {
    id: 2,
    title: "Tel-U Surabaya Gelar Sosialisasi Bandung Techno Park",
    image:
      "https://b856188.smushcdn.com/856188/wp-content/uploads/2024/07/Bandung-Techno-Park-BTP-Gelar-Sosialisasi-Program-Inkubasi-Bisnis-Untuk-Tingkatkan-Kemampuan-Startup--1200x600.jpg?lossy=2&strip=0&avif=1",
  },
  {
    id: 3,
    title:
      "Soft Launching dan Pengenalan Laboratorium Motion di Telkom University Surabaya",
    image:
      "https://media.licdn.com/dms/image/v2/D4E22AQEADzuL9eDuNQ/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1722608211782?e=1762992000&v=beta&t=UgSCIrGSZ7_ZI_M1Rx6JRL39GBPON0qFw9Dlx2FERxg",
  },
  {
    id: 4,
    title:
      "Tingkatkan Kualitas Pengelolaan Jurnal Ilmiah: Telkom University Surabaya Gelar Workshop Migrasi Web Jurnal",
    image:
      "https://cdn.pixabay.com/photo/2021/05/29/03/00/beach-6292382_960_720.jpg",
  },
  {
    id: 5,
    title:
      "Menggali Potensi Desa: Telkom University Surabaya Mendukung UMKM di TambakKalisogo",
    image:
      "https://www.harianbangsa.net/uploads/images/image_750x_65eb32eff0589.jpg",
  },
  {
    id: 6,
    title:
      "Telkom University Surabaya Hadirkan Inovasi Pengganti Bantalan Roda Semi Otonom Tank Leopard berbasis Electric Forklift Khusus untuk Penguatan Alutsista TNI",
    image:
      "https://cloud.jpnn.com/photo/jatim/news/normal/2024/02/26/inovasi-pengganti-bantalan-roda-semi-otonom-tank-leopard-ber-axv8.jpg",
  },
  {
    id: 7,
    title: "Sosialisasi PKM 2024 Bersama Tim Pemenangan Tel-U Surabaya",
    image:
      "https://b856188.smushcdn.com/856188/wp-content/uploads/2024/05/8-Tim-Mahasiswa-Tel-U-Raih-Pendanaan-pada-PKM-2024-1200x600.jpg?lossy=2&strip=0&avif=1",
  },
  {
    id: 8,
    title:
      "Transformasi Digital Al-Barra Studio Melalui Pembuatan Website olehInstitut Teknologi Telkom Surabaya",
    image: "https://kanalsatu.com/images/20231103-163023_66.jpg",
  },
  {
    id: 9,
    title:
      "Program Pengabdian Masyarakat Telkom University Surabaya Bantu UMKM Desa Panjunan Go Digital dan Raih Pasar Internasional",
    image:
      "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/09/umkm-go-digital-1200x600.jpg?lossy=2&strip=1&webp=1",
  },
  {
    id: 10,
    title:
      "Workshop Social Media Marketing dari INDIBIZ Memberdayakan Pedagang Lokal",
    image:
      "https://rbasset.s3.ap-southeast-1.amazonaws.com/2024/11/28103916/IMG-20241128-WA0023-1536x888.jpg",
  },
];

const List = () => {
  // State untuk Modal
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  // Render tiap item
  const renderItem = ({ item }) => {
    return (
      <TouchableOpacity
        style={styles.view}
        onPress={() => {
          setSelectedItem(item);
          setModalVisible(true);
        }}
      >
        <View>
          <Image source={{ uri: item.image }} style={styles.image} />
          <Text style={styles.text}>{item.title}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={datas}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
      />

      {/* Modal */}
      <Modal
        animationType="slide"
        transparent={false}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalView}>
          {selectedItem && (
            <>
              <Image
                source={{ uri: selectedItem.image }}
                style={styles.modalImage}
              />
              <Text style={styles.modalTitle}>{selectedItem.title}</Text>
              <Text style={styles.modalContent}>{selectedItem.content}</Text>
            </>
          )}
          <Button title="Tutup" onPress={() => setModalVisible(false)} />
        </View>
      </Modal>
    </View>
  );
};

// Styles
const styles = StyleSheet.create({
  view: {
    padding: 15,
    borderBottomColor: "#dddddd",
    borderBottomWidth: 1,
  },
  image: {
    height: 200,
    width: "100%",
  },
  text: {
    fontSize: 18,
    paddingTop: 10,
  },
  modalView: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  modalImage: {
    height: 200,
    resizeMode: "cover",
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  modalContent: {
    fontSize: 16,
    marginBottom: 20,
  },
});

export default List;
