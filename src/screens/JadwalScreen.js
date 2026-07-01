import { StyleSheet, Text, View, SectionList } from 'react-native';
import { jadwalHarian } from '../data/jadwal';
import { colors, spacing, radii, typography } from '../data/tokens';

const hariColors = {
  Senin: colors.emberOrange,
  Selasa: colors.verdantGreen,
  Rabu: colors.skyBlue,
  Kamis: colors.plum,
  Jumat: colors.signalRedOrange,
};

function renderItem({ item }) {
  return (
    <View style={styles.item}>
      <View style={styles.jamCol}>
        <Text style={styles.jamMulai}>{item.mulai}</Text>
        <View style={styles.jamDash} />
        <Text style={styles.jamSelesai}>{item.selesai}</Text>
      </View>
      <View style={styles.itemDivider} />
      <View style={styles.itemBody}>
        <Text style={styles.matkul}>{item.matkul}</Text>
        <View style={styles.ruangRow}>
          <Text style={styles.ruangLabel}>Ruang</Text>
          <Text style={styles.ruangNama}>{item.ruang}</Text>
        </View>
      </View>
    </View>
  );
}

function renderSectionHeader({ section }) {
  const accent = hariColors[section.hari] || colors.graphite;
  return (
    <View style={[styles.section, { backgroundColor: accent }]}>
      <Text style={styles.sectionText}>{section.hari}</Text>
      <View style={styles.sectionCount}>
        <Text style={styles.sectionCountText}>{section.data.length} kelas</Text>
      </View>
    </View>
  );
}

export default function JadwalScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.judul}>Jadwal Kuliah Mingguan</Text>
      </View>
      <SectionList
        sections={jadwalHarian}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        keyExtractor={(item, index) => item.matkul + index}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.fog,
    paddingHorizontal: 24,
  },
  listContent: {
    paddingBottom: 32,
  },
  header: {
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 8,
  },
  judul: {
    fontSize: typography.sizes.heading,
    fontWeight: typography.weights.bold,
    color: colors.graphite,
    lineHeight: typography.sizes.heading * typography.lineHeights.tight,
  },
  section: {
    borderRadius: radii.tags,
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionText: {
    fontSize: typography.sizes.bodySm,
    fontWeight: typography.weights.bold,
    color: colors.paperWhite,
  },
  sectionCount: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: radii.tags,
  },
  sectionCountText: {
    fontSize: typography.sizes.tiny,
    fontWeight: typography.weights.semibold,
    color: colors.paperWhite,
  },
  item: {
    backgroundColor: colors.paperWhite,
    borderRadius: radii.cards,
    padding: 20,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  jamCol: {
    alignItems: 'center',
    minWidth: 56,
  },
  jamMulai: {
    fontSize: typography.sizes.caption,
    fontWeight: typography.weights.bold,
    color: colors.graphite,
  },
  jamDash: {
    width: 22,
    height: 2,
    backgroundColor: colors.fog,
    marginVertical: 4,
  },
  jamSelesai: {
    fontSize: typography.sizes.caption,
    fontWeight: typography.weights.medium,
    color: colors.mistBlue,
  },
  itemDivider: {
    width: 2,
    height: 36,
    backgroundColor: colors.emberOrange + '30',
    borderRadius: 1,
    marginHorizontal: 16,
  },
  itemBody: {
    flex: 1,
  },
  matkul: {
    fontSize: typography.sizes.bodySm,
    fontWeight: typography.weights.bold,
    color: colors.graphite,
    lineHeight: typography.sizes.bodySm * typography.lineHeights.normal,
    marginBottom: 6,
  },
  ruangRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ruangLabel: {
    fontSize: typography.sizes.tiny,
    color: colors.mistBlue,
    fontWeight: typography.weights.regular,
    marginRight: 6,
  },
  ruangNama: {
    fontSize: typography.sizes.caption,
    color: colors.graphite,
    fontWeight: typography.weights.medium,
  },
});
