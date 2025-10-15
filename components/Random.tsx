import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";

import { push, reset } from "@/redux/slices/random.slice";
import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Random() {
  const dispatch = useAppDispatch();
  const result = useAppSelector((state) => state.random);

  const handlePush = () => {
    const randomInt = Math.floor(Math.random() * 100);
    // gửi dữ liệu từ component và bên slice nhận qua action.payload
    dispatch(push(randomInt));
  };

  const handleReset = () => {
    dispatch(reset());
  };
  return (
    <View style={styles.container}>
      <Text>arrs : [{result.value.toString()}]</Text>
      <Button title="add" onPress={handlePush}></Button>
      <Button title="reset" onPress={handleReset}></Button>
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
