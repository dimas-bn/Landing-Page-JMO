// Tanggal untuk mockup demo: selalu "hari ini" (WIB) agar tidak terlihat usang.
const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

const sekarangWIB = () => new Date(Date.now() + 7 * 3600 * 1000); // baca getUTC* = waktu WIB

export const tanggalLengkapDemo = () => {
  const d = sekarangWIB();
  return `${HARI[d.getUTCDay()]}, ${d.getUTCDate()} ${BULAN[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};

export const periodeBulanDemo = () => {
  const d = sekarangWIB();
  return `${BULAN[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};

export const namaBulanWIB = (offset = 0) => BULAN[(sekarangWIB().getUTCMonth() + offset + 12) % 12];
