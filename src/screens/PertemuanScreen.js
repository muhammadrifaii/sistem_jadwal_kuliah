import { StyleSheet, Text, View, FlatList } from 'react-native';
import { pertemuan } from '../data/jadwal';
import { colors, spacing, radii, typography } from '../data/tokens';

function renderItem({ item }) {
  const parts = item.tanggal.split(' ');
  const tgl = parts[0];
  const bln = parts[1];
  const thn = parts[2];

  return (
    <View style={styles.item}>
      <View style={styles.tglBox}>
        <Text style={styles.tglAngka}>{tgl}</Text>
        <Text style={styles.tglBulan}>{bln}</Text>
        <Text style={styles.tglTahun}>{thn}</Text>
      </View>
      <View style={styles.itemBody}>
        <Text style={styles.matkul}>{item.matkul}</Text>
        <View style={styles.pertemuanBadge}>
          <Text style={styles.pertemuanText}>Pertemuan {item.pertemuanKe}</Text>
        </View>
        <Text style={styles.topik}>{item.topik}</Text>
      </View>
    </View>
  );
}

function ItemSeparator() {
  return (
    <View style={styles.separator}>
      <View style={styles.separatorLine} />
    </View>
  );
}

function ListHeader() {
  return (
    <View style={styles.headerContainer}>
      <Text style={styles.judul}>Daftar Pertemuan</Text>
      <View style={styles.headerInfo}>
        <Text style={styles.headerInfoText}>
          Total <Text style={styles.headerAngka}>{pertemuan.length}</Text> pertemuan
        </Text>
        <Text style={styles.headerInfoSub}>Semester Ganjil</Text>
      </View>
    </View>
  );
}

function ListEmpty() {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyTitle}>Belum ada pertemuan</Text>
      <Text style={styles.emptySub}>Data pertemuan akan segera ditambahkan</Text>
    </View>
  );
}

export default function PertemuanScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={pertemuan}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={ItemSeparator}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={ListEmpty}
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
  headerContainer: {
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
  headerInfo: {
    backgroundColor: colors.emberOrange + '0D',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: radii.tags,
    marginTop: 12,
  },
  headerInfoText: {
    fontSize: typography.sizes.caption,
    fontWeight: typography.weights.medium,
    color: colors.graphite,
  },
  headerAngka: {
    fontWeight: typography.weights.bold,
    color: colors.emberOrange,
  },
  headerInfoSub: {
    fontSize: typography.sizes.tiny,
    color: colors.emberOrange,
    textAlign: 'center',
    marginTop: 2,
  },
  item: {
    backgroundColor: colors.paperWhite,
    borderRadius: radii.cards,
    padding: 20,
    flexDirection: 'row',
  },
  tglBox: {
    backgroundColor: colors.fog,
    borderRadius: radii.tags,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    minWidth: 52,
  },
  tglAngka: {
    fontSize: typography.sizes.bodySm,
    fontWeight: typography.weights.bold,
    color: colors.graphite,
  },
  tglBulan: {
    fontSize: typography.sizes.tiny,
    fontWeight: typography.weights.semibold,
    color: colors.mistBlue,
    marginTop: 2,
  },
  tglTahun: {
    fontSize: 9,
    color: colors.mistBlue,
    marginTop: 1,
  },
  itemBody: {
    flex: 1,
  },
  matkul: {
    fontSize: typography.sizes.bodySm,
    fontWeight: typography.weights.bold,
    color: colors.graphite,
    lineHeight: typography.sizes.bodySm * typography.lineHeights.normal,
  },
  pertemuanBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.verdantGreen,
    paddingHorizontal: 12,
    paddingVertical: 3,
    borderRadius: radii.tags,
    marginTop: 8,
    marginBottom: 6,
  },
  pertemuanText: {
    fontSize: typography.sizes.tiny,
    fontWeight: typography.weights.bold,
    color: colors.paperWhite,
  },
  topik: {
    fontSize: typography.sizes.caption,
    color: colors.mistBlue,
    fontWeight: typography.weights.regular,
  },
  separator: {
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  separatorLine: {
    height: 1,
    backgroundColor: colors.fog,
  },
  empty: {
    alignItems: 'center',
    marginTop: 64,
  },
  emptyTitle: {
    fontSize: typography.sizes.subheading,
    fontWeight: typography.weights.semibold,
    color: colors.graphite,
  },
  emptySub: {
    fontSize: typography.sizes.caption,
    color: colors.mistBlue,
    marginTop: 4,
  },
});
