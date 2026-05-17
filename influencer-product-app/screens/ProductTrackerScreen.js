import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { connect } from "react-redux";

import {
  addProduct,
  deleteProduct,
  toggleStatus,
} from "../redux/actions";

const ProductTrackerScreen = ({
  products,
  addProduct,
  deleteProduct,
  toggleStatus,
}) => {

  // Local component state for text inputs only
  const [productName, setProductName] = useState("");
  const [influencerName, setInfluencerName] = useState("");

  // Add product function
  const handleAddProduct = () => {

    if (
      productName.trim() === "" ||
      influencerName.trim() === ""
    ) {
      return;
    }

    const newProduct = {
      id: Date.now().toString(),
      productName: productName,
      influencer: influencerName,
      completed: false,
    };

    // Dispatch Redux action
    addProduct(newProduct);

    // Clear inputs
    setProductName("");
    setInfluencerName("");
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Influencer Product Tracker
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Product Name"
        value={productName}
        onChangeText={setProductName}
      />

      <TextInput
        style={styles.input}
        placeholder="Influencer Name"
        value={influencerName}
        onChangeText={setInfluencerName}
      />

      <Button
        title="Add Product"
        onPress={handleAddProduct}
      />

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}

        renderItem={({ item }) => (

          <TouchableOpacity
            onPress={() => toggleStatus(item.id)}
            onLongPress={() => deleteProduct(item.id)}
          >

            <View style={styles.card}>

              <Text
                style={[
                  styles.productText,
                  item.completed && styles.completed,
                ]}
              >
                Product: {item.productName}
              </Text>

              <Text
                style={[
                  styles.influencerText,
                  item.completed && styles.completed,
                ]}
              >
                Influencer: {item.influencer}
              </Text>

              <Text style={styles.status}>
                Status: {item.completed ? "Completed" : "Pending"}
              </Text>

            </View>

          </TouchableOpacity>
        )}
      />

    </View>
  );
};

// mapStateToProps
// Selects the Redux state needed by this component
const mapStateToProps = (state) => ({
  products: state.products,
});

// mapDispatchToProps
// Binds action creators to dispatch automatically
const mapDispatchToProps = {
  addProduct,
  deleteProduct,
  toggleStatus,
};

// connect() connects Redux store to the component
export default connect(
  mapStateToProps,
  mapDispatchToProps
)(ProductTrackerScreen);

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
    backgroundColor: "#fff",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    marginBottom: 12,
    borderRadius: 8,
  },

  card: {
    backgroundColor: "#f2f2f2",
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },

  productText: {
    fontSize: 20,
    fontWeight: "bold",
  },

  influencerText: {
    fontSize: 18,
    marginTop: 5,
  },

  status: {
    marginTop: 10,
    fontSize: 16,
    color: "#666",
  },

  completed: {
    textDecorationLine: "line-through",
    color: "gray",
  },
});