import AsyncStorage from "@react-native-async-storage/async-storage";
import Slider from "@react-native-community/slider";
import { Picker } from "@react-native-picker/picker";
import { Component } from "react";
import { View, StyleSheet, Text, TextInput, FlatList, Image } from "react-native";
import api from './src/services/api';


class App extends Component {

  constructor(props) {
    super(props);
    this.state = {
      nome: '',
      sliderForca: 0,
      sliderAgilidade: 0,
      sliderInteligencia: 0,
      imagem: require('./assets/arqueiro.jpg'),
      imagens: [
        { key: 'Arqueiro', source: require('./assets/arqueiro.jpg') },
        { key: 'Gatuno', source: require('./assets/gatuno.jpg') },
        { key: 'Mago', source: require('./assets/mago.jpg') },
        { key: 'Cavaleiro', source: require('./assets/cavaleiro.jpg') }
      ],
      classe: 'Arqueiro',
      classes: [
        { nome: 'Arqueiro' },
        { nome: 'Gatuno' },
        { nome: 'Mago' },
        { nome: 'Cavaleiro' }
      ],
      habilidades: []
    }
  }

  async componentDidMount() {
    try {
      const valores = await AsyncStorage.multiGet([
        'nome',
        'classe',
        'sliderForca',
        'sliderAgilidade',
        'sliderInteligencia'
      ]);

      this.setState({
        nome: valores[0][1] || '',
        classe: valores[1][1] || 'Arqueiro',
        sliderForca: Number(valores[2][1]) || 0,
        sliderAgilidade: Number(valores[3][1]) || 0,
        sliderInteligencia: Number(valores[4][1]) || 0,
      });

      const response = await api.get('/habilidades');
      this.setState({ habilidades: response.data });

    } catch (error) {
      console.error("Erro ao carregar:", error);
    }
  }

  async componentDidUpdate(_, prevState) {
    if (
      prevState.nome !== this.state.nome ||
      prevState.classe !== this.state.classe ||
      prevState.sliderForca !== this.state.sliderForca ||
      prevState.sliderAgilidade !== this.state.sliderAgilidade ||
      prevState.sliderInteligencia !== this.state.sliderInteligencia
    ) {
      try {
        await AsyncStorage.multiSet([
          ['nome', this.state.nome],
          ['classe', this.state.classe],
          ['sliderForca', String(this.state.sliderForca)],
          ['sliderAgilidade', String(this.state.sliderAgilidade)],
          ['sliderInteligencia', String(this.state.sliderInteligencia)]
        ]);
      } catch (e) {
        console.error("Erro ao salvar:", e);
      }
    }
  }

  render() {

    let classesItem = this.state.classes.map((v, k) => {
      return <Picker.Item key={v.key} value={v.nome} label={v.nome} />
    });

    let imagemExibida = this.state.imagens.find(img => img.key === this.state.classe);

    if (!imagemExibida) {
      imagemExibida = this.state.imagens[0];
    }

    return (
      <FlatList
        data={this.state.habilidades.filter(h => h.classe === this.state.classe)}
        showsVerticalScrollIndicator={true}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 50 }}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.cardHabilidade}>
            <Text style={styles.nomeHabilidade}>{item.nome}: </Text>
            <Text style={styles.descricaoHabilidade}>{item.descricao}</Text>
          </View>
        )}

        ListHeaderComponent={
          <View style={styles.container}>
            <View style={styles.tituloArea}>
              <Text style={styles.titulo}>Ficha do Herói</Text>
            </View>

            <View style={styles.secoes}>
              <Text style={styles.subtitulo}>Nome do personagem</Text>
              <TextInput style={styles.inputArea}
                placeholder="Digite o nome do personagem"
                value={this.state.nome}
                onChangeText={(valor) => this.setState({ nome: valor })}
              />
            </View>

            <View style={styles.secoes}>
              <Text style={styles.subtitulo}>Selecione a classe</Text>
              <View style={styles.pickerArea}>
                <Picker selectedValue={this.state.classe}
                  onValueChange={(itemValue) => this.setState({ classe: itemValue })}>
                  {classesItem}
                </Picker>
              </View>

              <Image
                source={imagemExibida.source}
                style={styles.imagem}
              />

              {this.state.nome.trim().length > 0 && (
                <Text style={[styles.subtitulo, { marginBottom: 20}]}>
                  {this.state.nome}, o(a) {this.state.classe}(a)
                </Text>
              )}

            </View>

            <View style={styles.secoes}>
              <Text style={styles.subtitulo}>Distribua os pontos</Text>
              <Text>Força: {this.state.sliderForca}</Text>
              <Slider
                minimumValue={0}
                maximumValue={100}
                maximumTrackTintColor="#2C3947"
                minimumTrackTintColor="#C2A56D"
                value={this.state.sliderForca}
                onValueChange={(valorSelecionado) => this.setState({ sliderForca: valorSelecionado })}
                step={1}
                style={styles.slide}
                thumbTintColor="#C2A56D" />
              <Text>Agilidade: {this.state.sliderAgilidade}</Text>
              <Slider
                minimumValue={0}
                maximumValue={100}
                maximumTrackTintColor="#2C3947"
                minimumTrackTintColor="#C2A56D"
                value={this.state.sliderAgilidade}
                onValueChange={(valorSelecionado) => this.setState({ sliderAgilidade: valorSelecionado })}
                step={1}
                style={styles.slide}
                thumbTintColor="#C2A56D" />
              <Text>Inteligência: {this.state.sliderInteligencia}</Text>
              <Slider
                minimumValue={0}
                maximumValue={100}
                maximumTrackTintColor="#2C3947"
                minimumTrackTintColor="#C2A56D"
                value={this.state.sliderInteligencia}
                onValueChange={(valorSelecionado) => this.setState({ sliderInteligencia: valorSelecionado })}
                step={1}
                style={styles.slide}
                thumbTintColor="#C2A56D" />
            </View>

            <Text style={[styles.subtitulo, { marginBottom: 20 }]}>
              Habilidades de {this.state.classe}
            </Text>

          </View>
        }
      />
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 20,
    justifyContent: 'center',
    backgroundColor: '#eeeeee',
    gap: 20
  },
  tituloArea: {
    backgroundColor: '#2C3947',
    width: '100%',
    height: 50,
    justifyContent: 'center'
  },
  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#C2A56D'
  },
  subtitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#2C3947'
  },
  secoes: {
    paddingHorizontal: 40
  },
  inputArea: {
    borderWidth: 2,
    borderColor: '#C2A56D',
    borderRadius: 5,
    padding: 10,
    marginVertical: 10,
    backgroundColor: '#fff',
  },
  pickerArea: {
    borderWidth: 2,
    borderColor: '#C2A56D',
    borderRadius: 5,
    padding: 10,
    marginVertical: 10,
    height: 45,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  imagem: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginVertical: 20
  },
  listaArea: {
    flex: 1,
    paddingHorizontal: 20,
    marginBottom: 20
  },
  cardHabilidade: {
    backgroundColor: '#eeeeee',
    borderRadius: 5,
    paddingHorizontal: 20,
  },
  nomeHabilidade: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3947',
  },
  descricaoHabilidade: {
    flexShrink: 1,
    marginBottom: 10
  }
});

export default App;
