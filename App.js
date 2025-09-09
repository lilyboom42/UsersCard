import React from "react";
import { SafeAreaView, ScrollView, View, Text, StyleSheet, Alert } from "react-native";
import UserCard from "./UserCard";

// Composant principal de l'application
export default function App() {
  const users = [
    {
      id: 1,
      name: "John Doe",
      job: "Développeur React Native",
      rating: "⭐⭐⭐⭐⭐",
      email: "john@example.com",
      phone: "+33 6 12 34 56 78",
      avatar: "https://randomuser.me/api/portraits/men/1.jpg",
    },
    {
      id: 2,
      name: "Sarah Connor",
      job: "Designer UX/UI",
      rating: "⭐⭐⭐⭐⭐",
      email: "sarah@example.com",
      phone: "+33 6 87 65 43 21",
      avatar: "https://randomuser.me/api/portraits/women/2.jpg",
    },
    {
      id: 3,
      name: "Mike Johnson",
      job: "Chef de projet",
      rating: "⭐⭐⭐⭐",
      email: "mike@example.com",
      phone: "+33 6 11 22 33 44",
      avatar: "https://randomuser.me/api/portraits/men/3.jpg",
    },
    {
      id: 4,
      name: "Emma Watson",
      job: "Développeuse Backend",
      rating: "⭐⭐⭐⭐⭐",
      email: "emma@example.com",
      phone: "+33 6 55 66 77 88",
      avatar: "https://randomuser.me/api/portraits/women/4.jpg",
    },
  ];

  const handleContact = (user) => {
    Alert.alert("Contact", `Vous allez contacter ${user.name}`);
  };

  // Affichage principal avec une liste de cartes utilisateur
  return (
<SafeAreaView style={{ flex: 1, backgroundColor: "#F2F4F7", paddingTop: 32 }}>
        <ScrollView contentContainerStyle={{ paddingTop: 16, paddingBottom: 32 }}>

        <Text style={styles.title}>Gestion d'équipe</Text>

        <Text style={styles.sectionTitle}>Profils détaillés</Text>
        {users.slice(0, 2).map((u) => (
          <UserCard key={u.id} user={u} variant="detailed" onContactPress={handleContact} />
        ))}

        <Text style={styles.sectionTitle}>Autres membres</Text>
        <View style={styles.compactList}>
          {users.slice(2).map((u) => (
            <UserCard key={u.id} user={u} variant="compact" onContactPress={handleContact} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F2F4F7",
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingTop: 40,
    paddingBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 12,
    marginBottom: 4,
    marginHorizontal: 16,
  },
  compactList: {
    marginTop: 8,
  },
});
