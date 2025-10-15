import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
import { decrease, increase } from "@/redux/slices/counter.slice";
import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Couter() {
  const dispatch = useAppDispatch();
  // lấy dữ liệu từ stores
  const result = useAppSelector(
    (state) => state.couter
    // state chính là đối tượng được khai báo bên store/index.ts
  );

  const handleIncrease = () => {
    // bắn dispatch từ cpn vào store
    dispatch(increase());
  };

  const handleDecrease = () => {
    dispatch(decrease());
  };
  return (
    <View style={styles.container}>
      <Text>counter :{result.value}</Text>
      <Button title="up" onPress={handleIncrease}></Button>
      <Button title="down" onPress={handleDecrease}></Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
