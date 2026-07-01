import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { mataKuliah } from '../data/jadwal';
import { colors, spacing, radii, typography } from '../data/tokens';

const accentColors = [
  colors.emberOrange,
  colors.verdantGreen,
  colors.skyBlue,
  colors.plum,
  colors.signalRedOrange,
];

export default function RingkasanScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.judul}>Jadwal Kuliah</Text>
        <Text style={styles.subjudul}>Mata Kuliah Semester Ini</Text>
      </View>
      {mataKuliah.map((mk, index) => {
        const accent = accentColors[index % accentColors.length];
        return (
          <View key={mk.id} style={styles.card}>
            <View style={styles.cardTop}>
              <View style={[styles.kodeBadge, { backgroundColor: accent + '14' }]}>
                <Text style={[styles.kodeText, { color: accent }]}>{mk.kode}</Text>
              </View>
              <View style={[styles.sksBadge, { backgroundColor: accent }]}>
                <Text style={styles.sksText}>{mk.sks} SKS</Text>
              </View>
            </View>
            <Text style={styles.namaMatkul}>{mk.nama}</Text>
            <View style={styles.dosenRow}>
              <Text style={styles.dosenLabel}>Dosen Pengampu</Text>
              <Text style={styles.dosenNama}>{mk.dosen}</Text>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.fog,
    paddingHorizontal: 24,
  },
  header: {
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 24,
  },
  judul: {
    fontSize: typography.sizes.heading,
    fontWeight: typography.weights.bold,
    color: colors.graphite,
    lineHeight: typography.sizes.heading * typography.lineHeights.tight,
  },
  subjudul: {
    fontSize: typography.sizes.subheading,
    fontWeight: typography.weights.medium,
    color: colors.emberOrange,
    lineHeight: typography.sizes.subheading * typography.lineHeights.relaxed,
    marginTop: 4,
  },
  card: {
    backgroundColor: colors.paperWhite,
    borderRadius: radii.cards,
    padding: 24,
    marginBottom: 16,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  kodeBadge: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: radii.tags,
  },
  kodeText: {
    fontSize: typography.sizes.caption,
    fontWeight: typography.weights.semibold,
  },
  sksBadge: {
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: radii.tags,
  },
  sksText: {
    fontSize: typography.sizes.tiny,
    fontWeight: typography.weights.bold,
    color: colors.paperWhite,
  },
  namaMatkul: {
    fontSize: typography.sizes.bodySm,
    fontWeight: typography.weights.bold,
    color: colors.graphite,
    lineHeight: typography.sizes.bodySm * typography.lineHeights.normal,
    marginBottom: 12,
  },
  dosenRow: {
    backgroundColor: colors.fog,
    padding: 14,
    borderRadius: radii.tags,
  },
  dosenLabel: {
    fontSize: typography.sizes.tiny,
    fontWeight: typography.weights.regular,
    color: colors.mistBlue,
    marginBottom: 2,
  },
  dosenNama: {
    fontSize: typography.sizes.caption,
    fontWeight: typography.weights.medium,
    color: colors.graphite,
  },
});
