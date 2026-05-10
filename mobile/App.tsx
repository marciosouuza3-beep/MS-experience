import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  FlatList, 
  TouchableOpacity, 
  ActivityIndicator, 
  SafeAreaView, 
  StatusBar 
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// No Mobile, as cores vêm do Backend para garantir zero conflito
const API_URL = 'https://ais-dev-db4b3ks5sjxpjgpbsa6qod-136326703908.us-west2.run.app/api';

export default function App() {
  const [theme, setTheme] = useState(null);
  const [orcamentos, setOrcamentos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    fetchThemeAndData();
    const timer = setTimeout(() => setShowSplash(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const fetchThemeAndData = async () => {
    try {
      const themeRes = await fetch(`${API_URL}/system/theme`);
      const themeData = await themeRes.json();
      
      const orcamentosRes = await fetch(`${API_URL}/orcamentos`);
      const orcamentosData = await orcamentosRes.json();
      
      setTheme(themeRes || themeData); // Fallback theme if response is direct
      setOrcamentos(orcamentosData.filter(o => o.status === 'pendente'));
    } catch (error) {
      console.error('Erro ao sincronizar com o Backend:', error);
    } finally {
      setLoading(false);
    }
  };

  if (showSplash) {
    return (
      <View style={styles.splash}>
        <LinearGradient
          colors={['#0b0e14', '#161b22', '#0b0e14']}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.splashContent}>
          <View style={styles.splashIconContainer}>
            <Feather name="truck" size={60} color="#00c6ff" />
            <View style={styles.splashBeam} />
          </View>
          <Text style={styles.splashBrand}>Ms <Text style={{ color: '#0072ff' }}>EXPERIENCE</Text></Text>
          <Text style={styles.splashTagline}>RIGGING & PRECISION SYSTEMS</Text>
          <View style={styles.progressContainer}>
            <View style={styles.progressBar} />
          </View>
        </View>
      </View>
    );
  }

  if (loading || !theme) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#0072ff" />
      </View>
    );
  }

  const { colors } = theme;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="light-content" />
      
      {/* Header Mobile */}
      <LinearGradient
        colors={['#161b22', colors.background]}
        style={styles.headerContainer}
      >
        <View style={styles.header}>
          <View>
            <Text style={[styles.brand, { color: colors.primary }]}>Ms EXPERIENCE</Text>
            <Text style={styles.subtitle}>Operacional Técnico</Text>
          </View>
          <TouchableOpacity style={[styles.profileBtn, { backgroundColor: colors.background, borderColor: '#30363d', borderWidth: 1 }]}>
            <Feather name="user" size={20} color={colors.secondary} />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Lista de Orçamentos Pendentes */}
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Pendentes de Aprovação</Text>
        
        <FlatList
          data={orcamentos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity activeOpacity={0.8} style={styles.cardContainer}>
              <LinearGradient
                colors={[colors.surface, '#1c2128']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.cardGradient}
              >
                <View style={styles.cardInfo}>
                  <Text style={styles.cardTitle}>{item.projeto}</Text>
                  <Text style={styles.cardSubtitle}>{item.cliente}</Text>
                  <Text style={[styles.cardPrice, { color: colors.secondary }]}>
                    R$ {item.valor.toLocaleString('pt-BR')}
                  </Text>
                </View>
                <View style={styles.cardActions}>
                  <TouchableOpacity style={[styles.actionBtn, { backgroundColor: colors.success || '#34d399' }]}>
                    <Feather name="check" size={20} color="#fff" />
                  </TouchableOpacity>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <Text style={styles.emptyText}>Nenhum orçamento pendente no momento.</Text>
          }
        />
      </View>

      {/* Bottom Action (Mobile-First) */}
      <TouchableOpacity style={[styles.fab, { backgroundColor: colors.primary }]}>
        <Feather name="plus" size={24} color="#fff" />
        <Text style={styles.fabText}>Novo Orçamento</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center',
    backgroundColor: '#0b0e14'
  },
  headerContainer: {
    borderBottomWidth: 1,
    borderBottomColor: '#30363d',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  brand: {
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: -1,
  },
  subtitle: {
    color: '#8b949e',
    fontSize: 12,
  },
  profileBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  list: {
    paddingBottom: 100,
  },
  cardContainer: {
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#30363d',
  },
  cardGradient: {
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardInfo: {
    flex: 1,
  },
  cardTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  cardSubtitle: {
    color: '#8b949e',
    fontSize: 14,
    marginBottom: 8,
  },
  cardPrice: {
    fontSize: 16,
    fontWeight: '700',
  },
  cardActions: {
    marginLeft: 12,
  },
  actionBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  fabText: {
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 8,
  },
  emptyText: {
    color: '#8b949e',
    textAlign: 'center',
    marginTop: 40,
  },
  splash: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0b0e14',
  },
  splashContent: {
    alignItems: 'center',
  },
  splashIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(0, 198, 255, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(0, 198, 255, 0.1)',
  },
  splashBrand: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -1,
  },
  splashTagline: {
    color: '#8b949e',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    marginTop: 8,
  },
  splashBeam: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 4,
    height: 30,
    backgroundColor: '#0072ff',
    borderRadius: 2,
    transform: [{ rotate: '45deg' }],
  },
  progressContainer: {
    width: 100,
    height: 2,
    backgroundColor: 'rgba(255,255,255,0.05)',
    marginTop: 32,
    borderRadius: 1,
    overflow: 'hidden',
  },
  progressBar: {
    width: '40%',
    height: '100%',
    backgroundColor: '#00c6ff',
  }
});
