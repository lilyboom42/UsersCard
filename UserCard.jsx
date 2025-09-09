import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

// Composant UserCard avec variantes "detailed" et "compact"
export default function UserCard({ user, variant = "detailed", onContactPress }) {
  if (variant === "compact") {
    // Variante compacte
    return (
      <View style={styles.cardCompact}>
        <Image source={{ uri: user.avatar }} style={styles.avatarSmall} />
        <View style={styles.userInfoCompact}>
          <Text style={styles.nameCompact} numberOfLines={1}>{user.name}</Text>
          <Text style={styles.jobCompact} numberOfLines={1}>{user.job}</Text>
        </View>
        <TouchableOpacity
          style={styles.buttonSmall}
          onPress={() => onContactPress?.(user)}
          accessibilityLabel={`Contacter ${user.name}`}
        >
          <Text style={styles.buttonSmallIcon}>💬</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Variante détaillée
  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <Image source={{ uri: user.avatar }} style={styles.avatar} />
        <View style={styles.userInfo}>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.job}>{user.job}</Text>
          <Text style={styles.rating}>{user.rating}</Text>
        </View>
      </View>

      {/* Contact */}
      <View style={styles.contact}>
        <Text style={styles.contactItem}>Email: {user.email}</Text>
        <Text style={styles.contactItem}>Téléphone: {user.phone}</Text>
      </View>

      {/* Bouton contact*/}
      <TouchableOpacity
        style={styles.contactButton}
        onPress={() => onContactPress?.(user)}
        accessibilityLabel={`Contacter ${user.name}`}
      >
        <Text style={styles.contactButtonText}>Contacter</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  /* Carte détaillée */
  card: {
    backgroundColor: "white",
    padding: 20,
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 16,
    flexShrink: 0, 
  },
  userInfo: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  job: {
    fontSize: 14,
    color: "gray",
    marginBottom: 4,
  },
  rating: {
    fontSize: 14,
    color: "#FFD700",
  },
  contact: {
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingTop: 12,
    marginBottom: 12,
  },
  contactItem: {
    fontSize: 14,
    color: "#333",
    marginBottom: 4,
  },
  contactButton: {
    backgroundColor: "#007BFF",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  contactButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },

  /* Carte compacte */
  cardCompact: {
    backgroundColor: "white",
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    marginHorizontal: 16,
    marginBottom: 10,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  avatarSmall: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
    flexShrink: 0,
  },
  userInfoCompact: {
    flex: 1,
    minWidth: 0,
  },
  nameCompact: {
    fontSize: 16,
    fontWeight: "bold",
  },
  jobCompact: {
    fontSize: 13,
    color: "gray",
    marginTop: 2,
  },
  buttonSmall: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#007BFF",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
    flexShrink: 0,
  },
  buttonSmallIcon: {
    color: "white",
    fontSize: 18,
    lineHeight: 18,
  },
});
