import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StatusBar,
  Switch,
  Alert,
} from 'react-native';

export default function App() {

  const [tela, setTela] = useState('home');

  const [nome, setNome] = useState('');
  const [cidade, setCidade] = useState('');
  const [estado, setEstado] = useState('');

  const [gps, setGps] = useState(true);
  const [camera, setCamera] = useState(true);
  const [sensor, setSensor] = useState(false);

  const [rotaAtiva, setRotaAtiva] = useState(false);
  const [velocidade, setVelocidade] = useState(0);
  const [distancia, setDistancia] = useState(0);
  const [tempo, setTempo] = useState(0);

  // INICIAR ROTA
  function iniciarRota() {

    if (!gps) {
      Alert.alert(
        'GPS desativado',
        'Ative o GPS para iniciar a rota.'
      );
      return;
    }

    setRotaAtiva(true);

    setVelocidade(42);
    setDistancia(12.8);
    setTempo(24);

    Alert.alert(
      'Rota iniciada',
      'Sua rota foi ativada com sucesso.'
    );
  }

  // ENCERRAR ROTA
  function finalizarRota() {

    setRotaAtiva(false);

    setVelocidade(0);
    setDistancia(0);
    setTempo(0);

    Alert.alert(
      'Rota finalizada',
      'A rota foi encerrada.'
    );
  }

  // HOME
  function Home() {

    return (

      <ScrollView
        contentContainerStyle={styles.screen}
        showsVerticalScrollIndicator={false}
      >

        <Text style={styles.logo}>
          Movee
        </Text>

        <Text style={styles.subtitle}>
          Plataforma inteligente de mobilidade
        </Text>

        {/* HERO */}
        <View style={styles.heroCard}>

          <Text style={styles.heroTitle}>
            Mobilidade Inteligente
          </Text>

          <Text style={styles.heroText}>
            Controle rotas, sensores e localização
            em um só lugar.
          </Text>

          {!rotaAtiva ? (
            <TouchableOpacity
              style={styles.button}
              onPress={iniciarRota}
            >

              <Text style={styles.buttonText}>
                Iniciar rota
              </Text>

            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.stopButton}
              onPress={finalizarRota}
            >

              <Text style={styles.buttonText}>
                Finalizar rota
              </Text>

            </TouchableOpacity>
          )}

        </View>

        {/* STATUS */}
        <View style={styles.card}>

          <Text style={styles.cardTitle}>
            Sistema
          </Text>

          <View style={styles.row}>

            <Text style={styles.rowText}>
              GPS
            </Text>

            <Switch
              value={gps}
              onValueChange={setGps}
              trackColor={{
                false: '#FBCFE8',
                true: '#F472B6',
              }}
            />

          </View>

          <View style={styles.row}>

            <Text style={styles.rowText}>
              Câmera
            </Text>

            <Switch
              value={camera}
              onValueChange={setCamera}
              trackColor={{
                false: '#FBCFE8',
                true: '#F472B6',
              }}
            />

          </View>

          <View style={styles.row}>

            <Text style={styles.rowText}>
              Sensores
            </Text>

            <Switch
              value={sensor}
              onValueChange={setSensor}
              trackColor={{
                false: '#FBCFE8',
                true: '#F472B6',
              }}
            />

          </View>

        </View>

        {/* STATUS DA ROTA */}
        <View style={styles.card}>

          <Text style={styles.cardTitle}>
            Status da rota
          </Text>

          <View style={styles.infoBox}>

            <Text style={styles.infoLabel}>
              Status
            </Text>

            <Text style={styles.infoValue}>
              {rotaAtiva ? 'Em andamento' : 'Parada'}
            </Text>

          </View>

          <View style={styles.infoBox}>

            <Text style={styles.infoLabel}>
              Velocidade
            </Text>

            <Text style={styles.infoValue}>
              {velocidade} km/h
            </Text>

          </View>

          <View style={styles.infoBox}>

            <Text style={styles.infoLabel}>
              Distância
            </Text>

            <Text style={styles.infoValue}>
              {distancia} km
            </Text>

          </View>

          <View style={styles.infoBox}>

            <Text style={styles.infoLabel}>
              Tempo
            </Text>

            <Text style={styles.infoValue}>
              {tempo} min
            </Text>

          </View>

        </View>

        {/* MAPA */}
        <View style={styles.card}>

          <Text style={styles.cardTitle}>
            Localização
          </Text>

          <View style={styles.map}>

            <View style={styles.route}></View>

            <View style={styles.pin}></View>

            <View style={styles.pin2}></View>

            <Text style={styles.mapText}>
              {rotaAtiva
                ? 'Rota em andamento'
                : 'Nenhuma rota ativa'}
            </Text>

          </View>

        </View>

      </ScrollView>
    );
  }

  // CAMERA
  function CameraScreen() {

    return (

      <View style={styles.screen}>

        <Text style={styles.page}>
          Câmera
        </Text>

        <View style={styles.cameraBox}>

          <Text style={styles.cameraText}>
            {camera
              ? 'Pré-visualização da câmera'
              : 'Câmera desativada'}
          </Text>

        </View>

        <TouchableOpacity
          style={[
            styles.button,
            !camera && styles.disabledButton
          ]}
          disabled={!camera}
        >

          <Text style={styles.buttonText}>
            Capturar imagem
          </Text>

        </TouchableOpacity>

      </View>
    );
  }

  // SENSOR
  function SensorScreen() {

    return (

      <View style={styles.screen}>

        <Text style={styles.page}>
          Sensores
        </Text>

        <View style={styles.card}>

          <View style={styles.sensorRow}>

            <Text style={styles.sensorLabel}>
              Acelerômetro
            </Text>

            <Text style={styles.sensorValue}>
              {sensor ? '0.42' : '--'}
            </Text>

          </View>

          <View style={styles.sensorRow}>

            <Text style={styles.sensorLabel}>
              Giroscópio
            </Text>

            <Text style={styles.sensorValue}>
              {sensor ? '1.03' : '--'}
            </Text>

          </View>

          <View style={styles.sensorRow}>

            <Text style={styles.sensorLabel}>
              GPS
            </Text>

            <Text style={styles.sensorValue}>
              {gps ? 'Ativo' : 'Desligado'}
            </Text>

          </View>

        </View>

      </View>
    );
  }

  // PERFIL
  function ProfileScreen() {

    function salvarPerfil() {

      Alert.alert(
        'Perfil salvo',
        `${nome || 'Usuário'} atualizado com sucesso`
      );
    }

    return (

      <ScrollView
        contentContainerStyle={styles.screen}
        showsVerticalScrollIndicator={false}
      >

        <Text style={styles.page}>
          Perfil
        </Text>

        <View style={styles.profileArea}>

          <View style={styles.profileCircle}>

            <View style={styles.head}></View>

            <View style={styles.body}></View>

          </View>

          <Text style={styles.profileName}>
            {nome || 'Usuário'}
          </Text>

          <Text style={styles.cityText}>
            {cidade && estado
              ? `${cidade} - ${estado}`
              : 'Localização não definida'}
          </Text>

        </View>

        {/* FORM */}
        <View style={styles.card}>

          <Text style={styles.label}>
            Nome
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Digite seu nome"
            placeholderTextColor="#9CA3AF"
            value={nome}
            onChangeText={setNome}
          />

          <Text style={styles.label}>
            Cidade
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Digite sua cidade"
            placeholderTextColor="#9CA3AF"
            value={cidade}
            onChangeText={setCidade}
          />

          <Text style={styles.label}>
            Estado
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Digite seu estado"
            placeholderTextColor="#9CA3AF"
            value={estado}
            onChangeText={setEstado}
          />

          <TouchableOpacity
            style={styles.button}
            onPress={salvarPerfil}
          >

            <Text style={styles.buttonText}>
              Salvar
            </Text>

          </TouchableOpacity>

        </View>

      </ScrollView>
    );
  }

  return (

    <View style={styles.container}>

      <StatusBar
        backgroundColor="#FFF7FB"
        barStyle="dark-content"
      />

      {tela === 'home' && <Home />}
      {tela === 'camera' && <CameraScreen />}
      {tela === 'sensor' && <SensorScreen />}
      {tela === 'perfil' && <ProfileScreen />}

      {/* MENU */}
      <View style={styles.menu}>

        <TouchableOpacity onPress={() => setTela('home')}>
          <Text style={styles.menuText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setTela('camera')}>
          <Text style={styles.menuText}>Câmera</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setTela('sensor')}>
          <Text style={styles.menuText}>Sensor</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setTela('perfil')}>
          <Text style={styles.menuText}>Perfil</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFF7FB',
  },

  screen: {
    padding: 24,
    paddingTop: 60,
    paddingBottom: 120,
    flexGrow: 1,
  },

  logo: {
    fontSize: 42,
    color: '#EC4899',
    fontWeight: '700',
  },

  subtitle: {
    color: '#9CA3AF',
    marginBottom: 30,
    fontSize: 15,
  },

  heroCard: {
    backgroundColor: '#FCE7F3',
    borderRadius: 30,
    padding: 28,
    marginBottom: 24,
  },

  heroTitle: {
    fontSize: 28,
    color: '#EC4899',
    fontWeight: '700',
    marginBottom: 12,
  },

  heroText: {
    color: '#6B7280',
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 24,
  },

  button: {
    backgroundColor: '#F472B6',
    height: 58,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  stopButton: {
    backgroundColor: '#DB2777',
    height: 58,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  disabledButton: {
    opacity: 0.5,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: 22,
    marginBottom: 24,
    elevation: 2,
  },

  cardTitle: {
    color: '#EC4899',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 18,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  rowText: {
    color: '#4B5563',
    fontSize: 15,
  },

  infoBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    backgroundColor: '#FFF1F7',
    padding: 14,
    borderRadius: 16,
  },

  infoLabel: {
    color: '#6B7280',
    fontSize: 15,
  },

  infoValue: {
    color: '#EC4899',
    fontWeight: '700',
    fontSize: 15,
  },

  map: {
    height: 180,
    backgroundColor: '#FFF1F7',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },

  route: {
    width: 180,
    height: 6,
    backgroundColor: '#EC4899',
    borderRadius: 10,
    transform: [{ rotate: '20deg' }],
  },

  pin: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#DB2777',
    position: 'absolute',
    top: 40,
    left: 70,
  },

  pin2: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#DB2777',
    position: 'absolute',
    bottom: 40,
    right: 70,
  },

  mapText: {
    marginTop: 30,
    color: '#9D174D',
    fontWeight: '600',
  },

  page: {
    fontSize: 34,
    color: '#EC4899',
    fontWeight: '700',
    marginBottom: 28,
  },

  cameraBox: {
    height: 320,
    backgroundColor: '#FFF1F7',
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },

  cameraText: {
    color: '#9D174D',
    fontSize: 16,
  },

  sensorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },

  sensorLabel: {
    color: '#6B7280',
    fontSize: 15,
  },

  sensorValue: {
    color: '#EC4899',
    fontSize: 15,
    fontWeight: '700',
  },

  profileArea: {
    alignItems: 'center',
    marginBottom: 30,
  },

  profileCircle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#FCE7F3',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },

  head: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#EC4899',
    marginBottom: 6,
  },

  body: {
    width: 42,
    height: 22,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: '#EC4899',
  },

  profileName: {
    fontSize: 22,
    color: '#374151',
    fontWeight: '600',
  },

  cityText: {
    marginTop: 6,
    color: '#9CA3AF',
  },

  label: {
    color: '#EC4899',
    fontSize: 14,
    marginBottom: 8,
    marginLeft: 4,
  },

  input: {
    backgroundColor: '#FFF1F7',
    borderRadius: 18,
    height: 58,
    paddingHorizontal: 18,
    fontSize: 15,
    color: '#374151',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#FBCFE8',
  },

  menu: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 85,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    elevation: 10,
  },

  menuText: {
    color: '#EC4899',
    fontSize: 14,
    fontWeight: '600',
  },

});