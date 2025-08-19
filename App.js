import React, { Component } from 'react';
import { View, Text, Image, TouchableOpacity, TextInput, StyleSheet } from 'react-native';

class Inputs extends Component {
  state = {
    email: '',
    password: ''
  };

  handleEmail = (text) => {
    this.setState({ email: text });
  };

  handlePassword = (text) => {
    this.setState({ password: text });
  };

  login = (email, pass) => {
    alert('email: ' + email + ' password: ' + pass);
  };

  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>VU Sports Society</Text>

        <Image 
          style={{ width: 100, height: 100 }}
          source={{ uri: "https://1drv.ms/i/c/86a16https://1drv.ms/i/c/8https://www.flaticon.com/free-icon/group_4155624?term=society+sports&page=1&position=9&origin=search&related_id=41556246a1651e4749a5d7/EWi8TfcrNBhJvV3Oz5GSlQoBgCuzu7SIu5T5Yg-K1w68OQ?e=rPr0KH51e4749a5d7/EWi8TfcrNBhJvV3Oz5GSlQoBgCuzu7SIu5T5Yg-K1w68OQ?e=TtCKM5" }}
          style={styles.logo} />
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="blue"
          autoCapitalize="none"
          onChangeText={this.handleEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry={true}
          placeholderTextColor=""
          autoCapitalize="none"
          onChangeText={this.handlePassword}
        />

        <TouchableOpacity
          style={styles.submitButton}
          onPress={() => this.login(this.state.email, this.state.password)}
        >
          <Text style={styles.submitButtonText}>Login</Text>
        </TouchableOpacity>
      </View>
    );
  }
}

export default Inputs;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 23,
    backgroundColor: '#ffffffff'
  },
  title: {
    fontSize: 22,
    marginBottom: 100,
    fontWeight: "bold",
  },
   logo: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
  },
  input: {
    width: '80%',
    margin: 15,
    height: 40,
    borderColor: 'blue',
    borderWidth: 1,
    paddingLeft: 10,
  },
  submitButton: {
    backgroundColor: 'blue',
    padding: 10,
    margin: 15,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    width: '80%',
    borderRadius: 5
  },
  submitButtonText: {
    color: 'white',
    fontWeight: 'bold'
  }
});
